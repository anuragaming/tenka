import { Nav } from './Nav.js?v=20261202-rival';
import { Lane, MINION_CFG } from './Minions.js?v=20261203-bush-objectives6';
import { HideOnBush } from './HideOnBush.js?v=20261203-bush-objectives6';
import { YasuoRival } from './YasuoRival.js?v=20261203-bush-objectives6';
import { alliedCoverTime, attackTime, travelInRange, turretDamage, turretShots } from './SiegeForecast.js?v=20261203-bush-objectives6';

const PAD = 52;
const rangeOf = tower => tower.isFountain ? MINION_CFG.fountainRange : MINION_CFG.turretRange;
const inRange = (tower, point, radius) => (tower.x - point.x) ** 2 + (tower.y - point.y) ** 2 < (rangeOf(tower) + radius) ** 2;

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

function respawnAt(unit) {
    return unit.isPlayer ? Game.st.respawnAt : unit.respawnAt;
}

function defenderAt(brain, b, point, foes) {
    const now = Game.time;
    let arrival = Infinity;
    for (const foe of foes) {
        const reach = HideOnBush.pokeReach(b, foe);
        const speed = Math.max(305, foe.isPlayer ? Game.s.ms : foe.s?.ms || 350);
        const health = foe.hp / foe.maxHp;
        const stayBack = health < .28 && b.hp > b.maxHp * .48 ? .9 : 0;
        arrival = Math.min(arrival, Math.max(0, dist(foe, point) - reach) / speed + stayBack);
    }
    for (const [foe, down] of b.siegeTakedowns || []) {
        if (foes.includes(foe) || now - down.at > 38) continue;
        const home = foe.home || brain.fountain?.[foe.team];
        if (!home) continue;
        const length = dist(home, point);
        const travel = Math.max(0, length - 770) / 410;
        const possibleCannon = brain.W.bilgewater?.entries.length > 0 && length > 1700;
        const walk = possibleCannon ? travel * .67 : travel;
        arrival = Math.min(arrival, Math.max(0, down.respawn + walk - now));
    }
    return arrival;
}

function forecastCover(tower, friendly, b, projectiles) {
    if (tower.isFountain || tower.tgt === b || tower.tgt?.isChamp || tower.tgt === 'me') return 0;
    const interval = 1 / (tower.as || .83);
    const readyIn = Math.max(0, (tower.atkT ?? 0) + interval - Game.time);
    let tanking = 0;
    const arrivals = [];
    for (const minion of friendly) {
        const outside = Math.max(0, dist(tower, minion) - rangeOf(tower) - minion.r);
        if (outside > 420 || (outside > 0 && (minion.pending || minion.target?.isChamp))) continue;
        const pending = projectiles.get(minion) || 0;
        const damage = Lane.turretDamageToMinion(tower, minion);
        const shots = Math.max(0, Math.ceil(minion.hp / Math.max(1, damage)) - pending);
        if (outside <= 0) tanking += shots;
        else if (shots > 0) arrivals.push({ at: outside / Math.max(260, minion.ms || 0), shots });
    }
    arrivals.sort((a, c) => a.at - c.at);
    return Math.min(6.5, alliedCoverTime({ interval, readyIn, tanking, arrivals }));
}

