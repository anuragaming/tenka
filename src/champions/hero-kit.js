import * as THREE from "@m/1cd64a81";
import { GLTFLoader, KTX2Loader, MeshoptDecoder } from "@m/aa000002";

const tmp = new THREE.Vector3();
const COLORS = {
  ahri: 0xff6cce,
  lux: 0x61dfff,
  akali: 0x68ffb6,
  jinx: 0xff61b8,
  garen: 0x6eaaff,
  darius: 0xff3f52,
  missfortune: 0xffad46,
};

const clamp01 = (x) => Math.max(0, Math.min(1, x));
const distance = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);

function animate(glb, preferred, fallback) {
  const names = glb.animations.map((clip) => clip.name);
  for (const pattern of preferred) {
    const found = names.find((name) => name.toLowerCase().includes(pattern));
    if (found) return glb.animations.find((clip) => clip.name === found);
  }
  return glb.animations.find((clip) => clip.name.toLowerCase().includes(fallback));
}

class HeroKit {
  constructor(world, actor, profile, glb) {
    this.W = world;
    this.a = actor;
    this.profile = profile;
    this.color = profile.color || COLORS[String(profile.id).toLowerCase()];
    this.st = actor.st;
    this.s = actor.s;
    this.group = new THREE.Group();
    this.mesh = glb.scene;
    this.group.add(this.mesh);
    this.mixer = new THREE.AnimationMixer(this.mesh);
    this.actions = new Map();
    this.currentAction = null;
    this.effects = new Set();
    this.projectiles = new Set();
    this.dash = null;
    this.attack = null;
    this.poseUntil = 0;
    this.nextIdleAt = 0;
    this.bar = new THREE.Vector3();
    this.barHeight = 150;
    this.id = profile.id;
    this.owner = actor.unit?.onlineId || (actor.isPlayer ? "player" : actor.unit?.id);
    this.curName = "idle";
    this.motionPosition = { x: this.st.pos.x, y: this.st.pos.y };

    const bounds = new THREE.Box3().setFromObject(this.mesh);
    const size = bounds.getSize(new THREE.Vector3());
    const height = Math.max(size.y, 0.01);
    const targetHeight = profile.height || 170;
    const scale = targetHeight / height;
    this.mesh.scale.setScalar(scale);
    this.mesh.position.y = -bounds.min.y * scale;
    this.materials = [];
    this.mesh.traverse((object) => {
      if (!object.isMesh) return;
      object.frustumCulled = false;
      object.castShadow = true;
      object.receiveShadow = true;
      const imported = Array.isArray(object.material) ? object.material : [object.material];
      const materials = imported.map((material) => {
        if (!material?.isMeshBasicMaterial) return material;
        const shaded = new THREE.MeshLambertMaterial({
          map: material.map,
          alphaMap: material.alphaMap,
          color: material.color?.clone() || new THREE.Color(0xffffff),
          transparent: material.transparent,
          opacity: material.opacity,
          alphaTest: material.alphaTest,
          depthWrite: material.depthWrite,
          vertexColors: material.vertexColors,
          blending: material.blending,
          side: THREE.DoubleSide,
          fog: true,
          toneMapped: true,
        });
        shaded.name = material.name;
        shaded.needsUpdate = true;
        return shaded;
      });
      object.material = Array.isArray(object.material) ? materials : materials[0];
      this.materials.push(...materials);
    });

    for (const clip of glb.animations) this.actions.set(clip.name, this.mixer.clipAction(clip));
    this.idleClip = animate(glb, profile.idle || ["idle1", "idle"], "idle");
    this.runClip = animate(glb, profile.run || ["run", "walk"], "run");
    this.attackClips = [
      animate(glb, profile.attack || ["attack1", "attack"], "attack"),
      animate(glb, ["attack2", "attack1", "attack"], "attack"),
    ].filter(Boolean);
    this.spellClips = Object.fromEntries(
      ["Q", "W", "E", "R"].map((key) => [
        key,
        animate(glb, profile.animations?.[key] || [`spell${"QWER".indexOf(key) + 1}`, "attack1"], "spell"),
      ]),
    );
    this.play(this.idleClip, 0.01);
    world.engine.groups.gameplay.add(this.group);
    if (actor.isPlayer) {
      for (const object of world.playerGroup.children) {
        if (object !== world.playerShadow && object !== world.playerRangeRing) object.visible = false;
      }
    }
    this.syncPosition(0);
  }

  get cur() {
    return this.currentAction;
  }

  valid(target) {
    return Boolean(target?.alive && !target.kind && !target.isPowerFlower);
  }

