import * as THREE from './three.js';
import { energyGlow, energyStreak } from './EnergyGlow.js';

const SKIN = 'assets/characters/ha_hexgate/skins/base/ha_hexgate.skn';
const CHANNEL = .75;
const USE_RANGE = 145;
const COOLDOWN = 15;
const LAND_RANGE = 340;
const LAND_TIME = .2;

function glowMaterial(color) {
    return new THREE.MeshBasicMaterial({
        color, transparent: true, depthWrite: false,
        side: THREE.DoubleSide, blending: THREE.AdditiveBlending,
    });
}

function groundRing(color, radius, width) {
    return new THREE.Mesh(
        new THREE.RingGeometry(radius - width, radius, 48).rotateX(-Math.PI / 2),
        glowMaterial(color),
    );
}

function disposeEffect(effect) {
    if (!effect) return;
    effect.removeFromParent();
    effect.traverse(mesh => {
        mesh.geometry?.dispose();
        mesh.material?.dispose();
    });
}

export class Frostgates {
    constructor(world) {
        this.world = world;
        this.entries = [];
        this.travel = null;
        this.arrival = null;
    }

    async load(definitions) {
        const W = this.world, engine = W.engine;
        this.clearEffects();
        this.entries.forEach(({ glow, pulses, energy, rune, beams }) => {
            glow.geometry.dispose();
            rune.geometry.dispose();
            pulses.forEach(disposeEffect);
            beams.forEach(disposeEffect);
            for (const sprite of energy.children) sprite.material.dispose();
        });
        this.entries = [];
        if (!definitions?.length) return;
        const inner = await engine.fetchParsedSkn(SKIN);
        const glowMap = await engine.loadRiotTexture('0xb79c7e0e92a599e9');
        for (const entry of definitions) {
            const { mesh } = await engine.spawnEntity({
                ...entry, skn: SKIN, texture: '0x9c0120d2f979dbc4',
                skl: 'assets/characters/ha_hexgate/skins/base/ha_hexgate.skl',
                anm_idle: '0xa699492806b44fe2',
                submeshFilter: ['OuterGate'],
            }, engine.groups.frostgates);
            const color = entry.team === 'order' ? 0x69edff : 0xff7b9e;
            const material = new THREE.MeshBasicMaterial({
                color, map: glowMap, transparent: true, opacity: .9, depthWrite: false,
                side: THREE.DoubleSide, blending: THREE.AdditiveBlending,
            });
            const addLayer = (geometry, mat) => {
                const layer = mesh.isSkinnedMesh ? new THREE.SkinnedMesh(geometry, mat) : new THREE.Mesh(geometry, mat);
                if (mesh.isSkinnedMesh) {
                    layer.bind(mesh.skeleton, mesh.bindMatrix);
                    layer.frustumCulled = false;
                }
                mesh.add(layer);
                return layer;
            };
            const glow = addLayer(engine.createBufferGeometryFromSkn(inner, ['CenterGate', 'InnerGate'], mesh.userData.skinIndices), material);
            engine.allMaterials.push(material);
            const gate = { ...entry, ...W.from3D(entry.position[0], entry.position[2]), mesh, glow, color };
            if (gate.end === 'base') {
                const rim = glowMaterial(color);
                rim.side = THREE.BackSide;
                rim.opacity = .8;
                rim.onBeforeCompile = shader => {
                    shader.vertexShader = shader.vertexShader.replace('#include <begin_vertex>',
                        '#include <begin_vertex>\ntransformed += normal * 5.0;');
                };
                gate.rim = addLayer(mesh.geometry, rim);
                gate.rim.visible = false;
                engine.allMaterials.push(rim);
            }
            const energy = new THREE.Group();
            const socket = mesh.skeleton?.getBoneByName('Buffbone_Cstm_PortalFX');
            if (!socket) energy.position.y = 130;
            (socket || mesh).add(energy);
            energy.add(energyGlow(color), ...Array.from({ length: 7 }, () => energyGlow(color)));
            gate.energy = energy;
            const entrance = gate.end === 'base';
            const runeMat = glowMaterial(color);
            gate.rune = new THREE.Mesh(engine.createBufferGeometryFromSkn(inner, [entrance ? 'Outgoing' : 'Incoming']), runeMat);
            gate.rune.position.y = 4;
            mesh.add(gate.rune);
            engine.allMaterials.push(runeMat);

            const direction = entrance ? -1 : 1;
            gate.beams = [-1, 1].map((side, i) => {
                const beam = new THREE.Mesh(new THREE.PlaneGeometry(124 + i * 32, 28 - i * 8), energyStreak(color));
                beam.rotation.set(-Math.PI / 2, 0, direction * (.5 * Math.PI + side * .17));
                beam.position.set(side * 27, 7 + i, direction * (60 + i * 18));
                mesh.add(beam);
                return beam;
            });
            gate.pulses = [groundRing(color, 112, 4), groundRing(color, 112, 3)];
            for (const pulse of gate.pulses) {
                pulse.position.copy(W.to3D(gate.x, gate.y, 12));
                engine.groups.frostgates.add(pulse);
            }
            this.entries.push(gate);
        }
        this.refresh();
    }

