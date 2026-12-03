/* Lee Sin client 16.23. The Kiwi values apply in the project's Mayhem modes. */
const LeeSinRules = {
    P: { duration: 3 },
    Q: { range: 1200, aimRange: 1100, width: 30, speed: 1800, dashSpeed: 1350, recastRange: 1250,
        cd: [10, 9, 8, 7, 6], damage: [60, 90, 120, 150, 180], mayhemRecast: [80, 120, 160, 200, 240], bonusAD: .90 },
    W: { range: 700, dashSpeed: 1500, cd: [8, 8, 8, 8, 8], shield: [60, 105, 150, 195, 240],
        mayhemShield: [140, 200, 260, 320, 380], shieldAP: .80, shieldDuration: 2,
        omni: [10, 14, 18, 22, 26], omniDuration: 4 },
    E: { range: 450, recastRange: 575, cd: [8, 8, 8, 8, 8], damage: [35, 60, 85, 110, 135], totalAD: .90,
        slow: [.35, .45, .55, .65, .75], slowDuration: 4, reveal: 4 },
    R: { range: 375, kick: 800, width: 95, speed: 1500, cd: [110, 85, 60],
        damage: [150, 350, 550], bonusAD: 2, carryHP: [.12, .15, .18] },
    window: 3,
    castTime: .25,
    value(values, rank) { return values[Math.max(0, Math.min(values.length - 1, rank - 1))]; },
    recast(st, key) { return (st?.leeRecasts?.[key] || 0) > Game.time; },
    cost(key, second) { return key === 'R' ? 0 : second ? 25 : 50; },
    attackSpeed() { return Mode.mayhemContent ? .50 : .40; },
    energy(level) { return level >= 13 ? 20 : level >= 7 ? 15 : 10; },
    cooldown(key, rank, stats) {
        const base = this.value(Mayhem.balance('LeeSin').cooldowns?.[key] || this[key].cd, rank);
        const haste = stats.haste + (stats[key.toLowerCase() + 'Haste'] || 0) + (key === 'W' ? stats.mobilityHaste || 0 : 0);
        return base * (1 - (stats.cdrPct || 0)) * 100 / (100 + haste);
    },
    qDamage(rank, s, second = false) {
        const values = second && Mode.mayhemContent ? this.Q.mayhemRecast : this.Q.damage;
        return this.value(values, rank) + this.Q.bonusAD * (s.bonusAD || 0);
    },
    shield(rank, s) {
        return this.value(Mode.mayhemContent ? this.W.mayhemShield : this.W.shield, rank) + this.W.shieldAP * s.ap;
    },
    eDamage(rank, s) { return this.value(this.E.damage, rank) + this.E.totalAD * s.ad; },
    rDamage(rank, s) { return this.value(this.R.damage, rank) + this.R.bonusAD * (s.bonusAD || 0); },
    slowScale(st) {
        const remaining = (st.leeSlowUntil || 0) - Game.time;
        return remaining > 0 ? 1 - st.leeSlow * clamp(remaining / st.leeSlowDuration, 0, 1) : 1;
    },
    icon(key, second = false) {
        if (second && key !== 'R') {
            const cd = APP.cd.replace(/\/latest\/?$/, '/16.23');
            return cd + '/game/assets/characters/leesin/hud/icons2d/leesin' + key.toLowerCase() + '2.png';
        }
        const names = { Q: 'LeeSinQOne.png', W: 'LeeSinWOne.png', E: 'LeeSinEOne.png', R: 'LeeSinR.png' };
        return Data.img.spell(names[key]);
    },
};
