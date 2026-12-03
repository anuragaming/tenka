import * as THREE from '../engine/three.js';
import { SknParser } from '../engine/parsers/SknParser.js';
import { SklParser } from '../engine/parsers/SklParser.js';
import { AnmParser } from '../engine/parsers/AnmParser.js';
import { Nav } from '../engine/Nav.js?v=20261202-rival';
import { LeeSinFx, leeOrbTexture } from './LeeSinFx.js?v=20261203-bush-mastery';

const base = 'assets/champions/leesin/';
const clips = [
    'idle', 'idleCombat', 'run', 'runCombat', 'runFast', 'attack1', 'attack2', 'attack3', 'attack4',
    'q1', 'q2', 'qTravel', 'w1', 'wLand', 'w2', 'e1', 'e2', 'r',
    'death', 'respawn', 'recall', 'joke', 'taunt', 'dance', 'laugh',
];
const attackContact = 9 / 30;
const castVoices = { qCast: 'voQ', eCast: 'voE', e2: 'voE2', rCast: 'voR' };
const position = p => ({ x: p.x, y: p.y });
const facing = (from, to) => Math.atan2(to.y - from.y, to.x - from.x);
const offset = (p, angle, length) => ({ x: p.x + Math.cos(angle) * length, y: p.y + Math.sin(angle) * length });
let shared;

async function read(path) {
    const response = await fetch(base + path);
    if (!response.ok) throw new Error('Lee Sin · ' + path);
    return response;
}

async function load(engine, progress) {
    return shared ||= (async () => {
        const [skin, rig, files] = await Promise.all([
            read('model/leesin.skn').then(r => r.arrayBuffer()),
            read('model/leesin.skl').then(r => r.arrayBuffer()),
            read('model/materials.json').then(r => r.json()),
        ]);
        const skn = SknParser.parse(skin), skl = SklParser.parse(rig);
        const { remappedIndices } = SklParser.buildThreeSkeleton(skl, skn.skinIndices);
        const geometry = engine.createBufferGeometryFromSkn(skn, [], remappedIndices);
        geometry.computeBoundingBox();
        geometry.clearGroups();
        const textures = Object.fromEntries(await Promise.all([...new Set(Object.values(files))].map(async name => {
            const texture = await new THREE.TextureLoader().loadAsync(base + 'model/' + name + '.png');
            texture.flipY = false;
            texture.wrapS = THREE.RepeatWrapping;
            texture.wrapT = THREE.RepeatWrapping;
            texture.colorSpace = THREE.SRGBColorSpace;
            return [name, texture];
        })));
        let start = 0;
        const materials = skn.submeshes.map((part, index) => {
            geometry.addGroup(start, part.indexCount, index);
            start += part.indexCount;
            const isOutline = files[part.name] === 'line';
            if (!files[part.name]) return new THREE.MeshBasicMaterial({ visible: false });
            const mat = new THREE.MeshStandardMaterial({
                map: textures[files[part.name] || 'skn000'],
                side: isOutline ? THREE.BackSide : THREE.FrontSide,
                alphaTest: .2, roughness: .82,
            });
            if (!isOutline) mat.onBeforeCompile = shader => {
                shader.fragmentShader = shader.fragmentShader.replace('#include <opaque_fragment>',
                    'outgoingLight = mix(outgoingLight, diffuseColor.rgb, 0.7);\n#include <opaque_fragment>');
            };
            return mat;
        });
        let count = 0;
        const animations = Object.fromEntries(await Promise.all(clips.map(async name => {
            const bytes = await read('anim/' + name + '.anm').then(r => r.arrayBuffer());
            const clip = AnmParser.parseToThreeClip(bytes, skl, 'LeeSin_' + name);
            if (!clip) throw new Error('Hoạt ảnh Lee Sin · ' + name);
            progress?.(++count / clips.length);
            return [name, clip];
        })));
        return { skn, skl, geometry, materials, animations };
    })();
}

export async function createLeeSin(world, actor, progress) {
    const assets = await load(world.engine, progress);
    await window.ChampAudio?.preload('leesin', { awaitFirst: true });
    return new LeeSinKit(world, actor, assets);
}

class LeeSinKit {
    id = 'LeeSin';
    get st() { return this.a.st; }
    get s() { return this.a.s; }

