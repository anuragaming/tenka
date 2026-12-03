import { Nav } from './Nav.js?v=20261202-rival';
import { Lane, MINION_CFG } from './Minions.js?v=20261203-bush-objectives6';
import { CANNON_RADIUS } from './Bilgewater.js?v=20261203-bush-objectives6';
import { SUMMONER_RANGE } from './AbilityRange.js?v=20261203-bush-mastery';
import { YasuoCombos } from './YasuoCombos.js?v=20261203-bush-objectives6';
import { RivalCombat } from './RivalCombat.js?v=20261203-bush-objectives6';
import { RivalDefense } from './RivalDefense.js?v=20261203-bush-objectives6';

const PAD = 52;
const YASUO_RESPONSE = { react: .04, acc: .99, aggr: .88, retreat: .20, dive: .36 };
const WAVE_SPLASH = { Soraka: 'Q', Leblanc: 'W' };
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
        triple: ['Ba mạng. Dọn lính rồi đẩy nhé.'], quadra: ['Bốn mạng, lấy công trình được rồi.'],
        penta: ['Đủ năm. Kết thúc trận thôi.'],
        challenge: ['Ra giữa cầu rồi nói chuyện tiếp.', 'Mình đợi chiêu của bạn trước.', 'Solo thì để đợt lính đứng xem nhé.'],
        shopReset: ['Bạn giữ cầu hộ nhé, mình vừa ghé shop.', 'Cảm ơn trụ bên bạn, chuyến về shop nhanh thật.', 'Bạn giữ trụ, mình giữ hóa đơn. Lát gặp lại!'],
        prismatic: ['Vừa có lõi hợp kiếm. Thử một nhịp nhé.', 'Lõi này hợp pha lướt qua lính đấy.'],
        wall: ['Mình còn Tường Gió.', 'Đợi tường tan rồi thử lại nhé.'],
        combo: ['Lính cho mình thêm một đường lướt.', 'Vừa đủ một nhịp.'],
        tower: ['Trụ đầu đã đổ. Đẩy theo đợt lính này.'], inhibitor: ['Nhà lính đã vỡ, đợt sau có lính siêu cấp.'],
        relic: ['Vừa kịp lấy hồi máu.'],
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
        const event = b.rivalStreak >= 5 ? 'penta' : b.rivalStreak === 4 ? 'quadra' : b.rivalStreak === 3 ? 'triple' :
            b.rivalStreak === 2 ? 'double' : human && b.rivalNemesis === victim ? 'revenge' : human ? 'playerKill' : 'kill';
        if (b.rivalNemesis === victim) b.rivalNemesis = null;
        brain.rivalSay(b, event, Boolean(human));
    },

    cancelEngage(b) {
        b.baitUntil = 0;
        b.rivalBait = null;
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
        b.rivalWallThreat = null;
        b.rivalBait = null;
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
        b.rivalStats ||= { dodged: 0, blocked: 0 };
        b.cannonUsed = false;
        b.cannonEntryUntil = 0;
        b.split = null;
        b.splitGeometry = null;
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
            this.harvestBeforeFight(brain, b, foes) || this.holdWindWall(brain, b, foes) || this.splitFight(brain, b, foes, allies, minions) ||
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
        const autoReady = b.lastAttack + 1 / b.s.as <= Game.time;
        const flashReady = this.flashReady(b) && b.hp >= b.maxHp * .48;
        if (!qReady && !eReady && !(flashReady && autoReady)) return false;
        const candidates = foes.filter(e => e.alive && !Mayhem.isInvulnerable(e) && !Mayhem.isUntargetable(e) &&
            !(Mayhem.stateOf(e)?.unkillableUntil > Game.time) && brain.W.visibleTo(e, b.team) && Mayhem.sameRealm(b, e))
            .map(target => ({ target, score: this.finishDamage(b, target) / Math.max(1, target.hp + this.shield(target)) }))
            .sort((a, c) => c.score - a.score);
        const flashOptions = [];
        for (const { target } of candidates) {
            const length = dist(b, target), hp = target.hp + this.shield(target), crit = b.s.crit >= 100;
            const balance = Mayhem.damageScale(b, target);
            const received = balance * 100 / (100 + Math.max(0, Stats.armorAfterPen(target.armor, target.bonusArmor || 0, b.s,
                crit && K.rBuffUntil > Game.time ? YasuoRules.R.bonusArmorPen : 0)));
            const qBase = YasuoRules.qDamage(b.ranks.Q, b.s, crit) * received;
            const qDamage = qBase + RivalCombat.damageBonus(b, target, qBase);
            const regen = (Mayhem.statsOf(Mayhem.stateOf(target))?.hpregen || 0) / 5;
            const shotTime = YasuoRules.qCastTime(b.s, tornado) + (tornado ? length / Q.q3Speed : 0);
            const aimed = qReady && (hp + regen * shotTime) * 1.03 <= qDamage && this.qLine(b, [target], tornado);
            if (aimed?.hits) {
                b.aimPt = aimed.aim;
                b.target = target;
                b.mode = 'yasuo-finish';
                K.cast('Q');
                return true;
            }
            if (flashReady && !tornado) {
                const autoBase = b.s.ad * (crit ? b.s.critDamage : 1) * received;
                const auto = autoReady && !eReady && hp * 1.1 <= autoBase + RivalCombat.damageBonus(b, target, autoBase);
                const thrust = qReady && (hp + regen * shotTime) * 1.10 <= qDamage;
                if (auto || thrust) flashOptions.push({ target, kind: thrust ? 'Q' : 'AA' });
            }
            if (!eReady || length < 1 || length > E.range + target.r || K.eMarks.get(target)?.until > Game.time ||
                brain.W.underEnemyTurret(target, b.team)) continue;
            const eBase = balance * YasuoRules.eDamage(b.ranks.E, b.s, K.activeEStacks()) *
                100 / (100 + Math.max(0, Stats.mrAfterPen(target.mr, b.s, target)));
            const eDamage = eBase + RivalCombat.damageBonus(b, target, eBase);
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
        return flashOptions.some(option => this.flashFinish(brain, b, option.target, foes, option.kind));
    },

    flashFinish(brain, b, target, foes, kind) {
        const now = Game.time;
        const state = Mayhem.stateOf(target);
        if (state?.items?.includes('3026') || state?.onFatalSave || state?.spellShield ||
            Mayhem.burns.some(burn => burn.target === target && burn.end > now && burn.dps * (burn.end - now) > target.hp * 1.05) ||
            brain.W.underEnemyTurret(target, b.team)) return false;
        const reach = kind === 'Q' ? YasuoRules.Q.range - 40 : b.s.range + target.r - 24;
        const aim = this.predict(b, target, kind === 'Q' ? YasuoRules.qCastTime(b.s, false) : YasuoRules.attackWindup / b.s.as);
        const length = dist(aim, b);
        const step = length - reach + 15;
        if (step < 65 || step > SUMMONER_RANGE.SummonerFlash - 10) return false;
        const point = lerp(b.pos, aim, step / length);
        if (!this.safeEngageLanding(brain, b, point, target, foes) ||
            foes.some(guard => guard !== target && dist(guard, point) < 600) || !this.flash(brain, b, point)) return false;
        b.mode = 'yasuo-flash-finish';
        b.target = target;
        b.aimPt = aim;
        if (kind === 'Q') b.kit.cast('Q');
        else b.kit.autoAttack(target);
        return true;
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
        const { friendly, hostile } = brain.laneView(b);
        const wave = friendly.filter(m => (m.x - b.x) ** 2 + (m.y - b.y) ** 2 < 1490 ** 2).concat(hostile);
        const waveScores = [];
        let pick = null, best = .11;
        for (const foe of foes) {
            const distance = dist(b, foe);
            if (!this.observed(b, foe) || distance > 890 || brain.W.underEnemyTurret(foe, b.team)) continue;
            const hp = foe.hp + this.shield(foe);
            const danger = foes.reduce((sum, other) => {
                if (other === foe || other.airUntil > now + .3) return sum;
                const gap = Math.max(dist(b, other) * .8, Math.min(dist(foe, other), dist(b, other) + 150));
                const delayed = b.motion.get(other)?.activeCast && dist(b, other) > 415 ? .75 : 1;
                return sum + Math.max(0, 1 - Math.max(0, gap - 240) / 650) * (other.hp / other.maxHp < .25 ? .22 : .43) * delayed;
            }, 0);
            const help = allies.some(a => a.hp > a.maxHp * .36 && dist(a, foe) < 570) ? .20 : 0;
            let waveScore = waveScores.find(entry => (entry.x - foe.x) ** 2 + (entry.y - foe.y) ** 2 < 115 ** 2);
            if (!waveScore) {
                let edge = 0;
                for (const m of wave) {
                    if ((m.x - foe.x) ** 2 + (m.y - foe.y) ** 2 > 600 ** 2) continue;
                    const weight = m.type === 'siege' || m.type === 'super' ? .065 : .026;
                    edge += (m.team === b.team ? 1 : -1) * weight * m.hp / m.maxHp;
                }
                waveScore = { x: foe.x, y: foe.y, edge: clamp(edge, -.19, .19) };
                waveScores.push(waveScore);
            }
            const waveEdge = waveScore.edge;
            const turret = brain.W.structures.some(t => t.alive && t.team === b.team && t.kind === 'turret' &&
                (t.tgt === foe || foe.isPlayer && t.tgt === 'me')) ? .21 : 0;
            const state = Mayhem.stateOf(foe);
            const disabled = foe.airUntil > now + .15 || state?.stunUntil > now + .10 || state?.rootUntil > now + .2 ||
                state?.silencedUntil > now + .04;
            const exposed = disabled || b.motion.get(foe)?.punishUntil > now || RivalCombat.opening(b, foe);
            const reach = readyQ ? (K.qStacks >= 2 ? YasuoRules.Q.q3Range - 55 : YasuoRules.Q.range + foe.r * .4) : b.s.range + foe.r + 45;
            const finish = distance <= reach + 60 && this.finishDamage(b, foe) >= hp * 1.08;
            const continueFight = this.isCommitted(b, foe) && distance < 630;
            const follow = b.followUpUntil > now && foes.length === 1 && b.hp > b.maxHp * .36;
            if ((b.hp < b.maxHp * .36 && !finish && !turret) || (danger > .28 && !finish && !exposed && help + turret + waveEdge < .13)) continue;
            const score = ownHp / b.maxHp - hp / foe.maxHp + (b.level - (foe.lvl ?? foe.level ?? b.level)) * .04 + help + turret +
                waveEdge * (b.level <= 5 ? 1.25 : 1) - danger +
                (finish ? .45 : 0) + (readyQ ? .085 : 0) + (exposed ? .15 : 0) + (continueFight ? .08 : 0) - Math.max(0, distance - 370) / 2550;
            const total = score + (follow ? .11 : 0) - (foe === b.rivalNemesis && !finish && !disabled ? .095 : 0);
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
        const hasWall = b.kit.id === 'Yasuo' && b.ranks.W && b.kit.a.cdLeft('W') <= 0;
        const multiThreat = neighbors > support;
        if (multiThreat && !poised && !hasWall && b.kit.qStacks < 2 && !finish) return false;
        if (hp < .38 || neighbors >= support + 2 && !poised) return false;
        const milestone = level => Number(level >= 6) + Number(level >= 11) + Number(level >= 16);
        const completedItems = unit => (unit.items || []).filter(id => Data.items[id]?.gold?.total >= 2200).length;
        const powerGap = (milestone(b.level) - milestone(target.level ?? b.level)) * .045 +
            clamp(completedItems(b) - completedItems(targetState), -2, 2) * .07;
        const momentum = b.rivalAugmentMomentum > Game.time && hp >= .62 && neighbors <= support + 1 ? .08 : 0;
        const armorWindow = b.kit.rBuffUntil > Game.time && b.s.crit >= 50 && target.bonusArmor >= 35 ? .07 : 0;
        const defenseAugment = this.shield(b) > b.maxHp * .08 && RivalCombat.augments(b).defense ? .05 : 0;
        const withoutSummoners = b.kit.a.cdLeft('D') > 0 && b.kit.a.cdLeft('F') > 0;
        const noImmediateEscape = withoutSummoners || Game.time - (b.rivalFlashAt ?? -Infinity) < 30;
        const rangedThreats = foes.some(e => this.attackRange(e) > 300 && dist(e, target) < 900);
        const caution = (noImmediateEscape && multiThreat ? .06 : 0) +
            (rangedThreats && b.kit.id === 'Yasuo' && !hasWall && !poised ? .09 : 0);
        const edge = hp - foeHp + (support - neighbors) * .15 + (poised ? .09 : 0) +
            (opening ? .19 : 0) + (finish ? .22 : 0) + (b.rivalStyle?.risk || 0) + powerGap + momentum + armorWindow + defenseAugment - caution;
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
        if (!exit || exit.until <= Game.time || !foes.some(e => dist(e, b) < 780)) return false;
        if (b.kit.a.cdLeft('E') > 0 ||
            (b.hp > b.maxHp * .72 && Game.time < exit.readyAt)) return false;
        const toward = this.offset(brain, b, b.pos, -430, 0);
        const progress = brain.laneProj(b), sign = brain.sign(b);
        const canLand = p => this.safe(brain, b, p) && brain.safeRetreatPath(b, p, foes, 305);
        const reserved = exit.unit?.alive && brain.dashToward(b, [exit.unit], toward, canLand, 62);
        const alternatives = !reserved && Lane.list.filter(unit => unit !== exit.unit && unit.alive && unit.team !== b.team &&
            dist(unit, b) <= YasuoRules.E.range + unit.r && (brain.laneProj(unit) - progress) * sign < -80);
        const end = reserved || brain.dashToward(b, alternatives, toward, canLand, 62);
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
            now - (b.threatHitAt ?? -Infinity) < 1) {
            const before = this.exitMargin(b, near);
            const safeEscape = p => this.safe(brain, b, p) && this.exitMargin(p, near) > before + 155;
            if (b.ranks.E && K.a.cdLeft('E') <= 0 && !Mayhem.isRooted(b)) {
                const landing = brain.dashToward(b, brain.enemiesOf(b), b.dest, p => safeEscape(p) &&
                    brain.safeHealStep(b, b.pos, p), 135);
                if (landing) { b.mode = 'escape-dash'; b.target = null; return true; }
            }
            const angle = Math.atan2(b.dest.y - b.y, b.dest.x - b.x);
            const distance = SUMMONER_RANGE.SummonerFlash - 8;
            let point = null, best = -Infinity;
            const enemy = b.team === 'order' ? 'chaos' : 'order';
            if (this.flashReady(b)) for (const turn of [0, .42, -.42, .85, -.85]) {
                const p = { x: b.x + Math.cos(angle + turn) * distance, y: b.y + Math.sin(angle + turn) * distance };
                if (!safeEscape(p)) continue;
                const hidden = Nav.brushAt(p.x, p.y) && !W.visibleTo(p, enemy);
                const score = this.exitMargin(p, near) - dist(p, b.dest) * .33 + (hidden ? 100 : 0);
                if (score > best) { best = score; point = p; }
            }
            if (point && this.flash(brain, b, point)) { b.mode = 'escape-flash'; return true; }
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
        if (!b.ranks.Q || K.a.cdLeft('Q') > 0 || health < b.maxHp * .15 &&
            !near.some(unit => dist(b, unit) < 360 && this.finishDamage(b, unit) > (unit.hp + this.shield(unit)) * 1.05)) return false;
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
        const reachFor = foe => this.pokeReach(b, foe) + (foe === b.rivalNemesis ? 90 : 0);
        const clearance = point => foes.reduce((minimum, foe) => Math.min(minimum, dist(point, foe) - reachFor(foe)), 1400);
        const current = clearance(b);
        const blocked = state.blockedUntil > Game.time ? state.blocked : null;
        const usable = point => (!blocked || dist(point, blocked) > 120) &&
            !brain.W.underEnemyTurret(point, b.team) && Nav.clearStep(point, PAD, structures);
        const plan = state.plan;
        if (plan?.kind === 'poke-exit' && dist(b, plan.point) > 110 && clearance(plan.point) >= current && usable(plan.point)) return plan;
        if (state.pokeReviewAt > Game.time && state.pokeThreats?.length === foes.length &&
            foes.every(foe => state.pokeThreats.includes(foe))) {
            const cached = state.pokeCandidate;
            return cached && usable(cached.point) && clearance(cached.point) >= current ? cached : null;
        }

        const side = b.avoidSide || Math.sign(b.wing) || 1;
        let point = null, best = -Infinity;
        for (const back of [540, 850, -140]) for (const width of [0, 260 * side, -260 * side, 490 * side, -490 * side]) {
            const candidate = this.offset(brain, b, b, -back, width);
            if (!usable(candidate)) continue;
            const margin = clearance(candidate);
            if (margin < current + 90 && margin < 250) continue;
            const direct = Nav.walkSegment(b.pos, candidate, PAD, structures);
            const brush = Nav.brushAt(candidate.x, candidate.y);
            const hostile = b.team === 'order' ? 'chaos' : 'order';
            const breaksSight = brush && !brain.W.visibleTo(candidate, hostile) && foes.every(foe => Nav.brushAt(foe.x, foe.y) !== brush);
            const covered = brain.laneView(b).friendly.some(m => dist(m, candidate) < 280 && foes.some(foe =>
                this.attackRange(foe) > 300 && dist(m, foe) < dist(candidate, foe) - 85));
            const score = Math.min(margin, 340) - dist(b, candidate) * .25 - (direct ? 0 : 220) +
                (breaksSight && margin > 40 ? 58 : 0) + (covered ? 33 : 0);
            if (score > best) { point = candidate; best = score; }
        }
        state.pokeReviewAt = Game.time + .125;
        state.pokeThreats = foes;
        return state.pokeCandidate = point && { kind: 'poke-exit', point };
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
        if (distance <= 425 || distance >= 610 || localBalance < 0 || b.baitReadyAt > now || underTurret(b) || b.hp < b.maxHp * .50) return false;
        if (b.kit.a.cdLeft('W') > 0 && !Lane.list.some(m => m.alive && m.team !== b.team && dist(m, b) < 420 &&
            (brain.laneProj(m) - brain.laneProj(b)) * brain.sign(b) < -85 && !(b.kit.eMarks.get(m)?.until > now))) return false;
        const kit = target.isPlayer ? brain.W.kit : target.kit;
        const observedQ = b.motion.get(target)?.lastQ ?? -Infinity;
        if (!kit || now - observedQ <= 2 || kit.qStacks >= 2 || kit.windup) return false;
        const dx = (b.x - target.x) / distance, dy = (b.y - target.y) / distance;
        const side = b.avoidSide || Math.sign(b.wing) || 1;
        const spot = { x: target.x + dx * 510 - dy * side * 115, y: target.y + dy * 510 + dx * side * 115 };
        b.baitReadyAt = now + 4.5 + Math.random() * 2;
        if (underTurret(spot) || !Nav.walkSegment(b.pos, spot, PAD, brain.W.structures)) return false;
        b.baitUntil = now + .48;
        b.rivalBait = { target, backAt: now + .18, side, turned: false };
        return this.orders(b, 'bait', spot);
    },

    advanceBait(brain, b, foes) {
        const bait = b.rivalBait;
        if (!bait || !foes.includes(bait.target) || b.baitUntil <= Game.time || b.hp < b.maxHp * .50 ||
            foes.filter(foe => dist(foe, b) < 545).length > 1) {
            b.baitUntil = 0;
            b.rivalBait = null;
            return false;
        }
        if (bait.turned || Game.time < bait.backAt) return true;
        bait.turned = true;
        const angle = Math.atan2(b.y - bait.target.y, b.x - bait.target.x) + bait.side * .22;
        const point = { x: b.x + Math.cos(angle) * 180, y: b.y + Math.sin(angle) * 180 };
        if (this.safe(brain, b, point) && Nav.walkSegment(b.pos, point, PAD, brain.W.structures)) return this.orders(b, 'bait', point);
        b.rivalBait = null;
        b.baitUntil = 0;
        return false;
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

    sidestep(brain, b, foes) {
        return RivalDefense.sidestep(brain, this, b, foes);
    },
    flashReady(b) {
        return b.sums?.[0] === 'SummonerFlash' && b.kit?.a?.cdLeft?.('D') <= 0 &&
            !Mayhem.activeSpellForSlot(b, 0);
    },

    windwall(b, source) {
        const kit = b.kit;
        if (kit?.id !== 'Yasuo' || !b.ranks.W || kit.a.cdLeft('W') > 0 || kit.rMotion || b.yasuoCombo ||
            !Number.isFinite(source?.x) || !Number.isFinite(source?.y) || Mayhem.isInvulnerable(b)) return false;
        b.aimPt = source;
        kit.cast('W');
        return kit.a.cdLeft('W') > 0;
    },

    holdWindWall(brain, b, foes) {
        const kit = b.kit, wall = kit.walls.at(-1);
        if (!wall || wall.dead || wall.until - Game.time < .35 || kit.a.cdLeft('Q') < .32 ||
            foes.some(foe => this.attackRange(foe) <= 300 && dist(foe, b) < 430)) return false;
        const target = foes.find(foe => this.attackRange(foe) > 300 && dist(foe, b) < 840 &&
            (foe.x - wall.x) * wall.dir.x + (foe.y - wall.y) * wall.dir.y > 40);
        if (!target || dist(b, wall) > 530) return false;
        const lateral = clamp((target.y - wall.y) * wall.dir.x - (target.x - wall.x) * wall.dir.y, -wall.width * .32, wall.width * .32);
        const point = { x: wall.x - wall.dir.x * 105 - wall.dir.y * lateral, y: wall.y - wall.dir.y * 105 + wall.dir.x * lateral };
        return dist(b, point) > 45 && this.safe(brain, b, point) &&
            Nav.walkSegment(b.pos, point, PAD, brain.W.structures) && this.orders(b, 'behind-wind-wall', point);
    },

    flash(brain, b, point) {
        if (!this.flashReady(b) || !this.safe(brain, b, point) || dist(b, point) > SUMMONER_RANGE.SummonerFlash + 1) return false;
        const from = { ...b.pos };
        b.pos = { x: point.x, y: point.y };
        b.kit.onFlash(from);
        Mayhem.onMobility(b, from, b.pos);
        b.rivalFlashAt = Game.time;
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
            if (b.untargetableUntil === dash.protectedUntil) b.untargetableUntil = 0;
            b.nextThink = Game.time;
            const target = dash.intent || dash.target;
            if (!airborne && target.alive && brain.W.visibleTo(target, b.team) && !Mayhem.isUntargetable(target) &&
                !brain.W.underEnemyTurret(b, b.team)) {
                b.target = target;
                const kit = b.kit, tornado = kit.qStacks >= 2;
                if (b.ranks.Q && kit.a.cdLeft('Q') <= 0 && dist(b, target) < (tornado ? 680 : YasuoRules.Q.range)) {
                    b.aimPt = this.predict(b, target, YasuoRules.qCastTime(b.s, tornado));
                    kit.cast('Q');
                }
            }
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
        const minions = brain.bodySnapshot(b).filter(body => body.u.isMinion &&
            (body.x - b.x) ** 2 + (body.y - b.y) ** 2 < 400 ** 2);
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
        if (b.cannonUsed || !bridge?.entries.length || dist(b, b.fountain) > 2100) return false;
        const upgrade = Mayhem.cannonUpgrade(b);
        if (b.hp < b.maxHp * (upgrade ? .64 : .70)) return false;
        if (b.cannonEntryUntil && Game.time > b.cannonEntryUntil) return false;
        const gate = bridge.botCannon(b);
        if (!gate || dist(b, gate) > 1250) return false;
        if (dist(b, gate) > 480) {
            b.cannonEntryUntil ||= Game.time + 4;
            return this.orders(b, 'cannon-entry', Nav.fix({ x: gate.x, y: gate.y }, PAD));
        }
        const cover = bridge.frontline(gate);
        if (!cover) return false;
        const range = bridge.range(gate, upgrade);
        const enemies = brain.champsOf(b.team === 'order' ? 'chaos' : 'order');
        const foes = enemies.filter(e => brain.W.visibleTo(e, b.team));
        const missing = enemies.length - foes.length;
        const allies = brain.champsOf(b.team).filter(a => a !== b);
        const attackLanding = Lane.wave > 1 && foes.some(foe => this.observed(b, foe)) && allies.some(a => dist(a, cover) < 1200);
        const points = [];
        for (const advance of attackLanding ? [160, 390, -145, -410] : [-290, -495, -685]) for (const width of [0, -195, 195, -335, 335]) {
            points.push(this.offset(brain, b, cover, advance, width));
        }
        const predictions = foes.map(e => this.predict(b, e, Math.min(1.15, dist(gate, e) / (2800 * (upgrade?.speedMultiplier ?? 1)))));
        for (let i = 0; attackLanding && i < predictions.length; i++) {
            points.push(predictions[i]);
            for (let j = i + 1; j < predictions.length; j++) points.push(lerp(predictions[i], predictions[j], .5));
        }
        let best = null, score = -Infinity;
        for (const point of points) {
            const landing = bridge.destination(gate, point, range);
            if (!landing || !this.safe(brain, b, landing) || (missing >= 3 && !brain.W.visibleTo(landing, b.team))) continue;
            if (!attackLanding && (brain.laneProj(landing) - brain.laneProj(cover)) * brain.sign(b) > -145) continue;
            if (!attackLanding && predictions.some(p => dist(p, landing) < 655)) continue;
            const hits = predictions.filter(p => dist(p, landing) < CANNON_RADIUS + 45).length;
            const nearby = predictions.filter(p => dist(p, landing) < 650).length;
            const help = allies.filter(a => dist(a, landing) < 700).length;
            if (nearby > hits + help || (nearby > 2 && help === 0)) continue;
            const priority = foes.reduce((sum, foe, i) => sum + (dist(predictions[i], landing) < CANNON_RADIUS + 45
                ? RivalCombat.priority(b, foe) * .7 : 0), 0);
            const value = dist(gate, landing) / 10 + hits * 145 + help * 40 - (nearby - hits) * 90 + priority;
            if (value > score) { best = landing; score = value; }
        }
        if (!best || !bridge.fireBot(b, gate, best)) return false;
        b.cannonUsed = true;
        b.mode = 'cannon-flight';
        return true;
    },

    opening(brain, b, foes, front) {
        if (b.openingDone) return false;
        if (!Lane.enabled) { b.openingDone = true; return false; }
        if (foes.some(e => dist(e, b) < 950)) { b.openingDone = true; return false; }
        if (Lane.enabled && (Lane.wave > 1 || (front && dist(b, front) < 600))) {
            b.openingDone = true;
            return false;
        }
        if (!b.opening) {
            const path = Lane.paths[b.team];
            if (!path?.length) return false;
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
        const dash = movement.activeCast;
        if (dash?.to && (dash.dur > 0 || dash.duration > 0)) {
            const remaining = dash.dur ? dash.dur - (dash.t || 0) : dash.start + dash.duration - Game.time;
            if (remaining > 0) return lerp(foe, dash.to, clamp(time / remaining, 0, 1));
        }
        const curveTime = Math.min(time, .32);
        const curve = .5 * curveTime * curveTime;
        const angle = Math.atan2(foe.y - b.y, foe.x - b.x);
        const dodge = time > .30 && Math.abs(movement.dodgeBias || 0) >= .22
            ? clamp(movement.dodgeBias * movement.moveMean * Math.min(.16, time * .28), -48, 48) : 0;
        return {
            x: clamp(foe.x + movement.vx * time + (movement.ax || 0) * curve - Math.sin(angle) * dodge, 0, MAP_SIZE),
            y: clamp(foe.y + movement.vy * time + (movement.ay || 0) * curve + Math.cos(angle) * dodge, 0, MAP_SIZE),
        };
    },

    wavePosition(brain, b, front, foes) {
        const old = b.wavePost;
        const { friendly } = brain.laneView(b);
        const sign = brain.sign(b);
        const near = friendly.filter(m => dist(m, front) < 715);
        const splash = foes.some(foe => {
            const kit = foe.isPlayer ? brain.W.kit : foe.kit;
            const skill = foe.champ?.id === 'Yasuo' && kit?.qStacks >= 2 ? 'Q' : WAVE_SPLASH[foe.champ?.id];
            return skill && dist(foe, front) < 1000 && !(b.rivalCombat?.get(foe)?.ends[skill] > Game.time + 1.2);
        });
        const cover = point => near.reduce((count, m) => count +
            ((brain.laneProj(m) - brain.laneProj(point)) * sign >= 38 && dist(m, point) < 585 ? 1 : 0), 0);
        if (old && old.splash === splash && dist(old.anchor, front) < 185 && cover(old.point) >= Math.min(2, near.length) &&
            foes.every(e => dist(e, old.point) > 425) && this.safe(brain, b, old.point)) return old.point;
        const side = b.avoidSide || Math.sign(b.wing) || 1;
        const widths = splash ? [330 * side, -330 * side, 245 * side, -245 * side, 0] : [225 * side, -225 * side, 105 * side, 0];
        let point = null, best = -Infinity;
        for (const back of (splash ? [345, 485] : [265, 400])) for (const width of widths) {
            const p = this.offset(brain, b, front, -back, width);
            if (!this.safe(brain, b, p) || foes.some(foe => dist(foe, p) <= 425)) continue;
            const separated = splash ? near.every(m => dist(m, p) > 210) : true;
            const score = Math.min(2, cover(p)) * 175 + (separated ? 150 : 0) - dist(b, p) * .19 +
                (Nav.walkSegment(b.pos, p, PAD, brain.W.structures) ? 65 : 0);
            if (score > best) { best = score; point = p; }
        }
        b.wavePost = point ? { point, splash, anchor: { x: front.x, y: front.y } } : null;
        return point;
    },

    finishDamage(b, foe) {
        const K = b.kit;
        const distance = dist(b, foe), critChance = clamp((b.s.crit || 0) / 100, 0, 1);
        const bonusPen = K.id === 'Yasuo' && K.rBuffUntil > Game.time ? YasuoRules.R.bonusArmorPen : 0;
        const armorScale = pen => 100 /
            (100 + Math.max(0, Stats.armorAfterPen(foe.armor || 0, foe.bonusArmor || 0, b.s, pen)));
        const baseScale = armorScale(0);
        const critScale = critChance > 0 && bonusPen ? armorScale(bonusPen) : baseScale;
        const physical = raw => raw * baseScale;
        const empowered = damage => (critChance < 1 ? damage(false) * baseScale * (1 - critChance) : 0) +
            (critChance > 0 ? damage(true) * critScale * critChance : 0);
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
        const adjusted = total * Mayhem.damageScale(b, foe);
        return adjusted + RivalCombat.damageBonus(b, foe, adjusted);
    },

    exposeScore(b, foe, foes) {
        let neighbor = 950;
        for (const other of foes) if (other !== foe) neighbor = Math.min(neighbor, dist(other, foe));
        const open = b.motion.get(foe)?.exposedUntil > Game.time ? 95 : 0;
        const finish = this.finishDamage(b, foe) > foe.hp + this.shield(foe);
        return neighbor * .16 + open + (finish ? 180 : 0);
    },

    shield(unit) {
        return unit.isPlayer ? Game.shieldTotal() : (unit.shield || 0) + (unit.bonusShield || 0);
    },

    harvestBeforeFight(brain, b, foes) {
        const protectedEntry = b.ranks.W && b.kit.a.cdLeft('W') <= 0 && (b.mp >= b.s.mp - 1 || b.shield > 0);
        if (foes.some(e => dist(e, b) < (protectedEntry && this.attackRange(e) <= 300 ? 480 : 635)) ||
            (b.hp / b.maxHp > .87 && (foes.length < 2 || b.bonusShield > b.maxHp * .24))) return false;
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
        let best = null, high = -Infinity;
        for (const offset of [.42 * turn, -.42 * turn, 0, .78 * turn, -.78 * turn]) {
            const p = { x: center.x + Math.cos(from + offset) * radius, y: center.y + Math.sin(from + offset) * radius };
            if (dist(p, b) > 560 || dist(p, b) < 75 || !this.safe(brain, b, p) || !Nav.walkSegment(b.pos, p, PAD, brain.W.structures)) continue;
            if (foes.some(e => dist(e, p) <= 285) || !this.safe(brain, b, lerp(b, p, .5))) continue;
            const angle = Math.atan2(first.y - p.y, first.x - p.x);
            const dx = Math.cos(angle), dy = Math.sin(angle), sx = second.x - p.x, sy = second.y - p.y;
            const depth = sx * dx + sy * dy;
            const linedUp = depth >= 0 && depth <= Q.q3Range && Math.abs(sx * dy - sy * dx) < Q.q3Width / 2 + second.r;
            const grade = (linedUp ? K.qStacks >= 2 ? 205 : 78 : 0) +
                dist(second, p) * .09 - dist(first, p) * .14 - dist(b, p) * .13;
            if (grade > high) { high = grade; best = { point: p, side: Math.sign(offset) || turn }; }
        }
        return best;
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

    qLine(b, foes, tornado = true, weight = () => 1, allowAim = null) {
        const Q = YasuoRules.Q;
        const range = tornado ? Q.q3Range : Q.range;
        const width = tornado ? Q.q3Width : Q.width;
        const castTime = YasuoRules.qCastTime(b.s, tornado);
        const eligible = foes.filter(e => (b.x - e.x) ** 2 + (b.y - e.y) ** 2 <= (range + (e.r || 60) + 240) ** 2);
        const points = eligible.map(e => this.predict(b, e, castTime + (tornado ? dist(b, e) / Q.q3Speed : 0)));
        const weights = eligible.map(weight);
        const units = [];
        let best = null;
        for (let i = 0; i < points.length; i++) for (let j = i; j < points.length; j++) {
            if (i !== j && (points[i].x - points[j].x) ** 2 + (points[i].y - points[j].y) ** 2 > (range * .78 + width) ** 2) continue;
            const aim = lerp(points[i], points[j], .5);
            if (allowAim && !allowAim(aim)) continue;
            const length = dist(b, aim);
            if (length < 1) continue;
            const dx = (aim.x - b.x) / length, dy = (aim.y - b.y) / length;
            units.length = 0;
            let score = 0;
            for (let k = 0; k < points.length; k++) {
                const p = points[k];
                const x = p.x - b.x, y = p.y - b.y;
                const depth = x * dx + y * dy;
                const reach = eligible[k].r || 60;
                const maximum = tornado ? range - 25 : range + reach - 15;
                if (depth > (tornado ? 10 : -18) && depth < maximum && Math.abs(x * dy - y * dx) < width / 2 + reach - 15) {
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
        if (close.length !== 2 || allies.some(a => dist(b, a) < 630 && a.hp > a.maxHp * .42)) {
            b.split = null;
            return false;
        }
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
        if (nearestFoe > 520 && !qReady && now >= b.lastAttack + 1 / b.s.as) {
            const lastHit = minions.filter(minion => dist(b, minion) <= b.s.range + minion.r &&
                minion.hp <= b.ad * 100 / (100 + Math.max(0, minion.armor || 0)) &&
                close.every(foe => dist(foe, minion) > this.pokeReach(b, foe) + 100))
                .sort((a, c) => c.gold - a.gold)[0];
            if (lastHit) {
                b.target = lastHit;
                b.dest = null;
                b.mode = 'yasuo-split-farm';
                return true;
            }
        }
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
        const cached = b.splitGeometry;
        const recent = cached?.until > now && cached.targets[0] === close[0] && cached.targets[1] === close[1];
        if (!inRange && !recent) b.splitGeometry = { targets: close, until: now + .125, plan: this.pressureAngle(brain, b, close) };
        const pressure = !inRange && b.splitGeometry?.plan;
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
        let point = null, highest = -Infinity;
        const [a, c] = close, structures = brain.W.structures;
        for (const candidate of candidates) {
            const p = candidate.point;
            if (!this.safe(brain, b, p) || !brain.safeRetreatPath(b, p, close, 350)) continue;
            const distanceA = dist(a, p), distanceC = dist(c, p);
            const alignment = ((a.x - p.x) * (c.x - p.x) + (a.y - p.y) * (c.y - p.y)) / Math.max(1, distanceA * distanceC);
            const walk = Nav.walkSegment(b.pos, p, PAD, structures);
            const exits = [-160, 160].filter(width => {
                const exit = this.offset(brain, b, p, -175, width);
                return this.safe(brain, b, exit) && Nav.walkSegment(p, exit, PAD, structures);
            }).length;
            const hidden = Nav.brushAt(p.x, p.y) && !brain.W.visibleTo(p, a.team);
            const dashes = minions.filter(minion => minion.alive && dist(minion, p) < YasuoRules.E.range + minion.r &&
                dist(minion, b) > 180 && !(K.eMarks.get(minion)?.until > now)).length;
            const score = (walk ? 350 : 0) + alignment * 160 + exits * 66 + Math.min(3, dashes) * 22 +
                (hidden ? 48 : 0) + Math.min(distanceA, distanceC) * .10 - dist(b, p) * .20;
            if (score > highest) { point = candidate; highest = score; }
        }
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
        const score = unit => this.exitMargin(unit, foes) + 18 * unit.hp / unit.maxHp + (unit.type === 'melee' ? 6 : 0);
        return targets.filter(u => u.alive && dist(u, b) < YasuoRules.E.range + u.r && !(b.kit.eMarks.get(u)?.until > Game.time) &&
            (brain.laneProj(u) - brain.laneProj(b)) * brain.sign(b) < -100)
            .sort((a, c) => score(c) - score(a))[0] || null;
    },

    exitMargin(point, foes) {
        return foes.reduce((margin, foe) => Math.min(margin, dist(foe, point)), 900);
    },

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
        if (mark && (!mark.target.alive || mark.until <= Game.time || W.underEnemyTurret(mark.target, b.team))) b.snowMark = null;
        if (b.snowMark === mark && mark?.until > Game.time && W.visibleTo(mark.target, b.team)) {
            const anchor = mark.target, intent = mark.intent || anchor;
            const near = foes.filter(e => e !== intent && dist(e, intent) < 650);
            const length = dist(b, anchor);
            const point = lerp(b.pos, anchor, Math.max(0, 1 - 105 / (length || 1)));
            const memory = b.motion.get(intent);
            const leaving = memory && (memory.vx * Lane.dir.x + memory.vy * Lane.dir.y) * brain.sign(b) > 155;
            const aid = brain.champsOf(b.team).some(ally => ally !== b && ally.hp > ally.maxHp * .4 && dist(ally, point) < 610);
            const shielded = b.mp >= b.s.mp - 1 && K.qStacks >= 2;
            if (mark.at + (leaving ? .25 : .47) <= Game.time && this.canCommit(brain, b, intent, foes, { requireOpening: true }) &&
                length > 320 && length < 1250 && this.safeEngageLanding(brain, b, point, intent, foes) &&
                Nav.walkSegment(b.pos, point, PAD, W.structures) &&
                (!mark.intent || dist(point, intent) < 475) && (near.length === 0 || shielded && aid) && b.hp / b.maxHp > .53) {
                b.snowMark = null;
                b.target = b.dest = null;
                const duration = Math.max(.15, length / 2500);
                const protectedUntil = Game.time + duration;
                b.untargetableUntil = Math.max(b.untargetableUntil || 0, protectedUntil);
                b.snowDash = { from: { ...b.pos }, point, target: anchor, intent, start: Game.time, duration, protectedUntil };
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
        const relay = !lethal && target.hp < target.maxHp * .32 && K.qStacks >= 2 && b.hp >= b.maxHp * .60
            ? Lane.list.find(m => m.alive && m.team !== b.team && m.hp > snowDamage && dist(m, target) < 190 &&
                dist(m, b) + 70 < targetGap && !W.underEnemyTurret(m, b.team) && W.visibleTo(m, b.team)) : null;
        const aim = this.predict(b, relay || target, dist(b, relay || target) / 1600);
        const length = dist(b, aim);
        if (length < 1 || !Nav.lineOfSight(b.x, b.y, aim.x, aim.y)) return false;
        const vx = (aim.x - b.x) / length, vy = (aim.y - b.y) / length;
        if (Lane.list.some(m => {
            if (!m.alive || m === relay || m.team === b.team || !W.visibleTo(m, b.team)) return false;
            const x = m.x - b.x, y = m.y - b.y;
            return x * vx + y * vy > 0 && x * vx + y * vy < length - 60 && Math.abs(x * vy - y * vx) < m.r + 20;
        })) return false;
        K.a.startCd('F', Data.summonerByKey(b.sums[1])?.cooldown?.[0] || 80);
        W.spawnProjectile({ team: b.team, x: b.x, y: b.y, vx, vy, range: SUMMONER_RANGE.SummonerSnowball, speed: 1600,
            size: 20, color: '#e6f5ff', source: b, spell: 'F', gapCloser: true, firstCollision: true, onHit: u => {
                if (!b.alive) return;
                W.dealDamage(b, u, 10 + b.level * 5, 'true', false, false, { onHit: false });
                if ((u.isChamp || u === relay) && u.alive) {
                    b.snowMark = { target: u, intent: u === relay ? target : null, at: Game.time, until: Game.time + 3 };
                }
            } });
        return true;
    },
};
