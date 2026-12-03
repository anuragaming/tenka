import { Nav } from './Nav.js?v=20261202-rival';
import { SUMMONER_RANGE } from './AbilityRange.js?v=20261203-bush-mastery';

const HORIZON = .62;
const PAD = 52;

export function lineImpact(actor, shot, delay = 0) {
    const dx = actor.x - shot.x, dy = actor.y - shot.y;
    const forward = dx * shot.vx + dy * shot.vy;
    const across = dy * shot.vx - dx * shot.vy;
    const reach = shot.halfWidth + actor.r;
    if (forward < -18 || forward > shot.range + actor.r || Math.abs(across) >= reach) return null;
    const time = delay + Math.max(0, forward - Math.sqrt(Math.max(0, reach ** 2 - across ** 2))) / shot.speed;
    if (!Number.isFinite(time) || time > HORIZON) return null;
    return { time, across, reach, nx: -shot.vy, ny: shot.vx };
}

function lineCovers(shot, point, radius) {
    const dx = point.x - shot.x, dy = point.y - shot.y;
    const forward = dx * shot.vx + dy * shot.vy;
    const across = dy * shot.vx - dx * shot.vy;
    return forward >= -radius && forward <= shot.range + radius && Math.abs(across) < shot.halfWidth + radius + 7;
}

function addCircle(actor, list, source, impact, control) {
    if (!impact?.point || !Number.isFinite(impact.at) || impact.at <= Game.time || impact.at - Game.time > HORIZON) return;
    const { point, radius } = impact;
    const dx = actor.x - point.x, dy = actor.y - point.y;
    const distance = Math.hypot(dx, dy), reach = radius + actor.r * (impact.edge ?? 1);
    if (distance >= reach) return;
    list.push({ id: impact.id || impact, source, time: impact.at - Game.time, point, reach,
        nx: distance > 1 ? dx / distance : Math.cos(actor.facing + Math.PI),
        ny: distance > 1 ? dy / distance : Math.sin(actor.facing + Math.PI), across: distance, control,
        severity: control ? 3 : 2, circle: true, blockable: false });
}

function isCovered(shot, actor, bodies) {
    if ((!shot.firstCollision && !shot.stopsOnMinion) || shot.championsOnly) return false;
    const gap = (actor.x - shot.x) * shot.vx + (actor.y - shot.y) * shot.vy;
    return bodies.some(({ u, x, y }) => {
        if (!u.isMinion || u.team !== actor.team || !u.alive || u.hp <= 5) return false;
        const dx = x - shot.x, dy = y - shot.y;
        const forward = dx * shot.vx + dy * shot.vy;
        return forward > 10 && forward < gap - actor.r && Math.abs(dy * shot.vx - dx * shot.vy) < shot.halfWidth + u.r - 6;
    });
}