function objectiveBudget(b, objective, point, towers, cover, defendIn, walk, incoming) {
    const now = Game.time, stats = b.s;
    const approach = dist(b, point) / stats.ms + (walk ? 0 : .9);
    const nextAttack = Math.max(0, b.lastAttack + 1 / stats.as - now);
    const windup = b.kit.id === 'Yasuo' ? YasuoRules.attackWindup : .28;
    const resist = objective.armor + (objective.bulwark || []).reduce((sum, plate) => sum + (plate.end > now ? plate.resists : 0), 0);
    const damage = stats.ad * 100 / (100 + Math.max(0, resist));
    const hits = Math.max(1, Math.ceil(objective.hp / Math.max(1, damage * .97)));
    const remaining = b.hp + Game.shieldTotal(b) - b.maxHp * .27;
    const firstHit = attackTime({ gap: approach * stats.ms, moveSpeed: stats.ms, attackReadyIn: nextAttack,
        attackSpeed: stats.as, windupRatio: windup, hits: 1 });
    const finishTime = firstHit + (hits - 1) / stats.as;
    const exposedNexus = objective.kind === 'nexus';
    const canDestroy = defendIn > finishTime + (exposedNexus ? -.10 : .40) && (exposedNexus || hits <= 5);
    if (!canDestroy && defendIn < firstHit + .55) return null;
    let exposure = 0;
    const approved = [];
    for (const [tower, shots] of incoming) {
        if (towers.includes(tower)) continue;
        exposure += tower.isFountain ? 1000 * shots : turretDamage({
            base: tower.ad || 185, heat: tower.tgt === b ? tower.heat || 0 : 0, armor: stats.armor, shots: 0, incoming: shots,
        });
    }
    for (const tower of towers) {
        const route = travelInRange(b, point, tower, rangeOf(tower) + b.r);
        const atStrike = inRange(tower, point, b.r);
        const pending = incoming.get(tower) || 0;
        if (!route && !atStrike) {
            if (pending) exposure += tower.isFountain ? 1000 * pending : turretDamage({
                base: tower.ad || 185, heat: tower.tgt === b ? tower.heat || 0 : 0, armor: stats.armor, shots: 0, incoming: pending,
            });
            continue;
        }
        if (tower.isFountain || !walk) return null;
        const begin = route ? approach * route.enter : approach;
        const leaveRadius = Math.max(0, rangeOf(tower) + b.r + 45 - dist(tower, point));
        const depart = canDestroy && tower === objective ? 0 : leaveRadius / stats.ms;
        const actionEnds = canDestroy ? finishTime : firstHit;
        const end = atStrike ? actionEnds + depart : route ? approach * route.leave : begin;
        const coveringUntil = cover.get(tower) || 0;
        const interval = 1 / (tower.as || .83);
        const nextShot = Math.max(0, (tower.atkT ?? 0) + interval - now);
        const shots = turretShots({ begin, end, coveringUntil, nextShot, interval });
        if (shots > 0 && !canDestroy && tower === objective && coveringUntil < firstHit + .50) return null;
        exposure += turretDamage({ base: tower.ad || 185, heat: tower.tgt === b ? tower.heat || 0 : 0, armor: stats.armor,
            shots, incoming: pending });
        approved.push(tower);
    }
    if (exposure > remaining) return null;
    return { finish: canDestroy, approved, score: (canDestroy ? 280 : 0) - approach * 125 - exposure };
}

function pushStrike(brain, b, targets, towers, cover, defenders, incoming) {
    let best = null, score = -Infinity;
    const leaveBy = defenderAt(brain, b, b, defenders) + 1.5;
    for (const objective of targets) {
        if (b.blockedTarget === objective && b.blockedUntil > Game.time) continue;
        const length = dist(b, objective);
        if (length > (objective.kind === 'nexus' ? 1950 : 1700)) continue;
        const reach = b.s.range + objective.r + 25;
        const radius = Math.max(reach - 20, Nav.structureClearance(objective, PAD) + 9);
        if (radius >= reach && length > reach) continue;
        const facing = Math.atan2(b.y - objective.y, b.x - objective.x);
        const positions = length <= reach ? [b.pos] : [];
        for (const offset of [0, .34, -.34, .72, -.72, 1.15, -1.15, Math.PI]) {
            positions.push({ x: objective.x + radius * Math.cos(facing + offset), y: objective.y + radius * Math.sin(facing + offset) });
        }
        for (const point of positions) {
            if (!Nav.clearStep(point, PAD, brain.W.structures) || dist(point, objective) > reach) continue;
            const walk = Nav.walkSegment(b.pos, point, PAD, brain.W.structures);
            const defendIn = Math.min(leaveBy, defenderAt(brain, b, point, defenders));
            const budget = objectiveBudget(b, objective, point, towers, cover, defendIn, walk, incoming);
            if (!budget) continue;
            const grade = budget.score + (objective.kind === 'nexus' ? 1800 : objective.kind === 'inhib' ? 110 : 0) +
                (b.target === objective ? 90 : 0) - objective.hp / Math.max(1, objective.maxHp) * 100;
            if (grade > score) {
                score = grade;
                best = { mode: 'siege-structure', target: objective, point, finish: budget.finish,
                    coverApproved: budget.approved.includes(objective), approved: budget.approved, until: Game.time + .24 };
            }
        }
    }
    return best;
}

