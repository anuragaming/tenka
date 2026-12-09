import { createHero, thinkHero } from "@m/aa000001";

const profile = {
  id: "darius", model: "assets/champion_models/glb/Darius.glb", color: 0xff3f52, height: 178,
  spells: {
    Q: { mode: "spin-heal", self: true, radius: 270, base: 120, ad: 0.9, heal: 0.25, cooldown: 8, type: "phys" },
    W: { mode: "buff", radius: 120, duration: 1.8, base: 0, cooldown: 5, type: "phys" },
    E: { mode: "pull-cone", range: 535, width: 135, spread: 0.45, count: 3, base: 85, ad: 0.55, cooldown: 14, type: "phys" },
    R: { mode: "execution", range: 460, radius: 110, base: 170, ad: 0.75, execute: 0.48, cooldown: 50, type: "phys" },
  },
};
export const create = (world, actor, progress) => createHero(world, actor, profile, progress);
export { thinkHero as thinkBot };