  play(clip, fade = 0.12, once = false) {
    if (!clip) return;
    const action = this.actions.get(clip.name);
    if (!action || action === this.currentAction) return;
    action.reset();
    action.enabled = true;
    action.setLoop(once ? THREE.LoopOnce : THREE.LoopRepeat, once ? 1 : Infinity);
    if (once) action.clampWhenFinished = true;
    action.fadeIn(fade).play();
    this.currentAction?.fadeOut(fade);
    this.currentAction = action;
    this.curName = clip.name;
  }

  stopAttack() {
    this.attack = null;
  }

  locked() {
    return Boolean(this.attack && Game.time < this.attack.at);
  }

  onCommand() {}
  onFlash() {}
  onDamageDealt() {}
  cancelBasicAttack(target = null, force = false) {
    if (!this.attack || (!force && target === this.attack.target)) return false;
    this.attack = null;
    return true;
  }

  autoAttack(target) {
    if (this.st.dead || this.attack || !this.valid(target)) return;
    const windup = Math.max(0.12, 0.22 / Math.max(0.1, this.s.as || 1));
    this.st.facing = Math.atan2(target.y - this.st.pos.y, target.x - this.st.pos.x);
    this.attack = {
      target,
      at: Game.time + windup,
      damage: (this.s.ad || 60) * (this.attackBuffUntil > Game.time ? 1.35 : 1) * (Math.random() * 100 < (this.s.crit || 0) ? this.s.critDamage || 1.75 : 1),
    };
    this.poseUntil = Game.time + windup + 0.12;
    const clip = this.attackClips[(Math.floor(Game.time * 4) % Math.max(this.attackClips.length, 1))] || this.idleClip;
    this.play(clip, 0.04, true);
  }

  lineTargets(origin, angle, range, width) {
    const cos = Math.cos(angle);
    const sin = Math.sin(angle);
    return this.a.enemies().filter((unit) => {
      if (!this.valid(unit)) return false;
      const dx = unit.x - origin.x;
      const dy = unit.y - origin.y;
      const along = dx * cos + dy * sin;
      const across = Math.abs(dy * cos - dx * sin);
      return along >= -(unit.r || 0) && along <= range + (unit.r || 0) && across <= width / 2 + (unit.r || 0);
    });
  }

  deal(target, amount, type = "magic", aoe = false) {
    if (!this.valid(target) || amount <= 0) return 0;
    return this.a.damage(target, amount, type, false, aoe, { ability: true }) || 0;
  }

  hitLine(angle, range, width, amount, type) {
    const origin = this.st.pos;
    for (const target of this.lineTargets(origin, angle, range, width)) this.deal(target, amount, type, true);
  }

  hitCircle(point, radius, amount, type) {
    for (const target of this.a.enemies()) {
      if (this.valid(target) && distance(point, target) <= radius + (target.r || 0)) this.deal(target, amount, type, true);
    }
  }

  visual(point, color, shape = "ring", size = 95, lifetime = 0.45) {
    const material = new THREE.MeshBasicMaterial({
      color,
      transparent: true,
      opacity: 0.78,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      toneMapped: false,
      side: THREE.DoubleSide,
    });
    const geometry = shape === "orb"
      ? new THREE.IcosahedronGeometry(Math.max(10, size * 0.16), 2)
      : shape === "burst"
        ? new THREE.SphereGeometry(Math.max(12, size * 0.38), 16, 12)
        : new THREE.RingGeometry(Math.max(6, size * 0.72), size, 48);
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.copy(this.W.actorPosition(point.x, point.y));
    if (shape === "ring") {
      mesh.rotation.x = -Math.PI / 2;
      mesh.position.y += 2;
    }
    mesh.userData.start = Game.time;
    mesh.userData.life = lifetime;
    mesh.userData.baseScale = mesh.scale.clone();
    this.W.engine.groups.gameplay.add(mesh);
    this.effects.add(mesh);
    return mesh;
  }

  projectile(angle, { color, range, speed = 780, damage, width = 55, type = "magic", returning = false }) {
    const mesh = this.visual(this.st.pos, color, "orb", width * 1.25, Math.max(0.35, range / speed));
    mesh.position.copy(this.W.actorPosition(this.st.pos.x, this.st.pos.y));
    mesh.position.y += 72;
    mesh.userData.projectile = {
      angle,
      range,
      speed,
      travel: 0,
      damage,
      width,
      type,
      returning,
      outbound: true,
      hit: new Set(),
      origin: { x: this.st.pos.x, y: this.st.pos.y },
    };
    this.projectiles.add(mesh);
    return mesh;
  }

