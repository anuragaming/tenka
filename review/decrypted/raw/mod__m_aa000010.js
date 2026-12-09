import { createHero, thinkHero } from "@m/aa000001";

const profile = {
  id: "ahri", model: "assets/champion_models/glb/Ahri.glb", color: 0xff6cce, height: 170,
  spells: {
    Q: { mode: "boomerang", range: 900, width: 78, speed: 950, base: 85, ap: 0.42, cooldown: 7.5, type: "magic" },
    W: { mode: "homing", range: 650, base: 90, ap: 0.28, cooldown: 9, type: "magic" },
    E: { mode: "projectile", range: 975, width: 60, speed: 1550, base: 90, ap: 0.48, cooldown: 12, type: "magic" },
    R: { mode: "dash", range: 600, radius: 185, base: 110, ap: 0.35, cooldown: 48, type: "magic", execute: 0.05 },
  },
};
export const create = (world, actor, progress) => createHero(world, actor, profile, progress);
export { thinkHero as thinkBot };
