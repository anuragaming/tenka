 
import * as THREE from '@m/1cd64a81';
import { OrbitControls, DDSLoader, mergeGeometries } from '@m/1cd64a81';
import { MapgeoParser } from '@m/2541fba4';
import { SknParser } from '@m/9f1f9081';
import { SklParser } from '@m/653e17cb';
import { AnmParser } from '@m/82fc4500';
import { Nav } from '@m/60db7f9e';
import { TerrainHeight } from '@m/4bb20005';
const _0xf3f9fb=["pryjqg==","8f7y9NLYzsTYqr8=","9+vx+4mYg4aR9Of87tjO","4eng7sjGzsLUq6X/tpWT","9uPm6MLNgtnLobk=","9+vx+4mYg4aR9Of869XO","6+Ph98DE","8Po=","8Pqi","9uf9","9uf/","5OL+","9uf69OjGy9PF","9uf69PbNxtHVsA==","7Oj//w==","9/n9","5Pjn+8LD","4eny7sk=","5OL+xQ==","6v73/9M=","4+X989LAytI=","puX9+c3dy9Od+Km3vomJsYOZcX50YCEsWUZaLDo2OCwICRdaqrWv+PLWxtPV4O3u4/LT0Q==","6/n++MTa","0eT6exsX2pbOr66+vJSIgNU=","8en98cCGw9nKia6/tpKeqYedc2J4e2w=","5Pz6tczJ35jNrLs=","5+3g/w==","5u397MDb","t+g=","6On389TF3w==","7eX08tE=","4en1+9TE2w==","7eX08ozYysTbq7m/uI6Eiw==","0snR3e33zNnQtLm3qpOCiqqIZnJlbW1DckcINio=","6OPx+w==","9ePg89XBwNg=","4+3/9vfNw9nerb+r","5Pjn6MjK2sLY5L23utPHiJSQb1x0dHBFREBCeUMlOTcDAwEXoe7j+fzQi8XcobOmsK63g5ydxAw=","puX9+c3dy9Od+Km3vomJsYOZcX50YCE=","4/72/w==","5/76/sbNgtvctOaksIWQ","7eX08g==","8ODn6MA=","6ePk","5+X//cTfzsLYtg==","5+D89cw=","6O3j","8fnh6MTc3A==","9vjh78Lc2sTYtw==","6OX9887G3A==","9uT86srNysbYtrg=","9ePh9dI=","4/786dXPzsLYtw==","6O3988fN3MI=","6+O++cDLx9M=","6uc=","yW0oDciI21cHZ6LytIGJh5OZcH4xev6cjlobhtix7M0=","6O3j/cTH","QRzy9MaIyN9cfmi7+Y0kTdU4kuuqk34GRfeXLCFwcX4Ljcnb8aj78+XQ3sDc7ung","QRzy9MaIy1cGdaW1+bSVD05ZLypfcNyGDXdTgeQ+P3JFOBu8MU4u+PqE5dp6Yqni9ZAgR5+Q3yAtRHRQRh4ZEA==","6On389TF","tfQ=","8enr","4ejg","9eL0","8unx/c3LwNjJobOmtY+Umg==","8unx/c2FzNnTsK6qrc2LgYaI","0f5QNs/Aj9LIvSppXpTHjDZdbCp8+aWDWRRVJajr+H4GjcnZ7+CvwfjG7P6X","8unx/c3LwNjJobOmq4WUmpqOZm4=","zuRQLs/Pj9rUB2G8+YsGVEqII86A3q/HlpdYYjo4NjoAHlMt5OrI2rOE/8B6bKmm9RhygxBDfnMtf3NLyIu0UGUnO5nVBghWCfZqKDqAxMbcnLejMGJgksM=","8unx/c2F3N7coK6g","8OL3/8fBwdPZ","9u31/w==","8+3h48jGyJbLoajg+Y2GnqOVcGN+dk9JXl1PKyY+bFQQAhoc7vritvvIxNPN4KC8tK+QvpiVmj0H","puX9+c3dy9Od+LugtoqCjYGjdW9jbHpeEw==","8+3h48jGyJbLoajg+Y2GnqOVcGN+dk9JXl1PKyY+bFQQAhoc7vritu7FxsLVpbX8kfyOi4GulnVke3UZI0VZVyMjITdBHgoVSaTm8+n2zt3c062Ivq2xgp7P8Q==","8OL6/M7awpbbqKSzrcCAnJSPcF54dXodJw==","puX9+c3dy9Od+Kazqb+BnJSbbm9/bCE=","puX9+c3dy9Od+KSiuJGSi6qacWt2dXpIWQo="];(function(a,n){while(n--)a.push(a.shift());})(_0xf3f9fb,0x18);const _0xaf37ae=(function(){const c={},td=new TextDecoder();return function(k){k-=0xb1;if(c[k]!==undefined)return c[k];const b=atob(_0xf3f9fb[k]),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i)^((0x85+(i*7))&255);return(c[k]=td.decode(u));};})();
export const GROUND_Y = -188;
const LOW_MEMORY_GRAPHICS_KEY = "tenka.lowMemoryGraphics.v2";
const LOW_MEMORY_TEXTURE_SIZE = 1024;
const CHAMPION_VIEWS = {
first: { fov: 66, distance: 20, height: 145, shoulder: 0, focus: 640, focusHeight: 0 },
second: { fov: 53, distance: 465, height: 250, shoulder: 0, focus: 30, focusHeight: 72 },
third: { fov: 55, distance: -525, height: 300, shoulder: 110, focus: 165, focusHeight: 65 },
};
 
function decodeDdsToDataTexture(buffer, isLightmap, maxDim = 256) {
const dv = new DataView(buffer);
if (dv.byteLength < 128 || dv.getUint32(0, true) !== 0x20534444) return null; 
const srcH = dv.getUint32(12, true);
const srcW = dv.getUint32(16, true);
const fourCC = dv.getUint32(84, true);
const isDxt1 = fourCC === 0x31545844; 
const isDxt3 = fourCC === 0x33545844; 
const isDxt5 = fourCC === 0x35545844; 
if (!srcW || !srcH || (!isDxt1 && !isDxt3 && !isDxt5)) return null;
const blockBytes = isDxt1 ? 8 : 16;
const mipCount = Math.max(1, dv.getUint32(28, true));
let width = srcW, height = srcH, offset = 128;
for (let mip = 1; mip < mipCount && (width > maxDim || height > maxDim); mip++) {
const next = offset + Math.ceil(width / 4) * Math.ceil(height / 4) * blockBytes;
const w = Math.max(1, width >>> 1), h = Math.max(1, height >>> 1);
if (next + Math.ceil(w / 4) * Math.ceil(h / 4) * blockBytes > dv.byteLength) break;
offset = next;
width = w;
height = h;
}
let step = 1;
while (width / step > maxDim || height / step > maxDim) step *= 2;
const dstW = Math.max(1, Math.floor(width / step));
const dstH = Math.max(1, Math.floor(height / step));
const rgba = new Uint8Array(dstW * dstH * 4);
const bytes = new Uint8Array(buffer);
const bw = Math.ceil(width / 4);
const c = new Uint8Array(16);
const aLut = new Uint8Array(8);
for (let dy = 0; dy < dstH; dy++) {
const sy = dy * step;
const by = sy >> 2;
const py = sy & 3;
for (let dx = 0; dx < dstW; dx++) {
const sx = dx * step;
const bx = sx >> 2;
const px = sx & 3;
const off = offset + (by * bw + bx) * blockBytes;
if (off + blockBytes > bytes.length) continue;
let cOff = off;
let aVal = 255;
const pi = py * 4 + px;
if (isDxt3) {
aVal = ((bytes[off + (pi >> 1)] >>> ((pi & 1) * 4)) & 15) * 17;
cOff = off + 8;
} else if (isDxt5) {
const a0 = bytes[off], a1 = bytes[off + 1];
aLut[0] = a0; aLut[1] = a1;
if (a0 > a1) {
for (let i = 1; i <= 6; i++) aLut[i + 1] = ((7 - i) * a0 + i * a1) / 7;
} else {
for (let i = 1; i <= 4; i++) aLut[i + 1] = ((5 - i) * a0 + i * a1) / 5;
aLut[6] = 0; aLut[7] = 255;
}
const aBits = pi < 8
? (bytes[off + 2] | (bytes[off + 3] << 8) | (bytes[off + 4] << 16))
: (bytes[off + 5] | (bytes[off + 6] << 8) | (bytes[off + 7] << 16));
const aIdx = (aBits >>> ((pi & 7) * 3)) & 7;
aVal = aLut[aIdx];
cOff = off + 8;
}
const c0 = bytes[cOff] | (bytes[cOff + 1] << 8);
const c1 = bytes[cOff + 2] | (bytes[cOff + 3] << 8);
const r0 = ((c0 >> 11) & 31) * 255 / 31, g0 = ((c0 >> 5) & 63) * 255 / 63, b0 = (c0 & 31) * 255 / 31;
const r1 = ((c1 >> 11) & 31) * 255 / 31, g1 = ((c1 >> 5) & 63) * 255 / 63, b1 = (c1 & 31) * 255 / 31;
c[0] = r0; c[1] = g0; c[2] = b0; c[3] = 255;
c[4] = r1; c[5] = g1; c[6] = b1; c[7] = 255;
if (c0 > c1 || !isDxt1) {
c[8] = (2 * r0 + r1) / 3; c[9] = (2 * g0 + g1) / 3; c[10] = (2 * b0 + b1) / 3; c[11] = 255;
c[12] = (r0 + 2 * r1) / 3; c[13] = (g0 + 2 * g1) / 3; c[14] = (b0 + 2 * b1) / 3; c[15] = 255;
} else {
c[8] = (r0 + r1) / 2; c[9] = (g0 + g1) / 2; c[10] = (b0 + b1) / 2; c[11] = 255;
c[12] = 0; c[13] = 0; c[14] = 0; c[15] = 0;
}
const bits = dv.getUint32(cOff + 4, true);
const ci = ((bits >>> (pi * 2)) & 3) * 4;
const dst = (dy * dstW + dx) * 4;
rgba[dst] = c[ci];
rgba[dst + 1] = c[ci + 1];
rgba[dst + 2] = c[ci + 2];
rgba[dst + 3] = isDxt1 ? c[ci + 3] : aVal;
}
}
const tex = new THREE.DataTexture(rgba, dstW, dstH, THREE.RGBAFormat);
tex.wrapS = THREE.RepeatWrapping;
tex.wrapT = THREE.RepeatWrapping;
tex.flipY = false;
tex.generateMipmaps = false;
tex.minFilter = THREE.LinearFilter;
tex.magFilter = THREE.LinearFilter;
tex.colorSpace = isLightmap ? THREE.LinearSRGBColorSpace : THREE.SRGBColorSpace;
tex.userData.sourceSize = Math.max(srcW, srcH);
tex.needsUpdate = true;
return tex;
}
 
