import * as THREE from './three.js';
import { energyGlow } from './EnergyGlow.js';
import { Nav } from './Nav.js?v=20261202-rival';
import { CannonEffects } from './CannonEffects.js?v=20261202-online-combat';

export const CANNON_RADIUS = 325;
const DISTANCE_PAST_TURRET = 500;
const DISTANCE_PAST_RELIC = 150;
const AIM_COLOR = '#65edff';
const CANNON_SPEED = 2800;
const CANNON_ENTRY_RANGE = 500;
const FLOWER_HITS = 3;
const FLOWER_FIRST_SPAWN = 40;
const FLOWER_RESPAWN = 60;
const FLOWER_SHIELD_DURATION = 12;

export class Bilgewater {
    constructor(world) {
        this.world = world;
        this.entries = [];
        this.botFlights = new Map();
        this.outerRelics = {};
        this.flower = null;
        this.effects = null;
        this.landedAt = -Infinity;
        this.cannonEffects = new CannonEffects(world);
        this.aimBar = $('#cannon-aim-bar');
        this.aimTime = $('#cannon-aim-time');
    }

    clear() {
        this.stop(true);
        this.clearBotFlights();
        this.landedAt = -Infinity;
        this.cannonEffects.clear();
        for (const { glow, outline } of this.entries) {
            glow.material.dispose();
            outline.material.dispose();
        }
        if (this.scenery) {
            this.scenery.children.forEach(obj => obj.material?.dispose());
            this.scenery.removeFromParent();
            this.scenery = null;
        }
        this.entries = [];
        this.outerRelics = {};
        this.flower?.bar.remove();
        this.flower = null;
    }

    async load(definitions) {
        const { world: W } = this, engine = W.engine;
        const group = engine.groups.frostgates;
        for (const relic of definitions.healthRelics || []) {
            if (relic.id.endsWith('_outer')) {
                this.outerRelics[relic.id] = W.from3D(relic.position[0], relic.position[2]);
            }
        }
        this.impactTexture = await engine.loadRiotTexture('0xd7b6fcc058a2bc0b'); // Spells/Textures/AOE
        this.loadScenery(definitions.lanterns || []);
        const cannons = definitions.cannons || [];
        await Promise.all(cannons.map(async def => {
            const { mesh, actions } = await engine.spawnEntity({ ...def,
                skn: '0x3d16888e550122fc', skl: '0xf2eac67876fde4b5', texture: '0x83c79d56f6e7a98c',
                anm_idle: '0x9d7267b7324fd194', anm_run: '0x4487fdb802fa967d', anm_attack: '0x57feefaa880289e6' }, group);
            const glow = energyGlow(def.team === 'order' ? 0xffbf47 : 0xff7650);
            const muzzle = mesh.skeleton.getBoneByName('FirePoint');
            mesh.updateWorldMatrix(true, true);
            const barrel = mesh.worldToLocal(muzzle.getWorldPosition(new THREE.Vector3()));
            const modelYaw = Math.atan2(barrel.x, barrel.z);
            glow.scale.setScalar(220);
            muzzle.add(glow);
            const material = new THREE.MeshBasicMaterial({ color: AIM_COLOR, side: THREE.BackSide,
                transparent: true, depthWrite: false, toneMapped: false });
            material.onBeforeCompile = shader => {
                shader.vertexShader = shader.vertexShader.replace('#include <begin_vertex>',
                    '#include <begin_vertex>\ntransformed += normalize(normal) * 5.0;');
            };
            const outline = new THREE.SkinnedMesh(mesh.geometry, material);
            outline.bind(mesh.skeleton, mesh.bindMatrix);
            outline.frustumCulled = false;
            outline.visible = false;
            mesh.add(outline);
            this.entries.push({ ...def, ...W.from3D(def.position[0], def.position[2]), mesh, muzzle, glow, actions, modelYaw, outline });
        }));
        for (const cannon of this.entries) this.faceIdle(cannon);
        const def = definitions.powerFlower;
        if (!def) return;
        const skn = '0xf8ce9b749f10df96', bloomParts = ['Base', 'FlowerA', 'FlowerB', 'FlowerC'];
        const { mesh, actions } = await engine.spawnEntity({ ...def, skn, skl: '0xac0340b349a5c720', submeshFilter: bloomParts,
            texture: '0xd901f0f314d685ce', anm_idle: '0xf19c7343ab4aeea5',
            anm_attack: '0xf3b4eacc134489ce', anm_death: '0xf11486ff51642e33' }, group);
        const parsed = await engine.fetchParsedSkn(skn);
        // Index buffer is ordered Base, FlowerA, FlowerB, FlowerC. Keep the base and one mesh per hit remaining.
        const drawCounts = parsed.submeshes.filter(part => bloomParts.includes(part.name))
            .map((part, i, parts) => parts.slice(0, i + 1).reduce((count, p) => count + p.indexCount, 0));
        const bar = el('div', { class: 'floatbar power-flower', role: 'progressbar', 'aria-label': 'Hoa Năng Lượng',
            'aria-valuemin': '0', 'aria-valuemax': String(FLOWER_HITS), hidden: true }, '<i></i><i></i><i></i>');
        $('#world-overlay').append(bar);
        this.flower = { ...W.from3D(def.position[0], def.position[2]), name: 'Hoa Năng Lượng', r: 82,
            hp: FLOWER_HITS, maxHp: FLOWER_HITS, isPowerFlower: true, alive: false, readyAt: FLOWER_FIRST_SPAWN, mesh, actions, bar, drawCounts };
        this.updateFlowerHits();
        this.refreshFlower();
    }

