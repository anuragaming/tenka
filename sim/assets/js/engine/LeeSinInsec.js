import { Nav } from './Nav.js?v=20261202-rival';
import { Lane, MINION_CFG } from './Minions.js?v=20261203-bush-roadmap-wave7';
import { SUMMONER_RANGE } from './AbilityRange.js?v=20261203-bush-mastery';
import { HideOnBush } from './HideOnBush.js?v=20261203-bush-roadmap-wave7';

const PAD = 52;
const R = LeeSinRules.R;
const FLASH_RANGE = SUMMONER_RANGE.SummonerFlash;

function targets(brain, bot, target, foes) {
    const structures = brain.W.structures.filter(s => s.team === bot.team && s.alive && s.kind === 'turret' &&
        !s.isFountain && dist(s, target) < 1640);
    const allies = brain.champsOf(bot.team).filter(u => u !== bot && u.hp > u.maxHp * .32 && dist(u, target) < 1150);
    const minions = Lane.list.filter(m => m.team === bot.team && m.alive && dist(m, target) < 1140);
    return { structures, allies, minions, others: foes.filter(u => u !== target && dist(u, target) < R.kick + 255) };
}

function kickValue(brain, bot, from, target, point, field) {
    const dx = point.x - from.x, dy = point.y - from.y;
    const length = Math.hypot(dx, dy);
    if (length < 42) return { value: -Infinity, hits: 0 };
    const ux = dx / length, uy = dy / length;
    const aim = { x: point.x + ux * R.kick, y: point.y + uy * R.kick };
    const landing = Nav.dashEnd(point, aim, 25);
    const travel = dist(point, landing);
    const hits = field.others.filter(enemy => {
        const p = HideOnBush.predict(bot, enemy, .34 + dist(point, enemy) / R.speed);
        const x = p.x - point.x, y = p.y - point.y;
        const along = x * ux + y * uy;
        return along > 55 && along < travel + enemy.r && Math.abs(x * uy - y * ux) < R.width + enemy.r - 14;
    }).length;
    let tower = 0;
    for (const structure of field.structures) {
        const before = dist(structure, point), after = dist(structure, landing);
        const range = MINION_CFG.turretRange + target.r;
        if (after < range - 35 && before > after + 220) tower = Math.max(tower, before > range ? 3.5 : 2.0);
    }
    const allies = field.allies.filter(u => dist(u, landing) + 180 < dist(u, point) && dist(u, landing) < 625).length;
    const wave = field.minions.filter(m => dist(m, landing) < Math.max(265, m.range) && dist(m, landing) + 160 < dist(m, point)).length;
    const toFriendly = (brain.laneProj(point) - brain.laneProj(landing)) * brain.sign(bot);
    const separation = field.others.some(u => dist(u, point) < 465 && dist(u, landing) > 630) ? .9 : 0;
    const enemyTower = brain.W.underEnemyTurret(landing, bot.team);
    const value = hits * 3.15 + tower + allies * 1.6 + Math.min(wave, 5) * .28 + separation +
        clamp(toFriendly / 760, -1, 1) * .68 - (enemyTower ? 1.8 : 0);
    return { value, hits };
}

function safePosition(brain, bot, point) {
    return !brain.W.underEnemyTurret(point, bot.team) && Nav.clearStep(point, PAD, brain.W.structures);
}

function flashSpot(brain, bot, start, target, field, horizon = .20) {
    const point = HideOnBush.predict(bot, target, horizon);
    const goals = [...field.structures, ...field.others.map(e => HideOnBush.predict(bot, e, .52)), ...field.allies,
        brain.along(point, -700, brain.sign(bot))];
    let best = null;
    for (const goal of goals) {
        const angle = Math.atan2(point.y - goal.y, point.x - goal.x);
        for (const turn of [0, -.25, .25]) {
            const radius = 138;
            const from = { x: point.x + Math.cos(angle + turn) * radius, y: point.y + Math.sin(angle + turn) * radius };
            const distance = dist(start, from);
            if (distance > FLASH_RANGE - 12 || distance < 50 || !safePosition(brain, bot, from)) continue;
            const score = kickValue(brain, bot, from, target, point, field);
            if (!best || score.value > best.value) best = { ...score, point: from, offset: { x: from.x - point.x, y: from.y - point.y } };
        }
    }
    return best;
}

function hopSpot(brain, bot, start, target, field) {
    const { kit } = bot;
    let best = null;
    const anchors = [...field.allies, ...field.minions, ...brain.W.wards.filter(w => w.team === bot.team && w.end > Game.time + .45)];
    for (const anchor of anchors) {
        const distance = dist(start, anchor);
        if (distance > LeeSinRules.W.range - 18 || distance < 100) continue;
        const point = HideOnBush.predict(bot, target, distance / LeeSinRules.W.dashSpeed + .23);
        const land = kit.dashLanding(start, anchor, 'w');
        if (dist(land, point) > R.range - 14 || !safePosition(brain, bot, land)) continue;
        const score = kickValue(brain, bot, land, target, point, field);
        if (!best || score.value > best.value) best = { ...score, anchor };
    }
    return best;
}