async function runPool(items, concurrency, worker) {
let idx = 0;
const workers = Array.from({ length: Math.min(concurrency, items.length) }, async () => {
while (idx < items.length) {
const cur = items[idx++];
await worker(cur);
}
});
await Promise.all(workers);
}
export class Map3DEngine {
constructor(container, apiUrl = _0xaf37ae(0xb2), performanceMode = false) {
this.container = container;
this.apiUrl = apiUrl;
this.isMobile = /iPhone|iPad|iPod|Android|Mobile/i.test(navigator.userAgent)
|| /[?&]mobile=1\b/i.test(location.search)
|| (navigator.maxTouchPoints > 1 && Math.min(window.innerWidth, window.innerHeight) < 900);
try { this.lowMemoryGraphics = sessionStorage.getItem(LOW_MEMORY_GRAPHICS_KEY) === '1'; } catch {}
this.scene = null;
this.camera = null;
this.renderer = null;
this.controls = null;
this.ddsLoader = new DDSLoader();
this.texLoader = new THREE.TextureLoader();
this.currentMapId = _0xaf37ae(0xb3);
this.terrainHeight = new TerrainHeight(GROUND_Y);
this.isSwitchingMap = false;
this.manifest = null;
this.mapBounds = { minX: -500, maxX: 13300, minZ: -500, maxZ: 13300 };
this.visionCanvas = document.createElement(_0xaf37ae(0xb4));
this.visionCanvas.width = this.visionCanvas.height = this.isMobile ? 128 : 256;
this.visionContext = this.visionCanvas.getContext(_0xaf37ae(0xb5));
this.visionTexture = new THREE.CanvasTexture(this.visionCanvas);
this.visionTexture.generateMipmaps = false;
this.visionTexture.minFilter = THREE.LinearFilter;
this.visionBounds = new THREE.Vector4();
this.grassTime = { value: 0 };
this.lastVisionUpdate = -Infinity;
this.visionPaths = new WeakMap();
this.drawnVision = [];
this.visionRays = Array.from({ length: 48 }, (_, i) => {
const angle = i * Math.PI / 24;
return [Math.cos(angle), Math.sin(angle)];
});

this.textureCache = new Map();
this.pendingTextures = new Map();
this.decodedTextureSources = new Map();
this.textureDecodeSize = this.isMobile || this.lowMemoryGraphics ? 256 : 512;
this.sknDataCache = new Map();
this.sklDataCache = new Map();
this.anmClipCache = new Map();
this.allMaterials = [];

this.groups = {
map: new THREE.Group(),
turrets: new THREE.Group(),
structures: new THREE.Group(),
minions: new THREE.Group(),
shopkeepers: new THREE.Group(),
frostgates: new THREE.Group(),
poros: new THREE.Group(),
weather: new THREE.Group(),
gameplay: new THREE.Group(),
lane: new THREE.Group(), 
};

this.mixers = [];
this.interactiveShopkeepers = [];
this.poroAgents = [];
this.minionAgents = [];
this.skipStaticMinions = false; 
this.minionTemplates = new Map();
this.weatherSystem = null;
this.weatherTime = { value: 0 };
this.lightmapsEnabled = true;

this.cameraMode = null;
this.cameraOffset = new THREE.Vector3(0, 1750, -1380);
this.orbitOffset = new THREE.Vector3();
this.orbitAngles = new THREE.Spherical();
this.viewFacing = null;
this.zoomScale = 1.0;
this.raycaster = new THREE.Raycaster();
this.pickSphere = new THREE.Sphere();
this.pickPoint = new THREE.Vector3();
this.groundHit = new THREE.Vector3();
this.terrainHit = new THREE.Vector3();
this.viewFrustum = new THREE.Frustum();
this.viewProjection = new THREE.Matrix4();
this.viewSphere = new THREE.Sphere();
this.groundPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), -GROUND_Y);
this._tmpVec = new THREE.Vector3();
this._tmpNDC = new THREE.Vector2();
this.initScene(performanceMode);
this.initWeatherParticles();
}
initScene(performanceMode) {
this.scene = new THREE.Scene();
this.scene.matrixAutoUpdate = false;
this.scene.background = new THREE.Color(0x071324);
this.scene.fog = new THREE.FogExp2(0x09192e, 0.000042);
const w = this.container.clientWidth || window.innerWidth;
const h = this.container.clientHeight || window.innerHeight;
this.camera = new THREE.PerspectiveCamera(45, w / h, 15, 45000);
this.camera.position.set(1600, GROUND_Y + this.cameraOffset.y, 1600 + this.cameraOffset.z);
this.renderer = new THREE.WebGLRenderer({
antialias: !performanceMode && !this.isMobile && !this.lowMemoryGraphics,
precision: this.isMobile ? _0xaf37ae(0xb6) : _0xaf37ae(0xb7),
stencil: !this.isMobile,
powerPreference: this.isMobile ? _0xaf37ae(0xb8) : _0xaf37ae(0xb9),
});
this.supportsS3TC = !!this.renderer.extensions.has(_0xaf37ae(0xba));
const pixelRatioCap = this.isMobile ? (this.lowMemoryGraphics ? 1.25 : 1.5) : 2;
this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, pixelRatioCap));
this.renderer.setSize(w, h);
this.viewportWidth = w;
this.viewportHeight = h;
this.bindGraphicsEvents();
this.renderer.outputColorSpace = THREE.SRGBColorSpace;
this.renderer.toneMapping = (this.isMobile || performanceMode) ? THREE.LinearToneMapping : THREE.ACESFilmicToneMapping;
this.renderer.toneMappingExposure = (this.isMobile || performanceMode) ? 1.04 : 1.12;
this.container.appendChild(this.renderer.domElement);
this.controls = new OrbitControls(this.camera, this.renderer.domElement);
this.controls.target.set(1600, GROUND_Y, 1600);
this.controls.enableDamping = true;
this.controls.dampingFactor = 0.1;
this.controls.maxDistance = 6500;
this.controls.minDistance = 550;
this.controls.minPolarAngle = 0.08;
this.controls.maxPolarAngle = Math.PI * 0.48;
this.controls.enableRotate = false;
this.controls.enablePan = false;
this.controls.mouseButtons = { LEFT: null, MIDDLE: THREE.MOUSE.DOLLY, RIGHT: null };
this.controls.touches.TWO = THREE.TOUCH.DOLLY_ROTATE;
this.setCameraMode(_0xaf37ae(0xbb));
const hemiLight = new THREE.HemisphereLight(0xd4f1ff, 0x1d3557, 1.32);
hemiLight.position.set(0, 8000, 0);
this.scene.add(hemiLight);
const dirLight = new THREE.DirectionalLight(0xe0f4ff, 1.42);
dirLight.position.set(4500, 9500, 8500);
this.scene.add(dirLight);
const rimLight = new THREE.DirectionalLight(0x48cae4, 0.62);
rimLight.position.set(-5000, 4000, -3000);
this.scene.add(rimLight);
for (const group of Object.values(this.groups)) {

group.matrixAutoUpdate = false;
this.scene.add(group);
}
}
initWeatherParticles() {
if (this.isMobile) { this.weatherSystem = null; this.groups.weather.visible = false; return; }
const count = 900;
const geo = new THREE.BufferGeometry();
const positions = new Float32Array(count * 3);
const velocities = new Float32Array(count * 3);
for (let i = 0; i < count; i++) {
positions[i * 3] = Math.random() * 14000 - 500;
positions[i * 3 + 1] = Math.random() * 3500 - 600;
positions[i * 3 + 2] = Math.random() * 14000 - 500;
velocities[i * 3] = -60 - Math.random() * 90;
velocities[i * 3 + 1] = -140 - Math.random() * 120;
velocities[i * 3 + 2] = 30 + Math.random() * 60;
}
geo.setAttribute(_0xaf37ae(0xbc), new THREE.BufferAttribute(positions, 3));
geo.setAttribute(_0xaf37ae(0xbd), new THREE.BufferAttribute(velocities, 3));

geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(6500, 1150, 6500), 14500);
this.weatherTime = { value: 0 };
const mat = new THREE.PointsMaterial({
color: 0xdff6ff,
size: 22,
transparent: true,
opacity: 0.65,
depthWrite: false,
});
mat.onBeforeCompile = shader => {
shader.uniforms.weatherTime = this.weatherTime;
shader.vertexShader = _0xaf37ae(0xbe) + shader.vertexShader;
shader.vertexShader = shader.vertexShader.replace(_0xaf37ae(0xbf), `
                float ageAtStart = (2900.0 - position.y) / -fallVelocity.y;
                float lifetime = 3500.0 / -fallVelocity.y;
                float age = mod(weatherTime + ageAtStart, lifetime);
                vec3 transformed = position + fallVelocity * (age - ageAtStart);
            `);
};
this.weatherSystem = new THREE.Points(geo, mat);
this.groups.weather.add(this.weatherSystem);
}
resize() {
this.canvasRect = null;
const w = this.container.clientWidth || window.innerWidth;
const h = this.container.clientHeight || window.innerHeight;
this.camera.aspect = w / h;
this.camera.updateProjectionMatrix();
if (!this.graphicsLost) this.renderer.setSize(w, h);
this.viewportWidth = w;
this.viewportHeight = h;
}
get followsChampion() { return Object.hasOwn(CHAMPION_VIEWS, this.cameraMode); }

