import * as THREE from '../engine/three.js';
import { SknParser } from '../engine/parsers/SknParser.js';
import { SklParser } from '../engine/parsers/SklParser.js';
import { AnmParser } from '../engine/parsers/AnmParser.js';
import { SorakaFx, loadSorakaFx } from './SorakaFx.js?v=20261203-soraka-presentation';

const BASE = 'assets/champions/soraka/';
const clipNames = ['idle1', 'walk', 'run', 'runFast', 'runSlow', 'attack1', 'attack2',
    'spell1', 'spell2', 'spell3', 'spell4', 'death', 'respawn', 'recall', 'joke', 'taunt', 'dance', 'laugh'];
const materialNames = { lambert10: 'staff', lambert9: 'face', lambert8: 'dress',
    lambert6: 'sleeves', lambert4: 'hair', lambert3: 'back-sleeves' };
const castClips = { Q: 'spell1', W: 'spell2', E: 'spell3', R: 'spell4' };
const attackCue = { windup: .187, frame: 8, rate: 30, speed: 1000 };
let shared;

async function bytes(relative) {
    const response = await fetch(BASE + relative);
    if (!response.ok) throw new Error('Soraka · ' + relative);
    return response.arrayBuffer();
}

function load(engine, progress) {
    return shared ||= (async () => {
        const [skin, rig] = await Promise.all([bytes('model/soraka.skn'), bytes('model/soraka.skl'), loadSorakaFx()]);
        const skn = SknParser.parse(skin), skl = SklParser.parse(rig);
        const { remappedIndices } = SklParser.buildThreeSkeleton(skl, skn.skinIndices);
        const geometry = engine.createBufferGeometryFromSkn(skn, [], remappedIndices);
        let offset = 0;
        geometry.clearGroups();
        const materials = await Promise.all(skn.submeshes.map(async (part, index) => {
            geometry.addGroup(offset, part.indexCount, index);
            offset += part.indexCount;
            const map = await new THREE.TextureLoader().loadAsync(BASE + 'model/' + materialNames[part.name] + '.png');
            map.flipY = false;
            map.colorSpace = THREE.SRGBColorSpace;
            // The face atlas repeats horizontally. The opposite cheek uses U values beyond 1.
            if (part.name === 'lambert9') map.wrapS = THREE.RepeatWrapping;
            const material = new THREE.MeshStandardMaterial({ map, roughness: .82, side: THREE.DoubleSide, alphaTest: .2 });
            // Preserve the painted colors on the dark bridge using the skin's self-illumination setting.
            material.onBeforeCompile = shader => {
                shader.fragmentShader = shader.fragmentShader.replace('#include <opaque_fragment>',
                    'outgoingLight = mix(outgoingLight, diffuseColor.rgb, 0.70);\n#include <opaque_fragment>');
            };
            return material;
        }));
        let loaded = 0;
        const clips = Object.fromEntries(await Promise.all(clipNames.map(async name => {
            const clip = AnmParser.parseToThreeClip(await bytes('anim/' + name + '.anm'), skl, 'Soraka_' + name);
            if (!clip) throw new Error('Hoạt ảnh Soraka: ' + name);
            progress?.(++loaded / clipNames.length);
            return [name, clip];
        })));
        return { skn, skl, geometry, materials, clips };
    })();
}

export async function createSoraka(world, actor, progress) {
    const assets = await load(world.engine, progress);
    await window.ChampAudio?.preload('soraka', { awaitFirst: true });
    return new SorakaKit(world, actor, assets);
}

class SorakaKit {
    id = 'Soraka';
    get st() { return this.a.st; }
    get s() { return this.a.s; }