function collect(brain, actor, foes, bodies) {
    const threats = [], now = Game.time;
    const scan = (shot, id, delay, severity, control, blockable) => {
        const hit = lineImpact(actor, shot, delay);
        if (hit && (!(shot.firstCollision || shot.stopsOnMinion) || !isCovered(shot, actor, bodies()))) {
            threats.push({ ...hit, id, shot, severity, control, blockable, source: { x: shot.x, y: shot.y } });
        }
    };
    for (const foe of foes) {
        if (!Mayhem.sameRealm(actor, foe) || dist(foe, actor) > 1700) continue;
        const kit = foe.isPlayer ? brain.W.kit : foe.kit;
        const cast = kit?.windup;
        if (cast?.skillshot && cast.at > now) {
            const shot = cast.skillshot;
            const control = Number.isFinite(shot.speed);
            scan(shot, cast, cast.at - now, control ? 3 : 2, control, control);
        }
        const pending = kit?.pending;
        if (Array.isArray(pending)) {
            for (const event of pending) addCircle(actor, threats, foe, event.impact, event.impact?.control);
        } else if (pending?.impact) {
            const impact = pending.impact;
            addCircle(actor, threats, foe, { ...impact, id: pending, point: impact.follow ? foe : impact.point }, impact.control);
        }
        const dash = kit?.dash;
        if (dash?.eq) {
            addCircle(actor, threats, foe, { id: dash, point: dash.to, at: now + dash.dur - dash.t, radius: YasuoRules.Q.eqRadius }, dash.eq.q3);
        } else if (dash?.impactRadius) {
            addCircle(actor, threats, foe, { id: dash, point: dash.to, at: dash.start + dash.duration, radius: dash.impactRadius }, false);
        }
        for (const zone of kit?.zones || []) {
            addCircle(actor, threats, foe, { id: zone, point: zone.point, at: zone.until, radius: SorakaRules.E.radius, edge: .5 }, true);
        }
        for (const tornado of kit?.tornadoes || []) {
            if (tornado.hit.has(actor) || !brain.W.visibleTo(tornado, actor.team)) continue;
            scan({ x: tornado.x, y: tornado.y, vx: tornado.dir.x, vy: tornado.dir.y, range: tornado.left,
                halfWidth: YasuoRules.Q.q3Width / 2, speed: YasuoRules.Q.q3Speed }, tornado, 0, 3, true, true);
        }
    }
    for (const shot of brain.W.projectiles) {
        if (shot.team === actor.team) continue;
        const distance2 = (shot.x - actor.x) ** 2 + (shot.y - actor.y) ** 2;
        const speed = shot.speed || 1200;
        if (distance2 > Math.min(1600, speed * HORIZON + 200) ** 2 || !brain.W.visibleTo(shot, actor.team) ||
            shot.source && !Mayhem.sameRealm(actor, shot.source)) continue;
        const control = Boolean(shot.control), mark = Boolean(shot.gapCloser);
        const severity = control ? 3 : mark ? 2.5 : shot.spell ? 2 : 1;
        if (shot.target) {
            if (shot.target !== actor || shot.blockable === false) continue;
            const time = (Math.sqrt(distance2) - actor.r * .4) / speed;
            if (time <= HORIZON) threats.push({ id: shot, source: shot, time: Math.max(0, time), targeted: true, severity, control, blockable: true });
            continue;
        }
        scan({ ...shot, speed, halfWidth: shot.size || 25 }, shot, 0, severity, control, shot.blockable !== false);
    }
    return threats.sort((a, b) => a.time - b.time || b.severity - a.severity);
}

function avoids(actor, point, travel, threats) {
    return threats.every(threat => {
        if (threat.targeted) return false;
        const progress = travel > 0 ? Math.min(1, Math.max(0, threat.time - .028) / travel) : 1;
        const contact = { x: actor.x + (point.x - actor.x) * progress, y: actor.y + (point.y - actor.y) * progress };
        return threat.circle ? dist(contact, threat.point) >= threat.reach + 8 : !lineCovers(threat.shot, contact, actor.r);
    });
}