  cast(key, aimOverride = null) {
    if (!["Q", "W", "E", "R"].includes(key) || this.st.dead || this.st.silencedUntil > Game.time) return true;
    const rank = this.st.ranks?.[key] || 0;
    if (!rank || this.a.cdLeft(key) > 0 || this.locked()) return true;
    const spell = this.profile.spells[key];
    if (!spell) return true;
    const target = aimOverride || this.a.aim?.() || this.st.pos;
    const point = { x: Number(target.x ?? this.st.pos.x), y: Number(target.y ?? this.st.pos.y) };
    const dx = point.x - this.st.pos.x;
    const dy = point.y - this.st.pos.y;
    const angle = Math.hypot(dx, dy) > 1 ? Math.atan2(dy, dx) : this.st.facing || 0;
    const cooldown = (spell.cooldown || [6, 9, 13, 48]["QWER".indexOf(key)]) / (1 + (this.s.abilityHaste || 0) / 100);
    this.a.startCd(key, cooldown);
    this.a.cancelRecall?.();
    this.a.flash?.(key);
    this.a.dirty?.();
    this.st.facing = angle;
    this.play(this.spellClips[key] || this.attackClips[0], 0.035, true);
    this.poseUntil = Game.time + Math.min(1.1, spell.castTime || 0.28);
    this.executeSpell(spell, point, angle);
    return true;
  }

