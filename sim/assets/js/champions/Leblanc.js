import * as THREE from '../engine/three.js';
import { SknParser } from '../engine/parsers/SknParser.js';
import { SklParser } from '../engine/parsers/SklParser.js';
import { AnmParser } from '../engine/parsers/AnmParser.js';
import { Nav } from '../engine/Nav.js?v=20261202-rival';
import { LeblancFx, loadLeblancFx } from './LeblancFx.js?v=20261203-leblanc-vfx3';

const BASE = 'assets/champions/leblanc/';
const clipNames = [
    'idle1', 'idle3', 'run1', 'run_homeguard',
    'attack1', 'attack2',
    'spell1', 'spell1_run',
    'spell2', 'spell2_toidle', 'spell2_torun', 'spell2_recast', 'spell2_recast2',
    'spell3', 'spell3_run', 'spell3_channel',
    'death', 'respawn', 'recall', 'stunned', 'knockup',
    'joke', 'taunt', 'dance', 'laugh',
];
const materialNames = { Cloth: 'cloth', Body: 'body', Eye: 'eye', Weapon: 'weapon' };
const attackCue = { windup: .167, frame: 7, rate: 30, speed: 1700 };
let shared;

async function bytes(relative) {
    const response = await fetch(BASE + relative);
    if (!response.ok) throw new Error('LeBlanc · ' + relative);
    return response.arrayBuffer();
}

function load(engine, progress) {
    return shared ||= (async () => {
        const [skin, rig] = await Promise.all([bytes('model/leblanc.skn'), bytes('model/leblanc.skl'), loadLeblancFx()]);
        const skn = SknParser.parse(skin), skl = SklParser.parse(rig);
        const { remappedIndices } = SklParser.buildThreeSkeleton(skl, skn.skinIndices);
        const geometry = engine.createBufferGeometryFromSkn(skn, [], remappedIndices);
        let offset = 0;
        geometry.clearGroups();
        const materials = await Promise.all(skn.submeshes.map(async (part, index) => {
            geometry.addGroup(offset, part.indexCount, index);
            offset += part.indexCount;
            const texName = materialNames[part.name] || 'body';
            const map = await new THREE.TextureLoader().loadAsync(BASE + 'model/' + texName + '.png');
            map.flipY = false;
            map.colorSpace = THREE.SRGBColorSpace;
            const material = new THREE.MeshStandardMaterial({
                map, roughness: .78, metalness: .04, side: THREE.DoubleSide, alphaTest: .22,
            });
            // Preserve crisp Wuthering Waves anime colors on Howling Abyss lighting.
            material.onBeforeCompile = shader => {
                shader.fragmentShader = shader.fragmentShader.replace('#include <opaque_fragment>',
                    'outgoingLight = mix(outgoingLight, diffuseColor.rgb, 0.72);\n#include <opaque_fragment>');
            };
            return material;
        }));
        // Rich metallic gold statue material for W / R-W return pads (video 1:08 & 2:19)
        const goldMaterial = new THREE.MeshStandardMaterial({
            color: '#e5b856', emissive: '#6e490d', emissiveIntensity: .95,
            roughness: .28, metalness: .76, side: THREE.DoubleSide,
        });
        goldMaterial.onBeforeCompile = shader => {
            shader.fragmentShader = shader.fragmentShader.replace('#include <opaque_fragment>',
                'outgoingLight = mix(outgoingLight, vec3(0.95, 0.76, 0.34), 0.36);\n#include <opaque_fragment>');
        };
        // Dark crimson-pink translucent silhouette material for Mirror Image Clone (video 3:52)
        const cloneMaterial = new THREE.MeshStandardMaterial({
            color: '#c82458', emissive: '#6e1948', emissiveIntensity: .85,
            roughness: .45, metalness: .15, transparent: true, opacity: .72,
            side: THREE.DoubleSide, depthWrite: true,
        });
        let loaded = 0;
        const clips = Object.fromEntries(await Promise.all(clipNames.map(async name => {
            const clip = AnmParser.parseToThreeClip(await bytes('anim/' + name + '.anm'), skl, 'Leblanc_' + name);
            if (!clip) throw new Error('Hoạt ảnh LeBlanc: ' + name);
            progress?.(++loaded / clipNames.length);
            return [name, clip];
        })));
        return { skn, skl, geometry, materials, goldMaterial, cloneMaterial, clips };
    })();
}

export async function createLeblanc(world, actor, progress) {
    const assets = await load(world.engine, progress);
    await window.ChampAudio?.preload('leblanc', { awaitFirst: true });
    return new LeblancKit(world, actor, assets);
}

class LeblancKit {
    id = 'Leblanc';
    get st() { return this.a.st; }
    get s() { return this.a.s; }

    constructor(world, actor, assets) {
        this.W = world;
        this.a = actor;
        this.assets = assets;
        this.fx = new LeblancFx(world, actor.team);
        this.pending = [];
        this.marks = new Map();     // unit -> { mimic, rank, until, fx }
        this.tethers = [];          // { target, mimic, rank, until, fx }
        this.pads = { W: null, R: null }; // { pos, facing, until, readyAt, statue, glowFx }
        this.dash = null;           // { from, to, start, duration, rank, mimic, angle, padPos }
        this.clone = null;          // Mirror Image 3D animated clone
        this.airborne = new Set();
        this.lockUntil = 0;
        this.attackIndex = 0;
        this.lastSpell = null;      // 'Q' | 'W' | 'E' for Mimic

        const { skeleton, rootBones } = SklParser.buildThreeSkeleton(assets.skl, assets.skn.skinIndices);
        this.mesh = new THREE.SkinnedMesh(assets.geometry, assets.materials);
        this.mesh.add(...rootBones);
        this.mesh.bind(skeleton);
        // Buffbone_Cstm_Healthbar is at ground level (0,0,0) in this rig; C_Buffbone_Glb_Overhead_LOC sits cleanly at y=276.7 above Denia's hair (maxY=257.2).
        this.barBone = skeleton.getBoneByName('C_Buffbone_Glb_Overhead_LOC');
        this.barAnchor = new THREE.Vector3();
        this.mesh.boundingSphere = assets.geometry.boundingSphere.clone();
        this.mesh.boundingSphere.radius *= 1.6;
        this.mesh.scale.setScalar(1.0);
        this.group = new THREE.Group();
        this.group.add(this.mesh);
        this.fx.attachAura(this.group, skeleton);
        this.W.engine.groups.gameplay.add(this.group);
        this.mixer = new THREE.AnimationMixer(this.mesh);
        this.actions = Object.fromEntries(Object.entries(assets.clips).map(([name, clip]) => [name, this.mixer.clipAction(clip)]));

        if (actor.isPlayer) {
            for (const child of this.W.playerGroup.children) {
                if (child !== this.W.playerRangeRing && child !== this.W.playerShadow) child.visible = false;
            }
            this.hookGame();
        }
        this.restoreIdle();
        this.syncPosition(0);
    }

