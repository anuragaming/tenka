import { Nav } from './Nav.js?v=20261202-rival';
import { Lane, MINION_CFG } from './Minions.js?v=20261203-bush-objectives6';
import { RivalDefense } from './RivalDefense.js?v=20261203-bush-objectives6';
import { RivalCombat } from './RivalCombat.js?v=20261203-bush-objectives6';

const PAD = 52;
const physical = (b, target, raw, bonusPen = 0) =>
    raw * 100 / (100 + Math.max(0, Stats.armorAfterPen(target.armor || 0, target.bonusArmor || 0, b.s, bonusPen)));
const isReady = (b, key) => b.ranks[key] > 0 && b.kit.a.cdLeft(key) <= 0;
const shieldedHealth = unit => unit.hp + Game.shieldTotal(unit.isPlayer ? Game.st : unit);

function predictFarmDamage(targets) {
    const hits = new Map(targets.map(minion => [minion, []]));
    const add = (target, at, damage) => hits.get(target)?.push({ at, damage });
    for (const minion of Lane.list) {
        if (!minion.alive || !hits.has(minion.pending?.target)) continue;
        const hit = Lane.pendingMinionHit(minion);
        // 01. Pending minion attacks include their projectile flight time.
        if (hit) add(hit.target, hit.at, Lane.minionDamage(hit.target, hit.raw));
    }
    for (const shot of Lane.projectiles) {
        if (!hits.has(shot.target)) continue;
        const at = Game.time + dist(shot, shot.target) / shot.speed;
        // 02. Forecast shots already in flight.
        if (shot.minionAttack != null) add(shot.target, at, Lane.minionDamage(shot.target, shot.minionAttack));
        // 03. Tower shots use the target minion's actual turret damage rule.
        else if (shot.kind === 'turret') add(shot.target, at, Lane.turretDamageToMinion(shot.travelOrigin, shot.target));
    }
    return (minion, seconds) => minion.hp - hits.get(minion).reduce((sum, hit) =>
        hit.at <= Game.time + seconds ? sum + hit.damage : sum, 0);
}

