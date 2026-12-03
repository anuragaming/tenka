import { Nav } from './Nav.js?v=20261202-rival';
import { MINION_CFG } from './Minions.js?v=20261203-bush-objectives';
import { HideOnBush } from './HideOnBush.js?v=20261203-bush-objectives';
import { RivalSiege } from './RivalSiege.js?v=20261203-bush-objectives';
import { LeeSinInsec } from './LeeSinInsec.js?v=20261203-bush-objectives';

const coverRadius = 510;

function health(unit) {
    return unit.hp + Game.shieldTotal(unit.isPlayer ? Game.st : unit);
}

function qDamage(bot, unit, second) {
    const raw = LeeSinRules.qDamage(bot.ranks.Q, bot.s, second);
    const missing = second ? 1 - unit.hp / unit.maxHp : 0;
    return raw * (1 + missing) * 100 / (100 + Stats.armorAfterPen(unit.armor || 0, unit.bonusArmor || 0, bot.s));
}

function qAim(bot, target, minions) {
    const Q = LeeSinRules.Q;
    const time = LeeSinRules.castTime + dist(bot, target) / Q.speed;
    const aim = HideOnBush.predict(bot, target, time);
    const length = dist(bot, aim);
    if (length < 1 || length > Q.aimRange + target.r * .4) return null;
    const dx = (aim.x - bot.x) / length, dy = (aim.y - bot.y) / length;
    if (minions.some(m => {
        if (m === target) return false;
        const p = HideOnBush.predict(bot, m, LeeSinRules.castTime + dist(m, bot) / Q.speed);
        const x = p.x - bot.x, y = p.y - bot.y, along = x * dx + y * dy;
        return along > 0 && along < length - target.r * .35 && Math.abs(x * dy - y * dx) < m.r + Q.width + 12;
    })) return null;
    return aim;
}

function safeLanding(brain, bot, point, target, foes, followUp = false) {
    const W = brain.W;
    if (W.underEnemyTurret(point, bot.team)) return false;
    const near = foes.filter(e => e !== target && dist(e, point) < coverRadius && e.airUntil <= Game.time);
    const allies = brain.champsOf(bot.team).filter(e => e !== bot && dist(e, point) < coverRadius && e.hp > e.maxHp * .38);
    const lead = health(bot) / bot.maxHp - (target?.isChamp ? health(target) / target.maxHp : .45);
    return lead + (allies.length - near.length) * .20 > (followUp && !near.length ? -.41 : -.23) ||
        (!near.length && target?.isChamp && health(target) < qDamage(bot, target, true));
}

function kickOpportunity(brain, bot, target, foes) {
    const R = LeeSinRules.R;
    const length = dist(bot, target);
    if (length > R.range + target.r || length < 1) return false;
    const dx = (target.x - bot.x) / length, dy = (target.y - bot.y) / length;
    const landing = Nav.dashEnd(target, { x: target.x + dx * R.kick, y: target.y + dy * R.kick }, 25);
    const travel = dist(landing, target);
    const chain = foes.some(e => {
        if (e === target) return false;
        const x = e.x - target.x, y = e.y - target.y, along = x * dx + y * dy;
        return along > 0 && along < travel + e.r && Math.abs(x * dy - y * dx) < R.width + e.r;
    });
    const damage = R.damage[bot.ranks.R - 1] + (bot.s.bonusAD || 0) * R.bonusAD;
    const lethal = health(target) <= damage * 100 / (100 + Stats.armorAfterPen(target.armor || 0, target.bonusArmor || 0, bot.s));
    const mark = bot.kit.qMark;
    const follow = mark?.target === target && bot.mp >= LeeSinRules.cost('Q', true) &&
        mark.until - Game.time > LeeSinRules.castTime + .6 && dist(bot, landing) < LeeSinRules.Q.recastRange - 35 &&
        health(target) < (damage * .7 + qDamage(bot, target, true)) && safeLanding(brain, bot, landing, target, foes);
    return chain || lethal || follow || brain.W.underEnemyTurret(landing, target.team) || bot.hp < bot.maxHp * .27;
}

