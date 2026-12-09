import { createHero, thinkHero } from "@m/aa000001";

const profile = {
  id: "lux", model: "assets/champion_models/glb/Lux.glb", color: 0x61dfff, height: 170,
  spells: {
    Q: { mode: "bind-line", range: 1175, width: 90, base: 95, ap: 0.55, cooldown: 8, type: "magic" },
    W: { mode: "shield", range: 1100, radius: 140, duration: 2.5, base: 0, cooldown: 12, type: "magic" },
    E: { mode: "zone", range: 1100, radius: 180, duration: 1.8, base: 90, ap: 0.6, cooldown: 10, type: "magic" },
    R: { mode: "beam", range: 3400, width: 130, base: 280, ap: 0.8, cooldown: 48, type: "magic" },
  },
};
export const create = (world, actor, progress) => createHero(world, actor, profile, progress);
export { thinkHero as thinkBot };