    hookGame() {
        if (Game.__leblancHooked) return;
        Game.__leblancHooked = true;
        const hurt = Game.hurt.bind(Game);
        Game.hurt = function (n, src, kind, crit, bonusArmorPen) {
            const res = hurt(n, src, kind, crit, bonusArmorPen);
            if (!Game.result && Game.st?.champ?.id === 'Leblanc' && World.kit?.onHurt) World.kit.onHurt();
            return res;
        };
    }

    yawOf(angle) { return Math.atan2(Math.cos(angle), -Math.sin(angle)); }

    healthBarPosition() {
        const anchor = this.barAnchor;
        if (this.barBone) this.barBone.getWorldPosition(anchor);
        else {
            this.group.getWorldPosition(anchor);
            anchor.y += 277;
        }
        return this.W.engine.projectToScreen(anchor.x, anchor.y, anchor.z);
    }

    busy() { return Game.time < this.lockUntil || Boolean(this.dash); }
    locked() { return this.busy() || Boolean(this.attack); }

    play(name, { once = false, speed = 1, restart = false, blend = once ? .06 : .12 } = {}) {
        const action = this.actions[name];
        if (!action || (this.cur === action && !restart)) return;
        const previous = this.cur;
        action.reset().setEffectiveTimeScale(speed).setEffectiveWeight(1);
        action.setLoop(once ? THREE.LoopOnce : THREE.LoopRepeat, once ? 1 : Infinity);
        action.clampWhenFinished = once;
        action.play();
        if (previous && previous !== action) action.crossFadeFrom(previous, blend, false);
        this.cur = action;
        this.curName = name;
    }

    advancePose(dt, walking = this.moving) {
        this.mixer.update(dt);
        this.fx.updateAura(this.dying || this.st.dead, walking);
    }

    lateUpdate() { Mayhem.animateAirborne(this.airborne); }
    knockUp(unit, duration, peak) {
        Mayhem.knockUp(unit, duration, peak);
        this.airborne.add(unit);
    }
    onFlash() {}
    onCommand() { this.stopEmote(); }

    onHurt() {
        this.stopEmote();
        const { st, s } = this;
        const passive = LeblancRules.P;
        if (st.dead || st.hp <= 0 || Game.time < (st.lbPassiveCdUntil || 0)) return;
        if (st.hp <= s.hp * passive.threshold) this.triggerMirrorImage();
    }

    destroy() {
        this.clearAllState();
        this.fx.clear();
        this.fx.detachAura();
        this.mixer.stopAllAction();
        this.group.removeFromParent();
    }

    clearAllState() {
        for (const m of this.marks.values()) m.fx?.stop();
        this.marks.clear();
        for (const t of this.tethers) t.fx?.stop();
        this.tethers.length = 0;
        this.removePad('W', false);
        this.removePad('R', false);
        this.removeClone(false);
        this.dash = null;
        this.pending.length = 0;
        this.st.lbWPadUntil = 0;
        this.st.lbRWPadUntil = 0;
        this.st.lbCloneUntil = 0;
    }

    restoreIdle() {
        this.dying = false;
        this.lockUntil = 0;
        this.attack = null;
        this.dash = null;
        this.emoting = false;
        this.play('idle1', { restart: true });
    }

    reset() {
        this.clearAllState();
        this.recallEffect = false;
        this.startRespawn();
    }

    startRespawn() {
        this.restoreIdle();
        this.play('respawn', { once: true, restart: true });
        this.sound('Respawn', this.st.pos);
        this.poseUntil = Game.time + Math.min(this.actions.respawn.getClip().duration, .8);
    }

    startDeath() {
        if (this.dying) return;
        this.dying = true;
        this.attack = null;
        this.clearAllState();
        this.play('death', { once: true, restart: true });
        this.sound('Death', this.st.pos);
    }

    emote(index) {
        const list = ['joke', 'taunt', 'dance', 'laugh', 'recall'];
        const snds = ['Joke', 'Taunt', 'Dance', 'Laugh', 'Recall'];
        const name = list[index - 1];
        if (this.st.dead || this.locked() || !name) return;
        this.emoting = true;
        this.st.dest = this.st.target = null;
        this.play(name, { once: name !== 'dance', restart: true });
        this.sound(snds[index - 1], this.st.pos);
        this.emoteUntil = name === 'dance' ? Infinity : Game.time + this.cur.getClip().duration;
    }

    stopEmote() {
        if (!this.emoting) return;
        this.emoting = false;
        this.play('idle1');
    }

