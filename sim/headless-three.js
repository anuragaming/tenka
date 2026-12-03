'use strict';

/**
 * headless-three.js
 * Triển khai thuần JS tối giản các lớp THREE cần cho mô phỏng logic, va chạm, vị trí 3D và AnimationMixer
 * trên Dedicated Server (Node.js) mà không cần WebGL / GPU / thư viện three nặng.
 */

const DoubleSide = 2;
const FrontSide = 0;
const BackSide = 1;
const AdditiveBlending = 2;
const NormalBlending = 1;
const SRGBColorSpace = 'srgb';
const RepeatWrapping = 1000;
const ClampToEdgeWrapping = 1001;
const LoopOnce = 2200;
const LoopRepeat = 2201;

class Vector2 {
    constructor(x = 0, y = 0) { this.x = x; this.y = y; }
    set(x, y) { this.x = x; this.y = y; return this; }
    copy(v) { this.x = v.x; this.y = v.y; return this; }
    clone() { return new Vector2(this.x, this.y); }
    setScalar(s) { this.x = s; this.y = s; return this; }
    fromArray(a, o = 0) { this.x = a[o] || 0; this.y = a[o + 1] || 0; return this; }
}

class Vector3 {
    constructor(x = 0, y = 0, z = 0) { this.x = x; this.y = y; this.z = z; }
    set(x, y, z) { this.x = x; this.y = y; this.z = z; return this; }
    setScalar(s) { this.x = s; this.y = s; this.z = s; return this; }
    setX(x) { this.x = x; return this; }
    setY(y) { this.y = y; return this; }
    setZ(z) { this.z = z; return this; }
    copy(v) { if (v) { this.x = v.x || 0; this.y = v.y || 0; this.z = v.z || 0; } return this; }
    fromArray(a, o = 0) { this.x = a[o] || 0; this.y = a[o + 1] || 0; this.z = a[o + 2] || 0; return this; }
    clone() { return new Vector3(this.x, this.y, this.z); }
    add(v) { this.x += v.x; this.y += v.y; this.z += v.z; return this; }
    sub(v) { this.x -= v.x; this.y -= v.y; this.z -= v.z; return this; }
    subVectors(a, b) { this.x = a.x - b.x; this.y = a.y - b.y; this.z = a.z - b.z; return this; }
    addVectors(a, b) { this.x = a.x + b.x; this.y = a.y + b.y; this.z = a.z + b.z; return this; }
    addScaledVector(v, s) { this.x += v.x * s; this.y += v.y * s; this.z += v.z * s; return this; }
    multiplyScalar(s) { this.x *= s; this.y *= s; this.z *= s; return this; }
    lengthSq() { return this.x * this.x + this.y * this.y + this.z * this.z; }
    length() { return Math.sqrt(this.lengthSq()); }
    normalize() { const l = this.length() || 1; return this.multiplyScalar(1 / l); }
    distanceTo(v) { return Math.hypot(this.x - v.x, this.y - v.y, this.z - v.z); }
    distanceToSquared(v) { const dx = this.x - v.x, dy = this.y - v.y, dz = this.z - v.z; return dx * dx + dy * dy + dz * dz; }
    dot(v) { return this.x * v.x + this.y * v.y + this.z * v.z; }
    cross(v) {
        const ax = this.x, ay = this.y, az = this.z;
        this.x = ay * v.z - az * v.y;
        this.y = az * v.x - ax * v.z;
        this.z = ax * v.y - ay * v.x;
        return this;
    }
    lerp(v, a) {
        this.x += (v.x - this.x) * a;
        this.y += (v.y - this.y) * a;
        this.z += (v.z - this.z) * a;
        return this;
    }
    lerpVectors(a, b, t) {
        this.x = a.x + (b.x - a.x) * t;
        this.y = a.y + (b.y - a.y) * t;
        this.z = a.z + (b.z - a.z) * t;
        return this;
    }
    applyAxisAngle(axis, angle) {
        const c = Math.cos(angle), s = Math.sin(angle), t = 1 - c;
        const ax = axis.x, ay = axis.y, az = axis.z;
        const x = this.x, y = this.y, z = this.z;
        this.x = (t * ax * ax + c) * x + (t * ax * ay - s * az) * y + (t * ax * az + s * ay) * z;
        this.y = (t * ax * ay + s * az) * x + (t * ay * ay + c) * y + (t * ay * az - s * ax) * z;
        this.z = (t * ax * az - s * ay) * x + (t * ay * az + s * ax) * y + (t * az * az + c) * z;
        return this;
    }
    applyQuaternion() { return this; }
    applyMatrix4() { return this; }
    project() { return this; }
    unproject() { return this; }
    toArray(arr = [], offset = 0) { arr[offset] = this.x; arr[offset + 1] = this.y; arr[offset + 2] = this.z; return arr; }
}

