/* Yasuo PC 26.23. Số liệu dùng chung cho HUD, chỉ số và bộ kỹ năng. */
const YasuoRules = {
    attackWindup: .22,
    adGrowth: 2.5,
    P: { critChance: 2, excessCritAD: .5, critPenalty: .95, shield: [125, 600], shieldDur: 1, maxFlow: 100, flowDistance: [59, 52.5, 46] },
    Q: { base: [0, 20, 45, 70, 95, 120], adRatio: 1, cd: 4, minCd: 1.33, maxBonusAS: 111.11, castTime: .35,
        minCast: .175, minTornadoCast: .28, range: 450, width: 80, q3Range: 1150, q3Speed: 1200, q3Width: 180,
        stackDur: 6, knockUp: .9, eqRadius: 215 },
    W: { cd: [0, 25, 23, 21, 19, 17], width: [0, 320, 390, 460, 530, 600], dur: 4,
        travel: 350, travelTime: .6, drift: 50 },
    E: { cd: [0, .5, .4, .3, .2, .1], base: [0, 70, 85, 100, 115, 130], bonusAdRatio: .2, apRatio: .6,
        range: 475, dash: 475, speed: 750, msRatio: .6, stackPct: .25, maxStacks: 4, stackDur: 5,
        mark: [0, 10, 9, 8, 7, 6], qRefund: .5, flow: 7.5 },
    R: { cd: [0, 70, 50, 30], base: [0, 200, 350, 500], bonusAdRatio: 1.5, range: 1400, radius: 400,
        suspend: 1, armorPenDur: 15, bonusArmorPen: .6 },

    haste(cd, s, mobility = false, key = null) {
        const slot = key ? (s[key.toLowerCase() + 'Haste'] || 0) : 0;
        return cd * (1 - (s.cdrPct || 0)) * 100 / (100 + s.haste + slot + (mobility ? (s.mobilityHaste || 0) : 0));
    },
    qScaling(s) { return Math.min(1, Math.max(0, s.bonusAS / this.Q.maxBonusAS)); },
    cooldown(key, rank, s) {
        if (key === 'Q') return this.Q.cd + (this.Q.minCd - this.Q.cd) * this.qScaling(s);
        const base = this.rankCooldowns(key)[Math.max(1, rank)];
        return key === 'E' ? base : this.haste(base, s, key === 'R', key);
    },
    rankCooldowns(key) {
        const override = Mayhem.balance('Yasuo').cooldowns?.[key];
        return override ? [0, ...override] : this[key].cd;
    },
    qCastTime(s, q3) {
        const q = this.Q;
        return q.castTime + ((q3 ? q.minTornadoCast : q.minCast) - q.castTime) * this.qScaling(s);
    },
    qAdRatio(s, crit = false) { return this.Q.adRatio * (crit ? s.critDamage : 1); },
    qDamage(rank, s, crit = false) { return this.Q.base[rank] + this.qAdRatio(s, crit) * s.ad; },
    eDamage(rank, s, stacks = 0) {
        const e = this.E;
        const base = e.base[rank] + e.bonusAdRatio * s.bonusAD + e.apRatio * s.ap;
        return base * (1 + e.stackPct * Math.min(e.maxStacks, stacks));
    },
    rDamage(rank, s) { return this.R.base[rank] + this.R.bonusAdRatio * s.bonusAD; },
    shield(level, shielding = 1) {
        const [min, max] = this.P.shield;
        return (min + Stats.growth((max - min) / 17, level)) * shielding;
    },
    flowDistance(level) { return this.P.flowDistance[level >= 13 ? 2 : level >= 7 ? 1 : 0]; }
};