    syncPosition(dt, walking = false) {
        const { pos, facing, recall, dead } = this.st;
        const p = this.W.actorPosition(pos.x, pos.y);
        this.group.position.set(p.x, p.y + Mayhem.motionLift(this.st), p.z);
        const yaw = this.yawOf(facing ?? 0);
        this.group.rotation.y += Math.atan2(Math.sin(yaw - this.group.rotation.y), Math.cos(yaw - this.group.rotation.y)) *
            (dt ? 1 - Math.exp(-dt * 24) : 1);
        this.moving = walking;
        if (dead) { this.startDeath(); this.advancePose(dt); return; }
        if (this.dying) this.startRespawn();
        if (Mayhem.isFrozenPose(this.st)) { this.fx.updateAura(false, false); return; }
        if ((this.st.parryUntil || 0) > Game.time) {
            this.play('spell2_recast', { once: true, speed: 0.3 });
            this.advancePose(dt, false);
            return;
        }
        if (walking || Game.time >= this.emoteUntil) this.stopEmote();
        if (recall && !this.recallEffect) {
            const duration = Math.max(.2, recall.end - Game.time);
            this.recallEffect = true;
            this.showFx('recall', pos, 155, duration);
            this.sound('Recall', pos);
            this.play('recall', { once: true, restart: true, speed: this.actions.recall.getClip().duration / duration });
        }
        if (!recall) {
            if (this.recallEffect) this.recallEffect = false;
            if (!this.emoting && !this.locked() && (walking || Game.time >= (this.poseUntil || 0))) {
                const gait = this.s.ms >= 425 ? 'run_homeguard' : 'run1';
                this.play(walking ? gait : 'idle1');
            }
        }
        this.advancePose(dt, walking);
    }

    sound(event, point) {
        window.ChampAudio?.play('leblanc', event, { pos: point && { x: point.x, y: point.y }, owner: this });
        if (Online.hosting && Online.started && point) this.W.onlineAudio(event, point, 1, 'leblanc');
    }

    sampleCue(clip, seconds) {
        if (this.curName !== clip || !this.cur || this.cur.time >= seconds) return;
        this.cur.time = Math.min(seconds, this.cur.getClip().duration);
        this.mixer.update(0);
    }

    bonePoint(name, fallback = this.st.pos) {
        const bone = this.mesh.skeleton.getBoneByName(name) || this.mesh.skeleton.getBoneByName('Weapon1');
        if (!bone) return { ...fallback, h: 105 };
        const p = bone.getWorldPosition(new THREE.Vector3());
        const point = this.W.from3D(p.x, p.z);
        return { ...point, h: p.y - this.W.actorPosition(point.x, point.y).y };
    }

    showFx(phase, point, radius = 0, duration = 0.5, options = {}) {
        const { origin, angle } = options;
        this.fx.show(phase, point, radius, duration, options);
        if (!Online.hosting || !Online.started) return;
        const follow = point?.isPlayer ? 'player' : point?.onlineId;
        Online.simulation?.sendEffect({
            type: 'leblanc', phase, x: point.x, y: point.y, r: radius, dur: duration, follow,
            x2: origin?.x, y2: origin?.y, height: origin?.h ?? point.h, ang: angle,
        });
    }

    cancelBasicAttack(next = null, force = false) {
        if (!this.attack || (!force && this.attack.target === next)) return false;
        this.st.lastAttack = this.attack.previous;
        this.attack = null;
        this.poseUntil = 0;
        return true;
    }

    autoAttack(target) {
        const { st, s } = this;
        if (this.locked() || st.dead || Mayhem.isHardCC(this.a.unit) || Mayhem.isActionLocked(this.a.unit)) return;
        this.stopEmote();
        const previous = st.lastAttack, interval = 1 / s.as;
        st.lastAttack = Game.time;
        st.facing = Math.atan2(target.y - st.pos.y, target.x - st.pos.x);
        const crit = Math.random() * 100 < s.crit;
        const name = ++this.attackIndex % 2 === 0 ? 'attack2' : 'attack1';
        const contact = interval * attackCue.windup;
        const speed = attackCue.frame / attackCue.rate / contact;
        this.play(name, { once: true, restart: true, speed, blend: .045 });
        this.poseUntil = Game.time + Math.min(interval, this.cur.getClip().duration / speed);
        // Pink-lavender geometric triangle flash on AA swing (video 1:04!)
        this.showFx('aaCast', st.pos, 0, .26, { angle: this.yawOf(st.facing) });
        this.attack = {
            target, previous, crit, clip: name, at: Game.time + contact,
            soundAt: Game.time + Math.min(.075, contact * .85), sounded: false,
        };
    }

    launchAttack({ target, crit, clip }) {
        const { st, s } = this;
        if (!target.alive || dist(st.pos, target) > s.range + (target.r || 0) + 120) return;
        const damage = s.ad * (crit ? s.critDamage : 1);
        this.sampleCue(clip, attackCue.frame / attackCue.rate);
        const origin = this.bonePoint('Buffbone_Cstm_WeaponTip');
        const h = this.W.actorPosition(origin.x, origin.y).y - this.W.to3D(origin.x, origin.y).y + origin.h;
        this.sound('attackLaunch', origin);
        this.W.spawnProjectile({
            x: origin.x, y: origin.y, target, team: this.a.team, skin: 'leblanc', h, speed: attackCue.speed,
            color: '#ffe89a', size: 12,
            onHit: () => {
                this.a.damage(target, damage, 'phys', crit, false, { attack: 'basic', onHit: true });
                this.showFx(crit ? 'aaCritHit' : 'aaHit', target, 0, .24, { angle: st.facing });
                this.sound('attackHit', target);
            },
        });
    }

    /* ---------- Targeting & Marks ---------- */
    qTarget(point, range) {
        let bestChamp = null, bestChampD = 185;
        let bestUnit = null, bestUnitD = 165;
        for (const u of this.a.enemies()) {
            if (!u.alive || u.kind || Mayhem.isUntargetable(u) || !Mayhem.sameRealm(this.a.unit, u)) continue;
            if (dist(u, this.st.pos) > range + (u.r || 0) * .6) continue;
            const d = dist(u, point);
            if (u.isChamp && d < bestChampD) { bestChamp = u; bestChampD = d; }
            if (d < bestUnitD) { bestUnit = u; bestUnitD = d; }
        }
        return bestChamp || bestUnit;
    }

