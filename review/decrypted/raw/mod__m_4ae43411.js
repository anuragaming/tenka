import * as THREE from '@m/1cd64a81';
import { Nav } from '@m/60db7f9e';
import { SknParser } from '@m/9f1f9081';
import { SklParser } from '@m/653e17cb';
import { AnmParser } from '@m/82fc4500';
import { YoneFx, loadYoneTextures } from '@m/6fcedf27';
const _0x80176e=["47Sj/5DNmdA=","3OP9//76ytXcqKeNi4mJiYY=","5LygqJXLzIM=","3OP9//76ytXcqKeNnZWKg4yjQn5leXxNcgQK","wfn+99j3n4I=","wfn+99j3n4U=","3OP9//76ytXcqKeNnZWKg4yjS2NlR0tHXw==","3OP9//7twtnJoZSAvIOGgpmjR398dWZ5aFheIT0iPj0RFSAX7uPq","wfn+99j3n4Q=","3OP9//76ytXcqKeNnZWKg4yjRmZ0e2tURFdPOw==","wfn+99j3n4M=","wfn+99j3n4c=","3OP9//76ytXcqKeNn4mJj5mjUH14aHo=","x/n1/MPHwdPig6ewhqeVgYCSZ1Vdd3w=","3OP9//76ytXcqKeNnZWKg4yjRmZ0e2tURFdPOxogNiwOHw==","9vjy6NX62tg=","99j8yNTG","8tj8yNTG","9Nj8yNTG","9L/H9fPdwQ==","0ePB788=","0eT6exsX2pbJB2u7+Y6Am4w/qWQxW3dDQxRqKyg+LitFNRwU5LKv","6OP3/82H1tnToZSwuJOCwIaXbQ==","6OP3/82H1tnToZSwuJOCwIaXbw==","/OP9//7KzsXYm7+qhoOK","/OP9//7KzsXYm7iltpKDnaqIe1VydQ==","/OP9//7KzsXYm7ugtpCUsYGEXGl8","9vjy/cQ=","8e3h/cTc","9vjh/8DD8MHVrb+3hpSfsZaR","9vjh/8DD8MTYoJSmob+Egw==","6OP3/82H","q/z9/Q==","5u397MDb","t+g=","5OL6944=","/OP9//4=","q+399w==","zu3n+8/J","wuT86dXjzsLcqqo=","zu3n+8/J8OXQoaqg","wuT86dXjzsLcqqqNio2Cj4c=","1+nw+83E8ObRpb+0tpKK","1+nw+83E8OLctqy3rZM=","x+P34w==","wuT86dX72NnPoA==","1vv86MU=","ydPV9c7c","19PV9c7c","7OLg7tPdwtPTsA==","4e39+cQ=","/OP9/w==","3OP9/w==","9eDy48Ta","7Oj//w==","8+PM","08rL","9eTq6Q==","5+3g88I=","6O3088I=","7eXn","9L/a9A==","9L/E88/M2sY=","8+PM65I=","9M3/7g==","8tv69MXd3w==","9uDy6cngytfLvQ==","8+PM7Q==","99v69MXd3w==","8+PM6A==","98/7+9PPyg==","5Pjn+8LD/MbYqKc=","9L/b89U=","9MT67g==","9L8=","9uDy6ck=","8+PM6w==","9L/c79U=","9L/A7s7Y","8sT67g==","/OP9//Y=","8+PM/w==","4N727tTawQ==","9+nn79PG","4Nzm9s0=","8+PM6MTc2sTT","4Mn9/g==","4MDy9MU=","8f7m/w==","6O3h8Q==","98/y78bA2w==","98H87MjGyA==","98Pm7g==","98T67g==","98/m7g==","98X+6sDL2w==","8+PM+9XcztXW9g==","8+PM+9XcztXW","4eny7sk=","4M78/tg=","9+nw+83E7NfTp66+","9vz66Mjc/cPT","9/n9","99/27tXEyg==","9vj86vPdwQ==","8+PM6MTLztrR","9+nw+83E/d/OoQ==","8+PM/sTJ294=","9+ng6sDfwQ==","8+PM6MTb39fKqg==","5P/g/9XbgNXVpaaisI+JndqFbGR0Nw==","5Pjn+8LDng==","5Pjn+8LDnQ==","5Pjn+8LDnA==","5Pjn+8LDmw==","4+3g7pA=","4+3g7pM=","4+3g7pI=","4+3g7pU=","7Oj//5GZ","9/n9qpA=","7eP+/8bdzsTZ9Po=","5Pjn+8LDn4c=","5Pjn+8LDn4Q=","5Pjn+8LDn4U=","5Pjn+8LDn4I=","9vz29s2Z8Nfi9Po=","9vz29s2Z8Nfi9Pk=","9vz29s2ZzOnUqg==","9vz29s2ZzOnZpbi6","9vz29s2ZzOnSsb8=","9vz29s2a","9vz29s2b8MXNrbm7rYmJ","9vz29s2b8NTSoLK+to+X","9vz29s2b8NnIsA==","9vz29s2b8NPToPo=","9vz29s2c8N/T","9vz29s2c8NnIsJS8tpSKgYOVbW0=","4eny7smYng==","9+ng6sDfwYaM","7+P4/w==","8e3m9NU=","4e39+cT3w9nStA==","6e3m/ck=","9+nw+83E","7Oj//5GZ8MLStr686dE=","9/n9qpD329nUoKe3","9vz29s2c8NnIsJS/tpaOgJI=","9vz29s2c8NnIsJSmtomDgpA=","9vz29s2c8MLSs6q+sg==","9vz29s2a8MLSs6q+sg==","9vz29s2ZzunJq7yztYvX3w==","9vz29s2ZzOnJq7yztYu43g==","5Pjn+8LDn4fisKSluIyM3sQ=","5Pjn+8LDn4TisKSluIyM3sQ=","5Pjn+8LDn4XisKSluIyM3sQ=","5Pjn+8LDn4LisKSluIyM3sQ=","5Pjn+8LD3Onbpbim6dE=","5Pjn+8LD3Onbpbim6dI=","5Pjn+8LD3Onbpbim6dM=","5Pjn+8LD3Onbpbim6dQ=","5Pjn+8LD3Onbpbim6dG4mpqOdmQ=","5Pjn+8LD3Onbpbim6dK4mpqOdmQ=","5Pjn+8LD3Onbpbim6dO4mpqOdmQ=","5Pjn+8LD3Onbpbim6dS4mpqOdmQ=","xtPR78fOzdnToZSVtYK4opSFbH9lR1NJTg==","3OP9//7q7unuqKqhsb/X3w==","3OP9//7/8OXKq7m2hrSVj5yQ","wuT86dXqw9fZofo=","3OP9//7q7unuqKqhsb/X3A==","3OP9//7q7unuqKqhsb/X3Q==","3OP9//7q7unuqKqhsb/X2g==","3OP9//7t8OXRpbi6htDW","3OP9//7t8OXRpbi6htDV","3OP9//7t8OXRpbi6htDU","3OP9//7t8OXRpbi6htDT","3OP9//75nunpoae+","ydPb+8/M","3OP9//75nOn5pbi6hrSCgpk=","3OP9//75nOnuqKqhsQ==","3OP9//7/8PfLpb+zqw==","19Pb+8/M","577y/pKZnIY=","3OP9//768PXct5STr4GTj4c=","3OP9//7/8OLYqKeNmoiOgpE=","4byqrpKYmYA=","sbyr/MXMm4M=","1+P87g==","tbWhqJOYzYM=","5r6jrZWanNI=","5732osXLyYU=","w+Xg8g==","4Oqk/sXLnIU=","5O+k/JmYm9M=","w+Xg8vLN3w==","5rSh/sOfltA=","1vng8sg="];(function(a,n){while(n--)a.push(a.shift());})(_0x80176e,0x6e);const _0xd02775=(function(){const c={},td=new TextDecoder();return function(k){k-=0x99;if(c[k]!==undefined)return c[k];const b=atob(_0x80176e[k]),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i)^((0x85+(i*7))&255);return(c[k]=td.decode(u));};})();
const BASE = _0xd02775(0x99);
const IS_MOBILE_YONE = /iPhone|iPad|iPod|Android|Mobile/i.test(navigator.userAgent)
|| /[?&]mobile=1\b/i.test(location.search)
|| (navigator.maxTouchPoints > 1 && Math.min(window.innerWidth, window.innerHeight) < 900);

