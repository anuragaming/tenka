import { createHero, thinkHero } from "@m/aa000001";

const profile = {
  id: "garen", model: "assets/champion_models/glb/Garen.glb", color: 0x6eaaff, height: 178, speedBonus: 110,
  spells: {
    Q: { mode: "strike", range: 220, width: 150, base: 90, ad: 0.9, cooldown: 8, type: "phys" },
    W: { mode: "shield", self: true, radius: 165, duration: 2.5, cooldown: 16, type: "phys" },
    E: { mode: "spin", self: true, radius: 270, base: 180, ad: 1.0, cooldown: 9, type: "phys" },
    R: { mode: "execution", range: 450, radius: 120, base: 160, ad: 0.2, execute: 0.35, cooldown: 55, type: "magic" },
  },
};
export const create = (world, actor, progress) => createHero(world, actor, profile, progress);
export { thinkHero as thinkBot };
