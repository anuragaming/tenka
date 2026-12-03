'use strict';

const http = require('http');
const crypto = require('crypto');
const { WebSocketServer, WebSocket } = require('ws');

const PORT = Number(process.env.PORT) || 8080;
const HOST = '0.0.0.0';
const MAX_MEMBERS = 10;
const MAX_PAYLOAD_BYTES = 262144;
const STATE_COALESCE_BYTES = 8192;             // Nếu socket đang bận (>8KB), chỉ giữ gói snapshot mới nhất -> chống tụt nhịp/bufferbloat
const STATE_FLUSH_INTERVAL_MS = 16;
const ROOM_IDLE_TTL_MS = 30 * 60 * 1000;       // 30 phút không hoạt động -> dọn phòng
const HOST_MATCH_GRACE_MS = 95 * 1000;         // Giữ phòng 95s nếu chủ phòng rớt mạng trong trận
const GUEST_RECONNECT_TTL_MS = 120 * 1000;     // Giữ token khách 120s để nối lại
const HEARTBEAT_INTERVAL_MS = 20 * 1000;       // Ping WS giữ kết nối sống qua proxy Render
const VALID_MAPS = new Set(['bilgewater', 'base', 'bloom']);
const VALID_ACCESS = new Set(['public', 'invite', 'locked']);

/** @type {Map<string, any>} */
const rooms = new Map();
/** @type {Set<WebSocket>} */
const roomWatchers = new Set();
let broadcastRoomsTimer = null;

function randomHex(bytes) {
    return crypto.randomBytes(bytes).toString('hex');
}

function generateRoomCode() {
    for (let i = 0; i < 32; i++) {
        // Tiền tố 'R' giúp client tự nhận diện chế độ Render Relay khi nhập mã mời
        const code = 'R' + randomHex(6).slice(0, 11).toUpperCase();
        if (!rooms.has(code)) return code;
    }
    throw new Error('Không thể tạo mã phòng mới.');
}

function sanitizeText(raw, maxLen) {
    if (typeof raw !== 'string') return '';
    return raw.replace(/[\x00-\x1F\x7F]/g, '').trim().replace(/\s+/g, ' ').slice(0, maxLen);
}

function sanitizePassword(raw) {
    if (typeof raw !== 'string') return '';
    return raw.replace(/[\x00-\x1F\x7F]/g, '').trim().slice(0, 24);
}

function sanitizeMaxPlayers(raw, minPlayers = 2) {
    const n = Number(raw);
    const clamped = Number.isFinite(n) ? Math.max(minPlayers, Math.min(MAX_MEMBERS, Math.round(n))) : MAX_MEMBERS;
    const even = Math.ceil(clamped / 2) * 2;
    return Math.max(2, Math.min(MAX_MEMBERS, even));
}

function sanitizeAccess(raw) {
    return VALID_ACCESS.has(raw) ? raw : 'public';
}

function sanitizeMap(raw) {
    if (raw === 'abyss') return 'base';
    return VALID_MAPS.has(raw) ? raw : 'bilgewater';
}

function sanitizeChampMode(raw) {
    return raw === 'random' ? 'random' : 'pick';
}

function getClientIp(req) {
    const xff = req?.headers?.['x-forwarded-for'];
    if (typeof xff === 'string' && xff.trim()) {
        return xff.split(',')[0].trim().slice(0, 64);
    }
    return String(req?.socket?.remoteAddress || '').slice(0, 64);
}

function publicRoomInfo(room) {
    const host = room.members.get(room.hostId);
    return {
        code: room.code,
        name: room.name,
        note: room.note,
        hostName: host?.name || 'Chủ phòng',
        access: room.access,
        hasPassword: Boolean(room.password),
        maxPlayers: room.maxPlayers,
        playerCount: room.members.size,
        map: room.map,
        champMode: room.champMode,
        allowTeamSwitch: room.allowTeamSwitch,
        started: room.started,
        createdAt: room.createdAt,
    };
}

function listPublicRooms() {
    const list = [];
    for (const room of rooms.values()) {
        if (room.access !== 'public') continue;
        const host = room.members.get(room.hostId);
        if (!host) continue;
        list.push(publicRoomInfo(room));
    }
    list.sort((a, b) => {
        if (a.started !== b.started) return a.started ? 1 : -1;
        const aFull = a.playerCount >= a.maxPlayers;
        const bFull = b.playerCount >= b.maxPlayers;
        if (aFull !== bFull) return aFull ? 1 : -1;
        return b.createdAt - a.createdAt;
    });
    return list;
}

