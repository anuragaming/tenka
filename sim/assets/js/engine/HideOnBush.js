import { Nav } from './Nav.js?v=20261202-rival';
import { Lane, MINION_CFG } from './Minions.js?v=20261203-bush-tactics';
import { CANNON_RADIUS } from './Bilgewater.js?v=20261203-bush-wave-defense';
import { SUMMONER_RANGE } from './AbilityRange.js?v=20261203-bush-mastery';
import { YasuoCombos } from './YasuoCombos.js?v=20261203-bush-combos4';
import { RivalCombat } from './RivalCombat.js?v=20261203-bush-roadmap-wave2';

const PAD = 52;
const YASUO_RESPONSE = { react: .04, acc: .99, aggr: .88, retreat: .20, dive: .36 };
const lerp = (a, b, t) => ({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t });
const styles = [
    { watch: .95, risk: .055, emote: 2, playerKill: ['Bạn dồn hết chiêu vào khoảng không rồi.', 'Mình vẫn còn giữ tốc biến đấy.'],
        greetFight: ['Thử quét mình ra khỏi cầu xem.'], punish: ['Chiêu vừa hụt là tới lượt mình.'] },
    { watch: 1.15, risk: -.015, emote: 1, playerKill: ['Bạn farm bảng đếm số nhanh thật.', 'Lần sau nhớ nhìn đợt lính.'],
        greetFight: ['Bạn đánh trước đi, mình xem hướng.'], punish: ['Một nhịp là đủ.'] },
    { watch: .84, risk: .10, emote: 4, playerKill: ['Lính mở đường hộ mình rồi. Cảm ơn nhé!', 'Mình giữ lại một chiêu cho lần sau.'],
        greetFight: ['Đứng cạnh lính là cho mình mượn đường đấy.'], punish: ['Mình thấy khoảng trống đó rồi.'] },
];