class Euler {
    constructor(x = 0, y = 0, z = 0, order = 'XYZ') { this.x = x; this.y = y; this.z = z; this.order = order; }
    set(x, y, z, order) { this.x = x; this.y = y; this.z = z; if (order) this.order = order; return this; }
    copy(e) { this.x = e.x; this.y = e.y; this.z = e.z; this.order = e.order || 'XYZ'; return this; }
    clone() { return new Euler(this.x, this.y, this.z, this.order); }
}

class Quaternion {
    constructor(x = 0, y = 0, z = 0, w = 1) { this.x = x; this.y = y; this.z = z; this.w = w; }
    set(x, y, z, w) { this.x = x; this.y = y; this.z = z; this.w = w; return this; }
    copy(q) { this.x = q.x; this.y = q.y; this.z = q.z; this.w = q.w; return this; }
    clone() { return new Quaternion(this.x, this.y, this.z, this.w); }
    setFromEuler() { return this; }
    setFromAxisAngle() { return this; }
    setFromUnitVectors() { return this; }
    slerp() { return this; }
    normalize() { return this; }
}

class Matrix4 {
    constructor() {
        this.elements = new Float32Array([
            1, 0, 0, 0,
            0, 1, 0, 0,
            0, 0, 1, 0,
            0, 0, 0, 1,
        ]);
    }
    copy(m) { this.elements.set(m.elements); return this; }
    equals(m) {
        for (let i = 0; i < 16; i++) if (this.elements[i] !== m.elements[i]) return false;
        return true;
    }
    identity() { this.elements.set([1,0,0,0, 0,1,0,0, 0,0,1,0, 0,0,0,1]); return this; }
    clone() { return new Matrix4().copy(this); }
    makeRotationY() { return this; }
    makeTranslation() { return this; }
    invert() { return this; }
    multiply() { return this; }
}

class Box3 {
    constructor(min = new Vector3(-50, 0, -50), max = new Vector3(50, 180, 50)) {
        this.min = min; this.max = max;
    }
    clone() { return new Box3(this.min.clone(), this.max.clone()); }
    setFromObject() { return this; }
    getCenter(t = new Vector3()) { return t.set((this.min.x + this.max.x) / 2, (this.min.y + this.max.y) / 2, (this.min.z + this.max.z) / 2); }
    getSize(t = new Vector3()) { return t.set(this.max.x - this.min.x, this.max.y - this.min.y, this.max.z - this.min.z); }
}

class Sphere {
    constructor(center = new Vector3(0, 90, 0), radius = 120) {
        this.center = center; this.radius = radius;
    }
    clone() { return new Sphere(this.center.clone(), this.radius); }
}

