import { createHero, thinkHero } from "@m/aa000001";

const profile = {
  id: "akali", model: "assets/champion_models/glb/Akali.glb", color: 0x68ffb6, height: 170, speedBonus: 95,
  spells: {
    Q: { mode: "cone", range: 500, width: 88, spread: 0.55, count: 5, divide: true, base: 70, ad: 0.55, ap: 0.35, cooldown: 5, type: "phys" },
    W: { mode: "smoke", self: true, radius: 270, duration: 3.2, cooldown: 18, type: "magic" },
    E: { mode: "mark-dash", range: 825, radius: 95, base: 100, ad: 0.4, ap: 0.5, cooldown: 12, type: "magic" },
    R: { mode: "execute-dash", range: 750, radius: 160, base: 155, ad: 0.65, ap: 0.45, execute: 0.18, cooldown: 48, type: "magic" },
  },
};
export const create = (world, actor, progress) => createHero(world, actor, profile, progress);
export { thinkHero as thinkBot };
