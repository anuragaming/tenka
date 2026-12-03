import { Nav } from './Nav.js?v=20261202-rival';
import { Lane, MINION_CFG } from './Minions.js?v=20261203-bush-roadmap-wave7';
import { HideOnBush } from './HideOnBush.js?v=20261203-bush-roadmap-wave7';
import { YasuoRival } from './YasuoRival.js?v=20261203-bush-roadmap-wave7';

const PAD = 52;
const rangeOf = tower => tower.isFountain ? MINION_CFG.fountainRange : MINION_CFG.turretRange;
const inRange = (tower, point, radius) => dist(tower, point) < rangeOf(tower) + radius;

// Use the remaining minions, the current turret rhythm and shots already in flight.
function coverTime(tower, team) {
    if (!tower.alive || tower.isFountain) return 0;
    const focus = tower.tgt;
    if (focus === 'me' || (focus?.isChamp && focus.alive && inRange(tower, focus, focus.r))) return 0;
    const wave = Lane.list.filter(m => m.alive && m.team === team && inRange(tower, m, m.r));
    const interval = 1 / (tower.as || .83);
    let shots = 0;
    for (const m of wave) {
        const hit = Lane.turretDamageToMinion(tower, m);
        const pending = Lane.projectiles.filter(p => p.travelOrigin === tower && p.target === m).length;
        shots += Math.max(0, Math.ceil(m.hp / hit) - pending);
    }
    return shots > 0 ? Math.max(0, tower.atkT + interval - Game.time) + shots * interval - .45 : 0;
}

function routeTouches(tower, from, to, radius) {
    const dx = to.x - from.x, dy = to.y - from.y, length = dx * dx + dy * dy;
    const k = length ? clamp(((tower.x - from.x) * dx + (tower.y - from.y) * dy) / length, 0, 1) : 0;
    return inRange(tower, { x: from.x + dx * k, y: from.y + dy * k }, radius);
}

function yasuoWave(brain, b, blockers, safe, pushing) {
    const kit = b.kit, E = YasuoRules.E;
    const aim = b.ranks.Q && kit.a.cdLeft('Q') <= 0 && HideOnBush.qLine(b, blockers, kit.qStacks >= 2,
        minion => minion.type === 'caster' ? 1.65 : minion.type === 'siege' || minion.type === 'super' ? 1.4 : 1);
    if (aim?.hits >= (pushing ? 1 : 2)) return { mode: 'siege-clear', aim: aim.aim };
    if (!pushing || !b.ranks.E || kit.a.cdLeft('E') > 0 || Mayhem.isRooted(b)) return null;
    let pick = null, best = 45;
    for (const minion of blockers) {
        const length = dist(minion, b);
        if (length < 1 || length > E.range + minion.r || kit.eMarks.get(minion)?.until > Game.time) continue;
        const unscaled = YasuoRules.eDamage(b.ranks.E, b.s, kit.activeEStacks());
        const damage = unscaled * 100 / (100 + Math.max(0, Stats.mrAfterPen(minion.mr || 0, b.s, minion)));
        if (minion.hp > damage) continue;
        const landing = Nav.dashEnd(b.pos, { x: b.x + (minion.x - b.x) * E.dash / length,
            y: b.y + (minion.y - b.y) * E.dash / length }, E.dash);
        if (!safe(landing) || !brain.safeHealStep(b, b.pos, landing)) continue;
        const progress = (brain.laneProj(landing) - brain.laneProj(b)) * brain.sign(b);
        const score = progress + ((minion.type === 'siege' || minion.type === 'super') ? 85 : 0);
        if (score > best) { best = score; pick = minion; }
    }
    return pick ? { mode: 'siege-clear', skill: 'E', aimUnit: pick } : null;
}