    constructor(world, actor, assets) {
        this.W = world;
        this.a = actor;
        this.fx = new LeeSinFx(world, actor.team);
        this.kicks = [];
        this.airborne = new Set();
        this.eHits = new Set();
        this.attackIndex = 0;
        this.lockUntil = this.poseUntil = 0;
        const { skeleton, rootBones } = SklParser.buildThreeSkeleton(assets.skl, assets.skn.skinIndices);
        this.mesh = new THREE.SkinnedMesh(assets.geometry, assets.materials);
        this.mesh.add(...rootBones);
        this.mesh.bind(skeleton);
        this.mesh.boundingSphere = assets.geometry.boundingSphere.clone();
        this.mesh.boundingSphere.radius *= 1.45;
        this.group = new THREE.Group();
        this.group.add(this.mesh);
        this.barHeight = assets.geometry.boundingBox.max.y + 23;
        this.barAnchor = new THREE.Vector3();
        const bones = skeleton.bones;
        this.barBone = bones.find(b => /cstm_healthbar/i.test(b.name) && b.getWorldPosition(new THREE.Vector3()).y > this.barHeight * .8)
            || bones.find(b => /glb_overhead/i.test(b.name));
        this.fists = ['r', 'l'].map(side => bones.find(b => new RegExp('^socket_IK_spi_hand_' + side + '$', 'i').test(b.name)));
        const glove = new THREE.SpriteMaterial({
            color: '#51cfff', transparent: true, opacity: .31, depthWrite: false, blending: THREE.AdditiveBlending,
            map: leeOrbTexture(),
        });
        this.gloves = this.fists.filter(Boolean).map(fist => {
            const glow = new THREE.Sprite(glove);
            glow.scale.set(49, 49, 1);
            glow.visible = false;
            fist.add(glow);
            return glow;
        });
        this.W.engine.groups.gameplay.add(this.group);
        this.mixer = new THREE.AnimationMixer(this.mesh);
        this.actions = Object.fromEntries(Object.entries(assets.animations).map(([key, clip]) => [key, this.mixer.clipAction(clip)]));
        if (actor.isPlayer) {
            for (const mesh of this.W.playerGroup.children) {
                if (mesh !== this.W.playerRangeRing && mesh !== this.W.playerShadow) mesh.visible = false;
            }
        }
        this.restoreIdle();
        this.syncPosition(0);
    }

    healthBarPosition() {
        const p = this.barAnchor;
        this.group.getWorldPosition(p);
        const ground = p.y;
        if (this.barBone) this.barBone.getWorldPosition(p);
        p.y = Math.max(p.y + 15, ground + this.barHeight);
        return this.W.engine.projectToScreen(p.x, p.y, p.z);
    }

    yawOf(angle) { return Math.atan2(Math.cos(angle), -Math.sin(angle)); }
    busy() { return Boolean(this.pending || this.dash) || Game.time < this.lockUntil; }
    locked() { return this.busy() || Boolean(this.attack); }
    onFlash() {}
    onCommand(command) {
        this.stopEmote();
        if (command !== 'move' || !this.a.isPlayer || Game.time < (this.nextMoveVoice || 0)) return;
        this.nextMoveVoice = Game.time + 14;
        this.sound('voMove', this.st.pos);
    }
    onHurt() { this.stopEmote(); }
    speedBonus() { return 0; }

    play(name, { once = false, restart = false, speed = 1, blend = once ? .055 : .11 } = {}) {
        const next = this.actions[name];
        if (!next || (!restart && this.cur === next)) return;
        const prev = this.cur;
        next.reset().setEffectiveWeight(1).setEffectiveTimeScale(speed);
        next.setLoop(once ? THREE.LoopOnce : THREE.LoopRepeat, once ? 1 : Infinity);
        next.clampWhenFinished = once;
        next.play();
        if (prev && prev !== next) next.crossFadeFrom(prev, blend, false);
        this.cur = next;
        this.curName = name;
    }

    restoreIdle() {
        if (this.dying) {
            this.mixer.stopAllAction();
            this.cur = null;
        }
        this.dying = false;
        this.dash = this.pending = this.attack = null;
        this.lockUntil = this.poseUntil = this.emoteUntil = 0;
        this.play('idle', { restart: true });
    }

    reset() {
        this.fx.clear();
        this.kicks.length = 0;
        this.clearSpells();
        this.startRespawn();
    }

    clearSpells() {
        Object.assign(this.st, { leeRecasts: {}, leeFlurry: 0, leeFlurryUntil: 0, leeOmni: 0, leeOmniUntil: 0 });
        this.qMark = null;
        this.eHits.clear();
        this.a.recalc();
    }