function defendWave(brain, bot, foes, minions, ready) {
    const { kit, team } = bot;
    const structures = brain.W.structures;
    const endangered = structures.find(s => s.team === team && s.alive && s.kind === 'nexus' &&
        minions.some(m => m.target === s || m.pending?.target === s));
    const closest = foes[0];
    const outnumbered = foes.filter(e => dist(e, bot) < 970 && e.hp > e.maxHp * .43).length >= 2;
    if (!endangered && (!outnumbered || !minions.length || bot.hp < bot.maxHp * .30 ||
        (closest && dist(closest, bot) < 255))) return false;
    const tower = endangered || structures.filter(s => s.team === team && s.alive && s.kind === 'turret' &&
        !s.isFountain && dist(s, bot) < 1550).sort((a, b) => dist(bot, a) - dist(bot, b))[0];
    if (!tower) return false;
    const wave = minions.filter(m => !brain.W.underEnemyTurret(m, team) &&
        dist(m, tower) < MINION_CFG.turretRange + (endangered ? 300 : 200));
    if (!wave.length) return false;
    const r = LeeSinRules;
    const nearby = wave.filter(m => dist(m, bot) < r.E.range + m.r - 10);
    bot.mode = 'lee-defend-wave';
    if (ready('E') && !r.recast(bot, 'E') && (nearby.length >= 2 || nearby.some(m => m.type === 'super'))) {
        return kit.cast('E', bot);
    }
    if (ready('Q') && !r.recast(bot, 'Q')) {
        const farm = wave.filter(m => (m.type === 'super' || m.type === 'siege' || m.hp < qDamage(bot, m, false)) &&
            dist(m, bot) < r.Q.aimRange).sort((a, b) => a.hp - b.hp).map(m => qAim(bot, m, minions)).find(Boolean);
        if (farm) return kit.cast('Q', farm);
    }
    const strike = wave.filter(m => dist(bot, m) <= bot.s.range + m.r + 25)
        .sort((a, b) => a.hp - b.hp)[0];
    if (strike) {
        bot.target = strike;
        bot.dest = null;
        return true;
    }
    const safeMinion = nearby.filter(m => foes.every(e => dist(m, e) > 460))
        .sort((a, b) => dist(bot, a) - dist(bot, b))[0];
    const anchor = brain.along(tower, -Math.max(90, Nav.structureClearance(tower, Nav.unitRadius) + 35), brain.sign(bot));
    bot.target = safeMinion || null;
    bot.dest = safeMinion ? null : brain.formationPoint(bot, anchor);
    return true;
}