class Color {
    constructor(c = 0xffffff) { this._hex = 0xffffff; this.set(c); }
    set(c) {
        if (c instanceof Color) { this._hex = c._hex; return this; }
        if (typeof c === 'number') { this._hex = c & 0xffffff; return this; }
        if (typeof c === 'string') {
            const s = c.trim();
            if (s.startsWith('#')) {
                const h = s.slice(1);
                if (h.length === 3) {
                    this._hex = parseInt(h[0]+h[0]+h[1]+h[1]+h[2]+h[2], 16) || 0xffffff;
                } else {
                    this._hex = parseInt(h.slice(0, 6), 16) || 0xffffff;
                }
            } else {
                const n = Number(s);
                if (Number.isFinite(n)) this._hex = n & 0xffffff;
            }
        }
        return this;
    }
    setHex(h) { this._hex = (h | 0) & 0xffffff; return this; }
    getHex() { return this._hex; }
    get r() { return ((this._hex >> 16) & 255) / 255; }
    get g() { return ((this._hex >> 8) & 255) / 255; }
    get b() { return (this._hex & 255) / 255; }
    copy(c) { this._hex = c._hex; return this; }
    clone() { return new Color(this._hex); }
    lerp() { return this; }
    multiplyScalar() { return this; }
}

class BufferAttribute {
    constructor(array, itemSize) {
        this.array = array || new Float32Array(0);
        this.itemSize = itemSize || 3;
        this.count = Math.floor(this.array.length / this.itemSize);
        this.needsUpdate = false;
    }
    getX(i) { return this.array[i * this.itemSize] || 0; }
    getY(i) { return this.array[i * this.itemSize + 1] || 0; }
    getZ(i) { return this.array[i * this.itemSize + 2] || 0; }
    setX(i, v) { this.array[i * this.itemSize] = v; return this; }
    setY(i, v) { this.array[i * this.itemSize + 1] = v; return this; }
    setZ(i, v) { this.array[i * this.itemSize + 2] = v; return this; }
    setXYZ(i, x, y, z) {
        const b = i * this.itemSize;
        this.array[b] = x; this.array[b + 1] = y; this.array[b + 2] = z;
        return this;
    }
}

class Float32BufferAttribute extends BufferAttribute {
    constructor(arr, itemSize) {
        super(arr instanceof Float32Array ? arr : new Float32Array(arr || []), itemSize);
    }
}

class BufferGeometry {
    constructor() {
        this.attributes = { position: new Float32BufferAttribute([0,0,0, 0,0,0], 3) };
        this.groups = [];
        this.boundingBox = new Box3();
        this.boundingSphere = new Sphere();
    }
    setAttribute(name, attr) { this.attributes[name] = attr; return this; }
    getAttribute(name) { return this.attributes[name]; }
    setIndex(idx) { this.index = idx; return this; }
    getIndex() { return this.index || null; }
    setDrawRange(start, count) { this.drawRange = { start, count }; return this; }
    setFromPoints(pts) {
        const arr = new Float32Array((pts?.length || 2) * 3);
        (pts || []).forEach((p, i) => { arr[i*3] = p.x || 0; arr[i*3+1] = p.y || 0; arr[i*3+2] = p.z || 0; });
        this.attributes.position = new Float32BufferAttribute(arr, 3);
        return this;
    }
    clearGroups() { this.groups = []; }
    addGroup(start, count, materialIndex) { this.groups.push({ start, count, materialIndex }); }
    computeBoundingBox() { this.boundingBox ||= new Box3(); return this.boundingBox; }
    computeBoundingSphere() { this.boundingSphere ||= new Sphere(); return this.boundingSphere; }
    computeVertexNormals() { return this; }
    translate() { return this; }
    scale() { return this; }
    rotateX() { return this; }
    rotateY() { return this; }
    rotateZ() { return this; }
    center() { return this; }
    clone() { return new BufferGeometry(); }
    dispose() {}
}

class CylinderGeometry extends BufferGeometry {}
class SphereGeometry extends BufferGeometry {}
class CircleGeometry extends BufferGeometry {}
class RingGeometry extends BufferGeometry {}
class PlaneGeometry extends BufferGeometry {}
class BoxGeometry extends BufferGeometry {}
class ConeGeometry extends BufferGeometry {}
class TorusGeometry extends BufferGeometry {}
class ShapeGeometry extends BufferGeometry {}
class Shape {
    moveTo() { return this; }
    lineTo() { return this; }
    absarc() { return this; }
    quadraticCurveTo() { return this; }
    bezierCurveTo() { return this; }
    closePath() { return this; }
}