function clearPath(brain, b, point, towers) {
    if (!Nav.clearStep(point, PAD, brain.W.structures)) return false;
    return towers.every(tower => !routeTouches(tower, b, point, b.r + 20) ||
        (inRange(tower, b, b.r) && !inRange(tower, point, b.r + 20) && dist(tower, point) > dist(tower, b)));
}

function shotsByTurret(towers, b) {
    const groups = new Map(towers.map(tower => [tower, new Map()])), incoming = new Map();
    for (const shot of Lane.projectiles) {
        const origin = shot.travelOrigin;
        if (shot.target === b && origin?.kind === 'turret') incoming.set(origin, (incoming.get(origin) || 0) + 1);
        const targets = groups.get(origin);
        if (targets) targets.set(shot.target, (targets.get(shot.target) || 0) + 1);
    }
    return { groups, incoming };
}

function pushWave(brain, b, blockers, front, target, towers, defenders, coming) {
    const kit = b.kit, Q = YasuoRules.Q, E = YasuoRules.E, sign = brain.sign(b);
    const progress = unit => brain.laneProj(unit) * sign;
    const casterWeight = unit => unit.type === 'caster' ? 1.5 : unit.type === 'siege' || unit.type === 'super' ? 1.8 : 1;
    const ahead = blockers.filter(unit => progress(unit) > progress(b) - 260 || front && dist(front, unit) < 480);
    const nearby = ahead.filter(unit => dist(unit, b) < 1050);
    const clear = point => clearPath(brain, b, point, towers);
    if (kit.id === 'LeeSin' && nearby.length) {
        const sweep = leeWave(brain, b, nearby, clear, progress);
        if (sweep) return sweep;
    }
    const canQ = b.ranks.Q && kit.a.cdLeft('Q') <= 0;
    if (kit.id === 'Yasuo' && nearby.length) {
        const tornado = kit.qStacks >= 2;
        const critical = defenders.filter(foe => dist(foe, b) < (tornado ? Q.q3Range : Q.range) + foe.r + 130 &&
            towers.some(tower => inRange(tower, foe, foe.r) && dist(tower, b) < rangeOf(tower) + b.r + 155));
        const line = canQ && HideOnBush.qLine(b, nearby, tornado, casterWeight,
            critical.length ? aim => !critical.some(foe => qCrosses(b, aim, foe, tornado)) : null);
        if ((!line || line.hits < 3) && b.ranks.E && b.ranks.Q && kit.a.cdLeft('E') <= 0 &&
            kit.a.cdLeft('Q') <= E.qRefund && !Mayhem.isRooted(b)) {
            let best = null, score = 0;
            for (const minion of nearby) {
                const length = dist(b, minion);
                if (length < 1 || length > E.range + minion.r || kit.eMarks.get(minion)?.until > Game.time) continue;
                const end = Nav.dashEnd(b.pos, { x: b.x + (minion.x - b.x) * E.dash / length,
                    y: b.y + (minion.y - b.y) * E.dash / length }, E.dash);
                if (progress(end) < progress(b) + 65 || dist(end, target) > dist(b, target) + 35 || !clear(end)) continue;
                if (critical.some(foe => dist(end, foe) < Q.eqRadius + foe.r + 65)) continue;
                const hits = nearby.filter(unit => dist(end, unit) < Q.eqRadius + unit.r - 25);
                const value = hits.reduce((sum, unit) => sum + casterWeight(unit), 0);
                if (hits.length >= 2 && value > (line?.score || 0) + .55 && value > score) {
                    score = value;
                    best = minion;
                }
            }
            if (best) return { mode: 'siege-clear', skill: 'E', aimUnit: best, queueQ: true };
        }
        if (line?.hits && (!tornado || line.hits >= 2 || coming < 4 || kit.qStackUntil - Game.time < .75)) {
            return { mode: 'siege-clear', aim: line.aim };
        }
    }
    const aim = nearby.filter(unit => !(b.blockedTarget === unit && b.blockedUntil > Game.time) &&
        (dist(b, unit) <= b.s.range + unit.r + 25 || clear(brain.approach(b, unit, b.s.range + unit.r + 25))));
    if (aim.length) {
        const score = unit => dist(b, unit) - casterWeight(unit) * 95 - (unit.hp <= b.s.ad ? 155 : 0) - (unit === b.target ? 80 : 0);
        aim.sort((a, c) => score(a) - score(c));
        return { mode: 'siege-clear', target: aim[0] };
    }
    return null;
}