    constructor(world, actor, assets) {
        this.W = world;
        this.a = actor;
        this.fx = new SorakaFx(world, actor.team);
        this.pending = [];
        this.renewals = new Map();
        this.zones = [];
        this.airborne = new Set();
        this.lockUntil = 0;
        this.attackIndex = 0;
        const { skeleton, rootBones } = SklParser.buildThreeSkeleton(assets.skl, assets.skn.skinIndices);
        this.mesh = new THREE.SkinnedMesh(assets.geometry, assets.materials);
        this.mesh.add(...rootBones);
        this.mesh.bind(skeleton);
        // The custom health-bar bone is at ground level in this rig. The overhead bone has the authored height.
        this.barBone = skeleton.getBoneByName('C_Buffbone_Glb_Overhead_Loc');
        this.barAnchor = new THREE.Vector3();
        this.mesh.boundingSphere = assets.geometry.boundingSphere.clone();
        this.mesh.boundingSphere.radius *= 1.6;
        this.mesh.scale.setScalar(1.22);
        this.group = new THREE.Group();
        this.group.add(this.mesh);
        this.fx.attachPrestige(this.group, skeleton);
        this.W.engine.groups.gameplay.add(this.group);
        this.mixer = new THREE.AnimationMixer(this.mesh);
        this.actions = Object.fromEntries(Object.entries(assets.clips).map(([name, clip]) => [name, this.mixer.clipAction(clip)]));
        if (actor.isPlayer) {
            for (const child of this.W.playerGroup.children) {
                if (child !== this.W.playerRangeRing && child !== this.W.playerShadow) child.visible = false;
            }
        }
        this.restoreIdle();
        this.syncPosition(0);
    }

    yawOf(angle) { return Math.atan2(Math.cos(angle), -Math.sin(angle)); }
    healthBarPosition() {
        const anchor = this.barAnchor;
        if (this.barBone) this.barBone.getWorldPosition(anchor);
        else {
            this.group.getWorldPosition(anchor);
            anchor.y += 297;
        }
        return this.W.engine.projectToScreen(anchor.x, anchor.y, anchor.z);
    }
    busy() { return Game.time < this.lockUntil; }
    locked() { return this.busy() || Boolean(this.attack); }

    play(name, { once = false, speed = 1, restart = false, blend = once ? .065 : .13 } = {}) {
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
        this.fx.updatePrestige(this.dying, walking);
    }
    lateUpdate() { Mayhem.animateAirborne(this.airborne); }
    knockUp(unit, duration, peak) {
        Mayhem.knockUp(unit, duration, peak);
        this.airborne.add(unit);
    }
    onHurt() { this.stopEmote(); }
    onFlash() {}
    onCommand() { this.stopEmote(); }
    destroy() { this.fx.clear(); this.fx.detachPrestige(); this.mixer.stopAllAction(); this.group.removeFromParent(); }

    restoreIdle() {
        this.dying = false;
        this.lockUntil = 0;
        this.attack = null;
        this.emoting = false;
        this.play('idle1', { restart: true });
    }

    reset() {
        this.st.sorakaRenewal = null;
        this.st.sorakaSlowUntil = this.st.silencedUntil = 0;
        this.recallEffect = false;
        this.startRespawn();
    }

    startRespawn() {
        this.restoreIdle();
        this.play('respawn', { once: true, restart: true });
        this.poseUntil = Game.time + Math.min(this.actions.respawn.getClip().duration, .65);
    }

    startDeath() {
        if (this.dying) return;
        this.dying = true;
        this.attack = null;
        this.play('death', { once: true, restart: true });
    }

    emote(index) {
        const name = ['joke', 'taunt', 'dance', 'laugh', 'recall'][index - 1];
        if (this.st.dead || this.locked() || !name) return;
        this.emoting = true;
        this.st.dest = this.st.target = null;
        this.play(name, { once: name !== 'dance', restart: true });
        this.emoteUntil = name === 'dance' ? Infinity : Game.time + this.cur.getClip().duration;
    }

    stopEmote() {
        if (!this.emoting) return;
        this.emoting = false;
        this.play('idle1');
    }