get screenXSign() { return this.followsChampion ? 1 : -1; }
aimMobaCamera() {
const target = this.controls.target;
this.camera.position.copy(target).addScaledVector(this.cameraOffset, this.zoomScale);
this.camera.lookAt(target);
}
setCameraMode(mode) {
const view = Object.hasOwn(CHAMPION_VIEWS, mode) ? CHAMPION_VIEWS[mode] : null;
const nextMode = view || mode === _0xaf37ae(0xc0) ? mode : _0xaf37ae(0xbb);
if (this.cameraMode === nextMode) return;
this.cameraMode = nextMode;
this.viewFacing = null;
this.renderer.domElement.classList.toggle(_0xaf37ae(0xc1), this.screenXSign < 0);
this.controls.enabled = nextMode === _0xaf37ae(0xc0);
this.camera.fov = view?.fov ?? 45;
this.camera.near = view ? 8 : 15;
this.camera.updateProjectionMatrix();
if (!view) this.aimMobaCamera();
if (this.controls.enabled) this.controls.update();
}
rotateFreeCamera(dx, dy) {
const { target, minPolarAngle, maxPolarAngle } = this.controls;
const step = 2 * Math.PI / Math.max(1, this.renderer.domElement.clientHeight);
this.orbitAngles.setFromVector3(this.orbitOffset.copy(this.camera.position).sub(target));
this.orbitAngles.theta -= dx * step * this.screenXSign;
this.orbitAngles.phi = THREE.MathUtils.clamp(this.orbitAngles.phi - dy * step, minPolarAngle, maxPolarAngle);
this.camera.position.copy(target).add(this.orbitOffset.setFromSpherical(this.orbitAngles));
this.controls.update();
this.camera.updateMatrixWorld();
}
aimChampionCamera(position, facing, dt) {
const view = CHAMPION_VIEWS[this.cameraMode];
const previous = this.viewFacing ?? facing;
const delta = facing - previous;
this.viewFacing = previous + Math.atan2(Math.sin(delta), Math.cos(delta)) * (1 - Math.exp(-dt * 15));
const fx = Math.cos(this.viewFacing), fz = -Math.sin(this.viewFacing);
const x = position.x + fx * view.distance - fz * view.shoulder;
const z = position.z + fz * view.distance + fx * view.shoulder;
const ground = this.terrainHeight.actorGround(x, z);
this.camera.position.set(x, Math.max(position.y + view.height, ground + 65), z);
this.controls.target.set(position.x + fx * view.focus, position.y + view.focusHeight, position.z + fz * view.focus);
this.camera.lookAt(this.controls.target);
this.camera.updateMatrixWorld();
}
setCameraTarget(wx, wz) {
const dx = wx - this.controls.target.x;
const dz = wz - this.controls.target.z;
this.controls.target.set(wx, GROUND_Y, wz);
if (this.cameraMode === _0xaf37ae(0xc0)) {
this.camera.position.x += dx;
this.camera.position.z += dz;
this.controls.update();
} else this.aimMobaCamera();
this.camera.updateMatrixWorld();
}
zoomBy(factor) {
if (this.cameraMode !== _0xaf37ae(0xbb)) return;
this.zoomScale = Math.max(0.55, Math.min(1.65, this.zoomScale * factor));
this.aimMobaCamera();
}
setBrightness(pct) {
const base = (this.isMobile || this.performanceMode) ? 1.04 : 1.12;
this.renderer.toneMappingExposure = base * (pct / 100);
}
setPerformanceMode(enabled) {
enabled = !!enabled;
if (this.performanceMode === enabled) return;
this.performanceMode = enabled;
const nextTm = (this.isMobile || enabled) ? THREE.LinearToneMapping : THREE.ACESFilmicToneMapping;
if (this.renderer && this.renderer.toneMapping !== nextTm) {
this.renderer.toneMapping = nextTm;
for (const mat of this.allMaterials) mat.needsUpdate = true;
}
this.canvasRect = null;
this.lastVisionUpdate = -Infinity;
this.visionPaths = new WeakMap();
this.applyTerrainBatches();
}
setLightmaps(enabled) {
enabled = Boolean(enabled) && !this.lowMemoryGraphics;
this.lightmapsEnabled = enabled;
const materials = this.allMaterials;
const pending = new Map();
for (const mat of materials) {
const data = mat.userData;
if (!data.lmTex && !data.lmPath) continue;
const lightMap = enabled ? data.lmTex || null : null;
if (mat.lightMap !== undefined && mat.lightMap !== lightMap) {
mat.lightMap = lightMap;
mat.needsUpdate = true;
}
if (!enabled || !data.lmPath || data.lmTex || data.loadingLightmap) continue;
data.loadingLightmap = true;
if (!pending.has(data.lmPath)) pending.set(data.lmPath, []);
pending.get(data.lmPath).push(mat);
}
if (!pending.size) return;
void runPool([...pending], this.isMobile ? 3 : 6, async ([path, group]) => {
const texture = await this.loadRiotTexture(path, true);
if (materials !== this.allMaterials) return;
if (texture && group[0].userData.lmUv1) { texture.channel = 1; }
for (const mat of group) {
mat.userData.loadingLightmap = false;
mat.userData.lmTex = texture;
if (!texture) mat.userData.lmPath = '';
if (texture && this.lightmapsEnabled) { mat.lightMap = texture; mat.needsUpdate = true; }
}
});
}
setTextureQuality(materials, quality) {
const anisotropy = Math.min(this.renderer.capabilities.getMaxAnisotropy() || 1, { low: 1, medium: 2, high: 4, ultra: 4 }[quality] ?? 1);
const mipmaps = !this.isMobile && (quality === _0xaf37ae(0xc2) || quality === _0xaf37ae(0xc3));
for (const material of materials) {
const texture = material?.map;
if (!texture || texture.userData?.cpuReleased) continue;
let changed = false;
if (texture.isDataTexture && texture.generateMipmaps !== mipmaps) {
texture.generateMipmaps = mipmaps;
texture.minFilter = mipmaps ? THREE.LinearMipmapLinearFilter : THREE.LinearFilter;
changed = true;
}
if (texture.anisotropy !== anisotropy) {
texture.anisotropy = anisotropy;
changed = true;
}
if (changed && texture.image) texture.needsUpdate = true;
}
}
setEnvironmentQuality(quality) {
if (this.lowMemoryGraphics || this.isMobile) quality = _0xaf37ae(0xc4);
if (this.environmentQuality === quality && this.environmentMaterials === this.allMaterials) return;
this.environmentQuality = quality;
this.environmentMaterials = this.allMaterials;
this.setTextureQuality(this.allMaterials, quality);
}
refreshDecodedTextures() {
if (this.decodedTextureRefresh) { this.decodedTextureRefreshQueued = true; return; }
const size = this.textureDecodeSize;
const sources = [...this.decodedTextureSources.entries()];
this.decodedTextureRefresh = runPool(sources, 3, async ([key, source]) => {
if (this.textureDecodeSize !== size || this.decodedTextureSources.get(key) !== source) return;
const texture = this.textureCache.get(key);
if (!texture || Math.min(source.size, texture.userData.sourceSize) === Math.min(size, texture.userData.sourceSize)) return;
const decoded = await this.fetchDecodedTexture(source.url, source.isLightmap, size);
if (!decoded) return;
if (this.textureDecodeSize === size && this.textureCache.get(key) === texture) {
texture.image = decoded.image;
texture.needsUpdate = true;
source.size = size;
}
decoded.dispose();
}).finally(() => {
this.decodedTextureRefresh = null;
if (this.textureDecodeSize !== size || this.decodedTextureRefreshQueued) {
this.decodedTextureRefreshQueued = false;
this.refreshDecodedTextures();
}
});
}
setWeather(enabled, quality) {
this.groups.weather.visible = !!enabled;
if (this.weatherSystem) {
const geometry = this.weatherSystem.geometry;
const fraction = { low: .16, medium: .35, high: .65, ultra: 1 }[quality] ?? 1;
geometry.setDrawRange(0, Math.round(geometry.attributes.position.count * fraction));
}
}
setAmbientEntities(enabled) {
this.groups.minions.visible = !!enabled;
this.groups.poros.visible = !!enabled;
}
raycastGround(clientX, clientY) {
this.pointerRay(clientX, clientY);
const ray = this.raycaster.ray;
const hit = ray.intersectPlane(this.groundPlane, this.groundHit);
if (!hit || (this.currentMapId !== _0xaf37ae(0xc5) && this.currentMapId !== _0xaf37ae(0xc6)) || Math.abs(ray.direction.y) < .15) return hit;
const projected = this.terrainHit.copy(hit);
for (let i = 0; i < 5; i++) {
const h = this.terrainHeight.sample(projected.x, projected.z);
if (h === null) break;
if (Math.abs(h - projected.y) < .25) return projected;
const offset = (h - projected.y) / ray.direction.y;
projected.addScaledVector(ray.direction, offset);
}
return this.terrainHeight.sample(projected.x, projected.z) === null ? hit : projected;
}
pointerRay(clientX, clientY) {
const rect = this.canvasRect ||= this.renderer.domElement.getBoundingClientRect();
this._tmpNDC.x = (((clientX - rect.left) / rect.width) * 2 - 1) * this.screenXSign;
this._tmpNDC.y = -((clientY - rect.top) / rect.height) * 2 + 1;
this.raycaster.setFromCamera(this._tmpNDC, this.camera);
}
raycastShopkeeper(clientX, clientY, approximate = false) {
if (!this.interactiveShopkeepers.length) return null;
if (approximate) return this.pickBoundingMesh(clientX, clientY, this.interactiveShopkeepers)?.userData || null;
this.pointerRay(clientX, clientY);
const hits = this.raycaster.intersectObjects(this.interactiveShopkeepers, true);
if (!hits.length) return null;
let obj = hits[0].object;
while (obj && !obj.userData?.interactive && obj.parent) obj = obj.parent;
return obj?.userData || hits[0].object.userData;
}
pickBoundingMesh(clientX, clientY, meshes) {
if (!meshes.length) return null;
this.pointerRay(clientX, clientY);
let closest = null, distance = Infinity;
for (const mesh of meshes) {
if (!mesh?.visible || !mesh.geometry) continue;
if (!mesh.geometry.boundingSphere) mesh.geometry.computeBoundingSphere();
this.pickSphere.copy(mesh.geometry.boundingSphere).applyMatrix4(mesh.matrixWorld);
const hit = this.raycaster.ray.intersectSphere(this.pickSphere, this.pickPoint);
if (!hit) continue;
const next = hit.distanceToSquared(this.raycaster.ray.origin);
if (next < distance) { closest = mesh; distance = next; }
}
return closest;
}
raycastStructure(clientX, clientY, meshes) {
if (!meshes.length) return null;
this.pointerRay(clientX, clientY);
return this.raycaster.intersectObjects(meshes, false)[0]?.object.userData.id ?? null;
}
pickStructureBounds(clientX, clientY, structures) {
if (!structures.length) return null;
this.pointerRay(clientX, clientY);
let closest = null, distance = Infinity;
for (const s of structures) {
this.pickSphere.center.set(s.wx, s.wy + s.hOff * .42, s.wz);
this.pickSphere.radius = Math.max(s.r, s.hOff * .47);
const hit = this.raycaster.ray.intersectSphere(this.pickSphere, this.pickPoint);
if (!hit) continue;
const next = hit.distanceToSquared(this.raycaster.ray.origin);
if (next < distance) { closest = s; distance = next; }
}
return closest;
}
highlightShopkeeper(selected) {
for (const mesh of this.interactiveShopkeepers) {
const { outline } = mesh.userData;
if (outline) outline.visible = mesh.userData === selected;
}
}
projectToScreen(wx, wy, wz) {
this._tmpVec.set(wx, wy, wz).project(this.camera);
return {
x: (this._tmpVec.x * this.screenXSign * 0.5 + 0.5) * this.viewportWidth,
y: (-this._tmpVec.y * 0.5 + 0.5) * this.viewportHeight,
visible: this._tmpVec.z >= -1 && this._tmpVec.z <= 1,
};
}
refreshFrustum() {
this.viewProjection.multiplyMatrices(this.camera.projectionMatrix, this.camera.matrixWorldInverse);
this.viewFrustum.setFromProjectionMatrix(this.viewProjection);
}
inView(x, y, z, radius) {
this.viewSphere.center.set(x, y, z);
this.viewSphere.radius = radius;
return this.viewFrustum.intersectsSphere(this.viewSphere);
}
 