const MODEL_SCALE = .93;
const HEALTH_BAR_OFFSET = 12;
const ATTACK_POSES = [_0xd02775(0x9a), _0xd02775(0x9b), _0xd02775(0x9c), _0xd02775(0x9d)];
const FAST_POSES = [_0xd02775(0x9e), _0xd02775(0x9f), _0xd02775(0xa0), _0xd02775(0xa1)];

const FAST_ATTACK_SPEED = 1.59;
const CLIPS = {
idle: _0xd02775(0xa2), run: _0xd02775(0xa3), spiritRun: _0xd02775(0xa4), attack1: _0xd02775(0xa5), attack2: _0xd02775(0xa6),
attack3: _0xd02775(0xa7), attack4: _0xd02775(0xa8), q: _0xd02775(0xa9), qAlt: _0xd02775(0xaa),
q3In: _0xd02775(0xab), q3: _0xd02775(0xac), q3Out: _0xd02775(0xad), w: _0xd02775(0xae),
e: _0xd02775(0xaf), eBody: _0xd02775(0xb0), eReturn: _0xd02775(0xb1), eEnd: _0xd02775(0xb2),
r: _0xd02775(0xb3), rOut: _0xd02775(0xb4), death: _0xd02775(0xb5), respawn: _0xd02775(0xb6),
joke: _0xd02775(0xb7), taunt: _0xd02775(0xb8), dance: _0xd02775(0xb9), laugh: _0xd02775(0xba), recall: _0xd02775(0xbb),
startRun: _0xd02775(0xbc), stopRun: _0xd02775(0xbd), rMoving: _0xd02775(0xbe),
rSettle: _0xd02775(0xbf), rToRun: _0xd02775(0xc0), wToRun: _0xd02775(0xc1),
qToRun: _0xd02775(0xc2), q3ToRun: _0xd02775(0xc3),
attack1ToRun: _0xd02775(0xc4), attack2ToRun: _0xd02775(0xc5),
attack3ToRun: _0xd02775(0xc6), attack4ToRun: _0xd02775(0xc7),
fast1: _0xd02775(0xc8), fast2: _0xd02775(0xc9), fast3: _0xd02775(0xca), fast4: _0xd02775(0xcb),
fast1ToRun: _0xd02775(0xcc), fast2ToRun: _0xd02775(0xcd),
fast3ToRun: _0xd02775(0xce), fast4ToRun: _0xd02775(0xcf),
};