    loadScenery(lanterns) {
        const group = this.scenery = new THREE.Group();
        for (const position of lanterns) {
            const lamp = energyGlow(0x19ffe0);
            lamp.position.fromArray(position);
            lamp.scale.setScalar(240);
            group.add(lamp);
        }
        for (const [x, y, z] of [[936, 310, 1060], [11860, 310, 11596]]) {
            const light = new THREE.PointLight(0xffab63, 335000, 1850, 2);
            light.position.set(x, y, z);
            group.add(light);
        }
        for (const s of this.world.structures.filter(structure => structure.kind === 'nexus')) {
            const tint = s.team === 'order' ? 0x28dfff : 0xff583d;
            const flare = energyGlow(tint);
            flare.position.set(s.wx, s.wy + 320, s.wz);
            flare.scale.set(340, 310, 1);
            group.add(flare);
        }
        this.world.engine.groups.frostgates.add(group);
    }

    reset() {
        this.landedAt = -Infinity;
        this.clearBotFlights();
        this.cannonEffects.clear();
        if (!this.flower) return;
        this.flower.alive = false;
        this.flower.readyAt = FLOWER_FIRST_SPAWN;
        this.refreshFlower();
    }

    canEnter(cannon) {
        return !this.world.engine.isSwitchingMap && this.entries.includes(cannon) && !Game.st.dead;
    }

    pick(sx, sy, ground, approximate = false) {
        const entrances = this.entries.filter(c => this.canEnter(c) && this.world.visibleTo(c));
        if (!entrances.length) return null;
        const { engine } = this.world;
        if (approximate) {
            const mesh = engine.pickBoundingMesh(sx, sy, entrances.map(c => c.mesh));
            return entrances.find(c => c.mesh === mesh || dist(c, ground) <= 110);
        }
        engine.pointerRay(sx, sy);
        const object = engine.raycaster.intersectObjects(entrances.map(c => c.mesh), false)[0]?.object;
        return entrances.find(c => c.mesh === object || dist(c, ground) <= 110);
    }

    request(cannon) {
        const st = Game.st;
        if (!this.canEnter(cannon) || st.frostgate?.flight) return false;
        if (st.frostgate?.gate === cannon) return true;
        Game.cancelRecall();
        st.target = null;
        st.attackMove = false;
        st.dest = Mode.clampToLane({ x: cannon.x, y: cannon.y });
        st.frostgate = { gate: cannon };
        return true;
    }

    get aiming() { return Game.st.frostgate?.flight?.phase === 'cannon-aim'; }

    get flying() { return Game.st.frostgate?.flight?.phase === 'cannon-flight'; }

    get visibleShield() {
        return this.mapShield(Game.st);
    }

    mapShield(st) {
        const layers = st.bilgewaterShields || [];
        const active = layer => Game.activeShield(layer) > 0;
        return layers.find(layer => layer.flower && active(layer)) || layers.find(active) ||
            (active(st.cannonShield) ? st.cannonShield : null);
    }

    get landingLift() {
        if (Game.st.dead || Game.st.frostgate?.flight) return 0;
        const age = Game.time - this.landedAt;
        const firstHop = age < .26;
        const phase = firstHop ? age / .26 : (age - .26) / .15;
        return phase > 0 && phase < 1 ? (firstHop ? 88 : 22) * 4 * phase * (1 - phase) : 0;
    }

