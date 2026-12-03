const MINIMUM_SCORE = { 1: 18, 2: 26, 3: 34 };
const REROLLS_PER_MATCH = 4;

const STAT_KEYS = {
    attackSpeed: /^(?:bonus)?attackspeed(?:percent|pct)?$/i,
    critical: /^(?:bonus)?crit(?:ical)?chance(?:percent|pct)?$/i,
    attackDamage: /^(?:bonus)?(?:attackdamage|ad)(?:amount)?$/i,
    abilityPower: /^(?:bonus)?(?:abilitypower|ap)(?:amount)?$/i,
    mana: /^(?:max|bonus|flat)?mana(?:amount)?$/i,
    range: /^(?:bonus|attack)?range(?:increase|amount)?$/i,
    sustain: /^(?:omni|life)steal$|^omnivamp$|^healpercentage$/i,
    defense: /^(?:bonus)?(?:health|armor|magicresist|shield)(?:amount)?$/i,
};

function cardProfile(card, effect) {
    const values = Object.entries(card.rootSpell?.dataValues || {})
        .map(([name, ranks]) => [name, Number(Array.isArray(ranks) ? ranks[0] : ranks)])
        .filter(([, value]) => Number.isFinite(value));
    const stats = Object.fromEntries(Object.entries(STAT_KEYS).map(([key, pattern]) =>
        [key, values.find(([name]) => pattern.test(name))?.[1] || 0]));
    const tags = new Set(card.tags);
    return {
        stats,
        mobility: typeof effect.mobility === 'function',
        onHit: typeof effect.attackProc === 'function' || typeof effect.attackHit === 'function',
        abilityCrit: typeof effect.abilityCrit === 'function',
        lethal: typeof effect.extraTrueDamage === 'function' || values.some(([name]) => /^(?:target)?max(?:imum)?health(?:damage|ratio|percent)$/i.test(name)),
        defense: tags.has('kResilience') || stats.defense > 0,
        ally: tags.has('kAlly'),
        scaling: tags.has('kQuest') || tags.has('kQuestline') || typeof effect.takedown === 'function',
        active: typeof effect.castSpell === 'function',
        cannon: typeof effect.cannon === 'function',
        speed: tags.has('kSpeed'),
        damage: tags.has('kDamage'),
        replacesRangeWithMelee: /melee|pointblank/i.test(card.key) && stats.range < 0,
    };
}

function percentage(value) {
    return Math.abs(value) <= 2 ? value * 100 : value;
}

export function scoreYasuoAugment(profile, context) {
    const { stats } = profile;
    const asHeadroom = Math.max(0, 111.11 - context.bonusAS);
    const attackSpeed = percentage(stats.attackSpeed);
    const crit = percentage(stats.critical) * 2;
    const critHeadroom = Math.max(0, 100 - context.crit);
    const sustain = percentage(stats.sustain);
    let score = Math.min(35, Math.max(0, attackSpeed)) * .42 +
        Math.min(Math.max(0, attackSpeed), asHeadroom) * .33 +
        Math.min(Math.max(0, crit), critHeadroom) * .48 + Math.max(0, crit - critHeadroom) * .19;
    score += Math.min(60, stats.attackDamage) * .48 + Math.min(180, stats.range) * .16 + Math.min(35, sustain) * .62;
    score += Math.min(12, stats.defense / 16) + (profile.mobility ? 23 : 0) + (profile.onHit ? 15 : 0);
    score += profile.damage ? 5 : 0;
    score += profile.speed ? 7 : 0;
    if (profile.abilityCrit) score += 10 + context.crit * .12;
    if (profile.onHit) score += Math.min(13, context.bonusAS / 11 + context.ownedOnHit * 1.5);
    if (profile.mobility) score += Math.min(8, context.ownedMobility * 3);
    if (profile.lethal) score += 12 + Math.min(2, context.tanks) * 9;
    if (profile.defense) score += 6 + Math.min(2, context.burst) * 5 + Math.min(2, context.ranged) * 2;
    if (context.ranged >= 2 && (sustain > 0 || profile.speed || profile.cannon)) score += 10;
    if (profile.scaling) score += context.time < 420 ? 8 : -5;
    if (profile.cannon) score += context.hasCannon ? 10 : -80;
    if (profile.active) score += context.openSafeSpellSlot ? 4 : -18;

    score -= Math.min(21, Math.max(0, stats.abilityPower) * .19) + Math.min(36, Math.max(0, stats.mana) * .14);
    if (profile.ally) score -= 16;
    if (profile.replacesRangeWithMelee) score -= 16;
    if (stats.defense < 0) score -= Math.min(36, -stats.defense / 6 + context.burst * 4);
    return score;
}

function openSlot(bot) {
    const slot = bot.sums.findIndex((spell, index) =>
        spell !== 'SummonerFlash' && !Mayhem.activeSpellForSlot(bot, index));
    return slot < 0 ? null : slot;
}

export function draftYasuoAugment(brain, bot, pool, tier) {
    const enemyTeam = bot.team === 'order' ? 'chaos' : 'order';
    const enemies = [...brain.list, brain.W.playerUnit].filter(unit => unit?.team === enemyTeam && unit.champ);
    const owned = bot.augments.map(card => AugmentEffects[card.key]);
    const slot = openSlot(bot);
    const context = {
        bonusAS: bot.s.bonusAS || 0, crit: bot.s.crit || 0, time: Game.time,
        tanks: enemies.filter(unit => unit.champ.tags?.includes('Tank')).length,
        burst: enemies.filter(unit => unit.champ.tags?.includes('Assassin') || unit.champ.id === 'Leblanc').length,
        ranged: enemies.filter(unit => unit.champ.stats.attackrange > 310).length,
        ownedOnHit: owned.filter(effect => effect?.attackHit || effect?.attackProc).length,
        ownedMobility: owned.filter(effect => effect?.mobility).length,
        hasCannon: Boolean(brain.W.bilgewater?.entries.length), openSafeSpellSlot: slot !== null,
    };
    const order = shuffle(pool).map(card => {
        const profile = cardProfile(card, AugmentEffects[card.key] || {});
        return { card, profile, score: scoreYasuoAugment(profile, context) };
    });
    const allowed = order.filter(entry => !entry.profile.active || slot !== null);
    if (!allowed.length) return null;
    const seen = new Set(bot.augOffered || []);
    allowed.sort((a, b) => Number(seen.has(a.card.id)) - Number(seen.has(b.card.id)));
    const initial = allowed.splice(0, Mayhem.headliner === 'maestro' ? 4 : 3);
    let best = initial.reduce((best, entry) => !best || entry.score > best.score ? entry : best, null);
    const history = [...initial];
    const remaining = bot.rivalAugmentRerolls ?? REROLLS_PER_MATCH;
    const reserve = tier === 1 ? 2 : tier === 2 ? 1 : 0;
    let used = 0;
    while (best.score < MINIMUM_SCORE[tier] && used < Math.min(initial.length, remaining - reserve) && allowed.length) {
        const reward = allowed.shift();
        history.push(reward);
        if (reward.score > best.score) best = reward;
        used++;
    }
    bot.rivalAugmentRerolls = remaining - used;
    bot.augOffered = [...new Set([...seen, ...history.map(entry => entry.card.id)])];
    bot.rivalLastDraft = { tier, picked: best.card.key, rerolled: used, score: best.score, offered: history.map(entry => entry.card.key) };
    return { card: best.card, slot: best.profile.active ? slot : null };
}
