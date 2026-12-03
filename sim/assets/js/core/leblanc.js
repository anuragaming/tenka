/* Client 16.23.1 / ARAM 26.23. Dữ liệu kỹ năng LeBlanc (Denia LeBlanc) dùng chung cho định hướng, giao tranh và HUD. */
const LeblancRules = {
    adGrowth: 2.2,
    P: { threshold: .40, stealth: 1.0, cloneDuration: 8.0, cooldown: 60 },
    Q: {
        mana: [50, 50, 50, 50, 50], cooldown: [6, 6, 6, 6, 6],
        range: 700, cast: .25, missileSpeed: 1700,
        damage: [65, 90, 115, 140, 165], damageAP: .35,
        markDamage: [65, 90, 115, 140, 165], markAP: .35,
        markDuration: 3.5, manaRefund: 1.0, cooldownRefund: .30,
        minionBonusBase: 10, minionBonusPerLevel: 8,
    },
    W: {
        mana: [60, 70, 80, 90, 100], cooldown: [15, 13.75, 12.5, 11.25, 10],
        range: 600, radius: 240, dashSpeed: 1450, returnWindow: 4.0, returnDelay: .20,
        damage: [75, 115, 155, 195, 235], damageAP: .90,
    },
    E: {
        mana: [50, 50, 50, 50, 50], cooldown: [14, 13.25, 12.5, 11.75, 11],
        range: 925, tetherRange: 865, width: 55, cast: .25, missileSpeed: 1750,
        tetherDuration: 1.5, rootDuration: 1.5,
        damage: [50, 70, 90, 110, 130], damageAP: .40,
        rootDamage: [80, 120, 160, 200, 240], rootAP: .85,
    },
    R: {
        mana: [0, 0, 0], cooldown: [45, 35, 25],
        Q: { damage: [70, 140, 210], damageAP: .40, markDamage: [140, 280, 420], markAP: .80, range: 700, cast: .25, missileSpeed: 1700, markDuration: 3.5 },
        W: { damage: [150, 300, 450], damageAP: .75, range: 600, radius: 240, dashSpeed: 1450, returnWindow: 4.0, returnDelay: .20 },
        E: { damage: [70, 140, 210], damageAP: .40, rootDamage: [140, 280, 420], rootAP: .80, range: 925, tetherRange: 865, width: 55, cast: .25, missileSpeed: 1750, tetherDuration: 1.5, rootDuration: 1.5 },
    },
    icon(name) { return 'assets/champions/leblanc/hud/' + name + '.png'; },
    value(values, rank) { return values[Math.max(0, Math.min(values.length - 1, rank - 1))]; },
    mana(key, rank, st = null) {
        if (key === 'W' && st?.lbWPadUntil > Game.time) return 0;
        return this.value(this[key].mana, rank);
    },
    cooldown(key, rank, stats) {
        const values = Mayhem.balance('Leblanc').cooldowns?.[key] || this[key].cooldown;
        const haste = stats.haste + (stats[key.toLowerCase() + 'Haste'] || 0) + (key === 'W' ? (stats.mobilityHaste || 0) : 0);
        return this.value(values, rank) * (1 - (stats.cdrPct || 0)) * 100 / (100 + haste);
    },
    qMinionBonus(level) { return this.Q.minionBonusBase + Math.max(0, (level || 1) - 1) * this.Q.minionBonusPerLevel; },
    spellAmount(key, kind, rank, stats) {
        const spell = this[key];
        return this.value(spell[kind], rank) + spell[kind === 'damage' ? 'damageAP' : kind === 'markDamage' ? 'markAP' : 'rootAP'] * stats.ap;
    },
    mimicAmount(mimicKey, kind, rank, stats) {
        const spell = this.R[mimicKey];
        const ratio = kind === 'damage' ? spell.damageAP : kind === 'markDamage' ? spell.markAP : spell.rootAP;
        return this.value(spell[kind], rank) + ratio * stats.ap;
    },
    mimicName(mimicKey) {
        return mimicKey === 'Q' ? 'Ấn Ác Ý Mô Phỏng'
            : mimicKey === 'W' ? 'Biến Ảnh Mô Phỏng'
            : mimicKey === 'E' ? 'Sợi Xích Siêu Phàm Mô Phỏng'
            : 'Mô Phỏng';
    },
};