function strikePoint(brain, b, objective, towers, cover, finish) {
    const reach = b.s.range + objective.r + 25;
    if (dist(b, objective) <= reach &&
        towers.every(t => !inRange(t, b, b.r) || (t === objective && finish) || cover.get(t) >= .35)) return b.pos;
    const radius = Math.max(reach - 32, Nav.structureClearance(objective, PAD) + 8);
    if (radius > reach) return null;
    const direct = Math.atan2(b.y - objective.y, b.x - objective.x);
    const { x, y } = Lane.dir;
    const back = Math.atan2(-y * brain.sign(b), -x * brain.sign(b));
    const side = b.avoidSide || Math.sign(b.wing) || 1;
    let best = null, score = Infinity;
    for (const angle of [direct, direct + side * .42, direct - side * .42, back, back + .72, back - .72]) {
        const point = { x: objective.x + Math.cos(angle) * radius, y: objective.y + Math.sin(angle) * radius };
        if (!Nav.clearStep(point, PAD, brain.W.structures)) continue;
        const length = dist(point, b);
        const routed = !Nav.walkSegment(b.pos, point, PAD, brain.W.structures);
        const time = length / b.s.ms + (routed ? .8 : 0) + .3;
        if (towers.some(t => routeTouches(t, b, point, b.r) && !(t === objective && finish) && cover.get(t) < time)) continue;
        const cost = length + (routed ? 320 : 0);
        if (cost < score) { best = point; score = cost; }
    }
    return best;
}

function finishable(b, turret, foes) {
    if (turret.kind !== 'turret' || turret.isFountain || b.hp < b.maxHp * .45 ||
        foes.some(e => dist(e, b) < 1050 || dist(e, turret) < 850)) return false;
    const resists = turret.armor + (turret.bulwark || []).reduce((sum, plate) => sum + (plate.end > Game.time ? plate.resists : 0), 0);
    const hit = b.s.ad * 100 / (100 + resists);
    const reach = b.s.range + turret.r + 25;
    const gap = Math.max(0, dist(b, turret) - reach);
    const attacks = Math.ceil(turret.hp / Math.max(1, hit * .95));
    if (gap > (attacks === 1 ? 160 : 105) || attacks > (b.pressUntil > Game.time ? 3 : 1)) return false;
    const nextAttack = Math.max(0, b.lastAttack + 1 / b.s.as - Game.time);
    const time = Math.max(nextAttack, gap / b.s.ms) + (attacks - 1 + .28) / b.s.as;
    const interval = 1 / (turret.as || .83);
    const pending = Lane.projectiles.filter(shot => shot.travelOrigin === turret && shot.target === b).length;
    const shots = Math.max(1, Math.ceil(Math.max(0, time - coverTime(turret, b.team)) / interval)) + pending;
    const startHeat = turret.tgt === b ? turret.heat || 0 : 0;
    let danger = 0;
    for (let i = 0; i < shots; i++) danger += (turret.ad || 185) * (1 + Math.min(1.2, (startHeat + i) * .4));
    const reduced = danger * 100 / (100 + Math.max(0, b.s.armor || 0));
    return b.hp + Game.shieldTotal(b) - reduced > b.maxHp * .27;
}

