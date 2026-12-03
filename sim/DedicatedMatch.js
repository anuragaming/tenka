'use strict';

(function () {
/**
 * DedicatedMatch.js
 * Chạy toàn bộ engine mô phỏng ARAM: Hỗn Loạn (Map12, Nav, Minions, Bots, 4 Tướng, 200+ Lõi Mayhem,
 * Cửa hàng, Trụ/Nhà lính/Nhà chính, Pháo Bilgewater/Cổng Băng) trực tiếp trên Server Render (Node.js).
 *
 * MỌI người chơi (cả Chủ phòng lẫn Khách) đều là thin-client ngang hàng:
 *  - Gửi input trực tiếp lên Render (1 hop)
 *  - Nhận snapshot/vfx/sound/takedown trực tiếp từ Render (1 hop)
 */

const isNode = typeof process !== 'undefined' && Boolean(process.versions?.node);
const fs = isNode ? require('fs') : null;
const path = isNode ? require('path') : null;
const vm = isNode ? require('vm') : null;

const HeadlessTHREE = isNode ? require('./headless-three') : globalThis.__HeadlessTHREE;
const { createHeadlessStubs } = isNode ? require('./headless-stubs') : { createHeadlessStubs: globalThis.__createHeadlessStubs };
const { createHeadlessSandbox } = isNode ? require('./headless-env') : globalThis.__HeadlessEnv;
const { stripQuery, resolveModulePath, transpileESM } = isNode ? require('./esm-transpiler') : globalThis.__EsmTranspiler;

const CORE_SCRIPTS = [
    'core/util.js',
    'core/data.js',
    'core/modes.js',
    'core/augment-effects.js',
    'core/mayhem.js',
    'core/yasuo.js',
    'core/soraka.js',
    'core/leblanc.js',
    'core/leesin.js',
    'core/stats.js',
    'core/state.js',
    'ui/shop.js',
    'ui/augments.js',
    'ui/scoreboard.js',
];

const TICK_MS = 40; // 25 Hz ổn định trên Render

function createNodeDataProvider(simDir) {
    const jsonCache = new Map();
    const textCache = new Map();
    return {
        async readJson(relPath) {
            if (jsonCache.has(relPath)) return structuredClone(jsonCache.get(relPath));
            const full = path.join(simDir, 'data', relPath);
            const obj = JSON.parse(fs.readFileSync(full, 'utf8'));
            jsonCache.set(relPath, obj);
            return structuredClone(obj);
        },
        async readScript(relPath) {
            if (textCache.has(relPath)) return textCache.get(relPath);
            const full = path.join(simDir, 'assets', 'js', relPath);
            const src = fs.readFileSync(full, 'utf8');
            textCache.set(relPath, src);
            return src;
        },
        readScriptSync(relPath) {
            if (textCache.has(relPath)) return textCache.get(relPath);
            const full = path.join(simDir, 'assets', 'js', relPath);
            if (!fs.existsSync(full)) return null;
            const src = fs.readFileSync(full, 'utf8');
            textCache.set(relPath, src);
            return src;
        },
    };
}

class DedicatedMatch {
    constructor({ code, mapId, members, dataProvider, onSend, onMatchEnd, onLog }) {
        this.code = code;
        this.mapId = ['bilgewater', 'base', 'bloom'].includes(mapId) ? mapId : 'bilgewater';
        this.members = members.map(m => ({ id: m.id, name: m.name, team: m.team, champ: m.champ }));
        this.dataProvider = dataProvider || (isNode ? createNodeDataProvider(__dirname) : null);
        this.onSend = onSend;
        this.onMatchEnd = onMatchEnd;
        this.onLog = onLog || ((lvl, args) => {
            if (lvl === 'error') console.error(`[Match ${code}]`, ...args);
        });

        this.sandbox = null;
        this.context = null;
        this.modules = new Map();
        this.readyIds = new Set();
        this.started = false;
        this.destroyed = false;
        this.initialized = false;
        this.tickTimer = null;
        this.loadGraceTimer = null;
        this.lastTickMs = 0;
        this.tickCount = 0;
    }

    _evalScript(code, filename) {
        if (isNode) {
            return vm.runInContext(code, this.context, { filename });
        }
        // Chế độ chạy kiểm thử trong V8 trình duyệt (cô lập qua `with (sandbox)`)
        const fn = new Function('__sb', `with (__sb) {\n${code}\n}`);
        return fn(this.sandbox);
    }

    async _preloadAllScripts() {
        let enginePaths = null;
        try {
            const listed = await this.dataProvider.readJson('sim-modules.json');
            if (Array.isArray(listed) && listed.length) enginePaths = listed;
        } catch {}
        if (!enginePaths) {
            enginePaths = [
                'engine/TerrainHeight.js',
                'engine/Nav.js',
                'engine/RenderPool.js',
                'engine/Minions.js',
                'engine/Bilgewater.js',
                'engine/Frostgates.js',
                'engine/YasuoCombos.js',
                'engine/HideOnBush.js',
                'engine/BotSocial.js',
                'engine/YasuoRival.js',
                'engine/YasuoAugments.js',
                'engine/RivalSiege.js',
                'engine/RivalCombat.js',
                'engine/RivalDefense.js',
                'engine/SiegeForecast.js',
                'engine/LeeSinInsec.js',
                'engine/LeeSinBot.js',
                'champions/Yasuo.js',
                'champions/Soraka.js',
                'champions/Leblanc.js',
                'champions/LeeSin.js',
                'engine/Bots.js',
                'engine/OnlineMatch.js',
                'engine/World.js',
            ];
        }
        const sources = new Map();
        await Promise.all([...CORE_SCRIPTS, ...enginePaths].map(async rel => {
            sources.set(rel, await this.dataProvider.readScript(rel));
        }));
        return sources;
    }

    async init() {
        if (this.initialized || this.destroyed) return;
        const [clipDurations, sources] = await Promise.all([
            this.dataProvider.readJson('clip-durations.json'),
            this._preloadAllScripts(),
        ]);

        this.sandbox = createHeadlessSandbox({
            members: this.members,
            mapId: this.mapId,
            dataProvider: this.dataProvider,
            onSend: (to, msg, lane) => this.onSend(to, msg, lane),
            onMatchEnd: (winner, duration, reason) => {
                this.stopLoop();
                this.onMatchEnd?.(winner, duration, reason);
            },
            onLog: this.onLog,
        });
        this.context = isNode ? vm.createContext(this.sandbox) : this.sandbox;

        // 1. Nạp toàn bộ core scripts vào ngữ cảnh toàn cục của trận
        // Bảo toàn hoisting cho `function`, đồng thời gắn live-binding cho `let` và mọi global cấp đỉnh.
        for (const rel of CORE_SCRIPTS) {
            let src = sources.get(rel);
            const constNames = [];
            const letNames = [];
            const fnClassNames = [];
            for (const m of src.matchAll(/^const\s+([A-Za-z_$][\w$]*)\s*=/gm)) constNames.push(m[1]);
            for (const m of src.matchAll(/^let\s+([A-Za-z_$][\w$]*)\s*=/gm)) letNames.push(m[1]);
            for (const m of src.matchAll(/^(?:async\s+function|function|class)\s+([A-Za-z_$][\w$]*)/gm)) fnClassNames.push(m[1]);

            if (!isNode) {
                src = src.replace(/^(const|let)\s+([A-Za-z_$][\w$]*)\s*=/gm, '__sb.$2 =');
                const exportsTail = fnClassNames.map(n => `__sb.${n} = ${n};`).join('\n');
                this._evalScript(exportsTail ? `${src}\n;\n${exportsTail}` : src, rel);
            } else {
                const bindLines = [
                    ...constNames.map(n => `globalThis.${n} = ${n};`),
                    ...fnClassNames.map(n => `globalThis.${n} = ${n};`),
                    ...letNames.map(n => `Object.defineProperty(globalThis, ${JSON.stringify(n)}, { configurable: true, enumerable: true, get() { return ${n}; }, set(v) { ${n} = v; } });`),
                ].join('\n');
                this._evalScript(bindLines ? `${src}\n;\n${bindLines}` : src, rel);
            }
        }
        this.sandbox.Tip?.init?.();

        // 2. Dựng bộ tải ES Module cô lập cho riêng trận đấu này
        const modCache = this.modules;
        let stubs = null;

        const loadModule = modPath => {
            const norm = stripQuery(modPath);
            if (modCache.has(norm)) return modCache.get(norm);

            // Virtual / visual-only stub modules
            if (norm === 'engine/three.js') return HeadlessTHREE;
            if (norm === 'engine/parsers/SknParser.js') return { SknParser: stubs.SknParser };
            if (norm === 'engine/parsers/SklParser.js') return { SklParser: stubs.SklParser };
            if (norm === 'engine/parsers/AnmParser.js') return { AnmParser: stubs.AnmParser };
            if (norm === 'engine/Map3DEngine.js') return { Map3DEngine: stubs.Map3DEngine, GROUND_Y: stubs.GROUND_Y };
            if (norm === 'engine/AbilityRange.js') return { AbilityRange: stubs.AbilityRange, SUMMONER_RANGE: stubs.SUMMONER_RANGE };
            if (norm === 'engine/AugmentVfx.js') return { AugmentVfx: stubs.AugmentVfx };
            if (norm === 'engine/AugmentPresence.js') return { AugmentPresence: stubs.AugmentPresence, augmentPresenceStyle: stubs.augmentPresenceStyle };
            if (norm === 'engine/StructureEffects.js') return { StructureEffects: stubs.StructureEffects };
            if (norm === 'engine/HealthRelics.js') return { HealthRelics: stubs.HealthRelics };
            if (norm === 'engine/MasteryEmote.js') return { MasteryEmote: stubs.MasteryEmote };
            if (norm === 'engine/PracticeTargets.js') return { PracticeTargets: stubs.PracticeTargets };
            if (norm === 'engine/CannonEffects.js') return { CannonEffects: stubs.CannonEffects };
            if (norm === 'engine/EnergyGlow.js') return { energyGlow: stubs.energyGlow, energyStreak: stubs.energyStreak, energyArc: stubs.energyArc };
            if (norm === 'engine/ChampAudio.js') return { ChampAudio: stubs.ChampAudio };
            if (norm === 'champions/SorakaFx.js') return { SorakaFx: stubs.SorakaFx, loadSorakaFx: stubs.loadSorakaFx, sorakaMissileTexture: stubs.sorakaMissileTexture, sorakaMissileTrail: stubs.sorakaMissileTrail };
            if (norm === 'champions/LeblancFx.js') return { LeblancFx: stubs.LeblancFx, loadLeblancFx: stubs.loadLeblancFx, leblancMissileTexture: stubs.leblancMissileTexture, leblancMissileTrail: stubs.leblancMissileTrail };
            if (norm === 'champions/LeeSinFx.js') return { LeeSinFx: stubs.LeeSinFx, leeOrbTexture: stubs.leeOrbTexture, leeSonicTexture: stubs.leeSonicTexture, leeTrailTexture: stubs.leeTrailTexture };

            let raw = sources.get(norm);
            if (!raw && typeof this.dataProvider.readScriptSync === 'function') {
                raw = this.dataProvider.readScriptSync(norm);
                if (raw) sources.set(norm, raw);
            }
            if (!raw) throw new Error(`[DedicatedMatch] Không tìm thấy module: ${norm}`);
            const exportsObj = {};
            modCache.set(norm, exportsObj);
            const transpiled = transpileESM(raw);
            const wrapped = `(function(__import, __exports) {\n${transpiled}\n})`;
            const factory = isNode
                ? vm.runInContext(wrapped, this.context, { filename: norm })
                : new Function('__sb', `with (__sb) { return ${wrapped}; }`)(this.sandbox);
            factory(spec => loadModule(resolveModulePath(norm, spec)), exportsObj);
            return exportsObj;
        };

        const { TerrainHeight } = loadModule('engine/TerrainHeight.js');
        stubs = createHeadlessStubs(
            HeadlessTHREE,
            TerrainHeight,
            clipDurations,
            () => this.sandbox.Online,
            () => this.sandbox.World,
            () => this.sandbox.fetch
        );
        this.sandbox.ChampAudio = stubs.ChampAudio;

        // Nạp các module cốt lõi & gắn vào sandbox giống browser
        const { Lane, MINION_CFG } = loadModule('engine/Minions.js');
        const { Bots } = loadModule('engine/Bots.js');
        const { Nav } = loadModule('engine/Nav.js');
        const { OnlineMatch } = loadModule('engine/OnlineMatch.js');
        const { World } = loadModule('engine/World.js');
        this.sandbox.Lane = Lane;
        this.sandbox.MINION_CFG = MINION_CFG;
        this.sandbox.Bots = Bots;
        this.sandbox.Nav = Nav;
        this.sandbox.OnlineMatch = OnlineMatch;
        this.sandbox.World = World;

        // 3. Khởi tạo dữ liệu & Thế giới trận đấu
        await this.sandbox.Data.init();
        this.sandbox.Mode.set('mayhem');
        this.sandbox.Mode.setSkin(this.mapId);
        this.sandbox.Mode.apply();

        // Tướng giả cho Game.st (spectator ẩn của server — mọi người chơi thật đều nằm bình đẳng trong Bots.list)
        const dummyChamp = await this.sandbox.Data.champion('Yasuo');
        this.sandbox.Game.create(dummyChamp, { summoners: ['SummonerFlash', 'SummonerSnowball'], augments: false });
        this.sandbox.Shop.init();
        this.sandbox.Score.init();
        this.sandbox.Augments.init();

        // Gắn toàn bộ người chơi (cả Chủ phòng lẫn Khách) vào World.roster -> Bots.list
        World.roster = this.members.map(m => ({
            name: m.name,
            team: m.team === 'chaos' ? 'chaos' : 'order',
            champ: ['Yasuo', 'Soraka', 'Leblanc', 'LeeSin'].includes(m.champ) ? m.champ : 'Yasuo',
            onlineId: m.id,
        }));
        Lane.enabled = true;
        MINION_CFG.firstWave = 30;
        Lane.nextWaveAt = 30;

        await World.init();

        // Vô hiệu hóa hoàn toàn playerUnit ẩn của server (không nhận sát thương, không tầm nhìn, không hồi sinh)
        const st = this.sandbox.Game.st;
        st.dead = true;
        st.hp = 0;
        st.respawnAt = Infinity;
        st.onlineGone = true;
        st.pos = { x: -99999, y: -99999 };
        if (World.kit) { try { World.kit.destroy?.(); } catch {} World.kit = null; }
        World.updateVisionSources();

        // Đảm bảo Online.simulation được gắn chuẩn
        this.sandbox.Online.simulation = new OnlineMatch(World);
        this.initialized = true;

        // Nếu sau 35s vẫn có người chưa tải xong nhưng đã có >=1 người sẵn sàng -> tự bắt đầu trận
        this.loadGraceTimer = setTimeout(() => {
            if (!this.destroyed && !this.started && this.readyIds.size > 0) {
                this.beginMatch();
            }
        }, 35000);
    }

    markReady(playerId) {
        if (this.destroyed || !this.initialized) return;
        if (!this.members.some(m => m.id === playerId)) return;
        this.readyIds.add(playerId);
        if (this.started) {
            const peer = this.sandbox.Online.peers.get(playerId);
            if (peer) peer.firstStateSent = false;
            this.onSend(playerId, { type: 'begin' }, 'reliable');
            if (this.sandbox.Online.simulation) {
                this.sandbox.Online.simulation.nextState = 0;
                this.sandbox.Online.simulation.publish(false);
            }
            return;
        }
        if (this.members.every(m => this.readyIds.has(m.id))) {
            this.beginMatch();
        }
    }

    beginMatch() {
        if (this.started || this.destroyed || !this.initialized) return;
        this.started = true;
        if (this.loadGraceTimer) { clearTimeout(this.loadGraceTimer); this.loadGraceTimer = null; }
        this.sandbox.Online.started = true;
        this.sandbox.Online.broadcast({ type: 'begin' }, 'reliable');
        if (this.sandbox.Online.simulation) {
            this.sandbox.Online.simulation.nextState = 0;
            this.sandbox.Online.simulation.publish(false);
        }
        this.lastTickMs = Date.now();
        this.tickTimer = setInterval(() => this.tick(), TICK_MS);
    }

    tick(fixedDt = null) {
        if (this.destroyed || !this.started || this.sandbox?.Game?.result) return;
        const now = Date.now();
        const dt = fixedDt !== null ? fixedDt : Math.min(0.08, Math.max(0.01, (now - this.lastTickMs) / 1000));
        this.lastTickMs = now;
        this.tickCount++;
        try {
            this.sandbox.Game.tick(dt);
            this.sandbox.World.update(dt);
            this.sandbox.Mayhem.tick(this.sandbox.World);
            this.sandbox.Online.simulation?.publish(false);
        } catch (err) {
            this.onLog('error', ['Tick error:', err?.stack || err?.message || err]);
        }
    }

    handleClientMessage(playerId, msg) {
        if (this.destroyed || !this.initialized || !msg || typeof msg !== 'object') return;
        if (msg.type === 'ping' && Number.isFinite(msg.t)) {
            this.onSend(playerId, { type: 'pong', t: msg.t }, 'reliable');
            return;
        }
        if (msg.type === 'ready') {
            this.markReady(playerId);
            return;
        }
        if (msg.type === 'input' && this.started) {
            this.sandbox.Online.simulation?.command(playerId, msg);
            return;
        }
        if (msg.type === 'chat' && this.started) {
            this.sandbox.Online.chat(msg.text, playerId);
            return;
        }
        if (msg.type === 'surrender' && this.started) {
            this.expirePlayer(playerId);
        }
    }

    holdPlayer(playerId) {
        if (this.destroyed || !this.initialized) return;
        this.sandbox.Online.simulation?.holdGuest(playerId);
    }

    resumePlayer(playerId) {
        if (this.destroyed || !this.initialized) return;
        const peer = this.sandbox.Online.peers.get(playerId);
        if (peer) peer.firstStateSent = false;
        if (this.started) {
            this.onSend(playerId, { type: 'begin' }, 'reliable');
            if (this.sandbox.Online.simulation) {
                this.sandbox.Online.simulation.nextState = 0;
                this.sandbox.Online.simulation.publish(false);
            }
        }
    }

    expirePlayer(playerId) {
        if (this.destroyed || !this.initialized) return;
        this.sandbox.Online.simulation?.disconnect(playerId);
        this.members = this.members.filter(m => m.id !== playerId);
        this.sandbox.Online.members = this.sandbox.Online.members.filter(m => m.id !== playerId);
        this.sandbox.Online.peers.delete(playerId);
        this.readyIds.delete(playerId);
        if (!this.started && this.members.length > 0 && this.members.every(m => this.readyIds.has(m.id))) {
            this.beginMatch();
            return;
        }
        if (this.started && !this.sandbox.Game.result) {
            const hasOrder = this.members.some(m => m.team === 'order');
            const hasChaos = this.members.some(m => m.team === 'chaos');
            if (!hasOrder || !hasChaos) {
                this.sandbox.Main.endMatch(hasOrder, 0, 'Đội đối diện đã rời trận.');
            }
        }
    }

    stopLoop() {
        if (this.tickTimer) { clearInterval(this.tickTimer); this.tickTimer = null; }
        if (this.loadGraceTimer) { clearTimeout(this.loadGraceTimer); this.loadGraceTimer = null; }
    }

    destroy() {
        this.destroyed = true;
        this.stopLoop();
        this.modules.clear();
        this.sandbox = null;
        this.context = null;
    }
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = { DedicatedMatch, createNodeDataProvider };
} else {
    globalThis.__DedicatedMatch = DedicatedMatch;
}
})();
