const OBSERVE_RANGE = 1600;
const COMBAT_MEMORY = 4;

const LOCKDOWN = {
    LeeSin: { Q: .90, E: .42, R: .34 },
    Leblanc: { E: 1.05, R: 1.05 },
    Soraka: { E: 1.9 },
    Yasuo: { Q: 1.25 },
};

const MOBILITY = { LeeSin: ['Q', 'W'], Leblanc: ['W', 'R'], Yasuo: ['E'] };
const OBSERVED_KEYS = new Set(['Q', 'W', 'E', 'R', 'D', 'F']);
const ROLE_TAGS = ['Marksman', 'Mage', 'Assassin', 'Support', 'Fighter', 'Tank'];
const ROLE_PRESSURE = { Marksman: 35, Mage: 22, Assassin: 26, Support: 12, Fighter: 0, Tank: -42 };

export function roleOf(unit) {
    const tags = unit.champ?.tags || [];
    return ROLE_TAGS.find(tag => tags.includes(tag)) || 'Fighter';
}

export function observedCooldown(end, time) {
    return Number.isFinite(end) ? Math.max(0, end - time) : null;
}

export function incomingPressure(attack, steps, window) {
    const first = Math.max(0, steps);
    return first > window ? 0 : attack.damage * (1 + Math.floor(Math.max(0, window - first) * attack.speed));
}

