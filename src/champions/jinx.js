import { createHero, thinkHero } from "@m/aa000001";

const profile = {
  id: "jinx", model: "assets/champion_models/glb/Jinx.glb", color: 0xff61b8, height: 170,
  spells: {
    Q: { mode: "buff", radius: 115, duration: 2.2, cooldown: 0.7, type: "phys" },
    W: { mode: "zap-line", projectile: true, range: 1450, width: 82, speed: 1500, base: 105, ad: 0.7, cooldown: 8, type: "phys" },
    E: { mode: "trap", range: 900, radius: 165, duration: 2.5, base: 100, ap: 0.95, cooldown: 14, type: "magic" },
    R: { mode: "rocket", projectile: true, range: 5000, width: 150, speed: 2100, base: 240, ad: 1.1, cooldown: 50, type: "phys" },
  },
};
export const create = (world, actor, progress) => createHero(world, actor, profile, progress);
export { thinkHero as thinkBot };