    updateCannonEffects(lift) {
        const st = Game.st;
        this.cannonEffects.update(!st.dead && !st.onlineFlying && !st.frostgate?.flight && this.visibleShield, lift);
        const shields = this.cannonEffects.unitShields;
        for (const mesh of shields.values()) mesh.visible = false;
        for (const b of window.Bots?.list || []) {
            if (!b.alive || b.onlineFlying || !this.world.visibleTo(b)) continue;
            const layer = Online.guest ? b.onlineMapShield : this.mapShield(b);
            if (!Game.activeShield(layer)) continue;
            let mesh = shields.get(b);
            if (!mesh) { mesh = this.cannonEffects.createShield(); shields.set(b, mesh); }
            this.cannonEffects.placeShield(mesh, layer, b.pos, b.kit?.group.position.y);
        }
    }

    get upgrade() { return Mayhem.cannonUpgrade(Game.st); }

    enterFromRecall() {
        const gate = this.entries.find(cannon => cannon.team === 'order');
        if (!gate || !this.canEnter(gate) || !this.upgrade?.recall || this.world.playerUnit?.airUntil > Game.time || this.world.kit?.locked()) return false;
        this.enter(gate);
        return true;
    }

    enter(gate) {
        const st = Game.st, W = this.world;
        this.landedAt = -Infinity;
        st.dest = st.target = null;
        st.attackMove = false;
        st.pos = { x: gate.x, y: gate.y };
        const duration = gate.team === 'order' ? 10 : 5;
        st.frostgate = { gate, cameraMode: W.engine.cameraMode, camLock: W.camLock,
            flight: { phase: 'cannon-aim', until: Game.time + duration, duration } };
        if (W.engine.followsChampion) W.engine.setCameraMode('moba');
        W.focusMap(this.farthestLanding(gate));
        this.play(gate.actions, 'run');
        this.showAim(gate);
        this.updateAimBar(duration, duration);
        this.aimBar.hidden = false;
    }

    frontline(cannon) {
        let farthest = null, distance = -1;
        for (const s of this.world.structures) {
            if (s.team !== cannon.team || s.kind !== 'turret' || !s.alive || s.isFountain) continue;
            const d = dist(cannon, s);
            if (d > distance) { farthest = s; distance = d; }
        }
        return farthest;
    }

    range(cannon, upgrade = cannon.team === 'order' ? this.upgrade : null) {
        if (Online.guest && Number.isFinite(cannon.replicaRange)) return cannon.replicaRange;
        const frontline = this.frontline(cannon);
        const team = cannon.team;
        const structures = this.world.structures;
        const nexus = structures.find(s => s.team === team && s.kind === 'nexus');
        let range = dist(cannon, frontline || nexus || cannon) + DISTANCE_PAST_TURRET;
        if (frontline?.id.endsWith('_turret_outer')) {
            const relic = this.outerRelics[`${team}_outer`];
            if (relic) range = Math.max(range, dist(cannon, relic) + DISTANCE_PAST_RELIC);
        } else if (frontline?.id.endsWith('_turret_inhib')) {
            const inhibitor = structures.find(s => s.team === team && s.kind === 'inhib');
            if (inhibitor) range = Math.max(range, dist(cannon, inhibitor) + inhibitor.collisionRadius);
        }
        return range + (upgrade?.range ?? 0);
    }

    face(cannon, point) {
        cannon.mesh.rotation.y = Math.atan2(point.x - cannon.x, cannon.y - point.y) - cannon.modelYaw;
    }

    faceIdle(cannon) {
        const target = this.frontline(cannon) || this.entries.find(g => g.team !== cannon.team);
        if (target) this.face(cannon, target);
    }

    farthestLanding(cannon) {
        const target = this.frontline(cannon) || this.entries.find(g => g.team !== cannon.team);
        if (!target) return cannon;
        const angle = Math.atan2(target.y - cannon.y, target.x - cannon.x);
        const maxRange = this.range(cannon);
        for (let radius = maxRange - 1; radius > 180; radius -= 50) {
            for (const offset of [0, -.06, .06, -.13, .13]) {
                const point = this.destination(cannon, { x: cannon.x + Math.cos(angle + offset) * radius, y: cannon.y + Math.sin(angle + offset) * radius }, maxRange);
                if (point) return point;
            }
        }
        return cannon;
    }