class Texture {
    constructor() {
        this.offset = new Vector2(0, 0);
        this.repeat = new Vector2(1, 1);
        this.flipY = true;
        this.colorSpace = SRGBColorSpace;
        this.wrapS = ClampToEdgeWrapping;
        this.wrapT = ClampToEdgeWrapping;
        this.needsUpdate = false;
    }
    clone() {
        const t = new Texture();
        t.offset.copy(this.offset);
        t.repeat.copy(this.repeat);
        t.flipY = this.flipY;
        t.colorSpace = this.colorSpace;
        t.wrapS = this.wrapS;
        t.wrapT = this.wrapT;
        return t;
    }
    dispose() {}
}
class CanvasTexture extends Texture {}

class TextureLoader {
    load(url, onLoad) {
        const t = new Texture();
        if (onLoad) queueMicrotask(() => onLoad(t));
        return t;
    }
    async loadAsync() { return new Texture(); }
}

class Material {
    constructor(opts = {}) {
        this.color = new Color(opts.color !== undefined ? opts.color : 0xffffff);
        this.emissive = new Color(opts.emissive !== undefined ? opts.emissive : 0x000000);
        this.emissiveIntensity = opts.emissiveIntensity ?? 1;
        this.map = opts.map || null;
        this.transparent = Boolean(opts.transparent);
        this.opacity = opts.opacity ?? 1;
        this.visible = opts.visible ?? true;
        this.depthWrite = opts.depthWrite ?? true;
        this.depthTest = opts.depthTest ?? true;
        this.side = opts.side ?? FrontSide;
        this.blending = opts.blending ?? NormalBlending;
        this.rotation = opts.rotation ?? 0;
        this.roughness = opts.roughness ?? 0.8;
        this.metalness = opts.metalness ?? 0;
        this.uniforms = opts.uniforms || {};
        this.needsUpdate = false;
    }
    clone() {
        return new Material({
            color: this.color.getHex(),
            emissive: this.emissive.getHex(),
            emissiveIntensity: this.emissiveIntensity,
            map: this.map,
            transparent: this.transparent,
            opacity: this.opacity,
            visible: this.visible,
            depthWrite: this.depthWrite,
            side: this.side,
            blending: this.blending,
            rotation: this.rotation,
        });
    }
    dispose() {}
}
class MeshBasicMaterial extends Material {}
class MeshStandardMaterial extends Material {}
class MeshLambertMaterial extends Material {}
class MeshPhongMaterial extends Material {}
class LineBasicMaterial extends Material {}
class PointsMaterial extends Material {}
class SpriteMaterial extends Material {}
class ShaderMaterial extends Material {}

class Object3D {
    constructor() {
        this.position = new Vector3();
        this.rotation = new Euler();
        this.scale = new Vector3(1, 1, 1);
        this.quaternion = new Quaternion();
        this.children = [];
        this.parent = null;
        this.visible = true;
        this.name = '';
        this.userData = {};
        this.renderOrder = 0;
        this.frustumCulled = true;
        this.castShadow = false;
        this.receiveShadow = false;
        this.matrixWorld = new Matrix4();
    }
    add(...objs) {
        for (const o of objs) {
            if (!o || o === this) continue;
            if (o.parent) o.parent.remove(o);
            o.parent = this;
            this.children.push(o);
        }
        return this;
    }
    remove(...objs) {
        for (const o of objs) {
            const idx = this.children.indexOf(o);
            if (idx >= 0) { this.children.splice(idx, 1); o.parent = null; }
        }
        return this;
    }
    removeFromParent() { if (this.parent) this.parent.remove(this); return this; }
    clear() { for (const c of this.children) c.parent = null; this.children.length = 0; return this; }
    traverse(fn) { fn(this); for (const c of this.children) c.traverse(fn); }
    getWorldPosition(target = new Vector3()) {
        let x = this.position.x, y = this.position.y, z = this.position.z;
        let p = this.parent;
        while (p) { x += p.position.x; y += p.position.y; z += p.position.z; p = p.parent; }
        return target.set(x, y, z);
    }
    lookAt() {}
    updateMatrixWorld() {}
    updateWorldMatrix() {}
    worldToLocal(v) {
        if (!v) return new Vector3();
        let x = this.position.x, y = this.position.y, z = this.position.z;
        let p = this.parent;
        while (p) { x += p.position.x; y += p.position.y; z += p.position.z; p = p.parent; }
        return v.set(v.x - x, v.y - y, v.z - z);
    }
    clone() {
        const o = new Object3D();
        o.position.copy(this.position);
        o.rotation.copy(this.rotation);
        o.scale.copy(this.scale);
        o.visible = this.visible;
        o.name = this.name;
        return o;
    }
}