    exit(team) {
        const outer = this.world.structures.find(s => s.team === team && /_turret_outer$/.test(s.id));
        return this.entries.find(g => g.team === team && g.end === (outer?.alive ? 'outer' : 'inhib'));
    }

    active(gate) {
        return gate.end === 'base' || this.exit(gate.team) === gate || Game.st.frostgate?.flight?.exit === gate;
    }

    canEnter(gate) {
        return !this.world.engine.isSwitchingMap && gate.end === 'base'
            && this.entries.includes(gate) && !!this.exit(gate.team)
            && (Game.st.frostgateReady?.[gate.team] ?? 0) <= Game.time;
    }

    pick(clientX, clientY, ground, approximate = false) {
        if (this.world.engine.isSwitchingMap) return;
        const entrances = this.entries.filter(g => this.canEnter(g));
        const hit = entrances.find(g => dist(g, ground) <= (approximate ? 160 : 115));
        if (hit || !entrances.length) return hit;
        const { engine } = this.world;
        if (approximate) {
            const mesh = engine.pickBoundingMesh(clientX, clientY, entrances.map(g => g.mesh));
            return entrances.find(g => g.mesh === mesh);
        }
        engine.pointerRay(clientX, clientY);
        const object = engine.raycaster.intersectObjects(entrances.map(g => g.mesh), false)[0]?.object;
        return entrances.find(g => g.mesh === object);
    }

    request(gate) {
        const st = Game.st;
        if (st.dead || st.frostgate?.flight || Game.result || !this.canEnter(gate)) return false;
        if (st.frostgate?.gate === gate) return true;
        Game.cancelRecall();
        st.target = null;
        st.dest = Mode.clampToLane({ x: gate.x, y: gate.y });
        st.frostgate = { gate };
        return true;
    }

    aim(point, button = 2) {
        if (button !== 2) return;
        const flight = Game.st.frostgate?.flight;
        if (!flight || flight.land || dist(point, flight.to) > LAND_RANGE) return;
        const landing = Mode.clampToLane({ ...point });
        if (dist(landing, point) > 45 || dist(landing, flight.to) > LAND_RANGE) return;
        flight.aim = landing;
    }

    stop(interruptFlight = false) {
        const st = Game.st;
        if (interruptFlight) this.clearEffects();
        if (!st.frostgate || (st.frostgate.flight && !interruptFlight)) return;
        if (st.frostgate.flight) st.pos = Mode.clampToLane({ ...st.pos });
        st.frostgate = null;
    }

    clearEffects() {
        disposeEffect(this.travel);
        disposeEffect(this.arrival?.ring);
        this.travel = this.arrival = null;
    }

    refresh(hovered) {
        const cast = Game.st.frostgate;
        const t = Game.time;
        for (const gate of this.entries) {
            const visible = this.active(gate);
            const charge = cast?.gate === gate && cast.channelEnd !== undefined && !cast.flight
                ? clamp(1 - (cast.channelEnd - t) / CHANNEL, 0, 1) : 0;
            const highlight = visible && hovered === gate;
            gate.mesh.visible = visible;
            if (gate.rim) gate.rim.visible = highlight;
            gate.glow.material.opacity = Math.min(1, .67 + .16 * Math.sin(t * 5) + charge * .35 + (highlight ? .25 : 0));
            const [core, ...sparks] = gate.energy.children;
            core.scale.set(136 + charge * 85, 200 + charge * 100, 1);
            core.material.opacity = .58 + .13 * Math.sin(t * 5) + charge * .27;
            sparks.forEach((spark, i) => {
                const phase = (t * .9 + i / sparks.length) % 1;
                const angle = (t * 2.25 + i * Math.PI * 2 / sparks.length);
                spark.position.set(Math.cos(angle) * 77, Math.sin(angle) * 83, 28 * phase);
                spark.scale.setScalar(17 + 12 * charge);
                spark.material.opacity = (.44 + charge * .4) * Math.sin(phase * Math.PI);
            });
            gate.rune.material.opacity = .26 + .11 * Math.sin(t * 4) + .28 * charge + (highlight ? .13 : 0);
            gate.beams.forEach((beam, i) => {
                const wave = .5 + .5 * Math.sin(t * 6 - i * 1.3);
                const length = .8 + wave * .25 + charge * .35;
                beam.scale.x = length;
                beam.material.opacity = .15 + wave * .24 + charge * .21;
            });
            gate.pulses.forEach((pulse, index) => {
                const phase = (t * .85 + index / 2) % 1;
                pulse.visible = visible;
                pulse.scale.setScalar(.72 + phase * .68 + charge * .32);
                pulse.material.opacity = (1 - phase) * (.11 + .66 * charge + (highlight ? .3 : 0));
            });
        }
        if (this.arrival) {
            const { ring, start } = this.arrival;
            const p = (t - start) / .5;
            ring.scale.setScalar(.55 + p * 1.6);
            ring.material.opacity = .8 * (1 - p);
            if (p >= 1) {
                disposeEffect(ring);
                this.arrival = null;
            }
        }
    }

