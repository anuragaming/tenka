import { SUMMONER_RANGE } from './AbilityRange.js?v=20261203-bush-mastery';

const INPUT_MARGIN = .10;
const FLASH_DASH_FRACTION = .65;
const KEYBLADE_SETUP_Q = .22;

export function keybladeReadyIn({ pose, attackReady, windup, eReady, qReady, refund }) {
    return Math.max(Math.max(pose, attackReady) + windup, eReady, qReady - refund, 0);
}

function eligible(brain, b, unit) {
    return unit?.alive && brain.W.visibleTo(unit, b.team) && Mayhem.sameRealm(b, unit) &&
        !Mayhem.isInvulnerable(unit) && !Mayhem.isUntargetable(unit);
}

function ultimateTarget(brain, b, unit) {
    return eligible(brain, b, unit) && unit.airUntil > Game.time &&
        !Mayhem.isImmuneCC?.(unit) && !brain.W.underEnemyTurret(unit, b.team) && dist(b, unit) <= YasuoRules.R.range + unit.r;
}

function logCombo(brain, b, name) {
    b.comboStats ||= { airblade: 0, beyblade: 0, keyblade: 0 };
    b.comboStats[name]++;
    if (name !== 'beyblade') brain.rivalSay?.(b, 'combo');
}

function stop(b, result = false) {
    b.yasuoCombo = null;
    return result;
}

function dashAnchors(brain, b, anchors) {
    return anchors.filter(unit => eligible(brain, b, unit) && dist(b, unit) <= YasuoRules.E.range + unit.r &&
        !(b.kit.eMarks.get(unit)?.until > Game.time));
}

function startDash(brain, b, anchors, goal, canLand) {
    const kit = b.kit;
    if (kit.locked() || Mayhem.isRooted(b) || !b.ranks.E || !b.ranks.Q || kit.a.cdLeft('E') > 0 ||
        kit.a.cdLeft('Q') > YasuoRules.E.qRefund) return null;
    if (!brain.dashToward(b, dashAnchors(brain, b, anchors), goal, canLand, -Infinity)) return null;
    const dash = kit.dash;
    b.dest = b.target = b.route = null;
    b.queueQ = false;
    b.eqIntent = null;
    kit.cast('Q');
    return dash?.eq ? dash : null;
}

function castR(brain, b, target, method, expectedDash) {
    const kit = b.kit;
    if (!b.ranks.R || kit.a.cdLeft('R') > 0 || !ultimateTarget(brain, b, target) ||
        (kit.busy() && !kit.dash)) return stop(b);
    const previous = kit.lastEqContact;
    const canTransfer = Boolean(expectedDash && expectedDash === kit.dash && expectedDash.eq && !expectedDash.eq.q3);
    b.aimPt = target;
    kit.cast('R');
    const cast = kit.a.cdLeft('R') > 0;
    if (cast && canTransfer && kit.lastEqContact !== previous && kit.lastEqContact?.hits.includes(target) && kit.qStacks > 0) {
        logCombo(brain, b, method);
        b.mode = method;
    }
    if (cast && target.alive) {
        b.rivalCommit = { target, until: Game.time + YasuoRules.R.suspend + .85 };
        b.rivalUltFollow = { target, until: Game.time + YasuoRules.R.suspend + .65 };
    }
    return stop(b, cast);
}

function followBeyblade(brain, b, targets) {
    const kit = b.kit;
    const target = targets.filter(unit => ultimateTarget(brain, b, unit)).sort((a, c) => {
        const melee = unit => dist(b, unit) <= b.s.range + unit.r + 12;
        return Number(melee(c)) - Number(melee(a)) || a.hp - c.hp;
    })[0];
    if (!target || !b.ranks.R || kit.a.cdLeft('R') > 0) return stop(b, true);
    b.yasuoCombo = { stage: 'keyblade', at: Game.time, target, attack: null };
    return true;
}