class Group extends Object3D {}
class Bone extends Object3D { constructor(name = '') { super(); this.name = name; } }
class Skeleton {
    constructor(bones = []) { this.bones = bones; }
    getBoneByName(name) { return this.bones.find(b => b.name === name) || null; }
    dispose() {}
}
class Mesh extends Object3D {
    constructor(geometry = new BufferGeometry(), material = new Material()) {
        super();
        this.isMesh = true;
        this.geometry = geometry;
        this.material = material;
    }
}
class SkinnedMesh extends Mesh {
    constructor(geometry, material) {
        super(geometry, material);
        this.isSkinnedMesh = true;
        this.skeleton = new Skeleton();
        this.bindMatrix = new Matrix4();
        this.boundingSphere = new Sphere();
    }
    bind(skeleton) { this.skeleton = skeleton || new Skeleton(); }
}
class Sprite extends Object3D {
    constructor(material = new SpriteMaterial()) {
        super();
        this.isSprite = true;
        this.material = material;
    }
}
class Line extends Object3D {
    constructor(geometry = new BufferGeometry(), material = new LineBasicMaterial()) {
        super();
        this.geometry = geometry;
        this.material = material;
    }
}
class LineLoop extends Line {}
class Points extends Object3D {
    constructor(geometry = new BufferGeometry(), material = new PointsMaterial()) {
        super();
        this.geometry = geometry;
        this.material = material;
    }
}
class PointLight extends Object3D {
    constructor(color = 0xffffff, intensity = 1, distance = 0, decay = 2) {
        super();
        this.color = new Color(color);
        this.intensity = intensity;
        this.distance = distance;
        this.decay = decay;
    }
}

class KeyframeTrack {
    constructor(name, times, values) {
        this.name = name;
        this.times = times || new Float32Array(0);
        this.values = values || new Float32Array(0);
    }
}
class VectorKeyframeTrack extends KeyframeTrack {}
class QuaternionKeyframeTrack extends KeyframeTrack {}

class AnimationClip {
    constructor(name = 'anim', duration = 1.0, tracks = []) {
        this.name = name;
        this.duration = (Number.isFinite(duration) && duration > 0) ? duration : 1.0;
        this.tracks = tracks;
    }
}

class AnimationAction {
    constructor(mixer, clip) {
        this._mixer = mixer;
        this._clip = clip;
        this.time = 0;
        this.timeScale = 1;
        this.weight = 1;
        this.loop = LoopRepeat;
        this.repetitions = Infinity;
        this.clampWhenFinished = false;
        this.enabled = false;
        this.paused = false;
        this._running = false;
    }
    getClip() { return this._clip; }
    reset() { this.time = 0; this.paused = false; this.enabled = true; return this; }
    play() { this.enabled = true; this.paused = false; this._running = true; this._mixer._addActive(this); return this; }
    stop() { this.enabled = false; this._running = false; this.time = 0; this._mixer._removeActive(this); return this; }
    fadeIn() { this.enabled = true; this._running = true; this._mixer._addActive(this); return this; }
    fadeOut() { this._running = false; this.enabled = false; this._mixer._removeActive(this); return this; }
    crossFadeTo(other) { this.fadeOut(); if (other) other.play(); return this; }
    crossFadeFrom(other) { if (other && other !== this) other.fadeOut(); this.play(); return this; }
    stopFading() { return this; }
    stopWarping() { return this; }
    halt() { return this.stop(); }
    setDuration(d) { this.timeScale = (this._clip?.duration && d > 0) ? (this._clip.duration / d) : 1; return this; }
    setLoop(mode, reps = Infinity) { this.loop = mode; this.repetitions = reps; return this; }
    setEffectiveTimeScale(s) { this.timeScale = Number.isFinite(s) ? s : 1; return this; }
    getEffectiveTimeScale() { return this.timeScale; }
    setEffectiveWeight(w) { this.weight = w; return this; }
    getEffectiveWeight() { return this.weight; }
    isRunning() { return this._running && this.enabled && !this.paused; }
}