    applyMark(target, mimic, rank) {
        const old = this.marks.get(target);
        if (old) old.fx?.stop();
        const dur = mimic ? LeblancRules.R.Q.markDuration : LeblancRules.Q.markDuration;
        const fx = this.fx.spawnMark(target, mimic);
        this.marks.set(target, { mimic, rank, until: Game.time + dur, fx });
    }

    popMark(target, triggerKey) {
        const mark = this.marks.get(target);
        if (!mark || Game.time > mark.until || !target.alive) return false;
        this.marks.delete(target);
        mark.fx?.stop();
        const impact = { onHit: false, spell: mark.mimic ? 'R' : 'Q' };
        const crit = Mayhem.abilityCrit(this.st, this.s, impact);
        const dmg = (mark.mimic
            ? LeblancRules.mimicAmount('Q', 'markDamage', mark.rank, this.s)
            : LeblancRules.spellAmount('Q', 'markDamage', mark.rank, this.s)) * crit;
        const wasAlive = target.alive;
        this.a.damage(target, dmg, 'magic', crit > 1, false, impact);
        this.showFx(mark.mimic ? 'rqDetonate' : 'qDetonate', target, 0, .42, { angle: this.st.facing });
        this.sound(mark.mimic ? 'RQDetonate' : 'QDetonate', target);
        if (!mark.mimic && wasAlive && !target.alive) this.refundQKill(target);
        return true;
    }

    refundQKill(target) {
        const rank = Math.max(1, this.st.ranks.Q);
        const manaBack = LeblancRules.mana('Q', rank);
        this.st.mp = Math.min(this.s.mp, this.st.mp + manaBack * LeblancRules.Q.manaRefund);
        const cd = this.st.cds.Q;
        if (cd && cd.end > Game.time) {
            const rem = cd.end - Game.time;
            cd.end = Game.time + rem * (1 - LeblancRules.Q.cooldownRefund);
        }
        if (this.a.isPlayer) this.W.float(this.st.pos, `+${Math.round(manaBack)} MP`, 'magic');
        this.a.dirty();
    }

    /* ---------- 3D Golden Statue W / R-W Return Pads ---------- */
    spawnStatuePad(slot, pos, facing, mimic) {
        this.removePad(slot, false);
        const { skeleton, rootBones } = SklParser.buildThreeSkeleton(this.assets.skl, this.assets.skn.skinIndices);
        const statueMesh = new THREE.SkinnedMesh(this.assets.geometry, this.assets.goldMaterial);
        statueMesh.add(...rootBones);
        statueMesh.bind(skeleton);
        statueMesh.scale.setScalar(1.0);
        // Pose upright in idle1 holding scythe vertically (exact match to video 1:08 & 2:19!)
        const sm = new THREE.AnimationMixer(statueMesh);
        const act = sm.clipAction(this.assets.clips.idle1);
        act.play();
        sm.update(0.15);

        const group = new THREE.Group();
        group.add(statueMesh);
        const wp = this.W.actorPosition(pos.x, pos.y);
        group.position.copy(wp);
        group.rotation.y = this.yawOf(facing);
        this.W.engine.groups.gameplay.add(group);

        const windowSec = mimic ? LeblancRules.R.W.returnWindow : LeblancRules.W.returnWindow;
        const padFx = this.fx.spawnPadRune(pos, mimic);
        const until = Game.time + windowSec;
        const delay = mimic ? LeblancRules.R.W.returnDelay : LeblancRules.W.returnDelay;
        this.pads[slot] = { pos: { x: pos.x, y: pos.y }, facing, mimic, until, readyAt: Game.time + delay, group, sm, padFx };
        if (slot === 'W') this.st.lbWPadUntil = until;
        else this.st.lbRWPadUntil = until;
    }

    removePad(slot, playExpire = false) {
        const pad = this.pads[slot];
        if (!pad) return;
        this.pads[slot] = null;
        if (slot === 'W') this.st.lbWPadUntil = 0;
        else this.st.lbRWPadUntil = 0;
        pad.sm?.stopAllAction();
        pad.group?.removeFromParent();
        pad.padFx?.stop();
        if (playExpire) this.sound('WPadEnd', pad.pos);
    }

    returnToPad(slot) {
        const pad = this.pads[slot];
        if (!pad || Game.time < pad.readyAt || Game.time >= pad.until) return false;
        if (this.st.dead || this.dash || Mayhem.isHardCC(this.a.unit) || Mayhem.isRooted(this.a.unit) || Mayhem.isActionLocked(this.a.unit)) return false;
        const from = { x: this.st.pos.x, y: this.st.pos.y };
        const to = Nav.fix(pad.pos, 52);
        const mimic = pad.mimic;
        this.removePad(slot, false);
        this.cancelBasicAttack();
        this.stopEmote();
        Mayhem.breakStealth(this.st, 'cast');
        this.showFx(mimic ? 'rwReturn' : 'wReturn', from);
        this.st.pos.x = to.x; this.st.pos.y = to.y;
        this.st.dest = null;
        this.showFx(mimic ? 'rwReturn' : 'wReturn', to);
        this.sound(mimic ? 'RWReturn' : 'WReturn', to);
        this.play('spell2_recast', { once: true, restart: true, blend: .04 });
        this.poseUntil = Game.time + .42;
        this.a.flash(slot);
        this.a.dirty();
        return true;
    }

