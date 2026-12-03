'use strict';

/**
 * headless-stubs.js
 * Các module thay thế siêu nhẹ cho lớp hiển thị 3D / parser binary trên Dedicated Server:
 *  - SknParser / SklParser / AnmParser (trả về thời lượng clip thật từ clip-durations.json)
 *  - HeadlessMapEngine (tải manifest_<map>.json thật, xây mapBounds, terrainHeight, cấu trúc, lính)
 *  - Stub không tốn CPU/GPU cho SorakaFx, LeblancFx, LeeSinFx, AugmentVfx, StructureEffects, HealthRelics, ...
 */

function createHeadlessStubs(THREE, TerrainHeightClass, clipDurations, getOnline, getWorld, getFetch) {
    const GROUND_Y = -188;

    const SknParser = {
        parse() {
            return {
                submeshes: [],
                positions: new Float32Array(0),
                normals: new Float32Array(0),
                uvs: new Float32Array(0),
                indices: new Uint16Array(0),
                skinIndices: new Uint16Array(0),
                skinWeights: new Float32Array(0),
            };
        },
    };

    const SklParser = {
        parse() {
            return { joints: [], jointsByHash: new Map() };
        },
        buildThreeSkeleton() {
            const root = new THREE.Bone('Root');
            return {
                skeleton: new THREE.Skeleton([root]),
                rootBones: [root],
                remappedIndices: new Uint16Array(0),
            };
        },
    };

    const makeDummyTracks = dur => [
        new THREE.VectorKeyframeTrack('Root.position', new Float32Array([0, dur]), new Float32Array([0, 0, 0, 0, 0, 0])),
    ];

    const AnmParser = {
        parseToThreeClip(_buf, _skl, clipName = 'anim') {
            let dur = clipDurations?.[clipName];
            if (!Number.isFinite(dur) || dur <= 0) {
                const shortName = String(clipName).split('@')[0];
                dur = clipDurations?.[`minion_${shortName}`] || 1.0;
            }
            return new THREE.AnimationClip(clipName, dur, makeDummyTracks(dur));
        },
    };

    class HeadlessMapEngine {
        constructor(_viewport, apiUrl = 'api/map.php') {
            this.apiUrl = apiUrl;
            this.currentMapId = 'bilgewater';
            this.manifest = null;
            this.terrainHeight = new TerrainHeightClass(GROUND_Y);
            this.mapBounds = { minX: -500, maxX: 13300, minZ: -500, maxZ: 13300 };
            this.performanceMode = true;
            this.skipStaticMinions = true;
            this.isSwitchingMap = false;
            this.cameraMode = 'moba';
            this.followsChampion = false;
            this.screenXSign = 1;
            this.isMobile = false;
            this.viewFacing = 0;
            this.viewportWidth = 1280;
            this.viewportHeight = 720;
            this.canvasRect = { left: 0, top: 0, width: 1280, height: 720 };
            this.visionCanvas = null;
            this.allMaterials = [];
            this.raycaster = { setFromCamera() {}, intersectObjects: () => [] };
            this.poroAgents = [];
            this.minionTemplates = new Map();
            const baseGroups = {
                gameplay: new THREE.Group(),
                map: new THREE.Group(),
                structures: new THREE.Group(),
                turrets: new THREE.Group(),
                shopkeepers: new THREE.Group(),
                minions: new THREE.Group(),
                poros: new THREE.Group(),
                frostgates: new THREE.Group(),
                bilgewater: new THREE.Group(),
                effects: new THREE.Group(),
                lane: new THREE.Group(),
            };
            this.groups = new Proxy(baseGroups, {
                get(t, k) {
                    if (typeof k === 'string' && !(k in t)) t[k] = new THREE.Group();
                    return t[k];
                },
            });
            this.camera = {
                position: new THREE.Vector3(6400, 1200, 6400),
                matrixWorld: new THREE.Matrix4(),
                projectionMatrix: new THREE.Matrix4(),
            };
            this.controls = { target: new THREE.Vector3(6400, GROUND_Y, 6400) };
            this.renderer = {
                domElement: {
                    dataset: {},
                    addEventListener() {},
                    getBoundingClientRect: () => ({ left: 0, top: 0, width: 1280, height: 720 }),
                },
                getPixelRatio: () => 1,
                setPixelRatio() {},
            };
        }

        async loadMap(mapId) {
            this.currentMapId = mapId;
            const fetchFn = getFetch ? getFetch() : fetch;
            const res = await fetchFn(`${this.apiUrl}?action=manifest&map=${encodeURIComponent(mapId)}`);
            this.manifest = await res.json();
            if (this.manifest?.minimap?.bounds) {
                this.mapBounds = this.manifest.minimap.bounds;
            }
            this.terrainHeight.clear();
            this.poroAgents = (this.manifest?.entities?.poros || []).map(p => {
                const mesh = new THREE.Group();
                const pos = p.position || [6400, GROUND_Y, 6400];
                const scale = Number.isFinite(p.scale) && p.scale > 0 ? p.scale : 0.28;
                mesh.position.set(pos[0], pos[1], pos[2]);
                mesh.rotation.y = p.rotationY || 0;
                mesh.scale.setScalar(scale);
                const home = new THREE.Vector3(pos[0], pos[1], pos[2]);
                return {
                    mesh,
                    baseX: pos[0],
                    baseZ: pos[2],
                    home,
                    target: home.clone(),
                    speed: 95 + Math.random() * 55,
                    waitTimer: 0.8 + Math.random() * 2.5,
                    wanderRadius: 280 + Math.random() * 180,
                    activeClip: 'idle',
                };
            });
            return this.manifest;
        }

        createBufferGeometryFromSkn() {
            const g = new THREE.BufferGeometry();
            g.boundingBox = new THREE.Box3(new THREE.Vector3(-40, 0, -40), new THREE.Vector3(40, 190, 40));
            g.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 95, 0), 110);
            return g;
        }

        loadMinionTemplate(def) {
            const key = `${def.skn || ''}|${def.texture || ''}|${def.anm_attack || ''}`;
            if (this.minionTemplates.has(key)) return this.minionTemplates.get(key);
            const clips = {};
            for (const n of ['idle', 'run', 'attack', 'death']) {
                const dur = clipDurations?.[`minion_${n}`] || (n === 'attack' ? 1.0 : n === 'death' ? 1.2 : 0.8);
                clips[n] = new THREE.AnimationClip(`minion_${n}`, dur, makeDummyTracks(dur));
            }
            const tpl = {
                def,
                skn: SknParser.parse(),
                skl: SklParser.parse(),
                tex: null,
                geometry: this.createBufferGeometryFromSkn(),
                clips,
            };
            const p = Promise.resolve(tpl);
            this.minionTemplates.set(key, p);
            return p;
        }

        createMinionInstance(tpl) {
            const mat = new THREE.MeshStandardMaterial();
            const fadeMaterial = mat.clone();
            const mesh = new THREE.SkinnedMesh(tpl.geometry, mat);
            const mixer = new THREE.AnimationMixer(mesh);
            const actions = {};
            for (const [n, clip] of Object.entries(tpl.clips || {})) {
                actions[n] = mixer.clipAction(clip);
            }
            if (actions.death) { actions.death.setLoop(THREE.LoopOnce, 1); actions.death.clampWhenFinished = true; }
            this.groups.lane.add(mesh);
            return { mesh, mixer, actions, material: mat, fadeMaterial };
        }

        playEntityClip(agent, clipName) {
            if (!agent.actions || agent.activeClip === clipName) return;
            const nextAction = agent.actions[clipName];
            if (!nextAction) return;
            const prevAction = agent.actions[agent.activeClip];
            if (prevAction && prevAction !== nextAction) prevAction.fadeOut(0.2);
            nextAction.reset().fadeIn(0.2).play();
            agent.activeClip = clipName;
        }

        setStructureState() {}
        setPerformanceMode() {}
        setLightmaps() {}
        setEnvironmentQuality() {}
        setTextureQuality() {}
        setAmbientEntities() {}
        setBrightness() {}
        setWeather() {}
        setCameraMode() {}
        setCameraTarget() {}
        aimChampionCamera() {}
        zoomBy() {}
        updateVision() {}
        brushMask() {}
        highlightShopkeeper() {}
        inView() { return true; }
        async fetchParsedSkn() { return SknParser.parse(); }
        async loadRiotTexture() { return new THREE.Texture(); }
        async spawnEntity(ent, targetGroup) {
            const mesh = new THREE.SkinnedMesh(this.createBufferGeometryFromSkn(), new THREE.MeshStandardMaterial());
            const root = new THREE.Bone('Root');
            const firePoint = new THREE.Bone('FirePoint');
            firePoint.position.set(0, 120, 80);
            mesh.add(root, firePoint);
            mesh.bind(new THREE.Skeleton([root, firePoint]));
            if (Array.isArray(ent?.position)) mesh.position.fromArray(ent.position);
            if (Number.isFinite(ent?.rotationY)) mesh.rotation.y = ent.rotationY;
            if (Number.isFinite(ent?.scale)) mesh.scale.setScalar(ent.scale);
            const mixer = new THREE.AnimationMixer(mesh);
            const actions = {};
            for (const n of ['idle', 'run', 'attack', 'death']) {
                actions[n] = mixer.clipAction(new THREE.AnimationClip(`ent_${n}`, 0.8, []));
            }
            mesh.userData = { id: ent?.id || '', mixer, actions };
            if (targetGroup?.add) targetGroup.add(mesh);
            return { mesh, mixer, actions };
        }
        structureMeshes() { return []; }
        structureRadius() { return 0; }
        pickBoundingMesh() { return null; }
        pickStructureBounds() { return null; }
        pointerRay() { return null; }
        projectToScreen() { return { x: -999, y: -999, visible: false }; }
        raycastGround() { return null; }
        raycastShopkeeper() { return null; }
        raycastStructure() { return null; }
        rotateFreeCamera() {}
        resize() {}
        update(dt) {
            if (!Number.isFinite(dt) || dt <= 0) return;
            if (this.groups.poros.visible) {
                for (const p of this.poroAgents) {
                    if (p.waitTimer > 0) {
                        p.waitTimer -= dt;
                        p.activeClip = 'idle';
                        if (p.waitTimer <= 0) {
                            const angle = Math.random() * Math.PI * 2;
                            const d = 90 + Math.random() * p.wanderRadius;
                            p.target.set(p.home.x + Math.cos(angle) * d, p.home.y, p.home.z + Math.sin(angle) * d);
                        }
                    } else {
                        const dx = p.target.x - p.mesh.position.x;
                        const dz = p.target.z - p.mesh.position.z;
                        const d = Math.hypot(dx, dz);
                        if (d < 14) {
                            p.waitTimer = 1.8 + Math.random() * 2.8;
                            p.activeClip = 'idle';
                        } else {
                            p.activeClip = 'run';
                            const step = Math.min(d, p.speed * dt);
                            p.mesh.position.x += (dx / d) * step;
                            p.mesh.position.z += (dz / d) * step;
                            p.mesh.rotation.y = Math.atan2(dx, dz);
                        }
                    }
                }
            }
        }
        render() {}
    }

    const SUMMONER_RANGE = { SummonerFlash: 400, SummonerSnowball: 1600, SummonerMark: 1600 };

    class AbilityRange {
        constructor() { this.group = new THREE.Group(); this.group.visible = false; }
        update() {}
        clear() {}
    }

    class AugmentVfx {
        add() {}
        spawn() {}
        cancel() {}
        update() {}
        renderRealms() {}
        clear() {}
    }

    class AugmentPresence {
        render() {}
        clear() {}
    }
    const augmentPresenceStyle = () => null;

    class StructureEffects {
        rebuild() {}
        setHover() {}
        pulse() {}
        muzzle() { return null; }
        collapse() { return null; }
        updateCollapse() {}
        releaseCollapse() {}
        update() {}
        clear() {}
    }

    class HealthRelics {
        async load() {}
        update() {}
        clear() {}
    }

    class MasteryEmote {
        async preload() {}
        show() {}
        update() {}
        clear() {}
    }

    class PracticeTargets {
        constructor() { this.list = []; }
        update() {}
        render() {}
        clear() {}
    }

    class CannonEffects {
        constructor() { this.unitShields = new Map(); }
        flight(start, end, _landing, _radius, peak = 400) {
            const flare = new THREE.Group();
            if (start) flare.position.copy(start);
            return {
                start: start ? start.clone() : new THREE.Vector3(),
                end: end ? end.clone() : new THREE.Vector3(),
                peak: Number.isFinite(peak) ? peak : 400,
                group: new THREE.Group(),
                shell: new THREE.Group(),
                flare,
                smoke: [],
            };
        }
        createFlight(start, end, landing, radius, peak) { return this.flight(start, end, landing, radius, peak); }
        moveFlight(fx, progress) {
            if (!fx?.flare) return;
            const p = Math.max(0, Math.min(1, progress || 0));
            fx.flare.position.lerpVectors(fx.start, fx.end, p);
            fx.flare.position.y += 4 * p * (1 - p) * (fx.peak || 0);
        }
        createShield() { return new THREE.Group(); }
        placeShield() {}
        leaveSmoke() {}
        burst() {}
        dispose() {}
        update() {}
        clear() { this.unitShields.clear(); }
    }

    const energyGlow = () => new THREE.Sprite();
    const energyStreak = () => new THREE.MeshBasicMaterial();
    const energyArc = () => new THREE.Group();

    const ChampAudio = {
        async preload() {},
        has() { return true; },
        update() {},
        stopOwner() {},
        playSynth(event, opts = {}) {
            const Online = getOnline();
            const W = getWorld();
            if (Online?.inMatch && Online.started && W) {
                W.onlineGameSound?.(event, opts.pos || { x: 6400, y: 6400 }, true);
            }
            return { stop() {} };
        },
        play(champ, event, opts = {}) {
            const Online = getOnline();
            const W = getWorld();
            if (Online?.inMatch && Online.started && W && champ === 'game') {
                W.onlineGameSound?.(event, opts.pos || { x: 6400, y: 6400 }, false);
            }
            return { stop() {} };
        },
    };

    const dummyFxHandle = () => ({
        mesh: new THREE.Group(),
        group: new THREE.Group(),
        dead: false,
        remove() { this.dead = true; },
        dispose() { this.dead = true; },
        stop() { this.dead = true; },
    });

    class NoopChampFx {
        constructor() { this.list = []; }
        attachPrestige() {}
        detachPrestige() {}
        updatePrestige() {}
        attachAura() {}
        detachAura() {}
        updateAura() {}
        show() { return dummyFxHandle(); }
        spawnMark() { return dummyFxHandle(); }
        spawnPadRune() { return dummyFxHandle(); }
        spawnTether() { return dummyFxHandle(); }
        spawnChainMissile() { return dummyFxHandle(); }
        decal() { return new THREE.Mesh(); }
        mesh() { return new THREE.Mesh(); }
        sprite() { return new THREE.Sprite(); }
        texture() { return new THREE.Texture(); }
        update() {}
        clear() { this.list.length = 0; }
        dispose() { this.list.length = 0; }
    }

    const noopTex = () => new THREE.Texture();

    return {
        GROUND_Y,
        Map3DEngine: HeadlessMapEngine,
        SknParser,
        SklParser,
        AnmParser,
        SUMMONER_RANGE,
        AbilityRange,
        AugmentVfx,
        AugmentPresence,
        augmentPresenceStyle,
        StructureEffects,
        HealthRelics,
        MasteryEmote,
        PracticeTargets,
        CannonEffects,
        energyGlow,
        energyStreak,
        energyArc,
        ChampAudio,
        SorakaFx: NoopChampFx,
        loadSorakaFx: async () => {},
        sorakaMissileTexture: noopTex,
        sorakaMissileTrail: noopTex,
        LeblancFx: NoopChampFx,
        loadLeblancFx: async () => {},
        leblancMissileTexture: noopTex,
        leblancMissileTrail: noopTex,
        LeeSinFx: NoopChampFx,
        leeOrbTexture: noopTex,
        leeSonicTexture: noopTex,
        leeTrailTexture: noopTex,
    };
}

if (typeof module !== 'undefined' && module.exports) module.exports = { createHeadlessStubs };
else globalThis.__createHeadlessStubs = createHeadlessStubs;
