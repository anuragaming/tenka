import * as THREE from '@m/1cd64a81';
import { energyArc, energyGlow } from '@m/64469300';
const _0x5969af=["MyUnFhgSFg==","EyUnFhgSFg==","JCIsFwkH","EwgcEAoVGO7m6snayMnt+6GrooqQjIk=","EwgcEAoVGO7m6snayMnt8aWmqoqQjIk=","Fj4sADwcE+/8","IDgtDBgaFe8=","JTk3AwMBF6H+6vWvhMTHzayuoLCThYyCnYs9Bw==","cz4wBgAGHuSos+bvy8HX2rSYuLCul4+Jxg==","cz4wBgAGHuSos+bvy8HX2rSYuLCul4+JxvVhYUtLTVpZQ1cqIn0iGEhES13r/ub1ycnL+tqlubSs/8zNk5ddWX9kd1FFXFRvP3Q=","Mz8/Ch8=","PyU6AB4=","PjImEB8=","Mj4yAgkEG/Xt/Q==","MjYtAA==","OTk2DA4="];(function(a,n){while(n--)a.push(a.shift());})(_0x5969af,0xb);const _0xe04de7=(function(){const c={},td=new TextDecoder();return function(k){k-=0x189;if(c[k]!==undefined)return c[k];const b=atob(_0x5969af[k]),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i)^((0x50+(i*7))&255);return(c[k]=td.decode(u));};})();
let DEBRIS_GEO = null;
let RING_GEO = null;
function sharedDebrisGeo() { return DEBRIS_GEO ||= new THREE.DodecahedronGeometry(1, 0); }
function sharedRingGeo() {
if (!RING_GEO) {
RING_GEO = new THREE.RingGeometry(0.68, 1.0, 28);
RING_GEO.rotateX(-Math.PI / 2);
}
return RING_GEO;
}
export class StructureEffects {
constructor(world) {
this.world = world;
this.entries = new Map();
this.highlights = new Map();
this.collapses = new Set();
this.point = new THREE.Vector3();
}
clear() {
for (const burst of this.collapses) this.releaseCollapse(burst);
for (const entry of this.highlights.values()) {
for (const layers of entry.layers) for (const layer of layers) layer.removeFromParent();
for (const material of entry.materials) material.dispose();
}
this.highlights.clear();
this.hover = null;
this.pressed = null;
for (const { group, current } of this.entries.values()) {
group.removeFromParent();
for (const sprite of group.children) sprite.material.dispose();
if (current) {
current.removeFromParent();
for (const band of current.children) {
band.geometry.dispose();
band.material.dispose();
}
}
}
this.entries.clear();
}
collapse(s) {
const group = new THREE.Group();
const isOrder = s.team === _0xe04de7(0x189);
const tint = isOrder ? 0x4cb9ff : 0xff6b35;
const flash = energyGlow(tint);
const core = energyGlow(isOrder ? 0xc8f4ff : 0xffdf9e);
const blast2 = energyGlow(isOrder ? 0x8be2ff : 0xff9a44);
const height = s.hOff * .58;
group.position.copy(this.world.actorPosition(s.x, s.y));
group.add(flash, core, blast2);
const ringMat = new THREE.MeshBasicMaterial({
color: tint, transparent: true, opacity: .85, depthWrite: false,
blending: THREE.AdditiveBlending, side: THREE.DoubleSide, toneMapped: false,
});
const ring = new THREE.Mesh(sharedRingGeo(), ringMat);
ring.position.y = 14;
group.add(ring);
const smokes = Array.from({ length: 6 }, (_, i) => {
const sm = energyGlow(isOrder ? 0x263848 : 0x3b261d);
sm.material.blending = THREE.NormalBlending;
group.add(sm);
return { m: sm, angle: i * 1.047 + 0.3, dist: s.r * (.22 + (i % 3) * .22), delay: i * 0.05 };
});
const embers = Array.from({ length: s.kind === _0xe04de7(0x18a) ? 16 : 12 }, (_, i) => {
const m = energyGlow(i % 3 ? tint : 0xffce73);
group.add(m);
return { m, angle: i * 2.399, reach: s.r * (.7 + (i % 4) * .35), peak: height * (.85 + (i % 3) * .3) };
});
const debrisMat = new THREE.MeshLambertMaterial({
color: isOrder ? 0x90a8b8 : 0x7c6a58,
emissive: isOrder ? 0x1b526e : 0x6b280c,
emissiveIntensity: 0.72,
});
const debrisGeo = sharedDebrisGeo();
const debris = Array.from({ length: s.kind === _0xe04de7(0x18a) ? 18 : 14 }, (_, i) => {
const chunk = new THREE.Mesh(debrisGeo, debrisMat);
const sz = 20 + (i % 4) * 9;
chunk.scale.set(sz * 1.25, sz * 0.8, sz);
chunk.rotation.set(i * 0.9, i * 1.3, i * 0.5);
group.add(chunk);
const ang = i * 2.399 + 0.4;
return {
m: chunk,
baseSize: sz,
x0: Math.cos(ang) * (s.r * 0.35),
z0: Math.sin(ang) * (s.r * 0.35),
vx: Math.cos(ang) * (170 + (i % 5) * 65),
vz: Math.sin(ang) * (170 + (i % 5) * 65),
y0: height * (0.35 + (i % 4) * 0.24),
vy: 280 + (i % 4) * 95,
rx: (i % 2 ? 1 : -1) * (4.5 + (i % 3) * 2.2),
rz: (i % 3 ? 1 : -1) * (3.8 + (i % 4) * 1.8),
};
});
const burst = { group, flash, core, blast2, ring, ringMat, smokes, embers, debris, debrisMat, radius: s.r, height };
this.collapses.add(burst);
this.world.engine.groups.gameplay.add(group);
this.updateCollapse(burst, 0);
return burst;
}
updateCollapse(burst, t) {
const { flash, core, blast2, ring, ringMat, smokes, embers, debris, radius, height } = burst;
const flare1 = Math.max(0, 1 - t * 2.2);
flash.position.y = height;
flash.scale.setScalar(radius * (2.4 + Math.min(t, .45) * 5.2));
flash.material.opacity = flare1 * .92;
core.position.y = height * .86;
core.scale.setScalar(radius * (1.35 + Math.min(t, .3) * 2.4));
core.material.opacity = flare1 * flare1;

const d2 = Math.abs(t - 0.55) / 0.35;
const flare2 = d2 < 1 ? Math.pow(1 - d2, 1.5) : 0;
blast2.position.y = height * .45;
blast2.scale.setScalar(radius * (1.6 + Math.max(0, t - 0.35) * 6.5));
blast2.material.opacity = flare2 * .95;

const rk = Math.min(1, t * 1.45);
ring.scale.setScalar(radius * (0.45 + rk * 2.5));
ringMat.opacity = Math.max(0, (1 - rk) * 0.82);

for (const s of smokes) {
const st = Math.max(0, Math.min(1, (t - s.delay) / (1 - s.delay)));
s.m.position.set(Math.cos(s.angle) * s.dist * (0.5 + st), 35 + height * 0.9 * st, Math.sin(s.angle) * s.dist * (0.5 + st));
s.m.scale.setScalar(radius * (0.95 + st * 1.65));
s.m.material.opacity = Math.sin(st * Math.PI) * 0.58;
}

for (const { m, angle, reach, peak } of embers) {
const spread = reach * (.15 + t * 1.15);
m.position.set(Math.cos(angle) * spread, Math.max(12, peak * (.35 + 2.1 * t - 2.4 * t * t)), Math.sin(angle) * spread);
m.scale.setScalar(radius * (.36 - Math.min(t, 1) * .24));
m.material.opacity = Math.max(0, 1 - t) ** 1.3;
}

const g = 920;
const fade = t > 0.72 ? Math.max(0.01, (1 - t) / 0.28) : 1;
for (const d of debris) {
const x = d.x0 + d.vx * t;
const z = d.z0 + d.vz * t;
let y = d.y0 + d.vy * t - 0.5 * g * t * t;
if (y < 14) y = 14 + Math.abs(14 - y) * 0.22;
d.m.position.set(x, y, z);
d.m.rotation.set(d.rx * t * 1.5, d.rz * t, d.rz * t * 1.4);
const s = d.baseSize * fade;
d.m.scale.set(s * 1.25, s * 0.8, s);
}
}
releaseCollapse(burst) {
if (!this.collapses.delete(burst)) return;
burst.group.removeFromParent();
burst.flash.material.dispose();
burst.core.material.dispose();
burst.blast2.material.dispose();
burst.ringMat.dispose();
burst.debrisMat.dispose();
for (const s of burst.smokes) s.m.material.dispose();
for (const e of burst.embers) e.m.material.dispose();
}
rebuild() {
this.clear();
const W = this.world;
const bilgewater = W.engine.currentMapId === _0xe04de7(0x18b);
if (!bilgewater && W.engine.currentMapId !== _0xe04de7(0x18c)) return;
for (const s of W.structures) {
if (s.isFountain || (!bilgewater && s.kind === _0xe04de7(0x18d))) continue;
const mesh = W.engine.structureMeshes(s.id)[0];
if (!mesh) continue;
const nexus = s.kind === _0xe04de7(0x18a);
const inhibitor = s.kind === _0xe04de7(0x18d);
const color = s.team === _0xe04de7(0x189) ? 0x27bfff : 0xff3e5b;
const group = new THREE.Group();
const halo = energyGlow(color);
const core = energyGlow(s.team === _0xe04de7(0x189) ? 0xc9faff : 0xffc3a8);
const particles = Array.from({ length: nexus ? 9 : 4 }, () => energyGlow(color));
group.add(halo, core, ...particles);
W.engine.groups.gameplay.add(group);
const skeleton = mesh.skeleton;
const crystal = nexus && (skeleton?.getBoneByName(_0xe04de7(0x18e)) || skeleton?.getBoneByName(_0xe04de7(0x18f)));
const lamp = bilgewater && s.kind === _0xe04de7(0x190) && skeleton?.getBoneByName(
s.team === _0xe04de7(0x189) ? _0xe04de7(0x191) : _0xe04de7(0x192));
const muzzle = bilgewater && skeleton?.getBoneByName(_0xe04de7(0x193));
const current = nexus ? new THREE.Group() : null;
const flare = nexus ? energyGlow(s.team === _0xe04de7(0x189) ? 0xe2fbff : 0xffd8bf) : null;
const beam = inhibitor ? energyGlow(color) : null;
if (beam) group.add(beam);
if (current) {
const broad = energyArc(color, 226, Math.PI * 1.22, 108, 102);
const edge = energyArc(s.team === _0xe04de7(0x189) ? 0x5cdbff : 0xff8469, 219, Math.PI * .94, 37, 78);
current.add(broad, edge);
group.add(flare);
W.engine.groups.gameplay.add(current);
}

const pos = mesh.geometry.getAttribute(_0xe04de7(0x194));
const indices = mesh.geometry.index;
let top = -Infinity;
for (let i = 0; i < indices.count; i++) top = Math.max(top, pos.getY(indices.getX(i)));
const tip = new THREE.Vector3();
const band = (nexus ? 145 : 65) / mesh.scale.y;
let count = 0;
for (let i = 0; i < indices.count; i++) {
const j = indices.getX(i);
if (pos.getY(j) < top - band) continue;
tip.x += pos.getX(j); tip.y += pos.getY(j); tip.z += pos.getZ(j);
count++;
}
if (count) tip.divideScalar(count);
this.entries.set(s.id, { mesh, crystal, lamp, muzzle, tip, group, halo, core, particles, current, flare, beam, bilgewater });
}
this.update(0);
}
muzzle(s) {
const fx = this.entries.get(s.id);
if (fx?.muzzle) return fx.muzzle.getWorldPosition(this.point);
return fx ? fx.mesh.localToWorld(this.point.copy(fx.tip)) : null;
}
highlight(s) {
const color = s.team === _0xe04de7(0x189) ? 0x19cfff : 0xff303d;
const bit = s.team === _0xe04de7(0x189) ? 2 : 4;
const stencil = { stencilWrite: true, stencilRef: bit, stencilFuncMask: bit };
const mask = new THREE.MeshBasicMaterial({
...stencil, colorWrite: false, transparent: true, depthWrite: false, side: THREE.DoubleSide,
stencilWriteMask: bit, stencilZPass: THREE.ReplaceStencilOp,
});
const directions = [[-1, 0], [1, 0], [0, -1], [0, 1]];
const rims = directions.map(() => new THREE.MeshBasicMaterial({
...stencil, color, transparent: true, depthWrite: false,
stencilFunc: THREE.NotEqualStencilFunc, toneMapped: false,
}));
const flash = new THREE.MeshBasicMaterial({
color, transparent: true, depthWrite: false, depthFunc: THREE.EqualDepth,
side: THREE.DoubleSide, blending: THREE.AdditiveBlending, toneMapped: false,
});
const materials = [mask, ...rims, flash];
const canvas = this.world.engine.renderer.domElement;
for (const [i, rim] of rims.entries()) {
const [x, y] = directions[i];
const offset = new THREE.Vector2();
rim.onBeforeCompile = shader => {
shader.uniforms.outlineOffset = { get value() {
return offset.set(6 * x / canvas.clientWidth, 6 * y / canvas.clientHeight);
} };
shader.vertexShader = _0xe04de7(0x195) + shader.vertexShader.replace(_0xe04de7(0x196),
_0xe04de7(0x197));
};
}
const layers = s.meshes.map(mesh => materials.map((material, i) => {
const layer = mesh.isSkinnedMesh
? new THREE.SkinnedMesh(mesh.geometry, material) : new THREE.Mesh(mesh.geometry, material);
if (layer.isSkinnedMesh) layer.bind(mesh.skeleton, mesh.bindMatrix);
layer.frustumCulled = false;
layer.raycast = () => {};
layer.renderOrder = 18 + i;
mesh.add(layer);
return layer;
}));
const entry = { materials, rims, flash, layers };
this.highlights.set(s, entry);
return entry;
}
setHover(s) {
this.hover = s;
}
pulse(s) {
this.pressed = s;
this.pressedAt = Game.time;
}
updateHighlights() {
const age = Game.time - this.pressedAt;
if (this.pressed && (age < 0 || age >= .28 || !this.pressed.alive)) this.pressed = null;
for (const s of [this.hover, this.pressed]) if (s?.alive && !this.highlights.has(s)) this.highlight(s);
for (const [s, { rims, flash, layers }] of this.highlights) {
const click = s === this.pressed ? Math.pow(Math.max(0, 1 - age / .28), 1.35) : 0;
const outlined = s.alive && (s === this.hover || click > .08);
for (const rim of rims) rim.opacity = s === this.hover ? .84 + .16 * click : click;
flash.opacity = .68 * click;
for (let i = 0; i < layers.length; i++) {
const source = s.meshes[i];
for (const layer of layers[i]) {
layer.geometry = source.geometry;
layer.visible = source.visible && (layer.material === flash ? click > 0 : outlined);
}
}
}
}
update(time) {
this.updateHighlights();
for (const s of this.world.structures) {
const fx = this.entries.get(s.id);
if (!fx) continue;
fx.group.visible = s.alive && fx.mesh.visible;
if (fx.current) fx.current.visible = fx.group.visible;
if (!fx.group.visible) continue;
const nexus = s.kind === _0xe04de7(0x18a);
if (fx.crystal) fx.crystal.getWorldPosition(fx.group.position);
else if (fx.lamp) fx.lamp.getWorldPosition(fx.group.position);
else fx.mesh.localToWorld(fx.group.position.copy(fx.tip));
const castAge = Game.time - (s.atkT ?? -10);
const shot = s.kind === _0xe04de7(0x190) && s.atkT > 0 ? Math.max(0, 1 - castAge / .2) : 0;
const charge = s.kind === _0xe04de7(0x190) && s.tgt ? Math.min(1, castAge * (s.as || .83)) : 0;
const pulse = .5 + .5 * Math.sin(time * (nexus ? 3.6 : 5) + s.wx * .005);
const radius = nexus ? 172 : fx.lamp ? 51 : 66;
fx.halo.scale.setScalar(radius * (2.35 + pulse * .28 + shot * 1.4));
fx.halo.material.opacity = .43 + .16 * pulse + .21 * charge + .15 * shot;
fx.core.scale.setScalar(radius * (.9 + .22 * pulse + shot));
fx.core.material.opacity = .42 + .16 * pulse + .32 * shot;
if (fx.current) {
fx.current.position.set(s.wx, s.wy + (fx.bilgewater ? 215 : 160), s.wz);
const [broad, edge] = fx.current.children;
broad.rotation.y = time * 2.25;
edge.rotation.y = broad.rotation.y + 1.2;
broad.material.opacity = (fx.bilgewater ? .43 : .72) + .18 * pulse;
edge.material.opacity = (fx.bilgewater ? .36 : .53) + .25 * pulse;

const towardCamera = this.point.copy(this.world.engine.camera.position).sub(fx.group.position).normalize();
fx.halo.position.copy(towardCamera).multiplyScalar(84);
fx.core.position.copy(towardCamera).multiplyScalar(132);
fx.flare.position.copy(fx.core.position);
fx.flare.position.y -= 24;
fx.flare.scale.set(224 + pulse * 38, 92 + pulse * 27, 1);
fx.flare.material.opacity = .7 + .18 * pulse;
fx.halo.material.opacity = (fx.bilgewater ? .47 : .65) + .18 * pulse;
fx.core.material.opacity = fx.bilgewater ? .62 : .92;
}
if (fx.beam) {
fx.beam.scale.set(45 + pulse * 12, 390 + pulse * 55, 1);
fx.beam.position.y = 115;
fx.beam.material.opacity = .43 + .2 * pulse;
}
fx.particles.forEach((spark, i) => {
const angle = time * (nexus ? 1.85 : 3.3) + i * Math.PI * 2 / fx.particles.length;
const phase = (time * .67 + i / fx.particles.length) % 1;
const spread = radius * (nexus ? .72 : .57 + .3 * shot);
spark.position.set(Math.cos(angle) * spread, (phase - .45) * radius, Math.sin(angle) * spread);
spark.scale.setScalar((nexus ? 31 : 16) * (1 + shot));
spark.material.opacity = (.24 + .44 * shot + .18 * charge) * Math.sin(phase * Math.PI);
});
if (fx.bilgewater && s.team === _0xe04de7(0x198) && !this.world.visibleTo(s)) {
for (const sprite of fx.group.children) sprite.material.opacity *= .43;
for (const band of fx.current?.children || []) band.material.opacity *= .43;
}
}
}
}