    destination(cannon, point, range = this.range(cannon)) {
        const distance = dist(cannon, point);
        if (distance > range + .001 || distance < 180 || !Nav.walkable(point.x, point.y)) return null;
        const to = Mode.clampToLane({ ...point });
        return dist(to, point) <= 100 && dist(cannon, to) <= range + .001 ? to : null;
    }

    aimAt(cannon, mouse, range = this.range(cannon)) {
        const distance = dist(cannon, mouse);
        const point = distance <= range ? mouse : {
            x: cannon.x + (mouse.x - cannon.x) * range / distance,
            y: cannon.y + (mouse.y - cannon.y) * range / distance,
        };
        return { point, landing: this.destination(cannon, point, range) };
    }

    aim(point, button = 0) {
        if (!this.aiming || button !== 0) return;
        const cast = Game.st.frostgate, from = cast.gate;
        const { landing: to } = this.aimAt(from, point);
        if (!to) { Sfx.play('error'); return; }
        const upgrade = from.team === 'order' ? this.upgrade : null;
        const speed = CANNON_SPEED * (upgrade?.speedMultiplier ?? 1);
        const distance = dist(from, to), W = this.world;
        cast.flight = { phase: 'cannon-flight', from, to, start: Game.time, duration: Math.max(.62, distance / speed),
            damageMult: upgrade?.damageMultiplier ?? 1 };
        this.clearEffects();
        this.flightEffect = this.launchEffect(from, to);
        W.focusMap(from);
        Game.st.facing = Math.atan2(to.y - from.y, to.x - from.x);
    }

    launchEffect(gate, to) {
        this.face(gate, to);
        const muzzle = gate.muzzle.getWorldPosition(new THREE.Vector3());
        const landing = this.world.actorPosition(to.x, to.y);
        const effect = this.cannonEffects.flight(muzzle, landing.clone().add(new THREE.Vector3(0, 118, 0)),
            landing.clone().add(new THREE.Vector3(0, 17, 0)), CANNON_RADIUS, clamp(dist(gate, to) * .19, 300, 590));
        this.play(gate.actions, 'attack');
        if (this.world.visibleTo(gate)) this.cannonEffects.burst(muzzle);
        Sfx.play('cannon', gate, gate.team);
        return effect;
    }

    botCannon(bot) {
        return this.entries.find(gate => gate.team === bot.team && this.canUseCannon(bot, gate));
    }

    canUseCannon(bot, gate) {
        return !this.world.engine.isSwitchingMap && this.entries.includes(gate) && gate.team === bot.team && bot.alive &&
            Game.st.frostgate?.gate !== gate && !(gate.botBusyUntil > Game.time);
    }

    fireBot(bot, gate, point) {
        if (!this.canUseCannon(bot, gate) || bot.kit?.locked() || bot.airUntil > Game.time || dist(bot, gate) > CANNON_ENTRY_RANGE) return false;
        const upgrade = Mayhem.cannonUpgrade(bot);
        const to = this.destination(gate, point, this.range(gate, upgrade));
        if (!to) return false;
        bot.dest = bot.target = null;
        bot.route = null;
        bot.pos = { x: gate.x, y: gate.y };
        bot.facing = Math.atan2(to.y - gate.y, to.x - gate.x);
        const duration = Math.max(.62, dist(gate, to) / (CANNON_SPEED * (upgrade?.speedMultiplier ?? 1)));
        const flight = { start: Game.time, gate, to, duration, damageMult: upgrade?.damageMultiplier ?? 1, effect: this.launchEffect(gate, to) };
        gate.botBusyUntil = Game.time + 1;
        flight.effect.group.visible = this.world.visibleTo(bot);
        bot.cannonFlight = flight;
        this.botFlights.set(bot, flight);
        return true;
    }

    clearBotFlights() {
        for (const [bot, flight] of this.botFlights) {
            this.cannonEffects.dispose(flight.effect.group);
            bot.cannonFlight = null;
        }
        this.botFlights.clear();
    }

