'use strict';

/**
 * headless-env.js
 * Tạo môi trường sandbox độc lập cho 1 trận đấu trên Dedicated Server (Node.js hoặc trình duyệt test).
 * - Giả lập DOM tối giản không tốn bộ nhớ
 * - Định tuyến fetch() đọc JSON nội bộ từ sim/data/
 * - Cầu nối Online/HUD/Sfx/Main đẩy trực tiếp gói tin về tất cả người chơi (Chủ phòng & Khách như nhau)
 */

function createDummyElement(tag = 'div') {
    const attrs = new Map();
    const classSet = new Set();
    const style = new Proxy({}, {
        get: (t, k) => t[k] ?? '',
        set: (t, k, v) => { t[k] = v; return true; },
    });
    const el = {
        tagName: String(tag).toUpperCase(),
        id: '',
        className: '',
        textContent: '',
        innerHTML: '',
        value: '',
        checked: false,
        disabled: false,
        hidden: false,
        open: false,
        width: 512,
        height: 512,
        naturalWidth: 0,
        complete: false,
        style,
        dataset: {},
        children: [],
        childNodes: [],
        parentNode: null,
        classList: {
            add: (...cls) => cls.forEach(c => classSet.add(c)),
            remove: (...cls) => cls.forEach(c => classSet.delete(c)),
            toggle: (c, force) => {
                const on = force !== undefined ? Boolean(force) : !classSet.has(c);
                if (on) classSet.add(c); else classSet.delete(c);
                return on;
            },
            contains: c => classSet.has(c),
        },
        setAttribute: (k, v) => attrs.set(k, String(v)),
        getAttribute: k => attrs.get(k) ?? null,
        removeAttribute: k => attrs.delete(k),
        append() {},
        appendChild(c) { return c; },
        removeChild(c) { return c; },
        replaceChildren() {},
        remove() {},
        focus() {},
        blur() {},
        showModal() { el.open = true; },
        close() { el.open = false; },
        addEventListener() {},
        removeEventListener() {},
        closest() { return null; },
        matches() { return false; },
        querySelector() { return createDummyElement(); },
        querySelectorAll() { return []; },
        getBoundingClientRect: () => ({ left: 0, top: 0, width: 512, height: 512, right: 512, bottom: 512 }),
        getContext: () => new Proxy({}, {
            get(t, k) {
                if (k in t) return t[k];
                if (k === 'createRadialGradient' || k === 'createLinearGradient') return () => ({ addColorStop() {} });
                if (k === 'measureText') return () => ({ width: 0 });
                if (k === 'getImageData') return (_x, _y, w = 1, h = 1) => ({ data: new Uint8ClampedArray(w * h * 4), width: w, height: h });
                return () => {};
            },
            set(t, k, v) { t[k] = v; return true; },
        }),
    };
    return el;
}

function createHeadlessFetch(dataProvider) {
    const emptyBuf = new ArrayBuffer(16);
    const jsonResp = (obj, ok = true) => ({
        ok,
        status: ok ? 200 : 404,
        async json() { return obj; },
        async text() { return JSON.stringify(obj); },
        async arrayBuffer() { return emptyBuf; },
    });
    const binResp = () => ({
        ok: true,
        status: 200,
        async arrayBuffer() { return emptyBuf; },
        async json() { return {}; },
        async text() { return ''; },
    });

    return async function headlessFetch(url) {
        const s = String(url || '');
        const clean = s.split('#')[0];

        // 1. Dữ liệu nhị phân model/anim/texture -> không cần đọc file thật trên headless server
        if (/\.(skn|skl|anm|png|jpg|jpeg|webp|dds|mapgeo|ogg|wav|mp3)(\?|$)/i.test(clean)) {
            return binResp();
        }

        // 2. Yasuo VFX mesh stub & Lee Sin materials
        if (clean.includes('yasuo/vfx/meshes.json')) {
            return jsonResp(await dataProvider.readJson('yasuo-meshes-stub.json'));
        }
        if (clean.includes('leesin/model/materials.json')) {
            return jsonResp(await dataProvider.readJson('leesin-materials.json'));
        }

        // 3. API Map (manifest & minions)
        if (clean.includes('api/map.php')) {
            const qStr = clean.split('?')[1] || '';
            const params = new URLSearchParams(qStr);
            const action = params.get('action');
            if (action === 'minions') {
                return jsonResp(await dataProvider.readJson('map12/manifests/minion_types.json'));
            }
            if (action === 'manifest') {
                const mapId = ['bilgewater', 'base', 'bloom'].includes(params.get('map')) ? params.get('map') : 'bilgewater';
                return jsonResp(await dataProvider.readJson(`map12/manifests/manifest_${mapId}.json`));
            }
            return jsonResp({}, false);
        }

        // 4. API Data Dragon (version/versions, champions, items, summoners, champion)
        if (clean.includes('api/ddragon.php')) {
            const qStr = clean.split('?')[1] || '';
            const params = new URLSearchParams(qStr);
            const r = params.get('r') || params.get('type');
            if (r === 'version' || r === 'versions') return jsonResp(await dataProvider.readJson('ddragon/versions.json'));
            if (r === 'champions') return jsonResp(await dataProvider.readJson('ddragon/champions.json'));
            if (r === 'items') return jsonResp(await dataProvider.readJson('ddragon/items.json'));
            if (r === 'summoner' || r === 'summoners') return jsonResp(await dataProvider.readJson('ddragon/summoner.json'));
            if (r === 'champ' || r === 'champion') {
                const id = params.get('id') || 'Yasuo';
                try {
                    return jsonResp(await dataProvider.readJson(`ddragon/champ_${id}.json`));
                } catch {
                    return jsonResp(await dataProvider.readJson('ddragon/champ_Yasuo.json'));
                }
            }
            return jsonResp({}, false);
        }

        // 4b. Fallback URL Data Dragon trực tiếp nếu có
        if (clean.endsWith('/api/versions.json')) return jsonResp(await dataProvider.readJson('ddragon/versions.json'));
        if (clean.endsWith('/champion.json')) return jsonResp(await dataProvider.readJson('ddragon/champions.json'));
        if (clean.endsWith('/summoner.json')) return jsonResp(await dataProvider.readJson('ddragon/summoner.json'));
        const champDirect = clean.match(/\/champion\/([A-Za-z0-9_]+)\.json$/);
        if (champDirect) {
            try { return jsonResp(await dataProvider.readJson(`ddragon/champ_${champDirect[1]}.json`)); }
            catch { return jsonResp(await dataProvider.readJson('ddragon/champ_Yasuo.json')); }
        }

        // 5. File JSON nội bộ (navgrid, mayhem, items-26.23)
        if (clean.includes('data/mayhem/26.23.json')) {
            return jsonResp(await dataProvider.readJson('mayhem/26.23.json'));
        }
        if (clean.includes('data/map12/items-26.23.json')) {
            return jsonResp(await dataProvider.readJson('map12/items-26.23.json'));
        }
        if (clean.includes('data/map12/navgrid/bilgewater.json')) {
            return jsonResp(await dataProvider.readJson('map12/navgrid/bilgewater.json'));
        }
        if (clean.includes('data/map12/navgrid/map12.json')) {
            return jsonResp(await dataProvider.readJson('map12/navgrid/map12.json'));
        }

        return jsonResp({}, false);
    };
}