function scheduleBroadcastRooms() {
    if (!roomWatchers.size || broadcastRoomsTimer) return;
    broadcastRoomsTimer = setTimeout(() => {
        broadcastRoomsTimer = null;
        if (!roomWatchers.size) return;
        const payload = JSON.stringify({
            type: 'rooms-list',
            rooms: listPublicRooms(),
            totalRooms: rooms.size,
            ts: Date.now(),
        });
        for (const ws of roomWatchers) {
            if (ws.readyState === WebSocket.OPEN && ws.bufferedAmount < 65536) {
                try { ws.send(payload); } catch {}
            }
        }
    }, 80);
}

function sendJson(ws, obj) {
    if (!ws || ws.readyState !== WebSocket.OPEN) return false;
    try {
        ws.send(JSON.stringify(obj));
        return true;
    } catch {
        return false;
    }
}

function clearMemberFlush(member) {
    if (!member) return;
    member.pendingState = null;
    if (member.flushTimer) {
        clearInterval(member.flushTimer);
        member.flushTimer = null;
    }
}

/**
 * Gửi khung dữ liệu nhanh (zero-copy, không JSON.parse / JSON.stringify trên CPU Render).
 * Làn 'state' tự động gom gói mới nhất (coalesce) nếu socket đang chờ đẩy dữ liệu qua proxy.
 */
function sendFastFrame(target, outBuf, isState) {
    const ws = target?.ws;
    if (!ws || ws.readyState !== WebSocket.OPEN) return false;
    if (isState) {
        if (ws.bufferedAmount > STATE_COALESCE_BYTES) {
            target.pendingState = outBuf;
            if (!target.flushTimer) {
                target.flushTimer = setInterval(() => {
                    const curWs = target.ws;
                    if (!curWs || curWs.readyState !== WebSocket.OPEN || !target.pendingState) {
                        clearMemberFlush(target);
                        return;
                    }
                    if (curWs.bufferedAmount <= STATE_COALESCE_BYTES) {
                        const buf = target.pendingState;
                        target.pendingState = null;
                        clearInterval(target.flushTimer);
                        target.flushTimer = null;
                        try { curWs.send(buf, { binary: false }); } catch {}
                    }
                }, STATE_FLUSH_INTERVAL_MS);
            }
            return true;
        }
        clearMemberFlush(target);
    }
    try {
        ws.send(outBuf, { binary: false });
        return true;
    } catch {
        return false;
    }
}

function broadcastRoom(room, obj, exceptId = null) {
    const text = JSON.stringify(obj);
    for (const member of room.members.values()) {
        if (exceptId && member.id === exceptId) continue;
        if (member.ws && member.ws.readyState === WebSocket.OPEN) {
            try { member.ws.send(text); } catch {}
        }
    }
}

function closeRoom(code, reason = 'Chủ phòng đã đóng phòng.') {
    const room = rooms.get(code);
    if (!room) return;
    rooms.delete(code);
    if (room.hostGraceTimer) {
        clearTimeout(room.hostGraceTimer);
        room.hostGraceTimer = null;
    }
    for (const member of room.members.values()) {
        clearMemberFlush(member);
        if (member.expireTimer) {
            clearTimeout(member.expireTimer);
            member.expireTimer = null;
        }
        if (member.ws && member.ws.readyState === WebSocket.OPEN) {
            if (member.id !== room.hostId) {
                sendJson(member.ws, { type: 'host-leave', reason });
            }
            member.ws._ctx = null;
        }
    }
    room.members.clear();
    scheduleBroadcastRooms();
}