export const RivalDefense = {
    landingSafe(brain, actor, point) {
        const enemy = actor.team === 'order' ? 'chaos' : 'order';
        return brain.champsOf(enemy).every(foe => {
            if (!brain.W.visibleTo(foe, actor.team) || !Mayhem.sameRealm(actor, foe) || dist(foe, point) > 1550) return true;
            const kit = foe.isPlayer ? brain.W.kit : foe.kit;
            return (kit?.zones || []).every(zone => zone.until <= Game.time || dist(zone.point, point) > SorakaRules.E.radius + actor.r * .5);
        });
    },

    sidestep(brain, tactics, b, foes) {
        const structures = brain.W.structures;
        let bodies = null;
        const getBodies = () => bodies ||= brain.bodySnapshot(b);
        const threats = collect(brain, b, foes, getBodies).filter(threat => threat.severity >= 2 || b.hp < b.maxHp * .48);
        if (!threats.length) {
            if (b.evade?.kind === 'yasuo') {
                if (b.evade.until > Game.time && (b.threatHitAt ?? -Infinity) <= b.evade.lastHit && dist(b, b.evade.from) > 24) b.rivalStats.dodged++;
                b.evade = null;
            }
            return false;
        }
        const directions = [];
        const walkingThreats = threats.filter(threat => !threat.targeted);
        for (const threat of walkingThreats.slice(0, 3)) {
            const sign = Math.sign(threat.across) || b.avoidSide || 1;
            for (const turn of threat.circle ? [1] : [sign, -sign]) {
                directions.push({ x: threat.nx * turn, y: threat.ny * turn, length: threat.reach - threat.across * turn + 16 });
            }
        }
        if (directions.length > 2) {
            const a = directions[0], c = directions[walkingThreats[0].circle ? 1 : 2];
            const length = Math.hypot(a.x + c.x, a.y + c.y);
            if (length > .3) directions.unshift({ x: (a.x + c.x) / length, y: (a.y + c.y) / length, length: Math.max(a.length, c.length) * 1.35 });
        }
        const points = directions.map(dir => ({ x: b.x + dir.x * dir.length, y: b.y + dir.y * dir.length, length: dir.length }));
        const speed = b.s.ms * Math.min(LeeSinRules.slowScale(b), b.slowUntil > Game.time ? .4 : b.sorakaSlowUntil > Game.time ? 1 - SorakaRules.Q.slow : 1);
        const safe = point => tactics.safe(brain, b, point) && foes.every(foe => {
            const reach = tactics.attackRange(foe) + (foe.r || 65) + 55;
            return tactics.attackRange(foe) > 300 || dist(foe, point) > Math.min(reach, dist(foe, b) - 12);
        });
        const ableToWalk = !Mayhem.isRooted(b);
        const walk = point => ableToWalk && point.length <= speed * HORIZON && avoids(b, point, point.length / speed, walkingThreats) &&
            safe(point) && Nav.walkSegment(b.pos, point, PAD, structures) && Nav.clearMinionStep(b.pos, point, getBodies());
        const old = b.evade;
        if (walkingThreats.length && old?.kind === 'yasuo' && old.until > Game.time && walk({ ...old.to, length: dist(b, old.to) })) return true;
        if (walkingThreats.length) {
            const point = points.find(walk);
            if (point && !threats.some(t => t.targeted && t.severity >= 2 && t.time <= .28)) {
                b.evade = { kind: 'yasuo', to: point, from: { x: b.x, y: b.y }, until: Game.time + HORIZON,
                    lastHit: b.threatHitAt ?? -Infinity };
                b.route = null;
                return true;
            }
        }
        const E = YasuoRules.E;
        if (ableToWalk && !threats.some(t => t.targeted && t.severity >= 2) && walkingThreats.length &&
            b.ranks.E && b.kit.a.cdLeft('E') <= 0 && threats[0].time > .10) {
            const enemies = brain.enemiesOf(b).filter(unit => dist(unit, b) <= E.range + unit.r);
            const travel = E.dash / (E.speed + E.msRatio * b.s.ms);
            if (points.length && brain.dashToward(b, enemies, points[0], point => safe(point) &&
                brain.safeHealStep(b, b.pos, point) && avoids(b, point, travel, walkingThreats), -Infinity)) return true;
        }
        const block = threats.filter(threat => threat.blockable && threat.time <= .28 && (threat.severity >= 2 || b.hp < b.maxHp * .23))
            .sort((a, c) => c.severity - a.severity || a.time - c.time)[0];
        if (block && tactics.windwall(b, block.source)) {
            b.rivalWallThreat = { until: Game.time + .40, dangerous: block.severity >= 2.5 };
            return true;
        }
        if (b.hp > b.maxHp * .34 || !tactics.flashReady(b) || this.shieldCovers(b, walkingThreats)) return false;
        const point = points.find(point => point.length <= SUMMONER_RANGE.SummonerFlash && safe(point) && avoids(b, point, 0, walkingThreats));
        return Boolean(point && tactics.flash(brain, b, point));
    },

    shieldCovers(b, threats) {
        const shield = Game.shieldTotal(b);
        return shield >= b.maxHp * .12 && threats.every(threat => threat.severity < 2.5);
    },
};