    /* ---------- Passive: Mirror Image (3D Animated Crimson-Pink Translucent Clone, video 3:50–3:52) ---------- */
    triggerMirrorImage() {
        const { st } = this;
        const passive = LeblancRules.P;
        st.lbPassiveCdUntil = Game.time + passive.cooldown;
        st.stealthUntil = Math.max(st.stealthUntil || 0, Game.time + passive.stealth);
        this.showFx('pTrigger', st.pos);
        this.sound('PTrigger', st.pos);
        if (this.a.isPlayer) this.W.float(st.pos, 'Ảo Ảnh!', 'magic');
        // Break enemy bots' immediate target lock on LeBlanc
        for (const b of Bots.list) {
            if (b.team !== this.a.team && b.target === this.a.unit) b.target = null;
        }
        this.spawnClone();
        this.a.dirty();
    }

    spawnClone() {
        this.removeClone(false);
        const { st } = this;
        const { skeleton, rootBones } = SklParser.buildThreeSkeleton(this.assets.skl, this.assets.skn.skinIndices);
        const cloneMesh = new THREE.SkinnedMesh(this.assets.geometry, this.assets.cloneMaterial);
        cloneMesh.add(...rootBones);
        cloneMesh.bind(skeleton);
        cloneMesh.scale.setScalar(1.0);
        const barBone = skeleton.getBoneByName('C_Buffbone_Glb_Overhead_LOC');
        const group = new THREE.Group();
        group.add(cloneMesh);
        this.W.engine.groups.gameplay.add(group);
        const mixer = new THREE.AnimationMixer(cloneMesh);
        const actions = {
            idle: mixer.clipAction(this.assets.clips.idle1),
            run: mixer.clipAction(this.assets.clips.run1),
            attack1: mixer.clipAction(this.assets.clips.attack1),
            attack2: mixer.clipAction(this.assets.clips.attack2),
        };
        actions.run.play();

        // Pick juke heading opposite to nearest enemy or perpendicular to LeBlanc's heading
        const enemy = this.W.nearestEnemy?.(this.a.unit, 900, this.a.team);
        const away = enemy ? Math.atan2(st.pos.y - enemy.y, st.pos.x - enemy.x) + (Math.random() < .5 ? .55 : -.55) : (st.facing || 0) + Math.PI * .65;
        const pos = Nav.fix({ x: st.pos.x + Math.cos(away) * 55, y: st.pos.y + Math.sin(away) * 55 }, 52);
        const goal = Nav.fix({ x: pos.x + Math.cos(away) * 520, y: pos.y + Math.sin(away) * 520 }, 52);

        // Floating CLONE bar matching video 3:52!
        let bar = null;
        const barsRoot = document.getElementById('world-overlay');
        if (barsRoot) {
            bar = document.createElement('div');
            bar.className = 'floatbar champbar ' + (this.a.team === 'order' ? 'ally' : 'enemy');
            const hpPct = Math.max(5, Math.min(100, (st.hp / Math.max(1, this.s.hp)) * 100));
            const mpPct = Math.max(0, Math.min(100, (st.mp / Math.max(1, this.s.mp)) * 100));
            bar.innerHTML = `<span class="fb-name" style="color:#ff9ad4">CLONE</span><div class="fb-bar"><span class="fb-lvl">${st.level}</span><div class="fb-hp"><i style="width:${hpPct}%"></i><b class="fb-sh"></b><s class="fb-ticks"></s></div><div class="fb-mp"><i style="width:${mpPct}%"></i></div></div>`;
            barsRoot.appendChild(bar);
        }

        const until = Game.time + LeblancRules.P.cloneDuration;
        st.lbCloneUntil = until;
        this.clone = {
            pos, goal, target: null, manual: false, facing: away, until,
            group, mixer, actions, curClip: 'run', curAct: actions.run,
            barBone, anchor: new THREE.Vector3(), bar,
            nextTurn: Game.time + 1.8, lastAttack: -9, attackIdx: 0, poseUntil: 0,
        };
    }

    playCloneClip(c, name, { once = false, restart = false, blend = .10 } = {}) {
        const next = c.actions?.[name];
        if (!next || (c.curClip === name && !restart)) return;
        const prev = c.curAct;
        next.reset().setEffectiveTimeScale(1).setEffectiveWeight(1);
        next.setLoop(once ? THREE.LoopOnce : THREE.LoopRepeat, once ? 1 : Infinity);
        next.clampWhenFinished = once;
        next.play();
        if (prev && prev !== next) next.crossFadeFrom(prev, blend, false);
        c.curAct = next;
        c.curClip = name;
    }

    /** Alt + Chuột phải / trái: điều khiển phân thân Ảo Ảnh di chuyển hoặc đánh giả (vô hại). */
    controlClone(point, target = null) {
        const c = this.clone;
        if (!c || Game.time >= c.until || this.st.dead) return false;
        c.manual = true;
        if (target?.alive && !target.kind && target.team !== this.a.team) {
            c.target = target;
            c.goal = null;
        } else if (Number.isFinite(point?.x) && Number.isFinite(point?.y)) {
            c.target = null;
            c.goal = Mode.clampToLane(Nav.fix({ x: point.x, y: point.y }, 52));
        }
        return true;
    }