    syncPosition(dt, walking = false) {
        const { pos, facing, recall, dead } = this.st;
        this.group.position.copy(this.W.actorPosition(pos.x, pos.y));
        this.group.position.y += Mayhem.motionLift(this.st);
        const yaw = this.yawOf(facing ?? 0);
        this.group.rotation.y += Math.atan2(Math.sin(yaw - this.group.rotation.y), Math.cos(yaw - this.group.rotation.y)) *
            (dt ? 1 - Math.exp(-dt * 22) : 1);
        this.moving = walking;
        if (dead) { this.startDeath(); this.advancePose(dt); return; }
        if (this.dying) this.startRespawn();
        if (walking || Game.time >= this.emoteUntil) this.stopEmote();
        if (recall && !this.recallEffect) {
            const duration = Math.max(.2, recall.end - Game.time);
            this.recallEffect = true;
            this.showFx('recall', pos, 170, duration);
            this.play('recall', { once: true, restart: true, speed: this.actions.recall.getClip().duration / duration });
        }
        if (!recall) {
            if (this.recallEffect) this.recallEffect = false;
            if (!this.emoting && !this.locked() && (walking || Game.time >= (this.poseUntil || 0))) {
                const speed = this.s.ms * (1 + this.speedBonus(this.st.dest || this.st.target) + SorakaRules.renewalSpeed(this.st));
                const gait = speed >= 385 ? 'runFast' : speed >= 345 ? 'run' : speed >= 315 ? 'walk' : 'runSlow';
                this.play(walking ? gait : 'idle1');
            }
        }
        this.advancePose(dt);
    }

    allies() {
        const own = this.a.unit;
        const list = [this.W.playerUnit, ...Bots.list];
        return list.filter(unit => unit && unit !== own && unit.team === this.a.team && unit.alive &&
            Mayhem.sameRealm(own, unit) && !Mayhem.isUntargetable(unit));
    }

    wTarget(point) {
        let choice = null;
        let distance = SorakaRules.W.forgiveness;
        for (const ally of this.allies()) {
            if (dist(ally, this.st.pos) > SorakaRules.W.range + (ally.r || 0)) continue;
            const next = dist(ally, point);
            if (next <= distance) { distance = next; choice = ally; }
        }
        return choice;
    }

    smartAlly(direction) {
        const position = this.st.pos;
        let best = null, score = Infinity;
        for (const ally of this.allies()) {
            const d = dist(position, ally);
            if (d > SorakaRules.W.range + (ally.r || 0)) continue;
            const dot = direction ? ((ally.x - position.x) * direction.x + (ally.y - position.y) * direction.y) / Math.max(1, d) : 1;
            if (dot < .7) continue;
            const priority = (ally.hp / ally.maxHp) * 650 + d * .25 + (1 - dot) * 820;
            if (priority < score) { best = ally; score = priority; }
        }
        return best;
    }

    speedBonus(goal) {
        if (!goal) return 0;
        const p = this.st.pos, range = dist(goal, p), passive = SorakaRules.P;
        if (range < 1) return 0;
        return this.allies().some(ally => {
            const d = dist(ally, p);
            return ally.hp < ally.maxHp * passive.threshold && d > SorakaRules.W.range && d <= passive.range &&
                ((goal.x - p.x) * (ally.x - p.x) + (goal.y - p.y) * (ally.y - p.y)) > d * range * .7;
        }) ? passive.haste : 0;
    }

    markWounded() {
        if (Game.time < (this.nextSalvationMark || 0) || this.st.dead) return;
        this.nextSalvationMark = Game.time + .60;
        const p = this.st.pos, passive = SorakaRules.P;
        const ally = this.allies().filter(unit => unit.hp < unit.maxHp * passive.threshold &&
            dist(unit, p) <= passive.range && dist(unit, p) > SorakaRules.W.range).sort((a, b) => dist(a, p) - dist(b, p))[0];
        if (!ally) return;
        const angle = Math.atan2(ally.y - p.y, ally.x - p.x);
        this.showFx('passive', { x: p.x + Math.cos(angle) * 123, y: p.y + Math.sin(angle) * 123 }, this.yawOf(angle));
    }

    heal(target, amount) {
        const before = target.hp;
        Mayhem.healUnit(target, amount, this.st);
        if (target !== Game.st && this.a.team === 'order' && target.hp > before)
            this.W.float(target.pos, target.hp - before, 'heal');
    }

    sound(event, point) {
        window.ChampAudio?.play('soraka', event, { pos: point && { x: point.x, y: point.y }, owner: this });
        if (Online.hosting && Online.started && point) this.W.onlineAudio(event, point, 1, 'soraka');
    }

    sampleCue(clip, seconds) {
        if (this.curName !== clip || this.cur.time >= seconds) return;
        this.cur.time = Math.min(seconds, this.cur.getClip().duration);
        this.mixer.update(0);
    }