    startDeath() {
        if (this.dying) return;
        this.dying = true;
        this.pending = this.dash = this.attack = null;
        this.emoteUntil = 0;
        this.moving = false;
        this.recall = null;
        this.clearSpells();
        this.play('death', { once: true, restart: true });
        this.sound('death', this.st.pos);
        this.sound('voDeath', this.st.pos);
    }

    startRespawn() {
        this.restoreIdle();
        this.animate('respawn');
        this.sound('respawn', this.st.pos);
        this.sound('voRespawn', this.st.pos);
    }

    animate(name, minHold = 0) {
        this.play(name, { once: true, restart: true });
        this.poseUntil = Game.time + Math.max(minHold, this.cur.getClip().duration);
    }

    emote(index) {
        const name = ['joke', 'taunt', 'dance', 'laugh', 'recall'][index - 1];
        if (!name || this.st.dead || this.locked()) return;
        this.st.target = this.st.dest = null;
        this.play(name, { once: name !== 'dance', restart: true });
        this.emoteUntil = name === 'dance' ? Infinity : Game.time + this.cur.getClip().duration;
        this.sound(name, this.st.pos);
        if (name !== 'dance') this.sound('vo' + name[0].toUpperCase() + name.slice(1), this.st.pos);
    }

    stopEmote() {
        if (!this.emoteUntil) return;
        this.emoteUntil = 0;
        this.play('idle');
    }

    syncPosition(dt, walking = false) {
        const st = this.st;
        if (st.dead) {
            this.startDeath();
            return;
        }
        this.group.position.copy(this.W.actorPosition(st.pos.x, st.pos.y));
        this.group.position.y += Mayhem.motionLift(st);
        const yaw = this.yawOf(st.facing || 0);
        const turn = Math.atan2(Math.sin(yaw - this.group.rotation.y), Math.cos(yaw - this.group.rotation.y));
        this.group.rotation.y += turn * (dt ? 1 - Math.exp(-dt * (this.busy() || this.attack ? 48 : 24)) : 1);
        this.moving = walking;
        if (this.dying) {
            this.startRespawn();
        } else if (Mayhem.isFrozenPose(st)) {
            return;
        } else if (st.recall) {
            if (this.recall !== st.recall) {
                this.recall = st.recall;
                this.animate('recall');
                this.sound('recall', st.pos);
                this.sound('voRecall', st.pos);
            }
        } else {
            if (this.recall) {
                this.recall = null;
                this.poseUntil = 0;
            }
            if (walking || this.emoteUntil <= Game.time) this.stopEmote();
            if (!this.emoteUntil && !this.locked() && (walking || this.poseUntil <= Game.time)) {
                const combat = (st.leeFlurry || 0) > 0;
                this.play(walking ? (this.s.ms >= 425 ? 'runFast' : combat ? 'runCombat' : 'run') : combat ? 'idleCombat' : 'idle');
            }
        }
        this.advancePose(dt);
    }

    advancePose(dt) {
        this.mixer.update(dt);
        const flurry = !this.st.dead && this.st.leeFlurry > 0 && this.st.leeFlurryUntil > Game.time;
        for (const glow of this.gloves) glow.visible = flurry;
    }

    sound(event, point) {
        if (Online.guest) return;
        const vo = event.startsWith('vo');
        window.ChampAudio?.play('leesin', event, { pos: position(point), owner: this, vo, noInterrupt: event === 'voMove' });
        if (Online.hosting && Online.started) this.W.onlineAudio(event, point, 1, 'leesin', this.a.unit.onlineId || 'player');
    }

    showFx(phase, point, radius, duration, options = {}) {
        const owner = this.a.unit.onlineId || 'player';
        this.fx.show(phase, point, radius, duration, { ...options, owner });
        if (!Online.hosting || !Online.started) return;
        const { origin, angle } = options;
        const follow = point.isPlayer ? 'player' : point.onlineId || (point.isMinion ? point.id : undefined);
        Online.simulation?.sendEffect({ type: 'leesin', phase, x: point.x, y: point.y, r: radius, dur: duration,
            team: phase === 'shield' || phase === 'w2' ? point.team : undefined,
            owner, follow, x2: origin?.x, y2: origin?.y, height: point.h, ang: angle });
    }

