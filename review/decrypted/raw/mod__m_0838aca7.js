import * as THREE from '@m/1cd64a81';
import { SknParser } from '@m/9f1f9081';
import { SklParser } from '@m/653e17cb';
import { AnmParser } from '@m/82fc4500';



const _0xe774c9=["DAQWHPLk+/U=","PBcALO7s5P7gxsg=","PBcALO7s5P7x2djSzKA=","PBcALO7s5P7h0Nze0KGpoQ==","HBIXEw==","GRoREc/j8P7a","GRoREdHo/fzK3Q==","MSMREPLb8uP/icfWzKjssLWMmIaamA==","Myki","BRMSGuX5","BAQVHeP/","Gh4LFvLk+/U=","BB4KEufh","Hwc=","Ex4WGqv78uOMw8PY0A==","PhkRnjwy4bvGSAsYnqmlMmFmnc+gu1wxMg==","Ex4WGqv78uOM2dHU1Q==","PhkRnjwy4bvFagPenpOKi+DB","GQUKFujq","AxwZGOOi5PXF","CRAWCef+","WBU=","BxQLF6k=","HBcA","HhQAUA==","GwQZGw==","BxQLFw==","CwANHuI=","GBAB","CwUMHuXl8f8=","CBQZEg==","HgMZFuo="];(function(a,n){while(n--)a.push(a.shift());})(_0xe774c9,0x8);const _0x091c21=(function(){const c={},td=new TextDecoder();return function(k){k-=0x165;if(c[k]!==undefined)return c[k];const b=atob(_0xe774c9[k]),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i)^((0x6a+(i*7))&255);return(c[k]=td.decode(u));};})();
const DEG = Math.PI / 180;
const IS_MOBILE = /iPhone|iPad|iPod|Android|Mobile/i.test(navigator.userAgent)
|| /[?&]mobile=1\b/i.test(location.search)
|| (navigator.maxTouchPoints > 1 && Math.min(window.innerWidth, window.innerHeight) < 900);
const MAX_PARTICLES = IS_MOBILE ? 8 : 16;
const GLOBAL_MAX_PARTICLES = IS_MOBILE ? 28 : 64;
const MAX_ACTIVE_SYSTEMS = IS_MOBILE ? 14 : 28;
const MAX_EMITTERS_HERO = IS_MOBILE ? 5 : 9;
const MAX_EMITTERS_SECONDARY = IS_MOBILE ? 4 : 6;
const WHITE = new THREE.DataTexture(new Uint8Array([255, 255, 255, 255]), 1, 1);
WHITE.needsUpdate = true;
const tmpV = new THREE.Vector3(), tmpV2 = new THREE.Vector3(), tmpV3 = new THREE.Vector3();
const tmpV4 = new THREE.Vector3(), tmpV5 = new THREE.Vector3();
const tmpQ = new THREE.Quaternion(), tmpQ2 = new THREE.Quaternion();
const tmpE = new THREE.Euler(0, 0, 0, _0x091c21(0x165));
const tmpS = new THREE.Vector3();
const tmpM = new THREE.Matrix4();
const Z_AXIS = new THREE.Vector3(0, 0, 1);
const DEF_COL = [1, 1, 1, 1], DEF_ONE3 = [1, 1, 1], DEF_ZERO3 = [0, 0, 0], DEF_UV1 = [1, 1], DEF_UV0 = [0, 0];
const _scVel = [0, 0, 0, 0], _scAcc = [0, 0, 0, 0], _scCol = [1, 1, 1, 1], _scScale = [1, 1, 1, 1], _scRot = [0, 0, 0, 0];
const _scUvS = [1, 1, 0, 0], _scUvI = [0, 0, 0, 0], _scMS = [1, 1, 0, 0], _scMO = [0, 0, 0, 0], _scMR = [0, 0, 0, 0], _scMI = [0, 0, 0, 0];
const _scTrOff = [0, 0, 0, 0], _scTrEp = [0, 0, 0, 0], _scTrS = [1, 1, 1, 1], _scTrC = [1, 1, 1, 1];

function lerp(a, b, t) {
if (Array.isArray(a)) return a.map((x, i) => x + (b[i] - x) * t);
return a + (b - a) * t;
}
function curve(times, values, t) {
if (!values.length) return undefined;
if (!times || times.length < 2 || t <= times[0]) return values[0];
for (let i = 1; i < times.length && i < values.length; i++) {
if (t <= times[i]) {
const span = times[i] - times[i - 1];
return lerp(values[i - 1], values[i], span > 0 ? (t - times[i - 1]) / span : 1);
}
}
return values[Math.min(values.length, times.length) - 1];
}
function tableScale(table, r) {
if (!table) return 1;
const [times, values] = table;
if (!values?.length) return 1;
return curve(times?.length ? times : [0, 1], values, r);
}

function value(v, t = 0, seeds) {
if (v == null) return undefined;
if (typeof v !== _0x091c21(0x166) || Array.isArray(v)) return v;
let out = v.v ? curve(v.t, v.v, t) : v.c;
if (out === undefined) return undefined;
if (v.p) {
if (Array.isArray(out)) {
out = out.slice();
for (let i = 0; i < out.length; i++) {
if (v.p[i]) out[i] *= tableScale(v.p[i], seeds ? seeds[i % seeds.length] : Math.random());
}
} else if (v.p[0]) out *= tableScale(v.p[0], seeds ? seeds[0] : Math.random());
}
return out;
}
const num = (v, t, d, seeds) => {
const x = value(v, t, seeds);
const n = typeof x === _0x091c21(0x167) ? x : Array.isArray(x) ? x[0] : undefined;
return Number.isFinite(n) ? n : d;
};
const vec = (v, t, d, seeds) => { const x = value(v, t, seeds); return Array.isArray(x) ? x : typeof x === _0x091c21(0x167) ? [x, x, x, x] : d; };
function curveInto(times, values, t, out) {
if (!values.length) return undefined;
let src = values[0];
if (times && times.length >= 2 && t > times[0]) {
let found = false;
for (let i = 1; i < times.length && i < values.length; i++) {
if (t <= times[i]) {
const a = values[i - 1], b = values[i], span = times[i] - times[i - 1], k = span > 0 ? (t - times[i - 1]) / span : 1;
if (Array.isArray(a)) {
const n = a.length;
for (let j = 0; j < n; j++) out[j] = a[j] + (b[j] - a[j]) * k;
for (let j = n; j < 4; j++) out[j] = undefined;
return out;
}
return a + (b - a) * k;
}
}
if (!found) src = values[Math.min(values.length, times.length) - 1];
}
if (Array.isArray(src)) {
const n = src.length;
for (let j = 0; j < n; j++) out[j] = src[j];
for (let j = n; j < 4; j++) out[j] = undefined;
return out;
}
return src;
}
function vecInto(v, t, d, seeds, out) {
if (v == null) return d;
if (typeof v !== _0x091c21(0x166)) { out[0] = out[1] = out[2] = out[3] = v; return out; }
if (Array.isArray(v)) return v;
let res = v.v ? curveInto(v.t, v.v, t, out) : v.c;
if (res === undefined) return d;
if (typeof res === _0x091c21(0x167)) {
if (v.p && v.p[0]) res *= tableScale(v.p[0], seeds ? seeds[0] : Math.random());
out[0] = out[1] = out[2] = out[3] = res;
return out;
}
const n = res.length;
if (res !== out) {
for (let i = 0; i < n; i++) out[i] = res[i];
for (let i = n; i < 4; i++) out[i] = undefined;
}
if (v.p) {
for (let i = 0; i < n; i++) {
if (v.p[i]) out[i] *= tableScale(v.p[i], seeds ? seeds[i % seeds.length] : Math.random());
}
}
return out;
}

