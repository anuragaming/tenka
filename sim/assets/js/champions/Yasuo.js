/**
 * Yasuo.js — Tướng 3D đầy đủ: Yasuo (skin "chitossuuu" by ascilia, Model3dview/chitossuuu by ascilia.fantome)
 *
 * Tài nguyên: assets/champions/yasuo/ (trích từ WAD của mod)
 *   model/yasuo.skn · yasuo.skl · yasuo_base.jpg       — mô hình + xương + texture thân (skinScale 0.93)
 *   anim/*.anm (43)                                     — Idle1/2, Run1, Run_Fast, Run_Haste, Sheath_Run..., Attack1-4,
 *                                                         Spell1A/B/C, Spell1_Dash, Spell2_±180/±90/0, Spell3, Spell4,
 *                                                         Joke, Taunt, Dance_In/loop, Laugh, Recall, Death...
 *   vfx/*.png + vfx/meshes.json (SCB r3d2Mesh)          — hiệu ứng kỹ năng gốc của mod (tường gió Skin45, lốc Q3 Skin56, R Skin17/68...)
 *
 * Thông số chiến đấu dùng chung với HUD trong core/yasuo.js.
 */
import { ChampAudio } from '../engine/ChampAudio.js?v=20261203-bush-mastery';
import * as THREE from '../engine/three.js';
import { SknParser } from '../engine/parsers/SknParser.js';
import { SklParser } from '../engine/parsers/SklParser.js';
import { AnmParser } from '../engine/parsers/AnmParser.js';
import { RenderPool } from '../engine/RenderPool.js?v=20261203-bush-mastery';

const BASE = 'assets/champions/yasuo/';
const CD_ICON = 'https://raw.communitydragon.org/latest/game/assets/characters/yasuo/hud/icons2d/';

/* ===================== SỐ LIỆU ===================== */
const YASUO = {
    ...YasuoRules,
    scale: 0.93,                 // skinScale trong skin bin
    baseMs: 345,
    // Ngưỡng tốc chạy → hoạt ảnh chạy (đồ thị hoạt ảnh của skin: Run / Run_Fast / Run_Haste, kèm bản "thu kiếm")
    runFastAt: 420,
    runHasteAt: 500,
    combatTime: 6,               // giây không giao tranh → thu kiếm (Sheath)
};
// Vị trí nhát chém trong từng clip của Chitose.
const ATTACK_CONTACT = [.23, .19, .25, .12];
const ATTACK_SWEEP = [2.5, -2.8, 2.1, -3];
// Mesh Basic / Basic1 trong Yasuo_base_BA_trail_1–4 của Chitose.
// Góc bắt đầu được đặt theo đầu rồng của từng mesh và cạnh bắt đầu của nhát chém.
const ATTACK_DRAGON = [
    { mesh: 'Yasu_skin68_basic_attack_2', offset: [0, 112, -24], yaw: -2.75, sweep: 2.4, duration: .34, size: 2.05 },
    { mesh: 'Yasuo_Skin68_basic_attack_7', offset: [0, 110, 0], yaw: 2.95, sweep: -2.4, duration: .34, size: 2.05 },
    { mesh: 'Yasuo_Skin68_basic_attack_3', offset: [0, 25, 12], yaw: .28, pitch: -.58, rise: 1.25, duration: .3, size: 2.15 },
    { mesh: 'Yasuo_Skin68_basic_attack_6', offset: [-32, 103, 0], yaw: 2.43, sweep: -2.05, duration: .3, size: 2.15 },
];
const Q_DRAGON = { mesh: 'Yasuo_Skin68_basic_attack_7', offset: [0, 72, 0], yaw: -1.55, sweep: 1.95, duration: .34, size: 2.15 };
const DRAGON_TEXTURE = 'Yasuo_Skin68_Q_Sparks';
const ATTACK_TEXTURES = ['Yasuo_Basic_attack_trail2', 'Yasuo_Skin68_BA_LightningErosion03', DRAGON_TEXTURE,
    'Pyke_Skin44_E_LensFlare', 'Chitose_BA_Hit_Flames',
    'Pantheon_Skin36_BA_Impact_Flare', 'Pantheon_Skin36_Q_Hit_Flash_Spikes_yellow', 'Pantheon_Skin36_Q_Spark'];
const E_LAND_PHASE = .25; // Spell3 bắt đầu đứng thẳng lại sau đoạn thấp người đầu clip.
const E_RECOVERY = .18;
const EQ_RECOVERY = .27;
const RUN_LOOPS = ['Run1', 'Run_Fast_loop', 'Run_Haste', 'Sheath_Run'];

/* ===================== VFX ===================== */
const FXCACHE = { tex: new Map(), geo: new Map(), meshes: null };
const WIND = '#a366fa', WIND_CORE = '#ddc3ff', WIND_SHADE = '#763fe5';
const WALL_HALF_DEPTH = 25;
export const WALLS = new Set();          // Tường Gió đang tồn tại (mọi Yasuo) – dùng để chặn đạn / lốc Q3 của đội kia
class Fx {
    constructor(kit) { this.kit = kit; this.list = []; this.tex = FXCACHE.tex; this.geo = FXCACHE.geo; }
    get meshes() { return FXCACHE.meshes; }
    static async load() {
        if (FXCACHE.meshes) return;
        try { FXCACHE.meshes = await (await fetch(BASE + 'vfx/meshes.json?v=20261202-chitose')).json(); } catch (e) { FXCACHE.meshes = {}; }
    }
    texture(name) {
        if (this.tex.has(name)) return this.tex.get(name);
        const t = new THREE.TextureLoader().load(BASE + 'vfx/' + name + '.png');
        t.colorSpace = THREE.SRGBColorSpace;
        this.tex.set(name, t);
        return t;
    }
    geometry(name) {
        if (this.geo.has(name)) return this.geo.get(name);
        const m = this.meshes?.[name];
        if (!m) return null;
        const g = new THREE.BufferGeometry();
        g.setAttribute('position', new THREE.Float32BufferAttribute(m.pos, 3));
        g.setAttribute('uv', new THREE.Float32BufferAttribute(m.uv, 2));
        if (name === 'WindWall') {
            // X trải dọc bức tường, Z theo hướng tung chiêu. Chuẩn hóa để khớp vùng chặn.
            g.computeBoundingBox();
            const { min, max } = g.boundingBox;
            g.translate(-(min.x + max.x) / 2, -min.y, -(min.z + max.z) / 2);
            g.scale(1 / (max.x - min.x), 1, 1 / (max.z - min.z));
        }
        // Các vệt R có tâm cao trong asset, đặt lại tâm trước khi bám theo tướng.
        if (/^Yasuo_Skin17_R_Swipe0[123]$/.test(name)) g.center();
        this.geo.set(name, g);
        return g;
    }
    mat(tex, o = {}) {
        const map = tex ? this.texture(tex) : null;
        const material = new THREE.MeshBasicMaterial({
            map, color: new THREE.Color(o.color || '#ffffff'),
            transparent: true, opacity: o.opacity ?? 1, depthWrite: false, side: THREE.DoubleSide,
            blending: o.normal ? THREE.NormalBlending : THREE.AdditiveBlending,
        });
        if (map && o.scroll) {
            material.map = map.clone();
            material.map.wrapS = material.map.wrapT = THREE.RepeatWrapping;
            material.map.needsUpdate = true;
        }
        return material;
    }
    takeMesh(geometry, o) {
        // UV cuộn cần texture riêng theo hiệu ứng đang phát, kể cả khi ảnh nguồn giống nhau.
        const key = o.scroll ? `scroll:${o.tex}` : 'mesh';
        const mesh = yasuoFxPool.take(key, () => new THREE.Mesh(geometry, this.mat(o.tex, o)));
        mesh.geometry = geometry;
        if (o.scroll) mesh.material.map?.offset.set(0, 0);
        else this.setMap(mesh.material, o.tex);
        this.resetObject(mesh, o);
        return mesh;
    }
    setMap(material, name) {
        const map = name ? this.texture(name) : null;
        if (!!material.map !== !!map) material.needsUpdate = true;
        material.map = map;
    }
    resetObject(object, o) {
        object.visible = true;
        object.material.color.set(o.color || '#ffffff');
        object.material.blending = o.normal ? THREE.NormalBlending : THREE.AdditiveBlending;
        object.scale.setScalar(1);
        object.rotation.set(0, 0, 0);
    }
    /** Mesh SCB của mod (o: mesh, tex, x, y, h, yaw, scale [sx,sy,sz] | s, dur, spin, grow, follow, fadeIn, color, scroll) */
    mesh(o) {
        const g = o.geometry || this.geometry(o.mesh);
        if (!g) return null;
        const m = this.takeMesh(g, o);
        return this.add(m, o, 'mesh');
    }
    /** Mặt phẳng nằm trên mặt đất (decal) */
    decal(o) {
        const key = o.round ? 'round' : o.anchorStart ? 'anchored' : 'centered';
        let geometry = decalGeometries.get(key);
        if (!geometry) {
            geometry = (o.round ? new THREE.CircleGeometry(.5, 48) : new THREE.PlaneGeometry(1, 1)).rotateX(-Math.PI / 2);
            if (o.anchorStart) geometry.translate(0, 0, .5);
            decalGeometries.set(key, geometry);
        }
        const m = this.takeMesh(geometry, o);
        const effect = this.add(m, { h: 6, ...o }, 'decal');
        m.scale.x *= o.w || 200;
        m.scale.z *= o.l || o.w || 200;
        effect.base.copy(m.scale);
        return effect;
    }
    /** Sprite luôn quay về camera */
    sprite(o) {
        const m = yasuoFxPool.take('sprite', () => new THREE.Sprite(new THREE.SpriteMaterial({ transparent: true, depthWrite: false })));
        this.setMap(m.material, o.tex);
        this.resetObject(m, o);
        m.material.rotation = o.rot || 0;
        const s = o.size || 120;
        m.scale.set(s, s, 1);
        return this.add(m, o, 'sprite');
    }
    add(m, o, kind) {
        const e = { m, o, kind, t0: Game.time, dur: o.dur ?? .5, op: o.opacity ?? 1 };
        if (o.s) m.scale.multiplyScalar(o.s);
        if (o.scale) m.scale.set(o.scale[0], o.scale[1], o.scale[2]);
        m.position.copy(this.position(o));
        m.rotation.y = o.yaw || 0;
        if (o.rx) m.rotation.x = o.rx;
        if (o.flip) m.scale.x *= -1;
        e.base = m.scale.clone();
        m.material.opacity = o.fadeIn ? 0 : e.op;
        m.renderOrder = 5;
        this.kit.engine.groups.gameplay.add(m);
        this.list.push(e);
        return e;
    }
    update(dt) {
        const now = Game.time;
        this.list = this.list.filter(e => {
            const { m, o } = e;
            const t = (now - e.t0) / e.dur;
            if (t >= 1 || e.dead) {
                yasuoFxPool.release(m, object => {
                    if (o.scroll) object.material.map?.dispose();
                    object.material.dispose();
                });
                return false;
            }
            if (o.follow) { const p = o.follow(); if (p) { m.position.copy(this.position(o, p)); if (p.yaw !== undefined && !o.spin) m.rotation.y = p.yaw; } }
            if (o.spin) m.rotation.y += o.spin * dt;
            if (o.grow) { const k = 1 + o.grow * t; m.scale.set(e.base.x * k, e.base.y * (o.growY ? k : 1), e.base.z * k); }
            if (o.scroll && m.material.map) m.material.map.offset.set(o.scroll[0] * (now - e.t0), o.scroll[1] * (now - e.t0));
            const fi = o.fadeIn ? Math.min(1, (now - e.t0) / o.fadeIn) : 1;
            const fo = Math.min(1, (1 - t) / (o.fadeOut ?? .35));
            m.material.opacity = e.op * Math.min(fi, fo);
            if (o.update) o.update(e, t, dt);
            return true;
        });
    }
    position(o, p) {
        const W = this.kit.W;
        const { x, y } = p || o;
        const pos = o.terrain ? W.actorPosition(x, y) : W.to3D(x, y);
        pos.y += (o.h ?? 0) + (p?.h || 0);
        return pos;
    }
    clear() { for (const e of this.list) e.dead = true; }
}