    flightPoint(flight, p) {
        const { from, to } = flight;
        return this.world.to3D(from.x + (to.x - from.x) * p, from.y + (to.y - from.y) * p,
            100 + Math.sin(Math.PI * p) * 240);
    }

    finish(gate, st) {
        this.stop(true);
        const ring = groundRing(gate.color, 156, 9);
        ring.position.copy(this.world.to3D(st.pos.x, st.pos.y, 16));
        this.world.engine.groups.gameplay.add(ring);
        this.arrival = { ring, start: Game.time };
        Mayhem.onMobility(st);
    }

    tick(hovered) {
        const W = this.world, st = Game.st, cast = st.frostgate;
        this.refresh(hovered);
        if (!cast) return;
        if (st.dead) { this.stop(true); return; }
        const gate = cast.gate;
        if (cast.flight) {
            const flight = cast.flight;
            const { from, to, start, duration, land } = flight;
            if (land) {
                const p = clamp((Game.time - land.start) / LAND_TIME, 0, 1);
                st.pos = { x: to.x + (land.point.x - to.x) * p, y: to.y + (land.point.y - to.y) * p };
                this.travel.children[0].position.copy(W.to3D(st.pos.x, st.pos.y, 100 - p * 80));
                if (p >= 1) this.finish(gate, st);
                return;
            }
            const progress = clamp((Game.time - start) / duration, 0, 1);
            const t = progress * progress * (3 - 2 * progress);
            st.pos = { x: from.x + (to.x - from.x) * t, y: from.y + (to.y - from.y) * t };
            this.travel.children.forEach((mesh, i) => {
                mesh.visible = i === 0 || (t > i * .013 && progress < 1);
                mesh.position.copy(this.flightPoint(flight, Math.max(0, t - i * .013)));
                mesh.material.opacity = i === 0 ? 1 : .67 * (1 - i / this.travel.children.length);
            });
            if (progress >= 1) {
                const aim = flight.aim && Mode.clampToLane({ ...flight.aim });
                if (aim && dist(aim, to) <= LAND_RANGE && dist(aim, to) > 15) {
                    flight.land = { point: aim, start: Game.time };
                } else {
                    this.finish(gate, st);
                }
            }
            return;
        }
        if (!this.canEnter(gate) || W.playerUnit?.airUntil > Game.time) { this.stop(); return; }
        if (dist(st.pos, gate) > USE_RANGE || W.kit?.locked()) {
            if (cast.channelEnd !== undefined || !st.dest) this.stop();
            return;
        }
        if (cast.channelEnd === undefined) {
            st.dest = null;
            cast.channelEnd = Game.time + CHANNEL;
            return;
        }
        if (Game.time < cast.channelEnd) return;
        const exit = this.exit(gate.team);
        const to = Mode.clampToLane({ x: exit.x, y: exit.y });
        const from = { ...st.pos };
        cast.flight = { from, to, exit, start: Game.time, duration: clamp(dist(from, to) / 3400, .45, 1.6) };
        (st.frostgateReady ||= {})[gate.team] = Game.time + COOLDOWN;
        this.travel = new THREE.Group();
        for (let i = 0; i < 13; i++) {
            const mesh = new THREE.Mesh(new THREE.SphereGeometry(40 - i * 2.4, 16, 10),
                glowMaterial(i === 0 ? 0xe4faff : gate.color));
            mesh.visible = i === 0;
            mesh.position.copy(this.flightPoint(cast.flight, 0));
            this.travel.add(mesh);
        }
        W.engine.groups.gameplay.add(this.travel);
    }
}