    handPoint(index = 0) {
        const root = this.st.pos;
        const fist = this.fists[index];
        if (!fist) return { ...offset(root, this.st.facing, 46), h: 103 };
        const p = fist.getWorldPosition(new THREE.Vector3());
        const point = this.W.from3D(p.x, p.z);
        return { ...point, h: p.y - this.W.actorPosition(point.x, point.y).y };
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
        const empowered = (st.leeFlurry || 0) > 0 && st.leeFlurryUntil > Game.time;
        const i = empowered ? (st.leeFlurry === 2 ? 2 : 3) : this.attackIndex++ % 2;
        const name = 'attack' + (i + 1), windup = interval * .226;
        const speed = attackContact / windup;
        const attackVariant = i === 0 ? '' : String(i + 1);
        this.attack = { target, previous, hit: Game.time + windup, swingAt: Game.time + windup * .62,
            crit: Math.random() * 100 < s.crit, attackVariant, hand: i % 2, empowered };
        st.lastAttack = Game.time;
        st.facing = facing(st.pos, target);
        this.play(name, { once: true, restart: true, speed });
        this.poseUntil = Game.time + Math.min(interval, this.cur.getClip().duration / speed);
    }

    swingAttack(attack) {
        const { st } = this;
        attack.swingAt = Infinity;
        const hand = this.handPoint(attack.hand);
        this.sound('aaCast' + attack.attackVariant, hand);
        if (Game.time >= (this.nextAttackVoice || 0)) {
            this.nextAttackVoice = Game.time + 2;
            this.sound(attack.empowered ? 'voAAHard' : 'voAA', st.pos);
        }
        this.showFx('aaCast', hand, attack.empowered ? 55 : 37, .16, { angle: st.facing });
    }

    landAttack() {
        const { target, crit, attackVariant, empowered } = this.attack;
        this.attack = null;
        const { st, s } = this;
        if (!target.alive || !this.W.canAttackTarget(target, this.a.team) ||
            dist(st.pos, target) > s.range + (target.r || 0) + 70) return;
        this.a.damage(target, s.ad * (crit ? s.critDamage : 1), 'phys', crit, false, { attack: 'basic', onHit: true });
        const angle = facing(st.pos, target);
        const contact = { ...offset(target, angle, -(target.r || 45) * .62), h: target.practiceDummy ? 145 : 113 };
        this.showFx('aaHit', contact, crit ? 72 : empowered ? 52 : 37, .23, { angle });
        this.sound('aaHit' + attackVariant, target);
        if ((st.leeFlurry || 0) > 0 && st.leeFlurryUntil > Game.time) {
            st.mp = Math.min(s.mp, st.mp + LeeSinRules.energy(st.level) * st.leeFlurry);
            if (!--st.leeFlurry) this.a.recalc();
            this.a.dirty();
        }
    }

    validEnemy(unit) {
        return unit?.alive && !unit.kind && Mayhem.sameRealm(this.a.unit, unit) && !Mayhem.isUntargetable(unit);
    }

    targetAt(point, candidates, range, smart) {
        let result = null, best = Infinity;
        for (const unit of candidates) {
            if (!this.W.visibleTo(unit, this.a.team) || dist(this.st.pos, unit) > range + (unit.r || 0)) continue;
            const d = dist(unit, point);
            if ((!smart && d > (unit.r || 30) + 44) || d >= best) continue;
            result = unit;
            best = d;
        }
        return result;
    }

    wTarget(point, smart = false) {
        const { unit, team } = this.a;
        const allies = [this.W.playerUnit, ...Bots.list, ...Lane.list, ...this.W.wards].filter(u =>
            u && u !== unit && u.team === team && (u.alive || u.end > Game.time) && !Mayhem.isUntargetable(u) && Mayhem.sameRealm(unit, u));
        if (dist(point, this.st.pos) < 8) return unit;
        return this.targetAt(point, allies, LeeSinRules.W.range, smart) || (dist(point, this.st.pos) < 75 ? unit : null);
    }

    rTarget(point, smart = false) {
        const enemies = this.a.enemies().filter(u => u.isChamp && this.validEnemy(u));
        return this.targetAt(point, enemies, LeeSinRules.R.range, smart);
    }

    setRecast(key, on) {
        this.st.leeRecasts ||= {};
        this.st.leeRecasts[key] = on ? Game.time + LeeSinRules.window : 0;
        this.a.dirty();
    }

