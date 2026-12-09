import { createHero, thinkHero } from "@m/aa000001";

const profile = {
  id: "MissFortune", model: "assets/champion_models/glb/MissFortune.glb", color: 0xffad46, height: 170, speedBonus: 90,
  spells: {
    Q: { mode: "ricochet", range: 650, bounce: 430, bounceScale: 0.8, base: 100, ad: 0.85, cooldown: 6, type: "phys" },
    W: { mode: "buff", radius: 120, duration: 3.5, base: 0, cooldown: 12, type: "phys" },
    E: { mode: "rain-zone", range: 1000, radius: 205, duration: 1.7, base: 110, ap: 0.8, cooldown: 12, type: "magic" },
    R: { mode: "bullet-time", range: 1400, width: 120, spread: 1.12, count: 11, divide: true, base: 390, ad: 1.0, cooldown: 55, type: "phys" },
  },
};
export const create = (world, actor, progress) => createHero(world, actor, profile, progress);
export { thinkHero as thinkBot };