    tickBotFlights() {
        const W = this.world;
        for (const [bot, flight] of this.botFlights) {
            const age = Game.time - flight.start;
            const progress = clamp(age / flight.duration, 0, 1);
            if (!bot.dead && progress < 1) {
                this.cannonEffects.moveFlight(flight.effect, progress, age, flight.duration);
                const { x, z } = flight.effect.flare.position;
                bot.pos = W.from3D(x, z);
                flight.effect.group.visible = W.visibleTo(bot);
                continue;
            }
            this.cannonEffects.dispose(flight.effect.group);
            this.botFlights.delete(bot);
            bot.cannonFlight = null;
            if (bot.dead) continue;
            bot.pos = flight.to;
            bot.nextThink = Game.time;
            bot.kit.lastPos = { ...bot.pos };
            const level = (bot.level - 1) / 17;
            bot.cannonShield = { amount: 75 + 275 * level + .05 * bot.maxHp, end: Game.time + 5 };
            bot.cannonRelicUntil = Game.time + 2;
            this.cannonImpact(bot, bot.kit, bot.pos, level, flight.damageMult);
        }
    }

    stop(force = false) {
        const st = Game.st, cast = st.frostgate;
        if (!cast || !this.entries.includes(cast.gate)) return;
        if (cast.flight?.phase === 'cannon-flight' && !force) return;
        if (cast.flight) st.pos = Mode.clampToLane({ ...st.pos });
        if (this.aiming && !force) {
            cast.flight = null;
            cast.channelEnd = Game.time + .5;
        } else st.frostgate = null;
        if (cast.cameraMode) {
            this.world.engine.setCameraMode(cast.cameraMode);
            this.world.setCameraLock(cast.camLock);
            if (cast.camLock || cast.flight?.phase !== 'cannon-flight') this.world.centerCamera();
            delete cast.cameraMode;
        }
        this.faceIdle(cast.gate);
        this.play(cast.gate.actions, 'idle');
        this.clearEffects();
        this.cannonEffects.dispose(this.flightEffect?.group);
        this.flightEffect = null;
    }

    clearEffects() {
        this.aimBar.hidden = true;
        this.cannonEffects.dispose(this.effects);
        this.effects = null;
    }

    aimSurface(texture, innerRadius) {
        const geometry = texture ? new THREE.PlaneGeometry(2, 2, 24, 24) : new THREE.RingGeometry(innerRadius, 1, 128);
        return new THREE.Mesh(geometry.rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({
            map: texture, color: texture ? '#ffffff' : AIM_COLOR, transparent: true, depthWrite: false,
            blending: THREE.AdditiveBlending, toneMapped: false, side: THREE.DoubleSide,
        }));
    }

    updateAimBar(remaining, duration) {
        this.aimBar.style.setProperty('--aim-progress', `${clamp(remaining / duration, 0, 1) * 100}%`);
        const seconds = remaining.toFixed(1);
        if (this.aimTime.textContent !== seconds) this.aimTime.textContent = seconds;
    }

    showAim(gate) {
        const marker = this.aimSurface(this.impactTexture, .98);
        marker.scale.set(CANNON_RADIUS, 1, CANNON_RADIUS);
        marker.visible = false;
        const rangeRing = new THREE.Group();
        const tint = new THREE.Mesh(new THREE.CircleGeometry(1, 192).rotateX(-Math.PI / 2),
            new THREE.MeshBasicMaterial({ color: AIM_COLOR, transparent: true, opacity: .04, depthWrite: false, toneMapped: false }));
        const innerEdge = new THREE.Mesh(new THREE.RingGeometry(.997, .999, 192).rotateX(-Math.PI / 2),
            new THREE.MeshBasicMaterial({ color: AIM_COLOR, transparent: true, opacity: .52, depthWrite: false, toneMapped: false }));
        const outerEdge = new THREE.Mesh(new THREE.RingGeometry(.999, 1, 192).rotateX(-Math.PI / 2),
            new THREE.MeshBasicMaterial({ color: '#dcffff', transparent: true, opacity: .94, depthWrite: false, toneMapped: false }));
        rangeRing.add(tint, innerEdge, outerEdge);
        rangeRing.position.copy(this.world.to3D(gate.x, gate.y, 50));
        const range = this.range(gate);
        rangeRing.scale.set(range, 1, range);
        this.effects = new THREE.Group();
        this.effects.add(marker, rangeRing);
        this.world.engine.groups.gameplay.add(this.effects);
        Chat.sys('Đại bác đã sẵn sàng. Nhấp trái trên cầu hoặc bản đồ nhỏ để chọn điểm đáp.');
    }