    cast(key, aimOverride) {
        const { a, st, s } = this, r = LeeSinRules;
        if (!KEYS.includes(key) || st.dead || this.busy() || Mayhem.isHardCC(a.unit) ||
            Mayhem.isActionLocked(a.unit) || st.silencedUntil > Game.time) return true;
        const rank = st.ranks[key], second = r.recast(st, key), cost = r.cost(key, second);
        if (!rank || (!second && a.cdLeft(key) > 0) || st.mp + .01 < cost) return true;
        const origin = position(st.pos), aim = aimOverride || a.aim() || origin;
        const target = key === 'Q' && second ? this.qMark?.target : key === 'W' && !second ? this.wTarget(aim)
            : key === 'R' ? this.rTarget(aim) : null;
        if ((key === 'R' && !target) || (key === 'W' && !second && !target) ||
            (key === 'Q' && second && (!this.validEnemy(target) || dist(st.pos, target) > r.Q.recastRange))) return true;
        if (Mayhem.isRooted(a.unit) && ((key === 'Q' && second) || (key === 'W' && !second && target !== a.unit))) return true;
        if (key === 'E' && second && !this.eRecastTargets().length) {
            a.say('Dư Chấn cần ít nhất một mục tiêu đã trúng Địa Chấn trong tầm.');
            return true;
        }

        this.stopEmote();
        this.cancelBasicAttack(null, true);
        a.cancelRecall();
        Mayhem.breakStealth(st, 'cast');
        st.mp -= cost;
        if (key === 'Q' || (target && target !== a.unit)) {
            const to = target || aim;
            if (dist(origin, to) > 1) st.facing = facing(origin, to);
        }
        st.leeFlurry = 2;
        st.leeFlurryUntil = Game.time + r.P.duration;
        if (second) {
            this.setRecast(key, false);
            Mayhem.onSpellCast(st, key, 0);
        } else a.startCd(key, r.cooldown(key, rank, s));
        a.recalc();
        a.flash(key);
        a.dirty();
        const skill = key.toLowerCase() + (key === 'R' ? '' : second ? '2' : '1');
        const angle = st.facing;
        this.animate(skill, r.castTime);

        if (key === 'Q') {
            if (second) this.startDash('q', target, rank);
            else this.cue('qCast', r.castTime, () => this.launchQ(rank, angle));
        } else if (key === 'W') {
            if (second) {
                st.leeOmni = r.value(r.W.omni, rank);
                st.leeOmniUntil = Game.time + r.W.omniDuration;
                a.recalc();
                this.showFx('w2', a.unit, 0, r.W.omniDuration);
                this.sound('w2', st.pos);
                this.sound('voW2', st.pos);
                this.lockUntil = Game.time + .12;
            } else {
                this.setRecast('W', true);
                this.sound('wCast', st.pos);
                if (target === a.unit) this.shield(rank, a.unit);
                else this.startDash('w', target, rank);
            }
        } else if (key === 'E') {
            if (second) this.cue('e2', r.castTime, () => this.slowE(rank));
            else {
                const at = Game.time;
                this.lockUntil = at + 10 / 30 + .035;
                this.cue('eCast', r.castTime, () => this.impactE(rank, at));
                this.pending.impact = { at: this.pending.at, follow: true, radius: r.E.range, edge: .5 };
            }
        } else {
            this.cue('rCast', r.castTime, () => this.kick(target, rank));
            this.pending.windupAt = Game.time + 5 / 30;
            this.pending.target = target;
        }
        return true;
    }

    cue(event, delay, run) {
        this.sound(event, this.st.pos);
        if (castVoices[event]) this.sound(castVoices[event], this.st.pos);
        this.pending = { at: Game.time + delay, run };
    }

    spellDamage(unit, raw, kind, aoe, targeted = false) {
        const effects = { onHit: false, targeted };
        const mult = Mayhem.abilityCrit(this.st, this.s, effects);
        return this.a.damage(unit, raw * mult, kind, mult > 1, aoe, effects);
    }

    reveal(target, duration) {
        const st = Mayhem.stateOf(target);
        st.leeRevealTeam = this.a.team;
        st.leeRevealUntil = Game.time + duration;
    }