const LAYOUT = _0xd02775(0xd0);
const ANIM_FX = {
attack1: [[8, _0xd02775(0xd1), LAYOUT]],
attack2: [[8, _0xd02775(0xd2), _0xd02775(0xd3), true], [9, _0xd02775(0xd4), LAYOUT]],
attack3: [[6, _0xd02775(0xd5), LAYOUT]],
attack4: [[10, _0xd02775(0xd6), LAYOUT]],
fast1: [[8, _0xd02775(0xd7), LAYOUT]], fast2: [[8, _0xd02775(0xd8), LAYOUT]],
fast3: [[8, _0xd02775(0xd9), LAYOUT]], fast4: [[12, _0xd02775(0xda), LAYOUT]],
q: [[0, _0xd02775(0xdb), _0xd02775(0xdc)]],
q3In: [[0, _0xd02775(0xdd), LAYOUT]],
q3Out: [[0, _0xd02775(0xde), LAYOUT]],
w: [[0, _0xd02775(0xd2), _0xd02775(0xd3), true], [1, _0xd02775(0xdf), _0xd02775(0xe0)]],
eReturn: [[0, _0xd02775(0xe1), LAYOUT]],
r: [[0, _0xd02775(0xe2), LAYOUT]],
rOut: [[0, _0xd02775(0xe3), _0xd02775(0xe0)], [0, _0xd02775(0xdb), _0xd02775(0xdc)]],
rMoving: [[0, _0xd02775(0xe3), _0xd02775(0xe0)], [0, _0xd02775(0xdb), _0xd02775(0xdc)]],
death: [[15, _0xd02775(0xe4), LAYOUT], [15, _0xd02775(0xe5), _0xd02775(0xe6)]],
respawn: [[10, _0xd02775(0xe7), _0xd02775(0xe6)], [83, _0xd02775(0xe4), LAYOUT]],
taunt: [[35, _0xd02775(0xe8), LAYOUT]],
joke: [[24, _0xd02775(0xe9), _0xd02775(0xea)], [85, _0xd02775(0xeb), _0xd02775(0xea)], [107, _0xd02775(0xec), _0xd02775(0xed)], [131, _0xd02775(0xee), _0xd02775(0xef)]],
dance: [[0, _0xd02775(0xf0), _0xd02775(0xe6)]],
recall: [[0, _0xd02775(0xf1), LAYOUT], [1, _0xd02775(0xf2), LAYOUT],
[73, _0xd02775(0xf3), _0xd02775(0xf4)], [90, _0xd02775(0xf3), _0xd02775(0xf5)],
[94, _0xd02775(0xf6), _0xd02775(0xf4)], [103, _0xd02775(0xf7), _0xd02775(0xf4)],
[116, _0xd02775(0xf3), _0xd02775(0xf8)], [123, _0xd02775(0xf6), _0xd02775(0xf5)],
[133, _0xd02775(0xf6), _0xd02775(0xf8)], [134, _0xd02775(0xf9), _0xd02775(0xf5)],
[153, _0xd02775(0xf3), _0xd02775(0xfa)], [176, _0xd02775(0xf6), _0xd02775(0xfb)],
[177, _0xd02775(0xf6), _0xd02775(0xfa)], [178, _0xd02775(0xf7), _0xd02775(0xfa)],
[179, _0xd02775(0xf7), _0xd02775(0xfb)], [190, _0xd02775(0xf9), _0xd02775(0xf8)],
[240, _0xd02775(0xfc), LAYOUT], [242, _0xd02775(0xe4), _0xd02775(0xfd)],
[242, _0xd02775(0xfe), _0xd02775(0xf8)], [243, _0xd02775(0xfe), _0xd02775(0xf5)],
[246, _0xd02775(0xfe), _0xd02775(0xf4)]],
};
const RUN_TRANSITIONS = { idle: _0xd02775(0xff), rOut: _0xd02775(0x100), rMoving: _0xd02775(0x100), rSettle: _0xd02775(0x100),
w: _0xd02775(0x101), q: _0xd02775(0x102), qAlt: _0xd02775(0x102), q3Out: _0xd02775(0x103),
...Object.fromEntries([...ATTACK_POSES, ...FAST_POSES].map(name => [name, name + _0xd02775(0x104)])) };
const point = ({ x, y }) => ({ x, y });
const angleTo = (a, b) => Math.atan2(b.y - a.y, b.x - a.x);
const step = (p, angle, n) => ({ x: p.x + n * Math.cos(angle), y: p.y + n * Math.sin(angle) });
const deltaAngle = (a, b) => Math.atan2(Math.sin(a - b), Math.cos(a - b));
let assets;
function bladeExtremes(skn, name) {
const sub = skn.submeshes.find(mesh => mesh.name === name);
if (!sub) return null;
const vertices = skn.positions;
const farthest = from => {
const j = from * 3;
let end = from, best = 0;
for (let i = sub.startVertex; i < sub.startVertex + sub.vertexCount; i++) {
const k = i * 3, dx = vertices[j] - vertices[k], dy = vertices[j + 1] - vertices[k + 1],
dz = vertices[j + 2] - vertices[k + 2];
const d = dx * dx + dy * dy + dz * dz;
if (d > best) { end = i; best = d; }
}
return end;
};
const first = farthest(sub.startVertex);
return [first, farthest(first)];
}
async function loadAssets(world, progress) {
const read = async name => {
const res = await fetch(BASE + name);
if (!res.ok) throw new Error(_0xd02775(0x105) + name);
return res.arrayBuffer();
};
const loader = new THREE.TextureLoader();
const [skin, rig, maps, clips, textures] = await Promise.all([
read(_0xd02775(0x106)), read(_0xd02775(0x107)),
Promise.all([_0xd02775(0x108), _0xd02775(0x109), _0xd02775(0x10a), _0xd02775(0x10b), _0xd02775(0x10c),
_0xd02775(0x10d), _0xd02775(0x10e)].map(async name => {
const map = await loader.loadAsync(BASE + _0xd02775(0x10f) + name + _0xd02775(0x110));
const maxDim = IS_MOBILE_YONE ? 512 : 1024;
if (map.image && Math.max(map.image.width, map.image.height) > maxDim) {
const scale = maxDim / Math.max(map.image.width, map.image.height);
const c = document.createElement(_0xd02775(0x111));
c.width = Math.max(1, Math.round(map.image.width * scale));
c.height = Math.max(1, Math.round(map.image.height * scale));
const ctx = c.getContext(_0xd02775(0x112));
if (ctx) {
ctx.drawImage(map.image, 0, 0, c.width, c.height);
map.image = c;
if (IS_MOBILE_YONE) {
map.generateMipmaps = false;
map.minFilter = THREE.LinearFilter;
}
map.needsUpdate = true;
}
}
map.flipY = false;
map.colorSpace = THREE.SRGBColorSpace;
return map;
})),
Promise.all(Object.entries(CLIPS).map(async ([key, value]) => [
key, await read(_0xd02775(0x113) + (key === _0xd02775(0xbb) ? value : _0xd02775(0x114) + value) + _0xd02775(0x115)),
])), loadYoneTextures(),
]);
const skn = SknParser.parse(skin), skl = SklParser.parse(rig);
const { remappedIndices } = SklParser.buildThreeSkeleton(skl, skn.skinIndices);
const geometry = world.engine.createBufferGeometryFromSkn(skn, [], remappedIndices);
skn.submeshes.forEach((sub, i) => geometry.addGroup(sub.startIndex, sub.indexCount, i));
const poses = Object.fromEntries(clips.map(([name, buffer], i) => {
const clip = AnmParser.parseToThreeClip(buffer, skl, name, true);
progress?.((i + 1) / clips.length);
return [name, clip];
}));
const blades = [bladeExtremes(skn, _0xd02775(0x116)), bladeExtremes(skn, _0xd02775(0x117))];
return { skn, skl, geometry, maps, poses, textures, blades };
}
class YoneRig {
constructor({ skn, skl, geometry, maps, poses, blades }, ghost = false) {
const { skeleton, rootBones } = SklParser.buildThreeSkeleton(skl, skn.skinIndices);
this.smears = new Map();
this.materials = skn.submeshes.map(({ name }) => {
if (name === _0xd02775(0x118) || name === _0xd02775(0x119)) {
const demon = name === _0xd02775(0x119);
const material = new THREE.MeshBasicMaterial({
map: maps[demon ? 6 : 5], transparent: true, depthWrite: false, visible: false,
blending: THREE.AdditiveBlending, toneMapped: false, side: THREE.DoubleSide,
});
if (!ghost) this.smears.set(demon, material);
return material;
}

const isOpaque = /^(Body|(Ghost)?Katana|sheath|Recall_.*)$/i.test(name);
const isSolid = /^(Ghost)?Katana$|^sheath$|^Recall_/i.test(name);
return new THREE.MeshBasicMaterial({
map: maps[name === _0xd02775(0x11a) ? 3 : name === _0xd02775(0x11b) ? 4
: /katana|sheath/i.test(name) ? 1 : name === _0xd02775(0x11c) ? 0 : 2],
alphaTest: isOpaque ? 0 : .12, side: isSolid ? THREE.FrontSide : THREE.DoubleSide, toneMapped: false,
color: ghost ? 0x7ecfff : 0xffffff,
});
});
this.submeshes = skn.submeshes.map(sub => sub.name);
this.bodyMat = this.materials[skn.submeshes.findIndex(sub => sub.name === _0xd02775(0x11c))] || null;
this._tintHex = ghost ? 0x7ecfff : 0xffffff;
this.mesh = new THREE.SkinnedMesh(geometry, this.materials);
this.mesh.add(...rootBones);
this.mesh.bind(skeleton);
this.mesh.scale.setScalar(MODEL_SCALE);

this.mesh.position.y = 5.2;
this.mesh.frustumCulled = false;

const body = skn.submeshes.findIndex(sub => sub.name === _0xd02775(0x11c));
if (body >= 0) {
this.mesh.userData.overlayGroup = body;
this.mesh.userData.overlayRange = { start: skn.submeshes[body].startIndex, count: skn.submeshes[body].indexCount };
}
this.group = new THREE.Group();
this.group.add(this.mesh);
if (!ghost) {
this.edgePositions = [new THREE.Vector3(), new THREE.Vector3()];
this.blades = blades.map((indices, index) => {
if (!indices) return null;
const hilt = skeleton.bones.find(b => b.name === (index ? _0xd02775(0x11d) : _0xd02775(0x11e)));
if (!hilt) return indices;
const local = this.mesh.worldToLocal(hilt.getWorldPosition(new THREE.Vector3()));
const toHilt = index => local.distanceToSquared(new THREE.Vector3().fromArray(skn.positions, index * 3));
return toHilt(indices[0]) < toHilt(indices[1]) ? indices : [indices[1], indices[0]];
});
}
this.head = skeleton.bones.find(b => /^head$/i.test(b.name))
|| skeleton.bones.find(b => /head/i.test(b.name));
this.healthBone = skeleton.bones.find(b => /^buffbone_cstm_healthbar$/i.test(b.name));
this.feet = [_0xd02775(0x11f), _0xd02775(0x120)].map(name => skeleton.getBoneByName(name));
this.bones = new Map(skeleton.bones.map(b => [b.name.toLowerCase(), b]));
this.eventFrame = -1;
this.mixer = new THREE.AnimationMixer(this.mesh);
this.actions = ghost && poses.eBody
? { eBody: this.mixer.clipAction(poses.eBody) }
: Object.fromEntries(Object.entries(poses).map(([key, clip]) => [key, this.mixer.clipAction(clip)]));
}
play(name, { once = false, speed = 1, restart = false, blend = .075 } = {}) {
const next = this.actions[name];
if (!next || next === this.current && !restart) return false;
const previous = this.current;
for (const [i, sub] of this.submeshes.entries()) {
this.materials[i].visible = /^Body$|^(Ghost)?Katana$|^sheath$/i.test(sub)
|| /^Recall_/.test(sub) && name === _0xd02775(0xbb)
|| /^(fish|sushi)$/i.test(sub) && name === _0xd02775(0xb7)
|| sub === _0xd02775(0x121) && name === _0xd02775(0x122);
}
next.reset().setEffectiveWeight(1).setEffectiveTimeScale(speed);
next.setLoop(once ? THREE.LoopOnce : THREE.LoopRepeat, once ? 1 : Infinity);
next.clampWhenFinished = once;
next.play();
if (previous && previous !== next) next.crossFadeFrom(previous, blend, false);
this.current = next;
this.name = name;
this.eventFrame = -1;

this.clipHandles?.forEach(handle => handle?.stop());
this.clipHandles = [];
return true;
}
bone(name) { return name ? this.bones.get(name.toLowerCase()) || null : null; }
setTint(hex) {
if (this._tintHex === hex || !this.bodyMat) return;
this._tintHex = hex;
this.bodyMat.color.setHex(hex);
}

fireEvents(fx) {
const events = ANIM_FX[this.name];
if (!events || !this.current) return;
const frame = this.current.time * 30;
if (frame < this.eventFrame) this.eventFrame = -1;
for (const [at, key, bone, clipBound] of events) {
if (at > this.eventFrame && at <= frame) {
const handle = fx.animationEvent(this, key, bone);
if (clipBound) this.clipHandles.push(handle);
}
}
this.eventFrame = frame;
}
dispose() {
this.mixer.stopAllAction();
this.group.removeFromParent();
for (const material of this.materials) material.dispose();
}
attackSmear(pose, visible, empowered) {
const index = Math.max(ATTACK_POSES.indexOf(pose), FAST_POSES.indexOf(pose));
const phase = index < 0 ? 0 : this.current.time / Math.max(.01, this.current.getClip().duration);
const active = visible && index >= 0 && phase >= .18 && phase <= .79;
for (const [demon, material] of this.smears) {
material.visible = active && demon === (index % 2 === 1);
if (material.visible) {
material.opacity = Math.min(1, (phase - .18) / .12, (.79 - phase) / .22) * .86;
material.color.setHex(empowered ? 0xffa1b8 : demon ? 0xffcabf : 0xc0edff);
}
}
return active ? index % 2 : null;
}
bladeEdge(index, update = true) {
const blade = this.blades[index];
if (!blade) return null;
if (update) this.group.updateMatrixWorld(true);
for (const [edge, vertex] of blade.entries()) {
const point = this.edgePositions[edge];
this.mesh.getVertexPosition(vertex, point);
this.mesh.localToWorld(point);
}
return this.edgePositions;
}
}
export async function createYone(world, actor, progress) {
assets ||= loadAssets(world, progress).catch(error => { assets = null; throw error; });
const ready = await assets;
await window.ChampAudio?.preload(_0xd02775(0x123), { awaitFirst: true });
return new YoneKit(world, actor, ready);
}
export function thinkBot(ai, bot) {
const kit = bot.kit, rules = YoneRules;
const ready = key => bot.ranks[key] && kit.a.cdLeft(key) <= 0;
const targets = kit.a.enemies().filter(unit => kit.valid(unit) && kit.W.visibleTo(unit, bot.team) &&
dist(bot, unit) <= 1100).sort((a, b) => dist(bot, a) - dist(bot, b));
const enemy = targets.find(unit => unit.isChamp);
const gap = enemy ? dist(bot, enemy) : Infinity;
const health = bot.hp / bot.s.hp;
const empowered = rules.qStacks(bot) === rules.Q.stacks;
const safe = target => !kit.W.underEnemyTurret(target, bot.team);
if (kit.spirit && (health < .23 || !enemy || gap > 900 || !safe(bot)) &&
Game.time >= kit.spirit.started + rules.E.minRecast) {
kit.cast('E');
return true;
}
if (enemy && safe(enemy) && !kit.attack) {
const angle = angleTo(bot, enemy);
if (ready('R') && gap < rules.R.range - 70 && health > .32 &&
(enemy.hp < rules.rDamage(bot.ranks.R, bot.s) + bot.s.ad
|| kit.line(bot, angle, rules.R.range, rules.R.width).filter(u => u.isChamp).length >= 2)) {
kit.cast('R', enemy);
return true;
}
if (!kit.spirit && ready('E') && health > .55 && gap >= 330 && gap < 720 &&
(empowered && ready('Q') || ready('R') || ready('W') && gap < 570)) {
kit.cast('E', enemy);
return true;
}
if (ready('W') && (health < .55 || !ready('Q')) && gap < rules.W.range - 25) {
kit.cast('W', enemy);
return true;
}
}
if (ready('Q') && !kit.attack) {
const target = enemy && gap < (empowered ? rules.Q.windRange - 150 : rules.Q.range) && safe(enemy)
? enemy : targets.find(u => u.isMinion && dist(bot, u) < rules.Q.range - 30 && safe(u));
if (target && (!empowered || health > .4 && safe(step(bot, angleTo(bot, target), rules.Q.dash)))) {
kit.cast('Q', target);
return true;
}
}
ai.thinkDefault(bot);
return true;
}
class YoneKit {
id = _0xd02775(0x124);
get st() { return this.a.st; }
get s() { return this.a.s; }
get cur() { return this.rig.current; }
get curName() { return this.rig.name; }
get owner() { return this.a.unit.onlineId || (this.a.isPlayer ? _0xd02775(0x125) : this.a.unit.id); }
constructor(world, actor, data) {
this.W = world;
this.a = actor;
this.rig = new YoneRig(data);
this.body = new YoneRig(data, true);
this.group = this.rig.group;
this.mesh = this.rig.mesh;
this.fx = new YoneFx(world, data.textures);
this.rig.ownerId = this.body.ownerId = this.owner;
this.bar = new THREE.Vector3();
this.barHead = new THREE.Vector3();
this.barHeight = 142;
this.attackIndex = 0;
this.waves = [];
this.airborne = new Set();
this.poseUntil = 0;
this.emoteUntil = 0;
this.body.group.visible = false;
world.engine.groups.gameplay.add(this.group, this.body.group);
if (actor.isPlayer) for (const object of world.playerGroup.children) {
if (object !== world.playerShadow && object !== world.playerRangeRing) object.visible = false;
}
this.play(_0xd02775(0x126));
this.syncPosition(0);
}
play(name, options = {}) { return this.rig.play(name, options); }
busy() { return Boolean(this.action || this.dash); }
locked() { return this.busy() || Boolean(this.attack); }
speedBonus() { return YoneRules.spiritSpeed(this.st); }
stopEmote() { this.emoteUntil = 0; }
onCommand() { this.stopEmote(); }
onFlash() { this.stopEmote(); }
onHurt() { this.stopEmote(); }
emote(index) {
if (this.locked() || this.st.dead || Mayhem.isHardCC(this.a.unit)) return false;
const name = [_0xd02775(0xb7), _0xd02775(0xb8), _0xd02775(0x122), _0xd02775(0xba)][index - 1];
if (!name) return false;
this.halt();
this.a.cancelRecall();
this.emoteUntil = Game.time + (name === _0xd02775(0x122) ? 6 : this.rig.actions[name].getClip().duration);
this.play(name, { once: name !== _0xd02775(0x122), restart: true });
this.sound(_0xd02775(0x127) + name);
return true;
}
halt() {
this.st.target = this.st.dest = null;
this.st.path = this.st.route = null;
if (this.a.isPlayer) this.W.walkRoute = null;
}
animate(name, until, contact) {
const duration = this.rig.actions[name].getClip().duration;
const speed = contact ? contact * duration / Math.max(.03, until) : 1;
this.poseUntil = Game.time + Math.max(until || 0, Math.min(.45, duration / speed));
this.play(name, { once: true, speed, restart: true, blend: .055 });
}
sound(event, where = this.st.pos, options = {}) {
const { team } = this.a;
const bank = window.ChampAudio;
const handle = !Online.guest && bank?.play(_0xd02775(0x123), event, { pos: where, team, owner: this.owner,
vo: event.startsWith(_0xd02775(0x127)), ...options });
if (Online.hosting && Online.started && !options.loop) this.W.onlineAudio(event, where, 1, _0xd02775(0x123), this.owner);
return handle;
}
effect(phase, at, data = {}) {
if (this.a.isPlayer) window.ChampionLab?.log(_0xd02775(0x128), phase, { x: at.x, y: at.y, ...data });
if (this.W.visibleTo({ ...point(at), team: this.a.team })) {
this.fx.show(phase, at, { ...data, owner: this.owner, local: this.a.isPlayer, team: this.a.team });
}
if (Online.hosting && Online.started) Online.simulation?.sendEffect({
type: _0xd02775(0x123), phase, ...point(at), ...data, owner: this.owner, team: this.a.team,
});
}
cancelBasicAttack(target = null, force = false) {
if (!this.attack || !force && target === this.attack.target) return false;
this.st.lastAttack = this.attack.previous;
this.attack = null;
this.poseUntil = 0;
return true;
}
autoAttack(target) {
if (this.locked() || this.st.dead || Mayhem.isHardCC(this.a.unit) || Mayhem.isActionLocked(this.a.unit)) return;
this.stopEmote();
const cycle = 1 / this.s.as, windup = cycle * .221;
const index = this.attackIndex % 4, demon = index % 2 === 1;
this.attack = { target, demon, previous: this.st.lastAttack, swipeAt: Game.time + windup * .76, at: Game.time + windup,
crit: Math.random() * 100 < this.s.crit };
this.st.lastAttack = Game.time;
this.st.facing = angleTo(this.st.pos, target);
const fast = Boolean(this.spirit) && this.s.as >= FAST_ATTACK_SPEED;
this.animate((fast ? FAST_POSES : ATTACK_POSES)[index], windup, .43);
this.poseUntil = Math.min(this.poseUntil, Game.time + cycle);
}
strike({ target, demon, crit }) {
if (!this.W.canAttackTarget(target, this.a.team) || dist(this.st.pos, target) > this.s.range + (target.r || 0) + 60) return;
const raw = this.s.ad * (crit ? this.s.critDamage : 1), split = demon && !target.kind && !target.isPowerFlower;
const angle = angleTo(this.st.pos, target);
this.attackIndex++;
const phys = this.damage(target, raw * (split ? .5 : 1), _0xd02775(0x129), crit, false, { attack: _0xd02775(0x12a), onHit: true });
const magic = split && target.alive
? this.damage(target, raw / 2, _0xd02775(0x12b), false, false, { attackBonus: true, lifesteal: true }) : 0;
if (phys || magic) {
this.effect(_0xd02775(0x12c), target, { angle, variant: Number(demon), crit: Number(Boolean(crit)), height: 62 });
this.sound(_0xd02775(0x12c), target);
}
}
damage(target, raw, kind = _0xd02775(0x129), crit = false, aoe = false, flags = {}) {
const dealt = this.a.damage(target, raw, kind, crit, aoe, flags) || 0;
if (dealt > 0 && target.alive && target.isChamp && this.spirit && YoneRules.spirit(this.st)) {
this.spirit.marks.set(target, (this.spirit.marks.get(target) || 0) + dealt);
}
return dealt;
}
valid(target) {
return target?.alive && !target.kind && !target.isPowerFlower &&
Mayhem.sameRealm(this.a.unit, target) && !Mayhem.isUntargetable(target) && !Mayhem.isInvulnerable(target);
}
knockUp(unit, duration, peak) {
Mayhem.knockUp(unit, duration, peak);
this.airborne.add(unit);
}
line(origin, angle, range, width, start = 0) {
const cos = Math.cos(angle), sin = Math.sin(angle);
return this.a.enemies().filter(unit => {
if (!this.valid(unit)) return false;
const x = unit.x - origin.x, y = unit.y - origin.y, r = unit.r || 0;
const along = x * cos + y * sin;
return along >= start - r && along <= range + r && Math.abs(y * cos - x * sin) <= width / 2 + r;
}).sort((a, b) => ((a.x - b.x) * cos + (a.y - b.y) * sin));
}
cast(key, aimOverride) {
const { a, st, s } = this, rules = YoneRules;
if (!KEYS.includes(key) || st.dead || Mayhem.isHardCC(a.unit) ||
Mayhem.isActionLocked(a.unit) || st.silencedUntil > Game.time) return true;
const rank = st.ranks[key];
if (!rank || this.busy()) return true;
if (key === 'E' && this.spirit) {
if (Game.time >= this.spirit.started + rules.E.minRecast) this.startReturn();
return true;
}
if (a.cdLeft(key) > 0) return true;
const q3 = key === 'Q' && rules.qStacks(st) === rules.Q.stacks;
if ((q3 || key === 'E' || key === 'R') && Mayhem.isRooted(a.unit)) return true;
const p = point(st.pos), aim = aimOverride || a.aim() || p;
const angle = dist(p, aim) > 1 ? angleTo(p, aim) : st.facing || 0;
this.stopEmote();
this.cancelBasicAttack(null, true);
this.halt();
a.cancelRecall();
const cd = rules.cooldown(key, rank, s);
if (key === 'E') Mayhem.onSpellCast(st, key, cd);
else a.startCd(key, cd);
st.facing = angle;
a.flash(key);
a.dirty();
if (key === 'E') {
this.startSpirit(p, angle, rank);
return true;
}
const cast = key === 'R' ? rules.R.cast : rules.castTime(key, s);
this.action = { key, p, angle, rank, q3, at: Game.time + cast };
if (q3) {
st.yoneQStacks = st.yoneQUntil = 0;
this.animate(_0xd02775(0x12d), cast, .9);
this.effect(_0xd02775(0x12e), p, { angle, duration: cast });
this.sound(_0xd02775(0x12f), p);
} else if (key === 'Q') {
this.animate(this.attackIndex % 2 ? _0xd02775(0x130) : 'q', cast, .43);

this.effect('q', p, { angle, distance: rules.Q.range, radius: rules.Q.width });
}
else if (key === 'W') {
this.animate('w', cast, .48);
this.effect(_0xd02775(0x131), p, { angle, duration: cast });
this.sound(_0xd02775(0x132), p);
this.sound(_0xd02775(0x133), p);
} else {
this.animate('r', cast, .9);
this.effect(_0xd02775(0x134), p, { angle, distance: rules.R.range, radius: rules.R.width, duration: cast });
this.sound(_0xd02775(0x135), p);
this.sound(_0xd02775(0x136), p);
}
return true;
}
safeLanding(p, fallback = this.st.pos) {
const end = Mode.clampToLane(Nav.ready ? Nav.fix(point(p), Nav.unitRadius) : point(p));
Mayhem.clampToRealm(this.a.unit, end);
if (Nav.ready && !Nav.clearStep(end, Nav.unitRadius, this.W.structures)) return point(fallback);
return end;
}
startDash(to, duration, key, finish) {
const from = point(this.st.pos);
this.dash = { from, to, key, start: Game.time, duration, finish };
}
updateDash() {
const { dash, st } = this, t = clamp((Game.time - dash.start) / dash.duration, 0, 1);
st.pos.x = dash.from.x + (dash.to.x - dash.from.x) * t;
st.pos.y = dash.from.y + (dash.to.y - dash.from.y) * t;
if (t < 1) return;
this.dash = null;
if (dist(dash.from, dash.to) > 4) Mayhem.onMobility(st, dash.from, dash.to);
dash.finish?.();
}
qHit(target, wave) {
const { Q } = YoneRules;
const damage = this.damage(target, wave.raw, _0xd02775(0x129), wave.crit, true,
wave.hits.size === 0 ? { attack: _0xd02775(0x137), onHit: true } : {});
wave.hits.add(target);
if (!damage) return false;
this.effect(wave.q3 ? _0xd02775(0x138) : _0xd02775(0x139), target, { angle: wave.angle, height: 55 });
this.sound(_0xd02775(0x12c), target);
if (wave.q3 && target.alive && !Mayhem.isImmuneCC(target)) this.knockUp(target, Q.air, 150);
return true;
}
resolveQ({ p, angle, rank, q3 }) {
const { st, s } = this, rules = YoneRules, { Q } = rules;
const crit = Math.random() * 100 < s.crit;
const wave = { p, angle, raw: rules.qDamage(rank, s, crit), crit, q3, hits: new Set(), distance: 0,
dashDistance: 0, start: Game.time };
this.sound(q3 ? _0xd02775(0x13a) : _0xd02775(0x13b), p);
if (!q3) this.sound(_0xd02775(0x13c), p);
if (q3) {
this.waves.push(wave);
const duration = Q.dash / Q.windSpeed;
this.animate(_0xd02775(0x13a), duration, .9);
const to = this.safeLanding(step(p, angle, Q.dash));
wave.dashRange = dist(p, to);
this.startDash(to, duration, 'Q', () => this.animate(_0xd02775(0x13d), .14));
this.effect(_0xd02775(0x13a), p, { angle, distance: Q.windRange, duration: Q.windRange / Q.windSpeed + .16,
radius: Q.windWidth, x2: to.x, y2: to.y, speed: Q.windSpeed });
return;
}
let connected = false;
for (const target of this.line(p, angle, Q.range, Q.width)) connected = this.qHit(target, wave) || connected;
if (connected) {
st.yoneQStacks = Math.min(Q.stacks, rules.qStacks(st) + 1);
st.yoneQUntil = Game.time + Q.stackTime;
this.a.dirty();
}
}
updateWaves() {
const { Q } = YoneRules;
this.waves = this.waves.filter(wave => {
const elapsed = Game.time - wave.start, distance = Math.min(Q.windRange, elapsed * Q.windSpeed);
const dash = Math.min(wave.dashRange, elapsed * Q.windSpeed);
for (const target of this.line(wave.p, wave.angle, dash, Q.width, wave.dashDistance)) {
if (!wave.hits.has(target)) this.qHit(target, wave);
}
wave.dashDistance = dash;
const from = step(wave.p, wave.angle, wave.distance), to = step(wave.p, wave.angle, distance);
if (!wave.blocked && distance > wave.distance) {
let windEnd = distance;
const blocked = this.W.blockWindProjectile(this.a.team, from, to, Q.windWidth / 2,
(distance - wave.distance) / Q.windSpeed, impact => { windEnd = dist(wave.p, impact); });
for (const target of this.line(wave.p, wave.angle, windEnd, Q.windWidth, wave.distance)) {
if (!wave.hits.has(target)) this.qHit(target, wave);
}
if (blocked) {
wave.blocked = true;
this.effect(_0xd02775(0x13e), wave.p, { distance: windEnd });
}
}
wave.distance = distance;
return wave.blocked ? dash < wave.dashRange : distance < Q.windRange;
});
}
resolveW({ p, angle, rank }) {
const rules = YoneRules, { W } = rules, { st, s } = this;
this.effect('w', p, { angle, distance: W.range, empowered: Number(Boolean(this.spirit)) });
let hit = false, champions = 0;
for (const unit of this.a.enemies()) {
if (!this.valid(unit) || dist(p, unit) > W.range + (unit.r || 0)) continue;
const edge = Math.asin(Math.min(1, (unit.r || 0) / Math.max(1, dist(p, unit))));
if (Math.abs(deltaAngle(angleTo(p, unit), angle)) > W.arc * Math.PI / 360 + edge) continue;
const half = rules.wDamage(rank, unit.maxHp || unit.hp, st.level, unit) / 2;
const phys = this.damage(unit, half, _0xd02775(0x129));
const magic = unit.alive ? this.damage(unit, half, _0xd02775(0x12b), false, false, { attackBonus: true }) : 0;
if (phys || magic) {
hit = true;
if (unit.isChamp) champions++;
this.effect(_0xd02775(0x13f), unit, { angle, height: 68 });
}
}
if (!hit) return;
this.sound(_0xd02775(0x12c), p);
this.guard = Mayhem.addShield(st, rules.wShield(st.level, s.bonusAD, champions), W.shieldTime);
if (this.guard) this.guard.source = _0xd02775(0x140);
st.yoneShieldUntil = this.guard?.end || 0;
}
startSpirit(p, angle, rank) {
const { st } = this, { E } = YoneRules;
const anchor = this.safeLanding(step(p, angle, -E.anchorBack), p);
this.spirit = { anchor, rank, angle, started: Game.time, marks: new Map() };
st.yoneEUntil = Game.time + E.duration;
st.yoneAnchor = { ...anchor, angle };
this.animate('e', E.dashTime, .55);
const to = this.safeLanding(step(p, angle, E.range));
this.startDash(to, E.dashTime, 'E');
this.effect('e', p, { angle: dist(p, to) > 1 ? angleTo(p, to) : angle,
distance: dist(p, to), x2: to.x, y2: to.y, duration: E.dashTime + .18 });
this.sound('e', p);
this.sound(_0xd02775(0x141), p);
}
startReturn() {
const { E } = YoneRules;
this.halt();
this.cancelBasicAttack(null, true);
this.a.cancelRecall();
const p = point(this.st.pos), angle = angleTo(p, this.spirit.anchor);
const travel = Math.max(.08, dist(p, this.spirit.anchor) / E.returnSpeed);
this.st.facing = angle;
this.animate(_0xd02775(0x142), E.returnWindup + travel, .84);
this.action = { key: _0xd02775(0x143), at: Game.time + E.returnWindup };
this.effect(_0xd02775(0x144), p, { angle, duration: E.returnWindup });
this.sound(_0xd02775(0x145), p);
this.a.dirty();
}
finishSpirit() {
const spirit = this.spirit;
if (!spirit) return;
this.spirit = null;
this.st.yoneEUntil = 0;
this.st.yoneAnchor = null;
this.a.startCd('E', YoneRules.cooldown('E', spirit.rank, this.s), false);
this.a.dirty();
return spirit;
}
resolveReturn() {
const spirit = this.spirit;
if (!spirit) return;
this.st.yoneEUntil = 0;
const from = point(this.st.pos), to = spirit.anchor, angle = angleTo(from, to), distance = dist(from, to);
const duration = Math.max(.08, distance / YoneRules.E.returnSpeed);
const animation = this.rig.actions.eReturn;
const remainingPose = Math.max(.01, animation.getClip().duration * .84 - animation.time);
animation.setEffectiveTimeScale(remainingPose / duration);
this.effect(_0xd02775(0x142), from, { angle, distance, duration, x2: to.x, y2: to.y });
this.sound(_0xd02775(0x143), from);
this.startDash(to, duration, _0xd02775(0x143), () => {
this.finishSpirit();
this.st.facing = spirit.angle;
this.animate(_0xd02775(0x146), .19);
this.effect(_0xd02775(0x147), to);
this.sound(_0xd02775(0x12c), to);
const fraction = YoneRules.value(YoneRules.E.repeat, spirit.rank);
for (const [unit, amount] of spirit.marks) {
if (this.valid(unit)) {
this.a.damage(unit, amount * fraction, _0xd02775(0x148), false, false, { augment: false, unscaled: true });
this.effect(_0xd02775(0x149), unit, { height: 95 });
}
}
});
}
beginR({ p, angle, rank }) {
const { R } = YoneRules, units = this.line(p, angle, R.range, R.width);
const last = units.filter(u => u.isChamp).at(-1);
const to = this.safeLanding(step(last || p, angle, last ? R.beyond : R.range), p);
const travel = dist(p, to);
const visual = { angle: travel >= 12 ? angleTo(p, to) : angle, distance: Math.max(12, travel),
radius: R.width, x2: to.x, y2: to.y };
for (const unit of units) if (!Mayhem.isImmuneCC(unit)) {
const state = Mayhem.stateOf(unit) || unit;
state.stunUntil = Math.max(state.stunUntil || 0, Game.time + R.impact);
this.effect(_0xd02775(0x14a), unit, { angle, height: 73 });
}
Object.assign(this.st.pos, to);
Mayhem.onMobility(this.st, p, to);
this.animate(this.st.dest ? _0xd02775(0x14b) : _0xd02775(0x14c), R.impact);
this.rTravel = { from: this.W.actorPosition(p.x, p.y), to: this.W.actorPosition(to.x, to.y),
start: Game.time, duration: .085 };
this.effect('r', p, visual);
this.sound('r', p);
this.action = { key: _0xd02775(0x14d), p, angle, rank, units, to, visual, at: Game.time + R.impact };
}
resolveR({ units, to, rank, p, angle, visual }) {
const { R } = YoneRules, half = YoneRules.rDamage(rank, this.s) / 2;
const landed = units.filter(unit => this.valid(unit));
this.effect(_0xd02775(0x14e), p, visual);
this.sound(landed.length ? _0xd02775(0x14f) : _0xd02775(0x14e), to);
for (const unit of landed) {
this.damage(unit, half, _0xd02775(0x129));
if (unit.alive) this.damage(unit, half, _0xd02775(0x12b), false, false, { attackBonus: true });
if (unit.alive && !Mayhem.isImmuneCC(unit)) {
const near = step(to, angle, -100);
if (unit.practiceDummy) Object.assign(unit.pos, this.safeLanding(near, unit));
else Mayhem.displace(unit, near.x, near.y, this.W);
this.knockUp(unit, R.air, 178);
}
this.effect(_0xd02775(0x14d), unit, { angle, height: 65 });
}
}
update() {
if (this.st.dead) return;
const now = Game.time;
if (this.guard && (this.guard.end <= now || this.guard.amount <= 0)) {
this.guard = null;
this.st.yoneShieldUntil = 0;
}
if (this.attack && Mayhem.isHardCC(this.a.unit)) this.cancelBasicAttack(null, true);
if (this.attack && now >= this.attack.swipeAt) {
const { demon } = this.attack;
this.attack.swipeAt = Infinity;
this.sound(demon || this.spirit ? _0xd02775(0x132) : _0xd02775(0x13b));
if (this.attackIndex % 3 === 0) this.sound(demon ? _0xd02775(0x150) : _0xd02775(0x151));
}
if (this.attack && now >= this.attack.at) {
const attack = this.attack;
this.attack = null;
this.strike(attack);
}
if (this.action && now >= this.action.at) {
const action = this.action;
this.action = null;
if (action.key === 'Q' && Mayhem.isHardCC(this.a.unit)) {
this.a.startCd('Q', .1, false);
this.poseUntil = 0;
} else if (action.key === 'Q') this.resolveQ(action);
else if (action.key === 'W') this.resolveW(action);
else if (action.key === 'R') this.beginR(action);
else if (action.key === _0xd02775(0x14d)) this.resolveR(action);
else this.resolveReturn();
}
if (this.dash) this.updateDash();
if (this.spirit && now >= this.st.yoneEUntil && !this.busy()) this.startReturn();
if (this.waves.length) this.updateWaves();
}
advancePose(dt, walking, frame) {
if (!this.a.isPlayer && !this.group.visible) {
this._offAnimDt = (this._offAnimDt || 0) + dt;
if (this._offAnimDt >= 0.1) {
this.rig.mixer.update(this._offAnimDt);
this._offAnimDt = 0;
}
} else {
if (this._offAnimDt) { dt += this._offAnimDt; this._offAnimDt = 0; }
this.rig.mixer.update(dt);
}
const st = this.st;
const [stacks, qUntil, spiritUntil, x, y, angle, shieldUntil] = frame ||
[st.yoneQStacks, st.yoneQUntil, st.yoneEUntil, st.yoneAnchor?.x, st.yoneAnchor?.y, st.yoneAnchor?.angle, st.yoneShieldUntil];
const visible = this.group.visible && this.curName !== _0xd02775(0x152);
const anchor = Number.isFinite(x) && Number.isFinite(y) ? { x, y } : null;
const showBody = visible && anchor && this.W.visibleTo({ ...anchor, team: this.a.team });
this.rig.attackSmear(this.curName, visible, Boolean(anchor));
if (dt > 0) this.rig.fireEvents(this.fx);
if (showBody) {
this.body.group.position.copy(this.W.actorPosition(x, y));
this.body.group.rotation.y = Math.PI / 2 + (angle || 0);
const justStarted = this.body.play(_0xd02775(0x153));

this._bodyAnimDt = (this._bodyAnimDt || 0) + dt;
if (justStarted || this._bodyAnimDt >= 0.05) {
this.body.mixer.update(this._bodyAnimDt);
this._bodyAnimDt = 0;
}
} else {
this._bodyAnimDt = 0;
}
this.body.group.visible = Boolean(showBody);
const q3Ready = stacks === 2 && qUntil > Game.time;
this.rig.setTint(anchor ? 0xffc6d4 : q3Ready ? 0xd4f4ff : 0xffffff);
this.fx.presence(this.rig, this.body, {
visible, stacks: qUntil > Game.time ? stacks || 0 : 0, q3: q3Ready,
shield: shieldUntil > Game.time, spirit: Boolean(anchor), bodyVisible: Boolean(showBody),
});
if (!frame) this.fx.markTargets(this.owner, this.spirit?.marks || null,
YoneRules.value(YoneRules.E.repeat, this.spirit?.rank || 1));
if (!st.recall && this.recallSounds) {
if (Game.time + .025 < this.recallEndsAt) this.effect(_0xd02775(0x154), st.pos);
else this.fx.stopRecall(this.owner);
this.stopRecallSounds();
}
}
healthBarPosition() {
const bone = this.rig.healthBone || this.rig.head;
if (bone) {
const be = bone.matrixWorld.elements;
if (be[12] || be[13] || be[14]) this.bar.set(be[12], be[13], be[14]);
else bone.getWorldPosition(this.bar);
const padding = HEALTH_BAR_OFFSET * this.mesh.scale.y;
this.bar.y += padding;
if (this.rig.head) {
const he = this.rig.head.matrixWorld.elements;
if (he[12] || he[13] || he[14]) this.barHead.set(he[12], he[13], he[14]);
else this.rig.head.getWorldPosition(this.barHead);

this.bar.y = Math.max(this.bar.y, this.barHead.y + 2 * padding);
}
} else {
this.bar.copy(this.group.position);
this.bar.y += this.barHeight;
}
return this.W.engine.projectToScreen(this.bar.x, this.bar.y, this.bar.z);
}
locomotion(walking) {
const goal = walking ? this.spirit ? _0xd02775(0x155) : _0xd02775(0x156) : _0xd02775(0x126);
const speed = walking ? this.s.ms * (1 + this.speedBonus()) / (this.spirit ? 425 : 345) : 1;
const name = this.curName;
if (this.transition?.clip === name && this.transition.goal === goal &&
this.cur.time < this.cur.getClip().duration - .045) return;
let clip;
if (goal === _0xd02775(0x156)) clip = RUN_TRANSITIONS[name];
else if (goal === _0xd02775(0x126)) {
if (name === _0xd02775(0x14c) || name === _0xd02775(0x14b)) clip = _0xd02775(0x157);
else if (name === _0xd02775(0x156) || name === _0xd02775(0xff)) clip = _0xd02775(0x158);
}
if (clip) {
this.transition = { clip, goal };
this.play(clip, { once: true, speed, blend: .065 });
} else {
this.transition = null;
this.play(goal, { blend: .10 });
this.cur?.setEffectiveTimeScale(speed);
}
}
syncPosition(dt, walking = false) {
const { st } = this;
if (st.dead) this.startDeath();
else if (this.dying) this.startRespawn();
this.group.position.copy(this.W.actorPosition(st.pos.x, st.pos.y));
if (this.rTravel) {
const { from, to, start, duration } = this.rTravel;
const t = clamp((Game.time - start) / duration, 0, 1);
if (t < 1) this.group.position.lerpVectors(from, to, 1 - (1 - t) ** 2);
else this.rTravel = null;
}
this.moving = walking;
this.group.position.y += Mayhem.motionLift(st);
const yaw = Math.PI / 2 + (st.facing || 0);
this.group.rotation.y += deltaAngle(yaw, this.group.rotation.y) * (this.busy() || !dt ? 1 : 1 - Math.exp(-dt * 32));
if (st.recall && !st.dead) {
if (this.curName !== _0xd02775(0xbb)) {
const length = this.rig.actions.recall.getClip().duration;
this.play(_0xd02775(0xbb), { once: true, speed: length / (st.recall.end - st.recall.start), restart: true });
this.recallSounds = [this.sound(_0xd02775(0xbb), st.pos), this.sound(_0xd02775(0x159), st.pos)];
this.recallEndsAt = st.recall.end;
this.recallFinishing = false;
}
if (!this.recallFinishing && Game.time >= st.recall.end - 1.1) {
this.recallFinishing = true;
this.recallSounds?.push(this.sound(_0xd02775(0x15a), st.pos));
}
} else if (!st.dead && !this.locked() && !Mayhem.isFrozenPose(st) &&
Game.time >= Math.max(this.poseUntil, this.emoteUntil)) {
this.locomotion(walking);
}
this.advancePose(dt || 0, walking);
}
lateUpdate() {
Mayhem.animateAirborne(this.airborne);
this.fx.update();
}
stopRecallSounds() {
this.recallSounds?.forEach(handle => handle?.stop(.11));
this.recallSounds = null;
}
reset() {
this.action = this.attack = this.dash = this.rTravel = this.transition = null;
this.guard = null;
this.finishSpirit();
this.st.yoneQStacks = this.st.yoneQUntil = this.st.yoneShieldUntil = 0;
this.poseUntil = this.emoteUntil = 0;
this.waves.length = 0;
this.body.group.visible = false;
this.stopRecallSounds();
this.fx.clear();
this.restoreIdle();
}
startDeath() {
if (this.dying) return;
const spirit = this.spirit;
this.reset();
if (spirit) Object.assign(this.st.pos, spirit.anchor);
this.dying = true;
this.play(_0xd02775(0x152), { once: true, restart: true });
this.sound(_0xd02775(0x15b));
}
restoreIdle() { this.dying = false; this.play(_0xd02775(0x126), { restart: true }); }
startRespawn() {
this.dying = false;
this.animate(_0xd02775(0x15c), .8, .88);
this.sound(_0xd02775(0x15d));
}
destroy() {
this.stopRecallSounds();
this.fx.dispose();
this.rig.dispose();
this.body.dispose();
}
}