    bonePoint(name, fallback = this.st.pos) {
        const bone = this.mesh.skeleton.getBoneByName(name);
        if (!bone) return { ...fallback, h: 100 };
        const p = bone.getWorldPosition(new THREE.Vector3());
        const point = this.W.from3D(p.x, p.z);
        return { ...point, h: p.y - this.W.actorPosition(point.x, point.y).y };
    }

    showFx(phase, point, radius, duration, options = {}) {
        const { origin, angle } = options;
        this.fx.show(phase, point, radius, duration, options);
        if (!Online.hosting || !Online.started) return;
        const follow = point.isPlayer ? 'player' : point.onlineId;
        Online.simulation?.sendEffect({ type: 'soraka', phase, x: point.x, y: point.y, r: radius, dur: duration, follow,
            x2: origin?.x, y2: origin?.y, height: origin?.h ?? point.h, ang: angle });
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
        if (this.locked() || st.dead || Mayhem.isHardCC(this.a.unit)) return;
        this.stopEmote();
        const previous = st.lastAttack, interval = 1 / s.as;
        st.lastAttack = Game.time;
        st.facing = Math.atan2(target.y - st.pos.y, target.x - st.pos.x);
        const crit = Math.random() * 100 < s.crit;
        const name = crit || ++this.attackIndex % 2 === 0 ? 'attack2' : 'attack1';
        const contact = interval * attackCue.windup;
        const speed = attackCue.frame / attackCue.rate / contact;
        this.play(name, { once: true, restart: true, speed, blend: .045 });
        this.poseUntil = Game.time + Math.min(interval, this.cur.getClip().duration / speed);
        // Wwise OnCast delays are 96 ms for a normal attack and 143 ms for a critical attack.
        this.attack = { target, previous, crit, clip: name, at: Game.time + contact,
            soundAt: Game.time + Math.min(crit ? .143 : .096, contact * .94), sounded: false };
    }

    launchAttack({ target, crit, clip }) {
        const { st, s } = this;
        if (!target.alive || dist(st.pos, target) > s.range + (target.r || 0) + 100) return;
        const damage = s.ad * (crit ? s.critDamage : 1);
        this.sampleCue(clip, attackCue.frame / attackCue.rate);
        const origin = this.bonePoint('Buffbone_Cstm_Weapon');
        const h = this.W.actorPosition(origin.x, origin.y).y - this.W.to3D(origin.x, origin.y).y + origin.h;
        this.sound('attackLaunch', origin);
        this.showFx('attackRelease', origin, 0, .24, { angle: st.facing });
        this.W.spawnProjectile({ x: origin.x, y: origin.y, target, team: this.a.team, skin: 'soraka', h, speed: attackCue.speed,
            color: '#ffc274', size: 13,
            onHit: () => {
                this.a.damage(target, damage, 'phys', crit, false, { attack: 'basic', onHit: true });
                this.showFx(crit ? 'critHit' : 'hit', target, 0, 0, { angle: st.facing });
                this.sound('attackHit', target);
            } });
    }

