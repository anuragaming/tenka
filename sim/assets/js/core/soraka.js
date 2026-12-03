/* Client 16.23.1. Dữ liệu chiêu dùng chung cho định hướng, giao tranh và HUD. */
const SorakaRules = {
    P: { range: 2500, threshold: .40, haste: .90 },
    Q: {
        mana: [45, 50, 55, 60, 65], cooldown: [8, 7, 6, 5, 4],
        range: 800, radius: 230, cast: .25, missileSpeed: 1100, returnSpeed: 1400,
        damage: [85, 120, 155, 190, 225], damageAP: .35, slow: .30, slowDuration: 1.5,
        heal: [75, 90, 105, 120, 135], healAP: .40, renewal: 2.5, haste: [.20, .225, .25, .275, .30],
    },
    W: {
        mana: [40, 45, 50, 55, 60], cooldown: [6, 5, 4, 3, 2],
        range: 550, forgiveness: 175, cast: .25, missileSpeed: 1700,
        heal: [90, 110, 130, 150, 170], healAP: .50, healthCost: .05, minimumHealth: .05,
        refund: [.80, .85, .90, .95, 1],
    },
    E: {
        mana: [70, 75, 80, 85, 90], cooldown: [20, 19, 18, 17, 16],
        range: 875, radius: 260, cast: .25, duration: 1.5,
        damage: [70, 95, 120, 145, 170], damageAP: .40, root: [1, 1.25, 1.5, 1.75, 2],
    },
    R: { mana: [100, 100, 100], cooldown: [150, 135, 120], cast: .25, heal: [150, 250, 350], healAP: .50, threshold: .40, bonus: .50 },
    value(values, rank) { return values[Math.max(0, rank - 1)]; },
    mana(key, rank) { return this.value(this[key].mana, rank); },
    cooldown(key, rank, stats) {
        const values = Mayhem.balance('Soraka').cooldowns?.[key] || this[key].cooldown;
        const haste = stats.haste + (stats[key.toLowerCase() + 'Haste'] || 0);
        return this.value(values, rank) * (1 - (stats.cdrPct || 0)) * 100 / (100 + haste);
    },
    healthCost(rank, stats, renewed) {
        return stats.hp * this.W.healthCost * (renewed ? 1 - this.value(this.W.refund, rank) : 1);
    },
    spellAmount(key, kind, rank, stats) {
        const spell = this[key];
        return this.value(spell[kind], rank) + spell[kind + 'AP'] * stats.ap;
    },
    renewalSpeed(st) {
        const effect = st.sorakaRenewal;
        return effect ? effect.haste * clamp((effect.until - Game.time) / this.Q.renewal, 0, 1) : 0;
    },
};