    launchQ(rank, angle) {
        const r = LeeSinRules;
        const hand = this.handPoint(1), root = this.st.pos;
        const point = { ...hand, h: Math.max(55, hand.h) };
        const end = offset(root, angle, r.Q.range), direction = facing(point, end);
        const h = this.W.actorPosition(point.x, point.y).y - this.W.to3D(point.x, point.y).y + point.h;
        this.sound('qLaunch', point);
        this.showFx('qCast', point, 0, .24, { angle: direction });
        this.W.spawnProjectile({
            x: point.x, y: point.y, vx: Math.cos(direction), vy: Math.sin(direction), h, skin: 'leesin', color: '#b6f1ff',
            range: dist(point, end), speed: r.Q.speed, size: r.Q.width, team: this.a.team, firstCollision: true,
            source: this.a.unit, spell: 'Q', gapCloser: true,
            canHit: unit => this.validEnemy(unit),
            onHit: unit => {
                this.spellDamage(unit, r.qDamage(rank, this.s), 'phys', false);
                this.showFx('qHit', { ...position(unit), h: unit.practiceDummy ? 137 : 108 }, 0, .34,
                    { angle: direction });
                this.sound('qHit', unit);
                if (!this.validEnemy(unit) || this.st.dead) return;
                this.reveal(unit, r.window);
                this.qMark = { target: unit, until: Game.time + r.window };
                this.setRecast('Q', true);
                this.showFx('qMark', unit, unit.r, r.window);
                this.sound('qMark', unit);
            },
        });
    }

    shield(rank, target) {
        const r = LeeSinRules, amount = r.shield(rank, this.s);
        const targets = target !== this.a.unit && target.isChamp ? [this.a.unit, target] : [this.a.unit];
        for (const unit of targets) {
            const ally = Mayhem.stateOf(unit);
            const shield = Mayhem.addShield(ally, amount, r.W.shieldDuration, this.s.shielding);
            this.showFx('shield', unit, 0, r.W.shieldDuration, { shield });
            this.sound('wShield', unit);
        }
        this.sound(target !== this.a.unit && target.isChamp ? 'voWAlly' : 'voW', this.st.pos);
    }

    startDash(type, target, rank) {
        const { st } = this, r = LeeSinRules;
        const origin = position(st.pos);
        const to = this.dashLanding(origin, target, type);
        const speed = type === 'q' ? r.Q.dashSpeed : r.W.dashSpeed;
        const duration = Math.max(.10, dist(origin, to) / speed);
        this.dash = { type, target, rank, origin, to, speed, duration, lastAt: Game.time, start: Game.time,
            finishBy: Game.time + duration + .5, tracked: position(target) };
        if (type === 'q') {
            this.qMark = null;
            this.showFx('q2MarkBreak', target, target.r || 55, .26);
            this.sound('q2Cast', origin);
            this.sound('voQ2', origin);
            this.showFx('q2Dash', this.a.unit, 0, duration + .5, { origin });
        } else {
            this.sound('wDash', origin);
            this.showFx('wDash', this.a.unit, 0, duration + .5, { origin });
        }
    }

    dashLanding(from, target, type) {
        const angle = facing(from, target);
        const stop = offset(target, angle, -Math.min(type === 'q' ? 57 : 38, dist(from, target)));
        return Nav.clearStep(stop, Nav.unitRadius, this.W.structures) ? stop : Nav.fix(position(target));
    }