function handleMemberDisconnect(ws, explicit = false) {
    roomWatchers.delete(ws);
    const ctx = ws._ctx;
    if (!ctx) return;
    ws._ctx = null;

    const room = rooms.get(ctx.code);
    if (!room) return;
    const member = room.members.get(ctx.id);
    if (!member || member.ws !== ws) return;

    clearMemberFlush(member);
    member.ws = null;
    member.disconnectedAt = Date.now();
    room.lastActivity = Date.now();

    if (ctx.id === room.hostId) {
        if (explicit || !room.started) {
            closeRoom(ctx.code, 'Chủ phòng đã rời phòng.');
            return;
        }
        // Chủ phòng rớt mạng giữa trận -> giữ phòng để tự nối lại
        for (const peer of room.members.values()) {
            if (peer.id !== room.hostId && peer.ws) {
                sendJson(peer.ws, { type: 'host-disconnected' });
            }
        }
        if (room.hostGraceTimer) clearTimeout(room.hostGraceTimer);
        room.hostGraceTimer = setTimeout(() => {
            const cur = rooms.get(ctx.code);
            if (!cur) return;
            const host = cur.members.get(cur.hostId);
            if (!host || !host.ws) closeRoom(ctx.code, 'Chủ phòng đã mất kết nối quá lâu.');
        }, HOST_MATCH_GRACE_MS);
        return;
    }

    const host = room.members.get(room.hostId);
    if (explicit || !room.started) {
        if (member.expireTimer) clearTimeout(member.expireTimer);
        room.members.delete(ctx.id);
        if (host?.ws) sendJson(host.ws, { type: 'peer-left', id: ctx.id });
        scheduleBroadcastRooms();
        return;
    }

    // Khách rớt mạng trong trận -> giữ token 120s để gửi resume
    if (host?.ws) sendJson(host.ws, { type: 'peer-disconnected', id: ctx.id });
    if (member.expireTimer) clearTimeout(member.expireTimer);
    member.expireTimer = setTimeout(() => {
        const cur = rooms.get(ctx.code);
        if (!cur) return;
        const m = cur.members.get(ctx.id);
        if (m && !m.ws) {
            cur.members.delete(ctx.id);
            const h = cur.members.get(cur.hostId);
            if (h?.ws) sendJson(h.ws, { type: 'peer-left', id: ctx.id });
            scheduleBroadcastRooms();
        }
    }, GUEST_RECONNECT_TTL_MS);
}

const server = http.createServer((req, res) => {
    const headers = {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'GET, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type',
        'Cache-Control': 'no-store',
        'Content-Type': 'application/json; charset=utf-8',
    };
    if (req.method === 'OPTIONS') {
        res.writeHead(204, headers);
        res.end();
        return;
    }
    const urlPath = (req.url || '/').split('?')[0];
    if (urlPath === '/' || urlPath === '/health' || urlPath === '/ping') {
        let activeClients = 0;
        for (const ws of wss.clients) if (ws.readyState === WebSocket.OPEN) activeClients++;
        let publicCount = 0;
        for (const r of rooms.values()) if (r.access === 'public') publicCount++;
        res.writeHead(200, headers);
        res.end(JSON.stringify({
            ok: true,
            service: 'tenka-aram-relay',
            version: 2,
            rooms: rooms.size,
            publicRooms: publicCount,
            clients: activeClients,
            uptimeSec: Math.floor(process.uptime()),
            ts: Date.now(),
        }));
        return;
    }
    if (urlPath === '/rooms') {
        res.writeHead(200, headers);
        res.end(JSON.stringify({
            ok: true,
            rooms: listPublicRooms(),
            totalRooms: rooms.size,
            ts: Date.now(),
        }));
        return;
    }
    res.writeHead(404, headers);
    res.end(JSON.stringify({ ok: false, error: 'Not found' }));
});

// Tắt thuật toán Nagle trên mọi kết nối TCP để giảm 40ms độ trễ cho gói điều khiển & ping
server.on('connection', (socket) => {
    try { socket.setNoDelay(true); } catch {}
});

const wss = new WebSocketServer({
    server,
    maxPayload: MAX_PAYLOAD_BYTES,
    perMessageDeflate: false, // Tắt nén để tránh ngốn CPU 0.1 vCPU của Render Free
});

