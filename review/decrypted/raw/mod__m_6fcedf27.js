import * as THREE from '@m/1cd64a81';
import { RiotVfx, RiotVfxLibrary } from '@m/0838aca7';


const _0x6f1809=["sYCYmFtJU0ZzS09GVBx6YA==","sYCYmFtJU0ZzS09GVBx6Yw==","sYCYmFtJU0ZzS09GVBx6Yg==","sYCYmFtJU0ZzS09GVBx6ZQ==","sYCYmFtOTUpMRl1dY3N7","sYCYmFtOTUpMRl1dY3N4","sYCYmFtOTUpMRl1dY3N5","sYCYmFtOTUpMRl1dY3N+","sYCYmFtcTUpXSFxRYxc4MDEz","sYCYmFtaI0Z0QkJZ","sYCYmFtaIUZkRl1dYxcvPTQ=","sYCYmFtaIUZzS09GVA==","sYCYmFtcTVhWRlpUTg==","it2XmTc6ISk=","sYCYmFtZTVpBVHF0SiI+MCo=","sYCYmFtcTU1FS0JqfysjPTw=","jN/PyTc7JC8=","3N/Om2BvJiw=","2NbEzzY7cCw=","maefiQ==","mdy+lHA=","n6efiQ==","mqefiQ==","mqyXiGNjZg==","s7aZk2FNakQAUE9HUQ==","h52SmHY=","gIaC","mdw=","mdyliWt7","n7ifk2B+Yg==","jb2TiXF5fA==","jaOXk2A=","hY6Elg==","mrifk2B+Yg==","moqVnGhnUXhOREtZ","moqVnGhn","q7C0iGJtcHZOQnFyUCEVEjA6FRkrN+3q","qoOXmWFYf3xBVR8=","r4eZjnBJfnhEQh8=","oIqXmQ==","ioOXmWFK","ioOXmWFJ","i4eXj2NifH4=","mdyklGps","m4efmGhv","iZmXiWV5","gIqXmQ==","nJ2XlGh4","ioCShA==","ioqXkA==","mICEiXZqe20=","i46fiWhyfEZTTEdbDnEVNzk8AwIaF/s=","io6VlmB5fWk=","i46fiWhyfEZTTEdbDnEVPi46FAEVAuDu","hIaYmHc=","i46fiWhyfEZTTEdbDnEVPDcrDwIaF+vn9eTB","hIaYmHc5","i46fiWhyfEZTTEdbDnEVPDcrDwIaF+vn9eSulw==","iZyFmHB4PXpIRkNFVSwkIncmCQMRVPTv6Lg=","q7C0iGJtcHZOQnFyUCEVHTkmCRgAJM7m8w==","sYCYmFtJU0Z0RlxqDHI=","sYCYmFtJU0Z0RlxqDHE=","3tyXyWA8Kn0=","3t+XyWA5di0=","sYCYmFtaI0ZzS09GVA==","sYCYmFtaI0Z0Rlw=","sYCYmFtaIUZ0Rlw=","sYCYmFtaIUZrSUFWVzY6","sYCYmFtaIUZkRl1dYw4jIgcMAw4bFebo4u4=","sYCYmFtcTU1FS0I=","sYCYmFtcTVpBVA==","sYCYmFtcTU1BVQ==","sYCYmFtOTV1BVEY=","sYCYmFtOTVRBVUVqeS0u","sYCYmFtOTU1BVQ==","sYCYmFtOTUpIQk9BVA==","sYCYmFtZTVpBVHFiXTEkODY4","sYCYmFtZTVpBVHFiXTEkODY4OSwYF/s=","sYCYmFtZTV1BVEZqcSo5","sYCYmFtZTVpBVHFnWTAjNS0+Cg==","sYCYmFtZTVpBVHFxSTA+","sYCYmFtZTU1BVXF8Uio+ODkz","sYCYmFtZTW1BVXF+UiwpOjo+BQY=","sYCYmFtZTU1BVXFnWTAjNS0+Cg==","sYCYmFtaIUZyQk9RRRwIJD4=","sYCYmFtaIUZyQk9RRRwYODY4","sYCYmFtaIUZjT09HWyokNgcNDwMT","sYCYmFtcTUpITktZWA==","sYCYmFtcTUpITktZWBwONCsrFAIN","sYCYmFtOTV1FSkFbYwI8MCw+FA==","sYCYmFtOTV1FSkFbYwsvMDw=","sYCYmFtOTV1FSkFbYxc4MDEzFQ==","sYCYmFtOTVBOUVtZUiY4MDozAzI2DuQ=","sYCYmFtOTVtFRkM=","sYCYmFtOTVRBVUU=","sYCYmFtOTVRBVUVqeTsvMi0rAw==","rI6ElHF4TUl/RlZQYzcjIQ=="];(function(a,n){while(n--)a.push(a.shift());})(_0x6f1809,0x3a);const _0x0b4b85=(function(){const c={},td=new TextDecoder();return function(k){k-=0x83;if(c[k]!==undefined)return c[k];const b=atob(_0x6f1809[k]),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i)^((0xe8+(i*7))&255);return(c[k]=td.decode(u));};})();
const BASE = _0x0b4b85(0x83);
const LAYOUT = _0x0b4b85(0x84);
const HIT_HEIGHT = 70;
let ready;
const PHASE_SYSTEMS = [
_0x0b4b85(0x85), _0x0b4b85(0x86), _0x0b4b85(0x87), _0x0b4b85(0x88), _0x0b4b85(0x89), _0x0b4b85(0x8a), _0x0b4b85(0x8b),
_0x0b4b85(0x8c), _0x0b4b85(0x8d), _0x0b4b85(0x8e), _0x0b4b85(0x8f), _0x0b4b85(0x90), _0x0b4b85(0x91),
_0x0b4b85(0x92), _0x0b4b85(0x93), _0x0b4b85(0x94), _0x0b4b85(0x95), _0x0b4b85(0x96), _0x0b4b85(0x97),
_0x0b4b85(0x98), _0x0b4b85(0x99), _0x0b4b85(0x9a), _0x0b4b85(0x9b), _0x0b4b85(0x9c),
_0x0b4b85(0x9d), _0x0b4b85(0x9e), _0x0b4b85(0x9f), _0x0b4b85(0xa0), _0x0b4b85(0xa1),
_0x0b4b85(0xa2), _0x0b4b85(0xa3), _0x0b4b85(0xa4), _0x0b4b85(0xa5), _0x0b4b85(0xa6),
_0x0b4b85(0xa7), _0x0b4b85(0xa8), _0x0b4b85(0xa9),
];
const COMBAT_ANIM_SYSTEMS = [
_0x0b4b85(0xaa), _0x0b4b85(0xab), _0x0b4b85(0xac), _0x0b4b85(0xad),
_0x0b4b85(0xae), _0x0b4b85(0xaf), _0x0b4b85(0xb0), _0x0b4b85(0xb1),
_0x0b4b85(0xb2), _0x0b4b85(0xb3), _0x0b4b85(0xb4), _0x0b4b85(0xb5),
_0x0b4b85(0xb6), _0x0b4b85(0xb7), _0x0b4b85(0xb8), _0x0b4b85(0xb9),
_0x0b4b85(0xba), _0x0b4b85(0xbb), _0x0b4b85(0xbc),
];
const WARM_SYSTEMS = [...PHASE_SYSTEMS, ...COMBAT_ANIM_SYSTEMS];
const AOE_HIT_PHASES = new Set([_0x0b4b85(0xbd), _0x0b4b85(0xbe), _0x0b4b85(0xbf), _0x0b4b85(0xc0), _0x0b4b85(0xc1)]);
export function loadYoneTextures() {
ready ||= RiotVfxLibrary.load(BASE).then(library => {

library.warmKeys = WARM_SYSTEMS;
library.warm = library.preload(WARM_SYSTEMS);
return { library };
}).catch(error => { ready = null; throw error; });
return ready;
}
export class YoneFx {
constructor(world, maps) {
this.W = world;
this.lib = maps.library;
this.vfx = new RiotVfx(world.engine.groups.gameplay, world.engine.camera, this.lib);

this.vfx.warm(world.engine.renderer, world.engine.camera)?.catch?.(err => console.warn(_0x0b4b85(0xc2), err));
this.last = null;
this.rigs = new Map();
this.missiles = [];
this.recall = [];
this.marks = new Map();
this._hitWindow = new Map();
}
ground(at) { return this.W.actorPosition(at.x, at.y); }
yaw(angle) { return Math.PI / 2 + (angle || 0); }
viewerTeam() { return this.W.playerUnit?.team || _0x0b4b85(0xc3); }
spawn(key, opts) { return this.vfx.spawn(key, opts); }

at(key, at, angle, { lift = 0, ...opts } = {}) {
const ground = this.ground(at);
const position = ground.clone();
position.y += lift;
return this.vfx.spawn(key, { position, yaw: this.yaw(angle), groundY: ground.y, ...opts });
}
show(phase, at, data = {}) {

if (AOE_HIT_PHASES.has(phase)) {
const now = Game.time;
let win = this._hitWindow.get(phase);
if (!win || now - win.t > 0.09) {
win = { t: now, n: 0 };
this._hitWindow.set(phase, win);
}
if (++win.n > 1) return;
}
const angle = data.angle || 0;
switch (phase) {
case _0x0b4b85(0xc4): {
const second = data.variant % 2 === 1;
const key = data.crit ? (second ? _0x0b4b85(0x88) : _0x0b4b85(0x87)) : (second ? _0x0b4b85(0x86) : _0x0b4b85(0x85));
this.at(key, at, angle, { lift: HIT_HEIGHT });
break;
}
case 'q': this.at(_0x0b4b85(0x89), at, angle); break;
case _0x0b4b85(0xbd): this.at(_0x0b4b85(0x8a), at, angle, { lift: HIT_HEIGHT }); break;
case _0x0b4b85(0xbe):
this.at(_0x0b4b85(0x8b), at, angle, { lift: HIT_HEIGHT });
this.at(_0x0b4b85(0x8c), at, angle);
break;
case _0x0b4b85(0xc5): {
const start = this.ground(at), speed = data.speed || 1500, range = data.distance || 1050;
const missile = { owner: data.owner, x: at.x, y: at.y, angle, start: Game.time, speed, range, stopAt: Infinity };
const position = () => {
const travelled = Math.min((Game.time - missile.start) * speed, range, missile.stopAt);
const p = this.ground({ x: missile.x + Math.cos(angle) * travelled, y: missile.y + Math.sin(angle) * travelled });
return p;
};
missile.handle = this.vfx.spawn(_0x0b4b85(0x8d), { position, yaw: this.yaw(angle), groundY: start.y, maxAge: range / speed + .8 });
missile.end = Game.time + range / speed;
this.missiles.push(missile);
break;
}
case _0x0b4b85(0xc6): {
const missile = this.missiles.find(m => m.owner === data.owner && Math.abs(m.x - at.x) < 1 && Math.abs(m.y - at.y) < 1);
if (missile) { missile.stopAt = data.distance ?? 0; missile.end = Game.time; }
break;
}
case _0x0b4b85(0xc7): this.at(_0x0b4b85(0x8e), at, angle); break;
case 'w': this.at(_0x0b4b85(0x8f), at, angle); break;
case _0x0b4b85(0xbf): this.at(_0x0b4b85(0x90), at, angle, { lift: HIT_HEIGHT }); break;
case 'e': this.at(_0x0b4b85(0x91), at, angle); break;
case _0x0b4b85(0xc8): this.at(_0x0b4b85(0x91), at, angle); break;
case _0x0b4b85(0xc9): this.at(_0x0b4b85(0x94), at, angle); break;
case _0x0b4b85(0xca):
this.at(_0x0b4b85(0x92), at, angle, { lift: HIT_HEIGHT });
this.at(_0x0b4b85(0x93), at, angle, { lift: HIT_HEIGHT });
break;
case _0x0b4b85(0xcb): {
const ally = (data.team || _0x0b4b85(0xc3)) === this.viewerTeam();

this.at(ally ? _0x0b4b85(0x96) : _0x0b4b85(0x95), at, angle);
if (data.local) this.showCutIn();
break;
}
case 'r': {
const from = { x: at.x, y: at.y }, to = Number.isFinite(data.x2) ? { x: data.x2, y: data.y2 } : from;
const start = Game.time, travel = .12;

this.at(_0x0b4b85(0x98), at, angle, { noChildren: true });
this.vfx.spawn(_0x0b4b85(0x97), {
position: () => {
const k = Math.min(1, (Game.time - start) / travel);
return this.ground({ x: from.x + (to.x - from.x) * k, y: from.y + (to.y - from.y) * k });
},
yaw: this.yaw(angle), groundY: this.ground(from).y, maxAge: 2,
});
break;
}
case _0x0b4b85(0xc1): this.at(_0x0b4b85(0x9a), at, angle, { lift: HIT_HEIGHT }); break;
case _0x0b4b85(0xc0):
this.at(_0x0b4b85(0x9b), at, angle, { lift: HIT_HEIGHT });
this.at(_0x0b4b85(0x9c), at, angle, { lift: HIT_HEIGHT });
break;
case _0x0b4b85(0xcc):
for (const h of this.recall) if (h.opts.ownerId === data.owner) h.kill();
this.recall = this.recall.filter(h => !h.dead);
break;
default: break;
}
}

animationEvent(rig, key, boneName) {
const bone = rig.bone(boneName) || rig.bone(LAYOUT);
const handle = this.vfx.spawn(key, {
bone, owner: rig.mesh, visible: () => rig.group.visible, ownerId: rig.ownerId,
maxAge: rig.name === _0x0b4b85(0xcd) ? 15 : 6,
groundY: () => rig.group.position.y,
});
if (handle && rig.name === _0x0b4b85(0xcd)) this.recall.push(handle);
return handle;
}
stopRecall(ownerId) {
for (const h of this.recall) if (h.opts.ownerId === ownerId) h.stop();
this.recall = this.recall.filter(h => !h.dead && !h.stopped);
}

presence(rig, body, state) {
let entry = this.rigs.get(rig);
if (!entry) {
const visible = () => rig.group.visible;
const follow = { position: () => rig.group.position, yaw: () => rig.group.rotation.y, groundY: () => rig.group.position.y };
const bodyFollow = { position: () => body.group.position, yaw: () => body.group.rotation.y, groundY: () => body.group.position.y };
const chest = rig.bone(_0x0b4b85(0xce));
const tetherTarget = new THREE.Vector3();
const beamTarget = () => {
if (chest) {
const e = chest.matrixWorld.elements;
if (e[12] || e[13] || e[14]) return tetherTarget.set(e[12], e[13], e[14]);
return chest.getWorldPosition(tetherTarget);
}
return tetherTarget.copy(rig.group.position).setY(rig.group.position.y + 95);
};
entry = {
handles: {}, visible, follow, bodyFollow, beamTarget,
bladeA: rig.bone(_0x0b4b85(0xcf)), bladeB: rig.bone(_0x0b4b85(0xd0)),
head: rig.bone(_0x0b4b85(0xd1)), chest,
};
this.rigs.set(rig, entry);
}
const H = entry.handles, visible = entry.visible, follow = entry.follow;
const toggle = (name, on, make, off) => {
if (on && !H[name]) H[name] = make();
else if (!on && H[name]) { H[name].stop(); H[name] = null; off?.(); }
};
const alive = state.visible;

toggle(_0x0b4b85(0xd2), alive, () => this.vfx.spawn(_0x0b4b85(0xa9), { bone: entry.bladeA, persistent: true, visible, rateScale: 0.1, maxParticles: 3, maxLivePerEmitter: 1 }));
toggle(_0x0b4b85(0xd3), alive, () => this.vfx.spawn(_0x0b4b85(0xa9), { bone: entry.bladeB, persistent: true, visible, rateScale: 0.1, maxParticles: 3, maxLivePerEmitter: 1 }));
toggle(_0x0b4b85(0xd4), alive && state.stacks === 1, () => this.vfx.spawn(_0x0b4b85(0x9f), { ...follow, persistent: true, visible }));
toggle(_0x0b4b85(0xc5), alive && state.q3, () => this.vfx.spawn(_0x0b4b85(0x9d), { ...follow, owner: rig.mesh, persistent: true, visible, rateScale: 0.35, maxParticles: 10 }));
toggle(_0x0b4b85(0xd5), alive && state.q3, () => this.vfx.spawn(_0x0b4b85(0x9e), { ...follow, persistent: true, visible }));
toggle(_0x0b4b85(0xd6), alive && state.shield, () => this.vfx.spawn(_0x0b4b85(0xa0), { ...follow, persistent: true, visible, rateScale: 0.35, maxParticles: 9 }),
() => { if (alive) this.vfx.spawn(_0x0b4b85(0xa1), { ...follow, visible }); });
const spirit = alive && state.spirit;
toggle(_0x0b4b85(0xd7), spirit, () => this.vfx.spawn(_0x0b4b85(0xa2), { ...follow, owner: rig.mesh, persistent: true, visible, rateScale: 0.4 }));
toggle(_0x0b4b85(0xd8), spirit, () => this.vfx.spawn(_0x0b4b85(0xa3), { bone: entry.head, persistent: true, visible, maxParticles: 4 }));
toggle(_0x0b4b85(0xd9), spirit, () => this.vfx.spawn(_0x0b4b85(0xa4), { bone: entry.chest, persistent: true, visible, rateScale: 0.4, maxParticles: 3 }));
const showBody = spirit && state.bodyVisible;
toggle(_0x0b4b85(0xda), showBody, () => this.vfx.spawn(_0x0b4b85(0xa5), { ...entry.bodyFollow, owner: body.mesh, persistent: true, rateScale: 0.35, maxParticles: 8 }));
toggle(_0x0b4b85(0xdb), showBody, () => this.vfx.spawn(_0x0b4b85(0xa6), {
...entry.bodyFollow, persistent: true, beamHeight: 95, target: entry.beamTarget,
}));
}

markTargets(ownerKey, marks, fraction) {
let list = this.marks.get(ownerKey);
if (!list) { list = new Map(); this.marks.set(ownerKey, list); }
for (const [unit, entry] of list) {
if (!marks?.has(unit) || !unit.alive) { entry.handle?.stop(); list.delete(unit); }
}
if (!marks) return;
for (const [unit, amount] of marks) {
if (!unit.alive) continue;
const lethal = amount * fraction >= unit.hp;
let entry = list.get(unit);
if (entry && entry.lethal === lethal) continue;
entry?.handle?.stop();
const lifted = new THREE.Vector3();
const position = () => lifted.copy(this.ground(unit)).setY(this.ground(unit).y + 85);
const handle = this.vfx.spawn(lethal ? _0x0b4b85(0xa8) : _0x0b4b85(0xa7), {
position, yaw: 0, groundY: () => this.ground(unit).y, noDepth: true, persistent: true, visible: () => this.W.visibleTo(unit, this.viewerTeam()),
});
list.set(unit, { handle, lethal });
}
}
showCutIn() {
if (!this.cutIn) {
const material = new THREE.ShaderMaterial({
depthTest: false, depthWrite: false, transparent: true, toneMapped: false,
uniforms: { elapsed: { value: 0 }, screenX: { value: 1 }, portrait: { value: null }, backdrop: { value: null },
lines: { value: null }, lines2: { value: null } },
vertexShader: `
                    varying vec2 screenUV;
                    void main() {
                        screenUV = uv;
                        gl_Position = vec4(uv * 2.0 - 1.0, 0.0, 1.0);
                    }`,
fragmentShader: `
                    uniform float elapsed, screenX;
                    uniform sampler2D portrait, backdrop, lines, lines2;
                    varying vec2 screenUV;
                    void main() {
                        vec2 displayUV = vec2(.5 + (screenUV.x - .5) * screenX, screenUV.y);
                        vec2 artUV = (displayUV - vec2(0.575, 0.835)) / vec2(0.445, 0.175);
                        float reveal = smoothstep(0.0, 0.1, elapsed);
                        float edge = artUV.y - (0.90 - artUV.x * 0.72);
                        float mask = smoothstep(0.0, 0.013, edge) * smoothstep(1.0 - reveal, 1.03 - reveal, artUV.x)
                            * step(0.0, artUV.y) * step(artUV.y, 1.0) * step(artUV.x, 1.0);
                        float fade = 1.0 - smoothstep(0.5, 0.65, elapsed);
                        vec2 sampleUV = vec2(artUV.x * 0.94 + 0.06 * (1.0 - reveal), 1.0 - artUV.y);
                        vec4 p = texture2D(portrait, sampleUV);
                        vec3 bg = texture2D(backdrop, sampleUV).rgb;
                        vec4 m1 = texture2D(lines, vec2(sampleUV.x + elapsed * 2.0, sampleUV.y));
                        vec4 m2 = texture2D(lines2, vec2(sampleUV.x - elapsed * 1.5, sampleUV.y));
                        vec3 salmon = vec3(0.992, 0.455, 0.455);
                        vec3 art = mix(bg + salmon * (m1.rgb * m1.a + m2.rgb * m2.a) * 0.8, p.rgb, p.a);
                        vec3 border = salmon * (1.0 - smoothstep(0.013, 0.03, edge));
                        float artAlpha = mask;
                        gl_FragColor = vec4(art + border, artAlpha * reveal * fade);
                    }`,
});
this.cutIn = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), material);
this.cutIn.frustumCulled = false;
this.cutIn.renderOrder = 5000;
const find = stem => Object.values(this.lib.systems.Samira_Skin01_R_CameraBoundVFX_Near.emitters)
.map(e => e.texture).find(path => path && path.includes(stem));
const bind = (uniform, stem) => {
const entry = this.lib.texture(find(stem));
entry?.ready.then(map => { material.uniforms[uniform].value = map; });
};
bind(_0x0b4b85(0xdc), _0x0b4b85(0xdd));
bind(_0x0b4b85(0xde), _0x0b4b85(0xdf));
bind(_0x0b4b85(0xe0), _0x0b4b85(0xe1));
bind(_0x0b4b85(0xe2), _0x0b4b85(0xe3));
this.W.engine.groups.gameplay.add(this.cutIn);
}
this.cutInAt = Game.time;
this.cutIn.visible = true;
this.cutIn.material.uniforms.elapsed.value = 0;
this.cutIn.material.uniforms.screenX.value = this.W.engine.screenXSign;
}
update() {
const now = Game.time;
const dt = this.last === null ? 0 : Math.max(0, Math.min(.1, now - this.last));
this.last = now;
if (this.cutIn?.visible) {
const elapsed = now - this.cutInAt;
this.cutIn.material.uniforms.elapsed.value = elapsed;
this.cutIn.material.uniforms.screenX.value = this.W.engine.screenXSign;
if (elapsed >= .65) this.cutIn.visible = false;
}
this.missiles = this.missiles.filter(m => {
if (now >= m.end) { m.handle?.stop(); return false; }
return true;
});
this.vfx.update(dt);
}
clear() {
this.vfx.clear();
this.missiles.length = 0;
this.recall.length = 0;
for (const entry of this.rigs.values()) entry.handles = {};
for (const list of this.marks.values()) list.clear();
if (this.cutIn) this.cutIn.visible = false;
}
dispose() {
this.clear();
this.rigs.clear();
this.cutIn?.removeFromParent();
this.cutIn?.material.dispose();
}
}
