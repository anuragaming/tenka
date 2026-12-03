'use strict';

const http = require('http');
const crypto = require('crypto');
const { WebSocketServer, WebSocket } = require('ws');

const PORT = Number(process.env.PORT) || 8080;
const HOST = '0.0.0.0';
const MAX_MEMBERS = 10;
const MAX_PAYLOAD_BYTES = 262144;
const STATE_BACKPRESSURE_BYTES = 49152;
const ROOM_IDLE_TTL_MS = 30 * 60 * 1000;       // 30 phút không hoạt động -> dọn phòng
const HOST_MATCH_GRACE_MS = 95 * 1000;         // Giữ phòng 95s nếu chủ phòng rớt mạng trong trận
const GUEST_RECONNECT_TTL_MS = 120 * 1000;     // Giữ token khách 120s để nối lại
const HEARTBEAT_INTERVAL_MS = 20 * 1000;       // Ping WS giữ kết nối sống qua proxy Render

/** @type {Map<string, any>} */
const rooms = new Map();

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

function sanitizeName(raw) {
    if (typeof raw !== 'string') return '';
    return raw.trim().replace(/\s+/g, ' ').slice(0, 24);
}

function sendJson(ws, obj, lane = 'reliable') {
    if (!ws || ws.readyState !== WebSocket.OPEN) return false;
    if (lane === 'state' && ws.bufferedAmount > STATE_BACKPRESSURE_BYTES) {
        return false;
    }
    try {
        ws.send(JSON.stringify(obj));
        return true;
    } catch {
        return false;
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
}

function handleMemberDisconnect(ws, explicit = false) {
    const ctx = ws._ctx;
    if (!ctx) return;
    ws._ctx = null;

    const room = rooms.get(ctx.code);
    if (!room) return;
    const member = room.members.get(ctx.id);
    if (!member || member.ws !== ws) return;

    member.ws = null;
    member.disconnectedAt = Date.now();
    room.lastActivity = Date.now();

    if (ctx.id === room.hostId) {
        if (explicit || !room.locked) {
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
    if (explicit || !room.locked) {
        if (member.expireTimer) clearTimeout(member.expireTimer);
        room.members.delete(ctx.id);
        if (host?.ws) sendJson(host.ws, { type: 'peer-left', id: ctx.id });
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
        res.writeHead(200, headers);
        res.end(JSON.stringify({
            ok: true,
            service: 'tenka-aram-relay',
            rooms: rooms.size,
            clients: activeClients,
            uptimeSec: Math.floor(process.uptime()),
            ts: Date.now(),
        }));
        return;
    }
    res.writeHead(404, headers);
    res.end(JSON.stringify({ ok: false, error: 'Not found' }));
});

const wss = new WebSocketServer({
    server,
    maxPayload: MAX_PAYLOAD_BYTES,
    perMessageDeflate: false, // Tắt nén để giảm độ trễ CPU cho gói trạng thái 20Hz
});

wss.on('connection', (ws) => {
    ws.isAlive = true;
    ws._ctx = null;

    ws.on('pong', () => {
        ws.isAlive = true;
    });

    ws.on('message', (raw) => {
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

        if (msg.type === 'create') {
            if (ws._ctx) handleMemberDisconnect(ws, true);
            const name = sanitizeName(msg.name) || 'Chủ phòng';
            const code = generateRoomCode();
            const token = randomHex(24);
            const hostMember = { id: 'host', name, token, ws, disconnectedAt: 0, expireTimer: null };
            const room = {
                code,
                hostId: 'host',
                locked: false,
                createdAt: Date.now(),
                lastActivity: Date.now(),
                hostGraceTimer: null,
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
                ts: Date.now(),
            });
            return;
        }

        if (msg.type === 'join') {
            if (ws._ctx) handleMemberDisconnect(ws, true);
            const code = typeof msg.code === 'string' ? msg.code.trim().toUpperCase() : '';
            const name = sanitizeName(msg.name) || 'Người chơi';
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
            if (room.locked || room.members.size >= MAX_MEMBERS) {
                sendJson(ws, { type: 'error', error: 'Phòng đã đầy hoặc trận đã bắt đầu.' });
                return;
            }
            const id = 'p_' + randomHex(7);
            const token = randomHex(24);
            room.members.set(id, { id, name, token, ws, disconnectedAt: 0, expireTimer: null });
            room.lastActivity = Date.now();
            ws._ctx = { code, id };

            sendJson(ws, {
                type: 'joined',
                code,
                id,
                token,
                host: room.hostId,
                ts: Date.now(),
            });
            sendJson(host.ws, { type: 'peer-joined', id, name });
            return;
        }

        if (msg.type === 'resume') {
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
                sendJson(ws, { type: 'resumed', code, id, host: room.hostId });
                for (const peer of room.members.values()) {
                    if (peer.id !== room.hostId && peer.ws) {
                        sendJson(peer.ws, { type: 'host-resumed' });
                    }
                }
            } else {
                sendJson(ws, { type: 'resumed', code, id, host: room.hostId });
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
        room.lastActivity = Date.now();

        if (msg.type === 'lock') {
            if (ctx.id === room.hostId) {
                room.locked = true;
                sendJson(ws, { type: 'locked' });
            }
            return;
        }

        if (msg.type === 'leave') {
            handleMemberDisconnect(ws, true);
            return;
        }

        if (msg.type === 'relay') {
            const to = typeof msg.to === 'string' ? msg.to : '';
            const lane = msg.lane === 'state' ? 'state' : 'reliable';
            const payload = msg.msg;
            if (!to || to === ctx.id || !payload || typeof payload !== 'object') return;
            // Bảo mật luồng: chỉ cho phép giao tiếp giữa Host và từng Guest
            if (ctx.id !== room.hostId && to !== room.hostId) return;
            const target = room.members.get(to);
            if (!target?.ws) return;
            sendJson(target.ws, { type: 'relay', from: ctx.id, lane, msg: payload }, lane);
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
    for (const code of [...rooms.keys()]) closeRoom(code, 'Máy chủ đang khởi động lại.');
    wss.close(() => {
        server.close(() => process.exit(0));
    });
    setTimeout(() => process.exit(0), 3000).unref();
}

process.on('SIGTERM', shutdown);
process.on('SIGINT', shutdown);

server.listen(PORT, HOST, () => {
    console.log(`[Tenka ARAM Relay] Listening on http://${HOST}:${PORT} (WebSocket ready)`);
});