export const RivalSiege = {
    coverTime,

    afterKill(b, victim) {
        const time = (victim?.respawnAt ?? Game.st.respawnAt ?? Game.time) - Game.time;
        b.pressUntil = Math.max(b.pressUntil || 0, Game.time + clamp(time, 8, 24));
    },

    canFinish(b, tower) {
        return b.siegePlan?.target === tower && b.siegePlan?.finish && b.siegePlan.until >= Game.time;
    },

    clear(b) {
        b.pressUntil = 0;
        b.siegePlan = null;
    },

    plan(brain, b, foes, enemyWave) {
        const W = brain.W, K = b.kit, now = Game.time, sign = brain.sign(b);
        const pushing = b.pressUntil > now;
        const hp = b.hp / b.maxHp;
        const minimumHealth = pushing && botCanSustain(b) ? .25 : pushing ? .32 : .43;
        const canContest = foe => !pushing || hp < .62 || foe.hp >= foe.maxHp * .25 || dist(foe, b) < 390;
        const guards = foes.filter(canContest);
        if (hp < minimumHealth || Mayhem.realmOf(b) ||
            guards.some(e => dist(e, b) < (pushing ? 720 : 950))) return null;

        const enemy = W.structures.filter(s => s.team !== b.team && s.alive);
        const towers = enemy.filter(s => s.kind === 'turret');
        const available = enemy.filter(s => Lane.targetable(s));
        if (!available.length) return null;
        const old = b.siegePlan?.target;
        const objective = available.sort((a, c) => {
            const priority = s => s.kind === 'nexus' ? -2800 : s.kind === 'inhib' ? -420 : 0;
            const score = s => dist(s, b) + s.hp / s.maxHp * 370 + priority(s) - (s === old ? 140 : 0);
            return score(a) - score(c);
        })[0];
        if (guards.some(e => dist(e, objective) < 685 && brain.laneProj(e) * sign < brain.laneProj(objective) * sign + 180)) return null;

        const localTower = towers.filter(t => dist(t, b) < 2550 || dist(t, objective) < 1150);
        const cover = new Map(localTower.map(t => [t, coverTime(t, b.team)]));
        const friendly = Lane.list.filter(m => m.alive && m.team === b.team);
        const front = friendly.reduce((best, m) => !best || brain.laneProj(m) * sign > brain.laneProj(best) * sign ? m : best, null);
        const finish = finishable(b, objective, foes);
        const hasCover = b.rival && K.id === 'Yasuo'
            ? YasuoRival.siegeRisk(brain, b, objective, cover.get(objective) || 0) : cover.get(objective) >= .35;
        const mayStrike = dist(b, objective) < (pushing ? 2150 : 1580) &&
            (objective.kind !== 'turret' || finish || hasCover);
        const point = mayStrike && strikePoint(brain, b, objective, localTower, cover, finish);
        if (point) return { mode: 'siege-structure', target: objective, point, finish, until: now + .20 };

        const frontClose = front && dist(front, b) < (pushing ? 1450 : 800);
        if (!frontClose && !pushing) return null;
        const safe = p => !localTower.some(t => inRange(t, p, b.r + 25) && cover.get(t) < 1.25);
        const laneProgress = p => brain.laneProj(p) * sign;
        const blockers = enemyWave.filter(m => dist(b, m) < 1175 && (safe(m) || dist(b, m) <= 490) &&
            (laneProgress(m) > laneProgress(b) - (pushing ? 205 : 410) || front && dist(front, m) < 380));
        if (blockers.length && hp >= minimumHealth) {
            if (K.id === 'Yasuo') {
                const clear = yasuoWave(brain, b, blockers, safe, pushing);
                if (clear) return clear;
            }
            if (K.id === 'LeeSin') {
                const clear = leeWave(brain, b, blockers, safe, laneProgress);
                if (clear) return clear;
            }
            const walk = blockers.filter(m => safe(brain.approach(b, m, b.s.range + m.r + 25)) &&
                !(b.blockedTarget === m && b.blockedUntil > now));
            if (walk.length) {
                const priority = m => dist(b, m) + (m.type === 'super' || m.type === 'siege' ? -75 : 0) -
                    (m.hp < b.ad ? 85 : 0) - (m === b.target ? 90 : 0);
                walk.sort((a, c) => priority(a) - priority(c));
                return { mode: 'siege-clear', target: walk[0] };
            }
        }

        const frontProgress = front ? laneProgress(front) : -Infinity;
        const progress = laneProgress(b);
        const nextFront = front ? Math.max(progress, frontProgress + (pushing ? 520 : -60)) : progress + 420;
        const advance = Math.min(laneProgress(objective) - (objective.kind === 'turret' ? rangeOf(objective) + b.r + 90 : 510), nextFront);
        if (!front && advance <= progress + 15) return null;
        if (pushing && K.id === 'LeeSin' && b.ranks.W && K.a.cdLeft('W') <= 0 && !LeeSinRules.recast(b, 'W') &&
            !Mayhem.isRooted(b) && b.mp >= LeeSinRules.cost('W', false) + LeeSinRules.cost('Q', false)) {
            const anchor = friendly.filter(m => dist(m, b) < LeeSinRules.W.range - 20 && m.hp > m.maxHp * .24 &&
                laneProgress(m) > progress + 245 && laneProgress(m) <= advance + 20 &&
                safe(K.dashLanding(b, m, 'w')) && K.wTarget(m) === m)
                .sort((a, c) => laneProgress(c) - laneProgress(a))[0];
            if (anchor) return { mode: 'siege-escort', skill: 'W', aimUnit: anchor };
        }
        const anchor = brain.along(front || b, advance - (front ? frontProgress : laneProgress(b)), sign);
        const side = b.avoidSide || Math.sign(b.wing) || 1;
        const { x, y } = Lane.dir;
        for (const shift of [110 * side, 0, -110 * side, 235 * side, -235 * side]) {
            const stop = { x: anchor.x - y * shift, y: anchor.y + x * shift };
            if (safe(stop) && Nav.clearStep(stop, PAD, W.structures))
                return { mode: 'siege-escort', point: stop };
        }
        return null;
    },

    apply(b, plan) {
        b.recovery = b.relic = b.recall = b.shopReset = null;
        if (b.emoteUntil > Game.time) {
            b.kit.stopEmote();
            b.emoteUntil = 0;
        }
        b.mode = plan.mode;
        b.target = plan.target || null;
        b.dest = plan.target ? null : plan.point || null;
        b.siegePlan = plan.target?.kind ? plan : null;
        if (plan.aim) {
            b.aimPt = plan.aim;
            b.kit.cast('Q');
        } else if (plan.skill) {
            b.aimPt = plan.aimUnit || b;
            b.kit.cast(plan.skill, b.aimPt);
        }
        return true;
    },
};

