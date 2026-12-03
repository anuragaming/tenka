/**
 * World.js
 *
 * Unified 3D Game World bridging Red Ink HUD gameplay (champion movement, combat,
 * Q/W/E/R skills, summoners, wards, relics, anvils, floating healthbars, minimap)
 * with the Three.js Map3DEngine (3 rotating ARAM: Mayhem maps from Map12.wad.client).
 */

import * as THREE from './three.js';
// Nạp các module của chế độ FPS cao cùng phiên bản, kể cả khi trình duyệt còn cache cũ.
import { Map3DEngine, GROUND_Y } from './Map3DEngine.js?v=20261202-frame-stability';
import { Lane, MINION_CFG } from './Minions.js?v=20261203-bush-roadmap-wave7';
import { Bots } from './Bots.js?v=20261203-bush-roadmap-wave7';
import { OnlineMatch } from './OnlineMatch.js?v=20261203-bush-roadmap-wave7';
import { AugmentVfx } from './AugmentVfx.js?v=20261203-active-augments';
import { AugmentPresence } from './AugmentPresence.js?v=20261203-active-augments';
import { Nav } from './Nav.js?v=20261202-rival';
import { Frostgates } from './Frostgates.js?v=20261202';
import { Bilgewater } from './Bilgewater.js?v=20261203-bush-roadmap-wave7';
import { AbilityRange, SUMMONER_RANGE } from './AbilityRange.js?v=20261203-bush-mastery';
import { ChampAudio } from './ChampAudio.js?v=20261203-bush-mastery';
import { StructureEffects } from './StructureEffects.js?v=20261202-structure-sync';
import { HealthRelics } from './HealthRelics.js?v=20261203-bush-tactics';
import { MasteryEmote } from './MasteryEmote.js?v=20261203-rival-duel';
import { PracticeTargets } from './PracticeTargets.js?v=20261203-dummy-displacement';
import { RenderPool, takeMissile, releaseMissile, faceMissile } from './RenderPool.js?v=20261203-bush-mastery';
import { createYasuo, WALLS } from '../champions/Yasuo.js?v=20261203-bush-roadmap-wave7';
import { createSoraka } from '../champions/Soraka.js?v=20261203-bush-roadmap-wave7';
import { createLeblanc } from '../champions/Leblanc.js?v=20261203-bush-roadmap-wave7';
import { createLeeSin } from '../champions/LeeSin.js?v=20261203-bush-roadmap-wave7';

/* Tướng có bộ kỹ năng + mô hình 3D đầy đủ */
const KITS = { Yasuo: createYasuo, Soraka: createSoraka, Leblanc: createLeblanc, LeeSin: createLeeSin };
// pathfindingCollisionRadius trong CharacterRecord của Nexus và Turret/HA_Nexus (26.23).
const NEXUS_PATHING_RADIUS = 304;
const NEXUS_TURRET_PATHING_RADIUS = 125;
const RENDER_SCALES = [1, .875, .75, .625];
const AUGMENT_DELIVERY = {
    ARAM_LightemUp: 'missile', ARAM_Typhoon: 'missile', ARAM_DualWield: 'missile', ARAM_MagicMissile: 'missile',
    Custom_PhantomTwin: 'echo', Custom_VoidSiphon: 'drain', Custom_ThunderChain: 'link', Custom_BlitzStep: 'link',
    Custom_ArcaneBolt: 'missile', Custom_ArcaneBarrage: 'missile', Custom_FrostSpear: 'missile',
    Custom_SpellRocketBelt: 'missile', Custom_SpellArcaneSnare: 'link', Custom_SpellWindGust: 'missile',
    Custom_SpellSparkDash: 'link', Custom_SpellSpiritHook: 'link', Custom_SpellSoulTether: 'drain',
    Custom_SpellShadowClone: 'echo', Custom_SpellBladeWaltz: 'echo', Custom_SpellVoidRiftGate: 'link',
    Custom_SpellCastleSwap: 'link', Custom_SpellSoulSwap: 'link', Custom_SpellExecutionDash: 'echo',
    Custom_SpellShadowSovereign: 'echo', Custom_SpellChronoRewind: 'echo', Custom_SpellTimeAnchor: 'echo',
};