    cast(key) {
        const { st, s, a } = this, rules = SorakaRules, spell = rules[key], rank = st.ranks[key];
        if (!spell || st.dead || this.busy() || Mayhem.isHardCC(a.unit) || Mayhem.isActionLocked(a.unit) || st.silencedUntil > Game.time) return true;
        const mana = rules.mana(key, rank);
        if (!rank || a.cdLeft(key) > 0 || st.mp + .01 < mana) return true;
        const origin = { ...st.pos }, requested = a.aim();
        const aim = Number.isFinite(requested?.x) && Number.isFinite(requested?.y) ? requested : origin;
        const renewal = st.sorakaRenewal?.until > Game.time ? st.sorakaRenewal : null;
        const ally = key === 'W' ? this.wTarget(aim) : null;
        const pay = key === 'W' ? rules.healthCost(rank, s, Boolean(renewal)) : 0;
        if (key === 'W' && (!ally || st.hp <= Math.max(s.hp * spell.minimumHealth, pay))) {
            if (a.isPlayer) a.say(!ally ? 'Soraka: Chọn một tướng đồng minh trong tầm.' : 'Soraka: Không đủ máu để dùng Tinh Tú Hộ Mệnh.');
            return true;
        }
        if (key === 'E' && dist(origin, aim) > spell.range + 10) return true;
        const facing = ally || aim;
        const angle = Math.atan2(facing.y - origin.y, facing.x - origin.x);
        const reach = Math.min(dist(origin, aim), spell.range ?? 0);
        const target = { x: origin.x + Math.cos(angle) * reach, y: origin.y + Math.sin(angle) * reach };
        this.stopEmote();
        this.cancelBasicAttack();
        a.cancelRecall?.();
        Mayhem.breakStealth(st, 'cast');
        st.mp -= mana;
        st.hp -= pay;
        if (pay > 0) Mayhem.onHealthChanged(st, s, a.recalc);
        if (key !== 'R' && dist(origin, facing) > 1) st.facing = angle;
        a.startCd(key, rules.cooldown(key, rank, s));
        a.flash(key);
        a.dirty();
        this.lockUntil = Game.time + spell.cast;
        const clip = castClips[key];
        this.play(clip, { once: true, restart: true, blend: .05 });
        this.poseUntil = Game.time + Math.min(this.cur.getClip().duration, key === 'R' ? .95 : .72);
        this.sound(key + 'Cast', origin);
        if (key === 'Q') this.castStar(target, rank, reach);
        else if (key === 'E') this.schedule(spell.cast, () => this.castZone(target, rank, angle),
            { point: target, radius: spell.radius, control: true, edge: .5 });
        else if (key === 'W') this.schedule(spell.cast, () => {
            if (!ally.alive) return;
            this.sampleCue(castClips.W, spell.cast);
            const from = this.bonePoint('Buffbone_Cstm_Weapon');
            const flight = Math.max(.07, dist(from, ally) / spell.missileSpeed);
            this.showFx('wFlight', ally, 0, flight, { origin: from, angle });
            this.sound('WLaunch', from);
            const receiver = Mayhem.stateOf(ally);
            this.heal(receiver, rules.spellAmount('W', 'heal', rank, s));
            if (renewal) this.renew(receiver, renewal.rank);
            this.schedule(flight, () => { if (ally.alive) this.showFx('w', ally); });
        });
        else if (key === 'R') this.schedule(spell.cast, () => {
            const base = rules.spellAmount('R', 'heal', rank, s);
            for (const unit of [a.unit, ...this.allies()]) {
                if (!unit?.alive) continue;
                const receiver = Mayhem.stateOf(unit), stats = Mayhem.statsOf(receiver);
                this.heal(receiver, base * (receiver.hp < stats.hp * spell.threshold ? 1 + spell.bonus : 1));
                this.showFx('r', unit);
                this.sound('RHit', unit);
            }
        });
        return true;
    }

    schedule(delay, execute, impact) {
        const at = Game.time + delay;
        this.pending.push({ at, execute, impact: impact ? { ...impact, at } : null });
    }

    spellDamage(key, rank, targets) {
        const impact = { onHit: false, spell: key };
        const crit = Mayhem.abilityCrit(this.st, this.s, impact);
        const damage = SorakaRules.spellAmount(key, 'damage', rank, this.s) * crit;
        for (const unit of targets) this.a.damage(unit, damage, 'magic', crit > 1, true, impact);
    }

    targetsAt(point, radius, onlyChampions = false) {
        return this.a.enemies().filter(unit => unit.alive && !unit.kind &&
            (!onlyChampions || unit.isChamp) && !Mayhem.isUntargetable(unit) && Mayhem.sameRealm(this.a.unit, unit) &&
            dist(unit, point) <= radius + (unit.r || 0) * .5);
    }

