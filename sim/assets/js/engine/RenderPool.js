import * as THREE from './three.js';
import { sorakaMissileTexture, sorakaMissileTrail } from '../champions/SorakaFx.js?v=20261203-soraka-presentation';
import { leblancMissileTexture, leblancMissileTrail } from '../champions/LeblancFx.js?v=20261203-leblanc-vfx3';
import { leeOrbTexture, leeSonicTexture, leeTrailTexture } from '../champions/LeeSinFx.js?v=20261203-bush-mastery';

// Pool giữ các object rảnh, với giới hạn tổng để không giữ mãi các hiệu ứng ít dùng.
export class RenderPool {
    constructor(limit = 128) {
        this.limit = limit;
        this.free = new Map();
        this.keys = new WeakMap();
        this.size = 0;
    }

    take(key, create) {
        const bucket = this.free.get(key);
        if (bucket?.length) {
            const object = bucket.pop();
            if (!bucket.length) this.free.delete(key);
            this.size--;
            return object;
        }
        const object = create();
        this.keys.set(object, key);
        return object;
    }

    release(object, dispose) {
        object.removeFromParent();
        const key = this.keys.get(object);
        if (this.size >= this.limit || (this.free.get(key)?.length || 0) >= 24) {
            this.keys.delete(object);
            dispose?.(object);
            return;
        }
        if (!this.free.has(key)) this.free.set(key, []);
        this.free.get(key).push(object);
        this.size++;
    }
}

const missilePool = new RenderPool();
let missileGeometry;
const missileMaterials = new Map();

export function takeMissile(size, color, opacity = 1, glow = false, skin) {
    const lee = skin === 'leesin';
    const map = lee ? leeSonicTexture() : skin === 'soraka' ? sorakaMissileTexture() : skin === 'leblanc' ? leblancMissileTexture() : null;
    if (map) {
        const shot = missilePool.take(skin, () => {
            const sprite = new THREE.Sprite(new THREE.SpriteMaterial({
                map, color: skin === 'leblanc' ? '#fff3c4' : '#ffffff',
                transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
            }));
            const trailMap = lee ? leeTrailTexture() : skin === 'leblanc' ? leblancMissileTrail() : sorakaMissileTrail();
            if (trailMap) {
                const trail = new THREE.Sprite(new THREE.SpriteMaterial({
                    map: trailMap, color: lee || skin === 'leblanc' ? '#70f2ff' : '#ffb44f',
                    opacity: lee ? .80 : .74, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
                }));
                trail.scale.set(lee ? 2.32 : skin === 'leblanc' ? 1.55 : 1.34, lee ? .62 : skin === 'leblanc' ? .42 : .54, 1);
                sprite.add(trail);
            }
            if (lee) {
                const halo = new THREE.Sprite(new THREE.SpriteMaterial({
                    map: leeOrbTexture(), color: '#329cfa', opacity: .48,
                    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
                }));
                halo.scale.set(1.4, 1.14, 1);
                sprite.add(halo);
                sprite.userData.sonicHalo = halo;
            }
            return sprite;
        });
        shot.scale.set(size * (lee ? 5.0 : skin === 'leblanc' ? 6.2 : 7.4), size * (lee ? 5.0 : skin === 'leblanc' ? 3.2 : 7.4), 1);
        shot.material.rotation = 0;
        if (shot.children[0]) shot.children[0].visible = false;
        return shot;
    }
    missileGeometry ||= new THREE.SphereGeometry(1, 10, 8);
    const material = (alpha, depthWrite) => {
        const key = `${color}:${alpha}:${depthWrite}`;
        if (!missileMaterials.has(key)) {
            missileMaterials.set(key, new THREE.MeshBasicMaterial({ color, transparent: alpha < 1, opacity: alpha, depthWrite }));
        }
        return missileMaterials.get(key);
    };
    const mesh = missilePool.take(glow, () => {
        const shot = new THREE.Mesh(missileGeometry, null);
        if (glow) {
            const halo = new THREE.Mesh(missileGeometry, null);
            halo.scale.setScalar(2);
            shot.add(halo);
        }
        return shot;
    });
    mesh.material = material(opacity, true);
    if (glow) mesh.children[0].material = material(.28, false);
    mesh.scale.setScalar(size);
    return mesh;
}

export function faceMissile(mesh, camera, dx, dy) {
    if (!mesh.isSprite) return;
    const length = Math.hypot(dx, dy);
    if (length < .01) return;
    const matrix = camera.matrixWorld.elements;
    const right = dx * matrix[0] - dy * matrix[2];
    const up = dx * matrix[4] - dy * matrix[6];
    mesh.material.rotation = Math.atan2(up, right) + Math.PI;
    const trail = mesh.children[0];
    if (trail) {
        trail.visible = true;
        trail.position.set(-dx * .51 / length, 0, dy * .51 / length);
        trail.material.rotation = mesh.material.rotation;
    }
    const halo = mesh.userData.sonicHalo;
    if (halo) {
        trail.position.multiplyScalar(1.38);
        halo.position.set(-dx * .19 / length, 0, dy * .19 / length);
        halo.material.rotation = mesh.material.rotation;
        halo.material.opacity = .37 + .13 * Math.sin(Game.time * 27);
    }
}

export function releaseMissile(mesh) {
    missilePool.release(mesh, object => {
        if (!object.isSprite) return;
        object.traverse(sprite => sprite.material.dispose());
    });
}