    updateClone(dt) {
        const c = this.clone;
        if (!c) return;
        const now = Game.time;
        if (now >= c.until || this.st.dead) { this.removeClone(true); return; }

        let moving = false;
        if (c.target) {
            if (!c.target.alive) {
                c.target = null;
            } else {
                const reach = this.s.range + (c.target.r || 0) + 15;
                const d = dist(c.pos, c.target);
                c.facing = Math.atan2(c.target.y - c.pos.y, c.target.x - c.pos.x);
                if (d > reach) {
                    const step = Math.min(d - reach * .9, this.s.ms * dt);
                    c.pos.x += Math.cos(c.facing) * step;
                    c.pos.y += Math.sin(c.facing) * step;
                    Mode.clampToLane(c.pos);
                    moving = step > .2;
                } else if (now - c.lastAttack >= 1 / Math.max(.4, this.s.as)) {
                    // Đòn đánh giả (vô hại — 0 sát thương, đúng cơ chế Ảo Ảnh LMHT!)
                    c.lastAttack = now;
                    const clip = ++c.attackIdx % 2 === 0 ? 'attack2' : 'attack1';
                    this.playCloneClip(c, clip, { once: true, restart: true, blend: .05 });
                    c.poseUntil = now + .34;
                    const tgt = c.target;
                    this.W.spawnProjectile({
                        x: c.pos.x, y: c.pos.y, target: tgt, team: this.a.team, skin: 'leblanc',
                        h: 100, speed: attackCue.speed, color: '#ffe89a', size: 11,
                        onHit: () => { this.showFx('aaHit', tgt, 0, .20, { angle: c.facing }); },
                    });
                }
            }
        } else {
            if (!c.manual) {
                const d = c.goal ? dist(c.pos, c.goal) : 0;
                if (!c.goal || d < 45 || now >= c.nextTurn) {
                    const ang = c.facing + (Math.random() - .5) * 1.4;
                    c.goal = Nav.fix({ x: c.pos.x + Math.cos(ang) * 420, y: c.pos.y + Math.sin(ang) * 420 }, 52);
                    c.nextTurn = now + 1.8 + Math.random() * 1.2;
                }
            }
            if (c.goal) {
                const dx = c.goal.x - c.pos.x, dy = c.goal.y - c.pos.y, L = Math.hypot(dx, dy);
                if (L > 14) {
                    const step = Math.min(L, this.s.ms * dt);
                    c.pos.x += dx / L * step;
                    c.pos.y += dy / L * step;
                    Mode.clampToLane(c.pos);
                    c.facing = Math.atan2(dy, dx);
                    moving = true;
                } else if (c.manual) {
                    c.goal = null;
                }
            }
        }

        if (now >= c.poseUntil) this.playCloneClip(c, moving ? 'run' : 'idle');
        const wp = this.W.actorPosition(c.pos.x, c.pos.y);
        c.group.position.copy(wp);
        const yaw = this.yawOf(c.facing);
        c.group.rotation.y += Math.atan2(Math.sin(yaw - c.group.rotation.y), Math.cos(yaw - c.group.rotation.y)) *
            (dt ? 1 - Math.exp(-dt * 20) : 1);
        c.mixer.update(dt);
        if (c.bar) {
            const vis = this.a.team === 'order' || this.W.visibleTo(c.pos);
            if (!vis) { c.bar.style.display = 'none'; return; }
            if (c.barBone) c.barBone.getWorldPosition(c.anchor);
            else { c.anchor.copy(wp); c.anchor.y += 277; }
            const p = this.W.engine.projectToScreen(c.anchor.x, c.anchor.y, c.anchor.z);
            c.bar.style.display = p.visible ? '' : 'none';
            if (p.visible) c.bar.style.transform = `translate3d(${p.x}px,${p.y}px,0) translate(-50%,-100%)`;
        }
    }

    removeClone(pop = false) {
        const c = this.clone;
        if (!c) return;
        this.clone = null;
        this.st.lbCloneUntil = 0;
        if (pop) {
            this.showFx('pClonePop', c.pos);
            this.sound('PClonePop', c.pos);
        }
        c.mixer?.stopAllAction();
        c.group?.removeFromParent();
        c.bar?.remove();
    }

    /* ---------- Ability Casting (Q / W / W2 / E / R-Q / R-W / R-W2 / R-E) ---------- */
    cast(key) {
        const { st, s, a } = this, rules = LeblancRules;
        if (!rules[key] || st.dead || Mayhem.isHardCC(a.unit) || Mayhem.isActionLocked(a.unit) || st.silencedUntil > Game.time) return true;

        // Instant recast return to W or R-W golden statue pad (works while on cooldown, costs 0 mana!)
        if ((key === 'W' && this.pads.W) || (key === 'R' && this.pads.R)) {
            if (this.returnToPad(key)) return true;
            return true;
        }
        if (this.busy()) return true;

        const rank = st.ranks[key];
        const mana = rules.mana(key, rank, st);
        if (!rank || a.cdLeft(key) > 0 || st.mp + .01 < mana) return true;

        const isMimic = key === 'R';
        const effective = isMimic ? this.lastSpell : key;
        if (isMimic && !effective) {
            if (a.isPlayer) a.say('LeBlanc: Dùng Q, W hoặc E trước để nạp Mô Phỏng.');
            return true;
        }

        const origin = { ...st.pos };
        const requested = a.aim();
        const aim = Number.isFinite(requested?.x) && Number.isFinite(requested?.y) ? requested : origin;

        if (effective === 'Q') {
            const spec = isMimic ? rules.R.Q : rules.Q;
            const target = this.qTarget(aim, spec.range);
            if (!target) {
                if (a.isPlayer) a.say('LeBlanc: Chọn một kẻ địch trong tầm ' + spec.range + '.');
                return true;
            }
            this.commitCast(key, mana, rank, effective, Math.atan2(target.y - origin.y, target.x - origin.x));
            this.castSigil(target, rank, isMimic);
            return true;
        }

        if (effective === 'W') {
            if (Mayhem.isRooted(a.unit)) {
                if (a.isPlayer) a.say('LeBlanc: Đang bị Trói Chân, không thể dùng Biến Ảnh.');
                return true;
            }
            const angle = Math.atan2(aim.y - origin.y, aim.x - origin.x);
            this.commitCast(key, mana, rank, effective, angle);
            this.castDistortion(origin, aim, rank, isMimic, key);
            return true;
        }

        if (effective === 'E') {
            const angle = Math.atan2(aim.y - origin.y, aim.x - origin.x);
            this.commitCast(key, mana, rank, effective, angle);
            this.castChain(origin, angle, rank, isMimic);
            return true;
        }
        return true;
    }