async loadMap(mapId = _0xaf37ae(0xb3), onProgress = null) {
if (![_0xaf37ae(0xb3), _0xaf37ae(0xc5), _0xaf37ae(0xc6)].includes(mapId)) mapId = _0xaf37ae(0xb3);
if (this.isSwitchingMap) return this.manifest;
this.isSwitchingMap = true;
this.currentMapId = mapId;
this.terrainHeight.clear();
const report = (pct, msg) => { if (onProgress) onProgress(pct, msg); };
try {

const disposedGeometries = new Set();
for (const key of [_0xaf37ae(0xc7), _0xaf37ae(0xc8), _0xaf37ae(0xc9), _0xaf37ae(0xca), _0xaf37ae(0xcb), _0xaf37ae(0xcc), _0xaf37ae(0xcd)]) {
const grp = this.groups[key];
while (grp.children.length > 0) {
const child = grp.children[0];
grp.remove(child);
if (child.geometry && !disposedGeometries.has(child.geometry)) {
child.geometry.dispose();
disposedGeometries.add(child.geometry);
}
}
}
this.terrainBatches = null;
this.terrainOriginals = null;
for (const mat of this.allMaterials) mat.dispose();
if (this.isMobile) {
for (const tex of this.textureCache.values()) tex?.dispose?.();
this.textureCache.clear();
this.decodedTextureSources.clear();
}
this.mixers = [];
this.interactiveShopkeepers = [];
this.poroAgents = [];
this.minionAgents = [];
this.allMaterials = [];

report(10, `Đang đọc dữ liệu WAD cho bản đồ ${mapId}...`);
const manUrl = window.TenkaMapUrl ? window.TenkaMapUrl(_0xaf37ae(0xce), { map: mapId }) : `${this.apiUrl}?action=manifest&map=${encodeURIComponent(mapId)}`;
const res = await fetch(manUrl, { cache: _0xaf37ae(0xcf) });
if (!res.ok) throw new Error(`HTTP ${res.status} khi tải manifest (${mapId})`);
this.manifest = await res.json();
if (this.manifest.status !== _0xaf37ae(0xd0)) {
throw new Error(this.manifest.message || _0xaf37ae(0xd1));
}
if (this.manifest.minimap?.bounds) {
this.mapBounds = this.manifest.minimap.bounds;
}
this.lastVisionUpdate = -Infinity;
const info = this.manifest.mapInfo || {};
if (info.skyColor !== undefined) this.scene.background = new THREE.Color(info.skyColor);
if (info.fogColor !== undefined) this.scene.fog = new THREE.FogExp2(info.fogColor, 0.000042);
if (this.weatherSystem && info.particleColor !== undefined) {
this.weatherSystem.material.color.setHex(info.particleColor);
}

report(25, `Đang tải địa hình 3D (${this.manifest.mapgeo?.meshCount || 0} Meshes)...`);
const mgUrl = window.TenkaMapUrl ? window.TenkaMapUrl(_0xaf37ae(0xd2), { map: mapId }) : `${this.apiUrl}?action=mapgeo&map=${encodeURIComponent(mapId)}`;
const mapgeoRes = await fetch(mgUrl);
if (!mapgeoRes.ok) throw new Error(`Không thể tải ${mapId}.mapgeo`);
let mapgeoBuffer = await mapgeoRes.arrayBuffer();
report(38, _0xaf37ae(0xd3));
let parsedMapgeo = MapgeoParser.parse(mapgeoBuffer);
mapgeoBuffer = null;
await this.buildMapGeometry(parsedMapgeo, report);
parsedMapgeo = null;

report(82, _0xaf37ae(0xd4));
await this.buildAllEntities();
this.setLightmaps(this.lightmapsEnabled);
report(100, `Hoàn tất: ${info.title || mapId}`);
return this.manifest;
} finally {
this.isSwitchingMap = false;
}
}
releaseTextureCpu(tex) {
if (!tex || tex.userData?.cpuReleased || this.graphicsLost) return;
try {
if (tex.isCompressedTexture && Array.isArray(tex.mipmaps) && tex.mipmaps.length) {
const maxDim = (this.isMobile || this.lowMemoryGraphics || this.environmentQuality === _0xaf37ae(0xc4) || this.environmentQuality === _0xaf37ae(0xd5)) ? 512 : 1024;
const cut = tex.mipmaps.findIndex(m => Math.max(m.width, m.height) <= maxDim);
if (cut > 0) {
tex.mipmaps = tex.mipmaps.slice(cut);
tex.source = new THREE.Source({ width: tex.mipmaps[0].width, height: tex.mipmaps[0].height });
}
tex.anisotropy = Math.min(this.renderer.capabilities.getMaxAnisotropy() || 1, this.isMobile ? 1 : 4);
tex.needsUpdate = true;
this.renderer.initTexture(tex);
for (let i = 0; i < tex.mipmaps.length; i++) tex.mipmaps[i] = { width: tex.mipmaps[i].width, height: tex.mipmaps[i].height, data: null };
tex.userData.cpuReleased = true;
} else if (tex.isDataTexture && tex.image?.data) {
tex.anisotropy = 1;
tex.needsUpdate = true;
this.renderer.initTexture(tex);
tex.image = { width: tex.image.width, height: tex.image.height, data: null };
tex.userData.cpuReleased = true;
}
} catch {}
}
loadRiotTexture(hashOrPath, isLightmap = false) {
if (!hashOrPath) return Promise.resolve(null);
const key = `${hashOrPath}_${isLightmap ? 'lm' : 'diff'}`;
if (this.textureCache.has(key)) return Promise.resolve(this.textureCache.get(key));
if (this.pendingTextures.has(key)) return this.pendingTextures.get(key);
const pending = this.loadMapTexture(hashOrPath, key, isLightmap).then(texture => {
if (texture) {
if (this.lowMemoryGraphics && !texture.isCompressedTexture && !texture.isDataTexture) this.limitMapTexture(texture);
this.releaseTextureCpu(texture);
this.textureCache.set(key, texture);
}
return texture;
}).finally(() => this.pendingTextures.delete(key));
this.pendingTextures.set(key, pending);
return pending;
}
loadMapTexture(hashOrPath, key, isLightmap) {
const param = hashOrPath.startsWith(_0xaf37ae(0xd6))
? `hash=${encodeURIComponent(hashOrPath)}`
: `path=${encodeURIComponent(hashOrPath)}`;
const ddsUrl = window.TenkaMapUrl ? window.TenkaMapUrl(_0xaf37ae(0xd7), { id: hashOrPath, format: _0xaf37ae(0xd8) }) : `${this.apiUrl}?action=tex&${param}&format=dds`;
const pngUrl = window.TenkaMapUrl ? window.TenkaMapUrl(_0xaf37ae(0xd7), { id: hashOrPath, format: _0xaf37ae(0xd9) }) : `${this.apiUrl}?action=tex&${param}&format=png`;
const loadPng = () => new Promise(resolve => {
this.texLoader.load(pngUrl, texture => {
texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
texture.flipY = false;
texture.colorSpace = isLightmap ? THREE.LinearSRGBColorSpace : THREE.SRGBColorSpace;
texture.needsUpdate = true;
resolve(texture);
}, undefined, () => resolve(null));
});
if (!this.supportsS3TC) {
const size = this.isMobile ? 256 : this.textureDecodeSize;
return this.fetchDecodedTexture(ddsUrl, isLightmap, size).then(tex => tex || loadPng());
}
return new Promise((resolve) => {
this.ddsLoader.load(
ddsUrl,
(tex) => {
tex.wrapS = THREE.RepeatWrapping;
tex.wrapT = THREE.RepeatWrapping;
tex.colorSpace = isLightmap ? THREE.LinearSRGBColorSpace : THREE.SRGBColorSpace;
tex.needsUpdate = true;
resolve(tex);
},
undefined,
() => loadPng().then(resolve)
);
});
}
async fetchDecodedTexture(url, isLightmap, size) {
try {
const response = await fetch(url);
return response.ok ? decodeDdsToDataTexture(await response.arrayBuffer(), isLightmap, size) : null;
} catch {
return null;
}
}
limitMapTexture(texture) {
if (!texture || texture.userData?.cpuReleased) return;
const image = texture.image;
if (!image || Math.max(image.width, image.height) <= LOW_MEMORY_TEXTURE_SIZE) return;
if (texture.isCompressedTexture) {
const mip = texture.mipmaps.findIndex(({ width, height }) => Math.max(width, height) <= LOW_MEMORY_TEXTURE_SIZE);
if (mip <= 0) return;
texture.dispose();
texture.mipmaps = texture.mipmaps.slice(mip);
const { width, height } = texture.mipmaps[0];
texture.source = new THREE.Source({ width, height });
} else {
if (texture.isDataTexture) return;
const scale = LOW_MEMORY_TEXTURE_SIZE / Math.max(image.width, image.height);
const canvas = document.createElement(_0xaf37ae(0xb4));
canvas.width = Math.max(1, Math.round(image.width * scale));
canvas.height = Math.max(1, Math.round(image.height * scale));
const context = canvas.getContext(_0xaf37ae(0xb5));
if (!context) return;
context.drawImage(image, 0, 0, canvas.width, canvas.height);
texture.dispose();
texture.source = new THREE.Source(canvas);
texture.generateMipmaps = false;
texture.minFilter = THREE.LinearFilter;
}
texture.needsUpdate = true;
}
bindGraphicsEvents() {
const { renderer } = this;
const canvas = renderer.domElement;
canvas.addEventListener(_0xaf37ae(0xda), event => {
event.preventDefault();
if (this.graphicsLost) return;
this.graphicsLost = true;
this.reportGraphics(_0xaf37ae(0xdb), event.statusMessage || _0xaf37ae(0xdc));
this.lowMemoryGraphics = true;
try { sessionStorage.setItem(LOW_MEMORY_GRAPHICS_KEY, '1'); } catch {}
this.setLightmaps(false);
for (const texture of this.textureCache.values()) this.limitMapTexture(texture);
this.onGraphicsLost?.();
});
canvas.addEventListener(_0xaf37ae(0xdd), () => {
this.graphicsLost = false;
this.onGraphicsRestored?.();
});
renderer.debug.onShaderError = (gl, program, vertex, fragment) => {
if (gl.isContextLost()) return;
const detail = [gl.getProgramInfoLog(program), gl.getShaderInfoLog(vertex), gl.getShaderInfoLog(fragment)]
.filter(Boolean).join(' ').trim();
const message = detail ? `Không liên kết được shader WebGL. ${detail}` : _0xaf37ae(0xde);
if (message !== this.lastShaderError) console.error(message);
this.lastShaderError = message;
this.reportGraphics(_0xaf37ae(0xdf), message);
};
}
reportGraphics(kind, message) {
if (typeof RuntimeErrors === _0xaf37ae(0xe0)) return;
const { domElement, info } = this.renderer;
RuntimeErrors.report(kind, message, { file: import.meta.url, context: {
graphicsQuality: this.lowMemoryGraphics ? _0xaf37ae(0xe1) : this.environmentQuality,
textures: info.memory.textures,
geometries: info.memory.geometries,
drawCalls: info.render.calls,
bufferWidth: domElement.width,
bufferHeight: domElement.height,
} });
}
resolveMaterialHash(matName) {
if (!matName || !this.manifest?.materials) return null;
const mats = this.manifest.materials;
if (mats[matName]) return mats[matName];
const lower = matName.toLowerCase();
for (const [k, v] of Object.entries(mats)) {
if (k.toLowerCase() === lower) return v;
}
return null;
}
applyMapVision(mat, grass, river = false) {
mat.customProgramCacheKey = () => `map-vision:${grass}:${river}`;
mat.onBeforeCompile = shader => {
shader.uniforms.mapVision = { value: this.visionTexture };
shader.uniforms.mapVisionBounds = { value: this.visionBounds };
shader.uniforms.grassTime = this.grassTime;
shader.vertexShader = _0xaf37ae(0xe2) + shader.vertexShader;
shader.vertexShader = shader.vertexShader.replace(_0xaf37ae(0xe3), `
                vec3 mapPosition = (modelMatrix * vec4(transformed, 1.0)).xyz;
                mapVisionPosition = mapPosition.xz;
                ${grass ? `
                    float tip = clamp((mapPosition.y + 185.0) / 150.0, 0.0, 1.0);
                    float phase = grassTime * 1.65 + dot(mapPosition.xz, vec2(0.008, 0.005));
                    transformed.x += sin(phase) * 13.0 * tip * tip;
                    transformed.z += cos(phase * 0.8) * 6.0 * tip * tip;
                ` : ''}
                #include <project_vertex>
            `);
shader.fragmentShader = _0xaf37ae(0xe4) + shader.fragmentShader;
if (river) {
shader.fragmentShader = _0xaf37ae(0xe5) + shader.fragmentShader;
shader.fragmentShader = shader.fragmentShader.replace(_0xaf37ae(0xe6), `
                    #include <map_fragment>
                    vec2 flowPosition = mapVisionPosition * 0.022;
                    float ripple = sin(flowPosition.x + flowPosition.y * 0.54 - grassTime * 1.6)
                                 * sin(flowPosition.y * 0.7 - flowPosition.x * 0.22 + grassTime * 0.75);
                    diffuseColor.a *= 0.82 + 0.18 * ripple;
                `);
}
shader.fragmentShader = shader.fragmentShader.replace(_0xaf37ae(0xe7), `
                vec2 visionUV = (mapVisionPosition - mapVisionBounds.xy) / mapVisionBounds.zw;
                float shade = texture2D(mapVision, vec2(visionUV.x, 1.0 - visionUV.y)).a;
                outgoingLight *= mix(vec3(1.0), vec3(0.27, 0.34, 0.44), shade);
                #include <opaque_fragment>
            `);
};
}
visionDotSprite() {
if (this._visionDot) return this._visionDot;
const c = document.createElement(_0xaf37ae(0xb4));
c.width = c.height = 64;
const ctx = c.getContext(_0xaf37ae(0xb5));
const g = ctx.createRadialGradient(32, 32, 32 * .72, 32, 32, 32);
g.addColorStop(0, _0xaf37ae(0xe8));
g.addColorStop(1, _0xaf37ae(0xe9));
ctx.fillStyle = g;
ctx.fillRect(0, 0, 64, 64);
return this._visionDot = c;
}
updateVision(sources, time) {
this.grassTime.value = time;
const grid = Nav.ready ? Nav.g : null;
const gridChanged = this.visionGrid !== grid;
const minInterval = this.isMobile ? .30 : (this.performanceMode ? .20 : .14);
if (!gridChanged && time - this.lastVisionUpdate < minInterval) return;
const force = gridChanged || this.lastVisionUpdate === -Infinity;
this.lastVisionUpdate = time;
if (gridChanged) {
this.visionGrid = grid;
this.visionPaths = new WeakMap();
}
const step = grid?.cell ?? 50;
const redrawDistance = (step * (this.isMobile ? .65 : .45)) ** 2;
const rayStride = this.isMobile ? 4 : (this.performanceMode ? 3 : 2);
const paths = sources.map(({ unit, radius, brush, open }) => {
const { x, y } = unit, z = MAP_SIZE - y;

const fastCircle = Boolean(open || unit.isMinion || unit.kind);
const old = this.visionPaths.get(unit);
if (old?.radius === radius && old.brush === brush && old.fastCircle === fastCircle &&
(old.x - x) ** 2 + (old.z - z) ** 2 < redrawDistance) return old;
let path = null;
if (!fastCircle) {
path = new Path2D();
for (let ray = 0; ray < this.visionRays.length; ray += rayStride) {
const [dx, dz] = this.visionRays[ray];
let length = radius;
if (grid) for (let d = step; d < radius; d += step) {
if (!Nav.walkable(x + dx * d, y - dz * d)) { length = d; break; }
}
path.lineTo(x + dx * length, z + dz * length);
}
path.closePath();
}
const footprint = { x, z, radius, brush, fastCircle, path };
this.visionPaths.set(unit, footprint);
return footprint;
});
if (!force && paths.length === this.drawnVision.length && paths.every((p, i) => p === this.drawnVision[i])) return;
this.drawnVision = paths;
const canvas = this.visionCanvas, ctx = this.visionContext;
const { minX, minZ, maxX, maxZ } = this.mapBounds;
const sx = canvas.width / (maxX - minX), sz = canvas.height / (maxZ - minZ);
this.visionBounds.set(minX, minZ, maxX - minX, maxZ - minZ);
ctx.clearRect(0, 0, canvas.width, canvas.height);
ctx.fillStyle = _0xaf37ae(0xea);
ctx.fillRect(0, 0, canvas.width, canvas.height);
ctx.save();
ctx.setTransform(sx, 0, 0, sz, -minX * sx, -minZ * sz);
ctx.globalCompositeOperation = _0xaf37ae(0xeb);
const dot = this.visionDotSprite();
for (const { x, z, radius, fastCircle, path } of paths) {
if (x + radius < minX || x - radius > maxX || z + radius < minZ || z - radius > maxZ) continue;
if (fastCircle) {
ctx.drawImage(dot, x - radius, z - radius, radius * 2, radius * 2);
} else {
const gradient = ctx.createRadialGradient(x, z, radius * .72, x, z, radius);
gradient.addColorStop(0, _0xaf37ae(0xe8));
gradient.addColorStop(1, _0xaf37ae(0xe9));
ctx.fillStyle = gradient;
ctx.fill(path);
}
}
const seenBrush = grid && new Set(paths.map(p => p.brush));
if (grid && !this.performanceMode && !this.isMobile) {
ctx.globalCompositeOperation = _0xaf37ae(0xec);
ctx.fillStyle = _0xaf37ae(0xed);
ctx.beginPath();
for (const { id, x, z, width } of grid.brushSpans) {
if (!seenBrush.has(id)) ctx.rect(x, z, width, grid.cell);
}
ctx.fill();
}
ctx.restore();
if (grid && (this.performanceMode || this.isMobile)) ctx.drawImage(this.brushMask(grid, seenBrush), 0, 0);
this.visionTexture.needsUpdate = true;
}
brushMask(grid, seenBrush) {
const bounds = this.mapBounds, size = this.visionCanvas.width;
const makeCanvas = () => {
const canvas = document.createElement(_0xaf37ae(0xb4));
canvas.width = canvas.height = size;
return canvas.getContext(_0xaf37ae(0xb5));
};
if (this.brushMaskGrid !== grid || this.brushMaskBounds !== bounds) {
this.brushMaskGrid = grid;
this.brushMaskBounds = bounds;
this.brushLayers = new Map();
this.brushComposite = makeCanvas();
this.brushMaskKey = null;
const sx = size / (bounds.maxX - bounds.minX), sz = size / (bounds.maxZ - bounds.minZ);
for (const { id, x, z, width } of grid.brushSpans) {
let layer = this.brushLayers.get(id);
if (!layer) {
layer = makeCanvas();
layer.fillStyle = _0xaf37ae(0xed);
this.brushLayers.set(id, layer);
}
layer.fillRect((x - bounds.minX) * sx, (z - bounds.minZ) * sz, width * sx, grid.cell * sz);
}
}
const key = [...seenBrush].filter(Boolean).sort((a, b) => a - b).join(',');
if (key !== this.brushMaskKey) {
const ctx = this.brushComposite;
ctx.clearRect(0, 0, size, size);
for (const [id, layer] of this.brushLayers) if (!seenBrush.has(id)) ctx.drawImage(layer.canvas, 0, 0);
this.brushMaskKey = key;
}
return this.brushComposite.canvas;
}
async buildMapGeometry(parsed, report) {
const meshes = parsed.meshes;
const total = meshes.length;
const isKoeshin = this.currentMapId === _0xaf37ae(0xc6);
const usesBakedUV = isKoeshin || this.currentMapId === _0xaf37ae(0xc5);
const uniqueDiffuseHashes = new Set();
const uniqueLightmapPaths = new Set();
for (const m of meshes) {
for (const sub of m.submeshes) {
const h = this.resolveMaterialHash(sub.material);
if (h) uniqueDiffuseHashes.add(h);
}
if (m.bakedLight?.texture) uniqueLightmapPaths.add(m.bakedLight.texture);
}
const diffArr = Array.from(uniqueDiffuseHashes);
let loadedTexCount = 0;
const concurrency = this.isMobile ? 3 : 8;
await runPool(diffArr, concurrency, async (hash) => {
await this.loadRiotTexture(hash, false);
loadedTexCount++;
if (loadedTexCount % 6 === 0 || loadedTexCount === diffArr.length) {
report(40 + (loadedTexCount / Math.max(1, diffArr.length)) * 28,
`Đang nạp texture bản đồ (${loadedTexCount}/${diffArr.length})...`);
}
});

if (!this.isMobile && this.lightmapsEnabled) {
const lmArr = Array.from(uniqueLightmapPaths);
await runPool(lmArr, concurrency, async path => {
const lightmap = await this.loadRiotTexture(path, true);

if (usesBakedUV && lightmap) lightmap.channel = 1;
});
}
report(72, `Đang lắp ráp ${total} Mesh 3D...`);
const threeMatCache = new Map();
for (let i = 0; i < total; i++) {
const meshDef = meshes[i];
const attrs = MapgeoParser.buildMeshAttributes(parsed, meshDef);
if (!attrs.indices) continue;
this.terrainHeight.addMapMesh(this.currentMapId, meshDef, attrs.positions, attrs.indices);
const geometry = new THREE.BufferGeometry();
geometry.setAttribute(_0xaf37ae(0xbc), new THREE.BufferAttribute(attrs.positions, 3));
if (attrs.normals) geometry.setAttribute(_0xaf37ae(0xee), new THREE.BufferAttribute(attrs.normals, 3));
if (attrs.uvs) geometry.setAttribute(_0xaf37ae(0xef), new THREE.BufferAttribute(attrs.uvs, 2));
if (attrs.uvs2) {
geometry.setAttribute(_0xaf37ae(0xf0), new THREE.BufferAttribute(attrs.uvs2, 2));
}
geometry.setIndex(new THREE.BufferAttribute(attrs.indices, 1));
if (!attrs.normals) geometry.computeVertexNormals();
const lmPath = meshDef.bakedLight?.texture || '';
const lmTex = lmPath ? this.textureCache.get(`${lmPath}_lm`) : null;
const buildSubMaterial = (subMatName) => {
const texHash = this.resolveMaterialHash(subMatName);
const grass = /grass|bush|brush/i.test(subMatName) && !/proxy/i.test(subMatName);
const isAlphaMat = grass || /alpha|cutaway|blend|icicle|cloth|emmit/i.test(subMatName);
const river = isKoeshin && /(?:^|\/)Bloom_FlowMapRiver_/i.test(subMatName);
const shallowWater = river && /_(?:Bridge|Kinkou_Ground|Twilight_Ground)_/i.test(subMatName);
const cacheKey = `${texHash || 'none'}|${lmPath}|${meshDef.disableBackfaceCulling}|${isAlphaMat}|${grass}|${river}|${shallowWater}`;
if (threeMatCache.has(cacheKey)) return threeMatCache.get(cacheKey);
const diffTex = texHash ? this.textureCache.get(`${texHash}_diff`) : null;
const matParams = {
color: diffTex ? 0xffffff : 0x6c8ead,
map: diffTex || null,
side: (meshDef.disableBackfaceCulling || isAlphaMat) ? THREE.DoubleSide : THREE.FrontSide,
transparent: isAlphaMat,
alphaTest: isAlphaMat ? 0.15 : 0.0,
};
if (lmPath && attrs.uvs2 && !this.isMobile) {
matParams.lightMap = lmTex || null;
matParams.lightMapIntensity = 1.35;
}

const mat = river ? new THREE.MeshBasicMaterial({
color: diffTex ? 0xffffff : 0x318aba,
map: diffTex || null,
side: THREE.DoubleSide,
transparent: true,
depthWrite: false,
opacity: shallowWater ? 0.24 : 0.72,
}) : new THREE.MeshLambertMaterial(matParams);
this.applyMapVision(mat, grass && !this.isMobile, river);
mat.userData = { materialName: subMatName, texHash, lmTex, grass,
lmPath: !river && attrs.uvs2 ? lmPath : '', lmUv1: usesBakedUV };
this.allMaterials.push(mat);
threeMatCache.set(cacheKey, mat);
return mat;
};
let threeMesh;
if (meshDef.submeshes.length === 1) {
const sub = meshDef.submeshes[0];
geometry.clearGroups();
geometry.addGroup(sub.startIndex, sub.indexCount, 0);
threeMesh = new THREE.Mesh(geometry, buildSubMaterial(sub.material));
} else {
geometry.clearGroups();
const matArray = meshDef.submeshes.map((sub, idx) => {
geometry.addGroup(sub.startIndex, sub.indexCount, idx);
return buildSubMaterial(sub.material);
});
threeMesh = new THREE.Mesh(geometry, matArray);
}
const mat4 = new THREE.Matrix4().fromArray(meshDef.matrix);
threeMesh.applyMatrix4(mat4);
threeMesh.matrixAutoUpdate = false;
threeMesh.updateMatrix();
this.groups.map.add(threeMesh);
}
this.terrainOriginals = this.groups.map.children.slice();
this.buildTerrainBatches();
for (const { mesh, materials } of this.terrainBatches?.sources || []) {
const keep = materials?.some(Boolean) === true;
if (!keep) {
mesh.geometry.dispose();
this.groups.map.remove(mesh);
} else {
mesh.material = materials;
}
}
this.terrainOriginals = null;
this.applyTerrainBatches();
}
applyTerrainBatches() {
for (const mat of this.allMaterials) if (mat.userData.grass) {
mat.forceSinglePass = this.performanceMode || this.isMobile;
}
}
buildTerrainBatches() {
const byMaterial = new Map(), sources = [], meshes = [];
const center = new THREE.Vector3();
const tileSize = 3072;
for (const mesh of this.terrainOriginals) {
const { geometry, material, matrix } = mesh;
const multi = Array.isArray(material);
const remaining = multi ? material.slice() : null;
const groups = multi ? geometry.groups : [{ start: 0, count: geometry.index.count, materialIndex: 0 }];
if (!geometry.boundingSphere) geometry.computeBoundingSphere();
center.copy(geometry.boundingSphere.center).applyMatrix4(matrix);

const tile = `${Math.floor(center.x / tileSize)},${Math.floor(center.z / tileSize)}`;
let batched = false;
for (const group of groups) {
const mat = multi ? material[group.materialIndex] : material;

if (!mat || mat.transparent || !group.count) continue;
const attributes = Object.entries(geometry.attributes);
const layout = tile + '|' + attributes.map(([name, a]) => `${name}:${a.itemSize}:${a.array.constructor.name}:${a.normalized}`).join('|');
const buckets = byMaterial.get(mat) || new Map();
byMaterial.set(mat, buckets);
if (!buckets.has(layout)) buckets.set(layout, []);
buckets.get(layout).push(this.terrainPart(geometry, attributes, group, matrix));
if (remaining) remaining[group.materialIndex] = undefined;
batched = true;
}
if (batched) {
if (remaining) mesh.userData.originalMaterials = material;
sources.push({ mesh, materials: remaining });
}
}
for (const [material, buckets] of byMaterial) for (const parts of buckets.values()) {
const merged = mergeGeometries(parts);
for (const geo of merged ? [merged] : parts) {
const mesh = new THREE.Mesh(geo, material);
mesh.matrixAutoUpdate = false;
this.groups.map.add(mesh);
meshes.push(mesh);
}
if (merged) for (const part of parts) part.dispose();
}
this.terrainBatches = { sources, meshes };
}
terrainPart(geometry, attributes, { start, count }, matrix) {
const part = new THREE.BufferGeometry();
const vertices = [], remap = new Map(), indices = new Uint32Array(count);
for (let i = 0; i < count; i++) {
const index = geometry.index.getX(start + i);
if (!remap.has(index)) {
remap.set(index, vertices.length);
vertices.push(index);
}
indices[i] = remap.get(index);
}
if (matrix.determinant() < 0) for (let i = 0; i + 2 < count; i += 3) {
const b = indices[i + 1];
indices[i + 1] = indices[i + 2];
indices[i + 2] = b;
}
for (const [name, attr] of attributes) {
const { array, itemSize, normalized } = attr;
const data = new array.constructor(vertices.length * itemSize);
for (let i = 0; i < vertices.length; i++) for (let j = 0; j < itemSize; j++) {
data[i * itemSize + j] = array[vertices[i] * itemSize + j];
}
part.setAttribute(name, new THREE.BufferAttribute(data, itemSize, normalized));
}
part.setIndex(new THREE.BufferAttribute(indices, 1));
return part.applyMatrix4(matrix);
}
async fetchParsedSkn(sknPath) {
if (this.sknDataCache.has(sknPath)) return this.sknDataCache.get(sknPath);
const url = window.TenkaMapUrl ? window.TenkaMapUrl(_0xaf37ae(0xf1), { id: sknPath }) : `${this.apiUrl}?action=skn&path=${encodeURIComponent(sknPath)}`;
const res = await fetch(url);
if (!res.ok) throw new Error(`Không thể nạp model SKN: ${sknPath}`);
const parsed = SknParser.parse(await res.arrayBuffer());
this.sknDataCache.set(sknPath, parsed);
return parsed;
}
async fetchParsedSkl(sklPath) {
if (!sklPath) return null;
if (this.sklDataCache.has(sklPath)) return this.sklDataCache.get(sklPath);
const url = window.TenkaMapUrl ? window.TenkaMapUrl(_0xaf37ae(0xf2), { id: sklPath }) : `${this.apiUrl}?action=skl&path=${encodeURIComponent(sklPath)}`;
const res = await fetch(url);
if (!res.ok) return null;
const parsed = SklParser.parse(await res.arrayBuffer());
this.sklDataCache.set(sklPath, parsed);
return parsed;
}
async fetchParsedAnmClip(anmHashOrPath, parsedSkl, clipName, animateRoot = false) {
if (!anmHashOrPath || !parsedSkl) return null;
const cacheKey = `${anmHashOrPath}|${clipName}|${animateRoot}`;
if (this.anmClipCache.has(cacheKey)) return this.anmClipCache.get(cacheKey);
const param = anmHashOrPath.startsWith(_0xaf37ae(0xd6))
? `hash=${encodeURIComponent(anmHashOrPath)}`
: `path=${encodeURIComponent(anmHashOrPath)}`;
const url = window.TenkaMapUrl ? window.TenkaMapUrl(_0xaf37ae(0xf3), { id: anmHashOrPath }) : `${this.apiUrl}?action=anm&${param}`;
const res = await fetch(url);
if (!res.ok) return null;
const clip = AnmParser.parseToThreeClip(await res.arrayBuffer(), parsedSkl, clipName, animateRoot);
this.anmClipCache.set(cacheKey, clip);
return clip;
}
createBufferGeometryFromSkn(parsedSkn, submeshFilter = [], remappedSkinIndices = null) {
const geometry = new THREE.BufferGeometry();
geometry.setAttribute(_0xaf37ae(0xbc), new THREE.BufferAttribute(parsedSkn.positions, 3));
geometry.setAttribute(_0xaf37ae(0xee), new THREE.BufferAttribute(parsedSkn.normals, 3));
geometry.setAttribute(_0xaf37ae(0xef), new THREE.BufferAttribute(parsedSkn.uvs, 2));
if (remappedSkinIndices) {
geometry.setAttribute(_0xaf37ae(0xf4), new THREE.BufferAttribute(remappedSkinIndices, 4));
geometry.setAttribute(_0xaf37ae(0xf5), new THREE.BufferAttribute(parsedSkn.skinWeights, 4));
}
let activeSubmeshes = parsedSkn.submeshes;
if (Array.isArray(submeshFilter) && submeshFilter.length > 0) {
const filtered = parsedSkn.submeshes.filter(s =>
submeshFilter.some(f => s.name.toLowerCase() === f.toLowerCase())
);
if (filtered.length > 0) activeSubmeshes = filtered;
} else if (parsedSkn.submeshes.length > 1) {
const nonDestroyed = parsedSkn.submeshes.filter(s => !/destroy|rubble/i.test(s.name));
if (nonDestroyed.length > 0) activeSubmeshes = nonDestroyed;
}
let totalIndices = 0;
for (const sub of activeSubmeshes) totalIndices += sub.indexCount;
const filteredIndices = new Uint16Array(totalIndices);
let dstOffset = 0;
for (const sub of activeSubmeshes) {
filteredIndices.set(parsedSkn.indices.subarray(sub.startIndex, sub.startIndex + sub.indexCount), dstOffset);
dstOffset += sub.indexCount;
}
geometry.setIndex(new THREE.BufferAttribute(filteredIndices, 1));
geometry.computeBoundingSphere();
geometry.computeBoundingBox();
return geometry;
}
async spawnEntity(ent, targetGroup) {
const animations = [_0xaf37ae(0xf6), _0xaf37ae(0xf7), _0xaf37ae(0xf8), _0xaf37ae(0xf9)].filter(name => ent[_0xaf37ae(0xfa) + name]);
const hasAnimations = Boolean(ent.skl && animations.length);
const [parsedSkn, parsedSkl, diffTex] = await Promise.all([
this.fetchParsedSkn(ent.skn),
hasAnimations ? this.fetchParsedSkl(ent.skl) : Promise.resolve(null),
this.loadRiotTexture(ent.texture, false),
]);
const mat = new THREE.MeshLambertMaterial({
color: diffTex ? 0xffffff : 0x90e0ef,
map: diffTex || null,
side: THREE.DoubleSide,
});
if (diffTex && ent.emissiveIntensity) {
mat.emissive.set(0xffffff);
mat.emissiveMap = diffTex;
mat.emissiveIntensity = ent.emissiveIntensity;
}
if (ent.ghostOpacity !== undefined) {
mat.color.set(0xc9f8c6);
mat.emissive.set(0x31593b);
mat.emissiveIntensity = .65;
mat.transparent = true;
mat.opacity = ent.ghostOpacity;
mat.depthWrite = false;
mat.depthFunc = THREE.EqualDepth;
mat.side = THREE.FrontSide;
}
if (ent.ghostOpacity === undefined || ent.team !== _0xaf37ae(0xfb)) this.applyMapVision(mat, false);
this.allMaterials.push(mat);
let mesh;
let mixer = null;
let skinIndices = null;
const actions = {};
if (hasAnimations && parsedSkl) {
const { skeleton, rootBones, remappedIndices } = SklParser.buildThreeSkeleton(parsedSkl, parsedSkn.skinIndices);
skinIndices = remappedIndices;
const geometry = this.createBufferGeometryFromSkn(parsedSkn, ent.submeshFilter || [], remappedIndices);
mesh = new THREE.SkinnedMesh(geometry, mat);
for (const rb of rootBones) mesh.add(rb);
mesh.bind(skeleton);
geometry.computeBoundingSphere();

mesh.boundingSphere = geometry.boundingSphere.clone();
mesh.boundingSphere.radius *= 1.75;
mixer = new THREE.AnimationMixer(mesh);
this.mixers.push({ mesh, mixer, pending: 0 });
for (const name of animations) {
try {
const clip = await this.fetchParsedAnmClip(ent[_0xaf37ae(0xfa) + name], parsedSkl, name, ent.animateRoot);
if (clip) actions[name] = mixer.clipAction(clip);
} catch (e) {   }
}
if (actions.idle) {
actions.idle.play();
actions.idle.time = Math.random() * (actions.idle.getClip().duration || 2.0);
}
if (actions.attack && ent.inPlayTurret) {
mixer.addEventListener(_0xaf37ae(0xfc), e => {
if (e.action === actions.attack) actions.idle?.reset().fadeIn(.12).play();
});
}
} else {
const geometry = this.createBufferGeometryFromSkn(parsedSkn, ent.submeshFilter || [], null);
mesh = new THREE.Mesh(geometry, mat);
}
let outline = null;
if (ent.ghostOpacity !== undefined && !this.isMobile) {

const depth = new THREE.MeshDepthMaterial({
colorWrite: false, side: mat.side,
stencilWrite: true, stencilRef: 1, stencilZPass: THREE.ReplaceStencilOp,
});
const surface = material => {
const layer = mesh.isSkinnedMesh ? new THREE.SkinnedMesh(mesh.geometry, material) : new THREE.Mesh(mesh.geometry, material);
if (layer.isSkinnedMesh) {
layer.bind(mesh.skeleton, mesh.bindMatrix);
layer.boundingSphere = mesh.boundingSphere;
}
layer.raycast = () => {};
mesh.add(layer);
this.allMaterials.push(material);
return layer;
};
surface(depth);
const rim = new THREE.MeshBasicMaterial({
color: 0x25d7ff, transparent: true, opacity: .72, depthWrite: false,
side: THREE.BackSide, blending: THREE.AdditiveBlending,
stencilWrite: true, stencilRef: 1, stencilFunc: THREE.NotEqualStencilFunc,
stencilZPass: THREE.KeepStencilOp,
});
rim.onBeforeCompile = shader => {
shader.vertexShader = shader.vertexShader.replace(_0xaf37ae(0xbf), _0xaf37ae(0xfd));
};
outline = surface(rim);
outline.visible = false;
}
mesh.position.set(ent.position[0], ent.position[1], ent.position[2]);
if (typeof ent.rotationY === _0xaf37ae(0xfe)) mesh.rotation.y = ent.rotationY;
const scale = ent.scale || 1.0;
mesh.scale.set(scale, scale, scale);
const keepSkn = targetGroup === this.groups.turrets || targetGroup === this.groups.structures;
mesh.userData = { ...ent, mixer, actions, activeClip: _0xaf37ae(0xf6), outline, skinIndices, parsedSkn: keepSkn ? parsedSkn : null };
targetGroup.add(mesh);
return { mesh, mixer, actions };
}
 