    castStar(point, rank, reach) {
        const spell = SorakaRules.Q;
        const flight = Math.max(.075, reach / spell.missileSpeed);
        const travel = spell.cast + flight;
        this.showFx('qCast', point, spell.radius, travel, { angle: this.st.facing });
        this.schedule(spell.cast, () => {
            this.sampleCue(castClips.Q, 8 / 30);
            const origin = this.bonePoint('C_Buffbone_Glb_Chest_Loc');
            this.showFx('qFlight', point, spell.radius, flight, { origin, angle: this.st.facing });
            this.sound('QLaunch', origin);
        });
        this.schedule(travel, () => {
            this.showFx('qHit', point, spell.radius);
            this.sound('QHit', point);
            const targets = this.targetsAt(point, spell.radius);
            this.spellDamage('Q', rank, targets);
            for (const unit of targets) {
                if (!unit.alive || Mayhem.isImmuneCC(unit)) continue;
                const state = Mayhem.stateOf(unit);
                const tenacity = clamp(Mayhem.statsOf(state)?.tenacity || 0, 0, 75);
                state.sorakaSlowUntil = Math.max(state.sorakaSlowUntil || 0, Game.time + spell.slowDuration * (1 - tenacity / 100));
            }
            if (targets.some(unit => unit.isChamp) && !this.st.dead) {
                const origin = { ...point, h: 65 };
                const duration = Math.max(.07, dist(point, this.st.pos) / spell.returnSpeed);
                this.sound('QChampionHit', point);
                this.sound('QReturn', point);
                this.showFx('qReturn', this.a.unit, 0, duration, { origin });
                this.schedule(duration, () => {
                    if (this.st.dead) return;
                    this.renew(this.st, rank);
                    this.showFx('qRenew', this.a.unit);
                });
            }
        }, { point, radius: spell.radius, edge: .5 });
    }

    renew(state, rank) {
        const q = SorakaRules.Q;
        const effect = { rank, until: Game.time + q.renewal, next: Game.time + .5, haste: SorakaRules.value(q.haste, rank),
            heal: SorakaRules.spellAmount('Q', 'heal', rank, this.s) / 5, ticks: 5 };
        state.sorakaRenewal = effect;
        this.renewals.set(state, effect);
    }

    castZone(point, rank, angle) {
        const spell = SorakaRules.E;
        this.sampleCue(castClips.E, spell.cast);
        this.showFx('eBeam', point, spell.radius, .3, { origin: this.bonePoint('Buffbone_Cstm_Weapon'), angle });
        this.showFx('eZone', point, spell.radius, spell.duration, { angle });
        this.sound('EZone', point);
        const targets = this.targetsAt(point, spell.radius, true);
        this.spellDamage('E', rank, targets);
        if (targets.length) this.sound('EHit', point);
        this.zones.push({ point, rank, until: Game.time + spell.duration, inside: new Set() });
    }

    update() {
        const time = Game.time;
        if (this.attack && !this.attack.sounded && time >= this.attack.soundAt) {
            this.attack.sounded = true;
            this.sound('attackCast', this.st.pos);
        }
        if (this.attack && time >= this.attack.at) {
            const attack = this.attack;
            this.attack = null;
            if (!this.st.dead && !Mayhem.isHardCC(this.a.unit)) this.launchAttack(attack);
        }
        for (const task of [...this.pending]) {
            if (time < task.at) continue;
            this.pending.splice(this.pending.indexOf(task), 1);
            task.execute();
        }
        for (const [state, effect] of this.renewals) {
            if (state.dead || state.sorakaRenewal !== effect || effect.ticks <= 0) { this.renewals.delete(state); continue; }
            if (time + .0001 < effect.next) continue;
            this.heal(state, effect.heal);
            effect.next += .5;
            effect.ticks--;
        }
        const spell = SorakaRules.E;
        this.zones = this.zones.filter(zone => {
            const targets = this.targetsAt(zone.point, spell.radius, true);
            if (time >= zone.until) {
                this.showFx('eEnd', zone.point, spell.radius);
                this.sound('EEnd', zone.point);
                this.spellDamage('E', zone.rank, targets);
                for (const target of targets) {
                    if (!target.alive) continue;
                    const rooted = Mayhem.applyCC(this.a.unit, target, 'root', SorakaRules.value(spell.root, zone.rank), zone.point);
                    if (rooted) {
                        this.showFx('root', target, 0, rooted);
                        this.sound('ERoot', target);
                    }
                }
                return false;
            }
            const inside = new Set();
            for (const target of targets) {
                if (Mayhem.isImmuneCC(target)) continue;
                inside.add(target);
                const state = Mayhem.stateOf(target);
                state.silencedUntil = Math.max(state.silencedUntil || 0, Math.min(zone.until, time + .09));
                if (!zone.inside.has(target)) this.W.float(target, 'Câm Lặng!', 'magic');
            }
            zone.inside = inside;
            return true;
        });
        this.markWounded();
        this.fx.update();
    }
}