  executeSpell(spell, aim, angle) {
    const origin = { x: this.st.pos.x, y: this.st.pos.y };
    const color = spell.color || this.color;
    const raw = (spell.base || 80) + (spell.ap || 0) * (this.s.ap || 0) + (spell.ad || 0) * (this.s.ad || 60);
    const type = spell.type || "magic";
    const end = (length) => ({ x: origin.x + Math.cos(angle) * length, y: origin.y + Math.sin(angle) * length });
    switch (spell.mode) {
      case "boomerang":
        this.projectile(angle, { color, range: spell.range, speed: spell.speed || 900, damage: raw, width: spell.width || 70, type, returning: true });
        this.visual(end(spell.range), color, "ring", spell.width * 1.3, 0.36);
        break;
      case "homing": {
        for (let i = 0; i < 3; i++) {
          const a = angle + (i - 1) * 0.24;
          this.projectile(a, { color, range: spell.range, speed: 650 + i * 40, damage: raw / 3, width: 42, type });
        }
        this.visual(origin, color, "ring", 120, 0.4);
        break;
      }
      case "line":
      case "bind-line":
      case "zap-line":
      case "rocket":
        this.visual(end(spell.range), color, "burst", spell.width || 90, 0.25);
        this.hitLine(angle, spell.range, spell.width || 90, raw, type);
        if (spell.projectile) this.projectile(angle, { color, range: spell.range, speed: spell.speed || 1100, damage: raw, width: spell.width || 55, type });
        break;
      case "projectile":
        this.projectile(angle, { color, range: spell.range, speed: spell.speed || 1150, damage: raw, width: spell.width || 60, type });
        break;
      case "cone":
      case "pull-cone":
      case "barrage": {
        const count = spell.count || 5;
        for (let i = 0; i < count; i++) {
          const spread = count === 1 ? 0 : (i / (count - 1) - 0.5) * (spell.spread || 0.82);
          this.hitLine(angle + spread, spell.range, spell.width || 80, raw / (spell.divide ? count : 1), type);
        }
        this.visual(end(spell.range * 0.55), color, "burst", spell.range * 0.16, spell.duration || 0.5);
        break;
      }
      case "zone":
      case "trap":
      case "rain-zone": {
        const center = spell.self ? origin : { x: origin.x + Math.cos(angle) * Math.min(spell.range, distance(origin, aim)), y: origin.y + Math.sin(angle) * Math.min(spell.range, distance(origin, aim)) };
        this.visual(center, color, "ring", spell.radius || 130, spell.duration || 1.1);
        this.hitCircle(center, spell.radius || 130, raw, type);
        break;
      }
      case "burst":
      case "spin":
      case "spin-heal": {
        this.visual(origin, color, "ring", spell.radius || 200, 0.55);
        this.visual(origin, color, "burst", spell.radius || 200, 0.28);
        this.hitCircle(origin, spell.radius || 200, raw, type);
        if (spell.heal && this.st.hp && this.s.hp) this.st.hp = Math.min(this.s.hp, this.st.hp + raw * spell.heal);
        break;
      }
      case "shield":
      case "buff":
      case "smoke":
        this.visual(origin, color, spell.mode === "smoke" ? "burst" : "ring", spell.radius || 130, spell.duration || 1.2);
        this.attackBuffUntil = Game.time + (spell.duration || 2.0);
        this.speedUntil = Game.time + (spell.duration || 2.0);
        if (spell.mode === "shield") this.st.shield = (this.st.shield || 0) + Math.max(80, raw + (this.s.ap || 0) * 0.35);
        break;
      case "dash":
      case "mark-dash":
      case "execute-dash": {
        const travel = Math.min(spell.range, distance(origin, aim));
        const destination = { x: origin.x + Math.cos(angle) * travel, y: origin.y + Math.sin(angle) * travel };
        this.st.pos.x = destination.x;
        this.st.pos.y = destination.y;
        this.W.clampActorPosition?.(this.a.unit, this.st.pos);
        this.a.dirty?.();
        this.visual(destination, color, "burst", spell.radius || 145, 0.45);
        this.hitCircle(destination, spell.radius || 145, raw, type);
        if (spell.execute) {
          const target = this.a.enemies().filter((unit) => this.valid(unit) && distance(destination, unit) < spell.radius + (unit.r || 0)).sort((a, b) => (a.hp || 1) - (b.hp || 1))[0];
          if (target) this.deal(target, raw + Math.max(0, (target.maxHp || 0) - (target.hp || 0)) * spell.execute, type, false);
        }
        break;
      }
      case "strike":
        this.visual(end(spell.range), color, "burst", 100, 0.26);
        this.hitLine(angle, spell.range, spell.width || 145, raw, type);
        this.attackBuffUntil = Game.time + 2.0;
        break;
      case "beam":
      case "bullet-time": {
        const count = spell.mode === "beam" ? 1 : (spell.count || 9);
        for (let i = 0; i < count; i++) {
          const spread = count === 1 ? 0 : (i / (count - 1) - 0.5) * (spell.spread || 1.25);
          const ray = angle + spread;
          this.visual(end(spell.range), color, "burst", 55 + i * 2, 0.2 + i * 0.015);
          this.hitLine(ray, spell.range, spell.width || 110, raw / (spell.divide ? count : 1), type);
        }
        break;
      }
      case "ricochet": {
        const first = this.a.enemies().filter((unit) => this.valid(unit) && distance(origin, unit) <= spell.range).sort((a, b) => distance(origin, a) - distance(origin, b))[0];
        if (first) {
          this.deal(first, raw, type);
          this.visual(first, color, "burst", 82, 0.28);
          const next = this.a.enemies().filter((unit) => this.valid(unit) && unit !== first && distance(first, unit) < (spell.bounce || 430)).sort((a, b) => distance(first, a) - distance(first, b))[0];
          if (next) {
            this.deal(next, raw * (spell.bounceScale || 0.8), type);
            this.visual(next, color, "burst", 70, 0.25);
          }
        }
        break;
      }
      case "execution": {
        const target = this.a.enemies().filter((unit) => this.valid(unit) && distance(origin, unit) <= spell.range).sort((a, b) => (a.hp || 1) - (b.hp || 1))[0];
        const where = target || end(spell.range * 0.7);
        this.visual(where, color, "burst", spell.radius || 130, 0.55);
        if (target) this.deal(target, raw + Math.max(0, (target.maxHp || 0) - (target.hp || 0)) * (spell.execute || 0.28), type);
        break;
      }
      default:
        this.visual(end(spell.range || 350), color, "burst", spell.radius || 80, 0.4);
        this.hitLine(angle, spell.range || 350, spell.width || 90, raw, type);
    }
  }