    commitCast(key, mana, rank, effective, angle) {
        const { st, s, a } = this;
        this.stopEmote();
        this.cancelBasicAttack();
        a.cancelRecall?.();
        Mayhem.breakStealth(st, 'cast');
        st.mp -= mana;
        if (Number.isFinite(angle)) st.facing = angle;
        if (key !== 'R') {
            this.lastSpell = key;
            st.lbLastSpell = key;
        }
        a.startCd(key, LeblancRules.cooldown(key, rank, s));
        a.flash(key);
        a.dirty();
    }

    castSigil(target, rank, mimic) {
        const spec = mimic ? LeblancRules.R.Q : LeblancRules.Q;
        const clip = this.moving ? 'spell1_run' : 'spell1';
        this.lockUntil = Game.time + spec.cast * .75;
        this.play(clip, { once: true, restart: true, blend: .045 });
        this.poseUntil = Game.time + .52;
        this.sound(mimic ? 'RQCast' : 'QCast', this.st.pos);
        this.showFx(mimic ? 'rqCast' : 'qCast', this.st.pos, 0, .28, { angle: this.st.facing });

        this.schedule(spec.cast * .65, () => {
            if (this.st.dead || !target.alive) return;
            this.sampleCue(clip, .18);
            const ang = Math.atan2(target.y - this.st.pos.y, target.x - this.st.pos.x);
            const origin = { x: this.st.pos.x + Math.cos(ang) * 32, y: this.st.pos.y + Math.sin(ang) * 32, h: 108 };
            const flight = Math.max(.08, dist(origin, target) / spec.missileSpeed);
            this.sound(mimic ? 'RQLaunch' : 'QLaunch', origin);
            this.showFx(mimic ? 'rqFlight' : 'qFlight', target, 0, flight, { origin, angle: ang });
            this.schedule(flight, () => {
                if (!target.alive) return;
                // Pop any previous Q/RQ mark before applying the new mark!
                this.popMark(target, mimic ? 'R' : 'Q');
                if (!target.alive) return;
                const impact = { onHit: false, spell: mimic ? 'R' : 'Q' };
                const crit = Mayhem.abilityCrit(this.st, this.s, impact);
                let dmg = (mimic
                    ? LeblancRules.mimicAmount('Q', 'damage', rank, this.s)
                    : LeblancRules.spellAmount('Q', 'damage', rank, this.s)) * crit;
                if (!mimic && target.isMinion) dmg += LeblancRules.qMinionBonus(this.st.level);
                const wasAlive = target.alive;
                this.a.damage(target, dmg, 'magic', crit > 1, false, impact);
                this.showFx(mimic ? 'rqHit' : 'qHit', target);
                this.sound(mimic ? 'RQHit' : 'QHit', target);
                if (target.alive) {
                    this.applyMark(target, mimic, rank);
                    this.sound(mimic ? 'RQMark' : 'QMark', target);
                } else if (!mimic && wasAlive) {
                    this.refundQKill(target);
                }
            });
        });
    }

    castDistortion(origin, aim, rank, mimic, slot) {
        const spec = mimic ? LeblancRules.R.W : LeblancRules.W;
        const d = dist(origin, aim);
        const reach = Math.min(d, spec.range);
        const angle = d > 1 ? Math.atan2(aim.y - origin.y, aim.x - origin.x) : (this.st.facing || 0);
        const rawEnd = { x: origin.x + Math.cos(angle) * reach, y: origin.y + Math.sin(angle) * reach };
        const end = Nav.fix(rawEnd, 52);
        const travel = Math.max(.14, dist(origin, end) / spec.dashSpeed);

        this.spawnStatuePad(slot, origin, angle, mimic);
        this.sound(mimic ? 'RWCast' : 'WCast', origin);
        this.showFx(mimic ? 'rwTrail' : 'wTrail', end, 0, travel + .2, { origin, angle });
        this.play('spell2', { once: true, restart: true, speed: Math.max(1, .63 / travel), blend: .04 });
        this.st.dest = null;
        this.dash = { from: origin, to: end, start: Game.time, duration: travel, rank, mimic, angle, impactRadius: spec.radius };
    }

    finishDistortion(dash) {
        const { rank, mimic, to } = dash;
        const spec = mimic ? LeblancRules.R.W : LeblancRules.W;
        this.st.pos.x = to.x; this.st.pos.y = to.y;
        Mode.clampToLane(this.st.pos);
        Mayhem.clampToRealm(this.a.unit, this.st.pos);
        this.play(this.moving ? 'spell2_torun' : 'spell2_toidle', { once: true, restart: true, blend: .05 });
        this.poseUntil = Game.time + .32;
        this.showFx(mimic ? 'rwImpact' : 'wImpact', to, spec.radius, .55, { angle: dash.angle });
        this.sound(mimic ? 'RWLand' : 'WLand', to);

        const impact = { onHit: false, spell: mimic ? 'R' : 'W' };
        const crit = Mayhem.abilityCrit(this.st, this.s, impact);
        const dmg = (mimic
            ? LeblancRules.mimicAmount('W', 'damage', rank, this.s)
            : LeblancRules.spellAmount('W', 'damage', rank, this.s)) * crit;
        let hitCount = 0;
        for (const u of this.a.enemies()) {
            if (!u.alive || u.kind || Mayhem.isUntargetable(u) || !Mayhem.sameRealm(this.a.unit, u)) continue;
            if (dist(u, to) > spec.radius + (u.r || 0) * .5) continue;
            hitCount++;
            this.a.damage(u, dmg, 'magic', crit > 1, true, impact);
            this.popMark(u, mimic ? 'R' : 'W');
        }
        if (hitCount > 0) this.sound(mimic ? 'RWHit' : 'WHit', to);
    }