function qCrosses(b, aim, foe, tornado) {
    const Q = YasuoRules.Q, length = dist(aim, b);
    if (!length) return false;
    const dx = (aim.x - b.x) / length, dy = (aim.y - b.y) / length;
    const time = YasuoRules.qCastTime(b.s, tornado) + (tornado ? dist(b, foe) / Q.q3Speed : 0);
    const point = HideOnBush.predict(b, foe, time);
    const x = point.x - b.x, y = point.y - b.y, depth = x * dx + y * dy;
    return depth >= 0 && depth <= (tornado ? Q.q3Range : Q.range) + foe.r &&
        Math.abs(x * dy - y * dx) <= (tornado ? Q.q3Width : Q.width) / 2 + foe.r + 25;
}

function escortPoint(brain, b, objective, front, towers, defenders) {
    const sign = brain.sign(b), progress = unit => brain.laneProj(unit) * sign;
    const guard = towers.filter(tower => progress(tower) > progress(b) - 200 && (tower === objective || dist(tower, objective) < 1300));
    const first = guard.reduce((a, c) => !a || progress(c) < progress(a) ? c : a, null);
    const reach = first ? rangeOf(first) + b.r + 70 : 315;
    const anchor = first || objective;
    // Walk to the next safe hit position while the allied wave closes the gap.
    const movement = Math.max(0, progress(anchor) - reach - progress(b));
    const waveAhead = front ? progress(front) - progress(b) : -70;
    const stride = Math.min(movement, Math.max(290, waveAhead + 560), defenderAt(brain, b, anchor, defenders) * b.s.ms);
    const straight = brain.along(b, stride, sign);
    const { x, y } = Lane.dir, side = b.avoidSide || Math.sign(b.wing) || 1;
    for (const offset of [0, 170 * side, -170 * side, 310 * side, -310 * side]) {
        const point = { x: straight.x - y * offset, y: straight.y + x * offset };
        if (dist(b, point) >= 42 && clearPath(brain, b, point, towers) && !defenders.some(foe => dist(foe, point) < 680)) return point;
    }
    return null;
}