structureMeshes(id) {
const out = [];
for (const g of [this.groups.turrets, this.groups.structures]) for (const m of g.children) if (m.userData && m.userData.id === id) out.push(m);
return out;
}
structureRadius(id) {
let radius = 0;
for (const mesh of this.structureMeshes(id)) {
const position = mesh.geometry.getAttribute(_0xaf37ae(0xbc));
const index = mesh.geometry.getIndex();

for (let i = 0; i < index.count; i++) {
const vertex = index.getX(i);
const x = position.getX(vertex) * mesh.scale.x;
const z = position.getZ(vertex) * mesh.scale.z;
radius = Math.max(radius, Math.hypot(x, z));
}
}
return Math.ceil(radius);
}
setStructureState(id, names) {
for (const m of this.structureMeshes(id)) {
const skn = this.sknDataCache.get(m.userData.skn) || m.userData.parsedSkn;
m.visible = true;
if (!skn) continue;
const ud = m.userData;
ud.geoCache = ud.geoCache || {};
if (!ud.geoCache.__orig) ud.geoCache.__orig = m.geometry;
if (!names || !names.length) { m.geometry = ud.geoCache.__orig; continue; }
const have = names.filter(n => skn.submeshes.some(sm => sm.name.toLowerCase() === n.toLowerCase()));
if (!have.length) { m.visible = false; continue; }
const key = have.join(',');
if (!ud.geoCache[key]) ud.geoCache[key] = this.createBufferGeometryFromSkn(skn, have, ud.skinIndices);
m.geometry = ud.geoCache[key];
if (have.some(n => /rubble|destroyed|state3/i.test(n))) {
ud.mixer?.stopAllAction();
m.skeleton?.pose?.();
}
}
}
 