function botCanSustain(b) {
    return b.s.lifesteal >= .05 || b.s.omni >= .05;
}

function leeWave(brain, b, blockers, safe, laneProgress) {
    const R = LeeSinRules, K = b.kit;
    const second = key => R.recast(b, key);
    const ready = key => b.ranks[key] && (second(key) || K.a.cdLeft(key) <= 0) && b.mp >= R.cost(key, second(key));
    const inRange = blockers.filter(m => dist(m, b) < R.E.range + m.r - 10);
    const marked = K.qMark?.target;
    if (ready('E') && !second('E') && inRange.length < 4 && blockers.length >= 4) {
        let center = null, hits = inRange.length + 1;
        for (const m of blockers) {
            const point = brain.approach(b, m, b.s.range + m.r + 25);
            if (dist(point, b) < 75 || dist(point, b) > 400 || !safe(point) ||
                !Nav.walkSegment(b.pos, point, PAD, brain.W.structures)) continue;
            const count = blockers.filter(o => dist(o, point) < R.E.range + o.r - 25).length;
            if (count > hits) { hits = count; center = point; }
        }
        if (center) return { mode: 'siege-clear', point: center };
    }
    if (ready('E') && !second('E') && inRange.length >= 2) return { mode: 'siege-clear', skill: 'E' };
    if (marked && blockers.includes(marked) && ready('Q') && second('Q') && !Mayhem.isRooted(b) && dist(b, marked) <= R.Q.recastRange) {
        const point = K.dashLanding(b, marked, 'q');
        const advance = laneProgress(point) - laneProgress(b);
        if (safe(point) && (advance > 100 || (advance > -75 && marked.hp < R.qDamage(b.ranks.Q, b.s, true) * 1.55))) {
            return { mode: 'siege-clear', skill: 'Q', aimUnit: marked };
        }
    }
    if (ready('W') && b.hp < b.maxHp * .72 && inRange.length && !b.leeFlurry) return { mode: 'siege-clear', skill: 'W' };
    if (ready('Q') && !second('Q') && b.mp >= R.cost('Q', false) + R.cost('Q', true) + 15) {
        const wave = blockers.filter(m => safe(m) && laneProgress(m) > laneProgress(b) + 80 && dist(b, m) < R.Q.aimRange);
        const farm = wave.find(m => m.type === 'super' || m.type === 'siege') || wave.find(m => dist(b, m) > b.s.range + m.r + 70);
        if (farm) return { mode: 'siege-clear', skill: 'Q', aimUnit: farm };
    }
    return null;
}