const VERTEX =  `
#include <common>
#include <skinning_pars_vertex>
varying vec2 vUv;
varying float vRim;
#ifdef USE_VCOL
attribute vec4 vcol;
varying vec4 vCol;
#endif
uniform float inflate;
void main() {
    vUv = uv;
#ifdef USE_VCOL
    vCol = vcol;
#endif
    #include <skinbase_vertex>
    #include <beginnormal_vertex>
    #include <skinnormal_vertex>
    #include <begin_vertex>
    #include <skinning_vertex>
#ifdef USE_RIM
    transformed += normalize(objectNormal) * inflate;
#endif
    #include <project_vertex>
#ifdef USE_RIM
    vec3 n = normalize(normalMatrix * objectNormal);
    vRim = 1.0 - abs(dot(n, normalize(-mvPosition.xyz)));
#else
    vRim = 1.0;
#endif
}`;
const FRAGMENT =  `
uniform sampler2D map;
uniform vec4 tint;
uniform vec4 uvT;
uniform vec2 uvRotCS;
uniform vec4 flip;
uniform vec2 clampMode;
uniform float alphaRef;
uniform float age;
uniform float rimPower;
uniform float blendMode;
varying vec2 vUv;
varying float vRim;
#ifdef USE_VCOL
varying vec4 vCol;
#endif
#ifdef USE_MULT
uniform sampler2D mult;
uniform vec4 multT;
uniform vec2 multRotCS;
#endif
#ifdef USE_ERO
uniform sampler2D ero;
uniform vec4 eroMix;
uniform vec2 eroP;
#endif
#ifdef USE_PAL
uniform sampler2D pal;
uniform vec4 palMix;
uniform vec2 palUV;
#endif
#ifdef USE_CTEX
uniform sampler2D ctex;
#endif
vec2 xf(vec2 uv, vec4 t, vec2 cs) {
    uv -= 0.5;
    uv = vec2(cs.x * uv.x - cs.y * uv.y, cs.y * uv.x + cs.x * uv.y) + 0.5;
    return uv * t.xy + t.zw;
}
float inside(vec2 uv) {
    return step(0.0, uv.x) * step(uv.x, 1.0) * step(0.0, uv.y) * step(uv.y, 1.0);
}
void main() {
    vec2 uv = xf(vUv, uvT, uvRotCS);
    float keep = clampMode.x > 0.5 ? inside(uv) : 1.0;
    vec2 tuv = uv;
    if (flip.x > 0.0) {
        vec2 cell = vec2(mod(flip.z, flip.x), floor(flip.z / flip.x));
        tuv = (fract(uv) + cell) / flip.xy;
    }
    vec4 c = texture2D(map, tuv);
#ifdef LUMA_ALPHA
    c.a = max(c.r, max(c.g, c.b));
#endif
#ifdef USE_PAL
    float key = clamp(dot(c, palMix) + palUV.x, 0.0, 1.0);
    vec4 p = texture2D(pal, vec2(key, palUV.y));
    c = vec4(p.rgb, c.a * p.a);
#endif
#ifdef USE_MULT
    vec2 muv = xf(vUv, multT, multRotCS);
    float mkeep = clampMode.y > 0.5 ? inside(muv) : 1.0;
    c *= texture2D(mult, muv) * mkeep;
#endif
#ifdef USE_ERO
    float e = dot(texture2D(ero, tuv), eroMix);
    c.a *= smoothstep(eroP.x, eroP.x + eroP.y, e);
#endif
    vec4 col = tint;
#ifdef USE_CTEX
    col *= texture2D(ctex, vec2(clamp(age, 0.0, 1.0), 0.5));
#endif
#ifdef USE_VCOL
    col *= vCol;
#endif
    c *= col;
    c.a *= keep;
#ifdef USE_RIM
    c.a *= pow(clamp(vRim, 0.0, 1.0), rimPower);
#endif
    if (c.a <= alphaRef) discard;
    if (blendMode > 4.5) c = vec4(c.rgb * c.a, c.a);
    else if (blendMode > 1.5 && blendMode < 2.5) c = vec4(mix(vec3(1.0), c.rgb, c.a), 1.0);
    gl_FragColor = c;
}`;
function makeQuad() {
const g = new THREE.BufferGeometry();

g.setAttribute(_0x091c21(0x168), new THREE.Float32BufferAttribute([-.5, .5, 0, .5, .5, 0, -.5, -.5, 0, .5, -.5, 0], 3));
g.setAttribute(_0x091c21(0x169), new THREE.Float32BufferAttribute([0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1], 3));
g.setAttribute(_0x091c21(0x16a), new THREE.Float32BufferAttribute([0, 0, 1, 0, 0, 1, 1, 1], 2));
g.setIndex([0, 2, 1, 2, 3, 1]);
return g;
}
const QUAD = makeQuad();

export class RiotVfxLibrary {
constructor(base, data) {
this.base = base;
this.systems = data.systems;
this.resources = data.resources || {};
this.alphaTex = new Set(data.alphaTex || []);

this.packIndex = data.pack || null;
this.inlineMeshes = data.meshes || {};
this.packData = null;
this.textures = new Map();
this.meshes = new Map();
this.rigs = new Map();
this.loader = new THREE.TextureLoader();
}
static async load(base) {
const response = await fetch(base + _0x091c21(0x16b));
if (!response.ok) throw new Error(_0x091c21(0x16c) + base);
const library = new RiotVfxLibrary(base, await response.json());
if (library.packIndex) {
const pack = await fetch(base + _0x091c21(0x16d));
if (!pack.ok) throw new Error(_0x091c21(0x16e) + base + _0x091c21(0x16d));
library.packData = await pack.arrayBuffer();
}
return library;
}
bytes(path) {
const entry = this.packIndex?.[path];
return entry && this.packData ? this.packData.slice(entry[0], entry[0] + entry[1]) : null;
}
async read(path) {
const packed = this.bytes(path);
if (packed) return packed;
const response = await fetch(this.base + path);
return response.ok ? response.arrayBuffer() : null;
}
system(key) {
if (!key) return null;
return this.systems[key] || this.systems[this.resources[key]] || null;
}
texture(path) {
if (!path || typeof path !== _0x091c21(0x16f) || path.startsWith('!')) return null;
let entry = this.textures.get(path);
if (!entry) {
entry = { map: null, ready: null };
const packed = this.bytes(path);
const url = packed ? URL.createObjectURL(new Blob([packed], { type: _0x091c21(0x170) })) : this.base + path;
entry.ready = this.loader.loadAsync(url).then(map => {
if (packed) URL.revokeObjectURL(url);
const maxDim = IS_MOBILE ? 256 : 512;
if (map.image && Math.max(map.image.width, map.image.height) > maxDim) {
const scale = maxDim / Math.max(map.image.width, map.image.height);
const c = document.createElement(_0x091c21(0x171));
c.width = Math.max(1, Math.round(map.image.width * scale));
c.height = Math.max(1, Math.round(map.image.height * scale));
const ctx = c.getContext(_0x091c21(0x172));
if (ctx) {
ctx.drawImage(map.image, 0, 0, c.width, c.height);
map.image = c;
map.generateMipmaps = false;
map.minFilter = THREE.LinearFilter;
}
}
map.flipY = false;
map.wrapS = map.wrapT = THREE.RepeatWrapping;
map.needsUpdate = true;
entry.map = map;
return map;
}).catch(() => {
if (packed) URL.revokeObjectURL(url);
return null;
});
this.textures.set(path, entry);
}
return entry;
}
mesh(path) {
if (!path || typeof path !== _0x091c21(0x16f) || !path.startsWith(_0x091c21(0x173))) return null;
let entry = this.meshes.get(path);
if (!entry) {
entry = { geometry: null, ready: null };
const inline = this.inlineMeshes[path];
entry.ready = (inline ? Promise.resolve(inline) : fetch(this.base + path).then(r => r.json())).then(m => {
const count = m.i.length;
const pos = new Float32Array(count * 3), uv = new Float32Array(count * 2), normal = new Float32Array(count * 3);
for (let k = 0; k < count; k++) {
const v = m.i[k] * 3;
pos[k * 3] = m.p[v]; pos[k * 3 + 1] = m.p[v + 1]; pos[k * 3 + 2] = m.p[v + 2];
uv[k * 2] = m.uv[k * 2] ?? 0; uv[k * 2 + 1] = m.uv[k * 2 + 1] ?? 0;
}
for (let k = 0; k < count; k += 3) {
const a = tmpV.fromArray(pos, k * 3), b = tmpV2.fromArray(pos, k * 3 + 3), c = tmpV3.fromArray(pos, k * 3 + 6);
b.sub(a); c.sub(a); b.cross(c).normalize();
for (let j = 0; j < 3; j++) b.toArray(normal, (k + j) * 3);
}
const g = new THREE.BufferGeometry();
g.setAttribute(_0x091c21(0x168), new THREE.BufferAttribute(pos, 3));
g.setAttribute(_0x091c21(0x16a), new THREE.BufferAttribute(uv, 2));
g.setAttribute(_0x091c21(0x169), new THREE.BufferAttribute(normal, 3));
g.computeBoundingSphere();
entry.geometry = g;
return g;
}).catch(() => null);
this.meshes.set(path, entry);
}
return entry;
}

rig(skn, skl, anm) {
if (!skn || !skl) return null;
const key = skn + '|' + anm;
let entry = this.rigs.get(key);
if (!entry) {
entry = { data: null, ready: null };
const read = path => this.read(path);
entry.ready = Promise.all([
read(skn), read(skl), anm ? read(anm) : null,
]).then(([sknBuf, sklBuf, anmBuf]) => {
if (!sknBuf || !sklBuf) return null;
const parsedSkn = SknParser.parse(sknBuf), parsedSkl = SklParser.parse(sklBuf);
const clip = anmBuf ? AnmParser.parseToThreeClip(anmBuf, parsedSkl, _0x091c21(0x174), true) : null;
entry.data = { parsedSkn, parsedSkl, clip, SklParser };
return entry.data;
}).catch(() => null);
this.rigs.set(key, entry);
}
return entry;
}

async preload(keys, seen = new Set()) {
const texPaths = [], meshPaths = [];
const collect = list => {
for (const key of list) {
const sys = this.system(key);
if (!sys || seen.has(sys)) continue;
seen.add(sys);
const walk = x => {
if (typeof x === _0x091c21(0x16f)) {
if (x.startsWith(_0x091c21(0x175)) && !this.textures.has(x)) texPaths.push(x);
else if (x.startsWith(_0x091c21(0x173)) && !this.meshes.has(x)) meshPaths.push(x);
} else if (Array.isArray(x)) x.forEach(walk);
else if (x && typeof x === _0x091c21(0x166)) {
if (x.effectKey) collect([x.effectKey]);
Object.values(x).forEach(walk);
}
};
walk(sys.emitters);
}
};
collect(keys);
const uniqTex = [...new Set(texPaths)];
const uniqMesh = [...new Set(meshPaths)];
const tasks = [
...uniqMesh.map(p => () => this.mesh(p)?.ready),
...uniqTex.map(p => () => this.texture(p)?.ready),
];
const limit = IS_MOBILE ? 3 : 8;
let idx = 0;
const workers = Array.from({ length: Math.min(limit, tasks.length) }, async () => {
while (idx < tasks.length) {
const job = tasks[idx++];
try { await job(); } catch {}
if (IS_MOBILE && (idx & 3) === 0) await new Promise(r => setTimeout(r, 16));
}
});
await Promise.all(workers);
}
}