    advanceDash() {
        const d = this.dash, { st } = this, r = LeeSinRules;
        const now = Game.time;
        if (d.target.alive !== false && Mayhem.sameRealm(this.a.unit, d.target) && dist(d.tracked, d.target) >= 12) {
            d.to = this.dashLanding(st.pos, d.target, d.type);
            d.tracked = position(d.target);
        }
        const distance = dist(st.pos, d.to);
        const speed = d.speed * (now - d.lastAt);
        d.lastAt = now;
        if (distance > 8) st.facing = facing(st.pos, d.to);
        if (d.type === 'q' && !d.sounded && speed > 0) {
            d.sounded = true;
            this.sound('q2Dash', st.pos);
        }
        const k = Math.min(1, speed / Math.max(distance, .001));
        if (k < 1 && d.type === 'q' && this.curName !== 'qTravel' && now - d.start >= .07) {
            this.play('qTravel', { blend: .04 });
        }
        const point = { x: st.pos.x + (d.to.x - st.pos.x) * k, y: st.pos.y + (d.to.y - st.pos.y) * k };
        const ended = k >= 1 || now >= d.finishBy || distance < .01;
        if (ended) Nav.fix(point);
        Mayhem.clampToRealm(this.a.unit, point);
        st.pos.x = point.x;
        st.pos.y = point.y;
        if (!ended) return;
        this.dash = null;
        if (dist(d.origin, st.pos) > 4) Mayhem.onMobility(st, d.origin, st.pos);
        if (d.type === 'q') {
            if (this.curName === 'qTravel') this.animate('q2');
            this.cur.time = Math.max(this.cur.time, this.cur.getClip().duration - .15);
            this.poseUntil = Game.time + .15;
        } else this.animate('wLand');
        this.lockUntil = Game.time + .08;
        if (d.type === 'w') {
            this.shield(d.rank, d.target.alive !== false && dist(st.pos, d.target) <= 185 ? d.target : this.a.unit);
        } else if (this.validEnemy(d.target) && dist(st.pos, d.target) <= 195 + (d.target.r || 0)) {
            const missing = clamp(1 - d.target.hp / (d.target.maxHp || d.target.hp), 0, 1);
            this.spellDamage(d.target, r.qDamage(d.rank, this.s, true) * (1 + missing), 'phys', false, true);
            this.sound('q2Hit', d.target);
            this.showFx('q2Hit', { ...position(d.target), h: d.target.practiceDummy ? 144 : 108 }, 0, .34,
                { angle: facing(st.pos, d.target) });
            if (d.target.alive && this.W.visibleTo(d.target, this.a.team)) st.target = d.target;
        }
    }

    impactE(rank, castAt) {
        const { st } = this, r = LeeSinRules;
        this.eHits.clear();
        this.ePulse = { point: position(st.pos), targets: [], soundAt: castAt + 8 / 30, fxAt: castAt + 10 / 30 };
        let hit = false;
        for (const target of this.a.enemies()) {
            if (!this.validEnemy(target) || dist(st.pos, target) > r.E.range + (target.r || 0)) continue;
            this.spellDamage(target, r.eDamage(rank, this.s), 'magic', true);
            hit = true;
            this.ePulse.targets.push(position(target));
            if (!target.alive) continue;
            this.reveal(target, r.E.reveal);
            this.eHits.add(target);
        }
        if (hit) {
            this.sound('eHit', st.pos);
            this.setRecast('E', true);
        }
    }

    eRecastTargets() {
        const { st } = this;
        return [...this.eHits].filter(target => this.validEnemy(target) && !Mayhem.isImmuneCC(target) &&
            dist(st.pos, target) <= LeeSinRules.E.recastRange);
    }

    slowE(rank) {
        const { st } = this, r = LeeSinRules;
        this.showFx('e2', position(st.pos), 124, .32);
        for (const target of this.eRecastTargets()) {
            const ts = Mayhem.stateOf(target), stats = target.isPlayer ? Game.s : target.s;
            const duration = r.E.slowDuration * (1 - Math.min(75, stats?.tenacity || 0) / 100);
            Object.assign(ts, { leeSlow: r.value(r.E.slow, rank), leeSlowDuration: duration, leeSlowUntil: Game.time + duration });
            this.showFx('eSlow', target, 0, duration);
            this.sound('eSlow', target);
        }
        this.eHits.clear();
    }

    kick(target, rank) {
        if (!this.validEnemy(target)) return;
        const r = LeeSinRules, origin = position(target), angle = facing(this.st.pos, target);
        this.st.facing = angle;
        this.lockUntil = Game.time + .09;
        const damage = r.rDamage(rank, this.s), bonus = (target.isPlayer ? Game.s : target.s)?.bonusHP || 0;
        const to = Nav.dashEnd(origin, offset(origin, angle, r.R.kick), 25);
        this.spellDamage(target, damage, 'phys', false, true);
        this.showFx('rHit', { ...origin, h: target.practiceDummy ? 143 : 116 }, 0, .44, { angle });
        this.sound('rHit', target);
        if (Mayhem.isImmuneCC(target)) return;
        const duration = Math.max(.13, dist(origin, to) / r.R.speed);
        this.showFx('rTravel', target, 0, duration + .17, { origin, angle });
        this.knockUp(target, duration + .30, 140);
        const ts = Mayhem.stateOf(target);
        ts.dest = ts.target = ts.recall = null;
        if (target.isPlayer) this.W.interruptBasicAttack();
        else target.kit?.cancelBasicAttack(null, true);
        this.kicks.push({ target, origin, to, duration, start: Game.time, last: origin, hit: new Set([target]),
            damage: damage + r.value(r.R.carryHP, rank) * bonus });
    }