export const YasuoCombos = {
    lastBreath(brain, b, target) {
        const kit = b.kit, now = Game.time;
        const windup = YasuoRules.attackWindup / b.s.as;
        const enoughTime = target.airUntil - now > Math.max(.35, windup + .17);
        if (enoughTime && b.hp > b.maxHp * .70 && ultimateTarget(brain, b, target) && !kit.locked() &&
            brain.champsOf(b.team).some(ally => ally !== b && ally.hp > ally.maxHp * .4 && dist(ally, target) < 450) &&
            now >= b.lastAttack + 1 / b.s.as && dist(b, target) <= b.s.range + target.r + 10) {
            kit.autoAttack(target);
            if (kit.windup?.basic && kit.windup.target === target) {
                b.yasuoCombo = { stage: 'attack-r', target, attack: kit.windup };
                return true;
            }
        }
        return castR(brain, b, target, null, null);
    },

    airblade(brain, tactics, b, target, minions, method = 'airblade', wait = true) {
        const kit = b.kit, { E, R } = YasuoRules;
        const remaining = target.airUntil - Game.time;
        if (!ultimateTarget(brain, b, target) || !b.ranks.R || kit.a.cdLeft('R') > 0 || kit.qStacks >= 2 ||
            remaining < INPUT_MARGIN + .035) return false;
        const anchors = dashAnchors(brain, b, [...minions, target]);
        if (!anchors.length || Mayhem.isRooted(b) || !b.ranks.E || !b.ranks.Q) return false;
        const readyIn = Math.max(kit.a.cdLeft('E'), kit.a.cdLeft('Q') - E.qRefund);
        if (readyIn > 0) {
            if (!wait || readyIn + .26 >= remaining) return false;
            b.yasuoCombo = { stage: 'wait-airblade', target, minions, method };
            return true;
        }
        const dash = startDash(brain, b, anchors, target, point =>
            tactics.safe(brain, b, point) && brain.safeHealStep(b, b.pos, point) &&
            dist(point, target) < R.range + target.r - 35);
        if (!dash) return false;
        b.yasuoCombo = { stage: 'airblade', target, dash, method };
        b.mode = method === 'keyblade' ? 'keyblade-eq' : 'airblade-eq';
        return true;
    },

    beyblade(brain, tactics, b, foes, anchors) {
        const kit = b.kit, { Q } = YasuoRules;
        if (b.yasuoCombo || kit.qStacks < 2 || !tactics.flashReady(b) || b.hp < b.maxHp * .53) return false;
        const near = foes.filter(unit => eligible(brain, b, unit) && tactics.observed(b, unit) && dist(b, unit) < 880);
        let choice = null;
        for (let i = 0; i < near.length; i++) for (let j = i + 1; j < near.length; j++) {
            const a = tactics.predict(b, near[i], .31), c = tactics.predict(b, near[j], .31);
            const point = { x: (a.x + c.x) / 2, y: (a.y + c.y) / 2 };
            if (dist(a, c) > (Q.eqRadius - 22) * 2 || dist(b, point) < 190 || !tactics.safe(brain, b, point)) continue;
            const hasOpening = tactics.canCommit(brain, b, near[i], foes) || tactics.canCommit(brain, b, near[j], foes);
            const ultReady = b.ranks.R && kit.a.cdLeft('R') === 0;
            if (!hasOpening && !ultReady) continue;
            const grade = dist(a, c) * .65 + dist(b, point) * .16;
            if (!choice || grade < choice.grade) choice = { point, marked: [near[i], near[j]], grade, minimum: 2 };
        }
        if (!choice) {
            const solo = near.find(unit => dist(b, unit) > 400 && tactics.canCommit(brain, b, unit, foes, { requireOpening: true }) &&
                (tactics.beybladeKillable(b, unit) || (b.ranks.R && kit.a.cdLeft('R') <= 0 && unit.hp < unit.maxHp * .55 &&
                    foes.every(guard => guard === unit || dist(guard, unit) > 550))));
            if (solo) choice = { point: tactics.predict(b, solo, .28), marked: [solo], minimum: 1 };
        }
        if (!choice || !tactics.safe(brain, b, choice.point)) return false;
        const qReady = kit.a.cdLeft('Q');
        if (choice.minimum === 2 && b.ranks.R && kit.a.cdLeft('R') <= 0 && b.ranks.E && kit.a.cdLeft('E') <= .1 &&
            !Mayhem.isRooted(b) && qReady > KEYBLADE_SETUP_Q && qReady <= YasuoRules.E.qRefund &&
            YasuoRules.cooldown('Q', b.ranks.Q, b.s) <= 1.52 && dashAnchors(brain, b, anchors).length) {
            b.yasuoCombo = { stage: 'wait-beyblade', foes, anchors, until: Game.time + qReady - KEYBLADE_SETUP_Q + .06 };
            return true;
        }
        const flashRange = SUMMONER_RANGE.SummonerFlash;
        const dash = startDash(brain, b, anchors, choice.point, point => {
            const midway = { x: b.x + (point.x - b.x) * FLASH_DASH_FRACTION,
                y: b.y + (point.y - b.y) * FLASH_DASH_FRACTION };
            return tactics.safe(brain, b, point) && brain.safeHealStep(b, b.pos, point) &&
                dist(midway, choice.point) < flashRange - 16 &&
                choice.marked.filter(unit => dist(tactics.predict(b, unit, .4), point) < Q.eqRadius + unit.r - 25).length < choice.minimum;
        });
        if (!dash) return false;
        b.yasuoCombo = { stage: 'flash', dash, ...choice };
        b.mode = 'beyblade-eq';
        return true;
    },

    advance(brain, tactics, b) {
        const combo = b.yasuoCombo;
        if (!combo) return false;
        const kit = b.kit, at = Game.time;
        if (combo.stage === 'wait-beyblade') {
            if (Mayhem.isRooted(b) || kit.qStacks < 2 || !tactics.flashReady(b)) return stop(b);
            if (kit.a.cdLeft('Q') > KEYBLADE_SETUP_Q) return at < combo.until || stop(b);
            stop(b);
            return this.beyblade(brain, tactics, b, combo.foes, combo.anchors);
        }
        if (combo.stage === 'flash') {
            if (kit.dash !== combo.dash || !kit.dash?.eq?.q3 || !tactics.flashReady(b)) return stop(b);
            const targets = combo.marked.filter(unit => eligible(brain, b, unit));
            if (targets.length < combo.minimum) return stop(b, true);
            const gap = kit.dash.dur - kit.dash.t;
            if (kit.dash.t < kit.dash.dur * FLASH_DASH_FRACTION && gap > .10) return true;
            const liveCenter = targets.reduce((sum, unit) =>
                ({ x: sum.x + unit.x / targets.length, y: sum.y + unit.y / targets.length }), { x: 0, y: 0 });
            const point = [liveCenter, combo.point, ...targets].find(p => dist(b, p) <= SUMMONER_RANGE.SummonerFlash &&
                tactics.safe(brain, b, p) &&
                targets.every(unit => dist(p, unit) <= YasuoRules.Q.eqRadius + unit.r - 15));
            if (!point) return true;
            if (combo.minimum === 1 && !tactics.beybladeKillable(b, targets[0]) &&
                (!b.ranks.R || kit.a.cdLeft('R') > 0 || !tactics.canCommit(brain, b, targets[0], brain.enemiesOf(b).filter(unit => unit.isChamp)))) {
                return stop(b, true);
            }
            const prior = kit.lastEqContact;
            if (!tactics.flash(brain, b, point)) return stop(b, true);
            const hit = kit.lastEqContact !== prior && kit.lastEqContact?.q3
                ? targets.filter(unit => kit.lastEqContact.hits.includes(unit)) : [];
            if (hit.length >= combo.minimum) {
                logCombo(brain, b, 'beyblade');
                b.mode = 'beyblade';
                return followBeyblade(brain, b, hit);
            }
            return stop(b, true);
        }

        const target = combo.target;
        if (!ultimateTarget(brain, b, target)) return stop(b);
        const remaining = target.airUntil - at;
        if (combo.stage === 'wait-airblade') {
            const readyIn = Math.max(kit.a.cdLeft('E'), kit.a.cdLeft('Q') - YasuoRules.E.qRefund);
            if (readyIn > 0 && readyIn + .20 < remaining) return true;
            return this.airblade(brain, tactics, b, target, combo.minions, combo.method, false) ||
                castR(brain, b, target, null, null);
        }
        if (combo.stage === 'airblade') {
            if (kit.dash !== combo.dash || !kit.dash?.eq) return castR(brain, b, target, null, null);
            if (!kit.dash.hit && remaining > .14) return true;
            return castR(brain, b, target, combo.method, combo.dash);
        }
        if (combo.attack) {
            if (kit.windup === combo.attack && remaining > .17) return true;
            if (kit.lastBasicContact?.target !== target || kit.lastBasicContact.at < combo.attack.at - .001) {
                return castR(brain, b, target, null, null);
            }
            if (combo.stage === 'attack-r') return castR(brain, b, target, null, null);
            if (kit.a.cdLeft('Q') <= YasuoRules.E.qRefund && kit.a.cdLeft('E') <= 0) {
                const anchors = brain.enemiesOf(b).filter(unit => dist(unit, b) < YasuoRules.E.range + unit.r);
                if (this.airblade(brain, tactics, b, target, anchors, 'keyblade')) return true;
                return castR(brain, b, target, null, null);
            }
            return remaining > .16 || castR(brain, b, target, null, null);
        }
        const attackReady = Math.max(0, b.lastAttack + 1 / b.s.as - at);
        const pose = kit.curName === 'Spell1_Dash' ? Math.max(0, (kit.keepPoseUntil || 0) - at) : 0;
        const readyIn = keybladeReadyIn({
            pose, attackReady, windup: YasuoRules.attackWindup / b.s.as,
            eReady: kit.a.cdLeft('E'), qReady: kit.a.cdLeft('Q'), refund: YasuoRules.E.qRefund,
        });
        const keyblade = readyIn + INPUT_MARGIN < remaining && b.ranks.E && !Mayhem.isRooted(b);
        const attackFirst = remaining > .35 && Math.max(pose, attackReady) + YasuoRules.attackWindup / b.s.as + .17 < remaining;
        if ((keyblade || attackFirst) && dist(b, target) <= b.s.range + target.r + 12) {
            if (Math.max(pose, attackReady) > .001) return true;
            kit.autoAttack(target);
            if (kit.windup?.basic && kit.windup.target === target) {
                combo.attack = kit.windup;
                if (!keyblade) combo.stage = 'attack-r';
                b.mode = keyblade ? 'keyblade-aa' : 'beyblade-aa';
                return true;
            }
        }
        return castR(brain, b, target, null, null);
    },
};