function compileEmitter(raw, lib) {
const prim = raw.primitive && !Array.isArray(raw.primitive) ? raw.primitive : null;
const kind = !prim ? _0x091c21(0x176) : {
VfxPrimitiveMesh: _0x091c21(0x177), VfxPrimitiveArbitraryQuad: _0x091c21(0x178), VfxPrimitiveRay: _0x091c21(0x179),
VfxPrimitiveAttachedMesh: _0x091c21(0x17a), VfxPrimitiveBeam: _0x091c21(0x17b),
VfxPrimitiveArbitraryTrail: _0x091c21(0x17c), VfxPrimitiveCameraTrail: _0x091c21(0x17c),
}[prim._t] || _0x091c21(0x176);
const meshDef = prim?.mMesh || null;
const e = {
raw, kind, name: raw.emitterName || '',
delay: raw.timeBeforeFirstEmission || 0,
lifetime: typeof raw.lifetime === _0x091c21(0x167) ? raw.lifetime : null,
single: Boolean(raw.isSingleParticle),
blend: raw.blendMode || 0,
pass: raw.pass || 0,
bound: num(raw.bindWeight, 0, 0) >= .5,
uniform: Boolean(raw.isUniformScale),
ground: Boolean(raw.isGroundLayer || raw.isFollowingTerrain),
local: Boolean(raw.particleIsLocalOrientation),
direction: Boolean(raw.isDirectionOriented),
texture: raw.texture, mesh: meshDef?.mSimpleMeshName || null,
rig: meshDef?.mMeshName ? [meshDef.mMeshName, meshDef.mMeshSkeletonName, meshDef.mAnimationName] : null,
tiling: prim?.mTrail?.mBirthTilingSize || prim?.mBeam?.mBirthTilingSize || null,
children: raw.childParticleSetDefinition?.childrenIdentifiers?.map(c => c.effectKey).filter(Boolean) || [],
alphaRef: (raw.alphaRef || 0) / 255,
};
const mult = raw.textureMult && !Array.isArray(raw.textureMult) ? raw.textureMult : null;
if (mult?.textureMult) e.mult = mult;
const ero = raw.alphaErosionDefinition;
if (ero?.erosionMapName) e.ero = ero;
const pal = raw.paletteDefinition && !Array.isArray(raw.paletteDefinition) ? raw.paletteDefinition : null;
if (pal?.paletteTexture) e.pal = pal;
if (raw.particleColorTexture) e.ctex = raw.particleColorTexture;
e.rim = kind === _0x091c21(0x17a) && (Boolean(raw.reflectionDefinition) || /fresnel|pulse/i.test(e.name));
e.skip = Boolean(raw.distortionDefinition) || /distort/i.test(e.name) || kind === _0x091c21(0x177) && !e.mesh && !e.rig;
e.billboard = kind === _0x091c21(0x176) && !e.local && !e.ground && !e.direction;
if (e.billboard) {
const rot = vec(raw.birthRotation0, 0, [0, 0, 0]);
if (Math.abs(rot[1] || 0) > .5 || Math.abs(rot[2] || 0) > .5) e.billboard = false;
}
if (kind === _0x091c21(0x178)) e.billboard = false;
const defines = {};
if (e.mult) defines.USE_MULT = '';
if (e.ero) defines.USE_ERO = '';
if (e.pal) defines.USE_PAL = '';
if (e.ctex) defines.USE_CTEX = '';
if (e.rim) defines.USE_RIM = '';
if (e.blend <= 1 && e.texture && !lib.alphaTex.has(e.texture)) defines.LUMA_ALPHA = '';
if (kind === _0x091c21(0x17c) || kind === _0x091c21(0x17b) && !e.mesh) defines.USE_VCOL = '';
e.defines = defines;
const eroMix = e.ero?.erosionMapChannelMixer ? vec(e.ero.erosionMapChannelMixer, 0) : null;
e.eroMix = eroMix || (e.ero && lib.alphaTex.has(e.ero.erosionMapName) ? [0, 0, 0, 1] : [1, 0, 0, 0]);
e.palMix = e.pal?.palleteSrcMixColor ? vec(e.pal.palleteSrcMixColor, 0) : [1, 0, 0, 0];
return e;
}
function bindEmitterResources(e, lib) {
e.texEntry = lib.texture(e.texture);
e.multEntry = e.mult ? lib.texture(e.mult.textureMult) : null;
e.eroEntry = e.ero ? lib.texture(e.ero.erosionMapName) : null;
e.palEntry = e.pal ? lib.texture(e.pal.paletteTexture) : null;
e.ctexEntry = e.ctex ? lib.texture(e.ctex) : null;
e.meshEntry = e.mesh ? lib.mesh(e.mesh) : null;
e.rigEntry = e.rig ? lib.rig(...e.rig) : null;
return e;
}
function material(e) {
const uniforms = {
map: { value: WHITE }, tint: { value: new THREE.Vector4(1, 1, 1, 1) },
uvT: { value: new THREE.Vector4(1, 1, 0, 0) }, uvRotCS: { value: new THREE.Vector2(1, 0) },
flip: { value: new THREE.Vector4(0, 0, 0, 0) }, clampMode: { value: new THREE.Vector2() },
alphaRef: { value: e.alphaRef }, age: { value: 0 }, blendMode: { value: e.blend }, inflate: { value: 0 }, rimPower: { value: 2 },
mult: { value: WHITE }, multT: { value: new THREE.Vector4(1, 1, 0, 0) }, multRotCS: { value: new THREE.Vector2(1, 0) },
ero: { value: WHITE }, eroMix: { value: new THREE.Vector4(...e.eroMix) }, eroP: { value: new THREE.Vector2(0, .1) },
pal: { value: WHITE }, palMix: { value: new THREE.Vector4(...e.palMix) }, palUV: { value: new THREE.Vector2(0, .5) },
ctex: { value: WHITE },
};
return new THREE.ShaderMaterial({
uniforms, defines: e.defines, vertexShader: VERTEX, fragmentShader: FRAGMENT,
transparent: true, depthWrite: false, side: e.kind === _0x091c21(0x17a) ? THREE.FrontSide : THREE.DoubleSide, toneMapped: false,
...blending(e.blend),
});
}

function blending(mode) {
if (mode === 4) return { blending: THREE.AdditiveBlending };
if (mode === 5) return { blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcColorFactor };
if (mode === 2) return { blending: THREE.CustomBlending, blendSrc: THREE.ZeroFactor, blendDst: THREE.SrcColorFactor };
return { blending: THREE.NormalBlending };
}
function bindTextures(m, e) {
const u = m.uniforms;
u.map.value = e.texEntry?.map || WHITE;
if (e.multEntry) u.mult.value = e.multEntry.map || WHITE;
if (e.eroEntry) u.ero.value = e.eroEntry.map || WHITE;
if (e.palEntry) u.pal.value = e.palEntry.map || WHITE;
if (e.ctexEntry) u.ctex.value = e.ctexEntry.map || WHITE;
}
function visibleChain(object) {
for (let o = object; o; o = o.parent) if (!o.visible) return false;
return !!object.parent;
}
function markWarmDrawn() {
const lib = this.userData.lib;
if (lib && this.userData.warming) lib.warmDrawn = true;
}
function resetUniforms(u) {
u.tint.value.set(1, 1, 1, 1);
u.age.value = 0;
u.uvT.value.set(1, 1, 0, 0);
u.uvRotCS.value.set(1, 0);
u.multRotCS.value.set(1, 0);
u.flip.value.set(0, 0, 0, 0);
}

function overlayGeometry(owner) {
if (owner.userData.overlayGeometry) return owner.userData.overlayGeometry;
const src = owner.geometry, range = owner.userData.overlayRange;
if (!range) return src;
const g = new THREE.BufferGeometry();
for (const [name, attr] of Object.entries(src.attributes)) g.setAttribute(name, attr);
g.setIndex(src.index);
g.setDrawRange(range.start, range.count);
g.boundingSphere = src.boundingSphere;
owner.userData.overlayGeometry = g;
return g;
}