export const YasuoRival = {
    farm(brain, tactics, b, minions, foes, allies, front) {
        const K = b.kit, Q = YasuoRules.Q, now = Game.time;
        const safe = minions.filter(m => !brain.W.underEnemyTurret(m, b.team) &&
            !(b.blockedTarget === m && b.blockedUntil > now));
        if (!safe.length) return false;
        const remaining = predictFarmDamage(safe);
        // 04. Account for attack speed and the current attack's recovery.
        const autoAt = Math.max(0, b.lastAttack + 1 / b.s.as - now) + YasuoRules.attackWindup / b.s.as;
        // 05. Reserve uncertain critical hits instead of assuming they will happen.
        const guaranteedCrit = b.s.crit >= 100;
        const autoRaw = b.ad * (guaranteedCrit ? b.s.critDamage : 1);
        const future = m => remaining(m, autoAt);
        // 06–07. A cannon and a super minion have distinct priority.
        const value = m => (m.type === 'super' ? 180 : m.type === 'siege' ? 142 : m.gold || 20);
        const priority = (a, c) => value(c) - value(a) || future(a) - future(c) || dist(a, b) - dist(c, b);
        const claimed = m => allies.some(a => a.kit?.windup?.target === m && a.kit.windup.at <= now + autoAt);
        // 08–09. Skip allied attack windups and minions that will die before contact.
        const auto = safe.filter(m => !claimed(m) && dist(m, b) <= b.s.range + m.r + 18 &&
            future(m) > 0 && future(m) <= physical(b, m, autoRaw)).sort(priority)[0];
        // 10. Share the actual AA and Q clocks when choosing which last-hit to take.
        if (auto && (autoAt < .38 || !isReady(b, 'Q'))) {
            b.mode = 'yasuo-last-hit';
            b.target = auto;
            b.dest = null;
            return true;
        }

        const q3 = K.qStacks >= 2;
        const qRange = q3 ? Q.q3Range : Q.range;
        const windup = YasuoRules.qCastTime(b.s, q3);
        const naturalLoss = m => remaining(m, windup + (q3 ? dist(m, b) / Q.q3Speed : 0));
        const targets = safe.filter(m => dist(m, b) < qRange + m.r * .25 && naturalLoss(m) > 0)
            .sort(priority).slice(0, 12);
        const qRaw = YasuoRules.qDamage(b.ranks.Q, b.s, guaranteedCrit);
        const killsWithQ = m => !claimed(m) && naturalLoss(m) <= physical(b, m, qRaw);
        const cannon = targets.filter(m => m.type === 'siege' || m.type === 'super').sort(priority)[0];
        // 11. Compare healthy minion counts on both sides of the current wave.
        const localFriends = brain.laneView(b).friendly.filter(m => m.hp > m.maxHp * .35 &&
            (m.x - b.x) ** 2 + (m.y - b.y) ** 2 < 900 ** 2);
        const enemyCount = safe.filter(m => m.hp > m.maxHp * .35 && dist(m, b) < 900).length;
        const opposing = foes.some(e => dist(e, b) < tactics.pokeReach(b, e) + 110);
        const ownTower = brain.W.structures.some(s => s.alive && s.kind === 'turret' && !s.isFountain &&
            s.team === b.team && dist(s, b) < MINION_CFG.turretRange + 180);
        // 12–14. Stop pushing a protected wave, push after a kill, and clear under a numerically pressured turret.
        const hold = opposing && ownTower && localFriends.length >= enemyCount;
        const afterKill = b.pressUntil > now && foes.length === 0;
        const urgent = ownTower && enemyCount >= localFriends.length + 2;
        // 15–16. Hold a usable Q3 for enemy champions, or spend it before expiration if there is a payoff.
        const expires = K.qStackUntil - now <= windup + .43;
        const protectQ3 = q3 && !expires && foes.some(e => dist(e, b) < qRange + 210);
        if (isReady(b, 'Q') && !protectQ3) {
            const qKill = targets.filter(killsWithQ).sort(priority)[0];
            const line = tactics.qLine(b, targets, q3, m => killsWithQ(m) ? 2 + value(m) / 110 : 1);
            // 17–18. Prefer a line that secures several kills, or a long-range last hit beyond AA range.
            const multi = line?.units.filter(killsWithQ).length >= 2;
            const rangedLastHit = qKill && (!auto || dist(qKill, b) > b.s.range + qKill.r);
            // 19. Stack Q in a safe wave before contact, while a threatened turret calls for faster clearing.
            const prepare = !q3 && !hold && foes.some(e => dist(e, b) < 1300) && localFriends.length > 0 &&
                foes.every(e => dist(e, b) > tactics.pokeReach(b, e));
            const clear = !hold && line?.hits >= (afterKill || urgent ? 1 : 2) &&
                (afterKill || urgent || prepare || (q3 && expires));
            if (multi || rangedLastHit || clear) {
                b.mode = urgent ? 'defend-wave' : 'yasuo-wave-q';
                b.aimPt = multi || clear ? line.aim : qKill;
                b.target = b.dest = null;
                K.cast('Q');
                return true;
            }
        }
        if (cannon && !opposing && isReady(b, 'E') && !isReady(b, 'Q') && !Mayhem.isRooted(b)) {
            const E = YasuoRules.E;
            const speed = E.speed + E.msRatio * b.s.ms;
            const beforeHit = remaining(cannon, E.dash / speed * .30);
            const damage = YasuoRules.eDamage(b.ranks.E, b.s, K.activeEStacks()) * 100 /
                (100 + Math.max(0, Stats.mrAfterPen(cannon.mr || 0, b.s, cannon)));
            if (beforeHit > 0 && beforeHit <= damage && dist(b, cannon) > b.s.range + cannon.r &&
                brain.dashToward(b, [cannon], cannon, point => tactics.safe(brain, b, point) &&
                    brain.safeHealStep(b, b.pos, point) && dist(point, cannon) < 280, -Infinity)) {
                b.mode = 'yasuo-cannon-last-hit';
                b.dest = b.target = null;
                return true;
            }
        }
        // 20. Wait behind the allied line for a cannon that is about to enter last-hit range.
        if (cannon && front && remaining(cannon, autoAt + .45) > 0 &&
            remaining(cannon, autoAt + .45) <= physical(b, cannon, autoRaw) &&
            dist(b, cannon) <= b.s.range + cannon.r + 125 && !opposing) {
            const point = brain.approach(b, cannon, b.s.range + cannon.r + 22);
            if (tactics.safe(brain, b, point) && Nav.walkSegment(b.pos, point, PAD, brain.W.structures)) {
                return tactics.orders(b, 'yasuo-wait-cannon', point);
            }
        }
        if (hold && front) {
            const post = tactics.wavePosition(brain, b, front, foes);
            if (post) return tactics.orders(b, 'yasuo-hold-wave', post);
        }
        return false;
    },

    tradeScore(tactics, b, target, allies, foes) {
        const t = Game.time, memory = b.motion.get(target);
        // 21–25. Weight post-cast windows, observed roots, ranged threats, allies' focus and level advantage.
        const opening = memory?.punishUntil > t ? 74 : 0;
        const rooted = (target.isPlayer ? Game.st : target).rootUntil > t + .23 ? 48 : 0;
        const ranged = tactics.attackRange(target) > 300 && memory?.activeCast ? 34 : 0;
        const focus = allies.filter(a => a.target === target && dist(a, target) < 720).length * 27;
        const level = 21 * clamp(b.level - (target.level || b.level), -3, 3);
        // 26–27. Discount shielded targets and opponents with fresh reinforcements.
        const shield = Math.min(160, Math.max(0, shieldedHealth(target) - target.hp) * .40);
        const guards = foes.filter(e => e !== target && dist(e, target) < 520 && e.airUntil <= t).length;
        return opening + rooted + ranged + focus + level - shield - guards * 32;
    },

    poke(brain, tactics, b, target, foes, minions) {
        const K = b.kit, Q = YasuoRules.Q;
        if (!isReady(b, 'Q')) return false;
        const tornado = K.qStacks >= 2;
        const incoming = brain.incoming(b);
        // 28. Wind Wall takes priority over a thrust into an incoming projectile.
        if (incoming && brain.blockProjectile(b, incoming)) return true;
        const units = foes.filter(e => e.alive && brain.W.visibleTo(e, b.team));
        if (!tornado) units.push(...minions.filter(m => m.hp > 0 && dist(m, b) < Q.range + m.r).slice(0, 8));
        // 30–31. Prefer the intended champion and a line that also clears useful minions.
        const line = tactics.qLine(b, units, tornado, u => u === target ? 5 : u.isChamp ? 3 + (u.hp < u.maxHp * .35 ? 1.4 : 0) : .65);
        if (!line?.units.includes(target)) return false;
        if (brain.W.underEnemyTurret(b, b.team)) return false;
        // 29. Leave room for an imminent melee AA unless this Q can finish or hit multiple champions.
        const autoReady = b.lastAttack + 1 / b.s.as - Game.time;
        const qDamage = physical(b, target, YasuoRules.qDamage(b.ranks.Q, b.s));
        const pointBlank = dist(b, target) < 120;
        if (!tornado && !pointBlank && autoReady <= .13 && dist(b, target) <= b.s.range + target.r &&
            shieldedHealth(target) > qDamage && line.units.filter(e => e.isChamp).length === 1) return false;
        // 32. Keep an early tornado for an imminent multi-target opening.
        const other = foes.some(e => e !== target && dist(e, target) < 420 && dist(e, b) < Q.q3Range + 60);
        const canLunge = isReady(b, 'E') && dist(b, target) <= YasuoRules.E.dash + Q.eqRadius + target.r;
        if (tornado && canLunge && shieldedHealth(target) > qDamage && line.units.filter(e => e.isChamp).length === 1 &&
            target.airUntil <= Game.time && dist(b, target) > 600 && RivalCombat.readyEscape(b, target) &&
            K.qStackUntil - Game.time > .9 && tactics.canCommit(brain, b, target, foes)) return false;
        if (tornado && line.units.filter(e => e.isChamp).length === 1 && other && K.qStackUntil - Game.time > 1.35 &&
            shieldedHealth(target) > qDamage &&
            dist(target, b) > tactics.pokeReach(b, target)) return false;
        b.mode = 'yasuo-poke';
        b.aimPt = line.aim;
        K.cast('Q');
        return true;
    },

    dash(brain, tactics, b, target, foes, minions) {
        const K = b.kit, { E, Q } = YasuoRules;
        if (!isReady(b, 'E') || Mayhem.isRooted(b) || !tactics.canCommit(brain, b, target, foes)) return false;
        const shield = b.mp >= b.s.mp - 1 || Game.shieldTotal(b) > b.maxHp * .06;
        const threats = foes.filter(e => e !== target && dist(e, target) < 680 && e.airUntil <= Game.time);
        const mobilityBonus = Math.min(2, RivalCombat.augments(b).mobility) * 30;
        // 33. Make a ranged all-in from full Flow or a real opening.
        if (tactics.attackRange(target) > 300 && !shield && b.hp < b.maxHp * .72 &&
            !(b.motion.get(target)?.punishUntil > Game.time)) return false;
        const candidates = [target, ...minions.filter(m => m.alive && dist(m, b) < E.dash + E.range + 150)
            .sort((a, c) => dist(a, target) - dist(c, target)).slice(0, 10)];
        const option = (from, unit) => {
            const length = dist(from, unit);
            // 34–35. Use visible, living anchors, respect marks, and use the real dash endpoint.
            if (!unit.alive || !brain.W.visibleTo(unit, b.team) || length < 1 || length > E.range + unit.r ||
                K.eMarks.get(unit)?.until > Game.time || !Mayhem.sameRealm(b, unit)) return null;
            const end = Nav.dashEnd(from, { x: from.x + (unit.x - from.x) * E.dash / length,
                y: from.y + (unit.y - from.y) * E.dash / length }, E.dash);
            // 36. Do not cross turret range on a dash whose endpoint looks safe.
            return tactics.safe(brain, b, end) && brain.safeHealStep(b, from, end) && RivalDefense.landingSafe(brain, b, end) ? { unit, end } : null;
        };
        let pick = null, best = -Infinity;
        const dashSpeed = E.speed + E.msRatio * b.s.ms;
        const targetDistance = dist(b, target);
        const intention = b.rivalDashPlan?.target === target && b.rivalDashPlan.until >= Game.time ? b.rivalDashPlan : null;
        const expected = predictFarmDamage(candidates.filter(unit => unit.isMinion));
        for (const unit of candidates) {
            const entry = option(b.pos, unit);
            if (!entry) continue;
            const time = dist(b, entry.end) / dashSpeed;
            if (unit.isMinion && expected(unit, time * .30) <= 0) continue;
            // 37. Predict the opponent's position at the dash contact.
            const predicted = tactics.predict(b, target, time);
            const gain = dist(b, predicted) - dist(entry.end, predicted);
            if (gain < 92 - mobilityBonus * .4) continue;
            // 38–39. Reserve a separate return anchor and validate its landing against nearby champions.
            const exit = minions.filter(m => m !== unit && dist(m, entry.end) <= E.range + m.r &&
                (brain.laneProj(m) - brain.laneProj(entry.end)) * brain.sign(b) < -155)
                .map(m => option(entry.end, m)).filter(Boolean).find(p => threats.every(e => dist(e, p.end) > 450));
            if (threats.length && !exit && !brain.champsOf(b.team).some(a => a !== b &&
                a.hp > a.maxHp * .42 && dist(a, entry.end) < 520)) continue;
            if (!tactics.safeEngageLanding(brain, b, entry.end, target, foes, exit?.unit)) continue;
            // 40. Only queue EQ if the target is within the swept circle at contact.
            const eq = b.ranks.Q && K.a.cdLeft('Q') <= E.qRefund && dist(entry.end, predicted) < Q.eqRadius + target.r - 15;
            let next = null, bridgeGain = 0;
            if (!eq && targetDistance > 660) for (const anchor of candidates) {
                if (anchor === unit || anchor === exit?.unit) continue;
                const hop = option(entry.end, anchor);
                if (!hop || !tactics.safeEngageLanding(brain, b, hop.end, target, foes, exit?.unit)) continue;
                const future = tactics.predict(b, target, time + dist(entry.end, hop.end) / dashSpeed);
                const advance = dist(entry.end, future) - dist(hop.end, future);
                if (advance > Math.max(bridgeGain, 125)) { next = anchor; bridgeGain = advance; }
            }
            const attackGap = dist(entry.end, predicted) - b.s.range - target.r;
            const attackAngle = !threats.length && attackGap >= -85 && attackGap <= 35 ? 30 : 0;
            const score = gain + bridgeGain * .48 + (eq ? 100 : 0) + (exit ? 45 : 0) + (shield || exit ? mobilityBonus : 0) +
                attackAngle + (unit.type === 'caster' && !threats.length ? 12 : 0) +
                (unit === intention?.anchor ? 70 : 0) - threats.filter(e => dist(e, entry.end) < 480).length * 105;
            if (score > best) { best = score; pick = { ...entry, exit, eq, next }; }
        }
        if (!pick) return false;
        b.aimPt = pick.unit;
        K.cast('E');
        if (!K.dash) return false;
        if (pick.exit) b.tradeExit = { unit: pick.exit.unit, readyAt: Game.time + .55, until: Game.time + 2.1 };
        b.rivalDashPlan = pick.next ? { anchor: pick.next, target, until: Game.time + 1.2 } : null;
        b.queueQ = Boolean(pick.eq);
        if (b.queueQ) b.eqIntent = { dash: K.dash, target };
        b.mode = 'yasuo-angle-dash';
        return true;
    },

    ultScore(brain, tactics, b, target, foes, grouped) {
        const R = YasuoRules.R;
        const angle = Math.atan2(target.y - b.y, target.x - b.x);
        const landing = [angle, angle + Math.PI, angle + Math.PI / 2, angle - Math.PI / 2]
            .map(a => Mode.clampToLane({ x: target.x + Math.cos(a) * 90, y: target.y + Math.sin(a) * 90 }))
            .find(p => !brain.W.underEnemyTurret(p, b.team));
        // 41–42. Check the real R landing in addition to the target and count grounded reinforcements.
        if (!landing) return -Infinity;
        const reinforcements = foes.filter(e => e.airUntil <= Game.time && dist(e, landing) < tactics.pokeReach(b, e)).length;
        // 43–44. Prefer a kill the actual R can secure and preserve time to react to a short knock-up.
        const lethal = physical(b, target, YasuoRules.rDamage(b.ranks.R, b.s)) >= shieldedHealth(target);
        const duration = target.airUntil - Game.time;
        if (duration < .07 || (reinforcements >= 2 && grouped < 2 && !lethal)) return -Infinity;
        // 45. Favor a landing with living allied follow-up.
        const help = brain.champsOf(b.team).filter(a => a !== b && a.hp > a.maxHp * .40 && dist(a, landing) < 630).length;
        const armorValue = Math.min(20, (target.bonusArmor || 0) * (.12 + (b.s.crit || 0) * .0015));
        const threat = grouped > 1 ? RivalCombat.priority(b, target) * .20 : 0;
        return grouped * 180 + (lethal ? 150 : 0) + help * 65 + armorValue + threat - reinforcements * 90 - dist(b, target) * .09;
    },

    siegeRisk(brain, b, tower, cover) {
        // 46. Budget the walk, an actual AA windup and a retreat before the last tank dies.
        const position = brain.approach(b, tower, b.s.range + tower.r + 25);
        const escape = Math.max(0, MINION_CFG.turretRange + b.r + 80 - dist(position, tower)) / b.s.ms;
        const needed = dist(b, position) / b.s.ms + YasuoRules.attackWindup / b.s.as + escape;
        // 47. An imminent enemy respawn shrinks the window for long tower approaches.
        const enemy = b.team === 'order' ? 'chaos' : 'order';
        const soon = brain.list.some(unit => unit.team === enemy && unit.dead && unit.respawnAt - Game.time < needed + 1.5);
        return cover > needed + (soon ? .85 : .20);
    },

    boots(brain, b) {
        const opponents = [...brain.list, brain.W.playerUnit].filter(u => u?.team !== b.team && u?.champ);
        if (!opponents.length) return '3006';
        // 48–50. Buy MR versus stacked magic, armor versus stacked physical, or keep the attack-speed curve.
        const magic = opponents.filter(unit => ['Soraka', 'Leblanc'].includes(unit.champ.id)).length;
        const physical = opponents.filter(unit => ['Yasuo', 'LeeSin'].includes(unit.champ.id)).length;
        const qCapped = b.s.bonusAS >= YasuoRules.Q.maxBonusAS * .94;
        if (qCapped || (b.deaths >= 2 && magic >= 2 && magic * 2 >= opponents.length)) {
            return magic >= physical ? '3111' : '3047';
        }
        if (b.deaths >= 2 && physical >= 2 && physical * 2 > opponents.length) return '3047';
        return '3006';
    },

    armorItem(brain, b) {
        const opponents = [...brain.list, brain.W.playerUnit].filter(u => u?.team !== b.team && u?.champ);
        if (opponents.some(u => ['Soraka', 'Vladimir', 'Aatrox', 'DrMundo', 'Mundo'].includes(u.champ.id) ||
            (Mayhem.statsOf(Mayhem.stateOf(u))?.lifesteal || 0) >= 18)) return '3033';
        if (opponents.filter(u => u.champ.tags?.includes('Tank') || u.armor >= 125 || u.maxHp >= 3200).length >= 2) return '3036';
        return null;
    },

    build(brain, b, items) {
        const opponents = [...brain.list, brain.W.playerUnit].filter(unit => unit?.team !== b.team && unit?.champ);
        const magic = opponents.filter(unit => unit.champ.tags?.includes('Mage') || unit.champ.id === 'Soraka').length;
        const physical = opponents.filter(unit => !unit.champ.tags?.includes('Mage') && unit.champ.id !== 'Soraka').length;
        const critical = opponents.filter(unit => (Mayhem.statsOf(Mayhem.stateOf(unit))?.crit || 0) >= 45 || unit.champ.id === 'Yasuo').length;
        const boots = items.find(id => ['3006', '3111', '3047'].includes(id)) || this.boots(brain, b);
        const antiArmor = items.find(id => ['3033', '3036'].includes(id)) || this.armorItem(brain, b);
        const defense = items.find(id => ['3091', '3156', '3143', '6333'].includes(id)) ||
            (magic >= 3 ? b.s.bonusAS < YasuoRules.Q.maxBonusAS * .90 ? '3091' : '3156'
                : physical >= 2 && critical >= 2 ? '3143' : '6333');
        // Two critical items preserve the existing Yasuo power spike even when the last slots change.
        const core = ['3184', boots, '3046', '3031'];
        const livingComposition = brain.list.filter(unit => unit !== b && !unit.onlineGone);
        const solo = physical >= 2 && !livingComposition.some(unit => unit.team === b.team);
        const holdWave = b.deaths > 0 && b.cs >= 8 && (b.s.lifesteal || 0) < 10;
        if (solo && (holdWave || items.includes('1053') || items.includes('3153'))) {
            const early = ['3184', boots, '3153', '3046', '3031'];
            return [...early, antiArmor || defense, antiArmor ? defense : '3072'];
        }
        if (antiArmor) return [...core, antiArmor, '3072', defense];
        return [...core, '3072', defense, physical >= 2 ? '3153' : '3156'];
    },
};