class AnimationMixer {
    constructor(root) {
        this._root = root;
        this._actions = new Map();
        this._active = new Set();
        this._listeners = new Map();
        this.time = 0;
    }
    addEventListener(type, fn) {
        if (!this._listeners.has(type)) this._listeners.set(type, new Set());
        this._listeners.get(type).add(fn);
    }
    removeEventListener(type, fn) {
        this._listeners.get(type)?.delete(fn);
    }
    dispatchEvent(ev) {
        const set = this._listeners.get(ev?.type);
        if (!set) return;
        for (const fn of [...set]) {
            try { fn(ev); } catch {}
        }
    }
    clipAction(clip) {
        if (!clip) return null;
        let a = this._actions.get(clip);
        if (!a) { a = new AnimationAction(this, clip); this._actions.set(clip, a); }
        return a;
    }
    _addActive(a) { this._active.add(a); }
    _removeActive(a) { this._active.delete(a); }
    stopAllAction() { for (const a of [...this._active]) a.stop(); }
    update(dt) {
        if (!Number.isFinite(dt) || dt <= 0) return;
        this.time += dt;
        const finished = [];
        for (const a of [...this._active]) {
            if (!a.enabled || a.paused) continue;
            const dur = a._clip?.duration || 1.0;
            a.time += dt * (a.timeScale || 1);
            if (a.loop === LoopOnce || a.clampWhenFinished) {
                if (a.time >= dur) {
                    a.time = dur;
                    a._running = false;
                    this._active.delete(a);
                    finished.push(a);
                } else if (a.time < 0) {
                    a.time = 0;
                }
            } else if (dur > 0) {
                a.time = ((a.time % dur) + dur) % dur;
            }
        }
        for (const a of finished) {
            this.dispatchEvent({ type: 'finished', action: a, direction: 1 });
        }
    }
}

const MathUtils = {
    clamp: (x, a, b) => Math.max(a, Math.min(b, x)),
    lerp: (a, b, t) => a + (b - a) * t,
    degToRad: d => d * Math.PI / 180,
    radToDeg: r => r * 180 / Math.PI,
};

const HeadlessTHREE = {
    DoubleSide, FrontSide, BackSide, AdditiveBlending, NormalBlending,
    SRGBColorSpace, RepeatWrapping, ClampToEdgeWrapping, LoopOnce, LoopRepeat,
    Vector2, Vector3, Euler, Quaternion, Matrix4, Box3, Sphere, Color,
    BufferAttribute, Float32BufferAttribute, BufferGeometry,
    CylinderGeometry, SphereGeometry, CircleGeometry, RingGeometry,
    PlaneGeometry, BoxGeometry, ConeGeometry, TorusGeometry, ShapeGeometry, Shape,
    Texture, CanvasTexture, TextureLoader,
    Material, MeshBasicMaterial, MeshStandardMaterial, MeshLambertMaterial, MeshPhongMaterial,
    LineBasicMaterial, PointsMaterial, SpriteMaterial, ShaderMaterial,
    Object3D, Group, Bone, Skeleton, Mesh, SkinnedMesh, Sprite, Line, LineLoop, Points, PointLight,
    KeyframeTrack, VectorKeyframeTrack, QuaternionKeyframeTrack,
    AnimationClip, AnimationAction, AnimationMixer, MathUtils,
};

if (typeof module !== 'undefined' && module.exports) module.exports = HeadlessTHREE;
else globalThis.__HeadlessTHREE = HeadlessTHREE;