function createHeadlessSandbox({ members, mapId, dataProvider, onSend, onMatchEnd, onLog }) {
    const domCache = new Map();
    const getEl = sel => {
        if (!domCache.has(sel)) domCache.set(sel, createDummyElement());
        return domCache.get(sel);
    };

    const docEl = createDummyElement('html');
    const bodyEl = createDummyElement('body');
    const documentStub = {
        documentElement: docEl,
        body: bodyEl,
        hidden: false,
        baseURI: 'http://dedicated.local/',
        createElement: tag => createDummyElement(tag),
        createTextNode: txt => ({ nodeType: 3, textContent: String(txt) }),
        getElementById: id => getEl('#' + id),
        querySelector: sel => getEl(sel),
        querySelectorAll: () => [],
        addEventListener() {},
        removeEventListener() {},
    };

    const storageMap = new Map();
    const localStorageStub = {
        getItem: k => storageMap.has(k) ? storageMap.get(k) : null,
        setItem: (k, v) => storageMap.set(k, String(v)),
        removeItem: k => storageMap.delete(k),
    };

    const perf = typeof performance !== 'undefined'
        ? performance
        : { now: () => Date.now() };

    const peers = new Map();
    for (const m of members) {
        peers.set(m.id, {
            relay: true,
            opened: true,
            firstStateSent: false,
            via: 'Render',
            name: m.name,
            inputWindow: -Infinity,
            inputs: 0,
            lastChat: 0,
        });
    }

    const OnlineBridge = {
        isDedicatedServer: true,
        session: { mode: 'relay', id: 'server', host: 'server', serverAuth: true },
        id: 'server',
        hosting: true,
        guest: false,
        team: 'order',
        inMatch: true,
        started: false,
        members: members.map(m => ({ ...m })),
        peers,
        ready: new Set(),
        simulation: null,
        send(to, msg, lane = 'reliable') {
            const peer = peers.get(to);
            if (!peer) return false;
            const isSnap = lane === 'state' && msg?.type === 'snapshot';
            const sendLane = isSnap && !peer.firstStateSent ? 'reliable' : lane;
            const ok = onSend(to, msg, sendLane);
            if (ok !== false && isSnap) peer.firstStateSent = true;
            return ok !== false;
        },
        broadcast(msg, lane = 'reliable') {
            for (const m of this.members) this.send(m.id, msg, lane);
        },
        updatePing() {},
        chat(text, fromId) {
            if (typeof text !== 'string' || !text.trim()) return;
            const clean = text.trim().slice(0, 120);
            const peer = peers.get(fromId);
            if (!peer) return;
            const now = perf.now();
            if (peer.lastChat > now - 550) return;
            peer.lastChat = now;
            const sender = this.members.find(p => p.id === fromId);
            if (!sender) return;
            this.broadcast({ type: 'chat', name: sender.name, text: clean });
        },
        drop() {},
    };

    const sandbox = {
        console: {
            log: (...a) => onLog?.('log', a),
            warn: (...a) => onLog?.('warn', a),
            error: (...a) => onLog?.('error', a),
        },
        Math, Date, JSON, Object, Array, Map, Set, WeakMap, WeakSet, Promise,
        Number, String, Boolean, RegExp, Error, TypeError, RangeError, Symbol, Proxy, Reflect,
        Uint8Array, Uint16Array, Uint32Array, Int8Array, Int16Array, Int32Array, Float32Array, Float64Array, ArrayBuffer, DataView,
        parseInt, parseFloat, isNaN, isFinite, encodeURIComponent, decodeURIComponent, URL, URLSearchParams,
        atob: typeof atob === 'function' ? str => atob(str) : str => Buffer.from(str, 'base64').toString('binary'),
        btoa: typeof btoa === 'function' ? str => btoa(str) : str => Buffer.from(str, 'binary').toString('base64'),
        setTimeout: (...a) => setTimeout(...a),
        clearTimeout: (...a) => clearTimeout(...a),
        setInterval: (...a) => setInterval(...a),
        clearInterval: (...a) => clearInterval(...a),
        queueMicrotask: fn => queueMicrotask(fn),
        performance: { now: () => perf.now() },
        innerWidth: 1280,
        innerHeight: 720,
        devicePixelRatio: 1,
        document: documentStub,
        localStorage: localStorageStub,
        navigator: { userAgent: 'TenkaDedicatedServer/3.0' },
        Image: class DummyImage { constructor() { this.src = ''; this.complete = false; this.naturalWidth = 0; } },
        addEventListener() {},
        removeEventListener() {},
        requestAnimationFrame: () => 0,
        cancelAnimationFrame() {},
        fetch: createHeadlessFetch(dataProvider),
        APP: {
            api: 'api/ddragon.php',
            mapApi: 'api/map.php',
            lang: 'vi_VN',
            cdLang: 'vi_vn',
            dd: 'https://ddragon.leagueoflegends.com',
            cd: 'https://raw.communitydragon.org/latest',
            fallbackVersion: '16.23.1',
            tex: 'assets/ui',
            hud: 'assets/hud/',
            defaultChamp: 'Yasuo',
            defaultMap: mapId || 'bilgewater',
            playableMaps: ['bilgewater', 'base', 'bloom'],
            T: {
                not_enough: 'Không đủ vàng.',
                inventory_full: 'Túi đồ đã đầy.',
                cannot_shop: 'Chỉ có thể mua đồ ở bệ đá cổ.',
                recommended: 'ĐỀ XUẤT',
                first_blood: 'CHIẾN CÔNG ĐẦU',
                double_kill: 'HẠ GỤC ĐÔI',
                triple_kill: 'HẠ GỤC BA',
                quadra_kill: 'HẠ GỤC TƯ',
                penta_kill: 'HẠ GỤC NĂM',
                slain: 'đã bị hạ gục!',
                executed: 'đã bị kết liễu!',
                shutdown: 'CHẤM DỨT',
            },
        },
        Options: {
            _vals: { autoAttack: true, camLock: true, performanceMode: true, lightmaps: false, environmentQuality: 'low', characterQuality: 'low', fpsLimit: 0, summonerName: 'Server' },
            get(k) { return this._vals[k]; },
            set(k, v) { this._vals[k] = v; },
            isOpen() { return false; },
            apply() {},
        },
        PlayerProfile: { current: { id: 'server', name: 'Server' } },
        Mobile: { enabled: false, rotationBlocked: false, attackPointer: null, bindWorld() {} },
        Chat: {
            log: null,
            init() {},
            sys() {},
            bot() {},
            remote() {},
            esc() { return false; },
            isOpen() { return false; },
            close() {},
        },
        HUD: {
            dirty: false,
            setup() {},
            update() {},
            flash() {},
            goldFlash() {},
            quest() {},
            setText() {},
            syncSummonerSlots() {},
            toast() {},
            announce() {},
            levelUp() {},
            deathRecap() {},
            buildTeamFrames() {},
            setStatsExpanded() {},
            showTakedown() {},
        },
        Online: OnlineBridge,
        Main: {
            running: true,
            endMatch(orderWon, duration = 0, reason = '') {
                if (sandbox.Game?.result) return;
                const winner = orderWon ? 'order' : 'chaos';
                if (sandbox.Game) sandbox.Game.result = { won: orderWon, winner, time: sandbox.Game.time, reason };
                if (OnlineBridge.simulation) {
                    try { OnlineBridge.simulation.publish(true); } catch {}
                }
                OnlineBridge.broadcast({ type: 'result', winner, reason });
                onMatchEnd?.(winner, duration, reason);
            },
        },
    };

    sandbox.window = sandbox;
    sandbox.self = sandbox;
    sandbox.globalThis = sandbox;
    return sandbox;
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = { createHeadlessSandbox, createHeadlessFetch, createDummyElement };
} else {
    globalThis.__HeadlessEnv = { createHeadlessSandbox, createHeadlessFetch, createDummyElement };
}