const yasuoFxPool = new RenderPool(192);
const decalGeometries = new Map();

/* ===================== TÀI NGUYÊN DÙNG CHUNG (nạp 1 lần cho mọi Yasuo) ===================== */
const SHARED = { promise: null, skn: null, skl: null, tex: null, geometry: null, clips: {}, mat: null };
const MAIN_ANIMS = ['Idle1', ...RUN_LOOPS,
    'Attack1', 'Attack2', 'Attack3', 'Attack4', 'Spell1A', 'Spell1B', 'Spell1C', 'Spell1_Dash',
    'Spell2_-180', 'Spell2_-90', 'Spell2_0', 'Spell2_90', 'Spell2_180', 'Spell3', 'Spell4', 'Death'];
const REST_ANIMS = ['Joke', 'Taunt', 'Dance_In', 'Dance_loop', 'Laugh', 'Recall', 'Recall_loop'];

function loadShared(engine, onProgress) {
    if (SHARED.promise) return SHARED.promise;
    SHARED.promise = (async () => {
        const ab = u => fetch(BASE + u).then(r => { if (!r.ok) throw new Error(u); return r.arrayBuffer(); });
        const [sknBuf, sklBuf] = await Promise.all([ab('model/yasuo.skn'), ab('model/yasuo.skl'), Fx.load()]);
        SHARED.skn = SknParser.parse(sknBuf);
        SHARED.skl = SklParser.parse(sklBuf);
        const { remappedIndices } = SklParser.buildThreeSkeleton(SHARED.skl, SHARED.skn.skinIndices);
        SHARED.geometry = engine.createBufferGeometryFromSkn(SHARED.skn, [], remappedIndices);
        const tex = await new Promise(res => new THREE.TextureLoader().load(BASE + 'model/yasuo_base.jpg', res, undefined, () => res(null)));
        if (tex) { tex.flipY = false; tex.colorSpace = THREE.SRGBColorSpace; }
        SHARED.tex = tex;
        // Skin "anime" (selfIllumination 0.7) → tự phát sáng một phần, màu giữ giống RuneForge preview
        SHARED.mat = new THREE.MeshStandardMaterial({ map: tex, emissiveMap: tex, emissive: 0xffffff, emissiveIntensity: .55, roughness: .7, metalness: .05, side: THREE.DoubleSide });
        const loadAnim = async n => {
            try {
                const clip = AnmParser.parseToThreeClip(await ab('anim/' + n + '.anm'), SHARED.skl, 'Yasuo_' + n);
                if (!clip) return;
                if (n === 'Spell1_Dash') {
                    // E cập nhật vị trí trên bản đồ. Bỏ phần trượt về trước có sẵn trong clip EQ.
                    const root = clip.tracks.find(track => track.name === 'Bip001.position');
                    const hips = SHARED.skl.joints.find(joint => joint.name === 'Bip001');
                    if (root && hips) {
                        for (let i = 2; i < root.values.length; i += 3) root.values[i] = hips.localPos[2];
                    }
                }
                SHARED.clips[n] = clip;
            } catch (e) {
                console.warn('[Yasuo] anim', n, e.message);
            }
        };
        let done = 0;
        await Promise.all(MAIN_ANIMS.map(n => loadAnim(n).then(() => onProgress && onProgress(++done / MAIN_ANIMS.length))));
        SHARED.restPromise = Promise.all(REST_ANIMS.map(loadAnim));
        return SHARED;
    })();
    return SHARED.promise;
}

/* ===================== KIT (1 instance cho mỗi Yasuo: người chơi hoặc bot) =====================
 * actor = { isPlayer, team, st, s, cdLeft, startCd, addBuff, flash, say,
 *           sfx, cancelRecall, dirty, recalc, aim(), enemies(), damage(u, raw, kind, crit, aoe, effects), unit }
 */
export async function createYasuo(world, actor, onProgress) {
    await loadShared(world.engine, onProgress);
    ChampAudio.preload('yasuo');
    const k = Object.create(KIT);
    k.setup(world, actor);
    return k;
}