export const LeeSinBot = {
    build: ['3184', '3047', '3071', '6333', '3072', '3153'],

    think(brain, bot) {
        const { kit, team } = bot, r = LeeSinRules, W = brain.W, now = Game.time;
        if (kit.locked()) return;
        const enemyTeam = team === 'order' ? 'chaos' : 'order';
        const visibleFoes = brain.champsOf(enemyTeam).filter(e => kit.validEnemy(e) && W.visibleTo(e, team));
        const foes = visibleFoes.filter(e => dist(bot, e) < r.Q.recastRange + 130)
            .sort((a, b) => dist(bot, a) - dist(bot, b));
        if (foes.some(e => dist(e, bot) < 1500)) bot.enemySeenAt = now;
        const minions = Lane.list.filter(m => m.alive && m.team !== team && dist(bot, m) < r.Q.range + 100 &&
            kit.validEnemy(m) && W.visibleTo(m, team));
        for (const enemy of [...foes, ...minions]) brain.observe(bot, enemy, now);
        const mark = kit.qMark, marked = mark?.target;
        const target = marked?.isChamp && foes.includes(marked) ? marked : foes[0];
        const distance = target ? dist(bot, target) : Infinity, pressure = foes.some(e => dist(bot, e) < 420);
        const second = key => r.recast(bot, key);
        const ready = key => bot.ranks[key] && (second(key) || kit.a.cdLeft(key) <= 0) && bot.mp >= r.cost(key, second(key));
        const hitRange = target ? bot.s.range + target.r + 25 : 0;
        const weave = bot.leeFlurry > 0 && distance <= hitRange && now - bot.lastAttack >= 1 / bot.s.as;
        const landing = target && !W.underEnemyTurret(target, team);
        const followUp = bot.rival && landing && HideOnBush.canFollowUp(bot, health(bot) / bot.maxHp, foes) &&
            distance < r.Q.aimRange && (health(target) < target.maxHp * .72 || health(bot) / bot.maxHp > .68);
        const willing = target && landing && safeLanding(brain, bot, target, target, foes, followUp);
        if (bot.rival) brain.shopBetweenFights(bot, foes);
        const towers = bot.rival ? W.structures.filter(s => s.alive && s.kind === 'turret' && s.team === enemyTeam) : [];
        const siegeThreat = towers.find(s =>
            (s.tgt === bot || s.isFountain) && dist(s, bot) < (s.isFountain ? MINION_CFG.fountainRange : MINION_CFG.turretRange) + bot.r);
        if (bot.rival && bot.siegePush?.until > now && bot.evade?.until > now) return;
        const postFight = bot.rival && RivalSiege.press(brain, bot, visibleFoes, minions);
        if (postFight) return RivalSiege.apply(bot, postFight);
        if (bot.shopReset && brain.advanceShopReset(bot, visibleFoes)) return;
        if (bot.rival && HideOnBush.underPoke(bot, foes)) {
            brain.recover(bot, visibleFoes, siegeThreat, true);
            if (bot.dest && !second('W') && ready('W') && !Mayhem.isRooted(bot)) {
                const ally = [...brain.champsOf(team), ...Lane.list].filter(u => u !== bot && u.alive && u.team === team &&
                    Mayhem.sameRealm(bot, u) && dist(bot, u) < r.W.range).map(u => ({ unit: u, point: kit.dashLanding(bot, u, 'w') }))
                    .filter(({ point }) => dist(point, bot.dest) + 140 < dist(bot, bot.dest) &&
                        !W.underEnemyTurret(point, team) && foes.every(e => dist(point, e) >= dist(bot, e) + 85))
                    .sort((a, b) => dist(a.point, bot.dest) - dist(b.point, bot.dest))[0];
                if (ally) kit.cast('W', ally.unit);
                else if (now - (bot.championHitAt ?? -Infinity) < 1 && !bot.shield) kit.cast('W', bot);
            }
            return;
        }
        if (siegeThreat && brain.recover(bot, foes, siegeThreat)) return;
        if (bot.rival && HideOnBush.dodge(brain, bot, foes)) return;
        const baseUnderAttack = bot.rival && W.structures.find(s => s.team === team && s.alive &&
            (s.kind === 'nexus' || (s.kind === 'turret' && /nexus/i.test(s.id))) &&
            now - (s.hitAt ?? -Infinity) < 2.4 && dist(s, bot) > 950);
        if (baseUnderAttack && !pressure) {
            bot.mode = 'lee-defend-base';
            bot.target = null;
            bot.dest = brain.formationPoint(bot, brain.along(baseUnderAttack, 370, brain.sign(bot)));
            return;
        }
        if (bot.rival && !siegeThreat) {
            brain.startShopReset(bot, visibleFoes, towers);
            if (brain.advanceShopReset(bot, visibleFoes) || (bot.recovery && brain.recover(bot, visibleFoes, false)) ||
                brain.defendRecoveredWave(bot, visibleFoes)) return;
        }

        if (LeeSinInsec.think(brain, bot, foes, ready)) return;
        if (target && ready('R') && kickOpportunity(brain, bot, target, foes)) {
            bot.mode = 'lee-kick';
            return kit.cast('R', target);
        }
        if (ready('Q') && second('Q') && marked?.alive && kit.validEnemy(marked) && W.visibleTo(marked, team) &&
            !Mayhem.isRooted(bot) && dist(bot, marked) <= r.Q.recastRange) {
            const point = kit.dashLanding(bot, marked, 'q');
            const execute = marked.isChamp && health(marked) <= qDamage(bot, marked, true);
            const bridge = !marked.isChamp && willing && dist(point, target) < Math.min(385, distance - 135);
            const guarded = bot.rival && foes.some(e => e !== marked && e.hp > e.maxHp * .46 && dist(e, point) < 610) &&
                health(marked) / marked.maxHp > .62 && !W.underEnemyTurret(marked, marked.team);
            const follow = marked.isChamp && (execute || bot.hp > bot.maxHp * (bot.rival ? .33 : bot.D.retreat)) &&
                (!bot.rival || HideOnBush.observed(bot, marked)) && (!guarded || execute);
            if (follow && !execute && willing && distance < r.E.range - 55 && !weave &&
                ready('E') && !second('E') && bot.mp >= r.cost('E', false) + r.cost('Q', true) && mark.until - now > .75) {
                bot.mode = 'lee-q-tempest';
                return kit.cast('E', bot);
            }
            if ((bridge || follow) && safeLanding(brain, bot, point, marked.isChamp ? marked : target, foes, followUp) &&
                (!weave || execute || distance > hitRange || mark.until - now < .42)) {
                bot.target = marked.isChamp ? marked : target;
                bot.dest = null;
                bot.mode = 'lee-q-follow';
                return kit.cast('Q', marked);
            }
        }
        if (pressure && bot.hp < bot.maxHp * (willing ? .37 : .62) && !second('W') && ready('W')) {
            const nearest = foes[0];
            const ally = [...brain.champsOf(team), ...Lane.list].filter(u => u !== bot && u.alive && u.team === team &&
                Mayhem.sameRealm(bot, u) && dist(u, bot) < r.W.range && dist(u, nearest) > dist(bot, nearest) + 135 &&
                !W.underEnemyTurret(u, team)).sort((a, b) => dist(b, nearest) - dist(a, nearest))[0];
            bot.mode = ally ? 'lee-safeguard' : 'lee-shield';
            return kit.cast('W', ally && !Mayhem.isRooted(bot) ? ally : bot);
        }
        if (bot.rival) {
            if (bot.recovery && ready('E') && second('E') && foes.some(e => dist(e, bot) < 500 && kit.eRecastTargets().includes(e))) {
                bot.mode = 'lee-cover-slow';
                return kit.cast('E', bot);
            }
            const siege = RivalSiege.plan(brain, bot, foes, minions);
            if (siege) return RivalSiege.apply(bot, siege);
            bot.siegePlan = null;
            if (defendWave(brain, bot, foes, minions, ready)) return;
        }
        if (!willing && brain.recover(bot, foes, false)) return;
        if (willing && bot.recovery) {
            bot.recovery = bot.relic = bot.recall = null;
        }
        if (!willing && bot.rival && brain.rivalSkirmish(bot, foes)) return;
        if (bot.rival && target && distance > hitRange + 60 && foes.some(e => e !== target && dist(bot, e) < 675 &&
            e.hp > e.maxHp * .48) && bot.hp < bot.maxHp * .64 && target.hp > target.maxHp * .51) {
            const wave = minions.filter(m => dist(m, bot) < r.E.range + m.r - 20);
            if (ready('E') && !second('E') && wave.length >= 2 && !W.underEnemyTurret(bot, team)) {
                bot.mode = 'lee-clear';
                return kit.cast('E', bot);
            }
            const front = brain.laneMarchSpot(bot, 150);
            if (foes.every(e => dist(e, front) > 320)) {
                bot.mode = 'lee-wave-cover';
                bot.target = wave.find(m => dist(m, bot) < bot.s.range + m.r + 25) || null;
                bot.dest = bot.target ? null : front;
                return;
            }
        }
        if (target) {
            bot.target = landing ? target : null;
            bot.dest = null;
            if (weave && landing) return;
            if (ready('E') && (!second('E') ? distance < r.E.range - 18 : kit.eRecastTargets().includes(target) &&
                (distance > hitRange || r.slowScale(target.isPlayer ? Game.st : target) > .9))) {
                bot.mode = second('E') ? 'lee-cripple' : 'lee-tempest';
                return kit.cast('E', bot);
            }
            if (ready('Q') && !second('Q') && (distance >= hitRange || !bot.leeFlurry)) {
                const aim = qAim(bot, target, minions);
                if (aim) {
                    bot.mode = 'lee-q-aim';
                    return kit.cast('Q', aim);
                }
                if (willing && distance > 435 && bot.mp >= r.cost('Q', false) + r.cost('Q', true)) {
                    const step = minions.filter(m => dist(bot, m) > 220 && dist(m, target) < Math.min(340, distance - 160) &&
                        safeLanding(brain, bot, m, target, foes)).sort((a, b) => dist(a, target) - dist(b, target))
                        .map(m => qAim(bot, m, minions)).find(Boolean);
                    if (step) {
                        bot.mode = 'lee-q-bridge';
                        return kit.cast('Q', step);
                    }
                }
            }
            if (ready('W') && distance < hitRange + 95 && (bot.hp < bot.maxHp * .87 || pressure) &&
                (second('W') || !bot.leeFlurry)) {
                bot.mode = second('W') ? 'lee-sustain' : 'lee-shield';
                return kit.cast('W', bot);
            }
            if (landing && (willing || !bot.rival || distance <= hitRange + 50 || foes.length < 2)) {
                bot.mode = willing ? 'lee-press' : 'lee-trade';
                return;
            }
        }
        const structure = W.structures.find(s => s.team !== team && s.alive && Lane.targetable(s) &&
            dist(bot, s) < 1050 && (s.kind !== 'turret' || brain.towerCover(bot, s)));
        const farm = minions.filter(m => !W.underEnemyTurret(m, team)).sort((a, b) => dist(bot, a) - dist(bot, b))[0];
        if (bot.rival && !structure && farm && !foes.some(e => dist(e, bot) < 460)) {
            const wave = minions.filter(m => dist(m, bot) < r.E.range + m.r - 15);
            if (ready('E') && !second('E') && wave.length >= 2) {
                bot.mode = 'lee-clear';
                return kit.cast('E', bot);
            }
            if (ready('Q') && !second('Q') && dist(bot, farm) > hitRange &&
                (farm.type === 'siege' || farm.hp < qDamage(bot, farm, false))) {
                const aim = qAim(bot, farm, minions);
                if (aim) {
                    bot.mode = 'lee-clear';
                    return kit.cast('Q', aim);
                }
            }
        }
        bot.mode = structure ? 'lee-siege' : 'lee-lane';
        bot.target = structure || farm || null;
        bot.dest = bot.target ? null : brain.laneMarchSpot(bot, 210);
    },
};