export const RivalCombat = {
    augments(b) {
        const existing = b.rivalAugmentTraits;
        if (existing && existing.cards.length === b.augments.length && existing.cards.every((card, index) => card === b.augments[index])) return existing;
        const traits = { cards: [...b.augments], mobility: 0, defense: 0, onHit: 0, finishers: [] };
        for (const card of b.augments) {
            const effect = Mayhem.effect(card.key);
            if (!effect) continue;
            if (effect.mobility) traits.mobility++;
            if (effect.hurt || effect.healthChanged) traits.defense++;
            if (effect.attackHit || effect.attackProc) traits.onHit++;
            if (effect.extraTrueDamage) traits.finishers.push({ card, predict: effect.extraTrueDamage });
        }
        return b.rivalAugmentTraits = traits;
    },

    damageBonus(b, target, damage) {
        if (damage <= 0 || !b.augments.length) return 0;
        const { finishers } = this.augments(b);
        if (!finishers.length) return 0;
        const total = finishers.reduce((sum, { card, predict }) => sum + Math.max(0, predict(b, card, target, damage, b.s) || 0), 0);
        return total * Mayhem.damageScale(b, target, true);
    },

    recordCast(brain, unit, key, cooldown) {
        if (!unit?.isChamp || !OBSERVED_KEYS.has(key)) return;
        const now = Game.time;
        const spell = unit.champ?.id;
        const kit = unit.isPlayer ? brain.W.kit : unit.kit;
        const qualifies = spell === 'Yasuo' && key === 'Q' ? kit?.qStacks >= 2 || kit?.dash?.eq?.q3
            : spell === 'Leblanc' && key === 'R' ? kit?.lastSpell === 'E' : true;
        const resolution = qualifies && LOCKDOWN[spell]?.[key];
        for (const observer of brain.list) {
            if (!observer.rival || observer.champ.id !== 'Yasuo' || !observer.alive || observer.team === unit.team ||
                dist(observer, unit) > OBSERVE_RANGE || !brain.W.visibleTo(unit, observer.team) || !Mayhem.sameRealm(observer, unit)) continue;
            let memory = observer.rivalCombat?.get(unit);
            if (!memory) {
                observer.rivalCombat ||= new WeakMap();
                memory = { ends: {}, lastHit: -Infinity };
                observer.rivalCombat.set(unit, memory);
            }
            if (cooldown > .2) memory.ends[key] = now + Math.floor(cooldown * 2) / 2;
            if (resolution) memory.lockdown = { key, at: now, resolve: now + resolution };
            if (key === 'D' || key === 'F') memory.summoner = { key, at: now };
        }
    },

    recordHit(observer, source) {
        const memory = source && observer.rivalCombat?.get(source);
        if (memory) memory.lastHit = Game.time;
    },

    opening(b, foe) {
        const memory = b.rivalCombat?.get(foe);
        const cast = memory?.lockdown;
        if (!cast || cast.resolve > Game.time || Game.time - cast.resolve > .72 || memory.lastHit >= cast.at) return false;
        return (observedCooldown(memory.ends[cast.key], Game.time) || 0) > 1.1;
    },

    readyEscape(b, foe) {
        const keys = MOBILITY[foe.champ?.id];
        if (!keys) return false;
        // An unseen cooldown remains a threat until a cast establishes otherwise.
        return keys.some(key => !(observedCooldown(b.rivalCombat?.get(foe)?.ends[key], Game.time) > .30));
    },

    mobileEscapeDown(b, foe) {
        const memory = b.rivalCombat?.get(foe);
        if (!memory || this.readyEscape(b, foe)) return false;
        return (observedCooldown(memory.ends.D, Game.time) || 0) > 1.5;
    },

    recentlyCast(foe, state, now) {
        const kit = foe.isPlayer ? state.kit : foe.kit;
        const windup = kit?.windup || kit?.attack;
        return windup?.target?.isMinion && (windup.at ?? now) >= now;
    },

    priority(b, foe, focus = 0) {
        const stats = Mayhem.statsOf(Mayhem.stateOf(foe));
        const health = (foe.hp + Game.shieldTotal(Mayhem.stateOf(foe))) / (foe.maxHp || 1);
        const kills = Mayhem.stateOf(foe)?.kills || 0;
        const power = Math.min(30, Math.max(0, ((stats?.ad || 0) - 80) * .19 + (stats?.ap || 0) * .13));
        return ROLE_PRESSURE[roleOf(foe)] + power + Math.min(36, kills * 6) + Math.min(3, focus) * 16 +
            (health < .36 ? 45 : 0) + (this.opening(b, foe) ? 32 : 0) + (this.mobileEscapeDown(b, foe) ? 17 : 0);
    },

    retaliation(b, foes, minions, point, seconds = .75) {
        let total = 0;
        const armor = Math.max(0, b.s.armor || 0);
        for (const unit of foes) {
            const st = Mayhem.stateOf(unit);
            const stats = Mayhem.statsOf(st);
            if (!stats || unit.airUntil > Game.time + seconds || Mayhem.isHardCC(unit) && st.stunUntil > Game.time + seconds) continue;
            const radius = (unit.r || 65) + b.r;
            const step = Math.max(0, dist(unit, point) - stats.range - radius) / Math.max(210, stats.ms || 0);
            const ready = Math.max(0, (st.lastAttack ?? -Infinity) + 1 / Math.max(.2, stats.as || 0) - Game.time);
            const wait = Math.max(step, ready, (unit.airUntil || 0) - Game.time);
            const crit = Math.min(100, Math.max(0, stats.crit || 0)) / 100;
            const ad = stats.ad * (1 + crit * Math.max(0, (stats.critDamage || 1) - 1));
            total += incomingPressure({ damage: ad, speed: stats.as }, wait, seconds);
            if (step < seconds && dist(unit, point) < 500 && !this.opening(b, unit)) total += Math.max(18, stats.ad * .45);
        }
        for (const minion of minions) {
            if (minion.aggro?.who !== b && minion.target !== b) continue;
            if (dist(minion, point) < minion.range + minion.r + b.r + 55) total += minion.ad || 0;
        }
        return total * 100 / (100 + armor);
    },

    remember(b, foes, now) {
        const contacts = b.rivalContacts ||= new Map();
        for (const foe of foes) contacts.set(foe, { x: foe.x, y: foe.y, time: now });
        for (const [foe, contact] of contacts) {
            if (!foe.alive || now - contact.time >= COMBAT_MEMORY) contacts.delete(foe);
        }
    },
};