const World = {
    get transport() { return this.engine?.currentMapId === 'bilgewater' ? this.bilgewater : this.frostgates; },
    engine: null,
    cv: null,
    mm: null,
    mctx: null,
    W: 0,
    H: 0,
    cam: { x: 1600, y: 11388 },
    camLock: true,
    mouse: { sx: 0, sy: 0, x: 0, y: 0 },
    mapImg: null,
    structures: [],
    inspected: null,
    wards: [],
    effects: [],
    augmentVfx: new AugmentVfx(),
    augmentPresence: new AugmentPresence(),
    augmentEffectSerial: 0,
    effectPool: new RenderPool(),
    effectGeometries: new Map(),
    combatText: [],
    projectiles: [],
    hover: null,
    hoverShopkeeper: null,
    firstBlood: false,
    champImg: null,
    showRange: false,
    keysPan: null,
    mmDrag: false,
    elapsed: 0,

    // 3D Gameplay Meshes
    playerGroup: null,
    playerRing: null,
    playerArrow: null,
    playerShieldMesh: null,
    playerRangeRing: null,
    destLine: null,
    fountainMesh: null,
    anvilMeshes: new Map(),
    wardMeshes: new Map(),
    fxMeshes: [],
    projMeshes: new Map(),
    _texCache: new Map(),

    /* ---------- Coordinate conversion: Game (gx, gy) <-> Riot 3D (wx, wy, wz) ---------- */
    to3D(gx, gy, yOff = 0) {
        return new THREE.Vector3(gx, GROUND_Y + yOff, MAP_SIZE - gy);
    },
    actorPosition(gx, gy) {
        const wz = MAP_SIZE - gy;
        return new THREE.Vector3(gx, this.engine.terrainHeight.actorGround(gx, wz), wz);
    },
    from3D(wx, wz) {
        return { x: wx, y: MAP_SIZE - wz };
    },
    minimapUV(wx, wz) {
        const { minX, maxX, minZ, maxZ } = this.engine.mapBounds;
        return [(wx - minX) / (maxX - minX), (maxZ - wz) / (maxZ - minZ)];
    },
    minimapPoint(clientX, clientY) {
        const r = this.mm.getBoundingClientRect();
        const u = clamp((clientX - r.left) / r.width, 0, 1);
        const v = clamp((clientY - r.top) / r.height, 0, 1);
        const { minX, maxX, minZ, maxZ } = this.engine.mapBounds;
        return this.from3D(minX + u * (maxX - minX), maxZ - v * (maxZ - minZ));
    },
    toScreen(p, yOff = 135) {
        if (!this.engine) return { x: -999, y: -999, visible: false };
        return this.engine.projectToScreen(p.x, GROUND_Y + yOff, MAP_SIZE - p.y);
    },

    /* ---------- Initialization ---------- */
    async init(onProgress = null) {
        if (Mode.is('lab')) this.practiceTargets = new PracticeTargets(this);
        ChampAudio.preload('game');
        this.mm = $('#minimap');
        this.mctx = this.mm.getContext('2d');
        this.camLock = Options.get('camLock');

        const viewport = $('#webgl-viewport');
        this.engine = new Map3DEngine(viewport, APP.mapApi || 'api/map.php');
        this.engine.setPerformanceMode(Options.get('performanceMode'));
        this.engine.setLightmaps(Options.get('lightmaps'));
        this.engine.setEnvironmentQuality(Options.get('environmentQuality'));
        this.frostgates = new Frostgates(this);
        this.bilgewater = new Bilgewater(this);
        this.structureEffects = new StructureEffects(this);
        this.healthRelics = new HealthRelics(this);
        this.masteryEmote?.clear();
        this.masteryEmote = new MasteryEmote(this);
        this.abilityRange = new AbilityRange(this);
        this.engine.skipStaticMinions = true;   // dùng hệ thống lính đường thật (Minions.js)
        const mapId = Mode.skin;
        const navReady = Nav.loadForMap(mapId);
        this.cv = this.engine.renderer.domElement;

        this.champImg = new Image();
        this.champImg.crossOrigin = 'anonymous';
        this.champImg.src = Data.img.champ(Game.st.champ.id);

        this.resize();
        addEventListener('resize', () => this.resize());
        this.bindInput();

        // Build static gameplay indicators (player token, fountain, relics, range ring, path line)
        this.buildGameplayScene();

        // Load selected 3D map (base | bilgewater | bloom)
        await this.engine.loadMap(mapId, onProgress);
        await navReady;
        if (this.engine.performanceMode && Nav.ready) this.engine.brushMask(Nav.g, new Set());
        this.loadMinimapImage(mapId);

        // Apply saved 3D graphics & camera options
        this.applyOptions();

        this.buildStructureBars();
        await this.frostgates.load(this.engine.manifest.entities?.frostgates);
        if (mapId === 'bilgewater') await this.bilgewater.load(this.engine.manifest.entities);
        await this.healthRelics.load(this.engine.manifest.entities?.healthRelics);
        if (onProgress) onProgress(97, 'Đang nạp mô hình lính (Cận chiến, Đánh xa, Xe pháo, Siêu cấp)...');
        this.lane = Lane;
        try { await Lane.init(this); } catch (e) { console.warn('[Lane]', e); }

        // Người chơi dưới dạng "đơn vị" (để bot / kỹ năng nhắm tới)
        this.buildPlayerUnit();

        // Mô hình, hoạt ảnh và kỹ năng riêng của các tướng được hỗ trợ.
        const cid = Game.st.champ.id;
        if (KITS[cid]) {
            try {
                if (onProgress) onProgress(97, `Đang nạp mô hình 3D ${Game.st.champ.name}...`);
                this.kit = await KITS[cid](this, this.playerActor(), p => onProgress && onProgress(97 + p * 1.5, `Đang nạp hoạt ảnh ${Game.st.champ.name} (${Math.round(p * 100)}%)...`));
            } catch (e) {
                console.warn('[Kit]', e);
                this.kit = null;
                Chat.sys('Không tải được tướng 3D: ' + e.message);
            }
        }

        // Tướng máy (AI) theo cấu hình phòng
        try {
            if (onProgress) onProgress(99, 'Đang khởi tạo tướng máy (AI)...');
            await Bots.init(this, this.roster || []);
            if (Bots.list.some(bot => bot.rival)) this.masteryEmote.preload().catch(error => console.warn('[MasteryEmote]', error));
        } catch (e) { console.warn('[Bots]', e); Chat.sys('Lỗi khởi tạo bot: ' + e.message); }
        if (Online.inMatch) Online.simulation = new OnlineMatch(this);
        this.applyCharacterQuality();
        $('#fb-name').textContent = Game.st.name;
        this.updateVisionSources();
        this.centerCamera();
        this.renderMinimap();
    },

    updateVisionSources() {
        const sources = { order: [], chaos: [] };
        const add = (unit, radius) => {
            if (unit?.alive && sources[unit.team]) {
                sources[unit.team].push({ unit, radius, brush: Nav.brushAt(unit.x, unit.y) });
            }
        };
        add(this.playerUnit, 1350);
        for (const bot of Bots.list) add(bot, 1350);
        for (const minion of Lane.list) add(minion, 950);
        for (const structure of this.structures) add(structure, 1350);
        for (const ward of this.wards) if (ward.end > Game.time && (!Online.guest || ward.team === 'order')) {
            sources[ward.team || 'order'].push({ unit: ward, radius: 900, brush: Nav.brushAt(ward.x, ward.y) });
        }
        this.visionSources = sources;
        this.visionCache = { order: new WeakMap(), chaos: new WeakMap() };
    },

    visibleTo(unit, team = 'order') {
        if (!unit) return false;
        if (Online.guest && unit.networkHidden) return false;
        if ((unit.subjectTeam || unit.team) === team || !this.visionSources) return true;
        const revealed = Mayhem.stateOf(unit);
        if (revealed.leeRevealTeam === team && revealed.leeRevealUntil > Game.time) return true;
        if (Mayhem.isStealthed(unit)) {
            const revealedByTrueSight = unit.lbTrueSightUntil > Game.time && unit.lbTrueSightTeam === team;
            const revealedByWard = this.wards.some(w => w.type === 'pink' && w.team === team && w.end > Game.time && dist(w, unit) < 900);
            const revealedByTurret = this.structures.some(s => s.alive && s.kind === 'turret' && s.team === team && dist(s, unit) < 850);
            if (!revealedByTrueSight && !revealedByWard && !revealedByTurret) return false;
        }
        const cache = this.visionCache[team];
        const known = cache.get(unit);
        if (known !== undefined) return known;
        const brush = Nav.brushAt(unit.x, unit.y);
        const visible = this.visionSources[team].some(({ unit: source, radius, brush: sourceBrush }) => {
            if (brush && sourceBrush !== brush) return false;
            if ((source.x - unit.x) ** 2 + (source.y - unit.y) ** 2 > radius ** 2) return false;
            return Nav.lineOfSight(source.x, source.y, unit.x, unit.y);
        });
        cache.set(unit, visible);
        return visible;
    },

    buildPlayerUnit() {
        const W = this;
        this.playerUnit = {
            isPlayer: true, isChamp: true, team: 'order', r: 65, type: 'player', id: 'player',
            get x() { return Game.st.pos.x; }, set x(v) { Game.st.pos.x = v; },
            get y() { return Game.st.pos.y; }, set y(v) { Game.st.pos.y = v; },
            get alive() { return !Game.st.dead && !Game.st.frostgate?.flight; },
            get hp() { return Game.st.hp; }, get maxHp() { return Game.s.hp; },
            get armor() { return Game.s.armor; }, get bonusArmor() { return Game.s.bonusArmor; }, get mr() { return Game.s.mr; },
            get level() { return Game.st.level; }, get name() { return Game.st.name; }, get champ() { return Game.st.champ; },
            get mesh() { return W.kit ? W.kit.group : W.playerGroup; },
        };
    },
    playerActor() {
        const W = this;
        return {
            isPlayer: true, team: 'order', unit: this.playerUnit,
            get st() { return Game.st; }, get s() { return Game.s; },
            cdLeft: k => Game.cdLeft(k), startCd: (k, sec) => Game.startCd(k, sec),
            addBuff: b => Game.addBuff(b), flash: k => HUD.flash(k), say: t => Chat.sys(t),
            sfx: n => Sfx.play(n, n === 'cast' || n === 'hit' ? Game.st.pos : null, 'order'),
            cancelRecall: () => Game.cancelRecall(), dirty: () => { HUD.dirty = true; }, recalc: () => Game.recalc(),
            aim: () => W.aimPoint(), enemies: () => W.hitList(),
            damage: (u, raw, kind, crit, aoe, effects) => W.damage(u, raw, kind, crit, aoe, effects),
        };
    },

    /** Sát thương chung giữa mọi đơn vị (bot, lính, trụ → tướng / lính / công trình / người chơi) */
    onlineAudio(event, point, volume, champ = 'yasuo', owner) {
        for (const player of Online.members) if (player.id !== Online.id && this.visibleTo(point, player.team)) {
            Online.send(player.id, { type: 'champ-sound', champ, event, x: point.x, y: point.y, volume, owner });
        }
    },
    onlineVoice(event, playerId, noInterrupt) {
        Online.send(playerId, { type: 'champ-sound', event, vo: true, noInterrupt: Boolean(noInterrupt) });
    },
    gameSound(event, point, team) {
        Sfx.play(event, point, team);
        const isSynth = typeof event === 'string' && event.startsWith('aug_');
        if (!Online.hosting || !Online.started || (!isSynth && !ChampAudio.has('game', event))) return;
        for (const player of Online.members) if (player.id !== Online.id && this.visibleTo(point, player.team)) {
            Online.send(player.id, { type: 'game-sound', event, x: point.x, y: point.y });
        }
    },

    dealDamage(src, u, raw, kind = 'phys', crit = false, aoe = false, effects = {}) {
        if (Game.result || !u || !u.alive || raw <= 0) return 0;
        if (Mayhem.isUntargetable(u) || Mayhem.isInvulnerable(u)) return 0;
        const srcUnit = src === 'me' ? this.playerUnit : src;
        if (srcUnit && !u.kind && !Mayhem.sameRealm(srcUnit, u)) return 0;
        if (src === 'me' || (src && src.isPlayer)) return this.damage(u, raw, kind, crit, aoe, effects);
        if (src?.isBot && !effects.augment) Mayhem.breakStealth(src, 'attack');
        if (u.isPowerFlower) return src?.isBot && effects.attack === 'basic' ? this.bilgewater.hitFlower(u, src) : 0;
        if (u.isMinion && aoe) raw *= MINION_CFG.aoeMult;
        if (u.kind === 'turret' || u.kind === 'inhib' || u.kind === 'nexus') return this.damageStructure(src, u, raw, crit);
        raw *= Mayhem.damageScale(src, u, effects.augment);
        if (u.isPlayer) {
            if (src?.isBot) Lane.callForHelp(src, u, effects.attack === 'basic' || effects.targeted);
            const damage = Game.hurt(raw, { name: src?.name || 'Kẻ địch', img: src?.champ ? Data.img.champ(src.champ.id) : '',
                isChamp: !!src?.isChamp, isMonster: !!src?.isMonster, stats: src?.s,
                bot: src?.isBot ? src : null, practiceTarget: src?.practiceDummy ? src : null }, kind, crit, effects.bonusArmorPen);
            if (src?.isBot && damage > 0) {
                src.dmgDealt = (src.dmgDealt || 0) + damage;
                if (effects.augment) Mayhem.recordActiveDamage(src, damage, u, kind, crit);
                else Mayhem.recordDamageScaleCredit(src, u, damage, effects, kind, crit);
            }
            if (src?.onlineId && damage > 0) Online.simulation?.combatText(src.onlineId, u, damage, kind, crit);
            this.augmentHit(src, u, damage || 0, crit, effects, kind);
            if (src?.isBot) src.heal(this.hitHealing(src.s, u, damage || 0, kind, effects.onHit));
            return damage || 0;
        }
        const res = kind === 'phys' ? Stats.armorAfterPen(u.armor || 0, u.bonusArmor, src?.s, effects.bonusArmorPen, u)
            : kind === 'magic' ? Stats.mrAfterPen(u.mr || 0, src?.s, u) : 0;
        const dmg = kind === 'true' ? raw : raw * 100 / (100 + Math.max(0, res));
        if (src?.isBot && dmg > 0) {
            src.dmgDealt = (src.dmgDealt || 0) + dmg;
            if (effects.augment) Mayhem.recordActiveDamage(src, dmg, u, kind, crit);
            else Mayhem.recordDamageScaleCredit(src, u, dmg, effects, kind, crit);
        }
        if (src?.onlineId && dmg > 0) Online.simulation?.combatText(src.onlineId, u, dmg, kind, crit);
        if (u.isBot) {
            if (src?.isBot) Lane.callForHelp(src, u, effects.attack === 'basic' || effects.targeted);
            Bots.hurt(u, dmg, src, kind, crit);
        } else if (u.practiceDummy) this.practiceTargets?.record(u, dmg, src);
        else if (u.isMinion) {
            u.hp -= dmg;
            if (u.hp <= 0) Lane.kill(u, src);
        }
        this.augmentHit(src, u, dmg, crit, effects, kind);
        if (src?.isBot && (u.isBot || u.isMinion)) src.heal(this.hitHealing(src.s, u, dmg, kind, effects.onHit));
        return dmg;
    },
    hitHealing(stats, target, damage, kind, onHit) {
        const effectiveness = target.isMinion ? Mode.aramAura.minionSustain : 1;
        return damage * ((kind === 'phys' && onHit ? stats.lifesteal : 0) + stats.omni) / 100 * effectiveness * stats.healing;
    },
    augmentHit(src, target, damage, crit, effects = {}, kind) {
        const { attack, onHit } = effects;
        if (!src?.isChamp || !src.alive || damage <= 0) return;
        const st = src.isPlayer ? Game.st : src;
        const stats = src.isPlayer ? Game.s : src.s;
        const effectiveDamage = damage * (target.isMinion ? .6 : 1);
        if (crit) {
            Mayhem.onCriticalHit(st, attack === 'basic', effectiveDamage, target);
            if (effects.critAugment) Mayhem.augmentVisual(st, effects.critAugment, 'critFacet', target, 120,
                { kind, critical: 1, subjectTeam: target.team, championHit: target.isChamp ? 1 : 0 });
        }
        Mayhem.onDamage(st, effectiveDamage, stats);
        Mayhem.onDamageDealt(st, target, damage, stats, effects);
        if (attack && onHit) Mayhem.onAttackHit(st, target, attack, effects);
        if (attack && onHit && target.alive) {
            Mayhem.runAttackProcs(st, stats, target, attack, (card, proc) => {
                this.dealDamage(src, target, proc, 'phys', false, false, { augment: true, onHit: false });
            });
        }
    },
    underEnemyTurret(p, team) {
        return this.structures.some(s => s.alive && s.kind === 'turret' && s.team !== team &&
            dist(s, p) < (s.isFountain ? MINION_CFG.fountainRange : MINION_CFG.turretRange) + 65);
    },
    blockWindProjectile(team, from, to, radius = 0, dt = 0) {
        let hit = null, first = Infinity;
        for (const w of WALLS) {
            if (team === w.team || w.dead || Game.time >= w.until) continue;
            const contact = w.kit.wallContact(w, from, to, radius, Game.time, dt);
            if (contact !== null && contact < first) { hit = w; first = contact; }
        }
        if (!hit) return false;
        hit.kit.wallHit({ x: from.x + (to.x - from.x) * first, y: from.y + (to.y - from.y) * first });
        return true;
    },

    /** Lính và tướng tại điểm trên mặt đất. */
    unitAt(p) {
        let best = null, bd = 1e9;
        const all = Lane.list.concat(Bots.list, this.practiceTargets?.list || []);
        for (const d of all) {
            if (!d.alive || !this.visibleTo(d)) continue;
            const dd = dist(d, p);
            if (dd < (d.r || 50) + 60 && dd < bd) { bd = dd; best = d; }
        }
        return best;
    },

    /* ---------- Công trình: trạng thái nứt vỡ / sụp đổ (submesh State1-3, Rubble, Destroyed) ---------- */
    structureStage(s) {
        if (!this.engine || !s.alive) return;
        if (s.kind !== 'turret' || s.isFountain) return;
        if (this.engine.currentMapId === 'bilgewater') return; // This rig has Cannon/Base and Rubble submeshes.
        const r = s.hp / s.maxHp;
        const stage = r > .66 ? 0 : r > .33 ? 1 : 2;
        if (s.stage === stage) return;
        s.stage = stage;
        this.engine.setStructureState(s.id, stage === 0 ? [] : ['State' + stage]);
        this.fx({ type: 'circle', x: s.x, y: s.y, r: 200, dur: .5, color: '#ffcf8a' });
    },
    structureDestroyed(s) {
        if (!this.engine) return 0;
        const meshes = this.engine.structureMeshes(s.id);
        const base = meshes.map(m => m.position.clone());
        const native = meshes.some(m => m.userData.actions.death);
        const duration = native ? 1.5 : .9;
        for (const mesh of meshes) mesh.userData.actions.attack?.stop();
        if (native) {
            for (const m of meshes) {
                const { actions, mixer } = m.userData;
                if (!actions.death) continue;
                mixer.stopAllAction();
                actions.death.clampWhenFinished = true;
                actions.death.reset().setLoop(THREE.LoopOnce, 1)
                    .setEffectiveTimeScale(actions.death.getClip().duration / duration).play();
            }
        }
        if (s.kind === 'nexus') {
            if (this.engine.followsChampion) this.engine.setCameraMode('moba');
            this.engine.setCameraTarget(s.wx, s.wz);
        }
        this.structAnims = this.structAnims || [];
        const burst = this.structureEffects.collapse(s);
        this.structAnims.push({ s, meshes, base, age: 0, dur: duration, native, burst });
        if (s.kind === 'turret') setTimeout(() => Score.refreshCombat(), 0);
        return duration;
    },
    structureRestore(s) {
        if (!this.engine) return;
        this.structAnims = this.structAnims?.filter(a => {
            if (a.s !== s) return true;
            this.structureEffects.releaseCollapse(a.burst);
            a.meshes.forEach((m, i) => m.position.copy(a.base[i]));
            return false;
        });
        for (const m of this.engine.structureMeshes(s.id)) {
            m.userData.mixer?.stopAllAction();
            m.userData.actions.idle?.reset().play();
        }
        s.stage = 0;
        this.engine.setStructureState(s.id, []);
    },
    updateStructAnims(dt) {
        if (!this.structAnims || !this.structAnims.length) return;
        this.structAnims = this.structAnims.filter(a => {
            a.age += dt;
            const k = a.age / a.dur;
            this.structureEffects.updateCollapse(a.burst, k);
            if (k >= 1) {
                this.structureEffects.releaseCollapse(a.burst);
                a.meshes.forEach((m, i) => m.position.copy(a.base[i]));
                const dead = a.s.kind !== 'turret' ? ['Destroyed']
                    : this.engine.currentMapId === 'bilgewater' ? ['Rubble'] : ['State3'];
                this.engine.setStructureState(a.s.id, dead);
                return false;
            }
            // Rung lắc & lún dần trước khi sụp
            if (!a.native) a.meshes.forEach((m, i) => {
                m.position.set(a.base[i].x + (Math.random() - .5) * 26 * (1 - k), a.base[i].y - 60 * k * k, a.base[i].z + (Math.random() - .5) * 26 * (1 - k));
            });
            return true;
        });
    },

    structureShotOrigin(s) {
        const tip = this.structureEffects.muzzle(s);
        if (tip) return { ...this.from3D(tip.x, tip.z), h: tip.y - GROUND_Y };
        return { x: s.x, y: s.y, h: s.isFountain ? 300 : (s.hOff || 400) * .8 };
    },

    playStructureAttack(s) {
        for (const mesh of s.meshes) {
            const { idle, attack } = mesh.userData.actions;
            if (!attack) continue;
            idle?.fadeOut(.08);
            attack.reset().setLoop(THREE.LoopOnce, 1).setDuration(.65).fadeIn(.07).play();
        }
    },

    buildStructureBars() {
        $$('.floatbar.struct').forEach(e => e.remove());
        this.structures = [];
        const ents = this.engine?.manifest?.entities;
        if (!ents) return;

        const addStruct = (ent, kind) => {
            const isFountain = !!ent.isFountain || /fountain/i.test(ent.id || '');
            const maxHp = isFountain ? 9999 : (kind === 'nexus' ? 5500 : kind === 'inhib' ? 4000 : 5000);
            const mayhemTurret = Mode.is('mayhem') && kind === 'turret' && !isFountain;
            const armor = isFountain ? 999 : (kind === 'nexus' ? 0 : kind === 'inhib' ? 20 : mayhemTurret ? 120 : 70);
            const mr = armor;
            const plateCount = mayhemTurret && /turret_(outer|inhib)/i.test(ent.id) ? 3 : 0;
            const ad    = isFountain ? 1000 : (kind === 'turret' ? 185 : 0);
            const hOff  = kind === 'nexus' ? 370 : kind === 'inhib' ? 260 : 410;
            const r     = this.engine.structureRadius(ent.id) || (kind === 'nexus' ? 385 : kind === 'inhib' ? 240 : 175);
            let collisionRadius = r + 25;
            if (kind === 'nexus') collisionRadius = NEXUS_PATHING_RADIUS;
            else if (kind === 'turret' && /_turret_nexus_[12]$/.test(ent.id)) collisionRadius = NEXUS_TURRET_PATHING_RADIUS;
            const gPos  = this.from3D(ent.position[0], ent.position[2]);
            const label = kind === 'nexus' ? 'Nhà Chính'
                : kind === 'inhib' ? 'Nhà Lính' : '';

            let bar = null;
            if (!isFountain) {
                bar = el('div', { class: `floatbar struct ${ent.team} ${kind}${plateCount ? ' plated' : ''}` },
                    `${label ? `<span class="sb-lbl">${label}</span>` : ''}<div class="sb-frame"><div class="sb-hp"><i></i><s></s></div></div>`);
                $('#world-overlay').appendChild(bar);
            }

            this.structures.push({
                id: ent.id,
                name: ent.name,
                team: ent.team, // 'order' | 'chaos'
                kind,           // 'turret' | 'inhib' | 'nexus'
                isFountain,
                x: gPos.x,
                y: gPos.y,
                wx: ent.position[0],
                wy: ent.position[1],
                wz: ent.position[2],
                hOff,
                r,
                collisionRadius,
                hp: maxHp,
                maxHp,
                ad,
                ap: 0,
                armor,
                mr,
                plateCount, plates: plateCount, bulwark: [],
                as: kind === 'turret' ? 0.83 : 0,
                ms: 0,
                lvl: 1,
                alive: true,
                meshes: this.engine.structureMeshes(ent.id),
                bar,
                barFill: bar?.querySelector('.sb-hp i')
            });
        };

        for (const t of (ents.turrets || [])) addStruct(t, 'turret');
        for (const s of (ents.structures || [])) {
            const kind = /nexus/i.test(s.id) ? 'nexus' : 'inhib';
            addStruct(s, kind);
        }
        this.structureEffects.rebuild();
    },

    pickStructure(sx, sy, ground, approximate = false) {
        if (this.engine.isSwitchingMap) return null;
        const nearby = this.structures.filter(s => s.alive && !s.isFountain && dist(s, ground) <= s.r + 1100);
        if (approximate) return this.engine.pickStructureBounds(sx, sy, nearby);
        const meshes = nearby.flatMap(s => s.meshes.filter(mesh => mesh.visible));
        const id = this.engine.raycastStructure(sx, sy, meshes);
        return id ? nearby.find(s => s.id === id) : null;
    },

    structureHealthVisible(s) {
        return s.alive && (s.team !== 'chaos' || Lane.targetable(s));
    },

    canAttackTarget(target, team = 'order') {
        if (!target?.alive || Mayhem.isUntargetable(target)) return false;
        if (team === 'order' && this.playerUnit && !target.kind && !Mayhem.sameRealm(this.playerUnit, target)) return false;
        return target.kind ? target.team !== team && Lane.targetable(target) : this.visibleTo(target, team);
    },

    attackMoveTarget(p, range, team = 'order') {
        // Ưu tiên đơn vị đang giao tranh rồi mới đến công trình.
        for (const candidates of [this.hitList(team), this.structures]) {
            let best = null, distance = range;
            for (const target of candidates) {
                if (!this.canAttackTarget(target, team)) continue;
                const edge = dist(p, target) - target.r;
                if (edge <= distance) { best = target; distance = edge; }
            }
            if (best) return best;
        }
        return null;
    },

    loadMinimapImage(mapId) {
        this.mapImg = new Image();
        this.mapImg.crossOrigin = 'anonymous';
        this.mapImg.onload = () => { try { this.renderMinimap(); } catch (e) {} };
        const revision = this.engine.manifest?.minimap?.hash || '';
        this.mapImg.src = `${APP.mapApi || 'api/map.php'}?action=minimap&map=${encodeURIComponent(mapId)}&format=png&v=${encodeURIComponent(revision)}`;
    },

    applyOptions() {
        if (!this.engine) return;
        this.engine.setPerformanceMode(Options.get('performanceMode'));
        if (!this.engine.performanceMode) this.renderBudget = null;
        this.applyRenderResolution();
        this.applyCharacterQuality();
        this.engine.setBrightness(Options.get('brightness') ?? 100);
        const environment = Options.get('environmentQuality');
        this.engine.setEnvironmentQuality(environment);
        this.engine.setLightmaps(Options.get('lightmaps'));
        this.engine.setWeather(Options.get('weather'), Options.get('effectsQuality'));
        this.engine.setAmbientEntities(Options.get('ambientEntities') ?? true);
        if (this.playerShadow) {
            const quality = Options.get('shadowQuality');
            this.playerShadow.visible = quality !== 'low';
            this.playerShadow.material.uniforms.softness.value = { medium: .18, high: .38, ultra: .58 }[quality] ?? .38;
        }
        const wasFollowing = this.engine.followsChampion;
        this.engine.setCameraMode(Options.get('cameraMode') || 'moba');
        if (this.engine.followsChampion) this.updateChampionCamera(0);
        else if (wasFollowing) this.centerCamera();
    },

    applyRenderResolution() {
        const engine = this.engine;
        const renderer = engine.renderer;
        const deviceDpr = Math.min(window.devicePixelRatio || 1, 2);
        const mobileDpr = { low: 1, medium: 1, high: 1.5, ultra: 2 }[Options.get('environmentQuality')] ?? 1;
        const autoDpr = Math.min(deviceDpr, engine.performanceMode ? 1 : engine.isMobile ? mobileDpr : deviceDpr);
        const resolution = String(Options.get('renderResolution'));
        const [width, height] = resolution.split('x').map(Number);
        const dpr = resolution.endsWith('%') ? autoDpr * Number.parseFloat(resolution) / 100
            : width > 0 && height > 0 ? Math.min(deviceDpr, width / engine.viewportWidth, height / engine.viewportHeight) : autoDpr;
        const scale = engine.performanceMode ? RENDER_SCALES[this.renderBudget?.step ?? 0] : 1;
        const pixelRatio = dpr * scale;
        if (renderer.getPixelRatio() !== pixelRatio) renderer.setPixelRatio(pixelRatio);
    },

    sampleFrameTime(seconds) {
        if (!this.engine?.performanceMode) return;
        const state = this.renderBudget ||= { step: 0, frames: 0, slow: 0, seconds: 0, stable: 0 };
        if (seconds <= 0 || seconds > .25) return;
        state.seconds += seconds;
        state.frames++;
        if (seconds > .019) state.slow++;
        if (state.seconds < 1.5 || state.frames < 24) return;
        const mean = state.seconds / state.frames;
        const slow = state.slow / state.frames;
        state.stable = mean <= .0178 && slow < .08 ? state.stable + state.seconds : 0;
        const step = state.step;
        if (mean > .019 && slow > .28) state.step = Math.min(step + 1, RENDER_SCALES.length - 1);
        else if (state.stable >= 4.5) state.step = Math.max(step - 1, 0);
        state.frames = state.slow = state.seconds = 0;
        if (state.step !== step) {
            state.stable = 0;
            this.applyRenderResolution();
        }
    },

    applyCharacterQuality() {
        const quality = Options.get('characterQuality');
        for (const kit of [this.kit, ...Bots.list.map(bot => bot.kit)]) {
            if (!kit?.group || kit.group.userData.textureQuality === quality) continue;
            kit.group.userData.textureQuality = quality;
            kit.group.traverse(mesh => {
                if (mesh.isMesh) this.engine.setTextureQuality(Array.isArray(mesh.material) ? mesh.material : [mesh.material], quality);
            });
        }
    },

    resize() {
        this.W = innerWidth;
        this.H = innerHeight;
        if (this.engine) {
            this.engine.resize();
            this.applyRenderResolution();
        }
    },

    centerCamera() {
        const p = Game.st.pos;
        this.cam.x = p.x;
        this.cam.y = p.y;
        if (this.engine?.followsChampion) {
            this.engine.viewFacing = null;
            this.updateChampionCamera(0);
        } else this.engine?.setCameraTarget(this.cam.x, MAP_SIZE - this.cam.y);
    },

    setCameraLock(locked) {
        this.camLock = locked;
        $('#mm-camlock')?.classList.toggle('on', locked);
    },

    focusMap(point) {
        this.setCameraLock(false);
        this.cam.x = clamp(point.x, 0, MAP_SIZE);
        this.cam.y = clamp(point.y, 0, MAP_SIZE);
        this.engine.setCameraTarget(this.cam.x, MAP_SIZE - this.cam.y);
    },

    audioListener() {
        const engine = this.engine;
        if (!engine) return null;
        const target = engine.controls.target;
        const right = engine.camera.matrixWorld.elements;
        return { ...this.from3D(target.x, target.z), rightX: right[0] * engine.screenXSign, rightY: -right[2] * engine.screenXSign };
    },

    updateChampionCamera(dt) {
        const { pos, facing } = Game.st;
        const direction = facing ?? Math.atan2(Lane.dir?.y ?? -1, Lane.dir?.x ?? 1);
        const position = dt > 0 && this.kit && !Game.st.frostgate?.flight
            ? this.kit.group.position : this.actorPosition(pos.x, pos.y);
        this.engine.aimChampionCamera(position, direction, dt);
    },

    /* ---------- 3D Token & Gameplay Meshes ---------- */
    makeCircularPortraitTexture(url, borderHex = '#f0c64a') {
        const key = `${url}|${borderHex}`;
        if (this._texCache.has(key)) return this._texCache.get(key);

        const size = 256;
        const canvas = document.createElement('canvas');
        canvas.width = canvas.height = size;
        const ctx = canvas.getContext('2d');

        const draw = (img) => {
            ctx.clearRect(0, 0, size, size);
            ctx.save();
            ctx.beginPath();
            ctx.arc(size / 2, size / 2, size / 2 - 10, 0, Math.PI * 2);
            ctx.closePath();
            ctx.fillStyle = '#111419';
            ctx.fill();
            if (img) {
                ctx.clip();
                ctx.drawImage(img, 8, 8, size - 16, size - 16);
            }
            ctx.restore();
            ctx.strokeStyle = borderHex;
            ctx.lineWidth = 14;
            ctx.beginPath();
            ctx.arc(size / 2, size / 2, size / 2 - 10, 0, Math.PI * 2);
            ctx.stroke();
        };
        draw(null);

        const tex = new THREE.CanvasTexture(canvas);
        tex.colorSpace = THREE.SRGBColorSpace;
        const img = new Image();
        img.crossOrigin = 'anonymous';
        img.onload = () => { draw(img); tex.needsUpdate = true; };
        img.src = url;

        this._texCache.set(key, tex);
        return tex;
    },

    buildGameplayScene() {
        const grp = this.engine.groups.gameplay;

        // 1. Fountain heal aura
        const fGeo = new THREE.RingGeometry(240, 720, 48);
        fGeo.rotateX(-Math.PI / 2);
        const fMat = new THREE.MeshBasicMaterial({
            color: 0x3aa0ff,
            transparent: true,
            opacity: 0.16,
            side: THREE.DoubleSide,
            depthWrite: false,
        });
        this.fountainMesh = new THREE.Mesh(fGeo, fMat);
        this.fountainMesh.position.copy(this.to3D(FOUNTAIN.x, FOUNTAIN.y, 4));
        grp.add(this.fountainMesh);

        // 2. Player Champion 3D Token
        this.playerGroup = new THREE.Group();
        const champTex = this.makeCircularPortraitTexture(Data.img.champ(Game.st.champ.id), '#f0c64a');

        const baseGeo = new THREE.CylinderGeometry(72, 80, 18, 32);
        const baseMat = new THREE.MeshStandardMaterial({ color: 0x1a1d24, roughness: 0.5, metalness: 0.4 });
        const baseMesh = new THREE.Mesh(baseGeo, baseMat);
        baseMesh.position.y = 9;
        this.playerGroup.add(baseMesh);

        const discGeo = new THREE.CircleGeometry(70, 32);
        discGeo.rotateX(-Math.PI / 2);
        const discMat = new THREE.MeshBasicMaterial({ map: champTex, transparent: true });
        const discMesh = new THREE.Mesh(discGeo, discMat);
        discMesh.position.y = 20;
        this.playerGroup.add(discMesh);
        this.playerBrushMesh = discMesh;

        const ringGeo = new THREE.RingGeometry(78, 92, 36);
        ringGeo.rotateX(-Math.PI / 2);
        this.playerRing = new THREE.Mesh(ringGeo, new THREE.MeshBasicMaterial({
            color: 0xf0c64a, side: THREE.DoubleSide, transparent: true, opacity: 0.9, depthWrite: false
        }));
        this.playerRing.position.y = 4;
        this.playerGroup.add(this.playerRing);

        this.playerShadow = new THREE.Mesh(new THREE.PlaneGeometry(180, 155).rotateX(-Math.PI / 2), new THREE.ShaderMaterial({
            uniforms: { softness: { value: .38 } },
            transparent: true,
            depthWrite: false,
            vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
            fragmentShader: `uniform float softness;
                varying vec2 vUv;
                void main() {
                    float radius = length(vUv * 2.0 - 1.0);
                    gl_FragColor = vec4(0.025, 0.028, 0.038, 0.42 * (1.0 - smoothstep(1.0 - softness, 1.0, radius)));
                }`
        }));
        this.playerShadow.position.y = 2;
        this.playerGroup.add(this.playerShadow);

        // Facing arrow
        const arrowShape = new THREE.Shape();
        arrowShape.moveTo(118, 0);
        arrowShape.lineTo(88, -18);
        arrowShape.lineTo(88, 18);
        arrowShape.closePath();
        const arrowGeo = new THREE.ShapeGeometry(arrowShape);
        arrowGeo.rotateX(-Math.PI / 2);
        this.playerArrow = new THREE.Mesh(arrowGeo, new THREE.MeshBasicMaterial({ color: 0xf0c64a, side: THREE.DoubleSide }));
        this.playerArrow.position.y = 12;
        this.playerGroup.add(this.playerArrow);

        // Shield sphere
        const shieldGeo = new THREE.SphereGeometry(102, 24, 16);
        this.playerShieldMesh = new THREE.Mesh(shieldGeo, new THREE.MeshBasicMaterial({
            color: 0xffffff, transparent: true, opacity: 0.25, wireframe: true
        }));
        this.playerShieldMesh.position.y = 50;
        this.playerShieldMesh.visible = false;
        this.playerGroup.add(this.playerShieldMesh);

        // Attack range ring (A / Shift)
        const rGeo = new THREE.RingGeometry(0.985, 1.0, 64);
        rGeo.rotateX(-Math.PI / 2);
        this.playerRangeRing = new THREE.Mesh(rGeo, new THREE.MeshBasicMaterial({
            color: 0x90e0ef, side: THREE.DoubleSide, transparent: true, opacity: 0.45, depthWrite: false
        }));
        this.playerRangeRing.position.y = 6;
        this.playerRangeRing.visible = false;
        this.playerGroup.add(this.playerRangeRing);

        grp.add(this.playerGroup);

        // 3. Move destination path line
        const lineGeo = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3()]);
        this.destLine = new THREE.Line(lineGeo, new THREE.LineBasicMaterial({ color: 0x5fd16b, transparent: true, opacity: 0.55 }));
        this.destLine.visible = false;
        grp.add(this.destLine);

    },

    /** Mục tiêu địch có thể bị kỹ năng và đòn đánh nhắm tới. */
    hitList(team = 'order') {
        const out = Lane.enemiesOf(team);
        for (const b of Bots.list) if (b.team !== team && b.alive) out.push(b);
        if (team === 'order' && this.practiceTargets) for (const d of this.practiceTargets.list) out.push(d);
        if (team !== 'order' && this.playerUnit?.alive) out.push(this.playerUnit);
        return out;
    },

    enemyAt(p) {
        let best = null, bd = 1e9;
        for (const d of this.hitList()) {
            if (!d.alive || !this.visibleTo(d)) continue;
            const dd = dist(d, p);
            if (dd < d.r + 55 && dd < bd) { bd = dd; best = d; }
        }
        return best;
    },
    nearestEnemy(p, range, team = 'order') {
        let best = null, bd = range;
        for (const d of this.hitList(team)) {
            if (!d.alive || !this.visibleTo(d, team)) continue;
            const dd = dist(d, p);
            if (dd < bd) { bd = dd; best = d; }
        }
        return best;
    },

    /* ---------- Combat & Damage ---------- */
    damageStructure(src, unit, raw, crit) {
        const team = src === 'me' ? 'order' : src?.team;
        if (team === unit.team) return 0;
        if (!Lane.targetable(unit)) {
            if (src === 'me') this.float(unit, 'Bất khả xâm phạm', 'immune');
            return 0;
        }
        const damage = Lane.hitStructure(unit, raw, src);
        if (src === 'me') {
            if (damage > 0) Game.st.dmgDealt = (Game.st.dmgDealt || 0) + damage;
            this.float(unit, damage, 'phys', { crit });
        } else {
            if (src?.isBot && damage > 0) src.dmgDealt = (src.dmgDealt || 0) + damage;
            if (src?.onlineId && damage > 0) Online.simulation?.combatText(src.onlineId, unit, damage, 'phys', crit);
        }
        return damage;
    },

    damage(d, raw, kind = 'phys', crit = false, aoe = false, effects = {}) {
        const { onHit = true, bonusArmorPen = 0, augment = false } = effects;
        if (Game.result || !d || !d.alive) return 0;
        if (Mayhem.isUntargetable(d) || Mayhem.isInvulnerable(d)) {
            this.float(d, 'Miễn nhiễm', 'immune');
            return 0;
        }
        if (!d.kind && !Mayhem.sameRealm(this.playerUnit, d)) return 0;
        if (!augment) Mayhem.breakStealth(Game.st, 'attack');
        if (d.isPowerFlower) return effects.attack === 'basic' ? this.bilgewater.hitFlower(d) : 0;
        const s = Game.s;
        // Công trình: chỉ đánh được khi các công trình phía trước đã bị phá
        if (d.kind === 'turret' || d.kind === 'inhib' || d.kind === 'nexus') return this.damageStructure('me', d, raw, crit);
        if (d.isMinion && aoe) raw *= MINION_CFG.aoeMult;           // lính chịu 75% sát thương diện rộng
        const credits = d.practiceDummy && !augment ? [] : null;
        if (credits && crit && effects.critAugment && effects.critMultiplier > 1) {
            credits.push({ card: effects.critAugment, factor: effects.critMultiplier });
        }
        raw *= Mayhem.damageScale(this.playerUnit, d, augment, credits);
        if (d.isBot) Lane.callForHelp('me', d, effects.attack === 'basic' || effects.targeted === true);
        let res = 0;
        if (kind === 'phys') res = Stats.armorAfterPen(d.armor, d.bonusArmor, s, bonusArmorPen, d);
        else if (kind === 'magic') res = Stats.mrAfterPen(d.mr || 0, s, d);
        const dmg = kind === 'true' ? raw : raw * 100 / (100 + res);
        if (dmg > 0) {
            if (augment) Mayhem.recordActiveDamage(Game.st, dmg, d, kind, crit);
            else Mayhem.recordDamageScaleCredit(this.playerUnit, d, dmg, effects, kind, crit);
        }
        if (d.isBot) Bots.hurt(d, dmg, 'me', kind, crit);
        else if (d.practiceDummy) this.practiceTargets?.record(d, dmg, this.playerUnit,
            augment ? Mayhem.activeDamageCard(Game.st) : null, credits);
        else d.hp -= dmg;
        d.hitAt = Game.time;
        Game.st.dmgDealt = (Game.st.dmgDealt || 0) + dmg;
        this.float(d, dmg, kind, { crit });
        const heal = this.hitHealing(s, d, dmg, kind, onHit);
        if (heal > 0) Game.st.hp = Math.min(s.hp, Game.st.hp + heal);
        if (d.hp <= 0 && d.isMinion) Lane.kill(d, 'me');
        if (d.practiceDummy) {
            d.hitDepth++;
            try { this.augmentHit(this.playerUnit, d, dmg, crit, effects, kind); }
            finally { d.hitDepth--; }
        } else this.augmentHit(this.playerUnit, d, dmg, crit, effects, kind);
        return dmg;
    },

    float(p, value, kind, { incoming = false, crit = false } = {}) {
        if (!this.engine) return;
        const reward = kind === 'gold' || kind === 'xp' || kind === 'level';
        const hostile = !reward && p.team === 'chaos';
        if (hostile && !this.visibleTo(p)) return;
        if (!reward && !Options.get('dmgNumbers')) return;
        const amount = typeof value === 'number' ? Math.round(value) : value;
        if (typeof amount === 'number' && (!Number.isFinite(amount) || amount <= 0)) return;

        const level = kind === 'level';
        if (level) {
            const previous = this.combatText.findIndex(t => t.kind === 'level');
            if (previous >= 0) this.combatText.splice(previous, 1)[0].node.remove();
        }
        const positive = kind === 'gold' || kind === 'xp' || kind === 'heal';
        const label = level ? `${APP.T.level_up} ${amount}` : `${positive ? '+' : ''}${amount}${kind === 'xp' ? ' XP' : ''}`;
        const node = el('div', { class: 'combat-text-anchor', 'aria-hidden': 'true' });
        const popup = el('span', { class: `combat-text is-${kind}` });
        popup.classList.toggle('is-incoming', incoming);
        popup.classList.toggle('is-crit', crit);
        popup.textContent = label;
        node.appendChild(popup);

        const now = performance.now();
        const height = level || kind === 'xp' ? 220 : kind === 'gold' ? 190 : incoming ? 155 : 130;
        const lifetime = reward ? 1150 : 850;
        const nearby = this.combatText.filter(t => now - t.started < 250 && t.kind === kind && dist(t, p) < 190).length;
        const offset = nearby === 0 ? 0 : Math.ceil(nearby / 2) * (nearby % 2 ? 1 : -1);
        node.style.setProperty('--pop-x', `${clamp(offset, -3, 3) * (reward ? 58 : 33)}px`);
        node.style.setProperty('--pop-time', `${lifetime}ms`);
        this.combatText.push({ x: p.x, y: p.y, height, node, kind, hostile, started: now, end: now + lifetime });
        if (this.combatText.length > 48) this.combatText.shift().node.remove();
        $('#world-overlay').appendChild(node);
    },

    placeCombatText() {
        const now = performance.now();
        for (let i = this.combatText.length - 1; i >= 0; i--) {
            const text = this.combatText[i];
            if (now >= text.end || (text.hostile && !this.visibleTo(text))) {
                text.node.remove();
                this.combatText.splice(i, 1);
                continue;
            }
            const p = this.toScreen(text, text.height);
            text.node.hidden = !p.visible;
            if (p.visible) text.node.style.transform = `translate3d(${p.x}px, ${p.y}px, 0)`;
        }
    },

    clearCombatText() {
        for (const text of this.combatText) text.node.remove();
        this.combatText.length = 0;
    },

    /* ---------- 3D Visual Effects ---------- */
    augmentFx(o) {
        const context = Mayhem._ctx;
        if (!context?.card) { this.fx(o); return; }
        const { st, card } = context;
        o.augmentKey = card.key;
        o.tier = card.r;
        o.team = st === Game.st ? 'order' : st.team;
        o.owner = Mayhem.visualOwner(st);
        if (!o.phase) {
            if (o.type === 'mark') o.phase = 'pickup';
            else if (o.type === 'ult' || o.type === 'bolt') o.phase = 'burst';
            else if ((o.type === 'circle' && o.r >= 220 || o.type === 'line') && o.dur >= .65) o.phase = 'warning';
            else if (o.type === 'circle' && context.visuals?.some(v => v.phase === 'shield')) o.phase = 'shield';
            else if (o.type === 'circle' && o.r >= 220) o.phase = 'burst';
            else if (o.type === 'dash') o.phase = AUGMENT_DELIVERY[card.key] || 'trail';
            else if (o.type === 'line') o.phase = 'trail';
            else o.phase = context.detail?.attack === 'basic' ? 'strike' :
                context.detail?.attack === 'ability' ? 'spellHit' : 'impact';
        }
        const contact = context.visuals?.find(v => v.phase === o.phase && dist(v.point, o) < 50);
        if (contact?.data) Object.assign(o, contact.data);
        if (o.ang == null && (o.phase === 'strike' || o.phase === 'spellHit')) {
            o.ang = Math.atan2(o.y - st.pos.y, o.x - st.pos.x);
        }
        (context.explicit ||= []).push(o);
        if (o.phase === 'pickup' || o.phase === 'warning' || o.phase === 'decoy') o.effectId = ++this.augmentEffectSerial;
        if (o.phase === 'warning') context.warning = o;
        this.fx(o);
    },
    stopAugmentEffect(o) {
        o.dur = 0;
        if (o.effectId && Online.inMatch && Online.hosting && Online.started) {
            Online.simulation?.sendEffect({ type: 'augment-cancel', x: o.x, y: o.y, effectId: o.effectId, recipients: o.recipients });
        }
    },
    fx(o) {
        if (o.type === 'augment-cancel') { this.augmentVfx.cancel(o.effectId); return; }
        if (o.type === 'mastery7') {
            this.masteryEmote?.show(o.unit || o, o.playerKill === true || Boolean(o.owner && o.owner === Online.id));
            if (Online.inMatch && Online.hosting && Online.started) Online.simulation?.sendEffect(o);
            return;
        }
        if (!Online.guest || !o.augmentKey || !Number.isFinite(o.t0)) o.t0 = Game.time;
        if (Online.inMatch && Online.hosting && Online.started && !o.local && (o.type !== 'mark' || o.augmentKey)) Online.simulation?.sendEffect(o);
        if (o.augmentKey) {
            if (Online.guest && Online.team === 'chaos') {
                if (o.team) o.team = o.team === 'chaos' ? 'order' : 'chaos';
                if (o.subjectTeam) o.subjectTeam = o.subjectTeam === 'chaos' ? 'order' : 'chaos';
            }
            this.augmentVfx.add(this, o);
            return;
        }
        this.effects.push(o);
        if (!this.engine) return;

        const ring = ['mark', 'circle', 'ult', 'flash'].includes(o.type);
        const key = ring ? 'ring' : o.type;
        if (!['ring', 'line', 'dash', 'slash', 'bolt'].includes(key)) return;
        let geometry = this.effectGeometries.get(key);
        if (!geometry) {
            if (ring) geometry = new THREE.RingGeometry(.78, 1, 36).rotateX(-Math.PI / 2);
            else if (key === 'line' || key === 'dash') {
                geometry = new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2);
                if (key === 'line') geometry.translate(.5, 0, 0);
            } else if (key === 'slash') geometry = new THREE.RingGeometry(45, 90, 20, 1, -.9, 1.8).rotateX(-Math.PI / 2);
            else geometry = new THREE.CylinderGeometry(10, 22, 650, 8);
            this.effectGeometries.set(key, geometry);
        }
        const mesh = this.effectPool.take(key, () => new THREE.Mesh(geometry, new THREE.MeshBasicMaterial({
            transparent: true, side: key === 'bolt' ? THREE.FrontSide : THREE.DoubleSide,
            depthWrite: key === 'bolt',
        })));
        mesh.rotation.set(0, 0, 0);
        mesh.scale.setScalar(1);
        mesh.material.color.set(key === 'slash' ? '#ffffff' : o.color || '#ffffff');
        mesh.material.opacity = ring ? .85 : key === 'line' ? .75 : key === 'dash' ? .7 : .9;
        if (ring) {
            const r = o.r || (o.type === 'flash' ? 110 : 52);
            mesh.scale.set(r, 1, r);
            mesh.position.copy(this.to3D(o.x, o.y, 10));
        } else if (key === 'line') {
            mesh.scale.set(o.len, 1, o.w || 90);
            mesh.position.copy(this.to3D(o.x, o.y, 20));
            mesh.rotation.y = o.ang;
        } else if (key === 'dash') {
            const p1 = this.to3D(o.x, o.y, 26);
            const p2 = this.to3D(o.x2, o.y2, 26);
            mesh.scale.set(p1.distanceTo(p2), 1, 56);
            mesh.position.copy(p1).lerp(p2, 0.5);
            mesh.rotation.y = Math.atan2(-(p2.z - p1.z), p2.x - p1.x);
        } else if (key === 'slash') {
            mesh.position.copy(this.to3D(o.x, o.y, 35));
            mesh.rotation.y = o.ang;
        } else mesh.position.copy(this.to3D(o.x, o.y, 325));
        this.engine.groups.gameplay.add(mesh);
        o.mesh = mesh;
    },

    autoAttack(d) {
        if (this.kit) return this.kit.autoAttack(d);
        const st = Game.st, s = Game.s;
        if (this.fallbackAttack?.state === st) return;
        this.fallbackAttack = { state: st, target: d, previousAttack: st.lastAttack, at: Game.time + .2 / s.as };
        st.lastAttack = Game.time;
    },

    interruptBasicAttack(nextTarget = null) {
        if (this.kit) return this.kit.cancelBasicAttack(nextTarget);
        const attack = this.fallbackAttack;
        if (!attack || attack.state !== Game.st || attack.target === nextTarget || attack.at - Game.time <= ATTACK_COMMIT_WINDOW) return false;
        this.fallbackAttack = null;
        Game.st.lastAttack = attack.previousAttack;
        return true;
    },

    releaseFallbackAttack() {
        const attack = this.fallbackAttack;
        if (!attack) return;
        const st = Game.st, s = Game.s;
        if (attack.state !== st || st.dead || Mayhem.isHardCC(this.playerUnit) || Mayhem.isActionLocked(this.playerUnit)) {
            this.fallbackAttack = null;
            if (attack.state === st) st.lastAttack = attack.previousAttack;
            return;
        }
        if (Game.time < attack.at) return;
        this.fallbackAttack = null;
        const d = attack.target;
        if (!this.canAttackTarget(d) || dist(st.pos, d) > s.range + (d.r || 0) + 160) return;
        const crit = Math.random() * 100 < s.crit;
        const raw = s.ad * (crit ? (s.critDamage || 1.75) : 1);
        const onHit = () => {
            this.damage(d, raw, 'phys', crit, false, { attack: 'basic', onHit: true });
            if (st.resource === 'fury') st.mp = Math.min(Game.s.mp, st.mp + 5);
            Sfx.play('hit', d, 'order');
        };
        if (s.range >= 300) {
            this.spawnProjectile({ x: st.pos.x, y: st.pos.y, target: d, speed: 2000, color: '#ffd36a', size: 16, onHit });
        } else {
            onHit();
            this.fx({ type: 'slash', x: d.x, y: d.y, dur: .18, ang: Math.atan2(d.y - st.pos.y, d.x - st.pos.x) });
        }
    },

    stopMovement() {
        this.setAttackMoveAiming(false);
        if (Online.guest) { Online.simulation?.cancelPredict(); Online.action('stop'); return; }
        this.transport?.stop();
        this.interruptBasicAttack();
        const st = Game.st;
        st.dest = st.target = null;
        st.attackMove = false;
        st.attackStopped = true;
    },

    spawnProjectile(p) {
        p.team ||= p.target === 'me' ? 'chaos' : 'order';
        if (this.engine && !p.noMesh) {
            const mesh = takeMissile(p.size || 14, p.color || '#ffd36a', 1, false, p.skin);
            mesh.position.copy(this.to3D(p.x, p.y, p.h ?? 48));
            if (p.target && typeof p.target === 'object') faceMissile(mesh, this.engine.camera, p.target.x - p.x, p.target.y - p.y);
            this.engine.groups.gameplay.add(mesh);
            p.mesh = mesh;
        }
        this.projectiles.push(p);
        return p;
    },

    /* ---------- Spells Q W E R ---------- */
    cast(key, aim = null) {
        if (Game.st.silencedUntil > Game.time) return;
        if (Online.guest) { Online.simulation?.cancelPredict(); Online.action(key, aim || this.aimPoint()); return; }
        if (Game.result || Game.st.frostgate?.flight) return;
        this.transport?.stop();
        if (this.kit && this.kit.cast(key, aim)) return;
        const st = Game.st, s = Game.s, sp = Game.spell(key);
        if (st.dead || Mayhem.isHardCC(this.playerUnit) || Mayhem.isActionLocked(this.playerUnit)) return;
        if (st.ranks[key] === 0) { Chat.sys('Kỹ năng chưa được học.'); Sfx.play('error'); return; }
        if (Game.cdLeft(key) > 0) { Sfx.play('error'); return; }
        const cost = Game.spellCost(key);
        if (cost > st.mp + 0.01) { Chat.sys(`Không đủ ${st.resource === 'energy' ? 'nội năng' : 'năng lượng'}.`); Sfx.play('error'); return; }
        this.interruptBasicAttack();
        Mayhem.breakStealth(st, 'cast');
        st.mp -= cost;
        Game.cancelRecall();
        Game.startCd(key, Game.spellCd(key));
        HUD.flash(key);
        Sfx.play('cast', st.pos, 'order');

        const r = st.ranks[key], idx = KEYS.indexOf(key);
        const magic = st.champ.info.magic > st.champ.info.attack;
        let base = sp.effect && sp.effect[1] && sp.effect[1][r];
        const defaults = [[0, 60, 100, 140, 180, 220], [0, 50, 85, 120, 155, 190], [0, 45, 75, 105, 135, 165], [0, 150, 275, 400]];
        if (!base || base < 10 || base > 1500) base = defaults[idx][r] || 100;
        const impact = { onHit: false };
        const multiplier = Mayhem.abilityCrit(st, s, impact);
        const dmg = (magic ? base + 0.65 * s.ap : base + 0.9 * s.bonusAD + 0.3 * s.baseAD) * multiplier;
        const kind = magic ? 'magic' : 'phys';
        const color = magic ? '#7ab8ff' : '#ff5a3c';
        const p = st.pos, m = this.aimPoint();
        const ang = Math.atan2(m.y - p.y, m.x - p.x);
        const hit = d => this.damage(d, dmg, kind, multiplier > 1, true, impact);
        st.dest = null;

        if (idx === 0) {
            const len = st.champ.stats.attackrange >= 300 ? 1000 : 520, w = 110;
            this.fx({ type: 'line', x: p.x, y: p.y, ang, len, w, dur: .35, color });
            for (const d of this.hitList()) {
                if (!d.alive) continue;
                const dx = d.x - p.x, dy = d.y - p.y;
                const along = dx * Math.cos(ang) + dy * Math.sin(ang);
                const perp = Math.abs(-dx * Math.sin(ang) + dy * Math.cos(ang));
                if (along > 0 && along < len + d.r && perp < w / 2 + d.r) hit(d);
            }
        } else if (idx === 1) {
            const range = 700, R = 260;
            const dd = Math.min(range, dist(p, m));
            const c = { x: p.x + Math.cos(ang) * dd, y: p.y + Math.sin(ang) * dd };
            this.fx({ type: 'circle', x: c.x, y: c.y, r: R, dur: .5, color });
            setTimeout(() => { for (const d of this.hitList()) if (d.alive && dist(d, c) < R + d.r) hit(d); }, 250);
        } else if (idx === 2) {
            const dd = Math.min(450, dist(p, m));
            const from = { ...p };
            st.pos = Mode.clampToLane({ x: clamp(p.x + Math.cos(ang) * dd, 100, MAP_SIZE - 100), y: clamp(p.y + Math.sin(ang) * dd, 100, MAP_SIZE - 100) });
            if (dist(from, st.pos) > 1) Mayhem.onMobility(st, from, st.pos);
            this.fx({ type: 'dash', x: from.x, y: from.y, x2: st.pos.x, y2: st.pos.y, dur: .4, color });
            this.fx({ type: 'circle', x: st.pos.x, y: st.pos.y, r: 220, dur: .35, color });
            for (const d of this.hitList()) if (d.alive && dist(d, st.pos) < 220 + d.r) hit(d);
        } else {
            const range = 900, R = 420;
            const dd = Math.min(range, dist(p, m));
            const c = { x: p.x + Math.cos(ang) * dd, y: p.y + Math.sin(ang) * dd };
            this.fx({ type: 'ult', x: c.x, y: c.y, r: R, dur: .9, color });
            setTimeout(() => {
                if (Game.st !== st || Game.result || st.dead) return;
                for (const d of this.hitList()) if (d.alive && dist(d, c) < R + d.r) hit(d);
                Mayhem.onAbilityResolved(st, key);
            }, 450);
        }
    },

    aimPoint() {
        if (this.commandAim) return this.commandAim;
        if (!this.abilityPreview) {
            if (this.engine && this.pointerInWindow && Number.isFinite(this.mouse.sx) && Number.isFinite(this.mouse.sy)) {
                const hit = this.engine.raycastGround(this.mouse.sx, this.mouse.sy);
                if (hit) {
                    const ground = this.from3D(hit.x, hit.z);
                    Object.assign(this.mouse, ground);
                    this.pointerGround = ground;
                    this.abilityAim = ground;
                }
            }
            return this.mouse;
        }
        if (this.abilityAim) return this.abilityAim;
        const { pos, facing = 0 } = Game.st;
        return { x: pos.x + Math.cos(facing), y: pos.y + Math.sin(facing) };
    },

    /* ---------- Summoner Spells D / F ---------- */
    castSummoner(slot) {
        if (Online.guest) { Online.simulation?.cancelPredict(); Online.action(slot === 0 ? 'D' : 'F', this.aimPoint()); return; }
        const st = Game.st, key = slot === 0 ? 'D' : 'F';
        if (Mayhem.castAugmentSpell(st, slot, this.aimPoint(), this)) return;
        const sum = Data.summonerByKey(st.summoners[slot]);
        if (Game.result || !sum || st.dead || st.frostgate?.flight || Mayhem.isHardCC(this.playerUnit) || Mayhem.isActionLocked(this.playerUnit)) return;
        this.transport?.stop();
        if (Game.cdLeft(key) > 0) { Sfx.play('error'); return; }
        const p = st.pos, m = this.aimPoint(), L = st.level;
        const ang = Math.atan2(m.y - p.y, m.x - p.x);
        const near = this.nearestEnemy(m, 350) || this.nearestEnemy(p, 650);
        let ok = true;
        switch (sum.id) {
            case 'SummonerFlash': {
                const dd = Math.min(SUMMONER_RANGE.SummonerFlash, dist(p, m));
                this.fx({ type: 'flash', x: p.x, y: p.y, dur: .4, color: '#fff6b0' });
                st.pos = Mode.clampToLane({ x: p.x + Math.cos(ang) * dd, y: p.y + Math.sin(ang) * dd });
                this.kit?.onFlash(p);
                if (dist(p, st.pos) > 1) Mayhem.onMobility(st, p, st.pos);
                this.fx({ type: 'flash', x: st.pos.x, y: st.pos.y, dur: .4, color: '#fff6b0' });
                st.dest = null; break;
            }
            case 'SummonerHeal':
                this.summonerHeal(sum, m);
                this.fx({ type: 'circle', x: p.x, y: p.y, r: 200, dur: .5, color: '#5fd16b' }); break;
            case 'SummonerHaste':
                Game.addBuff({ id: 'ghost', dur: 10, icon: Data.img.spell(sum.image.full), stats: { msPct: 24 } }); break;
            case 'SummonerBarrier':
                st.barrierShield = { amount: (105 + 15 * L) * Game.s.shielding, end: Game.time + 2.5 };
                Game.addBuff({ id: 'barrier', dur: 2.5, icon: Data.img.spell(sum.image.full) });
                this.fx({ type: 'circle', x: p.x, y: p.y, r: 120, dur: 2.5, color: '#f0e6a0' }); break;
            case 'SummonerDot':
                if (!near) { ok = false; break; }
                { const total = 70 + 20 * L; let left = 5; const d = near;
                  const iv = setInterval(() => { if (!d.alive || left-- <= 0) return clearInterval(iv); this.damage(d, total / 5, 'true'); }, 1000); }
                this.fx({ type: 'circle', x: near.x, y: near.y, r: 90, dur: 5, color: '#ff8a2a' }); break;
            case 'SummonerSmite':
                if (!near) { ok = false; break; }
                this.damage(near, 600, 'true');
                this.fx({ type: 'bolt', x: near.x, y: near.y, dur: .4, color: '#ffd36a' }); break;
            case 'SummonerExhaust':
                if (!near) { ok = false; break; }
                const slowDuration = Math.max(.3, 3 * (1 - (near.s?.tenacity || 0) / 100));
                near.slowUntil = Game.time + slowDuration;
                this.fx({ type: 'circle', x: near.x, y: near.y, r: 100, dur: 3, color: '#a080ff' }); break;
            case 'SummonerTeleport': {
                const to = { ...m };
                this.fx({ type: 'circle', x: p.x, y: p.y, r: 140, dur: 4, color: '#c070ff' });
                setTimeout(() => {
                    if (Game.result || Game.st !== st || st.dead) return;
                    const from = { ...st.pos };
                    st.pos = Mode.clampToLane(to);
                    Mayhem.onMobility(st, from, st.pos);
                    this.centerCamera();
                    this.fx({ type: 'flash', x: to.x, y: to.y, dur: .5, color: '#c070ff' });
                }, 4000);
                break;
            }
            case 'SummonerSnowball': case 'SummonerMark':
                this.spawnProjectile({
                    x: p.x, y: p.y, vx: Math.cos(ang), vy: Math.sin(ang), range: SUMMONER_RANGE[sum.id], speed: 1600, color: '#e6f5ff', size: 20,
                    source: this.playerUnit, spell: 'F', gapCloser: true,
                    onHit: d => {
                        this.damage(d, 10 + 5 * L, 'true');
                        this.gameSound('snowballHit', d, 'order');
                    }
                }); break;
            default:
                this.fx({ type: 'circle', x: p.x, y: p.y, r: 160, dur: .5, color: '#ffffff' });
        }
        if (!ok) { Chat.sys('Không có mục tiêu trong tầm.'); Sfx.play('error'); return; }
        Game.startCd(key, sum.cooldown[0] || 60);
        HUD.flash(key);
        const event = { SummonerMark: 'SummonerSnowball', SummonerHaste: 'SummonerGhost' }[sum.id] || sum.id;
        this.gameSound(event, p, 'order');
    },

    summonerHeal(sum, aim) {
        const st = Game.st;
        const amount = 80 + 15 * st.level;
        const buff = { id: 'heal', dur: 1, icon: Data.img.spell(sum.image.full), stats: { msPct: 30 } };
        Mayhem.healUnit(st, amount);
        Game.addBuff(buff);

        const allies = Bots.champsOf('order').filter(unit => !unit.isPlayer && !unit.onlineGone && dist(unit, st.pos) <= 850);
        const pointed = allies.filter(unit => dist(unit, aim) <= 225).sort((a, b) => dist(a, aim) - dist(b, aim))[0];
        const ally = pointed || allies.sort((a, b) => a.hp / a.maxHp - b.hp / b.maxHp)[0];
        if (!ally) return;
        Mayhem.healUnit(ally, amount, st);
        Bots.addTimedBuff(ally, buff);
        ally.recalc();
    },

    feedPoro(pos) {
        if (!this.engine?.groups.poros.visible) return false;
        let closest = null, closestDistance = 300;
        for (const { mesh } of this.engine.poroAgents) {
            const p = mesh.position;
            const distance = Math.hypot(p.x - pos.x, MAP_SIZE - p.z - pos.y);
            if (distance <= closestDistance) {
                closest = mesh;
                closestDistance = distance;
            }
        }
        if (!closest) return false;
        closest.scale.multiplyScalar(1.14);
        return true;
    },

    placeWard(type = 'yellow', st = Game.st, m = this.mouse) {
        const p = st.pos;
        const ang = Math.atan2(m.y - p.y, m.x - p.x), dd = Math.min(600, dist(p, m));
        const wx = p.x + Math.cos(ang) * dd, wy = p.y + Math.sin(ang) * dd;
        const w = { x: wx, y: wy, end: Game.time + (type === 'pink' ? 9999 : 90), team: st.team || 'order', type };
        this.addWard(w);
        st.wardsPlaced = (st.wardsPlaced || 0) + 1;
    },

    addWard(w) {
        if (this.engine) {
            const pink = w.type === 'pink';
            const mesh = new THREE.Mesh(
                new THREE.CylinderGeometry(16, 22, 65, 10),
                new THREE.MeshStandardMaterial({ color: pink ? 0xff4fa0 : 0xf0d040, emissive: pink ? 0xaa1155 : 0x886600 })
            );
            mesh.position.copy(this.to3D(w.x, w.y, 32));
            this.engine.groups.gameplay.add(mesh);
            w.mesh = mesh;
        }
        this.wards.push(w);
    },

    removeWardVisual(w) {
        if (!w.mesh) return;
        w.mesh.removeFromParent(); w.mesh.geometry.dispose(); w.mesh.material.dispose();
    },

    /* ---------- Input Handling ---------- */
    setAttackMoveAiming(active) {
        this.attackMoveAiming = active;
        if (this.cv) this.cv.dataset.attackMove = String(active);
    },

    updateAttackRange() {
        if (!this.playerRangeRing) return;
        const st = Game.st;
        this.playerRangeRing.visible = Boolean(this.showRange || this.attackMoveAiming || Mobile.attackPointer) &&
            !this.abilityRange.group.visible && !st.dead && !st.onlineFlying && !st.frostgate?.flight;
        const r = Game.s.range + 65;
        this.playerRangeRing.scale.set(r, 1, r);
    },

    issueOrder(point, target = null, { attackMove = false, feedback = true } = {}) {
        const st = Game.st;
        if (Game.result || st.dead || st.frostgate?.flight || this.engine.isSwitchingMap) return false;
        if (target && !this.canAttackTarget(target)) {
            if (feedback) Sfx.play('error');
            return false;
        }
        if (target?.kind) this.structureEffects.pulse(target);
        if (Online.guest) {
            Online.simulation?.predictMove(point, target, attackMove);
            Online.action('move', { ...point, target: target?.onlineId || target?.id || (target?.isPowerFlower ? 'flower' : null), attackMove });
        } else {
            this.transport.stop();
            Game.cancelRecall();
            this.interruptBasicAttack(target);
            st.attackStopped = false;
            st.attackMove = attackMove && !target;
            st.target = target;
            st.dest = target ? null : Mode.clampToLane(point);
        }
        if (target || feedback) this.inspected = target?.isPowerFlower ? null : target;
        if (feedback) {
            const mark = target || (Online.guest ? point : st.dest);
            this.fx({ type: 'mark', x: mark.x, y: mark.y, dur: .35, color: target || attackMove ? '#ff3b48' : '#5fd16b', local: true });
            Sfx.play('click');
            if (!Online.guest && (!target || target.isChamp || target.kit)) this.kit?.onCommand?.(target ? 'attack' : 'move');
        }
        return true;
    },

    steerTouch(direction) {
        const st = Game.st;
        if (Game.result || st.dead || st.frostgate?.flight || this.engine.isSwitchingMap) return false;
        const point = {
            x: clamp(st.pos.x + direction.x * 360, 0, MAP_SIZE),
            y: clamp(st.pos.y + direction.y * 360, 0, MAP_SIZE)
        };
        if (Online.guest) return this.issueOrder(point, null, { feedback: false });
        if (this.touchGoal && st.dest === this.touchGoal) {
            Mode.clampToLane(Object.assign(this.touchGoal, point));
            return true;
        }
        if (!this.issueOrder(point, null, { feedback: false })) return false;
        this.touchGoal = st.dest;
        return true;
    },

    releaseTouchMove() {
        if (Online.guest) this.stopMovement();
        else if (this.touchGoal && Game.st.dest === this.touchGoal) {
            Game.st.dest = null;
            Game.st.attackStopped = true;
            this.walkRoute = null;
        }
        this.touchGoal = null;
    },

    bindInput() {
        const cv = this.cv;
        cv.addEventListener('contextmenu', e => e.preventDefault());
        let orbitDrag = null;
        cv.addEventListener('pointerdown', e => {
            if (e.pointerType === 'touch') { orbitDrag = null; return; }
            if (this.engine.cameraMode !== 'free' || this.attackMoveAiming || Game.result || this.bilgewater.aiming
                || this.engine.isSwitchingMap || e.button !== 0 || !e.isPrimary) return;
            orbitDrag = { id: e.pointerId, x: e.clientX, y: e.clientY };
        });
        cv.addEventListener('pointermove', e => {
            if (this.engine.cameraMode !== 'free' || orbitDrag?.id !== e.pointerId) return;
            this.engine.rotateFreeCamera(e.clientX - orbitDrag.x, e.clientY - orbitDrag.y);
            orbitDrag.x = e.clientX;
            orbitDrag.y = e.clientY;
        });
        const stopOrbit = e => { if (orbitDrag?.id === e.pointerId) orbitDrag = null; };
        cv.addEventListener('lostpointercapture', stopOrbit);
        addEventListener('pointerup', stopOrbit);
        addEventListener('pointercancel', stopOrbit);
        const commandAt = e => {
            if ((e.button !== 0 && e.button !== 2) || Game.result || this.engine.isSwitchingMap) return;
            if (AugmentLab.placing) {
                if (e.button === 2) AugmentLab.cancelPlacement();
                else {
                    const point = this.engine.raycastGround(e.clientX, e.clientY);
                    if (point) AugmentLab.place(this.from3D(point.x, point.z));
                }
                return;
            }
            const attackMove = e.button === 0 && this.attackMoveAiming;
            this.setAttackMoveAiming(false);
            const st = Game.st;
            // Alt + Chuột phải/trái: điều khiển phân thân Ảo Ảnh (LeBlanc) mà không đổi lệnh của tướng chính
            if (e.altKey && !st.dead && !st.frostgate?.flight &&
                (this.kit?.clone || (Online.guest && st.champ?.id === 'Leblanc' && (st.lbCloneUntil || 0) > Game.time))) {
                const hitAlt = this.engine.raycastGround(e.clientX, e.clientY);
                if (hitAlt) {
                    e.preventDefault();
                    const wAlt = this.from3D(hitAlt.x, hitAlt.z);
                    const tgtAlt = this.enemyAt(wAlt);
                    if (Online.guest) {
                        Online.action('clone-move', { ...wAlt, target: tgtAlt?.onlineId || tgtAlt?.id || null });
                    } else {
                        this.kit.controlClone(wAlt, tgtAlt);
                    }
                    const markPt = tgtAlt || wAlt;
                    this.fx({ type: 'mark', x: markPt.x, y: markPt.y, dur: .35, color: tgtAlt ? '#ff3b8d' : '#ff80e4', local: true });
                    Sfx.play('click');
                }
                return;
            }
            if (st.frostgate?.flight) {
                const hit = this.engine.raycastGround(e.clientX, e.clientY);
                if (Online.guest) {
                    if (hit && this.bilgewater.aiming && e.button === 0) Online.action('fire-cannon', this.from3D(hit.x, hit.z));
                    return;
                }
                if (hit && !attackMove) this.transport.aim(this.from3D(hit.x, hit.z), e.button);
                return;
            }
            if (!attackMove && e.button === 0 && this.engine.cameraMode !== 'free') {
                // Left-click 3D Shopkeeper -> open Red Ink Shop!
                const sk = this.engine.raycastShopkeeper(e.clientX, e.clientY);
                if (sk) {
                    Shop.open();
                    Chat.sys(`Đang giao dịch với ${sk.name}.`);
                    return;
                }
                // Left-click Champion / Minion / Structure -> inspect in Target Info HUD!
                const hitL = this.engine.raycastGround(e.clientX, e.clientY);
                if (hitL) {
                    const wl = this.from3D(hitL.x, hitL.z);
                    const structure = this.pickStructure(e.clientX, e.clientY, wl);
                    this.inspected = structure ? (this.structureHealthVisible(structure) ? structure : null) : this.unitAt(wl);
                }
                return;
            }
            if (!attackMove && e.button !== 2) return;
            if (st.dead) return;
            const hit = this.engine.raycastGround(e.clientX, e.clientY);
            if (!hit) return;
            const w = this.from3D(hit.x, hit.z);
            const structure = this.pickStructure(e.clientX, e.clientY, w);
            const d = structure ? (structure.team === 'chaos' ? structure : null) : this.enemyAt(w) || this.bilgewater.flowerAt(w);
            if (!d && !attackMove) {
                const gate = (!Online.guest || this.engine.currentMapId === 'bilgewater') && this.transport.pick(e.clientX, e.clientY, w);
                if (gate) {
                    if (Online.guest) { Online.simulation?.cancelPredict(); Online.action('enter-cannon', { x: gate.x, y: gate.y }); return; }
                    if (this.transport.request(gate)) { this.interruptBasicAttack(); return; }
                }
            }
            this.issueOrder(w, d, { attackMove });
        };
        cv.addEventListener('mousedown', commandAt);
        Mobile.bindWorld(this, commandAt);

        const trackPointer = e => {
            if (!e.isPrimary || e.pointerType === 'touch') return;
            this.mouse.sx = e.clientX;
            this.mouse.sy = e.clientY;
            this.pointerElement = e.target;
            this.pointerInWindow = true;
        };
        addEventListener('pointermove', trackPointer, { capture: true, passive: true });
        addEventListener('pointerover', trackPointer, { capture: true, passive: true });
        const leave = () => { this.pointerInWindow = false; this.pointerElement = null; };
        document.documentElement.addEventListener('pointerleave', leave);
        addEventListener('blur', leave);
        addEventListener('scroll', () => { this.engine.canvasRect = null; }, { capture: true, passive: true });

        cv.addEventListener('wheel', e => {
            if (!e.defaultPrevented && this.engine.cameraMode === 'moba') {
                this.engine.zoomBy(e.deltaY > 0 ? 1.08 : 0.92);
            }
        }, { passive: true });

        // Minimap click / drag theo hướng bản đồ (trên = +Z).
        const panToMinimap = (clientX, clientY) => {
            if (this.engine.followsChampion) return;
            this.focusMap(this.minimapPoint(clientX, clientY));
            this.renderMinimap();
        };
        this.mm.addEventListener('contextmenu', e => e.preventDefault());
        let shotClick = null;
        this.mm.addEventListener('pointerdown', e => {
            e.preventDefault();
            e.stopPropagation();
            this.setAttackMoveAiming(false);
            if (Game.st.frostgate?.flight) {
                if (e.button === 0 && this.bilgewater.aiming) {
                    this.mm.setPointerCapture?.(e.pointerId);
                    shotClick = { x: e.clientX, y: e.clientY };
                }
                return;
            }
            if (e.button === 2) {
                const w = this.minimapPoint(e.clientX, e.clientY);
                if (e.altKey && !Game.st.dead &&
                    (this.kit?.clone || (Online.guest && Game.st.champ?.id === 'Leblanc' && (Game.st.lbCloneUntil || 0) > Game.time))) {
                    if (Online.guest) Online.action('clone-move', w);
                    else this.kit.controlClone(w, null);
                    this.fx({ type: 'mark', x: w.x, y: w.y, dur: .35, color: '#ff80e4', local: true });
                    Sfx.play('click');
                    return;
                }
                this.transport.stop();
                this.interruptBasicAttack();
                if (Online.guest) {
                    Online.simulation?.predictMove(w, null, false);
                    Online.action('move', w);
                    this.fx({ type: 'mark', x: w.x, y: w.y, dur: .35, color: '#5fd16b', local: true });
                    Sfx.play('click');
                    return;
                }
                Game.st.dest = Mode.clampToLane(w);
                Game.st.target = null;
                Game.st.attackMove = false;
                Game.st.attackStopped = false;
                Game.cancelRecall();
            } else {
                this.mmDrag = true;
                this.mm.setPointerCapture?.(e.pointerId);
                panToMinimap(e.clientX, e.clientY);
            }
        });
        this.mm.addEventListener('pointermove', e => {
            if (shotClick && Math.hypot(e.clientX - shotClick.x, e.clientY - shotClick.y) > 5) {
                shotClick = null;
                this.mmDrag = true;
            }
            if (!this.mmDrag) return;
            e.preventDefault();
            panToMinimap(e.clientX, e.clientY);
        });
        const stopMmDrag = () => { this.mmDrag = false; shotClick = null; };
        this.mm.addEventListener('pointerup', e => {
            if (shotClick && this.bilgewater.aiming) {
                const point = this.minimapPoint(e.clientX, e.clientY);
                if (Online.guest) Online.action('fire-cannon', point);
                else this.bilgewater.aim(point, e.button);
            }
            stopMmDrag();
        });
        this.mm.addEventListener('pointercancel', stopMmDrag);
        addEventListener('pointerup', stopMmDrag);
    },

    cursorAt(ground, enemy, shopkeeper, gate, structure) {
        const st = Game.st;
        if (this.bilgewater.aiming) return ground ? 'target' : 'default';
        if (this.bilgewater.flying) return 'default';
        if (shopkeeper) return 'shop';
        if (!ground || Game.result) return 'default';
        if (!st.dead && st.frostgate?.flight) return 'target';
        if (enemy || structure?.team === 'chaos') {
            if (st.dead) return 'blocked';
            if (structure && !Lane.targetable(structure)) return 'protected';
            return 'enemy';
        }
        if (!st.dead && (gate || RELICS.some(r => r.readyAt <= Game.time && dist(r, ground) <= 115 && this.visibleTo(r)))) return 'use';
        const unit = this.unitAt(ground);
        return structure?.team === 'order' || unit?.team === 'order' || (!st.dead && dist(st.pos, ground) <= 90) ? 'friendly' : 'default';
    },

    walkPlayer(st, goal, step) {
        if (step <= 0) return false;
        const pad = Nav.unitRadius, time = Game.time;
        let route = this.walkRoute;
        const sameOrder = route?.goal === goal && route.grid === Nav.g;
        const moved = sameOrder && dist(route.target, goal) >= (Nav.g?.cell || 50);
        if (!sameOrder || ((moved || route.blocked) && time >= route.retryAt)) {
            const from = { ...st.pos };
            const raw = { x: goal.x, y: goal.y };
            const to = { ...raw };
            if (goal.kind && Nav.solidStructure(goal)) {
                const angle = Math.atan2(from.y - raw.y, from.x - raw.x);
                const clearance = Nav.structureClearance(goal, pad) + 2;
                to.x += Math.cos(angle) * clearance;
                to.y += Math.sin(angle) * clearance;
            }
            Mode.clampToLane(to);
            const points = Nav.findRoute(from, to, pad, this.structures, Nav.walkSegment, true);
            route = this.walkRoute = { goal, grid: Nav.g, target: raw, points, index: 1, retryAt: time + .18 };
        }

        const point = route.points[route.index];
        if (!point) {
            if (st.dest === goal) {
                st.dest = null;
                st.attackMove = false;
                this.walkRoute = null;
            }
            return false;
        }
        const dx = point.x - st.pos.x, dy = point.y - st.pos.y, length = Math.hypot(dx, dy);
        const fraction = length <= step ? 1 : step / length;
        let next = fraction === 1 ? { ...point } : { x: st.pos.x + dx * fraction, y: st.pos.y + dy * fraction };
        if (!Nav.ready && fraction < 1) {
            const [ux, uy] = Nav.steer(st.pos, dx / length, dy / length);
            next.x = st.pos.x + ux * step;
            next.y = st.pos.y + uy * step;
        }
        if (Nav.ready && !Nav.walkSegment(st.pos, next, pad, this.structures)) {
            route.blocked = true;
            return false;
        }

        let reached = fraction === 1;
        if (!st.ghost) {
            const bodies = Nav.bodies();
            const move = Nav.avoidMinions(st.pos, next, bodies, pad, this.structures, route.minionSide || 1, length);
            const occupiedDestination = st.dest === goal && route.index === route.points.length - 1 &&
                !move?.direct && bodies.some(b => b.u.isMinion && dist(point, b) < Nav.minionClearance(b.r) &&
                    dist(st.pos, b) < Nav.minionClearance(b.r) + step + 2);
            if (occupiedDestination) { route.index++; return false; }
            if (!move) return false;
            next = move.point;
            reached &&= move.direct;
            if (move.side) route.minionSide = move.side;
            const intended = { ...next };
            if (Nav.collide(next, pad, 'me', .55, bodies.filter(b => !b.u.isMinion)) &&
                (!Nav.walkSegment(intended, next, pad, this.structures) || !Nav.clearMinionStep(intended, next, bodies))) {
                next = intended;
            }
        }
        const walking = dist(st.pos, next) > .1;
        if (walking) st.facing = Math.atan2(next.y - st.pos.y, next.x - st.pos.x);
        Object.assign(st.pos, next);
        if (reached) route.index++;
        return walking;
    },

    /* ---------- Main Update Loop ---------- */
    update(dt) {
        if (!this.engine) return;
        this.elapsed += dt;
        const st = Game.st, s = Game.s;

        const { sx, sy } = this.mouse;
        const engine = this.engine, fast = engine.performanceMode;
        const pointerElement = this.pointerElement;
        const overWorld = pointerElement === this.cv;
        if (overWorld) {
            const camera = engine.camera;
            const view = this.pointerView ||= new THREE.Matrix4();
            const lens = this.pointerLens ||= new THREE.Matrix4();
            if (sx !== this.pointerX || sy !== this.pointerY || !engine.canvasRect ||
                !view.equals(camera.matrixWorld) || !lens.equals(camera.projectionMatrix)) {
                view.copy(camera.matrixWorld);
                lens.copy(camera.projectionMatrix);
                this.pointerX = sx;
                this.pointerY = sy;
                const hit = engine.raycastGround(sx, sy);
                this.pointerGround = hit ? this.from3D(hit.x, hit.z) : null;
                if (this.pointerGround) Object.assign(this.mouse, this.pointerGround);
            }
            if (!this.abilityPreview && this.pointerGround) this.abilityAim = this.pointerGround;
        }
        const ground = overWorld ? this.pointerGround : null;
        const old = this.pointerPick;
        const refresh = !old || old.fast !== fast || old.overWorld !== overWorld || old.attackMove !== this.attackMoveAiming ||
            (overWorld && this.elapsed - old.at >= 1 / 40);
        if (refresh) {
            const structure = ground ? this.pickStructure(sx, sy, ground, fast) : null;
            const hov = ground && !structure ? this.enemyAt(ground) : null;
            const sk = overWorld && !hov && this.engine.cameraMode !== 'free' && !this.attackMoveAiming
                ? this.engine.raycastShopkeeper(sx, sy, fast) : null;
            this.pointerPick = { overWorld, fast, attackMove: this.attackMoveAiming, at: this.elapsed, structure, hov, sk };
        }
        const { structure, hov, sk } = this.pointerPick;
        if (sk !== this.hoverShopkeeper) {
            this.hoverShopkeeper = sk;
            this.engine.highlightShopkeeper(sk);
            if (sk) {
                const mx = this.mouse.sx, my = this.mouse.sy;
                const anchor = { getBoundingClientRect: () => ({ left: mx, right: mx, top: my, bottom: my, width: 0, height: 0 }) };
                this.shopkeeperTip = anchor;
                Tip.show(anchor, {
                    title: sk.name,
                    sub: sk.role,
                    body: 'Nhấp chuột trái hoặc nhấn <b>[P]</b> để mở Cửa Hàng.'
                });
            } else if (this.shopkeeperTip) {
                Tip.hide(this.shopkeeperTip);
                this.shopkeeperTip = null;
            }
        }

        // Tướng 3D: hoạt ảnh, lướt, chiêu đang vung (khóa di chuyển khi đang tung chiêu)
        if (!Online.guest) {
            if (this.kit) this.kit.update(dt);
            else this.releaseFallbackAttack();
        }

        if (st.dead && this.attackMoveAiming) this.setAttackMoveAiming(false);
        if (refresh) {
            let gateHover;
            if (ground && !hov && !sk && !st.dead && !st.frostgate?.flight && !this.attackMoveAiming) {
                const gate = this.transport.pick(sx, sy, ground, fast);
                if (gate && structure?.team !== 'chaos' && this.visibleTo(gate)) gateHover = gate;
            }
            this.pointerPick.gateHover = gateHover;
            const cursor = this.cursorAt(ground, hov || (ground && this.bilgewater.flowerAt(ground)), sk, gateHover, structure);
            if (this.cv.dataset.cursor !== cursor) this.cv.dataset.cursor = cursor;
        }
        const gateHover = this.pointerPick.gateHover;
        this.structureEffects.setHover(sk || gateHover || st.frostgate?.flight ? null : structure);
        if (Online.guest) {
            Online.simulation?.update(dt);
            if (this.bilgewater.aiming) this.bilgewater.tick(gateHover, pointerElement === this.mm ? this.minimapPoint(sx, sy) : ground);
            this.playerGroup.visible = !st.dead && !st.onlineFlying;
            const pwz = MAP_SIZE - st.pos.y;
            this.playerGroup.position.set(st.pos.x, this.engine.terrainHeight.actorGround(st.pos.x, pwz), pwz);
            if (this.destLine) {
                const gDest = Online.simulation?.pred?.dest;
                if (gDest && !st.dead && !st.onlineFlying && dist(st.pos, gDest) > 22) {
                    this.destLine.visible = true;
                    const pos = this.destLine.geometry.attributes.position;
                    const p1 = this.to3D(st.pos.x, st.pos.y, 12);
                    const p2 = this.to3D(gDest.x, gDest.y, 12);
                    pos.setXYZ(0, p1.x, p1.y, p1.z);
                    pos.setXYZ(1, p2.x, p2.y, p2.z);
                    pos.needsUpdate = true;
                } else {
                    this.destLine.visible = false;
                }
            }
            this.updateCamera(dt, null);
            this.abilityRange.update(this.abilityPreview);
            this.updateAttackRange();
            this.updateEffects(Game.time);
            this.updateStructAnims(dt);
            this.updateVisionSources();
            this.bilgewater.refreshFlower();
            this.updateAnvilModels(dt);
            this.healthRelics.update(this.elapsed);
            this.engine.update(dt, this.elapsed);
            this.structureEffects.update(this.elapsed);
            if (this.engine.currentMapId === 'bilgewater') this.bilgewater.updateCannonEffects(0);
            if (this.engine.followsChampion) this.updateChampionCamera(dt);
            window.ChampAudio?.update();
            return;
        }
        const transportAim = this.bilgewater.aiming && pointerElement === this.mm ? this.minimapPoint(sx, sy) : ground;
        this.transport.tick(gateHover, transportAim);
        const cannonFlight = this.bilgewater.flightEffect;
        // Champion movement & auto-attack
        const pAir = this.playerUnit && this.playerUnit.airUntil > Game.time;
        const pStasis = Mayhem.isStasis(this.playerUnit);
        const pStun = (st.stunUntil || 0) > Game.time;
        const pFear = (st.fearUntil || 0) > Game.time;
        const pRoot = (st.rootUntil || 0) > Game.time;
        const pLocked = Mayhem.isActionLocked(this.playerUnit);
        const pHardCC = pAir || pStasis || pStun || pFear || pLocked;
        const pMsScale = Math.min(LeeSinRules.slowScale(st), (st.slowUntil || 0) > Game.time ? .55 :
            st.sorakaSlowUntil > Game.time ? 1 - SorakaRules.Q.slow : 1);
        let walking = false;
        if (!st.dead && !st.recall && pFear && !pAir && !pStasis && !pStun && !pLocked && !st.frostgate?.flight) {
            const from = st.fearFrom || { x: st.pos.x + 1, y: st.pos.y };
            const fleeAng = Math.atan2(st.pos.y - from.y, st.pos.x - from.x);
            const fleeGoal = Mode.clampToLane({ x: st.pos.x + Math.cos(fleeAng) * 320, y: st.pos.y + Math.sin(fleeAng) * 320 });
            Mayhem.clampToRealm(this.playerUnit, fleeGoal);
            walking = this.walkPlayer(st, fleeGoal, s.ms * 0.6 * dt);
        } else if (!st.dead && !st.recall && !pHardCC && !st.frostgate?.flight && st.frostgate?.channelEnd === undefined && !this.kit?.locked() && !this.fallbackAttack) {
            let goal = st.dest;
            if (st.target) {
                const d = st.target;
                if (!this.canAttackTarget(d)) st.target = null;
                else if (dist(st.pos, d) > s.range + d.r + 30) goal = d;
                else {
                    goal = null;
                    if (Game.time - st.lastAttack >= 1 / s.as) this.autoAttack(d);
                }
            } else if (st.attackMove && goal) {
                const d = this.attackMoveTarget(st.pos, s.range + 30);
                if (d) {
                    goal = null;
                    if (Game.time - st.lastAttack >= 1 / s.as) this.autoAttack(d);
                }
            } else if (Options.get('autoAttack') && !st.dest && !st.attackStopped) {
                const d = this.nearestEnemy(st.pos, s.range + 120);
                if (d && Game.time - st.lastAttack >= 1 / s.as) this.autoAttack(d);
            }
            if (goal && !pRoot) {
                const haste = SorakaRules.renewalSpeed(st) + (this.kit?.speedBonus?.(goal) || 0);
                walking = this.walkPlayer(st, goal, s.ms * (1 + haste) * pMsScale * dt);
            }
            else this.walkRoute = null;
        }
        if (!st.dead && !st.frostgate?.flight && !(this.kit && this.kit.dash)) {
            Mode.clampToLane(st.pos);   // không đứng trong tường/công trình
            Mayhem.clampToRealm(this.playerUnit, st.pos);
        }
        this.kit?.syncPosition(dt, walking);
        const landingLift = (this.engine.currentMapId === 'bilgewater' ? this.bilgewater.landingLift : 0) + Mayhem.motionLift(st);
        if (this.kit) this.kit.group.position.y += (this.engine.currentMapId === 'bilgewater' ? this.bilgewater.landingLift : 0);
        this.abilityRange.update(this.abilityPreview);

        // Update 3D player token
        if (this.playerGroup) {
            this.playerGroup.visible = !st.dead;
            this.playerGroup.position.copy(this.actorPosition(st.pos.x, st.pos.y));
            this.playerGroup.position.y += landingLift;
            this.playerShadow.position.y = 2 - landingLift;
            if (this.playerArrow && st.facing !== undefined) this.playerArrow.rotation.y = st.facing;
            if (this.playerShieldMesh) this.playerShieldMesh.visible = !this.kit && Game.shieldTotal() > 0 &&
                !(this.engine.currentMapId === 'bilgewater' && this.bilgewater.visibleShield);
            this.updateAttackRange();
        }
        if (this.destLine) {
            if (st.dest && !st.dead) {
                this.destLine.visible = true;
                const pos = this.destLine.geometry.attributes.position;
                const p1 = this.to3D(st.pos.x, st.pos.y, 12);
                const next = (this.walkRoute?.goal === st.dest && this.walkRoute.points[this.walkRoute.index]) || st.dest;
                const p2 = this.to3D(next.x, next.y, 12);
                pos.setXYZ(0, p1.x, p1.y, p1.z);
                pos.setXYZ(1, p2.x, p2.y, p2.z);
                pos.needsUpdate = true;
            } else {
                this.destLine.visible = false;
            }
        }

        this.healthRelics.update(this.elapsed);

        this.updateAnvilModels(dt);

        // Projectiles
        this.projectiles = this.projectiles.filter(p => {
            let alive = true;
            const team = p.team || (p.target === 'me' ? 'chaos' : 'order');
            const prev = { x: p.x, y: p.y };
            if (p.target) {
                let tx, ty;
                if (p.target === 'me') { tx = st.pos.x; ty = st.pos.y; }
                else { if (!p.target.alive) alive = false; else { tx = p.target.x; ty = p.target.y; } }
                if (alive) {
                    const dx = tx - p.x, dy = ty - p.y, L = Math.hypot(dx, dy), step = p.speed * dt;
                    const hit = L <= step + 25;
                    const to = hit ? { x: tx, y: ty } : { x: p.x + dx / L * step, y: p.y + dy / L * step };
                    if (p.blockable !== false && this.blockWindProjectile(team, prev, to, p.size || 14, dt)) alive = false;
                    else if (hit) { p.onHit(p.target); alive = false; }
                    else {
                        if (p.skin === 'soraka' || p.skin === 'leblanc') {
                            const ground = this.actorPosition(tx, ty).y - GROUND_Y;
                            p.h += (ground + 100 - p.h) * Math.min(1, step / L);
                        }
                        p.x = to.x; p.y = to.y;
                    }
                }
            } else {
                const step = Math.min(p.range, p.speed * dt);
                p.x += p.vx * step; p.y += p.vy * step; p.range -= step;
                if (p.blockable !== false && this.blockWindProjectile(team, prev, p, p.size || 14, dt)) alive = false;
                let first = null, firstAt = Infinity;
                const sdx = p.x - prev.x, sdy = p.y - prev.y;
                const slen2 = sdx * sdx + sdy * sdy;
                for (const d of alive ? this.hitList(team) : []) {
                    if (p.championsOnly && !d.isChamp) continue;
                    if (!d.alive || (p.canHit && !p.canHit(d))) continue;
                    const projection = slen2 > 1e-6 ? ((d.x - prev.x) * sdx + (d.y - prev.y) * sdy) / slen2 : 1;
                    const t = clamp(projection, 0, 1);
                    const cx = prev.x + sdx * t, cy = prev.y + sdy * t;
                    const radius = d.r + p.size;
                    if (Math.hypot(d.x - cx, d.y - cy) >= radius) continue;
                    if (!p.firstCollision) { p.onHit(d); alive = false; break; }
                    const offX = d.x - prev.x - sdx * projection;
                    const offY = d.y - prev.y - sdy * projection;
                    const enter = slen2 > 1e-6 ? projection - Math.sqrt(Math.max(0, radius ** 2 - offX ** 2 - offY ** 2) / slen2) : 0;
                    if (enter < firstAt) { first = d; firstAt = enter; }
                }
                if (first) { p.onHit(first); alive = false; }
                if (p.range <= 0) alive = false;
            }
            if (!alive) {
                if (p.mesh) releaseMissile(p.mesh);
                p.onEnd?.();
            } else if (p.mesh) {
                p.mesh.position.copy(this.to3D(p.x, p.y, p.h ?? 48));
                faceMissile(p.mesh, this.engine.camera, p.x - prev.x, p.y - prev.y);
            }
            return alive;
        });

        this.updateEffects(Game.time);

        // Expired wards
        this.wards = this.wards.filter(w => {
            if (w.end <= Game.time) {
                this.removeWardVisual(w);
                return false;
            }
            return true;
        });

        const bgHost = document.hidden && Online.hosting;
        if (!bgHost) this.updateCamera(dt, cannonFlight);

        // Lính đường + Trụ bắn (Minions.js) + Tướng máy (Bots.js)
        Lane.update(dt);
        Bots.update(dt);
        this.updateVisionSources();
        this.updateStructAnims(dt);

        // Khi tab Host ở nền, bỏ qua hiệu ứng 3D thuần hiển thị để tránh tranh CPU với tab Khách
        if (!bgHost) {
            this.engine.update(dt, this.elapsed);
            this.structureEffects.update(this.elapsed);
        }
        this.practiceTargets?.update();
        if (this.kit) this.kit.lateUpdate();
        if (!bgHost && this.engine.currentMapId === 'bilgewater') this.bilgewater.updateCannonEffects(landingLift);
        Bots.lateUpdate();
        if (!bgHost) {
            if (this.engine.followsChampion) this.updateChampionCamera(dt);
            window.ChampAudio && ChampAudio.update();
        }
    },

    updateAnvilModels(dt) {
        // Stat Anvils 3D sync
        const activeAnvils = new Set(Anvils.ground);
        for (const [a, mesh] of this.anvilMeshes.entries()) {
            if (!activeAnvils.has(a)) {
                mesh.removeFromParent(); mesh.geometry.dispose(); mesh.material.dispose(); this.anvilMeshes.delete(a);
            }
        }
        for (const a of Anvils.ground) {
            if (!this.anvilMeshes.has(a)) {
                const col = { 1: 0xc9ccd3, 2: 0xf0c64a, 3: 0xd77bff }[a.tier] || 0xf0c64a;
                const mesh = new THREE.Mesh(
                    new THREE.BoxGeometry(72, 48, 52),
                    new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 0.4, metalness: 0.6, roughness: 0.3 })
                );
                mesh.position.copy(this.to3D(a.x, a.y, 28));
                this.engine.groups.gameplay.add(mesh);
                this.anvilMeshes.set(a, mesh);
            }
            const m = this.anvilMeshes.get(a);
            if (m) m.rotation.y += dt * 1.5;
        }
    },

    updateCamera(dt, cannonFlight) {
        const st = Game.st, { sx, sy } = this.mouse;
        // Camera: edge pan works in unlocked map views and while aiming the cannon.
        if (!this.engine.followsChampion) {
            const aiming = this.bilgewater.aiming;
            if (cannonFlight || (this.camLock && !aiming && this.engine.cameraMode === 'moba')) {
                const follow = 1 - Math.exp(-dt * (cannonFlight ? 24 : 12));
                let targetY = st.pos.y;
                if (cannonFlight) {
                    const { x, y, z } = cannonFlight.flare.position;
                    const lift = y - this.engine.terrainHeight.actorGround(x, z);
                    targetY -= Math.max(0, lift - 100) * .74;
                }
                this.cam.x += (st.pos.x - this.cam.x) * follow;
                this.cam.y += (targetY - this.cam.y) * follow;
                this.engine.setCameraTarget(this.cam.x, MAP_SIZE - this.cam.y);
            } else {
                let dx = this.keysPan?.x || 0, dz = this.keysPan?.y || 0;
                if ((aiming || Options.get('panAtEdge')) && this.pointerInWindow && !this.mmDrag
                    && !Options.isOpen() && !Shop.isOpen() && !Augments.isOpen() && !Chat.isOpen()) {
                    const edge = 18;
                    dx += Number(sx >= this.W - edge) - Number(sx < edge);
                    dz += Number(sy < edge) - Number(sy >= this.H - edge);
                }
                if (dx || dz) {
                    const scale = (Options.get('camSpeed') * 35 + 700) * dt / Math.max(1, Math.hypot(dx, dz));
                    const right = this.engine.camera.matrixWorld.elements;
                    const rx = right[0] * this.engine.screenXSign, rz = right[2] * this.engine.screenXSign;
                    const target = this.engine.controls.target;
                    this.focusMap(this.from3D(target.x + (dx * rx - dz * rz) * scale, target.z + (dx * rz + dz * rx) * scale));
                }
            }
        }
    },

    updateEffects(time) {
        this.augmentVfx.update(this, time);
        this.effects = this.effects.filter(f => {
            const t = (time - f.t0) / f.dur;
            if (t >= 1) {
                if (f.mesh) {
                    this.effectPool.release(f.mesh, mesh => mesh.material.dispose());
                }
                return false;
            }
            if (f.mesh?.material) f.mesh.material.opacity = Math.max(0, 1 - t);
            return true;
        });
    },

    updateStructurePresentation(dt, time) {
        this.elapsed += dt;
        this.updateStructAnims(dt);
        this.engine.update(dt, this.elapsed);
        this.structureEffects.update(this.elapsed);
        this.updateEffects(time);
    },

    /* ---------- Render ---------- */
    setBrushAppearance(mesh, inBrush, stasis = false, iced = false) {
        if (!mesh?.material || Array.isArray(mesh.material)) return;
        let appearance = mesh.userData.brushAppearance;
        if (!appearance) {
            if (!inBrush && !stasis && !iced) return;
            const normal = mesh.material, concealed = normal.clone();
            concealed.transparent = true;
            concealed.forceSinglePass = true;
            concealed.depthWrite = false;
            concealed.opacity *= .56;
            const golden = normal.clone();
            if (golden.color) golden.color.set('#ffd85c');
            if (golden.emissive) { golden.emissive.set('#c48a10'); golden.emissiveIntensity = 0.7; }
            const frozen = normal.clone();
            if (frozen.color) frozen.color.set('#80ebff');
            if (frozen.emissive) { frozen.emissive.set('#1f8ec4'); frozen.emissiveIntensity = 0.65; }
            appearance = mesh.userData.brushAppearance = { normal, concealed, golden, frozen };
        }
        mesh.material = stasis ? appearance.golden : iced ? appearance.frozen : inBrush ? appearance.concealed : appearance.normal;
    },

    render() {
        if (!this.engine) return;
        this.engine.updateVision(this.visionSources?.order || [], this.elapsed);
        const st = Game.st;
        const flight = st.frostgate?.flight;
        const firstPerson = this.engine.cameraMode === 'first' && !st.dead;
        const pStealth = !st.dead && Mayhem.isStealthed(this.playerUnit);
        const pStasis = !st.dead && Mayhem.isStasis(this.playerUnit);
        const pIced = !st.dead && (st.frostTombUntil || 0) > Game.time;
        const pRealm = Mayhem.realmOf(this.playerUnit);
        this.playerInBrush = !st.dead && !flight && (Nav.inBrush(st.pos.x, st.pos.y) || pStealth);
        if (this.kit) this.kit.group.visible = !flight && !st.onlineFlying && !firstPerson;
        if (this.playerGroup) this.playerGroup.visible = !flight && !st.onlineFlying && !st.dead && !firstPerson;
        this.setBrushAppearance(this.kit?.mesh ?? this.playerBrushMesh, this.playerInBrush, pStasis, pIced);
        let minimapDirty = false;
        for (const unit of Bots.list) {
            const visible = this.visibleTo(unit);
            const ghosted = (unit.alive && (Nav.inBrush(unit.x, unit.y) || Mayhem.isStealthed(unit))) ||
                (pRealm && pRealm !== Mayhem.realmOf(unit)) ||
                (!pRealm && Mayhem.realmOf(unit) !== null);
            const uStasis = unit.alive && Mayhem.isStasis(unit);
            const uIced = unit.alive && (unit.frostTombUntil || 0) > Game.time;
            if (unit.kit?.group) {
                unit.kit.group.visible = visible && !unit.cannonFlight && !unit.onlineFlying;
                if (unit.kit.group.visible) this.setBrushAppearance(unit.kit.mesh, ghosted, uStasis, uIced);
            }
            const shown = visible && unit.alive;
            if (unit.team === 'chaos' && Boolean(unit.onMinimap) !== shown) {
                unit.onMinimap = shown;
                minimapDirty = true;
            }
        }
        for (const unit of Lane.list) {
            const visible = this.visibleTo(unit);
            if (unit.mesh) unit.mesh.visible = visible;
            const shown = visible && unit.alive;
            if (unit.team === 'chaos' && Boolean(unit.onMinimap) !== shown) {
                unit.onMinimap = shown;
                minimapDirty = true;
            }
        }
        if (this.inspected && (this.inspected.kind ? !this.structureHealthVisible(this.inspected) : !this.visibleTo(this.inspected))) this.inspected = null;
        this.augmentVfx.renderRealms?.(this, Game.time);
        this.augmentPresence.render(this, Game.time);
        this.masteryEmote?.update(Game.time);
        this.engine.render();
        this.placeBars();
        this.placeCombatText();
        this.practiceTargets?.render();
        if (minimapDirty) this.renderMinimap();
    },

    placeBars() {
        const st = Game.st;
        const mine = this.playerBar ||= $('#my-floatbar');
        mine.classList.toggle('energy', st.resource === 'energy');
        const cannonFlying = this.bilgewater.flying;
        mine.classList.toggle('cannon-flying', cannonFlying);
        mine.classList.toggle('in-brush', this.playerInBrush);
        if (st.dead || st.onlineFlying || (st.frostgate?.flight && !cannonFlying) || this.engine.cameraMode === 'first') {
            mine.style.display = 'none';
        } else {
            const cannonShell = this.bilgewater.flightEffect?.shell.position;
            const model = cannonShell || this.playerGroup.position;
            const p = (cannonShell ? null : this.kit?.healthBarPosition()) ??
                this.engine.projectToScreen(model.x, model.y + (cannonShell ? 185 : 150), model.z);
            mine.style.display = p.visible ? '' : 'none';
            mine.style.transform = `translate3d(${p.x}px,${p.y}px,0) translate(-50%,-100%)`;
        }
        Lane.placeBars();
        Bots.placeBars();
        this.bilgewater.placeBar();
        // Thanh máu nổi cho Trụ, Nhà Lính, Nhà Chính
        const showBars = Options.get('showStructBars') !== false;
        for (const s of this.structures) {
            if (!s.bar) continue;
            if (!showBars || !this.structureHealthVisible(s)) { s.bar.style.display = 'none'; continue; }
            const p = this.engine.projectToScreen(s.wx, s.wy + s.hOff, s.wz);
            const inView = p.visible && p.x > -180 && p.x < this.W + 180 && p.y > -80 && p.y < this.H + 80;
            s.bar.style.display = inView ? '' : 'none';
            if (inView) {
                s.bar.style.transform = `translate3d(${p.x}px,${p.y}px,0) translate(-50%,-100%)`;
                s.barFill.style.width = (s.hp / s.maxHp * 100) + '%';
            }
        }
    },

    /* ---------- Red Ink Minimap (synced with 3D Map12) ---------- */
    renderMinimap() {
        if (!this.mctx || !this.engine) return;
        const c = this.mctx, S = 512, st = Game.st;
        const w2m = (wx, wz) => {
            const [u, v] = this.minimapUV(wx, wz);
            return [u * S, v * S];
        };
        const g2m = (gx, gy) => w2m(gx, MAP_SIZE - gy);

        c.fillStyle = '#071324';
        c.fillRect(0, 0, S, S);
        if (this.mapImg && this.mapImg.complete && this.mapImg.naturalWidth) {
            c.drawImage(this.mapImg, 0, 0, S, S);
        }
        // Canvas tầm nhìn vẫn dùng +Z theo chiều xuống để shader 3D đọc trực tiếp.
        c.save();
        c.translate(0, S);
        c.scale(1, -1);
        c.drawImage(this.engine.visionCanvas, 0, 0, S, S);
        c.restore();

        // Real 3D Structures, Turrets, Shopkeepers, Minions, Poros from Map12 manifest
        const ents = this.engine.manifest?.entities;
        if (ents) {
            for (const s of this.structures) {
                if (!s.alive || s.isFountain) continue;
                const [mx, my] = w2m(s.wx, s.wz);
                if (s.kind === 'turret') {
                    c.fillStyle = s.team === 'order' ? '#48cae4' : '#ff5a65';
                    c.fillRect(mx - 6, my - 6, 12, 12);
                } else {
                    c.fillStyle = s.team === 'order' ? '#3aa0ff' : '#ff3b48';
                    c.strokeStyle = '#fff'; c.lineWidth = 2;
                    c.beginPath(); c.arc(mx, my, 9, 0, Math.PI * 2); c.fill(); c.stroke();
                }
            }
            for (const sk of (ents.shopkeepers || [])) {
                const [mx, my] = w2m(sk.position[0], sk.position[2]);
                c.fillStyle = '#ffd166';
                c.beginPath(); c.arc(mx, my, 6, 0, Math.PI * 2); c.fill();
            }
            for (const ma of Lane.list) {
                if (!ma.alive || !this.visibleTo(ma)) continue;
                const [mx, my] = g2m(ma.x, ma.y);
                const big = ma.type === 'siege' || ma.type === 'super' ? 4 : 3;
                c.fillStyle = ma.team === 'order' ? '#5fb8ff' : '#ff5a6a';
                c.fillRect(mx - big, my - big, big * 2, big * 2);
            }
            for (const pa of this.engine.poroAgents) {
                const [mx, my] = w2m(pa.mesh.position.x, pa.mesh.position.z);
                c.fillStyle = '#ffffff';
                c.beginPath(); c.arc(mx, my, 3, 0, Math.PI * 2); c.fill();
            }
        }

        // Relics, Anvils, Wards
        for (const gate of (this.frostgates?.entries || [])) {
            if (!gate.mesh.visible) continue;
            const [mx, my] = g2m(gate.x, gate.y);
            c.fillStyle = gate.team === 'order' ? '#9bf0ff' : '#ffa8c1';
            c.beginPath(); c.arc(mx, my, 4, 0, Math.PI * 2); c.fill();
        }
        const { minX, maxX, minZ, maxZ } = this.engine.mapBounds;
        this.bilgewater.drawMinimap(c, g2m, S / (maxX - minX), S / (maxZ - minZ));
        for (const r of RELICS) {
            const [mx, my] = g2m(r.x, r.y);
            c.fillStyle = Game.time >= r.readyAt ? '#5fe07a' : 'rgba(95,224,122,.3)';
            c.fillRect(mx - 3, my - 9, 6, 18); c.fillRect(mx - 9, my - 3, 18, 6);
        }
        for (const a of Anvils.ground) {
            const [mx, my] = g2m(a.x, a.y);
            c.fillStyle = '#f0c64a'; c.beginPath(); c.arc(mx, my, 6, 0, 7); c.fill();
        }
        for (const w of this.wards) {
            const [mx, my] = g2m(w.x, w.y);
            c.fillStyle = '#f0d040'; c.fillRect(mx - 4, my - 4, 8, 8);
        }

        // Move destination line
        const moveDest = Online.guest ? Online.simulation?.pred?.dest : st.dest;
        if (moveDest && !st.dead) {
            const [x1, y1] = g2m(st.pos.x, st.pos.y);
            const [x2, y2] = g2m(moveDest.x, moveDest.y);
            c.strokeStyle = 'rgba(255,255,255,.65)'; c.lineWidth = 2;
            c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke();
        }

        // Tướng máy
        for (const b of Bots.list) {
            if (!b.alive || !this.visibleTo(b)) continue;
            const [x, y] = g2m(b.x, b.y);
            c.save(); c.beginPath(); c.arc(x, y, 13, 0, 7); c.clip();
            if (b.champImg && b.champImg.complete && b.champImg.naturalWidth) c.drawImage(b.champImg, x - 13, y - 13, 26, 26);
            c.restore();
            c.strokeStyle = b.team === 'order' ? '#3aa0ff' : '#ff3b48'; c.lineWidth = 3; c.beginPath(); c.arc(x, y, 13, 0, 7); c.stroke();
        }

        // Player Champion
        if (!st.dead && (!st.frostgate?.flight || this.bilgewater.flying)) {
            const [x, y] = g2m(st.pos.x, st.pos.y);
            c.save(); c.beginPath(); c.arc(x, y, 16, 0, 7); c.clip();
            if (this.champImg && this.champImg.complete && this.champImg.naturalWidth) c.drawImage(this.champImg, x - 16, y - 16, 32, 32);
            c.restore();
            c.strokeStyle = '#f0c64a'; c.lineWidth = 3; c.beginPath(); c.arc(x, y, 16, 0, 7); c.stroke();
        }

        // 3D Camera Frustum Box
        const t = this.engine.controls.target;
        const [cx, cy] = w2m(t.x, t.z);
        const camDist = this.engine.camera.position.distanceTo(t);
        const bw = clamp((camDist / 13800) * S * 0.95, 36, 170);
        const bh = bw * (this.H / Math.max(1, this.W));
        c.strokeStyle = '#fff'; c.lineWidth = 2.5;
        c.strokeRect(cx - bw / 2, cy - bh / 2, bw, bh);
    }
};

window.World = World;
window.Map3DEngine = Map3DEngine;
export { World, Map3DEngine };