const KIT = {
    id: 'Yasuo',
    get st() { return this.a.st; },
    get s() { return this.a.s; },

    setup(world, actor) {
        this.W = world; this.engine = world.engine; this.a = actor;
        this.fx = new Fx(this);
        for (const tex of [...ATTACK_TEXTURES, 'Yasuo_Skin56_Nebula-erode', 'Yasuo_Skin56_Q_Smoke_Erode', 'Yasuo_base_Q_second_swirl']) {
            this.fx.texture(tex);
        }
        this.actions = {}; this.clips = SHARED.clips;
        this.cur = null; this.curName = ''; this.once = null;
        this.poseWeights = new Map();
        this.lockUntil = 0; this.dash = null; this.windup = null;
        this.qStacks = 0; this.qStackUntil = 0; this.eStacks = 0; this.eStackUntil = 0; this.eMarks = new Map();
        this.walls = []; this.tornadoes = []; this.airborne = new Set();
        this.lastCombat = -99; this.sheathed = true; this.lastPos = null; this.moving = false; this.emoteName = null;
        this.attackIdx = 0; this.rBuffUntil = 0; this.q3Fx = null;

        const { skeleton, rootBones } = SklParser.buildThreeSkeleton(SHARED.skl, SHARED.skn.skinIndices);
        const mesh = new THREE.SkinnedMesh(SHARED.geometry, SHARED.mat);
        for (const rb of rootBones) mesh.add(rb);
        mesh.bind(skeleton);
        if (!SHARED.poseBounds) {
            SHARED.geometry.computeBoundingSphere();
            SHARED.poseBounds = SHARED.geometry.boundingSphere.clone();
            SHARED.poseBounds.radius *= 1.75;
        }
        mesh.boundingSphere = SHARED.poseBounds;
        mesh.scale.setScalar(YASUO.scale);
        this.mesh = mesh;
        this.headBone = skeleton.getBoneByName('Bip001FBXASC032Head');
        this.barAnchor = new THREE.Vector3();
        this.barHeight = 224;
        this.group = new THREE.Group();
        this.group.add(mesh);
        // Vòng chân nhỏ theo màu đội cho bot
        if (!actor.isPlayer) {
            const ring = new THREE.Mesh(new THREE.RingGeometry(58, 70, 32).rotateX(-Math.PI / 2),
                new THREE.MeshBasicMaterial({ color: actor.team === 'order' ? 0x3aa0ff : 0xe63946, transparent: true, opacity: .75, side: THREE.DoubleSide, depthWrite: false }));
            ring.position.y = 4;
            this.group.add(ring);
            this.teamRing = ring;
        }
        this.engine.groups.gameplay.add(this.group);
        this.mixer = new THREE.AnimationMixer(mesh);
        this.mixer.addEventListener('finished', e => this.onFinished(e.action));
        const bind = () => { for (const [n, c] of Object.entries(SHARED.clips)) if (!this.actions[n]) this.actions[n] = this.mixer.clipAction(c); };
        bind();
        SHARED.restPromise && SHARED.restPromise.then(bind);

        if (actor.isPlayer) {
            for (const c of world.playerGroup.children) if (c !== world.playerRangeRing && c !== world.playerShadow) c.visible = false;
            this.hookGame();
        }
        this.reset();
        if (this.headBone) {
            const head = this.headBone.getWorldPosition(this.barAnchor);
            this.barHeight = Math.max(this.barHeight, head.y - this.group.position.y + 52);
        }
    },

    /* ---------- Người chơi: Khiên Nhịp trước khi trừ sát thương ---------- */
    hookGame() {
        if (Game.__yasuoHooked) return;
        Game.__yasuoHooked = true;
        const hurt = Game.hurt.bind(Game);
        Game.hurt = function (n, src, kind, crit, bonusArmorPen) {
            if (!Game.result && Game.st?.champ?.id === 'Yasuo' && World.kit?.onHurt) World.kit.onHurt(n, src);
            return hurt(n, src, kind, crit, bonusArmorPen);
        };
    },
    reset() {
        const st = this.st;
        st.resource = 'flow';          // Nhịp: không tự giảm, không tốn khi dùng chiêu
        st.mp = 0;
        this.a.recalc();
        this.qStacks = 0; this.eStacks = 0;
        for (const mark of this.eMarks.values()) if (mark.fx) mark.fx.dead = true;
        this.eMarks.clear();
        this.rBuffUntil = 0;
        this.endFlowShield();
        this.walls.forEach(w => { this.removeWall(w); WALLS.delete(w); }); this.walls = [];
        this.tornadoes.forEach(t => t.fx.forEach(f => f && (f.dead = true))); this.tornadoes = [];
        this.dash = null; this.windup = null; this.lockUntil = 0; this.emoteName = null;
        this.lastEqContact = this.lastBasicContact = null;
        this.rMotion = null;
        this.stopLoops();
        this.restoreIdle();
        this.setQIcon();
    },
    stopLoops() {
        for (const k of ['qBuffSnd', 'emoteSnd', 'recallSnd']) if (this[k]) { this[k].stop(); this[k] = null; }
    },
    destroy() {
        this.reset();
        this.fx.clear(); this.fx.update(0);
        this.engine.groups.gameplay.remove(this.group);
    },

    /* ---------- Hoạt ảnh ---------- */
    play(name, o = {}) {
        const a = this.actions[name];
        if (!a || a.getClip().duration <= 0 || !a.getClip().tracks.length) return false;
        if (this.curName === name && !o.restart) { if (o.speed) a.timeScale = o.speed; return true; }
        if (this.pendingPoseTime) {
            this.mixer.update(this.pendingPoseTime);
            this.pendingPoseTime = 0;
        }
        const prev = this.cur;
        if (prev && RUN_LOOPS.includes(this.curName)) {
            this.runPhase = prev.time / prev.getClip().duration;
            this.runPhaseAt = Game.time;
        }
        const phase = RUN_LOOPS.includes(name) && Game.time - this.runPhaseAt < .24 ? this.runPhase : 0;
        const fade = o.fade ?? .11;
        const from = new Map(this.poseWeights);
        a.reset();
        if (phase) a.time = (phase % 1) * a.getClip().duration;
        a.setLoop(o.once ? THREE.LoopOnce : THREE.LoopRepeat, Infinity);
        a.clampWhenFinished = !!o.once;
        a.timeScale = o.speed || 1;
        const weight = from.size && fade ? (from.get(a) ?? 0) : 1;
        a.setEffectiveWeight(weight);
        a.play();
        this.poseWeights.set(a, weight);
        this.poseBlend = { from, fade, elapsed: 0 };
        this.timedPose = o.timing || null;
        this.keepPoseUntil = o.keepUntil ?? 0;
        this.cur = a; this.curName = name; this.once = o.once ? (o.then || null) : null;
        return true;
    },
    playTimed(name, windup, contactPhase, recovery, fade) {
        const duration = this.dur(name), contact = duration * contactPhase;
        return this.play(name, { once: true, restart: true, fade, keepUntil: Game.time + windup,
            timing: { contact, windupSpeed: contact / windup, recoverySpeed: (duration - contact) / recovery } });
    },
    advancePose(dt) {
        dt += this.pendingPoseTime || 0;
        // Sample stable off-camera loops less often. Timed attacks, blends and one-shots keep their cadence.
        if (!this.a.isPlayer && this.st.poseOnCamera === false && this.cur && !this.cur.clampWhenFinished &&
            !this.poseBlend && !this.timedPose && dt < .085) {
            this.pendingPoseTime = dt;
            return;
        }
        this.pendingPoseTime = 0;
        const blend = this.poseBlend;
        if (blend) {
            blend.elapsed += dt;
            const mix = blend.fade ? Math.min(1, blend.elapsed / blend.fade) : 1;
            for (const action of this.poseWeights.keys()) {
                const weight = (blend.from.get(action) ?? 0) * (1 - mix) + (action === this.cur ? mix : 0);
                if (action !== this.cur && weight <= 0) {
                    action.stop();
                    this.poseWeights.delete(action);
                } else {
                    action.setEffectiveWeight(weight);
                    this.poseWeights.set(action, weight);
                }
            }
            if (mix >= 1) this.poseBlend = null;
        }
        if (this.timedPose && this.cur && dt > 0) {
            const { contact, windupSpeed, recoverySpeed } = this.timedPose;
            const lead = Math.min(dt, Math.max(0, (contact - this.cur.time) / windupSpeed));
            this.cur.timeScale = (lead * windupSpeed + (dt - lead) * recoverySpeed) / dt;
        }
        this.mixer.update(dt);
    },
    resetPose() {
        this.mixer.stopAllAction();
        this.pendingPoseTime = 0;
        this.poseWeights.clear();
        this.poseBlend = null;
        this.timedPose = null;
        this.keepPoseUntil = 0;
        this.runPhaseAt = -Infinity;
        this.cur = null;
        this.curName = '';
        this.once = null;
    },
    dur(name) { return this.clips[name]?.duration || 1; },
    onFinished(action) {
        if (Online.guest || action !== this.cur || this.dying) return;
        const then = this.once; this.once = null;
        if (typeof then === 'string') this.play(then);
        else if (typeof then === 'function') then();
        else this.curName = '';       // để state machine chọn hoạt ảnh tiếp
    },
    startDeath() {
        if (this.dying) return;
        this.dying = true;
        this.group.position.copy(this.W.actorPosition(this.st.pos.x, this.st.pos.y));
        this.dash = null;
        this.rMotion = null;
        this.windup = null;
        this.lockUntil = 0;
        this.emoteName = null;
        this.a.unit.airUntil = 0;
        this.endFlowShield();
        this.flowFull = false;
        this.clearQStacks();
        this.eStacks = 0;
        this.rBuffUntil = 0;
        this.a.cancelRecall();
        this.stopLoops();
        if (this.teamRing) this.teamRing.visible = false;
        this.resetPose();
        this.mesh.visible = this.play('Death', { once: true });
        this.advancePose(0);
        this.snd('Death3D_cast');
        this.vo('Death3D', 1);
    },
    restoreIdle() {
        this.dying = false;
        this.a.unit.airUntil = 0;
        this.lastPos = { ...this.st.pos };
        this.moving = false;
        this.resetPose();
        this.group.position.copy(this.W.actorPosition(this.st.pos.x, this.st.pos.y));
        this.mesh.visible = true;
        if (this.teamRing) this.teamRing.visible = true;
        this.play('Idle1');
        this.advancePose(0);
    },
    healthBarPosition() {
        const p = this.group.position;
        return this.engine.projectToScreen(p.x, p.y + this.barHeight, p.z);
    },
    busy() { return Game.time < this.lockUntil || !!this.dash; },
    locked() { return this.busy() || !!this.windup?.basic; },
    inCombat() { return Game.time - this.lastCombat < YASUO.combatTime; },
    markCombat() { this.lastCombat = Game.time; if (this.sheathed) { this.sheathed = false; } },

    /* ---------- Âm thanh riêng của skin (Wwise → ogg, xem engine/ChampAudio.js) ---------- */
    snd(ev, o = {}) {
        const st = this.st;
        if (Online.hosting && Online.started && /(?:_(?:on)?cast|_onhit|_hit(?:_land)?|_missilelaunch|_(?:on)?buffactivate)$/i.test(ev) && !o.follow) {
            this.W.onlineAudio?.(ev, o.at || st.pos, o.vol);
        }
        return ChampAudio.play('yasuo', 'Play_sfx_Yasuo_' + ev, { owner: this, pos: o.at ? { x: o.at.x, y: o.at.y } : { x: st.pos.x, y: st.pos.y }, ...o });
    },
    vo(ev, chance = 1, o = {}) {
        if (Math.random() > chance) return null;
        const st = this.st;
        if (Online.hosting && Online.started && st.onlineId) this.W.onlineVoice?.(ev, st.onlineId, o.noInterrupt);
        const localVoice = this.a.isPlayer ? {} : { pos: st.pos, follow: () => this.st.pos };
        return ChampAudio.play('yasuo', 'Play_vo_Yasuo_' + ev, { vo: true, owner: this, ...localVoice, ...o });
    },
    /** Âm khi người chơi ra lệnh (2D – không theo vị trí), có giãn cách như game */
    onCommand(kind) {
        if (!this.a.isPlayer || this.st.dead) return;
        const t = Game.time;
        if (t < (this.nextCmdVo || 0)) return;
        if (kind === 'attack') { if (this.vo('Attack2DGeneral', .5, { pos: null, follow: null, noInterrupt: true })) this.nextCmdVo = t + 8; }
        else if (this.vo('Move2DStandard', .3, { pos: null, follow: null, noInterrupt: true })) this.nextCmdVo = t + 8;
    },

    /** Máy trạng thái di chuyển: chọn hoạt ảnh theo tốc chạy & trạng thái kiếm */
    locomotion() {
        const st = this.st, ms = this.s.ms;
        if (st.dead || this.locked() || this.emoteName || st.recall) return;
        if (this.curName && this.cur?.loop === THREE.LoopOnce &&
            (!this.moving || Game.time <= this.keepPoseUntil)) return;
        this.sheathed = !this.inCombat();
        if (!this.moving) {
            this.play('Idle1', { fade: .09 });
            return;
        }
        const name = this.sheathed ? 'Sheath_Run' : ms >= YASUO.runHasteAt ? 'Run_Haste' : ms >= YASUO.runFastAt ? 'Run_Fast_loop' : 'Run1';
        const referenceSpeed = name === 'Run1' ? YASUO.baseMs : name === 'Run_Fast_loop' ? 440 : 500;
        this.play(name, { speed: Math.max(.55, ms / referenceSpeed), fade: .075 });
    },

    /* ---------- Vòng lặp (gọi trước khi World di chuyển tướng) ---------- */
    update(dt) {
        const st = this.st, t = Game.time;
        if (!this.mesh) return;
        if (st.dead) {
            this.startDeath();
            this.advancePose(dt);
            this.updateWorldEffects(dt);
            return;
        }
        if (this.dying) this.restoreIdle();

        // Lướt E
        const dashing = !!this.dash;
        if (this.dash) {
            const d = this.dash;
            d.t += dt;
            const k = Math.min(1, d.t / d.dur);
            st.pos.x = d.from.x + (d.to.x - d.from.x) * k;
            st.pos.y = d.from.y + (d.to.y - d.from.y) * k;
            Mayhem.clampToRealm(this.a.unit, st.pos);
            if (dist(d.trailFrom, st.pos) >= 72 || k >= 1) {
                this.dashTrail(d.trailFrom, st.pos, d.eq?.q3 ? WIND_CORE : WIND);
                d.trailFrom = { ...st.pos };
            }
            if (d.eq && k >= .56 && !d.eq.pose) this.startEQPose(d.eq, d.dur * (1 - k));
            if (!d.hit && k >= .3) { d.hit = true; this.eHit(d.target, d.rank); }
            if (k >= 1) this.finishDash();
        }
        this.updateRSwipes(t);
        if (this.windup?.basic && Mayhem.isHardCC(this.a.unit)) this.cancelBasicAttack(null, true);
        // Đòn đánh / chiêu đang vung
        if (this.windup && t >= this.windup.at) {
            const w = this.windup;
            this.windup = null;
            if (!w.basic || !Mayhem.isHardCC(this.a.unit)) w.fn();
        }

        // Nhịp: tích lũy theo quãng đường di chuyển
        if (!this.lastPos) this.lastPos = { ...st.pos };
        const moved = dist(this.lastPos, st.pos);
        if (!dashing && !st.frostgate?.flight && moved < 600) this.addFlow(moved / YASUO.flowDistance(st.level));
        this.lastPos = { ...st.pos };

        // Hết cộng dồn
        if (this.qStacks && t > this.qStackUntil) {
            if (this.qStacks >= 2) this.snd('YasuoQ3W_OnBuffDeactivate');
            this.clearQStacks();
        }
        if (this.qBuffSnd && this.qStacks !== 1) { this.qBuffSnd.stop(); this.qBuffSnd = null; }
        if (this.eStacks && t >= this.eStackUntil) this.eStacks = 0;

        if (st.recall && this.curName !== 'Recall' && this.curName !== 'Recall_loop') {
            this.play('Recall', { once: true, then: 'Recall_loop' });
            this.recallSnd = this.snd('Recall_windup', { follow: () => st.pos });
            this.fx.mesh({ mesh: 'yasuo_base_recall_wind', tex: 'Yasuo_wind_blow_01_redraw', x: st.pos.x, y: st.pos.y, h: 0, s: 2.4, spin: 3, dur: 8, fadeIn: .4, color: '#bfe8ff', follow: () => this.st.recall ? st.pos : null });
            this.fx.decal({ tex: 'Yasuo_base_Recall_ground_crack', x: st.pos.x, y: st.pos.y, w: 320, dur: 8, fadeIn: 1, normal: true, opacity: .8 });
        } else if (!st.recall && /^Recall/.test(this.curName)) this.curName = '';
        if (this.recallSnd && !st.recall) { this.recallSnd.stop(.25); this.recallSnd = null; }

        // Khiên Nhịp hiển thị
        if (st.flowShield && !Game.activeShield(st.flowShield)) {
            this.endFlowShield();
            this.snd('YasuoPassiveMSShieldOn_buffdeactivate', { vol: .7 });
        }
        // Nhịp đầy → tia lửa kiếm
        const full = !st.dead && st.mp >= this.s.mp - .5 && this.s.mp > 0;
        if (full && !this.flowFull) this.snd('YasuoSheathSpark_buffactivate', { vol: .8 });
        this.flowFull = full;

        this.updateWorldEffects(dt);
    },

    updateWorldEffects(dt) {
        this.updateWalls();
        this.updateTornadoes(dt);
        this.updateMarks();
        this.fx.update(dt);
    },

    syncPosition(dt, walking = false) {
        const st = this.st;
        if (st.dead || !this.mesh) return;
        const frozen = Mayhem.isFrozenPose(this.a.unit);
        const parrying = (st.parryUntil || 0) > Game.time;
        this.moving = !frozen && !parrying && walking;
        if (this.moving && this.emoteName) this.stopEmote();
        if (!frozen) {
            if (parrying) {
                if (this.curName !== 'Spell2_0') this.play('Spell2_0', { once: true, speed: 0.7, fade: 0.05 });
            } else {
                this.locomotion();
            }
            this.advancePose(dt);
        }
        const pose = this.comboPose(Game.time);
        const model = this.W.actorPosition(pose.x, pose.y);
        model.y += pose.h + Mayhem.motionLift(st);
        this.group.position.copy(model);
        if (this.teamRing) this.teamRing.visible = !this.rMotion;
        if (!frozen && st.facing !== undefined) {
            const d = this.yawOf(pose.facing ?? st.facing) - this.group.rotation.y;
            this.group.rotation.y += Math.atan2(Math.sin(d), Math.cos(d)) * (1 - Math.exp(-dt * (this.locked() ? 48 : 25)));
        }
    },

    /** Sau khi World/Lane cập nhật: đẩy mô hình mục tiêu bị hất tung lên không */
    lateUpdate() { Mayhem.animateAirborne(this.airborne); },

    knockUp(u, dur, peak = 210) {
        Mayhem.knockUp(u, dur, peak);
        this.airborne.add(u);
    },

    /* ---------- Sát thương ---------- */
    critRoll() { return Math.random() * 100 < this.s.crit; },
    deal(u, raw, crit = false, aoe = false, onHit = !aoe, basic = false, targeted = false, critEffect) {
        if (!u || !u.alive) return 0;
        const bonusArmorPen = crit && Game.time < this.rBuffUntil ? YASUO.R.bonusArmorPen : 0;
        this.markCombat();
        return this.a.damage(u, raw, 'phys', crit, aoe, { ...critEffect, onHit, bonusArmorPen, targeted, attack: basic ? 'basic' : onHit ? 'ability' : null });
    },
    targetsAll() { return this.a.enemies().filter(u => u.alive && !Mayhem.isUntargetable(u) && Mayhem.sameRealm(this.a.unit, u)); },

    /* ---------- Đánh thường ---------- */
    cancelBasicAttack(nextTarget = null, forced = false) {
        const attack = this.windup;
        if (!attack?.basic || nextTarget === attack.target || (!forced && attack.at - Game.time <= ATTACK_COMMIT_WINDOW)) return false;
        this.windup = null;
        this.st.lastAttack = attack.previousAttack;
        this.play('Idle1', { fade: .065 });
        return true;
    },

    autoAttack(d) {
        const st = this.st, s = this.s;
        if (this.locked() || Mayhem.isHardCC(this.a.unit) || Mayhem.isActionLocked(this.a.unit) || (this.curName === 'Spell1_Dash' && Game.time < this.keepPoseUntil)) return;
        this.stopEmote();
        const previousAttack = st.lastAttack;
        st.lastAttack = Game.time;
        const facing = Math.atan2(d.y - st.pos.y, d.x - st.pos.x);
        st.facing = facing;
        this.markCombat();
        const crit = this.critRoll();
        const names = ['Attack1', 'Attack2', 'Attack3', 'Attack4'];
        const i = ((this.attackIdx ?? -1) + 1 + Math.floor(Math.random() * 3)) % names.length;
        this.attackIdx = i;
        const n = names[i], interval = 1 / s.as;
        const windup = interval * YASUO.attackWindup;
        const recovery = Math.min(.3, interval - windup);
        this.playTimed(n, windup, ATTACK_CONTACT[i], recovery, .055);
        const va = crit ? ['', '2', '3', '4', '5'] : ['', '2', '3', '4', '5', '6'];
        const sv = (crit ? 'YasuoCritAttack' : 'YasuoBasicAttack') + va[Math.floor(Math.random() * va.length)];
        this.snd(sv + '_OnCast');
        this.vo(sv + '_cast3D', crit ? .6 : .2, { noInterrupt: true });
        this.windup = {
            basic: true, target: d, previousAttack,
            at: Game.time + windup,
            fn: () => {
                if (!d.alive || dist(st.pos, d) > s.range + d.r + 160) return;
                if (this.deal(d, s.ad * (crit ? s.critDamage : 1), crit, false, true, true) > 0) {
                    this.lastBasicContact = { target: d, at: Game.time };
                }
                this.snd(sv + '_OnHit', { at: d });
                this.basicAttackFx(d, i, crit, facing);
            }
        };
    },
    basicAttackFx(target, attack, crit, facing) {
        const { pos } = this.st;
        const spin = ATTACK_SWEEP[attack];
        const yaw = this.yawOf(facing);
        const size = crit ? 2.9 : 2.6;
        const at = { ...pos, terrain: true };
        const h = attack === 2 ? 70 : 96;
        this.fx.mesh({ mesh: 'Yasuo_basic_attack_mesh_01', tex: 'Yasuo_Basic_attack_trail2',
            ...at, h, yaw: yaw - Math.PI / 2 - spin * .08, spin: spin * 1.65,
            scale: [size, size * .84, Math.sign(spin) * size], dur: .28, fadeOut: .9, color: WIND_CORE, opacity: .88 });
        this.dragonSlash(at, yaw, ATTACK_DRAGON[attack]);
        this.fx.mesh({ mesh: 'Yasuo_Skin68_Lightning_Swipe_01', tex: 'Yasuo_Skin68_BA_LightningErosion03',
            ...at, h: h - 4, yaw: yaw - Math.PI / 2, spin: spin * 1.65,
            scale: [size, size * .82, Math.sign(spin) * size], dur: .24, fadeOut: .95, color: WIND, opacity: .53 });

        const distance = dist(pos, target);
        const inset = Math.min(.45, 48 / (distance || 1), target.r * .45 / (distance || 1));
        const hit = { x: target.x + (pos.x - target.x) * inset, y: target.y + (pos.y - target.y) * inset,
            terrain: true, h: 100 };
        if (crit) {
            this.fx.sprite({ ...hit, tex: 'Pantheon_Skin36_Q_Hit_Flash_Spikes_yellow', size: 146,
                dur: .24, fadeOut: .95, rot: spin * .38, color: '#ffe5a0' });
            this.fx.sprite({ ...hit, tex: 'Pantheon_Skin36_BA_Impact_Flare', size: 106,
                dur: .31, fadeOut: .9, rot: -spin * .3, color: '#ffd18c', opacity: .74 });
            this.fx.sprite({ ...hit, tex: 'Pantheon_Skin36_Q_Spark', size: 126,
                dur: .3, fadeOut: .85, rot: spin, color: '#fff0c0', opacity: .87 });
        } else {
            this.fx.sprite({ ...hit, tex: 'Pyke_Skin44_E_LensFlare', size: 110,
                dur: .2, fadeOut: .95, rot: spin * .3, color: '#f0d9ff' });
            // Lớp lửa và mặt nạ erosion của Chitose đã được ghép thành một texture trong suốt.
            this.fx.sprite({ ...hit, tex: 'Chitose_BA_Hit_Flames', size: 116,
                dur: .29, fadeOut: .8, rot: -spin * .3, color: WIND, opacity: .85 });
        }
    },

    dragonSlash(at, heading, { mesh, offset, yaw, sweep = 0, pitch = 0, rise = 0, duration, size }, delay = 0) {
        const [x, h, z] = offset;
        const cos = Math.cos(heading), sin = Math.sin(heading);
        const point = { x: at.x + x * cos + z * sin, y: at.y + x * sin - z * cos };
        const angles = new THREE.Euler(0, 0, 0, 'YXZ');
        const effect = this.fx.mesh({ ...point, terrain: true, mesh, tex: DRAGON_TEXTURE, h, yaw: heading + yaw,
            s: size, dur: delay + duration, normal: true, color: '#cbddff', opacity: 0,
            update: ({ m, t0 }) => {
                const t = clamp((Game.time - t0 - delay) / duration, 0, 1);
                const arc = 1 - (1 - t) ** 2;
                m.quaternion.setFromEuler(angles.set(pitch + rise * arc, heading + yaw + sweep * arc, 0));
                m.scale.setScalar(size * (1 - .18 * t));
                m.material.opacity = .94 * Math.min(t / .12, (1 - t) / .3);
            },
        });
        if (effect) {
            // Dùng cao độ tại chân tướng, kể cả khi vòng chém đi sát mép cầu.
            effect.m.position.y = this.W.actorPosition(at.x, at.y).y + h;
        }
        return effect;
    },

    /* ---------- Kỹ năng ---------- */
    cast(key) {
        const st = this.st;
        if (st.dead || st.silencedUntil > Game.time) return true;
        if (!st.ranks[key]) { this.a.say('Kỹ năng chưa được học.'); this.a.sfx('error'); return true; }
        if (Mayhem.isHardCC(this.a.unit) || Mayhem.isActionLocked(this.a.unit)) return true;
        if (key === 'E' && Mayhem.isRooted(this.a.unit)) { this.a.sfx('error'); return true; }
        if (key === 'Q' && this.dash) {                 // EQ: được phép khi đang lướt
            const remaining = this.a.cdLeft('Q');
            if (this.dash.eq || (remaining > 0 && !this.dash.canRefundQ)) { this.a.sfx('error'); return true; }
            this.dash.eq = { rank: st.ranks.Q, q3: this.qStacks >= 2 };
            if (this.dash.eq.q3) this.clearQStacks();
            this.a.startCd('Q', YASUO.cooldown('Q', st.ranks.Q, this.s) + remaining);
            this.a.flash('Q');
            return true;
        }
        if (this.busy() && key !== 'W' && !(key === 'R' && this.dash)) { this.a.sfx('error'); return true; }
        if (this.a.cdLeft(key) > 0) { this.a.sfx('error'); return true; }
        this.a.cancelRecall();
        this.stopEmote();
        const attack = this.windup?.basic ? this.windup : null;
        const ok = this['cast' + key]();
        if (ok && key !== 'W' && attack) {
            if (this.windup === attack) this.windup = null;
            st.lastAttack = attack.previousAttack;
        }
        if (ok) { Mayhem.breakStealth(st, 'cast'); this.a.flash(key); this.markCombat(); }
        return true;
    },
    mouseDir() {
        const p = this.st.pos, m = this.a.aim();
        const a = Math.atan2(m.y - p.y, m.x - p.x);
        return { a, x: Math.cos(a), y: Math.sin(a) };
    },
    yawTo(p) { const st = this.st; return Math.atan2(p.x - st.pos.x, -(p.y - st.pos.y)); },
    yawOf(a) { return Math.atan2(Math.cos(a), -Math.sin(a)); },

    /* ===== Q: Bão Kiếm ===== */
    castQ() {
        const st = this.st, r = st.ranks.Q;
        const dir = this.mouseDir();
        st.facing = dir.a;
        const q3 = this.qStacks >= 2;
        const ct = YASUO.qCastTime(this.s, q3);
        const Q = YASUO.Q;
        const skillshot = { x: st.pos.x, y: st.pos.y, vx: dir.x, vy: dir.y,
            range: q3 ? Q.q3Range : Q.range, halfWidth: (q3 ? Q.q3Width : Q.width) / 2,
            speed: q3 ? Q.q3Speed : Infinity };
        this.a.startCd('Q', YASUO.cooldown('Q', r, this.s));
        const dragon = this.dragonSlash(st.pos, this.yawOf(dir.a), Q_DRAGON, ct * .55);
        if (q3) {
            this.snd('YasuoQ3W_OnCast'); this.vo('YasuoQ3Wrapper_cast3D', .8);
            this.playTimed('Spell1C', ct, .34, .24, .055);
            this.lockUntil = Game.time + ct;
            this.windup = { at: Game.time + ct, skillshot, fn: () => this.spawnTornado(dir, r) };
            this.clearQStacks();
        } else {
            const second = this.qStacks === 1;
            const anim = second ? 'Spell1B' : 'Spell1A';
            if (second) { this.snd('YasuoQ2_OnCast'); this.vo('YasuoQ2_cast3D', .4); }
            else { this.snd('YasuoQW_OnCast'); this.vo('YasuoQ1_cast3D', .4); }
            this.playTimed(anim, ct, .61, .16, .045);
            this.lockUntil = Game.time + ct;
            this.windup = { at: Game.time + ct, skillshot, fn: () => {
                if (this.a.unit.airUntil > Game.time) {
                    if (dragon) dragon.dead = true;
                    this.a.startCd('Q', .1);
                }
                else this.qThrust(dir, r, second);
            } };
        }
        return true;
    },
    qThrust(dir, rank, second = false) {
        const st = this.st, Q = YASUO.Q, p = { ...st.pos };
        const yaw = this.yawOf(dir.a);
        this.fx.decal({ tex: 'Yasuo_Skin36_Q_Trail_04', ...p, terrain: true, w: 115, l: Q.range + 25, anchorStart: true,
            yaw, h: 70, dur: .28, fadeIn: .035, fadeOut: .75, color: '#8b41ff' });
        this.fx.decal({ tex: 'Yasuo_Skin36_Q_Erosion02_strike1', ...p, terrain: true, w: 70, l: Q.range, anchorStart: true,
            yaw, h: 72, dur: .2, fadeOut: .75, color: WIND, opacity: .72 });
        if (second) {
            // Mesh xoáy dọc theo +Z. Giữ đuôi sát chân và đầu theo đường đâm tím.
            const x = p.x + dir.x * Q.range * .5 + dir.y * 15;
            const y = p.y + dir.y * Q.range * .5 - dir.x * 15;
            this.fx.mesh({ mesh: 'yasuo_base_q_second_swirl', tex: 'Yasuo_base_Q_second_swirl', x, y, terrain: true, h: 73,
                yaw, scale: [.2, .2, Q.range / 3286], dur: .4, fadeIn: .04, fadeOut: .84, color: WIND, opacity: .82 });
        }
        const crit = this.critRoll();
        const dmg = YASUO.qDamage(rank, this.s, crit);
        const hits = this.targetsAll().flatMap(u => {
            const dx = u.x - p.x, dy = u.y - p.y;
            const along = dx * dir.x + dy * dir.y, perp = Math.abs(-dx * dir.y + dy * dir.x);
            return along > -30 && along < Q.range + u.r && perp < Q.width / 2 + u.r ? [{ u, along }] : [];
        }).sort((a, b) => a.along - b.along);
        hits.forEach(({ u }, i) => {
            this.deal(u, dmg, crit, i > 0, i === 0);
            const hit = { x: u.x, y: u.y, terrain: true, h: 90 };
            this.fx.sprite({ ...hit, tex: 'Briar_Skin20_CommonFlare.SKINS_Briar_Skin20', size: 126, dur: .23, color: WIND_CORE });
            this.fx.sprite({ ...hit, tex: 'Briar_Skin20_Star01.SKINS_Briar_Skin20', size: 116, dur: .31, color: WIND, rot: yaw, fadeOut: .88 });
        });
        if (hits.length) { this.snd('YasuoQ_hit'); this.addQStack(); }
    },
    clearQStacks() {
        this.qStacks = 0;
        this.qStackUntil = 0;
        if (this.qBuffSnd) { this.qBuffSnd.stop(); this.qBuffSnd = null; }
        this.st.buffs = this.st.buffs.filter(b => b.id !== 'yasuoQ');
        this.setQIcon();
    },
    addQStack() {
        const before = this.qStacks;
        this.qStacks = Math.min(2, this.qStacks + 1);
        if (this.qStacks === 2 && before < 2) {
            if (this.qBuffSnd) { this.qBuffSnd.stop(); this.qBuffSnd = null; }
            this.snd('YasuoQ3W_OnBuffActivate');
        } else if (this.qStacks === 1 && !this.qBuffSnd) this.qBuffSnd = this.snd('YasuoQW_buffactivate', { vol: .6 });
        this.qStackUntil = Game.time + YASUO.Q.stackDur;
        this.a.addBuff({ id: 'yasuoQ', dur: YASUO.Q.stackDur, icon: CD_ICON + (this.qStacks >= 2 ? 'yasuo_q3.png' : 'yasuo_q2.png'), stack: this.qStacks, title: 'Gió Xoáy', desc: 'Cộng dồn Bão Kiếm' });
        this.setQIcon();
    },
    setQIcon(showAura = true) {
        const img = this.a.isPlayer ? document.querySelector('#ab-Q .icon') : null;
        const want = CD_ICON + (this.qStacks >= 2 ? 'yasuo_q3.png' : this.qStacks === 1 ? 'yasuo_q2.png' : 'yasuo_q1.png');
        if (img && img.src !== want) img.src = want;
        if (!showAura) return;
        // Hiệu ứng Q3 sẵn sàng quanh người
        if (this.qStacks >= 2 && !this.q3Fx) {
            const st = this.st, dur = Math.max(.1, this.qStackUntil - Game.time);
            const at = { ...st.pos, terrain: true, dur, fadeIn: .18, fadeOut: .045, follow: () => st.pos };
            this.q3Fx = [
                this.fx.mesh({ ...at, mesh: 'testziggs_skin05_passive_energyring', tex: 'Yasuo_Skin56_Nebula-erode',
                    h: 25, scale: [1.12, 1.8, 1.12], spin: -4.5, scroll: [.31, .06], color: WIND_SHADE, opacity: .7 }),
                this.fx.mesh({ ...at, mesh: 'Yasuo_Skin56_testzoeE_energyring', tex: 'Yasuo_Skin56_P_Swirls_01',
                    h: 24, s: 1, spin: 5.5, scroll: [-.19, .12], color: WIND, opacity: .92 }),
                this.fx.decal({ ...at, tex: 'Yasuo_Skin56_Q_Smoke_Erode', round: true, h: 6, w: 192, spin: -2.5, scroll: [.1, .06],
                    color: WIND_SHADE, opacity: .28 }),
            ];
            this.fx.decal({ tex: 'Yasuo_Skin56_P_Swirls_01', ...st.pos, terrain: true, round: true, h: 8, w: 218, dur: .39,
                color: WIND_CORE, grow: .37, fadeOut: .91, opacity: .58 });
        } else if (this.qStacks < 2 && this.q3Fx) { this.q3Fx.forEach(e => e && (e.dead = true)); this.q3Fx = null; }
    },
    spawnTornado(dir, rank) {
        const st = this.st, Q = YASUO.Q;
        const crit = this.critRoll();
        const t = { x: st.pos.x, y: st.pos.y, dir, left: Q.q3Range, hit: new Set(), dmg: YASUO.qDamage(rank, this.s, crit), crit, fx: [], crack: 0 };
        this.snd('YasuoQ3W_missilelaunch');
        const yaw = this.yawOf(dir.a);
        const fol = () => ({ x: t.x, y: t.y });
        const life = Q.q3Range / Q.q3Speed;
        t.fx.push(this.fx.mesh({ mesh: 'Yasuo_Skin56_Q_Whirlwind', tex: 'Yasuo_Skin56_E_Thresh_Skin05_E_Einstein_01_mult', x: t.x, y: t.y, yaw, scale: [8, 6.5, 8], spin: 12, dur: life, fadeIn: .08, fadeOut: .22, follow: fol, color: WIND }));
        t.fx.push(this.fx.mesh({ mesh: 'Yasuo_Skin56_Q_WindMesh_02', tex: 'Yasuo_Skin56_Q_InkTrail_01', x: t.x, y: t.y, yaw, scale: [6, 5.5, 6], spin: -8, dur: life, fadeIn: .05, fadeOut: .25, follow: fol, opacity: .8, color: WIND_CORE }));
        t.fx.push(this.fx.decal({ tex: 'Yasuo_Skin55_Glow2', x: t.x, y: t.y, w: 220, dur: life, fadeIn: .07, follow: fol, opacity: .55, color: WIND_SHADE }));
        this.tornadoes.push(t);
    },
    updateTornadoes(dt) {
        const Q = YASUO.Q;
        this.tornadoes = this.tornadoes.filter(t => {
            const step = Math.min(t.left, Q.q3Speed * dt);
            const prev = { x: t.x, y: t.y };
            t.x += t.dir.x * step; t.y += t.dir.y * step; t.left -= step; t.crack += step;
            const blocked = this.W.blockWindProjectile(this.a.team, prev, t, Q.q3Width / 2, dt);
            if (t.crack > 140) {
                t.crack = 0;
                this.fx.decal({ tex: 'Yasuo_Skin56_Q_Ground_Crack_01', x: t.x, y: t.y, w: 170, yaw: this.yawOf(t.dir.a), dur: .9, normal: true, opacity: .75 });
            }
            const hits = blocked ? [] : this.targetsAll().filter(u => !t.hit.has(u) && dist(u, t) <= Q.q3Width / 2 + u.r);
            hits.sort((a, b) => dist(a, prev) - dist(b, prev));
            for (const u of hits) {
                const first = !t.hit.size;
                if (first) this.snd('YasuoQ3W_hit', { at: u });
                t.hit.add(u);
                this.deal(u, t.dmg, t.crit, !first, first);
                this.knockUp(u, Q.knockUp, 220);
                this.fx.mesh({ mesh: 'Yasuo_Skin55_Q_big_tonado', tex: 'Yasuo_Skin55_EQ_Swipe01', x: u.x, y: u.y, h: 40, scale: [1.6, 3, 1.6], spin: 12, dur: Q.knockUp, follow: () => u.alive ? { x: u.x, y: u.y } : null, color: '#d8f4ff' });
            }
            if (blocked || t.left <= 0) { t.fx.forEach(f => f && (f.dead = true)); return false; }
            return true;
        });
    },
    startEQPose(eq, lead) {
        eq.pose = this.playTimed('Spell1_Dash', Math.max(.055, lead), .56, EQ_RECOVERY, .04);
    },
    doEQ(eq, keepPose = false) {
        const { rank, q3 } = eq;
        const st = this.st, Q = YASUO.Q;
        if (!keepPose) {
            if (!eq.pose) this.startEQPose(eq, 0);
            if (this.curName === 'Spell1_Dash') {
                // Giữ phần quét kiếm khi đáp xuống, kể cả đã bấm di chuyển tiếp.
                this.keepPoseUntil = Game.time + EQ_RECOVERY;
                this.eqFacing = st.facing;
            }
        }
        this.snd('YasuoEQComboSoundHit_OnBuffActivate');
        if (q3) this.vo('YasuoQ3Wrapper_cast3D', .6);
        const crit = this.critRoll(), dmg = YASUO.qDamage(rank, this.s, crit);
        const p = { ...st.pos };
        this.fx.mesh({ mesh: 'Yasuo_Skin55_EQ_Swipe', tex: 'Yasuo_Skin55_EQ_Swipe01', x: p.x, y: p.y, terrain: true,
            h: 78, yaw: this.yawOf(st.facing ?? 0), s: 4.4, spin: 19, dur: .28, color: WIND_CORE });
        this.fx.decal({ tex: 'Yasuo_Skin55_Clouds_basic', x: p.x, y: p.y, terrain: true,
            w: Q.eqRadius * 2.2, dur: .4, grow: .18, opacity: .52, color: WIND });
        this.fx.decal({ tex: 'common_Aura_Self', x: p.x, y: p.y, terrain: true,
            w: Q.eqRadius * 2, dur: .33, grow: .13, opacity: .52, color: WIND_SHADE });
        if (q3) {
            this.fx.mesh({ mesh: 'yasuo_base_e_big_tonado', tex: 'Yasuo_base_E_tonado_wind_cas', x: p.x, y: p.y, h: 120, scale: [3.8, 5.5, 3.8], spin: 10, dur: .9, color: '#e6f8ff' });
            this.fx.mesh({ mesh: 'yasuo_base_e_big_tonado_shape', tex: 'Yasuo_base_E_tonado', x: p.x, y: p.y, h: 120, scale: [3.4, 5, 3.4], spin: -8, dur: .9 });
            this.fx.decal({ tex: 'Yasuo_Base_Q_ground_dirt_mis', x: p.x, y: p.y, w: 420, dur: 1, normal: true, opacity: .7 });
        }
        const hits = this.targetsAll().filter(u => dist(u, p) <= Q.eqRadius + u.r).sort((a, b) => dist(a, p) - dist(b, p));
        const contacts = [];
        hits.forEach((u, i) => {
            const dealt = this.deal(u, dmg, crit, i > 0, i === 0);
            if (q3) this.knockUp(u, Q.knockUp, 220);
            if (dealt > 0 || q3 && u.alive && u.airUntil > Game.time) contacts.push(u);
        });
        this.lastEqContact = { q3, hits: contacts };
        if (hits.length) {
            this.snd('YasuoEQComboSoundHit_OnHit');
            if (!q3) this.addQStack();
        }
    },

    /* ===== W: Tường Gió ===== */
    castW() {
        const st = this.st, Wd = YASUO.W, r = st.ranks.W;
        const dir = this.mouseDir();
        this.a.startCd('W', YASUO.cooldown('W', r, this.s));
        // Hoạt ảnh tham số theo góc giữa hướng nhìn & hướng tường (-180 .. 180) – Yasuo không xoay người
        let rel = (dir.a - (st.facing ?? dir.a)) * 180 / Math.PI;
        rel = ((rel + 540) % 360) - 180;
        const opts = [-180, -90, 0, 90, 180];
        const near = opts.reduce((a, b) => Math.abs(b + rel) < Math.abs(a + rel) ? b : a);   // trục Riot ngược chiều
        if (!this.busy() && !this.windup) this.playTimed('Spell2_' + near, .12, .18, .19, .045);
        const width = Wd.width[r];
        const w = { x: st.pos.x, y: st.pos.y, origin: { ...st.pos }, dir, width, until: Game.time + Wd.dur, fx: [] };
        // Mặt cong của asset W hướng theo -Z, ngược trục +Z của tướng.
        const yaw = this.yawOf(dir.a) + Math.PI;
        const folC = () => w.dead ? null : ({ x: w.x, y: w.y, yaw });
        const surface = {
            mesh: 'WindWall', x: w.x, y: w.y, yaw, follow: folC,
            scale: [width, 3.4, WALL_HALF_DEPTH * 2], dur: Wd.dur,
        };
        // Hai lớp dùng cùng một bề mặt; chỉ lớp vân gió cuộn theo thời gian.
        w.fx.push(
            this.fx.mesh({ ...surface, tex: 'Yasuo_Skin45_Windwall_Main_color', fadeIn: .16, opacity: .35, color: WIND_CORE }),
            this.fx.mesh({ ...surface, tex: 'Yasuo_Skin45_Windwall_Thick_foam', fadeIn: .19, scroll: [.14, .75], opacity: .88, color: WIND }),
        );
        w.fx.push(this.fx.decal({ tex: 'Yasuo_Skin45_Windwall_Base', x: w.x, y: w.y, w: width + 60, l: 110, yaw, dur: Wd.dur, fadeIn: .2, follow: folC, opacity: .9 }));
        w.fx.push(this.fx.decal({ tex: 'Yasuo_Skin45_Windwall_Base_Glow_V2', x: w.x, y: w.y, w: width + 140, l: 170, yaw, dur: Wd.dur, fadeIn: .18, follow: folC, opacity: .66, color: WIND }));
        w.team = this.a.team; w.kit = this;
        this.snd('YasuoWMovingWall_OnCast'); this.snd('YasuoWindWallBuff_missilecast', { at: w, vol: .7 });
        this.vo('YasuoW_cast3D', .6);
        w.snd = this.snd('YasuoWMovingWall_buffactivate', { at: w, vol: .55, follow: () => w });
        this.walls.push(w);
        WALLS.add(w);
        return true;
    },
    removeWall(w) { w.dead = true; w.fx.forEach(f => f && (f.dead = true)); if (w.snd) { w.snd.stop(.4); w.snd = null; } },
    wallContact(w, from, to, radius, now, dt) {
        const born = w.until - YASUO.W.dur;
        const startTime = now - dt;
        const first = dt > 0 ? clamp((born - startTime) / dt, 0, 1) : 0;
        const a = this.wallPosition(w, Math.max(startTime, born));
        const b = this.wallPosition(w, now);
        const { x, y } = w.dir;
        const dx = to.x - from.x, dy = to.y - from.y;
        const ax = from.x + dx * first - a.x, ay = from.y + dy * first - a.y;
        const bx = to.x - b.x, by = to.y - b.y;
        let enter = 0, leave = 1;
        for (const [start, end, limit] of [
            [ax * x + ay * y, bx * x + by * y, WALL_HALF_DEPTH + radius],
            [ay * x - ax * y, by * x - bx * y, w.width / 2 + radius],
        ]) {
            const delta = end - start;
            if (Math.abs(delta) < 1e-7) {
                if (Math.abs(start) > limit) return null;
                continue;
            }
            const t0 = (-limit - start) / delta, t1 = (limit - start) / delta;
            enter = Math.max(enter, Math.min(t0, t1));
            leave = Math.min(leave, Math.max(t0, t1));
            if (enter > leave) return null;
        }
        return first + (1 - first) * enter;
    },
    wallPosition(w, t) {
        const W = YASUO.W, elapsed = clamp(t - (w.until - W.dur), 0, W.dur);
        const travel = W.travel * Math.min(1, elapsed / W.travelTime);
        const drift = W.drift * Math.max(0, elapsed - W.travelTime) / (W.dur - W.travelTime);
        return { x: w.origin.x + w.dir.x * (travel + drift), y: w.origin.y + w.dir.y * (travel + drift) };
    },
    wallHit(at) {
        if (this.st.rival) window.Bots?.noteWindWallHit?.(this.st);
        this.snd('YasuoWMovingWall_hit', { at });
        this.fx.sprite({ tex: 'Yasuo_W_wind_wispy', x: at.x, y: at.y, terrain: true, h: 100,
            size: 178, dur: .35, color: WIND_CORE, fadeOut: .78 });
    },
    updateWalls() {
        const t = Game.time;
        this.walls = this.walls.filter(w => {
            if (t >= w.until) { this.removeWall(w); WALLS.delete(w); return false; }
            Object.assign(w, this.wallPosition(w, t));
            return true;
        });
    },
    /* ===== E: Quét Kiếm ===== */
    eTarget() {
        const st = this.st, m = this.a.aim(), E = YASUO.E;
        let best = null, bd = 1e9;
        for (const u of this.targetsAll()) {
            if (!this.W.visibleTo(u, this.a.team)) continue;
            if (dist(st.pos, u) > E.range + u.r) continue;
            if (this.eMarks.get(u)?.until > Game.time) continue;
            const d = dist(u, m);
            if (d < bd && d < 320 + u.r) { bd = d; best = u; }
        }
        return best;
    },
    castE() {
        const st = this.st, E = YASUO.E, r = st.ranks.E;
        const u = this.eTarget();
        if (!u) { this.a.say('Không có mục tiêu hợp lệ cho Quét Kiếm (hoặc mục tiêu đang bị đánh dấu).'); this.a.sfx('error'); return false; }
        this.a.startCd('E', E.cd[r]);
        const a = Math.atan2(u.y - st.pos.y, u.x - st.pos.x);
        const raw = { x: clamp(st.pos.x + Math.cos(a) * E.dash, 100, MAP_SIZE - 100), y: clamp(st.pos.y + Math.sin(a) * E.dash, 100, MAP_SIZE - 100) };
        const to = window.Nav ? Nav.dashEnd(st.pos, raw, E.dash) : Mode.clampToLane(raw);
        const speed = E.speed + E.msRatio * this.s.ms;
        st.facing = a; st.dest = null; st.target = null;
        this.dash = { from: { ...st.pos }, trailFrom: { ...st.pos }, to, t: 0, dur: E.dash / speed, target: u, hit: false,
            rank: r, canRefundQ: this.a.cdLeft('Q') <= E.qRefund };
        const previousMark = this.eMarks.get(u);
        if (previousMark?.fx) previousMark.fx.dead = true;
        this.eMarks.set(u, { until: Game.time + YASUO.haste(E.mark[r], this.s, true), fx: null });
        this.eFacing = a;
        this.playTimed('Spell3', this.dash.dur, E_LAND_PHASE, E_RECOVERY, .045);
        this.snd('YasuoDashWrapper_cast'); this.vo('YasuoEDash_cast3D', .3, { noInterrupt: true });
        const yaw = this.yawOf(a);
        this.fx.mesh({ mesh: 'yasuo_base_e_dash_afterimage', tex: 'Yasuo_base_E_dash_afterimage', x: st.pos.x, y: st.pos.y, h: 0, yaw, s: .95, dur: .36, fadeIn: .04, color: WIND, opacity: .72 });
        this.fx.decal({ tex: 'Yasuo_base_E_dash_ring', x: st.pos.x, y: st.pos.y, w: 220, dur: .35, grow: .6, color: WIND_SHADE });
        this.fx.sprite({ tex: 'Yasuo_E_dash_flash', x: st.pos.x, y: st.pos.y, h: 80, size: 180, dur: .2, fadeIn: .03, color: WIND_CORE });
        return true;
    },
    addFlow(amount) { this.st.mp = Math.min(this.s.mp, this.st.mp + amount); },
    dashTrail(from, to, color = WIND, width = 102) {
        const length = dist(from, to);
        if (length < 18) return;
        this.fx.decal({ tex: 'Yasuo_Skin36_Q_Trail_04', x: from.x, y: from.y, terrain: true,
            yaw: this.yawOf(Math.atan2(to.y - from.y, to.x - from.x)), anchorStart: true,
            w: width, l: length + 24, h: 52, dur: .22, fadeOut: .92, opacity: .72, color });
    },
    finishDash(position = this.st.pos, keepPose = false) {
        const d = this.dash;
        if (!d) return;
        this.dash = null;
        const travelled = dist(d.from, position);
        this.addFlow(YASUO.E.flow * Math.min(1, travelled / YASUO.E.dash));
        if (travelled > 1) Mayhem.onMobility(this.st, d.from, position);
        if (d.eq) this.doEQ(d.eq, keepPose);
        else if (this.curName === 'Spell3' && this.timedPose) {
            // Flash có thể kết thúc lướt sớm. Bắt đầu đoạn đáp ở đúng khung hình.
            this.cur.time = Math.max(this.cur.time, this.timedPose.contact);
            this.keepPoseUntil = Game.time + E_RECOVERY;
        }
    },
    onFlash(from) {
        if (this.dash?.eq) this.dashTrail(from, this.st.pos, WIND_CORE);
        this.finishDash(from);
        this.addFlow(dist(from, this.st.pos) / YASUO.flowDistance(this.st.level));
        this.lastPos = { ...this.st.pos };
    },
    comboPose(time) {
        const { pos, facing } = this.st;
        if (this.rMotion) {
            const { start, center, angle } = this.rMotion;
            const p = clamp((time - start) / YASUO.R.suspend, 0, 1);
            const arc = Math.sin(p * Math.PI);
            const theta = angle + p * Math.PI * 1.18;
            const x = pos.x + Math.cos(theta) * arc * 78;
            const y = pos.y + Math.sin(theta) * arc * 78;
            return { x, y, h: 226 * arc ** .7, facing: Math.atan2(center.y - y, center.x - x) };
        }
        if (this.dash || (this.curName === 'Spell3' && time < this.keepPoseUntil)) {
            return { ...pos, h: 0, facing: this.eFacing };
        }
        const finishingEQ = this.curName === 'Spell1_Dash' && time < this.keepPoseUntil;
        return { ...pos, h: 0, facing: finishingEQ ? this.eqFacing : facing };
    },
    updateRSwipes(time) {
        const r = this.rMotion;
        if (!r) return;
        const phase = (time - r.start) / YASUO.R.suspend;
        const beats = [.15, .39, .68];
        const swipes = ['Yasuo_Skin17_R_Swipe01', 'Yasuo_Skin17_R_Swipe02', 'Yasuo_Skin17_R_Swipe03'];
        while (r.swipe < beats.length && phase >= beats[r.swipe]) {
            const i = r.swipe++;
            const p = this.comboPose(time), yaw = this.yawOf(p.facing) + (i - 1) * .63;
            this.fx.mesh({ mesh: swipes[i], tex: 'Yasuo_Skin17_R_SwipeText01', x: p.x, y: p.y, terrain: true,
                h: Math.max(90, p.h + 15), yaw, s: .68, dur: .26, color: WIND_CORE });
            this.fx.mesh({ mesh: swipes[i], tex: 'Yasuo_Skin17_Glow', x: p.x, y: p.y, terrain: true,
                h: Math.max(90, p.h + 15), yaw, s: .79, dur: .32, color: WIND, opacity: .78 });
            for (const u of r.victims) if (u.alive) this.fx.sprite({
                tex: 'Yasuo_base_R_hit_streak_tar', x: u.x, y: u.y, terrain: true,
                h: 235, size: 216, rot: i * 1.25, dur: .21, color: WIND_CORE,
            });
        }
    },
    activeEStacks() { return Game.time < this.eStackUntil ? this.eStacks : 0; },
    eHit(u, rank) {
        if (!u.alive) return;
        const E = YASUO.E, stacks = this.activeEStacks();
        const damage = YASUO.eDamage(rank, this.s, stacks);
        const hit = { onHit: false, targeted: true };
        const multiplier = Mayhem.abilityCrit(this.st, this.s, hit);
        this.a.damage(u, damage * multiplier, 'magic', multiplier > 1, false, hit);
        this.eStacks = Math.min(E.maxStacks, stacks + 1);
        this.eStackUntil = Game.time + E.stackDur;
        this.a.addBuff({ id: 'yasuoE', dur: E.stackDur, icon: Data.img.spell('YasuoE.png'), stack: this.eStacks, title: 'Quét Kiếm', desc: `+${this.eStacks * E.stackPct * 100}% sát thương lần lướt tiếp theo` });
        this.snd('YasuoDashWrapper_hit', { at: u });
        this.fx.sprite({ tex: 'FlareBuilding', x: u.x, y: u.y, terrain: true,
            h: 83, size: 152, dur: .31, color: WIND, fadeOut: .85 });
    },
    updateMarks() {
        const t = Game.time;
        for (const [u, mark] of this.eMarks) {
            if (mark.until <= t || !u.alive) { this.eMarks.delete(u); if (mark.fx) mark.fx.dead = true; continue; }
            if (!mark.fx) mark.fx = this.fx.mesh({ mesh: 'Yasuo_Skin36_E_timer_mesh', tex: 'Yasuo_Skin36_E_TimerMult',
                x: u.x, y: u.y, terrain: true, h: 8, rx: -Math.PI / 2, s: 16, dur: mark.until - t, spin: 1.2,
                follow: () => u, color: '#bea0ff', opacity: .85 });
        }
    },

    /* ===== R: Trăn Trối ===== */
    castR() {
        const st = this.st, R = YASUO.R, r = st.ranks.R, m = this.a.aim(), t = Game.time;
        let best = null, bd = 1e9;
        for (const u of this.targetsAll()) {
            if (!this.W.visibleTo(u, this.a.team)) continue;
            if (!(u.isChamp || u.type === 'champ') || !(u.airUntil > t) || dist(st.pos, u) > R.range + u.r) continue;
            const d = dist(u, m);
            if (d < bd) { bd = d; best = u; }
        }
        if (!best) { this.a.say('Trăn Trối cần một mục tiêu đang bị hất tung trong tầm 1400.'); this.a.sfx('error'); return false; }
        this.a.startCd('R', YASUO.cooldown('R', r, this.s));
        const from = { ...st.pos };
        const a = Math.atan2(best.y - from.y, best.x - from.x);
        this.fx.mesh({ mesh: 'yasuo_base_e_dash_afterimage', tex: 'Yasuo_base_E_dash_afterimage', x: from.x, y: from.y, yaw: this.yawOf(a), s: .95, dur: .5, color: '#ffd9a0' });
        const landings = [a, a + Math.PI, a + Math.PI / 2, a - Math.PI / 2].map(angle =>
            Mode.clampToLane({ x: best.x + Math.cos(angle) * 90, y: best.y + Math.sin(angle) * 90 }));
        st.pos = landings.find(p => !this.W.underEnemyTurret(p, this.a.team)) || landings[0];
        this.dashTrail(from, st.pos, WIND_CORE, 125);
        st.facing = a; st.dest = null; st.target = best;
        this.lastPos = { ...st.pos };
        const victims = this.targetsAll().filter(u => u.airUntil > t && dist(u, best) <= R.radius + u.r);
        for (const u of victims) this.knockUp(u, R.suspend, 300);
        st.mp = this.s.mp;
        this.clearQStacks();
        this.finishDash(from, true);
        if (dist(from, st.pos) > 1) Mayhem.onMobility(st, from, st.pos);
        this.play('Spell4', { once: true, restart: true, speed: this.dur('Spell4') / R.suspend, fade: .065 });
        this.lockUntil = t + R.suspend;
        this.snd('YasuoRDummySpell_OnCast'); this.snd('YasuoRKnockUpCombo_OnBuffActivate', { at: best });
        this.snd('YasuoRLeashParticle_buffactivate', { at: best, vol: .7 });
        this.vo('YasuoR_cast3D', 1);
        const c = { x: best.x, y: best.y };
        this.rMotion = { start: t, center: c, angle: a, victims, swipe: 0 };
        this.windup = {
            at: t + R.suspend,
            fn: () => {
                this.rMotion = null;
                const hit = {};
                const multiplier = Mayhem.abilityCrit(st, this.s, hit);
                const dmg = YASUO.rDamage(r, this.s) * multiplier;
                for (const u of victims) {
                    if (!u.alive) continue;
                    this.deal(u, dmg, multiplier > 1, false, false, false, u === best, hit);
                    this.fx.sprite({ tex: 'Yasuo_base_R_hit_flash_tar_2', x: u.x, y: u.y, h: 120, size: 280, dur: .3 });
                }
                this.rBuffUntil = Game.time + R.armorPenDur;
                Mayhem.onAbilityResolved(st, 'R');
                this.a.addBuff({ id: 'yasuoR', dur: R.armorPenDur, icon: Data.img.spell('YasuoR.png'), title: 'Trăn Trối', desc: `Đòn chí mạng bỏ qua ${R.bonusArmorPen * 100}% giáp cộng thêm` });
                this.fx.mesh({ mesh: 'Yasuo_Skin68_R_Swirl_01', tex: 'Yasuo_Skin68_R_RibbinHead_03', x: c.x, y: c.y, terrain: true, h: 40, s: .7, spin: 3, dur: .65, color: WIND_CORE });
                this.fx.mesh({ mesh: 'Yasuo_Skin68_R_CometSwirlMesh', tex: 'Yasuo_Skin68_R_Trail03', x: c.x, y: c.y, h: 30, rx: -Math.PI / 2, s: 6, spin: 6, dur: .6 });
                this.fx.mesh({ mesh: 'common_SRU_dustRing_geo', tex: 'Yasuo_Skin68_Air_swoosh', x: c.x, y: c.y, h: 0, s: 1.1, grow: 1.2, dur: .7, color: '#fff1d0' });
                this.fx.decal({ tex: 'Yasuo_Skin68_R_ImpactScratches', x: c.x, y: c.y, w: 520, dur: 1.4, normal: true, opacity: .9 });
                this.fx.decal({ tex: 'Yasuo_Skin68_R_Glow', x: c.x, y: c.y, terrain: true, w: 600, dur: .62, fadeIn: .035, grow: .3, color: WIND });
                this.fx.decal({ tex: 'common_Aura_Self', x: c.x, y: c.y, terrain: true, w: 430, dur: .34, grow: .75, color: WIND_CORE });
                this.snd('YasuoRKnockUpCombo_hit_land', { at: c });
            }
        };
        return true;
    },

    /* ---------- Nội tại: Khiên Nhịp ---------- */
    endFlowShield() {
        this.st.flowShield = null;
        if (this.flowShieldFX) this.flowShieldFX.dead = true;
        this.flowShieldFX = null;
    },

    onHurt(n, src) {
        const st = this.st;
        if (n <= 0 || st.dead || st.invuln || st.frostgate?.flight || st.mp < this.s.mp) return;
        if (!src || !(src.isChamp || src.type === 'champ' || src.isMonster)) return;
        const P = YASUO.P, shield = YASUO.shield(st.level, this.s.shielding);
        st.mp = 0;
        st.flowShield = { amount: shield, end: Game.time + P.shieldDur };
        this.snd('YasuoPassiveShield_OnBuffActivate');
        const f = () => st.pos;
        this.flowShieldFX = this.fx.mesh({ mesh: 'yasuo_base_passive_wind', tex: 'Yasuo_base_passive_wind', x: st.pos.x, y: st.pos.y, h: 90, scale: [1.7, 3.2, 1.7], spin: 9, dur: P.shieldDur, fadeIn: .055, follow: f, color: WIND });
        this.fx.mesh({ mesh: 'yasuo_base_passive_hit', tex: 'Yasuo_base_passive_wind', x: st.pos.x, y: st.pos.y,
            terrain: true, h: 105, scale: [2, 2.2, 2], spin: 5, grow: .48, dur: .29, fadeOut: .9, color: WIND_CORE });
        this.a.dirty();
    },

    /* ---------- Biểu cảm Ctrl + 1..5 ---------- */
    emote(n) {
        const st = this.st;
        if (st.dead || this.busy()) return false;
        if (n === 5) {                                   // Ctrl+5: rút / thu kiếm
            st.dest = null; st.target = null;
            this.lastCombat = this.sheathed ? Game.time : -99;
            this.sheathed = !this.sheathed;
            return true;
        }
        const map = { 1: ['Joke'], 2: ['Taunt'], 3: ['Dance_In', 'Dance_loop'], 4: ['Laugh'] };
        const seq = map[n];
        if (!seq || !seq.every(clip => this.actions[clip])) { this.a.say('Hoạt ảnh đang được tải...'); return false; }
        st.dest = null; st.target = null;
        this.emoteName = seq[0];
        if (this.emoteSnd) { this.emoteSnd.stop(); this.emoteSnd = null; }
        const f = () => st.pos;
        if (n === 1) { this.emoteSnd = this.snd('Joke3D_buffactivate', { follow: f }); this.vo('Joke3DGeneral'); }
        else if (n === 2) { this.emoteSnd = this.snd(Math.random() < .5 ? 'Taunt3D_buffactivate' : 'Taunt23D_buffactivate', { follow: f }); this.vo('Taunt3DGeneral'); }
        else if (n === 3) { this.snd('Dance3D_buffactivate_leadin', { follow: f }); this.emoteSnd = this.snd('Dance3D_buffactivate', { follow: f, loop: true, offset: 0 }); }
        else if (n === 4) { this.emoteSnd = this.snd('Laugh3D_buffactivate', { follow: f }); this.vo('Laugh3DGeneral'); }
        if (seq.length > 1) this.play(seq[0], { once: true, then: () => { this.play(seq[1]); this.emoteName = seq[1]; } });
        else this.play(seq[0], { once: true, then: () => { this.emoteName = null; this.curName = ''; } });
        const names = { 1: 'Đùa', 2: 'Khiêu khích', 3: 'Nhảy', 4: 'Cười' };
        this.a.say(`Yasuo: ${names[n]} (Ctrl+${n})`);
        return true;
    },
    stopEmote() {
        if (this.emoteName) { this.emoteName = null; this.once = null; this.curName = ''; }
        if (this.emoteSnd) { this.emoteSnd.stop(.3); this.emoteSnd = null; }
    },
};

export const Yasuo = { create: createYasuo };
window.YasuoKit = Yasuo;