    tickKick(kick) {
        const { target, origin, to } = kick, r = LeeSinRules;
        const k = clamp((Game.time - kick.start) / kick.duration, 0, 1);
        const point = { x: origin.x + (to.x - origin.x) * k, y: origin.y + (to.y - origin.y) * k };
        Mayhem.clampToRealm(target, point);
        target.x = point.x;
        target.y = point.y;
        if (!target.alive && !target.practiceDummy && target.mesh) {
            target.mesh.position.copy(this.W.actorPosition(point.x, point.y));
            target.mesh.position.y += 102 * Math.sin(Math.PI * k);
        }
        const dx = point.x - kick.last.x, dy = point.y - kick.last.y, length = dx * dx + dy * dy;
        for (const unit of this.a.enemies()) {
            if (!this.validEnemy(unit) || kick.hit.has(unit)) continue;
            const projection = length ? clamp(((unit.x - kick.last.x) * dx + (unit.y - kick.last.y) * dy) / length, 0, 1) : 0;
            if (Math.hypot(unit.x - kick.last.x - projection * dx, unit.y - kick.last.y - projection * dy) > r.R.width + (unit.r || 0)) continue;
            kick.hit.add(unit);
            this.spellDamage(unit, kick.damage, 'phys', true);
            if (unit.alive && Mayhem.applyCC(this.a.unit, unit, 'air', 1)) {
                if (unit.practiceDummy) this.knockUp(unit, 1, 185);
                else this.airborne.add(unit);
            }
            this.showFx('rCarry', unit, 0, .34, { angle: facing(origin, to) });
            this.sound('rCarry', unit);
        }
        kick.last = point;
        return k < 1;
    }

    knockUp(unit, time, peak) {
        Mayhem.knockUp(unit, time, peak);
        this.airborne.add(unit);
    }

    update(dt) {
        const { st, a } = this, t = Game.time;
        this.kicks = this.kicks.filter(kick => this.tickKick(kick));
        if (this.ePulse) {
            const pulse = this.ePulse;
            if (pulse.soundAt <= t) {
                this.sound('eGround', pulse.point);
                pulse.soundAt = Infinity;
            }
            if (pulse.fxAt <= t) {
                this.showFx('e1', pulse.point, LeeSinRules.E.range, .74);
                for (const target of pulse.targets) this.showFx('eHit', target, 0, .24, { angle: facing(pulse.point, target) });
                this.ePulse = null;
            }
        }
        if (st.dead) {
            this.startDeath();
            this.group.position.copy(this.W.actorPosition(st.pos.x, st.pos.y));
            this.group.position.y += Mayhem.airborneLift(a.unit);
            this.advancePose(dt);
            return;
        }
        if ((st.leeFlurry > 0 && st.leeFlurryUntil <= t) || (st.leeOmni > 0 && st.leeOmniUntil <= t)) {
            if (st.leeFlurryUntil <= t) st.leeFlurry = 0;
            if (st.leeOmniUntil <= t) st.leeOmni = 0;
            a.recalc();
            a.dirty();
        }
        if (this.qMark && (!this.qMark.target.alive || this.qMark.until <= t)) {
            this.qMark = null;
            this.setRecast('Q', false);
        }
        if (this.eHits.size && !LeeSinRules.recast(st, 'E') && !this.pending) this.eHits.clear();
        if (this.pending?.windupAt <= t) {
            const { target } = this.pending;
            this.pending.windupAt = Infinity;
            if (this.validEnemy(target)) this.showFx('rSwing', position(st.pos), 0, .27, { angle: facing(st.pos, target) });
        }
        if (this.pending?.at <= t) {
            const event = this.pending;
            this.pending = null;
            event.run();
        }
        if (this.dash) this.advanceDash();
        if (this.attack && Mayhem.isHardCC(a.unit)) this.cancelBasicAttack(null, true);
        else if (this.attack) {
            if (this.attack.swingAt <= t) this.swingAttack(this.attack);
            if (this.attack.hit <= t) this.landAttack();
        }
    }

    lateUpdate() {
        Mayhem.animateAirborne(this.airborne);
        this.fx.update();
    }

    destroy() {
        this.fx.clear();
        window.ChampAudio?.stopOwner(this);
        this.gloves[0]?.material.dispose();
        this.mixer.stopAllAction();
        this.group.removeFromParent();
    }
}