    castChain(origin, angle, rank, mimic) {
        const spec = mimic ? LeblancRules.R.E : LeblancRules.E;
        const clip = this.moving ? 'spell3_run' : 'spell3';
        this.lockUntil = Game.time + spec.cast * .85;
        this.play(clip, { once: true, restart: true, blend: .045 });
        this.poseUntil = Game.time + .65;
        this.sound(mimic ? 'RECast' : 'ECast', origin);
        this.showFx(mimic ? 'reCast' : 'eCast', origin, 0, .34, { angle });

        this.schedule(spec.cast * .62, () => {
            if (this.st.dead) return;
            const vx = Math.cos(angle), vy = Math.sin(angle);
            // Launch directly along the exact cast ray from LeBlanc toward the mouse cursor (zero sideways scythe offset!)
            const start = { x: origin.x + vx * 26, y: origin.y + vy * 26 };
            const h = this.W.actorPosition(start.x, start.y).y - this.W.to3D(start.x, start.y).y + 76;
            this.sound(mimic ? 'RELaunch' : 'ELaunch', start);
            let missileFx = null;
            const proj = this.W.spawnProjectile({
                x: start.x, y: start.y, vx, vy, range: spec.range - 26, speed: spec.missileSpeed,
                team: this.a.team, size: 32, color: mimic ? '#e868ff' : '#8ef6ff', h, blockable: true, noMesh: true,
                source: this.a.unit, spell: mimic ? 'R' : 'E', control: true, stopsOnMinion: true,
                onEnd: () => missileFx?.stop(),
                onHit: target => {
                    if (!target?.alive || target.kind || !Mayhem.sameRealm(this.a.unit, target)) return;
                    const impact = { onHit: false, spell: mimic ? 'R' : 'E' };
                    const crit = Mayhem.abilityCrit(this.st, this.s, impact);
                    const dmg = (mimic
                        ? LeblancRules.mimicAmount('E', 'damage', rank, this.s)
                        : LeblancRules.spellAmount('E', 'damage', rank, this.s)) * crit;
                    this.a.damage(target, dmg, 'magic', crit > 1, false, impact);
                    this.popMark(target, mimic ? 'R' : 'E');
                    this.showFx(mimic ? 'reHit' : 'eHit', target);
                    if (!target.alive) return;
                    this.sound(mimic ? 'RETether' : 'ETether', target);
                    const fx = this.fx.spawnTether(this.a.unit, target, spec.tetherRange, mimic);
                    this.tethers.push({ target, mimic, rank, until: Game.time + spec.tetherDuration, fx });
                },
            });
            if (proj) missileFx = this.fx.spawnChainMissile(proj, mimic);
        });
    }

    schedule(delay, execute) { this.pending.push({ at: Game.time + delay, execute }); }

    update(dt = 1 / 60) {
        const time = Game.time;
        // Auto-attack sound & launch
        if (this.attack && !this.attack.sounded && time >= this.attack.soundAt) {
            this.attack.sounded = true;
            this.sound('attackCast', this.st.pos);
        }
        if (this.attack && time >= this.attack.at) {
            const attack = this.attack;
            this.attack = null;
            if (!this.st.dead && !Mayhem.isHardCC(this.a.unit)) this.launchAttack(attack);
        }

        // Smooth W / R-W Dash motion
        if (this.dash) {
            if (this.st.dead) {
                this.dash = null;
            } else {
                const t = Math.min(1, (time - this.dash.start) / this.dash.duration);
                this.st.pos.x = this.dash.from.x + (this.dash.to.x - this.dash.from.x) * t;
                this.st.pos.y = this.dash.from.y + (this.dash.to.y - this.dash.from.y) * t;
                this.st.facing = this.dash.angle;
                if (t >= 1) {
                    const done = this.dash;
                    this.dash = null;
                    this.finishDistortion(done);
                }
            }
        }

        // Pending cast tasks
        for (const task of [...this.pending]) {
            if (time < task.at) continue;
            this.pending.splice(this.pending.indexOf(task), 1);
            task.execute();
        }

        // Expire Q / R-Q marks
        for (const [unit, mark] of this.marks) {
            if (!unit.alive || time >= mark.until) {
                mark.fx?.stop();
                this.marks.delete(unit);
            }
        }

        // Expire W / R-W return pads
        for (const slot of ['W', 'R']) {
            const pad = this.pads[slot];
            if (pad && time >= pad.until) this.removePad(slot, true);
        }

        // Update Ethereal Chains tethers (1.5s -> Root + secondary damage, grants True Sight, or snap if > 865 range)
        this.tethers = this.tethers.filter(t => {
            const spec = t.mimic ? LeblancRules.R.E : LeblancRules.E;
            if (this.st.dead || !t.target?.alive || !Mayhem.sameRealm(this.a.unit, t.target) ||
                dist(this.a.unit, t.target) > spec.tetherRange + (t.target.r || 0) * .5) {
                t.fx?.stop();
                if (t.target?.alive) this.sound(t.mimic ? 'REBreak' : 'EBreak', t.target);
                return false;
            }
            t.target.lbTrueSightUntil = Math.max(t.target.lbTrueSightUntil || 0, time + .25);
            t.target.lbTrueSightTeam = this.a.team;
            if (time >= t.until) {
                t.fx?.stop();
                const impact = { onHit: false, spell: t.mimic ? 'R' : 'E' };
                const crit = Mayhem.abilityCrit(this.st, this.s, impact);
                const dmg = (t.mimic
                    ? LeblancRules.mimicAmount('E', 'rootDamage', t.rank, this.s)
                    : LeblancRules.spellAmount('E', 'rootDamage', t.rank, this.s)) * crit;
                this.a.damage(t.target, dmg, 'magic', crit > 1, false, impact);
                this.popMark(t.target, t.mimic ? 'R' : 'E');
                const rooted = Mayhem.applyCC(this.a.unit, t.target, 'root', spec.rootDuration, this.st.pos);
                if (rooted) {
                    this.showFx(t.mimic ? 'reRoot' : 'eRoot', t.target, 0, rooted);
                    this.sound(t.mimic ? 'RERoot' : 'ERoot', t.target);
                }
                return false;
            }
            return true;
        });

        // Update Mirror Image Clone
        this.updateClone(dt);
        this.fx.update();
    }
}