export const LeeSinInsec = {
    think(brain, bot, foes, ready) {
        if (!bot.rival) return false;
        const { kit } = bot, now = Game.time;
        let plan = bot.leeInsec;
        if (plan && (plan.until <= now || !foes.includes(plan.target) || !this.canKick(bot, plan.target))) {
            bot.leeInsec = plan = null;
        }
        if (!ready('R') || Mayhem.isRooted(bot) || bot.hp < bot.maxHp * .43) {
            bot.leeInsec = null;
            return false;
        }
        if (plan?.phase === 'hop' && kit.rTarget(plan.target) === plan.target) {
            const field = targets(brain, bot, plan.target, foes);
            const point = HideOnBush.predict(bot, plan.target, LeeSinRules.castTime);
            const score = kickValue(brain, bot, bot, plan.target, point, field);
            bot.leeInsec = null;
            if (score.value >= 1.25) {
                bot.mode = 'lee-insec-hop-r';
                return kit.cast('R', plan.target);
            }
        }

        let best = null;
        const canFlash = HideOnBush.flashReady(bot);
        const canHop = ready('W') && !LeeSinRules.recast(bot, 'W');
        for (const target of foes) {
            if (!this.canKick(bot, target) || !HideOnBush.observed(bot, target) ||
                brain.W.underEnemyTurret(target, bot.team)) continue;
            const distance = dist(bot, target);
            if (distance > LeeSinRules.W.range + R.range - 50) continue;
            const inRange = kit.rTarget(target) === target;
            const field = targets(brain, bot, target, foes);
            const point = HideOnBush.predict(bot, target, LeeSinRules.castTime);
            const direct = kickValue(brain, bot, bot, target, point, field);
            const armor = Stats.armorAfterPen(target.armor || 0, target.bonusArmor || 0, bot.s);
            const lethality = LeeSinRules.rDamage(bot.ranks.R, bot.s) * 100 / (100 + Math.max(0, armor));
            const execute = target.hp + Game.shieldTotal(target.isPlayer ? Game.st : target) <= lethality;
            const flash = canFlash && inRange && flashSpot(brain, bot, bot, target, field);
            const hop = canHop && (!execute || !inRange) && hopSpot(brain, bot, bot, target, field);
            if (flash && flash.value >= 1.75 && flash.value > direct.value + .80 && (!execute || flash.hits > direct.hits)) {
                if (!best || flash.value > best.value) best = { ...flash, phase: 'flash', target };
            }
            if (hop && hop.value >= 1.50 && (!inRange || hop.value > direct.value + .55) &&
                (!best || hop.value + .3 > best.value) && kit.wTarget(hop.anchor) === hop.anchor) {
                best = { ...hop, phase: 'hop', target };
            }
        }
        if (best?.phase === 'hop') {
            bot.mode = 'lee-insec-hop';
            kit.cast('W', best.anchor);
            if (kit.dash?.type !== 'w') return false;
            bot.leeInsec = { target: best.target, phase: 'hop', until: now + 1.3 };
            bot.target = best.target;
            bot.dest = null;
            return true;
        }
        if (best?.phase === 'flash') {
            bot.mode = 'lee-insec-r';
            kit.cast('R', best.target);
            if (kit.pending?.target !== best.target) return false;
            bot.leeInsec = { target: best.target, phase: 'flash', offset: best.offset, until: kit.pending.at + .05 };
            return true;
        }
        const marked = kit.qMark?.target;
        if (marked && foes.includes(marked) && ready('Q') && LeeSinRules.recast(bot, 'Q') &&
            HideOnBush.observed(bot, marked) && this.canKick(bot, marked) && dist(bot, marked) > R.range + 65 &&
            dist(bot, marked) < 970 && bot.hp > bot.maxHp * .55 && !brain.W.underEnemyTurret(marked, bot.team)) {
            const land = kit.dashLanding(bot, marked, 'q');
            const field = targets(brain, bot, marked, foes);
            const flash = canFlash && flashSpot(brain, bot, land, marked, field);
            const hop = canHop && bot.mp >= LeeSinRules.cost('Q', true) + LeeSinRules.cost('W', false) && hopSpot(brain, bot, land, marked, field);
            if (safePosition(brain, bot, land) && (flash?.value >= 2.65 || hop?.value >= 2.45)) {
                bot.mode = 'lee-insec-q2';
                return kit.cast('Q', marked);
            }
        }
        return false;
    },

    canKick(bot, target) {
        return bot.kit.validEnemy(target) && !Mayhem.isImmuneCC(target);
    },

    advance(brain, bot) {
        const plan = bot.leeInsec;
        if (plan?.phase !== 'flash') return;
        const pending = bot.kit.pending;
        const now = Game.time;
        if (pending?.target !== plan.target || now > plan.until || Mayhem.isHardCC(bot) || Mayhem.isRooted(bot)) {
            bot.leeInsec = null;
            return;
        }
        if (now < pending.at - .135) return;
        bot.leeInsec = null;
        const target = plan.target;
        if (!this.canKick(bot, target) || !brain.W.visibleTo(target, bot.team)) return;
        const foes = brain.champsOf(target.team).filter(u => brain.W.visibleTo(u, bot.team));
        const field = targets(brain, bot, target, foes);
        const horizon = Math.max(0, pending.at - now);
        const projected = HideOnBush.predict(bot, target, horizon);
        const settled = { x: projected.x + plan.offset.x, y: projected.y + plan.offset.y };
        let spot = flashSpot(brain, bot, bot, target, field, horizon);
        if (dist(bot, settled) <= FLASH_RANGE - 9 && safePosition(brain, bot, settled)) {
            const score = kickValue(brain, bot, settled, target, projected, field);
            if (!spot || score.value >= spot.value - .15) spot = { ...score, point: settled };
        }
        const current = kickValue(brain, bot, bot, target, projected, field);
        if (spot && spot.value > Math.max(1.35, current.value + .34) && HideOnBush.flash(brain, bot, spot.point)) {
            bot.mode = 'lee-insec-flash';
        }
    },
};