  update(dt = 0) {
    this.mixer.update(Math.min(dt || 0, 0.1));
    if (this.attack && Game.time >= this.attack.at) {
      const { target, damage } = this.attack;
      this.attack = null;
      if (this.valid(target) && distance(this.st.pos, target) <= (this.s.range || 175) + (target.r || 0) + 45) this.deal(target, damage, "phys");
    }
    for (const mesh of [...this.projectiles]) {
      const p = mesh.userData.projectile;
      const travelDelta = p.speed * Math.min(dt || 0, 0.1);
      if (p.returning && !p.outbound) {
        const owner = this.st.pos;
        const aim = Math.atan2(owner.y - p.y, owner.x - p.x);
        p.angle = aim;
      }
      const direction = p.outbound ? 1 : -1;
      p.travel += travelDelta * direction;
      p.x = (p.x ?? p.origin.x) + Math.cos(p.angle) * travelDelta * direction;
      p.y = (p.y ?? p.origin.y) + Math.sin(p.angle) * travelDelta * direction;
      mesh.position.copy(this.W.actorPosition(p.x, p.y));
      mesh.position.y += 72 + Math.sin(Game.time * 16) * 5;
      for (const target of this.lineTargets({ x: p.x, y: p.y }, p.angle, 45, p.width * 1.4)) {
        if (!p.hit.has(target)) {
          p.hit.add(target);
          this.deal(target, p.damage, p.type, true);
        }
      }
      if (p.travel >= p.range) {
        if (p.returning && p.outbound) {
          p.outbound = false;
          p.travel = p.range;
        } else {
          this.removeEffect(mesh);
          this.projectiles.delete(mesh);
        }
      }
      if (!p.outbound && p.returning && distance({ x: p.x, y: p.y }, p.origin) <= travelDelta) {
        this.removeEffect(mesh);
        this.projectiles.delete(mesh);
      }
    }
  }

  removeEffect(mesh) {
    mesh.parent?.remove(mesh);
    mesh.geometry?.dispose();
    const materials = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
    materials.forEach((material) => material?.dispose());
    this.effects.delete(mesh);
  }

  lateUpdate() {
    for (const mesh of [...this.effects]) {
      if (mesh.userData.projectile) continue;
      const age = Game.time - mesh.userData.start;
      const life = mesh.userData.life || 0.4;
      const t = clamp01(age / life);
      mesh.material.opacity = 0.78 * (1 - t);
      const factor = mesh.geometry.type === "RingGeometry" ? 1 + t * 0.28 : 0.6 + t * 0.7;
      mesh.scale.setScalar(factor);
      if (t >= 1) this.removeEffect(mesh);
    }
  }

  syncPosition(dt = 0, walking = null) {
    const pos = this.st.pos;
    const moved = Math.hypot(pos.x - this.motionPosition.x, pos.y - this.motionPosition.y);
    this.motionPosition.x = pos.x;
    this.motionPosition.y = pos.y;
    if (walking === null) walking = dt > 0 && moved > 2;
    this.group.position.copy(this.W.actorPosition(pos.x, pos.y));
    this.group.position.y += globalThis.Mayhem?.motionLift?.(this.st) || 0;
    const yaw = Math.PI / 2 + (this.st.facing || 0);
    this.group.rotation.y += ((yaw - this.group.rotation.y + Math.PI * 3) % (Math.PI * 2) - Math.PI) * (dt ? 1 - Math.exp(-dt * 28) : 1);
    if (!this.locked() && Game.time > this.poseUntil) this.play(walking ? this.runClip : this.idleClip, 0.14);
  }

  healthBarPosition(out = this.bar) {
    return out.copy(this.group.position).add(tmp.set(0, this.barHeight, 0));
  }

  clone() { return null; }
  controlClone() { return false; }
  speedBonus() { return this.speedUntil > Game.time ? (this.profile.speedBonus || 0) : 0; }
  eTarget() { return null; }
  wallContact() { return false; }
  wallHit() { return false; }
  dispose() {
    this.group.removeFromParent();
    this.mixer.stopAllAction();
    for (const mesh of this.effects) this.removeEffect(mesh);
  }
}

export async function createHero(world, actor, profile, progress) {
  const loader = new GLTFLoader();
  loader.setMeshoptDecoder(MeshoptDecoder);
  const ktx2 = new KTX2Loader();
  ktx2.setTranscoderPath("https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/libs/basis/");
  ktx2.detectSupport(world.engine.renderer);
  loader.setKTX2Loader(ktx2);
  let glb;
  try {
    glb = await loader.loadAsync(profile.model, (event) => {
      if (event.total) progress?.(event.loaded / event.total);
    });
  } finally {
    ktx2.dispose();
  }
  progress?.(1);
  return new HeroKit(world, actor, profile, glb);
}

export function thinkHero(ai, bot) {
  const kit = bot?.kit;
  if (kit) {
    const enemy = kit.a.enemies()
      .filter((unit) => kit.valid(unit))
      .sort((a, b) => distance(bot, a) - distance(bot, b))[0];
    if (enemy) {
      const gap = distance(bot, enemy);
      const key = ["R", "Q", "E", "W"].find((slot) => bot.ranks?.[slot] && kit.a.cdLeft(slot) <= 0);
      if (key && gap < (kit.profile.spells[key].range || 800)) {
        kit.cast(key, enemy);
        return true;
      }
    }
  }
  ai.thinkDefault(bot);
  return true;
}