/** Chiến thuật, trang bị và tính cách dành riêng cho bot hide on bush. */
export const HideOnBush = {
    build: ['3184', '3006', '3046', '3031', '3072', '6333'],
    personality: {
        chance: .57, emote: 2, start: ['gl hf', 'Gặp ở giữa cầu.'], kill: ['Chờ đợt lính.', 'Đẩy được.'],
        death: ['Pha đó hay. Lần sau mình sẽ đổi góc.', 'Bạn bắt đúng lúc mình hết đường lướt.'], reply: ['gl hf', 'gg'],
        revenge: ['Mình nhớ cú vừa rồi. Giờ thì hòa.', 'Lần này mình giữ đường rút.'],
        double: ['Hai người cùng vào một phía. Dễ đoán thật.', 'Một đợt lính, hai người nằm xuống.'],
        challenge: ['Ra giữa cầu rồi nói chuyện tiếp.', 'Mình đợi chiêu của bạn trước.', 'Solo thì để đợt lính đứng xem nhé.'],
        shopReset: ['Bạn giữ cầu hộ nhé, mình vừa ghé shop.', 'Cảm ơn trụ bên bạn, chuyến về shop nhanh thật.', 'Bạn giữ trụ, mình giữ hóa đơn. Lát gặp lại!'],
        prismatic: ['Vừa có lõi hợp kiếm. Thử một nhịp nhé.', 'Lõi này hợp pha lướt qua lính đấy.'],
    },
    recovery: { relicMargin: 650, healthFloor: .27, threatThreshold: .29, dashThreatRange: 510 },

    difficulty(base, champion) {
        const response = champion === 'Yasuo' ? YASUO_RESPONSE : { react: .09, acc: .96, aggr: .82, retreat: .24, dive: .28 };
        return { ...base, name: HIDE_ON_BUSH_LABEL, ...response };
    },

    chooseStyle() { return { ...this.personality, ...pick(styles) }; },

    updateYasuoStyle(b) {
        if (b.champ?.id !== 'Yasuo') return;
        const cautious = b.rivalDeathRun >= 2 || b.deaths >= b.kills + 3;
        const confident = !cautious && (b.rivalStreak >= 2 || b.kills >= b.deaths + 3);
        b.rivalStyle = { ...this.personality, ...styles[cautious ? 1 : confident ? 2 : 0] };
    },

    onKill(brain, b, victim) {
        const now = Game.time;
        const sameStreak = now - (b.rivalLastKill ?? -Infinity) < 9;
        b.rivalStreak = sameStreak ? (b.rivalStreak || 1) + 1 : 1;
        b.rivalLastKill = now;
        b.followUpUntil = now + (b.champ?.id === 'Yasuo' ? clamp(1 + 7 * b.hp / b.maxHp, 2.5, 7.5) : 6.5);
        b.rivalDeathRun = 0;
        this.updateYasuoStyle(b);
        b.nextThink = now;
        b.split = null;
        b.rivalCommit = null;
        b.tradeExit = null;
        const human = victim?.isPlayer || victim?.onlineId;
        if (human && victim.team !== b.team) {
            brain.W.fx({ type: 'mastery7', x: b.x, y: b.y, team: b.team,
                unit: b, playerKill: Boolean(victim.isPlayer), owner: victim.onlineId });
            b.rivalEmote = b.rivalStreak >= 2 ? 4 : b.rivalStyle?.emote || 2;
        }
        const event = b.rivalStreak >= 2 ? 'double' : human && b.rivalNemesis === victim ? 'revenge' : human ? 'playerKill' : 'kill';
        if (b.rivalNemesis === victim) b.rivalNemesis = null;
        brain.rivalSay(b, event, Boolean(human));
    },

    cancelEngage(b) {
        b.baitUntil = 0;
        b.rivalCommit = null;
        b.rivalDashPlan = null;
    },

    onDeath(b, killer) {
        if (killer) {
            b.rivalNemesis = killer;
            b.rivalDeathRun = (b.rivalDeathRun || 0) + 1;
            b.rivalStreak = 0;
            this.updateYasuoStyle(b);
        }
        b.evade = null;
        b.yasuoCombo = null;
        b.rivalUltFollow = null;
        b.eqIntent = null;
        b.rivalDashPlan = null;
        b.snowDash = null;
        b.snowMark = null;
        b.probe = null;
        b.tradeExit = null;
        b.rivalEmote = null;
        b.leeInsec = null;
    },

    reset(b) {
        this.cancelEngage(b);
        this.onDeath(b);
        b.tradeMove = null;
        b.rivalCombat = new WeakMap();
        b.rivalContacts = new Map();
        b.cannonUsed = false;
        b.cannonEntryUntil = 0;
        b.split = null;
        b.wavePost = null;
        b.followUpUntil = 0;
        b.rivalLastKill = -Infinity;
        b.rivalStreak = 0;
        b.motion = new WeakMap();
    },

    beforeFight(brain, b, foes, allies, minions, front) {
        return this.towerCounter(brain, b, foes) || this.probeBush(brain, b, foes) || this.probeOpponent(brain, b, foes) ||
            this.exitTrade(brain, b, foes) || this.punishCast(brain, b, foes) ||
            this.snowball(brain, b, null, foes) ||
            this.harvestBeforeFight(brain, b, foes) || this.splitFight(brain, b, foes, allies, minions) ||
            this.opening(brain, b, foes, front);
    },

    probeBush(brain, b, foes) {
        const kit = b.kit;
        const tornado = kit.qStacks >= 2, Q = YasuoRules.Q;
        if (!b.rivalContacts?.size || !b.ranks.Q || kit.a.cdLeft('Q') > 0 ||
            foes.some(foe => dist(b, foe) < 630)) return false;
        const reach = tornado ? Q.q3Range - 50 : Q.range - 20;
        for (const [unit, point] of b.rivalContacts) {
            if (Game.time - point.time > .5 || foes.includes(unit) || brain.W.visibleTo(point, b.team) ||
                !Nav.brushAt(point.x, point.y) || dist(b, point) > reach || brain.W.underEnemyTurret(point, b.team)) continue;
            b.target = b.dest = null;
            b.aimPt = point;
            b.mode = 'check-brush';
            kit.cast('Q');
            return true;
        }
        return false;
    },

    execute(brain, b, foes) {
        const K = b.kit, Q = YasuoRules.Q, E = YasuoRules.E;
        if (K.id !== 'Yasuo' || K.locked() || brain.W.underEnemyTurret(b, b.team)) return false;
        const tornado = K.qStacks >= 2;
        const qReady = b.ranks.Q && K.a.cdLeft('Q') <= 0;
        const eReady = b.ranks.E && K.a.cdLeft('E') <= 0;
        if (!qReady && !eReady) return false;
        const candidates = foes.filter(e => e.alive && !Mayhem.isInvulnerable(e) && !Mayhem.isUntargetable(e) &&
            brain.W.visibleTo(e, b.team) && Mayhem.sameRealm(b, e)).sort((a, c) => a.hp + this.shield(a) - c.hp - this.shield(c));
        for (const target of candidates) {
            const length = dist(b, target), hp = target.hp + this.shield(target), crit = b.s.crit >= 100;
            const received = 100 / (100 + Math.max(0, Stats.armorAfterPen(target.armor, target.bonusArmor || 0, b.s,
                crit && K.rBuffUntil > Game.time ? YasuoRules.R.bonusArmorPen : 0)));
            const qDamage = YasuoRules.qDamage(b.ranks.Q, b.s, crit) * received;
            const aimed = qReady && hp * 1.03 <= qDamage && this.qLine(b, [target], tornado);
            if (aimed?.hits) {
                b.aimPt = aimed.aim;
                b.target = target;
                b.mode = 'yasuo-finish';
                K.cast('Q');
                return true;
            }
            if (!eReady || length < 1 || length > E.range + target.r || K.eMarks.get(target)?.until > Game.time ||
                brain.W.underEnemyTurret(target, b.team)) continue;
            const eDamage = YasuoRules.eDamage(b.ranks.E, b.s, K.activeEStacks()) *
                100 / (100 + Math.max(0, Stats.mrAfterPen(target.mr, b.s, target)));
            const point = Nav.dashEnd(b.pos, { x: b.x + (target.x - b.x) * E.dash / length,
                y: b.y + (target.y - b.y) * E.dash / length }, E.dash);
            const contact = dist(b, point) / (E.speed + E.msRatio * b.s.ms);
            const eq = b.ranks.Q > 0 && K.a.cdLeft('Q') <= E.qRefund &&
                dist(point, this.predict(b, target, contact)) < Q.eqRadius + target.r - 15;
            const needsQ = hp * 1.03 > eDamage;
            if (needsQ && (!eq || hp * 1.03 > eDamage + qDamage)) continue;
            if (!brain.safeHealStep(b, b.pos, point) || !this.safeEngageLanding(brain, b, point, target, foes)) continue;
            if (!brain.dashToward(b, [target], point, end => dist(point, end) < 10, -Infinity)) continue;
            if (needsQ) {
                b.queueQ = true;
                b.eqIntent = { dash: K.dash, target };
            }
            b.mode = 'yasuo-finish';
            return true;
        }
        return false;
    },

    observed(b, foe) {
        const memory = b.motion.get(foe);
        const now = Game.time;
        if (!memory || now - memory.time > .38) return false;
        if (b.champ?.id === 'Yasuo') {
            return foe.airUntil > now || memory.punishUntil > now ||
                now - memory.seenSince >= clamp((b.rivalStyle?.watch ?? 1) * .55, .40, .65);
        }
        return now - memory.seenSince >= (b.rivalStyle?.watch ?? 1);
    },

    openingTarget(brain, b, foes, allies) {
        if (!foes.length) return null;
        const now = Game.time, K = b.kit;
        const ownHp = b.hp + this.shield(b) + (b.mp >= b.s.mp - 1 ? YasuoRules.shield(b.level, b.s.shielding) * .72 : 0);
        const readyQ = b.ranks.Q && K.a.cdLeft('Q') <= .48;
        const wave = Lane.list.filter(m => m.alive && dist(m, b) < 880);
        let pick = null, best = .11;
        for (const foe of foes) {
            const distance = dist(b, foe);
            if (distance > 890 || !this.observed(b, foe) || brain.W.underEnemyTurret(foe, b.team)) continue;
            const hp = foe.hp + this.shield(foe);
            const danger = foes.reduce((sum, other) => {
                if (other === foe || other.airUntil > now + .3) return sum;
                const gap = Math.max(dist(b, other) * .8, Math.min(dist(foe, other), dist(b, other) + 150));
                const delayed = b.motion.get(other)?.activeCast && dist(b, other) > 415 ? .75 : 1;
                return sum + Math.max(0, 1 - Math.max(0, gap - 240) / 650) * (other.hp / other.maxHp < .25 ? .22 : .43) * delayed;
            }, 0);
            const help = allies.some(a => a.hp > a.maxHp * .36 && dist(a, foe) < 570) ? .20 : 0;
            const waveEdge = clamp(wave.reduce((value, m) => {
                if (dist(m, foe) > 540) return value;
                const weight = m.type === 'siege' || m.type === 'super' ? .065 : .026;
                return value + (m.team === b.team ? 1 : -1) * weight * m.hp / m.maxHp;
            }, 0), -.17, .17);
            const turret = brain.W.structures.some(t => t.alive && t.team === b.team && t.kind === 'turret' &&
                (t.tgt === foe || foe.isPlayer && t.tgt === 'me')) ? .21 : 0;
            const exposed = b.motion.get(foe)?.punishUntil > now || foe.airUntil > now + .15 || RivalCombat.opening(b, foe);
            const reach = readyQ ? (K.qStacks >= 2 ? YasuoRules.Q.q3Range - 55 : YasuoRules.Q.range + foe.r * .4) : b.s.range + foe.r + 45;
            const finish = distance <= reach + 60 && this.finishDamage(b, foe) >= hp * 1.08;
            const continueFight = this.isCommitted(b, foe) && distance < 630;
            const follow = b.followUpUntil > now && foes.length === 1 && b.hp > b.maxHp * .36;
            if ((b.hp < b.maxHp * .36 && !finish && !turret) || (danger > .28 && !finish && !exposed && help + turret + waveEdge < .13)) continue;
            const score = ownHp / b.maxHp - hp / foe.maxHp + (b.level - (foe.lvl ?? foe.level ?? b.level)) * .04 + help + turret + waveEdge - danger +
                (finish ? .45 : 0) + (readyQ ? .085 : 0) + (exposed ? .15 : 0) + (continueFight ? .08 : 0) - Math.max(0, distance - 370) / 2550;
            const total = score + (follow ? .11 : 0);
            if (total > best) { pick = foe; best = total; }
        }
        return pick;
    },

    isolatedTarget(brain, b, foes, allies) {
        if (b.kit.id !== 'Yasuo' || allies.some(ally => ally.hp > ally.maxHp * .42 && dist(ally, b) < 630)) return null;
        const rivals = foes.filter(unit => dist(b, unit) < 1050);
        if (rivals.length !== 2) return null;
        const now = Game.time, kit = b.kit;
        const hasFlow = b.mp >= b.s.mp - 1 || this.shield(b) > b.maxHp * .06;
        const qReady = b.ranks.Q && kit.a.cdLeft('Q') <= YasuoRules.E.qRefund;
        const dashReady = b.ranks.E && kit.a.cdLeft('E') <= .12;
        let pick = null, best = 0;
        for (const [target, guard] of [rivals, [rivals[1], rivals[0]]]) {
            if (b.blockedUntil > now && b.blockedTarget === target || !this.canCommit(brain, b, target, rivals)) continue;
            const gap = dist(b, target);
            const mark = b.motion.get(guard);
            const delayed = guard.airUntil > now + .30 || (mark?.activeCast && dist(b, guard) > 470);
            const guardBuffer = Math.max(delayed ? 425 : 540, this.attackRange(guard) + (guard.r || 65) + (delayed ? 35 : 145));
            if (dist(b, guard) < guardBuffer || dist(target, guard) < guardBuffer ||
                gap > (dashReady && qReady ? 590 : YasuoRules.Q.range + target.r * .35)) continue;
            const relativeHp = b.hp / b.maxHp - (target.hp + this.shield(target)) / target.maxHp;
            const exposed = b.motion.get(target)?.punishUntil > now || target.airUntil > now + .18;
            if (!qReady || (!hasFlow && !exposed && relativeHp < .20)) continue;
            const score = relativeHp + (hasFlow ? .17 : 0) + (exposed ? .14 : 0) +
                (kit.qStacks >= 2 ? .13 : 0) + (this.isCommitted(b, target) ? .12 : 0) - gap / 3200;
            if (score > best) { pick = target; best = score; }
        }
        return pick;
    },

    canCommit(brain, b, target, foes, { requireOpening = false } = {}) {
        const W = brain.W;
        if (!target?.alive || !this.observed(b, target) || !W.visibleTo(target, b.team) ||
            !Mayhem.sameRealm(b, target) || W.underEnemyTurret(target, b.team) ||
            Mayhem.isUntargetable(target) || Mayhem.isInvulnerable(target)) return false;
        const hp = b.hp / b.maxHp;
        const foeHp = (target.hp + this.shield(target)) / target.maxHp;
        const neighbors = foes.filter(e => e !== target && dist(e, target) < 640).length;
        const support = brain.champsOf(b.team).filter(a => a !== b && a.hp > a.maxHp * .4 && dist(a, target) < 640).length;
        const poised = (b.kit.id === 'Yasuo' && b.mp >= b.s.mp - 1) || this.shield(b) > b.maxHp * .06;
        const targetState = target.isPlayer ? Game.st : target;
        const opening = RivalCombat.opening(b, target) || b.motion.get(target)?.punishUntil > Game.time || this.isCommitted(b, target) || target.airUntil > Game.time ||
            targetState.stunUntil > Game.time + .18 || targetState.rootUntil > Game.time + .28;
        const finish = this.finishDamage(b, target) >= target.hp + this.shield(target);
        if (hp < .38 || neighbors >= support + 2 && !poised) return false;
        const milestone = level => Number(level >= 6) + Number(level >= 11) + Number(level >= 16);
        const completedItems = unit => (unit.items || []).filter(id => Data.items[id]?.gold?.total >= 2200).length;
        const powerGap = (milestone(b.level) - milestone(target.level ?? b.level)) * .045 +
            clamp(completedItems(b) - completedItems(targetState), -2, 2) * .07;
        const momentum = b.rivalAugmentMomentum > Game.time && hp >= .62 && neighbors <= support + 1 ? .08 : 0;
        const armorWindow = b.kit.rBuffUntil > Game.time && b.s.crit >= 50 && target.bonusArmor >= 35 ? .07 : 0;
        const edge = hp - foeHp + (support - neighbors) * .15 + (poised ? .09 : 0) +
            (opening ? .19 : 0) + (finish ? .22 : 0) + (b.rivalStyle?.risk || 0) + powerGap + momentum + armorWindow;
        if (requireOpening && !opening && !finish && !(neighbors === 0 && poised && hp - foeHp >= .19)) return false;
        return edge >= (requireOpening ? .09 : -.045);
    },

    canUlt(brain, b, target, foes, grouped) {
        if (target.airUntil - Game.time < .08 || !this.observed(b, target) ||
            brain.W.underEnemyTurret(target, b.team)) return false;
        if (grouped > 1 && b.hp > b.maxHp * .32) return true;
        if (!this.canCommit(brain, b, target, foes)) return false;
        return grouped > 1 || dist(target, b) < 650 || this.finishDamage(b, target) > target.hp + this.shield(target) ||
            brain.champsOf(b.team).some(ally => ally !== b && dist(ally, target) < 480 && ally.hp > ally.maxHp * .42);
    },

    safeEngageLanding(brain, b, point, target, foes, exit) {
        if (!this.safe(brain, b, point)) return false;
        const guards = foes.filter(e => e !== target && dist(e, point) < 460 && !(b.motion.get(e)?.punishUntil > Game.time));
        if (!guards.length || (this.isCommitted(b, target) && guards.length === 1)) return true;
        if (exit && dist(exit, point) < YasuoRules.E.range + exit.r - 24 && guards.length < 3) return true;
        return brain.champsOf(b.team).some(a => a !== b && a.hp > a.maxHp * .48 && dist(a, point) < 420);
    },

    probeOpponent(brain, b, foes) {
        const foe = foes.filter(e => dist(b, e) < 1050 && !this.observed(b, e))
            .sort((a, c) => dist(a, b) - dist(c, b))[0];
        if (!foe) {
            b.probe = null;
            return false;
        }
        if (dist(b, foe) < 390) return false;
        const seenSince = b.motion.get(foe)?.seenSince;
        if (b.probe?.target === foe && b.probe.seenSince === seenSince) {
            return this.orders(b, 'read-opponent', b.probe.point);
        }
        const side = b.avoidSide || Math.sign(b.wing) || 1;
        const back = Math.atan2(b.y - foe.y, b.x - foe.x);
        const reach = Math.max(465, Math.min(dist(foe, b) - 65, (foe.s?.range || 350) + 225));
        for (const turn of [.52 * side, -.52 * side, 0]) {
            const point = { x: foe.x + Math.cos(back + turn) * reach, y: foe.y + Math.sin(back + turn) * reach };
            if (!this.safe(brain, b, point) || !Nav.walkSegment(b.pos, point, PAD, brain.W.structures)) continue;
            b.probe = { target: foe, seenSince, point };
            if (b.team !== 'order' && foe.isPlayer && !b.rivalGreeted) {
                b.rivalGreeted = true;
                brain.rivalSay(b, 'greetFight');
            }
            return this.orders(b, 'read-opponent', point);
        }
        return false;
    },

    punishCast(brain, b, foes) {
        const K = b.kit, now = Game.time;
        const candidate = foes.find(e => (RivalCombat.opening(b, e) || b.motion.get(e)?.punishUntil > now ||
            RivalCombat.recentlyCast(e, brain.W, now)) && this.canCommit(brain, b, e, foes));
        if (!candidate) return false;
        if (!this.isCommitted(b, candidate)) {
            b.rivalCommit = { target: candidate, until: now + .85 };
            if (candidate.isPlayer) brain.rivalSay(b, 'punish');
        }
        if (!b.ranks.Q || K.a.cdLeft('Q') > 0) return false;
        const tornado = K.qStacks >= 2;
        if (dist(b, candidate) > (tornado ? YasuoRules.Q.q3Range - 55 : YasuoRules.Q.range + candidate.r * .35)) return false;
        const aim = this.qLine(b, [candidate, ...foes.filter(u => u !== candidate)], tornado);
        if (!aim?.hits) return false;
        b.aimPt = aim.aim;
        K.cast('Q');
        return true;
    },

    exitTrade(brain, b, foes) {
        const exit = b.tradeExit;
        if (!exit || exit.until <= Game.time || !exit.unit.alive || !foes.some(e => dist(e, b) < 780)) return false;
        if (b.kit.a.cdLeft('E') > 0 || b.kit.eMarks.get(exit.unit)?.until > Game.time ||
            (b.hp > b.maxHp * .72 && Game.time < exit.readyAt)) return false;
        const toward = this.offset(brain, b, b.pos, -430, 0);
        const end = brain.dashToward(b, [exit.unit], toward, p => this.safe(brain, b, p) &&
            brain.safeRetreatPath(b, p, foes, 305), 62);
        if (!end) return false;
        b.tradeExit = null;
        b.target = null;
        b.dest = toward;
        b.mode = 'trade-exit';
        return true;
    },

    coverRetreat(brain, b, foes) {
        const K = b.kit, now = Game.time;
        if (K.id !== 'Yasuo' || !b.dest) return false;
        const near = foes.filter(e => dist(e, b) < 710);
        if (!near.length) return false;
        const W = brain.W;
        const danger = near.filter(e => dist(e, b) < 415 && e.airUntil <= now);
        const health = b.hp + this.shield(b);
        const threatened = danger.some(e => dist(e, b) <= (e.s?.range || 175) + (e.r || 65) + 185);
        const damage = danger.reduce((sum, e) => sum + (e.ad || e.s?.ad || 60), 0);
        if (threatened && health < damage * 1.55 && health < b.maxHp * .29 &&
            now - (b.threatHitAt ?? -Infinity) < 1 && this.flashReady(b)) {
            const angle = Math.atan2(b.dest.y - b.y, b.dest.x - b.x);
            const before = Math.min(...near.map(e => dist(e, b)));
            const distance = SUMMONER_RANGE.SummonerFlash - 8;
            for (const turn of [0, .42, -.42, .85, -.85]) {
                const p = { x: b.x + Math.cos(angle + turn) * distance, y: b.y + Math.sin(angle + turn) * distance };
                if (this.safe(brain, b, p) && near.every(e => dist(e, p) > before + 185)) {
                    b.mode = 'escape-flash';
                    return this.flash(brain, b, p);
                }
            }
        }

        if (b.ranks.R && K.a.cdLeft('R') <= 0 && b.hp > b.maxHp * .30) {
            const lifted = near.filter(e => e.airUntil > now + .15 && !W.underEnemyTurret(e, b.team) && this.observed(b, e));
            const inCover = e => W.structures.some(t => t.kind === 'turret' && t.team === b.team && t.alive &&
                !t.isFountain && dist(t, e) < MINION_CFG.turretRange + e.r - 65);
            const counter = lifted.find(e => lifted.some(o => o !== e && dist(o, e) < YasuoRules.R.radius) ||
                (inCover(e) && this.finishDamage(b, e) > e.hp + this.shield(e)));
            if (counter) {
                b.aimPt = counter;
                b.mode = 'retreat-counter';
                K.cast('R');
                return true;
            }
        }
        if (!b.ranks.Q || K.a.cdLeft('Q') > 0) return false;
        const tornado = K.qStacks >= 2;
        // A knock-up buys distance; a normal thrust is for pursuers already in melee reach.
        const pursuers = tornado ? near : danger.filter(e => dist(b, e) < 335);
        const shot = this.qLine(b, pursuers, tornado);
        if (!shot?.hits) return false;
        b.aimPt = shot.aim;
        b.mode = 'retreat-counter';
        K.cast('Q');
        return true;
    },

    attackRange(foe) {
        return (foe.isPlayer ? Game.s.range : foe.s?.range) ?? foe.champ?.stats.attackrange ?? 175;
    },

    pokeReach(b, foe) {
        const range = this.attackRange(foe);
        return range + b.r + (range > 300 ? 180 : 115);
    },

    underPoke(b, foes) {
        const hasRecentRangedHit = Game.time - (b.rangedHitAt ?? -Infinity) < 3;
        if (hasRecentRangedHit && b.hp < b.maxHp * .64) return true;
        return foes.some(foe => b.hp < b.maxHp * (this.attackRange(foe) > 300 ? .54 : .39) &&
            dist(b, foe) < this.pokeReach(b, foe)) ||
            (b.hp < b.maxHp * .39 && Game.time - (b.championHitAt ?? -Infinity) < 2.4);
    },

    pokeExit(brain, b, foes, state) {
        const { structures } = brain.W;
        const clearance = point => Math.min(1400, ...foes.map(foe => dist(point, foe) - this.pokeReach(b, foe)));
        const current = clearance(b);
        const blocked = state.blockedUntil > Game.time ? state.blocked : null;
        const usable = point => (!blocked || dist(point, blocked) > 120) &&
            !brain.W.underEnemyTurret(point, b.team) && Nav.clearStep(point, PAD, structures);
        const plan = state.plan;
        if (plan?.kind === 'poke-exit' && dist(b, plan.point) > 110 && clearance(plan.point) >= current && usable(plan.point)) return plan;

        const side = b.avoidSide || Math.sign(b.wing) || 1;
        let point = null, best = -Infinity;
        for (const back of [540, 850, -140]) for (const width of [0, 260 * side, -260 * side, 490 * side, -490 * side]) {
            const candidate = this.offset(brain, b, b, -back, width);
            if (!usable(candidate)) continue;
            const margin = clearance(candidate);
            if (margin < current + 90 && margin < 250) continue;
            const direct = Nav.walkSegment(b.pos, candidate, PAD, structures);
            const brush = Nav.brushAt(candidate.x, candidate.y);
            const breaksSight = brush && foes.every(foe => Nav.brushAt(foe.x, foe.y) !== brush);
            const score = Math.min(margin, 340) - dist(b, candidate) * .25 - (direct ? 0 : 220) +
                (breaksSight && margin > 40 ? 58 : 0);
            if (score > best) { point = candidate; best = score; }
        }
        return point && { kind: 'poke-exit', point };
    },

    canFollowUp(b, hpPct, foes) {
        return b.followUpUntil > Game.time && hpPct >= .38 && foes.length === 1;
    },

    isCommitted(b, target) {
        return b.rivalCommit?.until > Game.time && b.rivalCommit.target === target;
    },

    targetPriority(b, target, foes) {
        return this.exposeScore(b, target, foes) + (this.isCommitted(b, target) ? 310 : 0);
    },

    dodge(brain, b, foes) {
        const K = b.kit;
        if (K.windup?.basic && K.windup.at - Game.time <= ATTACK_COMMIT_WINDOW) return false;
        if (!this.sidestep(brain, b, foes)) return false;
        K.cancelBasicAttack();
        return true;
    },

    bait(brain, b, target, distance, localBalance, underTurret) {
        const now = Game.time;
        if (distance <= 425 || distance >= 610 || localBalance < 0 || b.baitReadyAt > now || underTurret(b)) return false;
        const kit = target.isPlayer ? brain.W.kit : target.kit;
        const observedQ = b.motion.get(target)?.lastQ ?? -Infinity;
        if (!kit || now - observedQ <= 2 || kit.qStacks >= 2 || kit.windup) return false;
        const dx = (b.x - target.x) / distance, dy = (b.y - target.y) / distance;
        const side = b.avoidSide || Math.sign(b.wing) || 1;
        const spot = { x: target.x + dx * 510 - dy * side * 115, y: target.y + dy * 510 + dx * side * 115 };
        b.baitReadyAt = now + 4.5 + Math.random() * 2;
        if (underTurret(spot) || !Nav.walkSegment(b.pos, spot, PAD, brain.W.structures)) return false;
        b.baitUntil = now + .48;
        return this.orders(b, 'bait', spot);
    },

    startAirblade(brain, b, target, minions) {
        return !b.yasuoCombo && YasuoCombos.airblade(brain, this, b, target, minions);
    },

    lastBreath(brain, b, target) {
        return YasuoCombos.lastBreath(brain, b, target);
    },

    afterLastBreath(brain, b, foes) {
        const follow = b.rivalUltFollow;
        if (!follow) return false;
        const { target, until } = follow, kit = b.kit;
        if (Game.time >= until || !foes.includes(target) || !this.canCommit(brain, b, target, foes)) {
            b.rivalUltFollow = null;
            return false;
        }
        if (!this.safe(brain, b, b.pos) || kit.locked()) return false;
        const length = dist(b, target);
        if (!follow.attacked && length <= b.s.range + target.r + 12 && Game.time >= b.lastAttack + 1 / b.s.as) {
            kit.autoAttack(target);
            if (kit.windup?.basic) { follow.attacked = true; return true; }
        }
        const q = this.qLine(b, [target], kit.qStacks >= 2);
        if (!b.ranks.Q || kit.a.cdLeft('Q') > 0 || !q?.hits) return false;
        b.target = target;
        b.dest = null;
        b.aimPt = q.aim;
        kit.cast('Q');
        b.rivalUltFollow = null;
        return true;
    },

    skillshotThreat(brain, b, foes) {
        let best = null;
        const scan = (shot, delay, speed, blockable) => {
            const { vx, vy, range, halfWidth } = shot;
            if (!Number.isFinite(vx) || !Number.isFinite(vy) || !(range > 0)) return;
            const dx = b.x - shot.x, dy = b.y - shot.y;
            const along = dx * vx + dy * vy;
            const across = dx * -vy + dy * vx;
            const clearance = halfWidth + b.r;
            if (along < -23 || along > range + b.r || Math.abs(across) >= clearance) return;
            const time = delay + Math.max(0, along - b.r) / speed;
            if (time < .04 || time > .52 || (best && time >= best.time)) return;
            best = { time, across, clearance, nx: -vy, ny: vx, blockable, source: { x: shot.x, y: shot.y } };
        };
        for (const foe of foes) {
            const kit = foe.isPlayer ? brain.W.kit : foe.kit;
            const cast = kit?.windup;
            if (cast?.skillshot && cast.at > Game.time) {
                scan(cast.skillshot, cast.at - Game.time, cast.skillshot.speed, Number.isFinite(cast.skillshot.speed));
            }
            const dash = kit?.dash;
            if (dash?.eq) {
                const time = dash.dur - dash.t;
                const distance = dist(b, dash.to);
                const clearance = YasuoRules.Q.eqRadius + b.r;
                if (distance < clearance && time > .04 && time <= .52 && (!best || time < best.time)) {
                    best = { time, across: distance, clearance, circle: true,
                        nx: distance ? (b.x - dash.to.x) / distance : 1, ny: distance ? (b.y - dash.to.y) / distance : 0 };
                }
            }
            for (const t of kit?.tornadoes || []) {
                if (t.hit.has(b) || !brain.W.visibleTo(t, b.team)) continue;
                scan({ x: t.x, y: t.y, vx: t.dir.x, vy: t.dir.y, range: t.left, halfWidth: YasuoRules.Q.q3Width / 2 }, 0, YasuoRules.Q.q3Speed, true);
            }
        }
        for (const shot of brain.W.projectiles) {
            if (shot.team !== b.team && !shot.target && (shot.x - b.x) ** 2 + (shot.y - b.y) ** 2 < 1800 ** 2 &&
                brain.W.visibleTo(shot, b.team)) {
                scan({ ...shot, halfWidth: shot.size || 25 }, 0, shot.speed || 1200, shot.blockable !== false);
            }
        }
        return best;
    },

    sidestep(brain, b, foes) {
        if (b.evade?.until > Game.time) return true;
        b.evade = null;
        const threat = this.skillshotThreat(brain, b, foes);
        if (!threat) return false;
        const { time, across, clearance, nx, ny, circle } = threat;
        const side = Math.sign(across) || b.avoidSide || 1;
        const speed = b.s.ms * (b.slowUntil > Game.time ? .4 : 1);
        const structures = brain.W.structures, bodies = Nav.bodies();
        const points = (circle ? [1] : [side, -side]).map(turn => {
            const length = clearance - across * turn + 14;
            return { length, x: b.x + nx * turn * length, y: b.y + ny * turn * length };
        });
        const safe = point => Nav.clearStep(point, PAD, structures) && !brain.W.underEnemyTurret(point, b.team);
        const walk = points.find(p => p.length <= speed * (time - .035) && safe(p) &&
            Nav.walkSegment(b.pos, p, PAD, structures) && Nav.clearMinionStep(b.pos, p, bodies) &&
            !bodies.some(body => body.u !== b && !body.u.isMinion && dist(body, p) < Nav.bodyClearance(PAD, body.r)));
        if (walk) {
            b.evade = { to: walk, until: Game.time + time + .12 };
            b.route = null;
            return true;
        }
        const E = YasuoRules.E;
        if (time > .20 && b.ranks.E && b.kit.a.cdLeft('E') <= 0) {
            const step = Math.min(1, time * (E.speed + E.msRatio * b.s.ms) / E.dash);
            const landing = end => {
                const progress = ((end.x - b.x) * nx + (end.y - b.y) * ny) * step;
                return safe(end) && (circle ? across + progress : Math.abs(across + progress)) > clearance + 16;
            };
            const enemies = brain.enemiesOf(b).filter(e => brain.W.visibleTo(e, b.team) && dist(b, e) <= E.range + e.r);
            if (brain.dashToward(b, enemies, points[0], landing, -Infinity)) return true;
        }
        if (threat.blockable && time <= .28 && this.windwall(b, threat.source)) return true;
        if (b.hp > b.maxHp * .34 || !this.flashReady(b)) return false;
        const flash = points.find(p => p.length <= SUMMONER_RANGE.SummonerFlash && safe(p));
        if (!flash) return false;
        return this.flash(brain, b, flash);
    },

    flashReady(b) {
        return b.sums?.[0] === 'SummonerFlash' && b.kit?.a?.cdLeft?.('D') <= 0 &&
            !Mayhem.activeSpellForSlot(b, 0);
    },

    windwall(b, source) {
        const kit = b.kit;
        if (kit?.id !== 'Yasuo' || !b.ranks.W || kit.a.cdLeft('W') > 0 || kit.busy() ||
            !Number.isFinite(source?.x) || !Number.isFinite(source?.y) || Mayhem.isInvulnerable(b)) return false;
        b.aimPt = source;
        kit.cast('W');
        return kit.a.cdLeft('W') > 0;
    },

    flash(brain, b, point) {
        if (!this.flashReady(b) || !this.safe(brain, b, point) || dist(b, point) > SUMMONER_RANGE.SummonerFlash + 1) return false;
        const from = { ...b.pos };
        b.pos = { x: point.x, y: point.y };
        b.kit.onFlash(from);
        Mayhem.onMobility(b, from, b.pos);
        b.kit.a.startCd('D', Data.summonerByKey(b.sums[0])?.cooldown?.[0] ?? 300);
        brain.W.gameSound('SummonerFlash', from, b.team);
        for (const point of [from, b.pos]) brain.W.fx({ type: 'flash', x: point.x, y: point.y, dur: .4, color: '#fff6b0' });
        b.route = null;
        return true;
    },

    updateSnowDash(brain, b, dt, airborne) {
        const dash = b.snowDash;
        const u = Math.min(1, (Game.time - dash.start) / dash.duration);
        if (!airborne) {
            b.pos = { x: dash.from.x + (dash.point.x - dash.from.x) * u, y: dash.from.y + (dash.point.y - dash.from.y) * u };
            b.facing = Math.atan2(dash.point.y - dash.from.y, dash.point.x - dash.from.x);
        }
        b.kit.update(dt);
        b.kit.syncPosition(dt, !airborne && u < 1);
        if (airborne || u >= 1) {
            if (dist(dash.from, b.pos) > 1) Mayhem.onMobility(b, dash.from, b.pos);
            b.snowDash = null;
            b.nextThink = Game.time;
            if (!airborne && dash.target.alive && brain.W.visibleTo(dash.target, b.team)) b.target = dash.target;
        }
    },

    tradePosition(brain, b, target, reach, closing) {
        const remaining = b.lastAttack + 1 / b.s.as - Game.time;
        if (remaining <= .09) return null;
        const cached = b.tradeMove;
        if (cached?.target === target && cached.closing === closing && cached.until > Game.time &&
            !b.motion.get(target)?.blinked && dist(cached.anchor, target) < 65 && dist(cached.point, b) > 18) return cached.point;
        const distance = dist(b, target) || 1;
        const dx = (b.x - target.x) / distance, dy = (b.y - target.y) / distance;
        const observed = b.motion.get(target);
        const horizon = Math.min(remaining, .37);
        const anchor = this.predict(b, target, horizon);
        const cover = brain.champsOf(target.team).filter(e => e !== target && dist(e, b) < 620 && brain.W.visibleTo(e, b.team));
        const dangerous = cover.some(e => dist(e, b) < 445 && !(e.airUntil > Game.time + .2)) ||
            (b.hp + this.shield(b)) / b.maxHp + .18 < target.hp / target.maxHp;
        const escaping = dx * (observed?.vx || 0) + dy * (observed?.vy || 0) < -95;
        const retreat = dangerous && (!closing || cover.length > 0);
        const radius = reach + (retreat ? Math.min(75, remaining * b.s.ms * .37) : escaping ? -44 : -22);
        const side = b.avoidSide || Math.sign(b.wing) || 1;
        const turn = Math.min(.75, remaining * b.s.ms / radius * .65);
        const structures = brain.W.structures;
        const minions = Nav.bodies().filter(body => body.u.isMinion && dist(body, b) < 400);
        let point = null, best = -Infinity;
        for (const angle of [0, turn * side, -turn * side]) {
            const p = {
                x: anchor.x + (dx * Math.cos(angle) - dy * Math.sin(angle)) * radius,
                y: anchor.y + (dy * Math.cos(angle) + dx * Math.sin(angle)) * radius,
            };
            const travel = dist(b, p);
            if (travel < 15 || brain.W.underEnemyTurret(p, b.team) || !Nav.walkSegment(b.pos, p, PAD, structures)) continue;
            const clearance = Math.min(510, ...cover.map(e => dist(p, e)));
            const score = clearance * (retreat ? .52 : .14) + Math.abs(angle) * (escaping ? -45 : 58) -
                Math.max(0, travel - remaining * b.s.ms) * 2 - (Nav.clearMinionStep(b.pos, p, minions) ? 0 : 95);
            if (score > best) { best = score; point = p; }
        }
        const targetSpeed = Math.hypot(observed?.vx || 0, observed?.vy || 0);
        if (point) b.tradeMove = { target, closing, anchor: { x: target.x, y: target.y }, point,
            until: Game.time + clamp(65 / Math.max(targetSpeed, 200), .10, .23) };
        return point;
    },

    finishCombo(brain, b) {
        return YasuoCombos.advance(brain, this, b);
    },

    offset(brain, b, point, forward, width) {
        const along = brain.along(point, forward, brain.sign(b));
        const { x, y } = Lane.dir;
        return { x: along.x - y * width, y: along.y + x * width };
    },

    safe(brain, b, p) {
        return Number.isFinite(p?.x) && Number.isFinite(p?.y) && p.x >= 0 && p.y >= 0 && p.x <= MAP_SIZE && p.y <= MAP_SIZE &&
            Nav.clearStep(p, PAD, brain.W.structures) && !brain.W.underEnemyTurret(p, b.team);
    },

    orders(b, mode, point) {
        if (!Number.isFinite(point?.x) || !Number.isFinite(point?.y)) return false;
        b.mode = mode;
        b.target = null;
        b.dest = point;
        return true;
    },

    cannon(brain, b) {
        const bridge = brain.W.bilgewater;
        if (b.cannonUsed || !bridge?.entries.length || b.hp < b.maxHp * .7 || dist(b, b.fountain) > 2100) return false;
        if (b.cannonEntryUntil && Game.time > b.cannonEntryUntil) return false;
        const gate = bridge.botCannon(b);
        if (!gate || dist(b, gate) > 1250) return false;
        if (dist(b, gate) > 480) {
            b.cannonEntryUntil ||= Game.time + 4;
            return this.orders(b, 'cannon-entry', Nav.fix({ x: gate.x, y: gate.y }, PAD));
        }
        const cover = bridge.frontline(gate);
        if (!cover) return false;
        const range = bridge.range(gate, Mayhem.cannonUpgrade(b));
        const foes = brain.champsOf(b.team === 'order' ? 'chaos' : 'order').filter(e => brain.W.visibleTo(e, b.team));
        const allies = brain.champsOf(b.team).filter(a => a !== b);
        const attackLanding = Lane.wave > 1 && foes.some(foe => this.observed(b, foe)) && allies.some(a => dist(a, cover) < 1200);
        const points = [];
        for (const advance of attackLanding ? [160, 390, -145, -410] : [-290, -495, -685]) for (const width of [0, -195, 195, -335, 335]) {
            points.push(this.offset(brain, b, cover, advance, width));
        }
        const predictions = foes.map(e => this.predict(b, e, Math.min(.85, dist(gate, e) / 2800)));
        for (let i = 0; attackLanding && i < predictions.length; i++) {
            points.push(predictions[i]);
            for (let j = i + 1; j < predictions.length; j++) points.push(lerp(predictions[i], predictions[j], .5));
        }
        let best = null, score = -Infinity;
        for (const point of points) {
            const landing = bridge.destination(gate, point, range);
            if (!landing || !this.safe(brain, b, landing)) continue;
            if (!attackLanding && (brain.laneProj(landing) - brain.laneProj(cover)) * brain.sign(b) > -145) continue;
            if (!attackLanding && predictions.some(p => dist(p, landing) < 655)) continue;
            const hits = predictions.filter(p => dist(p, landing) < CANNON_RADIUS + 45).length;
            const nearby = predictions.filter(p => dist(p, landing) < 650).length;
            const help = allies.filter(a => dist(a, landing) < 700).length;
            if (nearby > hits + help || (nearby > 2 && help === 0)) continue;
            const value = dist(gate, landing) / 10 + hits * 145 + help * 40 - (nearby - hits) * 90;
            if (value > score) { best = landing; score = value; }
        }
        if (!best || !bridge.fireBot(b, gate, best)) return false;
        b.cannonUsed = true;
        b.mode = 'cannon-flight';
        return true;
    },

    opening(brain, b, foes, front) {
        if (b.openingDone || foes.some(e => dist(e, b) < 950)) return false;
        if (Lane.enabled && (Lane.wave > 1 || (front && dist(b, front) < 600))) {
            b.openingDone = true;
            return false;
        }
        if (!b.opening) {
            const path = Lane.paths[b.team];
            const middle = lerp(path[0], path[path.length - 1], .5);
            const flank = Math.sign(b.wing) || (b.team === 'order' ? 1 : -1);
            const samples = [];
            for (const forward of [-440, -690, -950]) for (const width of [230 * flank, -230 * flank, 375 * flank, -375 * flank, 0]) {
                const point = this.offset(brain, b, middle, forward, width);
                if (this.safe(brain, b, point)) samples.push(point);
            }
            const shoulder = samples[0];
            if (!shoulder) return false;
            const scout = samples.find(p => Nav.brushAt(p.x, p.y) && dist(p, shoulder) < 590) || shoulder;
            b.opening = { shoulder, scout, wait: 0, turn: 0 };
        }
        const plan = b.opening;
        if (Lane.enabled && (front || Lane.nextWaveAt - Game.time < 5)) {
            const wavePoint = front && (brain.laneProj(front) - brain.laneProj(b)) * brain.sign(b) > 0
                ? this.wavePosition(brain, b, front, foes) : plan.shoulder;
            return this.orders(b, 'meet-wave', wavePoint || plan.shoulder);
        }
        if (dist(b, plan.scout) > 90 && !plan.wait && !plan.turn) return this.orders(b, 'scout', plan.scout);
        if (dist(b, b.dest || b) > 55 && b.mode === 'patrol') return true;
        if (Game.time < plan.wait) return this.orders(b, 'watch', null);
        const charged = b.mp >= b.s.mp - 1;
        const width = (++plan.turn % 2 ? 1 : -1) * (charged ? 105 : 155);
        const patrol = this.offset(brain, b, charged ? plan.scout : plan.shoulder, (plan.turn % 3 - 1) * 100, width);
        plan.wait = Game.time + (charged ? 3.4 : 2.2) + Math.random() * 1.2;
        return this.orders(b, 'patrol', this.safe(brain, b, patrol) ? patrol : plan.scout);
    },

    predict(b, foe, time) {
        const movement = b.motion.get(foe);
        if (foe.airUntil > Game.time || !movement || Game.time - movement.time > .30 || movement.blinked) return foe;
        const curveTime = Math.min(time, .32);
        const curve = .5 * curveTime * curveTime;
        return {
            x: clamp(foe.x + movement.vx * time + (movement.ax || 0) * curve, 0, MAP_SIZE),
            y: clamp(foe.y + movement.vy * time + (movement.ay || 0) * curve, 0, MAP_SIZE),
        };
    },

    wavePosition(brain, b, front, foes) {
        const old = b.wavePost;
        if (old && dist(old.anchor, front) < 185 && foes.every(e => dist(e, old.point) > 425) && this.safe(brain, b, old.point)) return old.point;
        const side = b.avoidSide || Math.sign(b.wing) || 1;
        const points = [225 * side, -225 * side, 105 * side, 0].map(width => this.offset(brain, b, front, -265, width));
        const point = points.find(p => this.safe(brain, b, p) && foes.every(e => dist(e, p) > 425));
        b.wavePost = point ? { point, anchor: { x: front.x, y: front.y } } : null;
        return point;
    },

    finishDamage(b, foe) {
        const K = b.kit;
        const distance = dist(b, foe), critChance = clamp((b.s.crit || 0) / 100, 0, 1);
        const bonusPen = K.id === 'Yasuo' && K.rBuffUntil > Game.time ? YasuoRules.R.bonusArmorPen : 0;
        const physical = (raw, pen = 0) => raw * 100 /
            (100 + Math.max(0, Stats.armorAfterPen(foe.armor || 0, foe.bonusArmor || 0, b.s, pen)));
        const empowered = damage => physical(damage(false)) * (1 - critChance) + physical(damage(true), bonusPen) * critChance;
        let total = distance <= b.s.range + foe.r + 100 ? empowered(crit => b.ad * (crit ? b.s.critDamage : 1)) : 0;
        if (K.id !== 'Yasuo') return total;
        const qRange = K.qStacks >= 2 ? YasuoRules.Q.q3Range : YasuoRules.Q.range;
        if (b.ranks.Q && K.a.cdLeft('Q') < .45 && distance <= qRange + foe.r * .35) {
            total += empowered(crit => YasuoRules.qDamage(b.ranks.Q, b.s, crit));
        }
        if (b.ranks.E && K.a.cdLeft('E') <= 0 && distance <= YasuoRules.E.range + foe.r && !(K.eMarks.get(foe)?.until > Game.time)) {
            total += YasuoRules.eDamage(b.ranks.E, b.s, K.activeEStacks()) *
                100 / (100 + Math.max(0, Stats.mrAfterPen(foe.mr || 0, b.s, foe)));
        }
        if (b.ranks.R && K.a.cdLeft('R') <= 0 && foe.airUntil > Game.time && distance <= YasuoRules.R.range + foe.r) {
            total += physical(YasuoRules.rDamage(b.ranks.R, b.s));
        }
        return total;
    },

    exposeScore(b, foe, foes) {
        const neighbor = Math.min(950, ...foes.filter(e => e !== foe).map(e => dist(e, foe)));
        const open = b.motion.get(foe)?.exposedUntil > Game.time ? 95 : 0;
        const finish = this.finishDamage(b, foe) > foe.hp + this.shield(foe);
        return neighbor * .16 + open + (finish ? 180 : 0);
    },

    shield(unit) {
        return unit.isPlayer ? Game.shieldTotal() : (unit.shield || 0) + (unit.bonusShield || 0);
    },

    harvestBeforeFight(brain, b, foes) {
        if (foes.some(e => dist(e, b) < 635) || (b.hp / b.maxHp > .87 && (foes.length < 2 || b.bonusShield > b.maxHp * .24))) return false;
        const flower = brain.recoveryFlower(b, foes);
        if (!flower || dist(b, flower) > 650) return false;
        b.mode = 'harvest';
        b.target = flower;
        b.dest = null;
        return true;
    },

    pressureAngle(brain, b, foes) {
        const K = b.kit, Q = YasuoRules.Q;
        if (!b.ranks.Q || K.a.cdLeft('Q') > .25 || b.hp / b.maxHp < .46) return null;
        const ready = b.mp >= b.s.mp - 1 || this.shield(b) > 0;
        const first = foes.reduce((a, e) => dist(e, b) < dist(a, b) ? e : a);
        const second = foes.find(e => e !== first);
        const center = dist(first, second) < 350 ? lerp(first, second, .5) : first;
        if (!ready && b.hp / b.maxHp < .78 && !foes.some(e => b.motion.get(e)?.exposedUntil > Game.time)) return null;
        const turn = b.split?.side || Math.sign(b.wing) || 1;
        const from = Math.atan2(b.y - center.y, b.x - center.x);
        const radius = K.qStacks >= 2 ? 510 : Q.range - 73;
        for (const offset of [.42 * turn, -.42 * turn, 0]) {
            const p = { x: center.x + Math.cos(from + offset) * radius, y: center.y + Math.sin(from + offset) * radius };
            if (dist(p, b) > 560 || dist(p, b) < 75 || !this.safe(brain, b, p) || !Nav.walkSegment(b.pos, p, PAD, brain.W.structures)) continue;
            if (foes.every(e => dist(e, p) > 285) && this.safe(brain, b, lerp(b, p, .5))) return { point: p, side: Math.sign(offset) || turn };
        }
        return null;
    },

    towerCounter(brain, b, foes) {
        const W = brain.W, K = b.kit;
        if (b.hp / b.maxHp < .38) return false;
        const victim = W.structures.find(s => s.alive && s.team === b.team && s.kind === 'turret' && !s.isFountain &&
            foes.includes(s.tgt) && dist(s, b) < 820 && dist(s.tgt, b) < 585)?.tgt;
        if (!victim || W.underEnemyTurret(victim, b.team)) return false;
        const length = dist(b, victim);
        const q3 = K.qStacks >= 2;
        if (b.ranks.Q && K.a.cdLeft('Q') <= 0 && length < (q3 ? YasuoRules.Q.q3Range : YasuoRules.Q.range + victim.r * .4)) {
            b.aimPt = this.predict(b, victim, YasuoRules.qCastTime(b.s, q3) + (q3 ? length / YasuoRules.Q.q3Speed : 0));
            K.cast('Q');
            return true;
        }
        if (foes.some(e => e !== victim && dist(e, b) < 350) && b.hp / b.maxHp < .65) return false;
        b.mode = 'tower-counter'; b.target = victim; b.dest = null;
        return true;
    },

    qLine(b, foes, tornado = true, weight = () => 1) {
        const Q = YasuoRules.Q;
        const range = tornado ? Q.q3Range : Q.range;
        const width = tornado ? Q.q3Width : Q.width;
        const castTime = YasuoRules.qCastTime(b.s, tornado);
        const eligible = foes.filter(e => dist(b, e) <= range + (e.r || 60) + 240);
        const points = eligible.map(e => this.predict(b, e, castTime + (tornado ? dist(b, e) / Q.q3Speed : 0)));
        const weights = eligible.map(weight);
        const units = [];
        let best = null;
        for (let i = 0; i < points.length; i++) for (let j = i; j < points.length; j++) {
            if (i !== j && dist(points[i], points[j]) > range * .78 + width) continue;
            const aim = lerp(points[i], points[j], .5);
            const length = dist(b, aim);
            if (length < 1) continue;
            const dx = (aim.x - b.x) / length, dy = (aim.y - b.y) / length;
            units.length = 0;
            let score = 0;
            for (let k = 0; k < points.length; k++) {
                const p = points[k];
                const x = p.x - b.x, y = p.y - b.y;
                const depth = x * dx + y * dy;
                if (depth > 25 && depth < range - 25 && Math.abs(x * dy - y * dx) < width / 2 + (eligible[k].r || 60) - 15) {
                    units.push(eligible[k]);
                    score += weights[k];
                }
            }
            if (!best || score > best.score) best = { aim, hits: units.length, score, units: units.slice() };
        }
        return best;
    },

    splitFight(brain, b, foes, allies, minions) {
        const close = foes.filter(e => dist(b, e) < 940);
        if (close.length < 2 || allies.some(a => dist(b, a) < 630 && a.hp > a.maxHp * .42)) return false;
        const K = b.kit;
        const shield = b.mp >= b.s.mp - 1 || this.shield(b) > 0;
        const now = Game.time;
        const qReady = b.ranks.Q && K.a.cdLeft('Q') <= 0;
        const tornado = K.qStacks >= 2;
        if (qReady && (tornado || b.hp / b.maxHp > .45)) {
            const line = this.qLine(b, close, tornado);
            if (line?.hits >= 2) { b.aimPt = line.aim; K.cast('Q'); return true; }
        }
        const nearestFoe = Math.min(...close.map(e => dist(e, b)));
        if (qReady && tornado) {
            const Q = YasuoRules.Q;
            const wave = minions.filter(m => dist(b, m) <= Q.q3Range + m.r * .25).slice(0, 10);
            const line = this.qLine(b, [...close, ...wave], true, unit => unit.isChamp ? 4 : 1);
            const champions = line?.units.filter(unit => unit.isChamp).length || 0;
            const waveHits = (line?.hits || 0) - champions;
            const expiring = K.qStackUntil - now < .85;
            const wantsUlt = b.ranks.R && K.a.cdLeft('R') <= 0 && line?.units.some(unit => unit.isChamp &&
                !brain.W.underEnemyTurret(unit, b.team) && dist(b, unit) < 700 && this.canCommit(brain, b, unit, close));
            if (champions && (waveHits >= 2 || nearestFoe < 460 || expiring || wantsUlt) || waveHits >= 3 && expiring) {
                b.mode = 'yasuo-contain';
                b.aimPt = line.aim;
                K.cast('Q');
                return true;
            }
        }
        if (qReady && !tornado && nearestFoe > 465) {
            const line = this.qLine(b, minions.filter(m => dist(m, b) < YasuoRules.Q.range + m.r * .25 &&
                !brain.W.underEnemyTurret(m, b.team)), false);
            if (line?.hits) {
                b.mode = 'yasuo-build-q';
                b.aimPt = line.aim;
                K.cast('Q');
                return true;
            }
        }
        const isolated = close.find(e => close.every(other => other === e || (dist(e, other) > 535 && dist(b, other) > 465)));
        if (isolated && (shield || this.finishDamage(b, isolated) > isolated.hp + this.shield(isolated))) return false;
        const window = b.rivalCommit;
        if (window?.until > now && close.includes(window.target) && !brain.W.underEnemyTurret(window.target, b.team) &&
            (shield || b.hp / b.maxHp > .58 || this.finishDamage(b, window.target) > window.target.hp + this.shield(window.target))) return false;
        const exposed = close.filter(e => !brain.W.underEnemyTurret(e, b.team) && dist(e, b) < 690 &&
            (e.hp / e.maxHp < .58 || (e.airUntil > now && b.ranks.R)) && close.every(other => other === e ||
                dist(e, other) > 355 || (shield && b.motion.get(other)?.exposedUntil > now)))
            .sort((a, c) => a.hp + this.shield(a) - c.hp - this.shield(c))[0];
        if (exposed && b.hp / b.maxHp > .46 && (shield || qReady || this.finishDamage(b, exposed) > exposed.hp + this.shield(exposed))) {
            b.rivalCommit = { target: exposed, until: now + 1.8 };
            return false;
        }
        const inRange = close.some(e => dist(e, b) < 465);
        const health = b.hp + this.shield(b) + (b.mp >= b.s.mp - 1 ? YasuoRules.shield(b.level, b.s.shielding) : 0);
        const unsafeToTrade = inRange && RivalCombat.retaliation(b, close, minions, b.pos) > health * .45;
        if (!unsafeToTrade && shield && inRange && close.some(e => this.finishDamage(b, e) > e.hp + this.shield(e))) return false;
        if (shield && K.qStacks < 2 && qReady) {
            const poke = close.find(e => dist(b, e) < YasuoRules.Q.range + e.r * .35 && !brain.W.underEnemyTurret(e, b.team) &&
                close.every(other => other === e || dist(other, b) > 470 ||
                    (dist(other, b) > 330 && b.motion.get(other)?.exposedUntil > now) || dist(other, b) > 375));
            if (poke) { b.aimPt = this.predict(b, poke, YasuoRules.qCastTime(b.s, false)); K.cast('Q'); return true; }
        }
        if (!unsafeToTrade && shield && b.hp / b.maxHp > .52 && inRange && close.every(e => this.observed(b, e)) && K.qStacks < 2 && b.ranks.Q && b.ranks.E &&
            K.a.cdLeft('Q') <= YasuoRules.E.qRefund && K.a.cdLeft('E') <= 0) {
            const exit = this.reserveExit(brain, b, minions, close);
            if (exit) {
                const center = lerp(this.predict(b, close[0], .35), this.predict(b, close[1], .35), .5);
                const end = brain.dashToward(b, minions.filter(m => m !== exit), center,
                    p => this.safe(brain, b, p) && dist(p, exit) < YasuoRules.E.range + exit.r - 25 &&
                        close.filter(u => dist(this.predict(b, u, .37), p) < YasuoRules.Q.eqRadius + u.r - 18).length >= 2);
                if (end) {
                    b.queueQ = true;
                    b.tradeExit = { unit: exit, readyAt: now + .76, until: now + 2.2 };
                    b.split = null;
                    return true;
                }
            }
        }
        if (!inRange && this.snowball(brain, b, close[0], close)) return true;
        const pressure = !inRange && this.pressureAngle(brain, b, close);
        if (pressure && (!b.split || b.split.until <= now)) {
            b.split = { ...pressure, until: now + .65 };
            return this.orders(b, 'pressure-angle', pressure.point);
        }
        if (b.split?.until > now && b.split.point && close.every(e => dist(e, b.split.point) > 340)) {
            return this.orders(b, shield ? 'split-angle' : 'build-flow', b.split.point);
        }
        const flank = b.split?.side ? -b.split.side : Math.sign(b.wing) || 1;
        const candidates = [flank, -flank, 0].map(side => ({ side, point: this.offset(brain, b, b.pos, inRange ? -330 : -145, side * 295) }));
        if (!inRange && qReady && shield) candidates.unshift({ side: flank, point: this.offset(brain, b, b.pos, 105, flank * 320) });
        const nearest = close.reduce((a, e) => dist(e, b) < dist(a, b) ? e : a);
        const away = Math.atan2(b.y - nearest.y, b.x - nearest.x);
        for (const turn of [.35 * flank, -.35 * flank, 0, .72 * flank, -.72 * flank]) {
            candidates.push({ side: Math.sign(turn) || flank, point: { x: b.x + Math.cos(away + turn) * 310, y: b.y + Math.sin(away + turn) * 310 } });
        }
        const viable = candidates.filter(c => this.safe(brain, b, c.point) && brain.safeRetreatPath(b, c.point, close, 350));
        const point = viable.find(c => Nav.walkSegment(b.pos, c.point, PAD, brain.W.structures)) || viable[0];
        if (!point) return false;
        if (inRange && K.qStacks >= 2 && qReady) {
            const line = this.qLine(b, close);
            if (line?.hits) { b.aimPt = line.aim; K.cast('Q'); return true; }
        }
        b.split = { ...point, until: now + .85 + Math.random() * .25 };
        return this.orders(b, shield ? 'split-angle' : 'build-flow', point.point);
    },

    pursue(brain, b, foe, reach) {
        const travel = Math.max(0, dist(b, foe) - reach + 28) / b.s.ms;
        const p = this.predict(b, foe, Math.min(.4, travel + .12));
        const angle = Math.atan2(b.y - p.y, b.x - p.x);
        for (const turn of [0, -.38, .38]) {
            const point = { x: p.x + Math.cos(angle + turn) * (reach - 35),
                y: p.y + Math.sin(angle + turn) * (reach - 35) };
            if (this.safe(brain, b, point) && Nav.walkSegment(b.pos, point, PAD, brain.W.structures)) return point;
        }
        const point = brain.approach(b, foe, reach);
        return this.safe(brain, b, point) ? point : null;
    },

    reserveExit(brain, b, targets, foes) {
        if (foes.filter(e => dist(e, b) < 850).length < 2) return null;
        return targets.filter(u => u.alive && dist(u, b) < YasuoRules.E.range + u.r && !(b.kit.eMarks.get(u)?.until > Game.time) &&
            (brain.laneProj(u) - brain.laneProj(b)) * brain.sign(b) < -100)
            .sort((a, c) => this.exitMargin(c, foes) - this.exitMargin(a, foes))[0] || null;
    },

    exitMargin(point, foes) { return Math.min(900, ...foes.map(e => dist(e, point))); },

    beyblade(brain, b, foes, targets) {
        return YasuoCombos.beyblade(brain, this, b, foes, targets);
    },

    beybladeKillable(b, foe) {
        const raw = YasuoRules.qDamage(b.ranks.Q, b.s, b.s.crit >= 100);
        const armor = Stats.armorAfterPen(foe.armor || 0, foe.bonusArmor || 0, b.s);
        return foe.hp + this.shield(foe) <= raw * 100 / (100 + Math.max(0, armor)) * .94 &&
            !Mayhem.isInvulnerable(foe) && !Mayhem.isUntargetable(foe);
    },

    snowball(brain, b, target, foes) {
        const W = brain.W, K = b.kit;
        if (b.sums?.[1] !== 'SummonerSnowball' || Mayhem.activeSpellForSlot(b, 1)) { b.snowMark = null; return false; }
        const mark = b.snowMark;
        if (mark && (!mark.target.alive || mark.until <= Game.time)) b.snowMark = null;
        if (mark?.until > Game.time && mark.target.alive && W.visibleTo(mark.target, b.team)) {
            const u = mark.target;
            const near = foes.filter(e => e !== u && dist(e, u) < 650);
            const length = dist(b, u);
            const point = lerp(b.pos, u, Math.max(0, 1 - 105 / (length || 1)));
            if (mark.at + .47 <= Game.time && this.canCommit(brain, b, u, foes, { requireOpening: true }) &&
                length > 320 && length < 1250 && this.safeEngageLanding(brain, b, point, u, foes) &&
                Nav.walkSegment(b.pos, point, PAD, W.structures) &&
                (near.length === 0 || (b.mp >= b.s.mp - 1 && K.qStacks >= 2)) && b.hp / b.maxHp > .53) {
                b.snowMark = null;
                b.target = b.dest = null;
                b.snowDash = { from: { ...b.pos }, point, target: u, start: Game.time, duration: Math.max(.15, length / 2500) };
                W.fx({ type: 'dash', x: b.x, y: b.y, x2: point.x, y2: point.y, dur: b.snowDash.duration, color: '#d4f4ff' });
                return true;
            }
        }
        if (!target || !target.alive || !Mayhem.sameRealm(b, target) || !this.observed(b, target) ||
            K.a.cdLeft('F') > 0 || Mayhem.isUntargetable(target) || Mayhem.isInvulnerable(target)) return false;
        const targetGap = dist(b, target);
        const snowDamage = (10 + b.level * 5) * .90;
        const lethal = target.hp + this.shield(target) <= snowDamage;
        if (targetGap < (lethal ? 200 : 510) || targetGap > 1430 || (!lethal && W.underEnemyTurret(target, b.team))) return false;
        const aim = this.predict(b, target, targetGap / 1600);
        const length = dist(b, aim);
        if (length < 1 || !Nav.lineOfSight(b.x, b.y, aim.x, aim.y)) return false;
        const vx = (aim.x - b.x) / length, vy = (aim.y - b.y) / length;
        if (Lane.list.some(m => {
            if (!m.alive || m.team === b.team || !W.visibleTo(m, b.team)) return false;
            const x = m.x - b.x, y = m.y - b.y;
            return x * vx + y * vy > 0 && x * vx + y * vy < length - 60 && Math.abs(x * vy - y * vx) < m.r + 20;
        })) return false;
        K.a.startCd('F', Data.summonerByKey(b.sums[1])?.cooldown?.[0] || 80);
        W.spawnProjectile({ team: b.team, x: b.x, y: b.y, vx, vy, range: SUMMONER_RANGE.SummonerSnowball, speed: 1600,
            size: 20, color: '#e6f5ff', onHit: u => {
                if (!b.alive) return;
                W.dealDamage(b, u, 10 + b.level * 5, 'true', false, false, { onHit: false });
                if (u.isChamp && u.alive) b.snowMark = { target: u, at: Game.time, until: Game.time + 3 };
            } });
        return true;
    },
};