wss.on('connection', (ws, req) => {
    try { req?.socket?.setNoDelay?.(true); } catch {}
    ws.isAlive = true;
    ws._ctx = null;
    ws._ip = getClientIp(req);
    ws._lastChatAt = 0;

    ws.on('pong', () => {
        ws.isAlive = true;
    });

    ws.on('message', (raw) => {
        // ===== FAST-PATH ZERO-COPY: 'S<to>\n<json>' (state) hoặc 'R<to>\n<json>' (reliable) =====
        // Không gọi JSON.parse / JSON.stringify -> giảm >95% CPU & độ trễ trên Render!
        if (Buffer.isBuffer(raw) && raw.length > 3 && (raw[0] === 0x53 || raw[0] === 0x52)) {
            const ctx = ws._ctx;
            if (!ctx) return;
            const nl = raw.indexOf(10, 1);
            if (nl <= 1 || nl > 40) return;
            const room = rooms.get(ctx.code);
            if (!room) return;
            const to = raw.toString('utf8', 1, nl);
            if (!to || to === ctx.id) return;
            if (ctx.id !== room.hostId && to !== room.hostId) return;
            const target = room.members.get(to);
            if (!target?.ws) return;
            room.lastActivity = Date.now();
            const isState = raw[0] === 0x53;
            const head = Buffer.from((isState ? 'S' : 'R') + ctx.id + '\n');
            const out = Buffer.concat([head, raw.subarray(nl + 1)]);
            sendFastFrame(target, out, isState);
            return;
        }

        let msg;
        try {
            msg = JSON.parse(typeof raw === 'string' ? raw : raw.toString('utf8'));
        } catch {
            return;
        }
        if (!msg || typeof msg !== 'object' || typeof msg.type !== 'string') return;

        if (msg.type === 'ws-ping') {
            sendJson(ws, { type: 'ws-pong', t: msg.t, st: Date.now() });
            return;
        }

        if (msg.type === 'watch-rooms') {
            roomWatchers.add(ws);
            sendJson(ws, {
                type: 'rooms-list',
                rooms: listPublicRooms(),
                totalRooms: rooms.size,
                ts: Date.now(),
            });
            return;
        }

        if (msg.type === 'unwatch-rooms') {
            roomWatchers.delete(ws);
            return;
        }

        if (msg.type === 'create') {
            roomWatchers.delete(ws);
            if (ws._ctx) handleMemberDisconnect(ws, true);
            const name = sanitizeText(msg.name, 24) || 'Chủ phòng';
            const roomName = sanitizeText(msg.roomName, 36) || `Phòng của ${name}`;
            const note = sanitizeText(msg.note, 80);
            const access = sanitizeAccess(msg.access);
            const password = sanitizePassword(msg.password);
            const maxPlayers = sanitizeMaxPlayers(msg.maxPlayers, 2);
            const map = sanitizeMap(msg.map);
            const champMode = sanitizeChampMode(msg.champMode);
            const allowTeamSwitch = msg.allowTeamSwitch !== false;

            const code = generateRoomCode();
            const token = randomHex(24);
            const hostMember = {
                id: 'host', name, token, ws, ip: ws._ip,
                disconnectedAt: 0, expireTimer: null, pendingState: null, flushTimer: null,
            };
            const room = {
                code,
                hostId: 'host',
                name: roomName,
                note,
                access,
                password,
                maxPlayers,
                map,
                champMode,
                allowTeamSwitch,
                started: false,
                locked: false,
                createdAt: Date.now(),
                lastActivity: Date.now(),
                hostGraceTimer: null,
                bannedIps: new Set(),
                bannedNames: new Set(),
                members: new Map([['host', hostMember]]),
            };
            rooms.set(code, room);
            ws._ctx = { code, id: 'host' };
            sendJson(ws, {
                type: 'created',
                code,
                id: 'host',
                token,
                host: 'host',
                room: publicRoomInfo(room),
                ts: Date.now(),
            });
            scheduleBroadcastRooms();
            return;
        }

        if (msg.type === 'join') {
            roomWatchers.delete(ws);
            if (ws._ctx) handleMemberDisconnect(ws, true);
            const code = typeof msg.code === 'string' ? msg.code.trim().toUpperCase() : '';
            const name = sanitizeText(msg.name, 24) || 'Người chơi';
            const password = sanitizePassword(msg.password);
            if (!/^R[A-F0-9]{11}$/.test(code)) {
                sendJson(ws, { type: 'error', error: 'Mã phòng Render không hợp lệ (12 ký tự bắt đầu bằng R).' });
                return;
            }
            const room = rooms.get(code);
            if (!room) {
                sendJson(ws, { type: 'error', error: 'Phòng không tồn tại hoặc đã đóng.' });
                return;
            }
            const host = room.members.get(room.hostId);
            if (!host || !host.ws || host.ws.readyState !== WebSocket.OPEN) {
                sendJson(ws, { type: 'error', error: 'Chủ phòng hiện không trực tuyến.' });
                return;
            }
            if (room.started || room.locked) {
                sendJson(ws, { type: 'error', error: 'Trận đấu đã bắt đầu, không thể tham gia.' });
                return;
            }
            if (room.access === 'locked') {
                sendJson(ws, { type: 'error', error: 'Chủ phòng đã khóa phòng này.' });
                return;
            }
            if ((ws._ip && room.bannedIps.has(ws._ip)) || room.bannedNames.has(name.toLowerCase())) {
                sendJson(ws, { type: 'error', error: 'Bạn đã bị chủ phòng cấm tham gia phòng này.' });
                return;
            }
            if (room.members.size >= room.maxPlayers) {
                sendJson(ws, { type: 'error', error: `Phòng đã đầy (${room.members.size}/${room.maxPlayers}).` });
                return;
            }
            if (room.password && password !== room.password) {
                sendJson(ws, {
                    type: 'error',
                    needPassword: true,
                    error: password ? 'Mật khẩu phòng không chính xác.' : 'Phòng này yêu cầu mật khẩu.',
                });
                return;
            }

            const id = 'p_' + randomHex(7);
            const token = randomHex(24);
            room.members.set(id, {
                id, name, token, ws, ip: ws._ip,
                disconnectedAt: 0, expireTimer: null, pendingState: null, flushTimer: null,
            });
            room.lastActivity = Date.now();
            ws._ctx = { code, id };

            sendJson(ws, {
                type: 'joined',
                code,
                id,
                token,
                host: room.hostId,
                room: publicRoomInfo(room),
                ts: Date.now(),
            });
            sendJson(host.ws, { type: 'peer-joined', id, name });
            scheduleBroadcastRooms();
            return;
        }

        if (msg.type === 'resume') {
            roomWatchers.delete(ws);
            const code = typeof msg.code === 'string' ? msg.code.trim().toUpperCase() : '';
            const id = typeof msg.id === 'string' ? msg.id : '';
            const token = typeof msg.token === 'string' ? msg.token : '';
            const room = rooms.get(code);
            if (!room) {
                sendJson(ws, { type: 'error', fatal: true, error: 'Phòng không còn tồn tại.' });
                return;
            }
            const member = room.members.get(id);
            if (!member || !token || member.token !== token) {
                sendJson(ws, { type: 'error', fatal: true, error: 'Phiên kết nối không hợp lệ hoặc đã hết hạn.' });
                return;
            }
            if (member.ws && member.ws !== ws) {
                member.ws._ctx = null;
                try { member.ws.close(4000, 'Replaced by resumed connection'); } catch {}
            }
            clearMemberFlush(member);
            if (member.expireTimer) {
                clearTimeout(member.expireTimer);
                member.expireTimer = null;
            }
            member.ws = ws;
            member.disconnectedAt = 0;
            room.lastActivity = Date.now();
            ws._ctx = { code, id };

            if (id === room.hostId) {
                if (room.hostGraceTimer) {
                    clearTimeout(room.hostGraceTimer);
                    room.hostGraceTimer = null;
                }
                sendJson(ws, { type: 'resumed', code, id, host: room.hostId, room: publicRoomInfo(room) });
                for (const peer of room.members.values()) {
                    if (peer.id !== room.hostId && peer.ws) {
                        sendJson(peer.ws, { type: 'host-resumed' });
                    }
                }
            } else {
                sendJson(ws, { type: 'resumed', code, id, host: room.hostId, room: publicRoomInfo(room) });
                const host = room.members.get(room.hostId);
                if (host?.ws) sendJson(host.ws, { type: 'peer-resumed', id, name: member.name });
            }
            return;
        }

        // Các lệnh bên dưới yêu cầu đã tham gia phòng
        const ctx = ws._ctx;
        if (!ctx) return;
        const room = rooms.get(ctx.code);
        if (!room) return;
        const self = room.members.get(ctx.id);
        if (!self) return;
        room.lastActivity = Date.now();

        if (msg.type === 'update-room') {
            if (ctx.id !== room.hostId || room.started) return;
            if (typeof msg.roomName === 'string') {
                const rn = sanitizeText(msg.roomName, 36);
                if (rn) room.name = rn;
            }
            if (typeof msg.note === 'string') room.note = sanitizeText(msg.note, 80);
            if (typeof msg.access === 'string') room.access = sanitizeAccess(msg.access);
            if (msg.clearPassword === true) room.password = '';
            else if (typeof msg.password === 'string' && msg.password.length > 0) room.password = sanitizePassword(msg.password);
            if (msg.maxPlayers !== undefined) {
                room.maxPlayers = sanitizeMaxPlayers(msg.maxPlayers, Math.max(2, room.members.size));
            }
            if (typeof msg.map === 'string') room.map = sanitizeMap(msg.map);
            if (typeof msg.champMode === 'string') room.champMode = sanitizeChampMode(msg.champMode);
            if (typeof msg.allowTeamSwitch === 'boolean') room.allowTeamSwitch = msg.allowTeamSwitch;

            broadcastRoom(room, { type: 'room-updated', room: publicRoomInfo(room) });
            scheduleBroadcastRooms();
            return;
        }

        if (msg.type === 'kick') {
            if (ctx.id !== room.hostId) return;
            const targetId = typeof msg.targetId === 'string' ? msg.targetId : '';
            if (!targetId || targetId === room.hostId) return;
            const target = room.members.get(targetId);
            if (!target) return;
            const ban = msg.ban === true;
            const reason = sanitizeText(msg.reason, 90) ||
                (ban ? 'Bạn đã bị chủ phòng cấm khỏi phòng này.' : 'Bạn đã bị chủ phòng mời ra khỏi phòng.');
            if (ban) {
                if (target.ip) room.bannedIps.add(target.ip);
                if (target.name) room.bannedNames.add(target.name.toLowerCase());
            }
            clearMemberFlush(target);
            if (target.expireTimer) clearTimeout(target.expireTimer);
            room.members.delete(targetId);
            if (target.ws) {
                target.ws._ctx = null;
                sendJson(target.ws, { type: 'kicked', banned: ban, reason });
                try { target.ws.close(4001, ban ? 'Banned' : 'Kicked'); } catch {}
            }
            sendJson(ws, { type: 'peer-left', id: targetId, kicked: true, banned: ban, name: target.name });
            broadcastRoom(room, {
                type: 'room-system',
                text: ban ? `${target.name} đã bị chủ phòng cấm khỏi phòng.` : `${target.name} đã bị chủ phòng mời ra khỏi phòng.`,
                ts: Date.now(),
            });
            scheduleBroadcastRooms();
            return;
        }

        if (msg.type === 'room-chat') {
            const now = Date.now();
            if (now - ws._lastChatAt < 350) return;
            const text = sanitizeText(msg.text, 160);
            if (!text) return;
            ws._lastChatAt = now;
            broadcastRoom(room, {
                type: 'room-chat',
                from: ctx.id,
                name: self.name,
                isHost: ctx.id === room.hostId,
                text,
                ts: now,
            });
            return;
        }

        if (msg.type === 'lock') {
            if (ctx.id === room.hostId) {
                room.started = true;
                room.locked = true;
                sendJson(ws, { type: 'locked' });
                scheduleBroadcastRooms();
            }
            return;
        }

        if (msg.type === 'leave') {
            handleMemberDisconnect(ws, true);
            return;
        }

        // Tương thích ngược với gói JSON relay chuẩn
        if (msg.type === 'relay') {
            const to = typeof msg.to === 'string' ? msg.to : '';
            const isState = msg.lane === 'state';
            const payload = msg.msg;
            if (!to || to === ctx.id || !payload || typeof payload !== 'object') return;
            if (ctx.id !== room.hostId && to !== room.hostId) return;
            const target = room.members.get(to);
            if (!target?.ws) return;
            const out = Buffer.from(JSON.stringify({ type: 'relay', from: ctx.id, lane: isState ? 'state' : 'reliable', msg: payload }));
            sendFastFrame(target, out, isState);
        }
    });

    ws.on('close', () => handleMemberDisconnect(ws, false));
    ws.on('error', () => handleMemberDisconnect(ws, false));
});

const heartbeatTimer = setInterval(() => {
    for (const ws of wss.clients) {
        if (!ws.isAlive) {
            try { ws.terminate(); } catch {}
            continue;
        }
        ws.isAlive = false;
        try { ws.ping(); } catch {}
    }
    const now = Date.now();
    for (const [code, room] of rooms) {
        if (now - room.lastActivity > ROOM_IDLE_TTL_MS) {
            closeRoom(code, 'Phòng đã hết thời gian chờ.');
        }
    }
}, HEARTBEAT_INTERVAL_MS);

function shutdown() {
    clearInterval(heartbeatTimer);
    if (broadcastRoomsTimer) clearTimeout(broadcastRoomsTimer);
    for (const code of [...rooms.keys()]) closeRoom(code, 'Máy chủ đang khởi động lại.');
    wss.close(() => {
        server.close(() => process.exit(0));
    });
    setTimeout(() => process.exit(0), 3000).unref();
}

process.on('SIGTERM', shutdown);
process.on('SIGINT', shutdown);

server.listen(PORT, HOST, () => {
    console.log(`[Tenka ARAM Relay v2] Listening on http://${HOST}:${PORT} (WebSocket + Zero-Copy Fast-Path ready)`);
});