function escortDash(brain, b, point, wave, foes, towers) {
    const kit = b.kit, E = YasuoRules.E;
    if (kit.id !== 'Yasuo' || !b.ranks.E || kit.a.cdLeft('E') > 0 || Mayhem.isRooted(b) || dist(b, point) < 345) return null;
    const blocked = foes.some(foe => dist(foe, b) < 765);
    if (blocked && kit.qStacks >= 2) return null;
    let anchor = null, best = 220;
    const sign = brain.sign(b);
    for (const unit of wave) {
        const length = dist(b, unit);
        if (length < 1 || length > E.range + unit.r || kit.eMarks.get(unit)?.until > Game.time) continue;
        const end = Nav.dashEnd(b.pos, { x: b.x + (unit.x - b.x) * E.dash / length,
            y: b.y + (unit.y - b.y) * E.dash / length }, E.dash);
        const gain = dist(b, point) - dist(end, point);
        if (gain <= best || (brain.laneProj(end) - brain.laneProj(b)) * sign < 245 ||
            foes.some(foe => dist(foe, end) < HideOnBush.pokeReach(b, foe) + 385) || !clearPath(brain, b, end, towers)) continue;
        best = gain;
        anchor = unit;
    }
    return anchor && { mode: 'siege-escort', skill: 'E', aimUnit: anchor, point };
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
        if (!victim) return;
        const now = Game.time;
        const respawn = respawnAt(victim) ?? now;
        b.pressUntil = Math.max(b.pressUntil || 0, now + clamp(respawn - now, 8, 24));
        const takedowns = b.siegeTakedowns ||= new Map();
        for (const [unit, down] of takedowns) if (down.respawn <= now) takedowns.delete(unit);
        takedowns.set(victim, { at: now, respawn });
        if (takedowns.size >= 2) {
            const returnAt = Math.min(...Array.from(takedowns.values(), down => down.respawn));
            b.siegePush = { at: now, until: Math.max(b.siegePush?.until || 0, Math.min(now + 36, returnAt + 11)) };
            b.nextThink = now;
        }
    },

    afterStructure(b) {
        if (!b.siegePush || b.siegePush.until <= Game.time) return;
        b.siegePlan = null;
        b.nextThink = Game.time;
    },

    canFinish(b, tower) {
        return b.siegePlan?.target === tower && b.siegePlan?.finish && b.siegePlan.until >= Game.time;
    },

    allowStep(brain, b, from, to, plan) {
        const approved = plan.until >= Game.time ? plan.approved : [];
        return brain.W.structures.every(tower => tower.team === b.team || tower.kind !== 'turret' || !tower.alive ||
            approved?.includes(tower) || !routeTouches(tower, from, to, b.r) ||
            (inRange(tower, from, b.r) && dist(tower, to) > dist(tower, from)));
    },

    clear(b) {
        b.pressUntil = 0;
        b.siegePlan = null;
        b.siegePush = null;
        b.siegeTakedowns?.clear();
    },

    defendBase(brain, b, foes) {
        const now = Game.time;
        const endangered = brain.W.structures.filter(structure => structure.alive && structure.team === b.team &&
            (structure.kind === 'nexus' || structure.kind === 'turret' && /_turret_nexus_[12]$/.test(structure.id)) &&
            now - (structure.hitAt ?? -Infinity) < 2.6);
        const nexus = endangered.find(structure => structure.kind === 'nexus');
        const threat = nexus || endangered.find(structure => structure.hp < structure.maxHp * .67);
        if (!threat || dist(b, threat) <= 940 || foes.some(foe => dist(b, foe) < 370) || Mayhem.realmOf(b)) return null;
        const reach = Nav.structureClearance(threat, PAD);
        const sign = brain.sign(b);
        const away = brain.along(threat, -Math.max(245, reach + 50), sign);
        const near = brain.along(threat, Math.max(315, reach + 45), sign);
        const points = b.hp < b.maxHp * .42 ? [away, near] : [near, away];
        for (const anchor of points) {
            const point = brain.formationPoint(b, anchor);
            if (Nav.clearStep(point, PAD, brain.W.structures) &&
                !foes.some(foe => dist(foe, point) < 445 && foe.hp > b.hp * 1.35)) return point;
        }
        return null;
    },

    press(brain, b, foes, wave) {
        const now = Game.time, push = b.siegePush;
        const solo = (!push || push.until <= now) && b.pressUntil > now && b.hp > b.maxHp * .54 &&
            !foes.some(foe => dist(foe, b) < Math.max(1100, HideOnBush.pokeReach(b, foe) + 525));
        if ((!push || push.until <= now) && !solo || b.hp < b.maxHp * .25 || Mayhem.realmOf(b) || b.kit.locked()) return null;
        const W = brain.W;
        if (W.structures.some(structure => structure.team === b.team && structure.kind === 'nexus' &&
            structure.alive && now - (structure.hitAt ?? -Infinity) < 2.1)) return null;
        if (foes.some(foe => dist(foe, b) < 565 && foe.hp > foe.maxHp * .30)) return null;
        const enemy = W.structures.filter(structure => structure.team !== b.team && structure.alive);
        const targets = enemy.filter(structure => Lane.targetable(structure));
        if (!targets.length) return null;
        targets.sort((a, c) => (c.kind === 'nexus') - (a.kind === 'nexus') || dist(a, b) - dist(c, b));
        const objective = targets[0];
        const towers = enemy.filter(structure => structure.kind === 'turret' &&
            (dist(b, structure) < 2550 || dist(objective, structure) < 1800));
        const friendly = brain.laneView(b).friendly;
        const { groups, incoming } = shotsByTurret(towers, b);
        const cover = new Map(towers.map(tower => [tower, forecastCover(tower, friendly, b, groups.get(tower))]));
        const strike = pushStrike(brain, b, targets, towers, cover, foes, incoming);
        if (strike) return strike;
        const exposed = towers.find(tower => {
            if (!inRange(tower, b, b.r)) return false;
            const exitTime = (rangeOf(tower) + b.r + 75 - dist(tower, b)) / b.s.ms;
            return tower.isFountain || tower.tgt === b || (cover.get(tower) || 0) <= exitTime;
        });
        if (exposed) {
            const point = brain.retreatFromTower(b, exposed);
            return point ? { mode: 'siege-retreat', point } : null;
        }
        const before = (a, c) => (brain.laneProj(a) - brain.laneProj(c)) * brain.sign(b);
        const hasSuperCover = minion => minion.type === 'super' && dist(minion, objective) < 1250 ? 220 : 0;
        const front = friendly.reduce((best, unit) => {
            if (!best) return unit;
            return before(unit, best) + hasSuperCover(unit) - hasSuperCover(best) > 0 ? unit : best;
        }, null);
        const coming = defenderAt(brain, b, objective, foes);
        const point = escortPoint(brain, b, objective, front, towers, foes);
        const dash = point && escortDash(brain, b, point, wave, foes, towers);
        const clearing = pushWave(brain, b, wave, front, objective, towers, foes, coming);
        if (dash && (!clearing?.aim && !clearing?.queueQ || !front || before(front, b) > 600)) return dash;
        if (clearing) return clearing;
        if (point) return { mode: 'siege-escort', point };
        const nextWaveAt = Lane.enabled ? Math.max(0, Lane.nextWaveAt - now) : Infinity;
        const startsAt = Lane.paths[b.team]?.[0] || b.home;
        const waveEta = front && before(front, objective) < 0 ? dist(front, objective) / Math.max(260, front.ms || 325)
            : startsAt ? nextWaveAt + dist(startsAt, objective) / Math.max(260, Lane.moveSpeed(now)) : Infinity;
        if (waveEta <= Math.min(5, coming - 1.5) &&
            !foes.some(foe => dist(foe, b) < 860)) return { mode: 'siege-stage', point: b.pos };
        return null;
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
        const friendly = brain.laneView(b).friendly;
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

    apply(b, plan, postFight = false) {
        b.recovery = b.relic = b.recall = b.shopReset = null;
        if (b.emoteUntil > Game.time) {
            b.kit.stopEmote();
            b.emoteUntil = 0;
        }
        b.mode = plan.mode;
        b.target = plan.target || null;
        b.dest = plan.target ? null : plan.point || null;
        b.siegePlan = plan.target?.kind || postFight ? { ...plan, postFight } : null;
        if (plan.aim) {
            b.aimPt = plan.aim;
            b.kit.cast('Q');
        } else if (plan.skill) {
            b.aimPt = plan.aimUnit || b;
            b.kit.cast(plan.skill, b.aimPt);
            if (plan.queueQ && b.kit.dash) b.queueQ = true;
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