class Particle {
constructor() {
this.local = new THREE.Vector3();
this.world = new THREE.Vector3();
this.vel = new THREE.Vector3();
this.seeds = [0, 0, 0];
this.trail = null;
}
}
export class RiotVfx {
constructor(scene, camera, library) {
this.scene = scene;
this.camera = camera;
this.lib = library;

this.compiled = library.compiled || (library.compiled = new Map());
if (typeof library.liveParticles !== _0x091c21(0x167)) library.liveParticles = 0;
this.active = [];
this.time = 0;
this._frameBones = new Set();
}
emitters(sys, key = '') {
let list = this.compiled.get(sys);
if (!list) {
const rawList = sys.emitters.map((raw, idx) => {
const e = compileEmitter(raw, this.lib);
e._idx = idx;

if (e.rig && (/sett_skin38_vfxbadgers/i.test(e.rig[0]) || (this.lib.packIndex && !(this.lib.packIndex[e.rig[0]]?.[1] > 0)))) {
e.rig = null;
if (e.kind === _0x091c21(0x177) && !e.mesh && !e.children.length) e.skip = true;
}
return e;
}).filter(e => !e.skip);


const isSecondary = /tar|knock|residual|timer|invulnerable|dust|mark|head|trails/i.test(key);
const maxEmitters = isSecondary ? MAX_EMITTERS_SECONDARY : MAX_EMITTERS_HERO;
const maxBeams = IS_MOBILE ? 1 : 2;
const maxTrails = 1;
const kept = [];
let beamCount = 0, trailCount = 0, rigCount = 0;
const dupCounts = new Map();
const carrierKeys = new Set();
for (const e of rawList) {
if (e.kind === _0x091c21(0x17a)) continue;
if (e.children.length) {
const ck = e.children.join(',') + '|' + (e.rig ? e.rig[0] : (e.texture || ''));
if (carrierKeys.has(ck)) continue;
if (e.rig) {
if (rigCount >= 1) continue;
rigCount++;
}
carrierKeys.add(ck);
kept.push(e);
continue;
}
if (e.rig) {
if (rigCount >= 1) continue;
rigCount++;
kept.push(e);
continue;
}
if (e.kind === _0x091c21(0x17b)) {
if (beamCount >= maxBeams) continue;
beamCount++;
kept.push(e);
continue;
}
if (e.kind === _0x091c21(0x17c)) {
if (trailCount >= maxTrails) continue;
trailCount++;
kept.push(e);
continue;
}
const dkey = `${e.kind}|${e.texture || ''}|${e.blend}|${e.single ? 1 : 0}|${e.ground ? 1 : 0}`;
const seen = dupCounts.get(dkey) || 0;
if (seen >= 1) continue;
dupCounts.set(dkey, seen + 1);
kept.push(e);
}
if (kept.length > maxEmitters) {
const prio = e => {
if (e.children.length) return 0;
if (e.kind === _0x091c21(0x17b) || e.kind === _0x091c21(0x17c) || e.rig) return 1;
if (e.single && (e.kind === _0x091c21(0x177) || e.ground)) return 2;
if (e.single) return 3;
if (e.kind === _0x091c21(0x177)) return 4;
return 5;
};
kept.sort((a, b) => prio(a) - prio(b) || a._idx - b._idx);
kept.length = maxEmitters;
kept.sort((a, b) => a._idx - b._idx);
}
list = kept.map(e => bindEmitterResources(e, this.lib));
this.compiled.set(sys, list);
}
return list;
}


spawn(key, opts = {}) {
const sys = this.lib.system(key);
if (!sys) return null;
const handle = {
key, sys, opts, start: this.time, stopped: false, dead: false,
root: new THREE.Group(), particles: [], frame: { pos: new THREE.Vector3(), quat: new THREE.Quaternion() },
emitters: this.emitters(sys, key).map(e => ({ e, emitted: 0, carry: 0, live: 0, done: false, trail: null })),
children: [],
stop: (fade = opts.persistent) => {
handle.stopped = true;
if (fade) handle.fadeAll ??= this.time;
handle.children.forEach(child => child.stop(fade));
},
kill: () => { handle.stopped = true; handle.dead = true; },
};
opts.parent?.children.push(handle);
if (Array.isArray(sys.transform)) handle.transform = new THREE.Matrix4().fromArray(sys.transform);
this.scene.add(handle.root);
this.frame(handle);
handle.groundY = typeof opts.groundY === _0x091c21(0x167) ? opts.groundY : handle.frame.pos.y;
if (this.active.length >= MAX_ACTIVE_SYSTEMS) {
const dropIdx = this.active.findIndex(item => !item.opts.persistent);
if (dropIdx >= 0) {
const old = this.active.splice(dropIdx, 1)[0];
this.release(old);
}
}
this.active.push(handle);
return handle;
}
frame(h) {
const { opts, frame } = h;
if (opts.bone) {
if (!this._frameBones.has(opts.bone)) {
opts.bone.updateWorldMatrix(true, false);
this._frameBones.add(opts.bone);
}
opts.bone.matrixWorld.decompose(frame.pos, frame.quat, tmpS);
} else {
const p = typeof opts.position === _0x091c21(0x17d) ? opts.position() : opts.position;
if (p) frame.pos.copy(p);
const yaw = typeof opts.yaw === _0x091c21(0x17d) ? opts.yaw() : opts.yaw;
frame.quat.setFromAxisAngle(THREE.Object3D.DEFAULT_UP, yaw || 0);
}
if (h.transform) {
tmpV.setFromMatrixPosition(h.transform).applyQuaternion(frame.quat);
frame.pos.add(tmpV);
}
if (typeof opts.groundY === _0x091c21(0x17d)) h.groundY = opts.groundY();
}
update(dt) {
this.time += dt;
this._frameBones.clear();
this.camera.updateMatrixWorld();
if (this.lib.warmQueue || this.lib.warmStaged) this.stageWarm();

const current = this.active;
this.active = [];
const kept = current.filter(h => {
const age = this.time - h.start;
if (!h.opts.persistent && age > (h.opts.maxAge || 6)) h.stopped = true;
if (h.dead) { this.release(h); return false; }
if (h.opts.visible) h.root.visible = Boolean(h.opts.visible());
if (h.root.visible || h.particles.length) this.frame(h);
let alive = false;
for (const slot of h.emitters) {
if (!h.stopped && (h.root.visible || slot.e.kind === _0x091c21(0x17a))) this.emit(h, slot, age, dt);
if (!slot.done && !h.stopped) alive = true;
}
h.particles = h.particles.filter(p => this.step(h, p, dt));
if (h.particles.length) alive = true;
if (!alive) { this.release(h); return false; }
return true;
});
this.active = kept.concat(this.active);
}
emit(h, slot, age, dt) {
const { e } = slot;
const t = age - e.delay;
if (t < 0 || slot.done) return;
if (e.kind === _0x091c21(0x17c) || e.kind === _0x091c21(0x17b) && !e.mesh || e.kind === _0x091c21(0x17a)) {
if (!slot.emitted) { this.birth(h, slot, 0); slot.emitted = 1; }
if (e.lifetime !== null && e.lifetime >= 0 && t > e.lifetime && e.kind === _0x091c21(0x17c)) slot.trailStop = true;
slot.done = e.lifetime !== null && e.lifetime >= 0 && t > e.lifetime && e.kind !== _0x091c21(0x17c);
return;
}
if (e.single) {
this.birth(h, slot, 0);
slot.done = true;
return;
}
const life = e.lifetime === null || e.lifetime < 0 ? Infinity : e.lifetime;
if (t > life) { slot.done = true; return; }
const et = isFinite(life) && life > 0 ? t / life : 0;
const rateScale = h.opts.rateScale ?? 1;
const maxRate = h.opts.persistent ? (IS_MOBILE ? 3 : 6) : (IS_MOBILE ? 8 : 16);
const rate = Math.min(num(e.raw.rate, et, 0) * rateScale, maxRate);
if (rate <= 0) return;
const maxPerSlot = h.opts.maxLivePerEmitter ?? (h.opts.persistent ? (IS_MOBILE ? 1 : 2) : (IS_MOBILE ? 2 : 3));
const maxPerSys = h.opts.maxParticles ?? MAX_PARTICLES;
slot.carry += rate * Math.min(dt, t + 1e-6);
while (slot.carry >= 1) {
slot.carry -= 1;
if (slot.live >= maxPerSlot || h.particles.length >= maxPerSys || this.lib.liveParticles >= GLOBAL_MAX_PARTICLES) {
slot.carry = 0;
break;
}
this.birth(h, slot, et);
}
}
birth(h, slot, et) {
const { e } = slot, raw = e.raw, p = new Particle();
p.slot = slot;
p.e = e;
p.born = this.time;
p.seeds = [Math.random(), Math.random(), Math.random()];
const life = num(raw.particleLifetime, et, 1);
p.life = life < 0 ? Infinity : Math.max(.01, life);
const scale = h.opts.scale || 1;

const pos = vec(raw.EmitterPosition, et, [0, 0, 0]);
p.local.set(pos[0] || 0, pos[1] || 0, pos[2] || 0);
const vel = vec(raw.birthVelocity, et, [0, 0, 0]);
p.vel.set(vel[0] || 0, vel[1] || 0, vel[2] || 0);
const shape = raw.SpawnShape && !Array.isArray(raw.SpawnShape) ? raw.SpawnShape : null;
if (shape) {
const off = tmpV.set(0, 0, 0);
if (shape.emitOffset) { const o = vec(shape.emitOffset, et, [0, 0, 0]); off.set(o[0] || 0, o[1] || 0, o[2] || 0); }
if (shape._t === _0x091c21(0x17e) && shape.Size) {
off.set((Math.random() - .5) * shape.Size[0], (Math.random() - .5) * shape.Size[1], (Math.random() - .5) * shape.Size[2]);
} else if (shape._t === _0x091c21(0x17f)) {
off.randomDirection().multiplyScalar((shape.radius || 0) * Math.cbrt(Math.random()));
} else if (shape._t === _0x091c21(0x180)) {
const a = Math.random() * Math.PI * 2, r = (shape.radius || 0) * Math.sqrt(Math.random());
off.set(Math.cos(a) * r, Math.random() * (shape.height || 0), Math.sin(a) * r);
}
if (shape.emitRotationAngles && shape.emitRotationAxes) {
shape.emitRotationAngles.forEach((angle, i) => {
const axis = shape.emitRotationAxes[i];
if (!Array.isArray(axis) || !(axis[0] || axis[1] || axis[2])) return;
tmpQ.setFromAxisAngle(tmpV2.set(axis[0], axis[1], axis[2]).normalize(), num(angle, et, 0) * DEG);
off.applyQuaternion(tmpQ);
p.vel.applyQuaternion(tmpQ);
});
}
p.local.add(off);
}
const tr = vec(raw.birthTranslation, et, null);
if (tr) p.local.add(tmpV.set(tr[0] || 0, tr[1] || 0, tr[2] || 0));
p.local.multiplyScalar(scale);
p.vel.multiplyScalar(scale);
p.birthScale = vec(raw.birthScale0, et, [1, 1, 1], p.seeds).slice();
p.birthRot = vec(raw.birthRotation0, et, [0, 0, 0], p.seeds).slice();
p.rotVel = vec(raw.birthRotationalVelocity0, et, [0, 0, 0], p.seeds);
p.orbit = vec(raw.birthOrbitalVelocity, et, null, p.seeds);
p.birthColor = vec(raw.birthColor, et, [1, 1, 1, 1], p.seeds);
p.drag = vec(raw.birthDrag, et, null, p.seeds) || vec(raw.drag, 0, null);
p.uvOff = vec(raw.birthUVOffset, et, [0, 0], p.seeds);
p.uvScroll = vec(raw.birthUvScrollRate, et, [0, 0], p.seeds);
p.frameStart = e.raw.isRandomStartFrame ? Math.floor(Math.random() * (raw.numFrames || 1)) : (raw.startFrame || 0);
p.bound = e.bound || e.kind === _0x091c21(0x17c) || e.kind === _0x091c21(0x17b) || e.kind === _0x091c21(0x17a);
if (!p.bound) {
p.world.copy(p.local).applyQuaternion(h.frame.quat).add(h.frame.pos);
p.vel.applyQuaternion(h.frame.quat);
p.quat = h.frame.quat.clone();
}
if (e.ground && !p.bound) p.world.y = h.groundY + 2;
p.mesh = this.renderable(h, e, p);
if (p.mesh) h.root.add(p.mesh);
h.particles.push(p);
slot.live = (slot.live || 0) + 1;
this.lib.liveParticles = (this.lib.liveParticles || 0) + 1;

if (!h.opts.noChildren) for (const child of e.children) {
const frameQuat = h.frame.quat.clone(), framePos = h.frame.pos.clone();
const moving = h.opts.bone || typeof h.opts.position === _0x091c21(0x17d);
this.spawn(child, {
...h.opts, noChildren: false, persistent: false, parent: h, maxAge: h.opts.persistent ? 30 : h.opts.maxAge,
bone: h.opts.bone, position: moving ? h.opts.position : framePos,
yaw: h.opts.bone ? undefined : (typeof h.opts.yaw === _0x091c21(0x17d) ? h.opts.yaw : tmpE.setFromQuaternion(frameQuat, _0x091c21(0x165)).y),
groundY: h.opts.groundY ?? h.groundY,
});
}
}


renderable(h, e, p) {

if (!e.texture && e.kind !== _0x091c21(0x17a)) return null;
if (e.kind === _0x091c21(0x17a)) return this.attachedMesh(h, e, p);
if (e.rig && !e.rigEntry?.data) {
e.rigEntry?.ready.then(() => { if (!p.dead && !p.mesh && h.root.parent) { p.mesh = this.renderable(h, e, p); if (p.mesh) h.root.add(p.mesh); } });
return null;
}
const pool = e.pool || (e.pool = []);
const mesh = pool.pop() || this.build(e);
const m = mesh.material;
m.depthTest = !h.opts.noDepth;
resetUniforms(m.uniforms);
mesh.visible = true;
mesh.userData.warming = null;
if (mesh.userData.ribbon) {
mesh.position.set(0, 0, 0);
mesh.scale.set(1, 1, 1);
mesh.geometry.setDrawRange(0, 0);
p.trail = { points: [], pool: [], segments: mesh.userData.ribbon, last: -Infinity };
}
if (e.rig && mesh.userData.action) {
p.mixer = mesh.userData.mixer;
mesh.userData.action.reset().play();
}
if (e.mesh && !e.rig && !e.meshEntry?.geometry) {
p.pendingMesh = true;
mesh.visible = false;
e.meshEntry?.ready.then(g => { if (g && !p.dead && p.mesh === mesh) { mesh.geometry = g; mesh.visible = true; p.pendingMesh = false; } });
} else if (e.mesh && !e.rig) mesh.geometry = e.meshEntry.geometry;
return mesh;
}
build(e) {
const m = material(e);
bindTextures(m, e);
let mesh;
if (e.kind === _0x091c21(0x17c) || e.kind === _0x091c21(0x17b) && !e.mesh) {
const segments = e.kind === _0x091c21(0x17c) ? (IS_MOBILE ? 10 : 18) : 6;
const g = new THREE.BufferGeometry();
g.setAttribute(_0x091c21(0x168), new THREE.BufferAttribute(new Float32Array(segments * 2 * 3), 3).setUsage(THREE.DynamicDrawUsage));
g.setAttribute(_0x091c21(0x16a), new THREE.BufferAttribute(new Float32Array(segments * 2 * 2), 2).setUsage(THREE.DynamicDrawUsage));
g.setAttribute(_0x091c21(0x181), new THREE.BufferAttribute(new Float32Array(segments * 2 * 4), 4).setUsage(THREE.DynamicDrawUsage));
const idx = [];
for (let i = 0; i < segments - 1; i++) { const a = i * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
g.setIndex(idx);
g.setDrawRange(0, 0);
mesh = new THREE.Mesh(g, m);
mesh.userData.ribbon = segments;
} else if (e.rig && e.rigEntry?.data) {
const { parsedSkn, parsedSkl, clip, SklParser } = e.rigEntry.data;
const { skeleton, rootBones, remappedIndices } = SklParser.buildThreeSkeleton(parsedSkl, parsedSkn.skinIndices);
const g = new THREE.BufferGeometry();
g.setAttribute(_0x091c21(0x168), new THREE.BufferAttribute(parsedSkn.positions, 3));
g.setAttribute(_0x091c21(0x169), new THREE.BufferAttribute(parsedSkn.normals, 3));
g.setAttribute(_0x091c21(0x16a), new THREE.BufferAttribute(parsedSkn.uvs, 2));
g.setAttribute(_0x091c21(0x182), new THREE.BufferAttribute(remappedIndices, 4));
g.setAttribute(_0x091c21(0x183), new THREE.BufferAttribute(parsedSkn.skinWeights, 4));
g.setIndex(new THREE.BufferAttribute(parsedSkn.indices, 1));
mesh = new THREE.SkinnedMesh(g, m);
rootBones.forEach(b => mesh.add(b));
mesh.bind(skeleton);
if (clip) {
mesh.userData.mixer = new THREE.AnimationMixer(mesh);
mesh.userData.action = mesh.userData.mixer.clipAction(clip);
}
} else {
mesh = new THREE.Mesh(e.mesh ? (e.meshEntry?.geometry || QUAD) : QUAD, m);
}
mesh.frustumCulled = false;
mesh.renderOrder = 1000 + e.pass;
mesh.userData.e = e;
return mesh;
}



attachedMesh(h, e, p) {
const owner = h.opts.owner;
if (!owner?.isSkinnedMesh) return null;
const pools = e.ownerPools || (e.ownerPools = new WeakMap());
let pool = pools.get(owner);
if (!pool) pools.set(owner, pool = []);
const sk = pool.pop() || this.buildOverlay(e, owner, pool);
sk.material.depthTest = !h.opts.noDepth;
resetUniforms(sk.material.uniforms);
sk.visible = true;
sk.userData.warming = null;
return sk;
}
buildOverlay(e, owner, pool) {
const m = material(e);
bindTextures(m, e);
const sk = new THREE.SkinnedMesh(overlayGeometry(owner), m);
sk.bind(owner.skeleton, owner.bindMatrix);
sk.frustumCulled = false;
sk.userData.owner = owner;
sk.userData.e = e;
sk.userData.pool = pool;
m.uniforms.inflate.value = Math.max(0, (vec(e.raw.birthScale0, 0, [1, 1, 1])[1] || 1) - 1) * 100 + (e.rim ? .6 : .35);
sk.renderOrder = 900 + e.pass;
return sk;
}


warmOwner(owner) {
if (!owner?.isSkinnedMesh) return;
Promise.resolve(this.lib.warmed).then(() => {
const queue = this.lib.warmQueue || (this.lib.warmQueue = []);
for (const list of this.compiled.values()) for (const e of list) {
if (e.kind !== _0x091c21(0x17a)) continue;
const pools = e.ownerPools || (e.ownerPools = new WeakMap());
let pool = pools.get(owner);
if (!pool) pools.set(owner, pool = []);
if (pool.length) continue;
const sk = this.buildOverlay(e, owner, pool);
sk.material.uniforms.tint.value.set(0, 0, 0, 0);
sk.onBeforeRender = markWarmDrawn;
sk.userData.lib = this.lib;
pool.push(sk);
queue.push(sk);
}
});
}


warm(renderer, camera) {
if (!renderer || this.lib.warmed) return this.lib.warmed || null;
this.lib.warmed = this.warmJob(renderer, camera);
return this.lib.warmed;
}
async warmJob(renderer, camera) {
const collectWarmSystems = () => {
const out = [];
const seenSys = new Set();
const visit = key => {
const sys = this.lib.system(key);
if (!sys || seenSys.has(sys)) return;
seenSys.add(sys);
out.push(sys);
for (const e of this.emitters(sys, key)) {
for (const ch of e.children) visit(ch);
}
};
const roots = this.lib.warmKeys || Object.keys(this.lib.systems);
for (const key of roots) visit(key);
return out;
};
const warmSystems = collectWarmSystems();

if (IS_MOBILE) {
if (this.lib.warm) {
try { await this.lib.warm; } catch {}
}
const queue = [];
for (const sys of warmSystems) {
for (const e of this.emitters(sys)) {
if (!e.texture || e.kind === _0x091c21(0x17a) || e.pool?.length || (e.rig && !e.rigEntry?.data)) continue;
const mesh = this.build(e);
mesh.material.uniforms.tint.value.set(0, 0, 0, 0);
if (mesh.userData.ribbon) mesh.geometry.setDrawRange(0, 6);
mesh.scale.setScalar(1e-4);
mesh.onBeforeRender = markWarmDrawn;
mesh.userData.lib = this.lib;
(e.pool || (e.pool = [])).push(mesh);
queue.push(mesh);
}
}
this.lib.warmQueue = queue;
return true;
}

let root = this.scene;
while (root.parent) root = root.parent;
const scene = new THREE.Scene();
const keep = this.lib.warmKeep = [];
const bone = new THREE.Bone();
const skeleton = new THREE.Skeleton([bone]);
const skinGeo = new THREE.BufferGeometry();
skinGeo.setAttribute(_0x091c21(0x168), new THREE.Float32BufferAttribute([0, 0, 0, 1, 0, 0, 0, 1, 0], 3));
skinGeo.setAttribute(_0x091c21(0x169), new THREE.Float32BufferAttribute([0, 0, 1, 0, 0, 1, 0, 0, 1], 3));
skinGeo.setAttribute(_0x091c21(0x16a), new THREE.Float32BufferAttribute([0, 0, 1, 0, 0, 1], 2));
skinGeo.setAttribute(_0x091c21(0x182), new THREE.Uint16BufferAttribute([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], 4));
skinGeo.setAttribute(_0x091c21(0x183), new THREE.Float32BufferAttribute([1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0], 4));
const seen = new Set();
for (const sys of warmSystems) {
for (const e of this.emitters(sys)) {
if (!e.texture && e.kind !== _0x091c21(0x17a)) continue;
const skinned = e.kind === _0x091c21(0x17a) || e.rig;

const variant = JSON.stringify([e.defines, e.blend, !!skinned]);
if (seen.has(variant)) continue;
seen.add(variant);
const m = material(e);
bindTextures(m, e);
let obj;
if (skinned) {
obj = new THREE.SkinnedMesh(skinGeo, m);
obj.bind(skeleton);
} else obj = new THREE.Mesh(QUAD, m);
obj.frustumCulled = false;
scene.add(obj);
keep.push(m);
}
}
scene.add(bone);
try {
if (renderer.compileAsync) await renderer.compileAsync(scene, camera, root);
else renderer.compile(scene, camera, root);
} catch (err) { console.warn(_0x091c21(0x184), err); }
scene.clear();

await Promise.allSettled([...this.lib.textures.values(), ...this.lib.meshes.values(), ...this.lib.rigs.values()].map(entry => entry.ready));
const queue = [];
for (const sys of warmSystems) {
for (const e of this.emitters(sys)) {
if (e.kind === _0x091c21(0x17a)) {

if (!e.texture && !e.ero && !e.pal) continue;
const m = material(e);
bindTextures(m, e);
keep.push(m);
const quad = new THREE.Mesh(QUAD, m);
quad.frustumCulled = false;
quad.scale.setScalar(1e-4);
quad.onBeforeRender = markWarmDrawn;
quad.userData.lib = this.lib;
m.uniforms.tint.value.set(0, 0, 0, 0);
queue.push(quad);
continue;
}
if (!e.texture || e.pool?.length) continue;
if (e.rig && !e.rigEntry?.data) continue;
const mesh = this.build(e);
mesh.material.uniforms.tint.value.set(0, 0, 0, 0);
if (mesh.userData.ribbon) mesh.geometry.setDrawRange(0, 6);
mesh.scale.setScalar(1e-4);
mesh.onBeforeRender = markWarmDrawn;
mesh.userData.lib = this.lib;
(e.pool || (e.pool = [])).push(mesh);
queue.push(mesh);
}
}
this.lib.warmQueue = queue;
return true;
}

stageWarm() {
const lib = this.lib;

if (lib.warmStaged && !lib.warmDrawn && ++lib.warmWait < 60) return;
lib.warmWait = 0;
if (lib.warmStaged) {
lib.warmStaged.forEach(mesh => {
if (mesh.userData.warming !== mesh.parent) return; 
mesh.removeFromParent();
if (mesh.userData.ribbon) mesh.geometry.setDrawRange(0, 0);
});
lib.warmStaged = null;
}
const queue = lib.warmQueue;
if (!queue?.length) { lib.warmQueue = null; return; }
const camera = this.camera.position;

const maxPerFrame = IS_MOBILE ? 2 : 16;
const maxFreshTex = IS_MOBILE ? 1 : 3;
const seen = lib.warmTextures || (lib.warmTextures = new Set());
let count = 0, fresh = 0;

for (let i = queue.length - 1; i >= 0; i--) {
const owner = queue[i].userData.owner;
if (owner && !visibleChain(owner)) queue.splice(i, 1);
}
while (count < queue.length && count < maxPerFrame) {
const u = queue[count].material.uniforms;
const maps = [u.map.value, u.mult.value, u.ero.value, u.pal.value, u.ctex.value].filter(t => t !== WHITE && !seen.has(t));
if (count && fresh + maps.length > maxFreshTex) break;
maps.forEach(t => seen.add(t));
fresh += maps.length;
count++;
}
lib.warmStaged = queue.splice(0, count);
lib.warmDrawn = false;
for (const mesh of lib.warmStaged) {
if (mesh.parent) continue; 
const owner = mesh.userData.owner;
const parent = owner ? owner.parent : this.scene;
if (!parent) continue;
if (owner) {
mesh.position.copy(owner.position);
mesh.quaternion.copy(owner.quaternion);
mesh.scale.copy(owner.scale);
} else mesh.position.copy(camera);
parent.add(mesh);
mesh.userData.warming = parent;
}
}
step(h, p, dt) {
const e = p.e, raw = e.raw;
const age = this.time - p.born;
let life = p.life;
if (h.stopped && (!isFinite(life) || h.fadeAll !== undefined)) {
p.fadeFrom ??= this.time;
if (this.time - p.fadeFrom > .2) life = 0;
}
if (e.kind === _0x091c21(0x17b) && !e.mesh || e.kind === _0x091c21(0x17a)) {
if (h.stopped || (e.lifetime !== null && e.lifetime >= 0 && age > e.lifetime + e.delay && !isFinite(p.life))) life = Math.min(life, age);
}
if (e.kind !== _0x091c21(0x17c) && age >= life) { this.retire(p); return false; }
const mesh = p.mesh;
if (!h.root.visible && e.kind !== _0x091c21(0x17a)) {
if (e.kind === _0x091c21(0x17c) && (h.stopped || p.slot.trailStop)) { this.retire(p); return false; }
return true;
}
const t = isFinite(life) ? Math.min(1, age / life) : Math.min(.5, age * .5);
if (p.pendingMesh && mesh && e.meshEntry?.geometry) { mesh.geometry = e.meshEntry.geometry; mesh.visible = true; p.pendingMesh = false; }
p.mixer?.update(dt);

const vOver = raw.velocity ? vecInto(raw.velocity, t, null, p.seeds, _scVel) : null;
const acc = raw.worldAcceleration ? vecInto(raw.worldAcceleration, t, null, p.seeds, _scAcc)
: (raw.acceleration ? vecInto(raw.acceleration, t, null, p.seeds, _scAcc) : null);
if (acc) p.vel.add(tmpV.set(acc[0] || 0, acc[1] || 0, acc[2] || 0).multiplyScalar(dt));
if (p.drag) {
p.vel.x *= Math.max(0, 1 - (p.drag[0] || 0) * dt);
p.vel.y *= Math.max(0, 1 - (p.drag[1] || 0) * dt);
p.vel.z *= Math.max(0, 1 - (p.drag[2] || 0) * dt);
}
const target = p.bound ? p.local : p.world;
target.addScaledVector(p.vel, dt);
if (vOver) {
tmpV.set(vOver[0] || 0, vOver[1] || 0, vOver[2] || 0);
if (!p.bound) tmpV.applyQuaternion(p.quat);
target.addScaledVector(tmpV, dt);
}
if (p.orbit && p.bound) {
tmpE.set((p.orbit[0] || 0) * DEG * dt * 360, (p.orbit[1] || 0) * DEG * dt * 360, (p.orbit[2] || 0) * DEG * dt * 360, _0x091c21(0x165));
p.local.applyEuler(tmpE);
}
if (!mesh) return true;

const c = raw.Color ? vecInto(raw.Color, t, DEF_COL, p.seeds, _scCol) : DEF_COL, b = p.birthColor;
const u = mesh.material.uniforms;
u.tint.value.set((c[0] ?? 1) * (b[0] ?? 1), (c[1] ?? 1) * (b[1] ?? 1), (c[2] ?? 1) * (b[2] ?? 1), (c[3] ?? 1) * (b[3] ?? 1));
if (p.fadeFrom !== undefined) u.tint.value.w *= Math.max(0, 1 - (this.time - p.fadeFrom) / .2);
u.age.value = t;
this.uv(e, p, u, age, t);
if (e.kind === _0x091c21(0x17a)) return this.stepAttached(h, p, mesh);
if (e.kind === _0x091c21(0x17c)) return this.stepTrail(h, p, mesh, age, dt);
if (e.kind === _0x091c21(0x17b) && !e.mesh) return this.stepBeam(h, p, mesh, age, t);

const sb = p.birthScale, so = raw.scale0 ? vecInto(raw.scale0, t, DEF_ONE3, p.seeds, _scScale) : DEF_ONE3;
const k = h.opts.scale || 1;
let sx = (sb[0] ?? 1) * (so[0] ?? 1), sy = (sb[1] ?? sb[0] ?? 1) * (so[1] ?? so[0] ?? 1), sz = (sb[2] ?? sb[0] ?? 1) * (so[2] ?? so[0] ?? 1);
if (e.uniform) sy = sz = sx;
const rot0 = raw.rotation0 ? vecInto(raw.rotation0, t, DEF_ZERO3, p.seeds, _scRot) : DEF_ZERO3;
const rx = (p.birthRot[0] || 0) + (rot0[0] || 0) + (p.rotVel[0] || 0) * age;
const ry = (p.birthRot[1] || 0) + (rot0[1] || 0) + (p.rotVel[1] || 0) * age;
const rz = (p.birthRot[2] || 0) + (rot0[2] || 0) + (p.rotVel[2] || 0) * age;
const pos = mesh.position, frameQ = p.bound ? h.frame.quat : p.quat;
if (p.bound) pos.copy(p.local).applyQuaternion(h.frame.quat).add(h.frame.pos);
else pos.copy(p.world);
if (e.ground) pos.y = h.groundY + 2 + (p.bound ? 0 : 0);
if (e.kind === _0x091c21(0x179) || e.direction) {
const dir = tmpV.copy(p.vel);
if (p.bound) dir.applyQuaternion(h.frame.quat);
if (dir.lengthSq() < 1e-4) dir.set(0, 1, 0).applyQuaternion(frameQ);
const speed = dir.length();
dir.normalize();
const view = tmpV2.copy(this.camera.position).sub(pos).normalize();
const right = tmpV3.crossVectors(dir, view).normalize();
const normal = view.crossVectors(right, dir).normalize();
tmpM.makeBasis(right, dir, normal);
mesh.quaternion.setFromRotationMatrix(tmpM);
if (raw.directionVelocityScale) sy *= Math.max(raw.directionVelocityMinScale || 0, speed * raw.directionVelocityScale);
mesh.scale.set(sx * k, sy * k, 1);
return true;
}
if (e.billboard) {
mesh.quaternion.copy(this.camera.quaternion);
mesh.quaternion.multiply(tmpQ.setFromAxisAngle(Z_AXIS, -rx * DEG));
mesh.scale.set(sx * k, sy * k, 1);
return true;
}
tmpE.set(rx * DEG, ry * DEG, rz * DEG, _0x091c21(0x165));
mesh.quaternion.copy(frameQ).multiply(tmpQ.setFromEuler(tmpE));
if (e.kind === _0x091c21(0x17b) && e.mesh) {
const target = this.target(h);
if (target) {
const from = tmpV2.copy(h.frame.pos).add(tmpV.set(0, 100, 0)), dir = tmpV3.copy(target).sub(from);
const len = dir.length();
pos.copy(from).addScaledVector(dir, .5);
mesh.quaternion.setFromUnitVectors(Z_AXIS, dir.normalize());
mesh.quaternion.multiply(tmpQ.setFromAxisAngle(Z_AXIS, age * 2 + p.seeds[0] * 6));
mesh.scale.set(sx * k, sy * k, len / 144);
return true;
}
}
mesh.scale.set(sx * k, sy * k, e.kind === _0x091c21(0x176) || e.kind === _0x091c21(0x178) ? 1 : sz * k);
return true;
}
uv(e, p, u, age, t) {
const raw = e.raw;
const scale = raw.uvScale ? vecInto(raw.uvScale, t, DEF_UV1, p.seeds, _scUvS) : DEF_UV1;
const integrated = raw.particleUVScrollRate ? vecInto(raw.particleUVScrollRate, t, DEF_UV0, p.seeds, _scUvI) : DEF_UV0;
u.uvT.value.set(scale[0] ?? 1, scale[1] ?? 1,
(p.uvOff[0] || 0) + ((p.uvScroll[0] || 0) + (integrated[0] || 0)) * age,
(p.uvOff[1] || 0) + ((p.uvScroll[1] || 0) + (integrated[1] || 0)) * age);
const ur = raw.uvRotation ? num(raw.uvRotation, t, 0, p.seeds) * DEG : 0;
if (ur) u.uvRotCS.value.set(Math.cos(ur), Math.sin(ur));
else u.uvRotCS.value.set(1, 0);
u.clampMode.value.set(raw.texAddressModeBase ? 1 : 0, e.mult?.texAddressModeMult ? 1 : 0);
const div = raw.texDiv;
if (Array.isArray(div) && div[0] * div[1] > 1) {
const frames = raw.numFrames || div[0] * div[1];
const rate = num(raw.frameRate, t, 0) || num(raw.birthFrameRate, 0, 0);
const frame = rate ? Math.floor(p.frameStart + age * rate) % frames
: raw.isRandomStartFrame ? p.frameStart : Math.min(frames - 1, Math.floor(t * frames));
u.flip.value.set(div[0], div[1], frame, 1);
}
if (e.mult) {
const m = e.mult;
const ms = m.uvScaleMult ? vecInto(m.uvScaleMult, t, DEF_UV1, null, _scMS) : DEF_UV1;
const mo = m.birthUVOffsetMult ? vecInto(m.birthUVOffsetMult, 0, DEF_UV0, p.seeds, _scMO) : DEF_UV0;
const mr = m.birthUvScrollRateMult ? vecInto(m.birthUvScrollRateMult, 0, DEF_UV0, p.seeds, _scMR) : DEF_UV0;
const mi = m.ParticleIntegratedUvScrollMult ? vecInto(m.ParticleIntegratedUvScrollMult, t, DEF_UV0, null, _scMI) : DEF_UV0;
u.multT.value.set(ms[0] ?? 1, ms[1] ?? 1, (mo[0] || 0) + ((mr[0] || 0) + (mi[0] || 0)) * age,
(mo[1] || 0) + ((mr[1] || 0) + (mi[1] || 0)) * age);
const mur = m.UvRotationMult ? num(m.UvRotationMult, t, 0) * DEG : 0;
if (mur) u.multRotCS.value.set(Math.cos(mur), Math.sin(mur));
else u.multRotCS.value.set(1, 0);
}
if (e.ero) {
u.eroP.value.set(num(e.ero.erosionDriveCurve, t, 0), Math.max(.02, e.ero.erosionSliceWidth || .1));
}
if (e.pal) {
const count = e.pal.paletteCount || 1;
const sel = num(e.pal.paletteSelector, t, 0);
const ua = num(e.pal.PaletteUAnimationCurve, t, 0), va = num(e.pal.PaletteVAnimationCurve, t, 0);
u.palUV.value.set(ua % 1, ((sel + .5) / count + va) % 1);
}
}
target(h) {
const target = typeof h.opts.target === _0x091c21(0x17d) ? h.opts.target() : h.opts.target;
return target || null;
}
stepAttached(h, p, mesh) {
const owner = mesh.userData.owner;
if (!owner.parent) { this.retire(p); return false; }
if (!this._frameBones.has(owner)) {
owner.updateWorldMatrix(true, false);
this._frameBones.add(owner);
}
if (mesh.parent !== owner.parent) owner.parent.add(mesh);
mesh.position.copy(owner.position);
mesh.quaternion.copy(owner.quaternion);
mesh.scale.copy(owner.scale);
const visible = owner.visible && (owner.parent?.visible ?? true) && h.root.visible !== false;
mesh.visible = visible;
const group = owner.userData.overlayGroup;
if (group !== undefined && Array.isArray(owner.material)) {
const om = owner.material[group];
mesh.visible = visible && om.visible !== false && !om.transparent;
}
return true;
}
stepTrail(h, p, mesh, age, dt) {
const e = p.e, raw = e.raw, tr = p.trail;
const life = isFinite(p.life) ? p.life : .5;
const offset = raw.SpawnShape?.emitOffset ? vecInto(raw.SpawnShape.emitOffset, 0, DEF_ZERO3, null, _scTrOff) : DEF_ZERO3;
const ep = raw.EmitterPosition ? vecInto(raw.EmitterPosition, 0, DEF_ZERO3, null, _scTrEp) : DEF_ZERO3;
if (!h.stopped && !p.slot.trailStop) {
tmpV4.set((offset[0] || 0) + (ep[0] || 0), (offset[1] || 0) + (ep[1] || 0), (offset[2] || 0) + (ep[2] || 0))
.applyQuaternion(h.frame.quat).add(h.frame.pos);
const last = tr.points[0];
if (!last || last.pos.distanceToSquared(tmpV4) > 9 || this.time - last.time > .05) {
const pt = tr.pool.pop() || { pos: new THREE.Vector3(), time: 0 };
pt.pos.copy(tmpV4);
pt.time = this.time;
tr.points.unshift(pt);
} else last.pos.copy(tmpV4);
}
while (tr.points.length && this.time - tr.points[tr.points.length - 1].time > life) tr.pool.push(tr.points.pop());
while (tr.points.length > tr.segments) tr.pool.push(tr.points.pop());
const n = tr.points.length;
if (n < 2) {
mesh.geometry.setDrawRange(0, 0);
if ((h.stopped || p.slot.trailStop) && !n) { this.retire(p); return false; }
return true;
}
const g = mesh.geometry, P = g.attributes.position, U = g.attributes.uv, C = g.attributes.vcol;
const width = (p.birthScale[0] || 50) * (h.opts.scale || 1);
const tiling = num(e.tiling, 0, 0) || 0;
let length = 0;
for (let i = 0; i < n; i++) {
const cur = tr.points[i].pos, prev = tr.points[Math.max(0, i - 1)].pos, next = tr.points[Math.min(n - 1, i + 1)].pos;
if (i) length += cur.distanceTo(prev);
const tangent = tmpV.subVectors(prev, next);
const view = tmpV2.copy(this.camera.position).sub(cur);
const side = tmpV3.crossVectors(tangent, view).normalize();
const a = (this.time - tr.points[i].time) / life;
const so = raw.scale0 ? vecInto(raw.scale0, a, DEF_ONE3, null, _scTrS) : DEF_ONE3;
const w = width * (so[0] ?? 1) * .5;
P.setXYZ(i * 2, cur.x + side.x * w, cur.y + side.y * w, cur.z + side.z * w);
P.setXYZ(i * 2 + 1, cur.x - side.x * w, cur.y - side.y * w, cur.z - side.z * w);
const uu = tiling ? length / tiling : a;
U.setXY(i * 2, uu, 0);
U.setXY(i * 2 + 1, uu, 1);
const c = raw.Color ? vecInto(raw.Color, a, DEF_COL, null, _scTrC) : DEF_COL;
C.setXYZW(i * 2, c[0] ?? 1, c[1] ?? 1, c[2] ?? 1, c[3] ?? 1);
C.setXYZW(i * 2 + 1, c[0] ?? 1, c[1] ?? 1, c[2] ?? 1, c[3] ?? 1);
}
mesh.material.uniforms.tint.value.set(p.birthColor[0] ?? 1, p.birthColor[1] ?? 1, p.birthColor[2] ?? 1, p.birthColor[3] ?? 1);
P.needsUpdate = U.needsUpdate = C.needsUpdate = true;
g.setDrawRange(0, (n - 1) * 6);
return true;
}
stepBeam(h, p, mesh, age, t) {
const target = this.target(h);
if (!target) {
mesh.visible = false;
if (h.stopped) { this.retire(p); return false; }
return true;
}
mesh.visible = true;
const e = p.e, g = mesh.geometry, P = g.attributes.position, U = g.attributes.uv, C = g.attributes.vcol;
const from = tmpV.copy(h.frame.pos).add(tmpV2.set(0, h.opts.beamHeight ?? 60, 0));
const to = target;
const width = (p.birthScale[0] || 50) * .5 * (h.opts.scale || 1);
const len = from.distanceTo(to);
const tiling = (vec(e.tiling, 0, [0, 1000])[1]) || 1000;
const segs = p.trail.segments;
const view = tmpV3.copy(this.camera.position).sub(from).normalize();
const dir = tmpV4.subVectors(to, from).normalize();
const side = tmpV5.crossVectors(dir, view).normalize().multiplyScalar(width);
const c = e.raw.Color ? vecInto(e.raw.Color, t, DEF_COL, null, _scTrC) : DEF_COL;
for (let i = 0; i < segs; i++) {
const k = i / (segs - 1);
const x = from.x + (to.x - from.x) * k, y = from.y + (to.y - from.y) * k, z = from.z + (to.z - from.z) * k;
P.setXYZ(i * 2, x + side.x, y + side.y, z + side.z);
P.setXYZ(i * 2 + 1, x - side.x, y - side.y, z - side.z);
const uu = k * len / tiling;
U.setXY(i * 2, uu, 0);
U.setXY(i * 2 + 1, uu, 1);
C.setXYZW(i * 2, c[0] ?? 1, c[1] ?? 1, c[2] ?? 1, c[3] ?? 1);
C.setXYZW(i * 2 + 1, c[0] ?? 1, c[1] ?? 1, c[2] ?? 1, c[3] ?? 1);
}
mesh.material.uniforms.tint.value.set(1, 1, 1, 1);
P.needsUpdate = U.needsUpdate = C.needsUpdate = true;
g.setDrawRange(0, (segs - 1) * 6);
return true;
}
retire(p) {
if (p.dead) return;
p.dead = true;
if (p.slot && p.slot.live > 0) p.slot.live--;
if (this.lib.liveParticles > 0) this.lib.liveParticles--;
const mesh = p.mesh;
if (!mesh) return;
p.mesh = null;
mesh.removeFromParent();
p.mixer?.stopAllAction();
p.mixer = null;
const pool = mesh.userData.pool || mesh.userData.e?.pool;
if (pool && pool.length < 64) { pool.push(mesh); return; }

if (mesh.userData.ribbon || mesh.isSkinnedMesh && !mesh.userData.owner) mesh.geometry.dispose();
mesh.material.dispose();
}

static disposeLibrary(lib) {
for (const list of lib.compiled?.values() || []) for (const e of list) {
(e.pool || []).forEach(mesh => {
if (mesh.userData.ribbon || mesh.isSkinnedMesh) mesh.geometry.dispose();
mesh.material.dispose();
});
e.pool = null;
e.ownerPools = null;
}
lib.warmKeep?.forEach(m => m.dispose());
lib.warmKeep = null;
lib.warmTextures = null;
lib.warmed = null;
}
release(h) {
h.dead = true;
h.particles.forEach(p => this.retire(p));
h.particles.length = 0;
h.root.removeFromParent();
}
clear() {
this.active.forEach(h => this.release(h));
this.active.length = 0;
}
}