    tick(hovered, mouse) {
        this.refreshFlower();
        this.tickBotFlights();
        const st = Game.st, cast = st.frostgate, t = Game.time, W = this.world;
        for (const gate of this.entries) {
            gate.outline.visible = hovered === gate;
            gate.glow.material.opacity = gate === hovered ? 1 : .23 + .12 * Math.sin(t * 4);
        }
        if (!cast) return;
        if (st.dead) { this.stop(true); return; }
        const { gate, flight } = cast;
        if (!flight) {
            if (cast.channelEnd !== undefined) {
                if (t >= cast.channelEnd) this.stop(true);
                return;
            }
            if (dist(st.pos, gate) > CANNON_ENTRY_RANGE || W.kit?.locked() || W.playerUnit?.airUntil > t) return;
            this.enter(gate);
            return;
        }
        if (this.aiming) {
            if (t >= flight.until) { this.stop(); return; }
            const [marker, rangeRing] = this.effects.children;
            const range = this.range(gate);
            const aim = mouse && this.aimAt(gate, mouse, range);
            rangeRing.scale.set(range, 1, range);
            this.updateAimBar(flight.until - t, flight.duration);
            marker.visible = Boolean(aim);
            if (aim) {
                const point = aim.landing || aim.point;
                const position = W.to3D(point.x, point.y);
                const terrain = W.engine.terrainHeight;
                const height = terrain.sample(position.x, position.z) ?? position.y;
                if (marker.position.x !== position.x || marker.position.z !== position.z) {
                    terrain.projectDecal(marker.geometry, position.x, position.z, CANNON_RADIUS, height);
                }
                marker.position.set(position.x, height + 14, position.z);
                marker.material.opacity = aim.landing ? 1 : .42;
                this.face(gate, point);
            }
            return;
        }
        const { to, start, duration } = flight;
        const progress = clamp((t - start) / duration, 0, 1);
        this.cannonEffects.moveFlight(this.flightEffect, progress, t - start, duration);
        const { x, z } = this.flightEffect.flare.position;
        st.pos = W.from3D(x, z);
        if (progress === 1) { st.pos = { ...to }; this.land(flight.damageMult); }
    }

    land(damageMult) {
        const W = this.world, st = Game.st, point = st.pos;
        this.cannonEffects.leaveSmoke(this.flightEffect);
        this.stop(true);
        this.landedAt = Game.time;
        const level = (st.level - 1) / 17;
        st.cannonShield = { amount: 75 + 275 * level + .05 * Game.s.hp, end: Game.time + 5 };
        st.cannonRelicUntil = Game.time + 2;
        this.cannonImpact(W.playerUnit, W.kit, point, level, damageMult);
    }

    cannonImpact(source, kit, point, level, damageMult) {
        const W = this.world;
        const impact = W.actorPosition(point.x, point.y);
        impact.y += 22;
        if (W.visibleTo(source)) this.cannonEffects.burst(impact, true);
        Sfx.play('cannon', point, source.team);
        for (const unit of W.hitList(source.team)) {
            if (dist(unit, point) > CANNON_RADIUS + unit.r) continue;
            W.dealDamage(source, unit, (120 + 340 * level) * damageMult, 'magic', false, true, { onHit: false });
            if (unit.alive) kit?.knockUp(unit, 1.25, 190);
        }
    }

    grantFlowerShield(st, maxHp) {
        const layers = st.bilgewaterShields ||= [];
        const end = Game.time + FLOWER_SHIELD_DURATION;
        let shield = layers.find(layer => layer.flower);
        if (!shield) {
            shield = { flower: true, amount: 0, end, decay: 0 };
            layers.push(shield);
        }
        const remaining = shield.end > Game.time ? shield.amount : 0;
        shield.amount = Math.min(maxHp * .36, remaining + maxHp * .12);
        shield.end = end;
        shield.decay = shield.amount / FLOWER_SHIELD_DURATION;
    }

    flowerAt(point) {
        const flower = this.flower;
        return flower?.alive && dist(flower, point) <= flower.r + 45 && this.world.visibleTo(flower) ? flower : null;
    }

    play(actions, clip) {
        const action = actions[clip];
        if (!action) return;
        for (const control of Object.values(actions)) control.stop();
        action.reset();
        if (clip !== 'idle') {
            action.setLoop(THREE.LoopOnce, 1);
            action.clampWhenFinished = true;
        }
        action.play();
    }