loadMinionTemplate(def) {
const key = `${def.skn}|${def.texture}`;
if (this.minionTemplates.has(key)) return this.minionTemplates.get(key);
const p = (async () => {
const [skn, skl, tex] = await Promise.all([
this.fetchParsedSkn(def.skn),
this.fetchParsedSkl(def.skl),
this.loadRiotTexture(def.texture, false),
]);
if (!skl) throw new Error(_0xaf37ae(0xff) + def.skl);
const { remappedIndices } = SklParser.buildThreeSkeleton(skl, skn.skinIndices);
const geometry = this.createBufferGeometryFromSkn(skn, def.submeshFilter || [], remappedIndices);
const clips = {};
for (const n of [_0xaf37ae(0xf6), _0xaf37ae(0xf7), _0xaf37ae(0xf8), _0xaf37ae(0xf9)]) {
const id = def[_0xaf37ae(0xfa) + n];
if (!id) continue;
try { clips[n] = await this.fetchParsedAnmClip(id, skl, `${n}@${def.skn}`); } catch (e) {   }
}
return { def, skn, skl, tex, geometry, clips };
})();
this.minionTemplates.set(key, p);
p.catch(() => this.minionTemplates.delete(key));
return p;
}
createMinionInstance(tpl) {
const { skeleton, rootBones } = SklParser.buildThreeSkeleton(tpl.skl, tpl.skn.skinIndices);
const mat = tpl.material ||= new THREE.MeshLambertMaterial({
map: tpl.tex || null,
color: tpl.tex ? 0xffffff : 0x90e0ef,
side: THREE.DoubleSide,
emissive: 0x000000,
});
const fadeMaterial = mat.clone();
fadeMaterial.transparent = true;
const mesh = new THREE.SkinnedMesh(tpl.geometry, mat);
for (const rb of rootBones) mesh.add(rb);
mesh.bind(skeleton);
if (!tpl.poseBounds) {
tpl.geometry.computeBoundingSphere();
tpl.poseBounds = tpl.geometry.boundingSphere.clone();
tpl.poseBounds.radius *= 1.6;
}
mesh.boundingSphere = tpl.poseBounds;
const mixer = new THREE.AnimationMixer(mesh);
const actions = {};
for (const [n, clip] of Object.entries(tpl.clips)) if (clip) actions[n] = mixer.clipAction(clip);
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
async buildAllEntities() {
const entities = this.manifest?.entities;
if (!entities) return;
for (const t of (entities.turrets || [])) {

const flip = this.currentMapId === _0xaf37ae(0xb3) && /_turret_(outer|inhib|nexus_[12])$/.test(t.id);
await this.spawnEntity({ ...t, rotationY: flip ? t.rotationY + Math.PI : t.rotationY, inPlayTurret: true }, this.groups.turrets);
}
for (const s of (entities.structures || [])) await this.spawnEntity(s, this.groups.structures);
for (const prop of (entities.shopProps || [])) {
await this.spawnEntity(prop, this.groups.shopkeepers);
if (!prop.groundGlow) continue;
const map = await this.loadRiotTexture(prop.groundGlow);
if (!map) continue;
const material = new THREE.MeshBasicMaterial({
color: 0x46d9ba, map, transparent: true, opacity: .65, depthWrite: false,
blending: THREE.AdditiveBlending,
});
const glow = new THREE.Mesh(new THREE.PlaneGeometry(545, 545).rotateX(-Math.PI / 2), material);
const [x, y, z] = prop.position;
glow.position.set(x, y + 25, z);
glow.rotation.y = prop.rotationY;
this.groups.shopkeepers.add(glow);
this.allMaterials.push(material);
}
for (const sk of (entities.shopkeepers || [])) {
const { mesh } = await this.spawnEntity(sk, this.groups.shopkeepers);
this.interactiveShopkeepers.push(mesh);
if (sk.hideRing) continue;
const ringGeo = new THREE.RingGeometry(100, 132, 32);
ringGeo.rotateX(-Math.PI / 2);
const ringMat = new THREE.MeshBasicMaterial({
color: sk.team === _0xaf37ae(0xfb) ? 0x0ac8b9 : 0xe63946,
side: THREE.DoubleSide,
transparent: true,
opacity: 0.72,
});
const ringMesh = new THREE.Mesh(ringGeo, ringMat);
ringMesh.position.set(sk.position[0], sk.position[1] + 5, sk.position[2]);
this.groups.shopkeepers.add(ringMesh);
mesh.userData.ringMesh = ringMesh;
}
for (let i = 0; i < (this.skipStaticMinions ? 0 : (entities.minions || []).length); i++) {
const mDef = entities.minions[i];
const { mesh, mixer, actions } = await this.spawnEntity(mDef, this.groups.minions);
this.minionAgents.push({
mesh, mixer, actions, activeClip: _0xaf37ae(0xf6),
basePos: new THREE.Vector3(...mDef.position),
baseRotY: mDef.rotationY || 0,
team: mDef.team, type: mDef.type, phase: i * 0.45,
});
}
for (let i = 0; i < (entities.poros || []).length; i++) {
const pDef = entities.poros[i];
const { mesh, mixer, actions } = await this.spawnEntity(pDef, this.groups.poros);
const home = new THREE.Vector3(...pDef.position);
this.poroAgents.push({
mesh, mixer, actions, activeClip: _0xaf37ae(0xf6),
home, target: home.clone(),
speed: 95 + Math.random() * 55,
waitTimer: 0.8 + Math.random() * 2.5,
wanderRadius: 280 + Math.random() * 180,
});
}
}
update(dt, elapsed) {
if (this.cameraMode === _0xaf37ae(0xc0)) this.controls.update();
this.refreshFrustum();
const animStep = (this.isMobile || this.performanceMode) ? .05 : 0;
const offStep = this.isMobile ? .30 : .18;
for (const rig of this.mixers) {
const { mesh, mixer } = rig;
rig.pending += dt;
const onCamera = mesh.visible && mesh.parent?.visible && this.viewFrustum.intersectsObject(mesh);
if ((onCamera && rig.pending >= animStep) || rig.pending >= offStep) {
mixer.update(rig.pending);
rig.pending = 0;
}
}

if (this.groups.poros.visible && !window.Online?.guest) {
for (const p of this.poroAgents) {
if (p.waitTimer > 0) {
p.waitTimer -= dt;
this.playEntityClip(p, _0xaf37ae(0xf6));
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
this.playEntityClip(p, _0xaf37ae(0xf6));
} else {
this.playEntityClip(p, _0xaf37ae(0xf7));
const step = Math.min(d, p.speed * dt);
p.mesh.position.x += (dx / d) * step;
p.mesh.position.z += (dz / d) * step;
p.mesh.rotation.y = Math.atan2(dx, dz);
}
}
}
}

if (this.groups.minions.visible) {
const cycle = elapsed % 10.0;
const dir = 0.7071;
for (const m of this.minionAgents) {
const s = m.team === _0xaf37ae(0xfb) ? 1 : -1;
if (cycle < 3.0) {
const adv = (cycle / 3.0) * 110;
m.mesh.position.x = m.basePos.x + dir * adv * s;
m.mesh.position.z = m.basePos.z + dir * adv * s;
m.mesh.rotation.y = m.baseRotY;
this.playEntityClip(m, _0xaf37ae(0xf7));
} else if (cycle < 7.5) {
m.mesh.position.x = m.basePos.x + dir * 110 * s;
m.mesh.position.z = m.basePos.z + dir * 110 * s;
m.mesh.rotation.y = m.baseRotY;
this.playEntityClip(m, _0xaf37ae(0xf8));
} else {
const adv = (1.0 - (cycle - 7.5) / 2.5) * 110;
m.mesh.position.x = m.basePos.x + dir * adv * s;
m.mesh.position.z = m.basePos.z + dir * adv * s;
m.mesh.rotation.y = m.baseRotY + Math.PI;
this.playEntityClip(m, _0xaf37ae(0xf7));
}
}
}

const pulse = 1.0 + Math.sin(elapsed * 3.2) * 0.08;
for (const skMesh of this.interactiveShopkeepers) {
if (skMesh.userData.ringMesh) skMesh.userData.ringMesh.scale.set(pulse, pulse, pulse);
}
if (this.groups.weather.visible && this.weatherTime) this.weatherTime.value += dt;
}
render() {
if (this.graphicsLost) return;
try {
this.renderer.render(this.scene, this.camera);
} catch (error) {
if (!this.renderer.getContext().isContextLost()) throw error;
}
}
}