    refreshFlower() {
        const f = this.flower;
        if (!f) return;
        if (!Online.guest && !f.alive && Game.time >= f.readyAt) {
            f.alive = true;
            f.hp = FLOWER_HITS;
            f.idleAt = 0;
            this.updateFlowerHits();
            this.play(f.actions, 'idle');
        } else if (f.alive && f.idleAt && Game.time >= f.idleAt) {
            f.idleAt = 0;
            this.play(f.actions, 'idle');
        }
        f.mesh.visible = (f.alive || Game.time < f.readyAt - FLOWER_RESPAWN + .7) && this.world.visibleTo(f);
    }

    updateFlowerHits() {
        const f = this.flower;
        f.mesh.geometry.setDrawRange(0, f.drawCounts[f.hp]);
        f.bar.setAttribute('aria-valuenow', f.hp);
        [...f.bar.children].forEach((segment, i) => segment.classList.toggle('spent', i >= f.hp));
    }

    applyFlowerSnapshot(row) {
        const f = this.flower;
        if (!f || !row) return;
        const [hp, alive, readyAt, idleAt] = row;
        if (alive !== f.alive || hp !== f.hp) {
            this.play(f.actions, !alive ? 'death' : hp < f.hp ? 'attack' : 'idle');
            f.hp = hp;
            this.updateFlowerHits();
        }
        Object.assign(f, { alive, readyAt, idleAt });
    }

    placeBar() {
        const f = this.flower;
        if (!f) return;
        const { x, y, z } = f.mesh.position;
        const p = this.world.engine.projectToScreen(x, y + 155, z);
        f.bar.hidden = !f.alive || !f.mesh.visible || !p.visible;
        if (f.bar.hidden) return;
        f.bar.style.transform = `translate3d(${p.x}px,${p.y}px,0) translate(-50%,-100%)`;
    }

    hitFlower(flower, bot = null) {
        if (flower !== this.flower || !flower?.alive || (bot ? !bot.alive : Game.st.dead)) return 0;
        const st = bot || Game.st;
        const { hp: maxHp, mp: maxResource } = bot?.s || Game.s;
        flower.hp--;
        this.updateFlowerHits();
        Game.restoreHealth(st, maxHp * .06);
        if (bot?.rival) bot.flowerHealAt = Game.time;
        if (st.resource === 'mana') st.mp = Math.min(maxResource, st.mp + maxResource * .15);
        else if (st.resource === 'energy') st.mp = Math.min(maxResource, st.mp + 10);
        this.grantFlowerShield(st, maxHp);
        for (const key of ['Q', 'W', 'E', 'R']) {
            const cd = st.cds[key];
            if (bot) {
                if (cd > Game.time) st.cds[key] = Math.max(Game.time, cd - (bot.cdTotals[key] || 0) * .08);
            } else if (cd && cd.end > Game.time) cd.end = Math.max(Game.time, cd.end - cd.total * .08);
        }
        this.world.fx({ type: 'flash', x: flower.x, y: flower.y, r: 116, dur: .35, color: '#e9d652' });
        if (!flower.hp) {
            flower.alive = false;
            flower.readyAt = Game.time + FLOWER_RESPAWN;
            if (st.target === flower) st.target = null;
            this.play(flower.actions, 'death');
        } else {
            this.play(flower.actions, 'attack');
            flower.idleAt = Game.time + (flower.actions.attack?.getClip().duration ?? .35);
        }
        HUD.dirty = true;
        return 1;
    }

    drawMinimap(c, toMap, sx, sz) {
        const flower = this.flower;
        if (flower) {
            const [x, y] = toMap(flower.x, flower.y);
            c.fillStyle = flower.alive ? '#e5dc54' : '#82774d';
            c.beginPath(); c.arc(x, y, 7, 0, Math.PI * 2); c.fill();
        }
        for (const gate of this.entries) {
            const [x, y] = toMap(gate.x, gate.y);
            c.fillStyle = gate.team === 'order' ? '#ebc47c' : '#c67152';
            c.beginPath(); c.arc(x, y, 7, 0, Math.PI * 2); c.fill();
        }
        if (this.aiming) {
            const { gate } = Game.st.frostgate;
            const [x, y] = toMap(gate.x, gate.y), range = this.range(gate);
            c.strokeStyle = AIM_COLOR; c.lineWidth = 2.5;
            c.beginPath(); c.ellipse(x, y, range * sx, range * sz, 0, 0, Math.PI * 2); c.stroke();
        }
    }
}
