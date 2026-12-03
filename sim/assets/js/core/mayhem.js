/* Luật ARAM Hỗn Loạn dùng chung cho người chơi, bot và HUD. */
const AUGMENT_CONTACT = new Set(['impact', 'strike', 'spellHit', 'burnTick', 'omega', 'critFacet', 'thornHit']);
const AUGMENT_THORNS = new Set(['Custom_BastionOfThorns', 'Custom_ThornCarapace', 'Custom_IronClad', 'Custom_EternalBastion']);
const AUGMENT_STACK_PRESENCE = new Set(['Custom_SoulHarvester', 'InfiniteRecursion', 'ARAM_TankEngine', 'ShrinkEngine',
    'Custom_BountyHunter', 'Custom_OverclockedCore', 'Custom_GoldenHarvest', 'Custom_Bloodlust', 'Custom_BloodPact',
    'Custom_ComebackHeart', 'Custom_StreakAscendant', 'Custom_PhoenixEmber', 'Custom_UndyingStreak']);
const AUGMENT_CRIT_CONVERSION = new Map([
    ['Custom_OvercritEdge', 'lethality'], ['Custom_OvercritFury', 'lifesteal'],
    ['Custom_OvercritApocalypse', 'critDamage'], ['BigShot', 'critDamage']
]);
const AUGMENT_DRAIN = /siphon|vampir|shadowstep|mirror(?:aegis|shard)|bloodsaint/i;

const Mayhem = {
    headliner: null,
    rounds: [],
    blobs: [],
    burns: [],
    realms: [],
    zones: [],
    _realmSeq: 0,
    _zoneSeq: 0,
    effectStates: new WeakMap(),
    pendingEffects: [],
    _ctx: null,
    _STAT_KEYS: ['hp', 'mp', 'ad', 'ap', 'armor', 'mr', 'as', 'msFlat', 'msPct', 'range', 'crit', 'critDamage',
        'lifesteal', 'haste', 'mobilityHaste', 'qHaste', 'wHaste', 'eHaste', 'rHaste', 'cdrPct', 'lethality',
        'arpenPct', 'mpen', 'mpenPct', 'omni', 'tenacity', 'healShieldPower', 'hpregenPct', 'mpregenPct'],
    withContext(st, card, fn, detail) {
        const prev = this._ctx;
        const context = { st, card, detail: detail ?? (prev?.st === st && prev.card === card ? prev.detail : null) };
        this._ctx = context;
        try {
            const result = fn();
            if (context.visuals) for (const visual of context.visuals) {
                const { phase, point, radius, data } = visual;
                const covered = context.explicit?.some(fx => {
                    const same = fx.phase === phase || (AUGMENT_CONTACT.has(phase) &&
                        (AUGMENT_CONTACT.has(fx.phase) || fx.phase === 'burst'));
                    const contactOnChampion = AUGMENT_CONTACT.has(phase) && point.isChamp;
                    if (contactOnChampion) return phase === fx.phase && fx.subjectTeam === point.team && dist(fx, point) < 50;
                    return same && dist(fx, point) <= (fx.phase === 'burst' ? (fx.r || 120) : 50);
                });
                if (!covered) this.augmentVisual(st, card, phase, point, radius, data);
            }
            return result;
        }
        finally { this._ctx = prev; }
    },
    queueVisual(phase, point, radius, data) {
        const ctx = this._ctx;
        if (!ctx || !point) return;
        const visuals = ctx.visuals ||= [];
        if (visuals.some(visual => visual.phase === phase && visual.point === point)) return;
        const next = { phase, point, radius, data };
        if (visuals.length < 8) { visuals.push(next); return; }
        if (!point.isChamp || !AUGMENT_CONTACT.has(phase)) return;
        const replace = visuals.findIndex(v => !v.point.isChamp && AUGMENT_CONTACT.has(v.phase));
        if (replace >= 0) visuals[replace] = next;
    },
    queueRestoration(st) {
        this.queueVisual('restore', st.pos, 125);
        const context = this._ctx;
        const target = context?.detail?.target;
        if (target && AUGMENT_DRAIN.test(context.card.key) && dist(st.pos, target) > 35) {
            this.queueVisual('drain', target, 105, { type: 'dash', x2: st.pos.x, y2: st.pos.y, w: 55 });
        }
    },
    visualOwner(st) { return st === Game.st ? 'player' : st.onlineId || `${st.team}/${st.slot}`; },
    augmentVisual(st, card, phase, point = st.pos, radius = 120, data) {
        const world = window.World;
        if (!world?.engine || !Number.isFinite(point?.x) || !Number.isFinite(point.y) || st.onlineGone || Game.result) return;
        const state = this.effectState(st, card);
        const targeted = AUGMENT_CONTACT.has(phase) || phase === 'weaken' || phase === 'burn' || phase === 'stack';
        const targets = targeted ? (state.visualTargets ||= new WeakMap()) : null;
        let next = targets ? targets.get(point) : (state.visualReady ||= Object.create(null));
        if (!next) { next = Object.create(null); targets.set(point, next); }
        if (next[phase] > Game.time) return;
        next[phase] = Game.time + (phase === 'strike' || phase === 'spellHit' || phase === 'omega' || phase === 'critFacet' ? .09 :
            phase === 'stack' ? .08 : phase === 'impact' ? .17 : phase === 'buff' ? .50 : .35);
        const dur = { impact: .33, strike: .29, spellHit: .36, burnTick: .25, burn: .70, weaken: .58,
            shield: .74, restore: .68, reward: .78, reset: .66, acquire: 1.04, buff: .58,
            armed: .88, stack: .43, omega: .54, critFacet: .47, thornHit: .57, questComplete: 1.25, soulGain: .82,
            fear: .85, stun: .75, root: .80, stealth: .72, stasis: 2.2, realm: .95, decoy: 1.2, tether: .75 }[phase] ?? .66;
        world.fx({ type: 'augment', phase, x: point.x, y: point.y, r: radius, dur,
            ang: Math.atan2(point.y - st.pos.y, point.x - st.pos.x), ...data,
            augmentKey: card.key, tier: card.r, team: st === Game.st ? 'order' : st.team, owner: this.visualOwner(st) });
    },
    armNextHit(st, card, field, seconds) {
        this.effectState(st, card)[field] = Game.time + seconds;
        this.queueVisual('armed', st.pos, 110);
    },
    showAttackStacks(st, count, total, target) {
        this.queueVisual('stack', target || st.pos, 87, { count, total });
    },
    metrics(st, card) {
        const state = this.effectState(st, card);
        return state.metrics ||= { damage: 0, heal: 0, shield: 0, gold: 0, cdRefund: 0, casts: 0, ccSec: 0 };
    },
    recordMetric(st, card, key, amount) {
        if (!st || !card || !Number.isFinite(amount) || amount <= 0) return;
        const m = this.metrics(st, card);
        m[key] = (m[key] || 0) + amount;
    },
    activeDamageCard(st) { return this._ctx?.st === st ? this._ctx.card : null; },
    recordActiveDamage(st, amount, target, kind, crit) {
        if (!amount || amount <= 0 || !this._ctx?.card) return;
        if (this._ctx.st === st) {
            this.recordMetric(st, this._ctx.card, 'damage', amount);
            if (target) {
                const detail = this._ctx.detail;
                const key = this._ctx.card.key;
                const omega = key === 'Custom_OmegaCrit' && kind === 'true' && detail?.attack === 'basic';
                const thorns = AUGMENT_THORNS.has(key);
                const phase = thorns ? 'thornHit' : omega ? 'omega' : detail?.burn ? 'burnTick' : detail?.attack === 'basic' ? 'strike' :
                    detail?.attack === 'ability' ? 'spellHit' : 'impact';
                this.queueVisual(phase, target, thorns ? 150 : omega ? 135 : Math.min(150, 66 + amount * .20),
                    { kind, critical: omega || crit ? 1 : 0, subjectTeam: target.team, championHit: target.isChamp ? 1 : 0 });
            }
        }
    },
    recordDamageScaleCredit(source, target, finalDmg, effects, kind, crit) {
        const augment = effects?.augment;
        if (augment || !source?.isChamp || finalDmg <= 0) return;
        const st = source.isPlayer ? Game.st : source;
        const stats = source.isPlayer ? Game.s : source.s;
        for (const card of st.augments) {
            const factor = AugmentEffects[card.key]?.damageScale?.(st, card, target, stats);
            if (factor && factor > 1.001) {
                this.recordMetric(st, card, 'damage', finalDmg * (1 - 1 / factor));
                this.augmentVisual(st, card, effects?.attack === 'basic' ? 'strike' : 'spellHit', target, 100,
                    { kind, critical: crit ? 1 : 0, subjectTeam: target.team, championHit: target.isChamp ? 1 : 0 });
            }
        }
    },
    beginStatAudit(st) {
        for (const card of st.augments) {
            const state = this.effectState(st, card);
            state.statContrib = {};
            state.multContrib = {};
        }
    },
    _captureAdd(add) {
        const snap = {};
        for (const k of this._STAT_KEYS) snap[k] = add[k] || 0;
        snap.hpMult = add.hpMult || 1;
        snap.apMult = add.apMult || 1;
        snap.asMult = add.asMult || 1;
        snap.forceRange = add.forceRange;
        return snap;
    },
    _diffAdd(st, card, before, after) {
        const state = this.effectState(st, card);
        const out = state.statContrib ||= {};
        const mult = state.multContrib ||= {};
        for (const k of this._STAT_KEYS) {
            const d = (after[k] || 0) - (before[k] || 0);
            if (Math.abs(d) > 0.0005) out[k] = (out[k] || 0) + d;
        }
        if (Math.abs((after.hpMult || 1) - (before.hpMult || 1)) > 0.0005) mult.hpMult = (mult.hpMult || 0) + ((after.hpMult || 1) - (before.hpMult || 1));
        if (Math.abs((after.apMult || 1) - (before.apMult || 1)) > 0.0005) mult.apMult = (mult.apMult || 0) + ((after.apMult || 1) - (before.apMult || 1));
        if (Math.abs((after.asMult || 1) - (before.asMult || 1)) > 0.0005) mult.asMult = (mult.asMult || 0) + ((after.asMult || 1) - (before.asMult || 1));
        if (after.forceRange != null && after.forceRange !== before.forceRange) out.forceRange = after.forceRange;
    },
    finishStatAudit(st, add, ctx) {
        if (!st?.augments?.length) return;
        const preAd = ctx.baseAD + add.ad + ctx.excessCritAD;
        for (const card of st.augments) {
            const state = this.effectState(st, card);
            const out = { ...(state.statContrib || {}) };
            const mult = state.multContrib || {};
            if (mult.hpMult) out.hp = (out.hp || 0) + (ctx.baseHP + add.hp) * mult.hpMult;
            if (mult.apMult) out.ap = (out.ap || 0) + add.ap * mult.apMult;
            if (mult.asMult) {
                const baseAS = ctx.baseAS + ctx.asRatio * (ctx.asGrowth + add.as) / 100;
                const dAS = baseAS * mult.asMult;
                out.as = (out.as || 0) + (ctx.asRatio ? (dAS * 100 / ctx.asRatio) : dAS * 100);
            }
            const adMult = AugmentEffects[card.key]?.adMultiplier?.(st, card);
            if (adMult && Math.abs(adMult - 1) > 0.0005) {
                out.ad = (out.ad || 0) + preAd * (adMult - 1);
            }
            if (ctx.yasuo && out.crit) out.crit *= YasuoRules.P.critChance;
            if (out.cdrPct) { out.cdrPct = out.cdrPct * 100; }
            state.finalStats = out;
        }
    },
    liveAugmentStats(st, card) {
        const out = {};
        if (Online.guest && st.remoteAugMetrics?.[card.id]?.stats) {
            return { ...st.remoteAugMetrics[card.id].stats };
        }
        const state = this.effectState(st, card);
        if (state.finalStats) {
            for (const [k, v] of Object.entries(state.finalStats)) if (Math.abs(v) >= 0.05) out[k] = v;
        }
        // Gộp thêm chỉ số từ buff tạm thời đang kích hoạt của chính Lõi này
        const prefix = 'augment_' + card.id;
        for (const b of st.buffs || []) {
            if (!b.stats || b.end <= Game.time || !String(b.id || '').startsWith(prefix)) continue;
            for (const [k, v] of Object.entries(b.stats)) {
                if (!Number.isFinite(v) || Math.abs(v) < 0.05) continue;
                const scaled = (k === 'crit' && st.champ?.id === 'Yasuo') ? v * YasuoRules.P.critChance : v;
                out[k] = (out[k] || 0) + scaled;
            }
        }
        return out;
    },
    exportMetrics(st) {
        if (!st?.augments?.length) return null;
        const out = {};
        for (const card of st.augments) {
            const state = this.effectState(st, card);
            const m = state.metrics || {};
            const rawStats = this.liveAugmentStats(st, card);
            const stats = {};
            for (const [k, v] of Object.entries(rawStats)) {
                if (Number.isFinite(v) && Math.abs(v) >= 0.1) stats[k] = Math.round(v * 10) / 10;
            }
            const entry = {
                d: Math.round(m.damage || 0),
                h: Math.round(m.heal || 0),
                sh: Math.round(m.shield || 0),
                g: Math.round(m.gold || 0),
                cd: Math.round((m.cdRefund || 0) * 10) / 10,
                cs: Math.round(m.casts || 0),
                cc: Math.round((m.ccSec || 0) * 10) / 10,
                stats
            };
            if (state.stacks > 0) entry.st = state.stacks;
            if (state.stored > 1 && (state.until || 0) > Game.time) entry.sr = Math.round(state.stored);
            if (state.questGoal > 0) {
                entry.qp = Math.min(state.questGoal, Math.floor(state.questProgress || 0));
                entry.qg = state.questGoal;
                entry.qd = Boolean(state.questDone);
            }
            out[card.id] = entry;
        }
        return out;
    },
    visualState(st) {
        if (Online.guest) return st.remoteAugVisuals || null;
        if (!st.augments.length) return null;
        let out = null;
        for (const card of st.augments) {
            const state = this.effectState(st, card);
            if (state.questDone) (out ||= []).push([card.key, 0]);
            const showStacks = AUGMENT_STACK_PRESENCE.has(card.key) || (card.key === 'Custom_ArcaneOverlord' && state.until > Game.time);
            if (showStacks && state.stacks > 0) (out ||= []).push([card.key, state.stacks]);
            if (state.presenceUntil > Game.time) (out ||= []).push([card.key, state.presenceStacks || 0]);
        }
        return out;
    },
    augmentDetailHtml(st, card) {
        if (!st || !card) return '';
        const isRemote = Boolean(Online.guest && st.remoteAugMetrics);
        const rem = isRemote ? st.remoteAugMetrics[card.id] : null;
        const state = isRemote ? null : this.effectState(st, card);
        const m = rem ? { damage: rem.d || 0, heal: rem.h || 0, shield: rem.sh || 0, gold: rem.g || 0, cdRefund: rem.cd || 0, casts: rem.cs || 0, ccSec: rem.cc || 0 }
            : (state?.metrics || {});
        const liveStats = this.liveAugmentStats(st, card);

        const LABELS = {
            ad: ['SMCK', ''], ap: ['SMPT', ''], hp: ['Máu', ''], mp: ['Năng Lượng', ''],
            armor: ['Giáp', ''], mr: ['Kháng Phép', ''], as: ['Tốc Đánh', '%'],
            msFlat: ['Tốc Chạy', ''], msPct: ['Tốc Chạy', '%'], range: ['Tầm Đánh', ''],
            crit: ['Chí Mạng', '%'], critDamage: ['ST Chí Mạng', '%'],
            lifesteal: ['Hút Máu', '%'], omni: ['Hút Máu TP', '%'],
            haste: ['Hồi Kỹ Năng', ''], mobilityHaste: ['Hồi Lướt', ''],
            qHaste: ['Hồi Q', ''], wHaste: ['Hồi W', ''], eHaste: ['Hồi E', ''], rHaste: ['Hồi R', ''],
            cdrPct: ['Giảm Hồi Chiêu', '%'], lethality: ['Sát Lực', ''],
            arpenPct: ['Xuyên Giáp', '%'], mpen: ['Xuyên KP', ''], mpenPct: ['Xuyên KP', '%'],
            tenacity: ['Kháng Hiệu Ứng', '%'], healShieldPower: ['Hồi & Khiên', '%'],
            hpregenPct: ['Hồi Máu CB', '%'], mpregenPct: ['Hồi NL CB', '%'], forceRange: ['Tầm Đánh cố định', '']
        };
        const fmtNum = n => Math.round(n).toLocaleString('vi-VN');
        const fmtDec = n => (Math.round(n * 10) / 10).toString().replace('.', ',');

        const statChips = [];
        for (const [k, raw] of Object.entries(liveStats)) {
            if (!LABELS[k] || !Number.isFinite(raw) || Math.abs(raw) < 0.1) continue;
            const [label, unit] = LABELS[k];
            const val = Math.abs(raw) >= 10 ? Math.round(raw) : Math.round(raw * 10) / 10;
            if (val === 0) continue;
            if (k === 'forceRange') {
                statChips.push(`<span class="aug-stat-chip pos">${label}: ${val}</span>`);
            } else {
                const sign = val > 0 ? '+' : '';
                const cls = val > 0 ? 'pos' : 'neg';
                const numText = Math.abs(val) >= 1000 ? fmtNum(val) : String(val).replace('.', ',');
                statChips.push(`<span class="aug-stat-chip ${cls}">${sign}${numText}${unit} ${label}</span>`);
            }
        }

        const rows = [];
        const qGoal = rem ? rem.qg : state?.questGoal;
        const qDone = rem ? rem.qd : state?.questDone;
        const qProg = rem ? rem.qp : Math.min(qGoal || 0, Math.floor(state?.questProgress || 0));
        if (qGoal > 0) {
            if (qDone) rows.push(`<div class="row"><span>Tiến độ nhiệm vụ</span><b class="tt-quest-done"><i>★ Đã hoàn thành</i></b></div>`);
            else {
                const pct = Math.min(99, Math.floor(qProg * 100 / qGoal));
                rows.push(`<div class="row"><span>Tiến độ nhiệm vụ</span><b class="tt-gold"><i>${fmtNum(qProg)} / ${fmtNum(qGoal)}</i> (${pct}%)</b></div>`);
            }
        }
        const stacks = rem ? rem.st : state?.stacks;
        if (stacks > 0) rows.push(`<div class="row"><span>Cộng dồn hiện tại</span><b><i>${stacks}</i> tầng</b></div>`);
        const stored = rem ? rem.sr : ((state?.until || 0) > Game.time ? Math.round(state?.stored || 0) : 0);
        if (stored > 1) rows.push(`<div class="row"><span>Sát thương đang tích</span><b class="tt-magic"><i>${fmtNum(stored)}</i></b></div>`);

        if ((m.casts || 0) >= 1) rows.push(`<div class="row"><span>Số lần kích hoạt phép</span><b class="tt-magic"><i>${fmtNum(m.casts)}</i> lần</b></div>`);
        if ((m.damage || 0) >= 1) rows.push(`<div class="row"><span>Sát thương đã gây</span><b class="tt-physical"><i>${fmtNum(m.damage)}</i></b></div>`);
        if ((m.heal || 0) >= 1) rows.push(`<div class="row"><span>Máu đã hồi phục</span><b class="tt-heal"><i>${fmtNum(m.heal)}</i></b></div>`);
        if ((m.shield || 0) >= 1) rows.push(`<div class="row"><span>Lá chắn đã tạo</span><b class="tt-shield"><i>${fmtNum(m.shield)}</i></b></div>`);
        if ((m.ccSec || 0) >= 0.1) rows.push(`<div class="row"><span>Khống chế đã gây</span><b class="tt-magic"><i>${fmtDec(m.ccSec)}</i> giây</b></div>`);
        if ((m.gold || 0) >= 1) rows.push(`<div class="row"><span>Vàng đã nhận</span><b class="tt-gold"><i>${fmtNum(m.gold)}</i></b></div>`);
        if ((m.cdRefund || 0) >= 0.1) rows.push(`<div class="row"><span>Hồi chiêu đã giảm</span><b class="tt-magic"><i>${fmtDec(m.cdRefund)}</i> giây</b></div>`);

        let html = '';
        if (statChips.length) {
            html += `<div class="aug-tip-sec"><div class="aug-tip-hdr">Chỉ số đang nhận (sau tính toán)</div><div class="aug-stat-grid">${statChips.join('')}</div></div>`;
        }
        if (rows.length) {
            html += `<div class="aug-tip-sec"><div class="aug-tip-hdr">Đóng góp trong trận</div>${rows.join('')}</div>`;
        }
        if (!html) {
            html = `<div class="aug-tip-sec"><div class="aug-tip-empty">Chưa có chỉ số hoặc đóng góp phát sinh trong trận.</div></div>`;
        }
        return html;
    },
    balance(champId) {
        return Data.mayhem?.championBalance?.[champId] || {};
    },
    damageScale(source, target, augment = false, credits = null) {
        if (!source?.isChamp) return 1;
        const dealt = this.balance(source.champ?.id).damageDealt ?? 1;
        const taken = target.isChamp && !augment ? this.balance(target.champ?.id).damageTaken ?? 1 : 1;
        let mult = dealt * taken;
        if (!augment) {
            const st = source.isPlayer ? Game.st : source;
            const stats = source.isPlayer ? Game.s : source.s;
            for (const card of st.augments) {
                const factor = AugmentEffects[card.key]?.damageScale?.(st, card, target, stats);
                if (factor) mult *= factor;
                if (credits && factor > 1) credits.push({ card, factor });
            }
        }
        return mult;
    },
    resistShred(target) {
        const key = target?.isPlayer ? Game.st : target;
        const e = key?._erosion;
        return e && e.end > Game.time ? e.stacks * e.shred : 0;
    },
    applyResistShred(target, shred, dur, maxStacks) {
        const key = target?.isPlayer ? Game.st : target;
        if (!key) return;
        const prev = key._erosion && key._erosion.end > Game.time ? key._erosion.stacks : 0;
        key._erosion = { stacks: Math.min(maxStacks, prev + 1), shred, end: Game.time + dur };
        if (key._erosion.stacks > prev) this.queueVisual('weaken', target, 105);
    },
    statsOf(st) { return st === Game.st ? Game.s : st.s; },
    unitOf(st, world = window.World) { return st === Game.st ? world?.playerUnit : st; },
    attackerUnit(src) { return src === 'me' ? window.World?.playerUnit : src?.bot || src?.practiceTarget || (src?.isChamp ? src : null); },
    recalcUnit(st) {
        if (st === Game.st) Game.recalc(); else st.recalc();
        if (!st.dead && this._ctx?.st === st) this.queueVisual('buff', st.pos, 128);
    },
    healUnit(st, amount, source = st) {
        if (!st || st.dead || amount <= 0) return;
        const scale = this.statsOf(source)?.healing ?? 1;
        const effectiveness = source === st ? 1 : Mode.aramAura.allyHealing;
        const before = st.hp;
        const total = amount * scale * effectiveness;
        Game.restoreHealth(st, total);
        if (this._ctx?.card && this._ctx.st === source) {
            const actual = Math.max(0, st.hp - before);
            this.recordMetric(source, this._ctx.card, 'heal', actual > 0 ? actual : total);
            this._ctx.healedTracked = true;
            if (actual > .05) this.queueRestoration(st);
        }
    },
    addShield(st, amount, dur, shielding = this.statsOf(st)?.shielding ?? 1) {
        if (!st || st.dead || amount <= 0 || dur <= 0) return;
        const val = amount * shielding;
        st.augmentShields ||= [];
        const layer = { amount: val, end: Game.time + dur };
        st.augmentShields.push(layer);
        if (this._ctx?.card && this._ctx.st === st) {
            this.recordMetric(st, this._ctx.card, 'shield', val);
            this.queueVisual('shield', st.pos, 125);
        }
        return layer;
    },
    grantGold(st, amount) {
        if (!st || amount <= 0) return;
        if (st === Game.st) Game.addGold(amount);
        else st.earnGold(amount);
        if (this._ctx?.card && this._ctx.st === st) {
            this.recordMetric(st, this._ctx.card, 'gold', amount);
            this.queueVisual('reward', st.pos, 132);
        }
    },
    addBurn(st, target, dps, dur) {
        if (!target?.alive || dps <= 0 || dur <= 0) return;
        this.burns.push({ st, card: this._ctx?.card || null, target, dps, next: Game.time + 0.5, end: Game.time + dur });
        this.queueVisual('burn', target, 102);
    },
    headliners: {
        maestro: ['Maestro', 'Mỗi lượt chọn có tối đa bốn Lõi.'],
        superfans: ['Superfans', 'Tăng 60% kinh nghiệm nhận được trong trận.'],
        trueDamage: ['True Damage', 'Hạ gục tướng hoặc phá trụ có thể làm rơi Đe cho đội. Tối đa một Đe Lăng Kính mỗi đội.'],
        arcade: ['Arcade', 'Mỗi lần hạ gục hoặc hỗ trợ hạ gục tướng cho một xu. Dùng 4 xu để hồi sinh tại bệ đá khi đang chết.']
    },
    effect(key) {
        if (!Object.hasOwn(AugmentEffects, key)) return null;
        const effect = AugmentEffects[key];
        const hooks = ['stats', 'derivedStats', 'adMultiplier', 'attackProc', 'abilityCrit', 'mobility', 'critical',
            'damage', 'damageScale', 'damageDealt', 'extraTrueDamage', 'hurt', 'spellCast', 'takedown',
            'attackHit', 'abilityResolved', 'activate', 'tick', 'healthChanged', 'death', 'cannon', 'castSpell'];
        return effect && hooks.some(hook => typeof effect[hook] === 'function') ? effect : null;
    },
    eligible(key, st) {
        const effect = this.effect(key);
        return !!effect && (!effect.map || effect.map === Mode.skin) && (!effect.playerOnly || !st?.isBot) && (!effect.eligible || effect.eligible(st));
    },
    augment(st, key) { return st?.augments.find(a => a.key === key); },
    value(card, key) { return Number((card?.spell?.dataValues?.[key]?.[0] ?? 0).toFixed(6)); },
    dispatch(st, hook, ...args) {
        const trackHeal = hook === 'critical' || hook === 'damage' || hook === 'takedown' || hook === 'spellCast' || hook === 'hurt';
        const detail = hook === 'attackHit' ? { target: args[0], attack: args[1] } :
            hook === 'damageDealt' ? { target: args[0], attack: args[3]?.attack === 'basic' ? 'basic' : 'ability' } :
            hook === 'critical' ? { target: args[2], attack: args[0] ? 'basic' : 'ability' } : null;
        for (const card of st.augments) {
            const fn = AugmentEffects[card.key]?.[hook];
            if (!fn) continue;
            const beforeHp = trackHeal ? st.hp : 0;
            this.withContext(st, card, () => {
                fn(st, card, ...args);
                if (trackHeal && !this._ctx.healedTracked && st.hp > beforeHp + 0.05) {
                    this.recordMetric(st, card, 'heal', st.hp - beforeHp);
                    this.queueRestoration(st);
                }
            }, detail);
        }
    },
    addStats(st, add) {
        // Thứ tự đăng ký giữ các hệ số khuếch đại chỉ số sau các Lõi cộng chỉ số.
        for (const [key, effect] of Object.entries(AugmentEffects)) {
            if (!effect.stats) continue;
            const card = this.augment(st, key);
            if (!card) continue;
            const before = this._captureAdd(add);
            effect.stats(st, card, add);
            this._diffAdd(st, card, before, add);
        }
    },
    addDerivedStats(st, add, base) {
        for (const [key, effect] of Object.entries(AugmentEffects)) {
            if (!effect.derivedStats) continue;
            const card = this.augment(st, key);
            if (!card) continue;
            const before = this._captureAdd(add);
            effect.derivedStats(st, card, add, base);
            this._diffAdd(st, card, before, add);
        }
    },
    effectState(st, card) {
        let effects = this.effectStates.get(st);
        if (!effects) this.effectStates.set(st, effects = new Map());
        if (!effects.has(card.id)) effects.set(card.id, {});
        return effects.get(card.id);
    },
    startEffectCooldown(st, card, seconds) {
        const state = this.effectState(st, card);
        if (state.readyAt > Game.time) return false;
        state.readyAt = Game.time + seconds;
        return true;
    },
    reduceCooldown(st, key, seconds = Infinity) {
        let reduced = 0;
        if (st === Game.st) {
            const cd = st.cds[key];
            if (cd && cd.end > Game.time) {
                const prev = cd.end;
                cd.end = Math.max(Game.time, cd.end - seconds);
                reduced = Math.max(0, prev - cd.end);
            }
        } else if (st.cds[key] > Game.time) {
            const prev = st.cds[key];
            st.cds[key] = Math.max(Game.time, st.cds[key] - seconds);
            reduced = Math.max(0, prev - st.cds[key]);
        }
        if (reduced > 0.01 && this._ctx?.card && this._ctx.st === st) {
            this.recordMetric(st, this._ctx.card, 'cdRefund', reduced);
            this.queueVisual('reset', st.pos, 128);
        }
    },
    schedule(st, seconds, apply, persistOnDeath = false) {
        const warning = this._ctx?.warning;
        const visual = warning && Math.abs(warning.dur - seconds) < .02 ? warning : null;
        this.pendingEffects.push({ st, card: this._ctx?.card || null, detail: this._ctx?.detail, at: Game.time + seconds, apply, persistOnDeath, visual });
    },
    tickScheduled(world) {
        // Tác vụ mới tạo trong khi chạy tick được giữ lại cho tick tiếp theo.
        const due = this.pendingEffects.filter(e => e.at <= Game.time);
        this.pendingEffects = this.pendingEffects.filter(e => e.at > Game.time);
        for (const effect of due) if ((!effect.st.dead || effect.persistOnDeath) && !Game.result) {
            if (effect.card) this.withContext(effect.st, effect.card, () => effect.apply(world), effect.detail);
            else effect.apply(world);
        }
    },
    adMultiplier(st) {
        return st.augments.reduce((mult, card) => mult * (AugmentEffects[card.key]?.adMultiplier?.(st, card) ?? 1), 1);
    },
    abilityCrit(st, stats, effects) {
        let multiplier = 1;
        for (const card of st.augments) {
            const factor = AugmentEffects[card.key]?.abilityCrit?.(st, card, stats) ?? 1;
            if (factor > multiplier) {
                multiplier = factor;
                if (effects) {
                    effects.critAugment = card;
                    effects.critMultiplier = factor;
                }
            }
        }
        return multiplier;
    },
    cannonUpgrade(st) {
        for (const card of st.augments) {
            const upgrade = AugmentEffects[card.key]?.cannon?.(st, card);
            if (upgrade) return upgrade;
        }
        return null;
    },
    timedBuff(st, card, dur, statsForStack, max = 1, keySuffix = '') {
        if (st.dead || Game.result || dur <= 0) return;
        const id = 'augment_' + card.id + keySuffix;
        const previous = st.buffs.find(b => b.id === id && b.end > Game.time);
        const stack = Math.min(max, (previous?.stack || 0) + 1);
        const stats = statsForStack(stack);
        const labels = { msFlat: ' tốc độ di chuyển', msPct: '% tốc độ di chuyển', armor: ' giáp', mr: ' kháng phép', as: '% tốc độ đánh', ad: ' SMCK', ap: ' SMPT', omni: '% hút máu toàn phần', haste: ' điểm hồi kỹ năng', lifesteal: '% hút máu', hp: ' máu' };
        const desc = Object.entries(stats).map(([key, amount]) => `+${Math.round(amount * 10) / 10}${labels[key] || (' ' + key)}`).join(' · ');
        const b = { id, dur, stack, stats, fromAugment: true, icon: card.iconSmall, title: card.name, desc };
        if (st === Game.st) Game.addBuff(b);
        else {
            st.buffs = st.buffs.filter(x => x.id !== id);
            st.buffs.push({ ...b, start: Game.time, end: Game.time + dur });
            st.recalc();
        }
        if (!previous || stack > previous.stack || previous.end - Game.time < .32) {
            this.queueVisual('buff', st.pos, 118);
        }
    },
    onMobility(st, from, to) { this.dispatch(st, 'mobility', from, to); },
    onAttackHit(st, target, attack, effects) { this.dispatch(st, 'attackHit', target, attack, effects); },
    onAbilityResolved(st, key) { this.dispatch(st, 'abilityResolved', key); },
    onSpellCast(st, key, cd) {
        this.dispatch(st, 'spellCast', key, cd);
        window.Bots?.noteSpellCast?.(st, key, cd);
    },
    onHurt(st, damage, src) { this.dispatch(st, 'hurt', damage, src); },
    onTakedown(st, victim) {
        if (!st || Game.result) return;
        this.dispatch(st, 'takedown', victim);
    },
    onDamageDealt(st, target, damage, stats, effects) {
        this.dispatch(st, 'damageDealt', target, damage, stats, effects);
        if (!effects?.augment && target?.alive) {
            const src = this.unitOf(st);
            if (!src) return;
            for (const card of st.augments) {
                const bonus = AugmentEffects[card.key]?.extraTrueDamage?.(st, card, target, damage, stats) ?? 0;
                if (bonus > 0 && target.alive) {
                    this.withContext(st, card, () => window.World?.dealDamage(src, target, bonus, 'true', false, false, { augment: true, onHit: false }),
                        { attack: effects?.attack === 'basic' ? 'basic' : 'ability' });
                }
            }
        }
    },
    onDeath(st) {
        this.pendingEffects = this.pendingEffects.filter(effect => {
            if (effect.st !== st || effect.persistOnDeath) return true;
            if (effect.visual) window.World?.stopAugmentEffect(effect.visual);
            return false;
        });
        st.stealthUntil = st.stasisUntil = st.invulnUntil = st.untargetableUntil = 0;
        st.stunUntil = st.fearUntil = st.rootUntil = st.ccImmuneUntil = st.unkillableUntil = st.parryUntil = 0;
        st.channelLockUntil = st.frostTombUntil = 0;
        st.spellMotion = null;
        st._stealthBreak = null;
        const unit = this.unitOf(st);
        if (unit && this.realms.length) {
            for (const rm of this.realms.slice()) {
                if (rm.a === unit || rm.b === unit) {
                    const winner = rm.a === unit ? rm.b : rm.a;
                    this.endRealm(rm, winner);
                }
            }
        }
        this.dispatch(st, 'death');
    },
    stateOf(unit) { return !unit ? null : (unit.isPlayer ? Game.st : unit); },
    isStealthed(unit) {
        const st = this.stateOf(unit);
        return Boolean(st && (st.stealthUntil || 0) > Game.time);
    },
    isStasis(unit) {
        const st = this.stateOf(unit);
        return Boolean(st && (st.stasisUntil || 0) > Game.time);
    },
    isUntargetable(unit) {
        const st = this.stateOf(unit);
        return Boolean(st && ((st.stasisUntil || 0) > Game.time || (st.untargetableUntil || 0) > Game.time));
    },
    isInvulnerable(unit) {
        const st = this.stateOf(unit);
        return Boolean(st && ((st.invulnUntil || 0) > Game.time || (st.stasisUntil || 0) > Game.time || (st.untargetableUntil || 0) > Game.time));
    },
    isImmuneCC(unit) {
        const st = this.stateOf(unit);
        return Boolean(st && ((st.ccImmuneUntil || 0) > Game.time || (st.stasisUntil || 0) > Game.time || (st.untargetableUntil || 0) > Game.time));
    },
    isHardCC(unit) {
        const st = this.stateOf(unit);
        if (!st) return false;
        const u = unit?.isPlayer || unit?.isBot ? unit : this.unitOf(st);
        const t = Game.time;
        return Boolean((u?.airUntil || 0) > t || (st.stunUntil || 0) > t || (st.fearUntil || 0) > t || (st.stasisUntil || 0) > t);
    },
    isActionLocked(unit) {
        const st = this.stateOf(unit);
        if (!st) return false;
        const t = Game.time;
        return Boolean((st.channelLockUntil || 0) > t || (st.spellMotion && st.spellMotion.end > t));
    },
    isFrozenPose(unit) {
        const st = this.stateOf(unit);
        if (!st) return false;
        const t = Game.time;
        return Boolean((st.stasisUntil || 0) > t || (st.frostTombUntil || 0) > t);
    },
    lockAction(st, dur, facing = null) {
        if (!st || dur <= 0) return;
        st.channelLockUntil = Math.max(st.channelLockUntil || 0, Game.time + dur);
        st.dest = null;
        st.target = null;
        if (facing != null) st.facing = facing;
        if (st === Game.st) {
            window.World?.interruptBasicAttack();
            if (window.World) window.World.walkRoute = null;
        } else {
            st.route = null;
            st.kit?.cancelBasicAttack(null, true);
        }
    },
    startMotion(st, opts) {
        if (!st?.pos) return null;
        const dur = Math.max(0.08, opts.dur || 0.25);
        const card = this._ctx?.card || opts.card || null;
        const from = { x: st.pos.x, y: st.pos.y };
        const to = { x: opts.to.x, y: opts.to.y };
        if (opts.lock !== false) this.lockAction(st, dur, opts.keepFacing ? null : Math.atan2(to.y - from.y, to.x - from.x));
        const motion = {
            from, to, start: Game.time, end: Game.time + dur,
            peak: opts.peak || 0,
            kind: opts.kind || 'dash',
            keepFacing: Boolean(opts.keepFacing),
            triggerMobility: opts.triggerMobility !== false,
            card,
            hitSet: new Set(),
            onStep: opts.onStep || null,
            onEnd: opts.onEnd || null,
            lastTrail: { ...from },
            trailColor: opts.trailColor || null
        };
        st.spellMotion = motion;
        return motion;
    },
    motionLift(st) {
        const m = st?.spellMotion;
        if (!m || !m.peak) return 0;
        const k = Math.max(0, Math.min(1, (Game.time - m.start) / Math.max(0.01, m.end - m.start)));
        return Math.sin(k * Math.PI) * m.peak;
    },
    tickMotions(world) {
        const units = [world.playerUnit, ...Bots.list].filter(u => u?.alive);
        const now = Game.time;
        for (const u of units) {
            const st = this.stateOf(u);
            const m = st?.spellMotion;
            if (!m) continue;
            const span = Math.max(0.01, m.end - m.start);
            const k = Math.max(0, Math.min(1, (now - m.start) / span));
            const ease = m.kind === 'leap' ? k : (1 - (1 - k) * (1 - k));
            const nx = m.from.x + (m.to.x - m.from.x) * ease;
            const ny = m.from.y + (m.to.y - m.from.y) * ease;
            const pt = Mode.clampToLane({ x: nx, y: ny });
            this.clampToRealm(u, pt);
            st.pos.x = pt.x;
            st.pos.y = pt.y;
            if (!m.keepFacing) st.facing = Math.atan2(m.to.y - m.from.y, m.to.x - m.from.x);
            if (m.trailColor && dist(m.lastTrail, pt) >= 95) {
                const runTrail = () => world.augmentFx({ type: 'dash', phase: 'trail', x: m.lastTrail.x, y: m.lastTrail.y, x2: pt.x, y2: pt.y, dur: 0.28, color: m.trailColor });
                if (m.card) this.withContext(st, m.card, runTrail); else runTrail();
                m.lastTrail = { x: pt.x, y: pt.y };
            }
            if (m.onStep) {
                if (m.card) this.withContext(st, m.card, () => m.onStep(k, pt, world, m));
                else m.onStep(k, pt, world, m);
            }
            if (k >= 1) {
                st.spellMotion = null;
                if (m.triggerMobility && dist(m.from, st.pos) > 4) this.onMobility(st, m.from, st.pos);
                if (m.onEnd) {
                    if (m.card) this.withContext(st, m.card, () => m.onEnd(st.pos, world, m));
                    else m.onEnd(st.pos, world, m);
                }
            }
        }
    },
    isRooted(unit) {
        const st = this.stateOf(unit);
        return Boolean(st && (st.rootUntil || 0) > Game.time);
    },
    grantStealth(st, dur, onBreak = null) {
        if (!st || st.dead || dur <= 0) return;
        st.stealthUntil = Math.max(st.stealthUntil || 0, Game.time + dur);
        if (onBreak) st._stealthBreak = onBreak;
        if (this._ctx?.card) {
            window.World?.augmentFx({ type: 'circle', phase: 'stealth', x: st.pos.x, y: st.pos.y, r: 145, dur: 0.72, color: '#9c78ff' });
        }
    },
    breakStealth(st, reason = 'act') {
        if (!st || !(st.stealthUntil > Game.time)) return false;
        st.stealthUntil = 0;
        st.lastStealthBreakAt = Game.time;
        st.lastStealthBreakReason = reason;
        const fn = st._stealthBreak;
        st._stealthBreak = null;
        if (fn) fn(reason);
        return true;
    },
    knockUp(unit, duration, peak) {
        const time = Game.time;
        if (unit.airUntil > time) {
            unit.airUntil = Math.max(unit.airUntil, time + duration);
            unit.airPeak = Math.max(unit.airPeak, peak);
        } else {
            unit.airStart = time;
            unit.airUntil = time + duration;
            unit.airPeak = peak;
        }
        if (!unit.isChamp || duration < .075) return;
        for (const bot of window.Bots?.list || []) {
            if (bot.rival && bot.champ.id === 'Yasuo' && bot.alive && bot.team !== unit.team && bot.ranks.R &&
                bot.kit?.a.cdLeft('R') <= 0 && dist(bot, unit) <= YasuoRules.R.range + unit.r) {
                bot.nextThink = Math.min(bot.nextThink, time);
            }
        }
    },
    airborneLift(unit) {
        const time = Game.time;
        if (!(unit.airUntil > time)) return 0;
        const rise = (time - unit.airStart) / .22, fall = (unit.airUntil - time) / .28;
        return (unit.airPeak || 200) * Math.sin(Math.max(0, Math.min(1, rise, fall)) * Math.PI / 2);
    },
    animateAirborne(units) {
        const time = Game.time;
        for (const unit of units) {
            if (!(unit.airUntil > time) || !unit.alive) { units.delete(unit); continue; }
            if (unit.mesh && !unit.practiceDummy) unit.mesh.position.y += this.airborneLift(unit);
        }
    },
    applyCC(src, target, type, dur, origin = null) {
        if (!target?.alive || target.kind || dur <= 0) return 0;
        if (this.isImmuneCC(target)) {
            window.World?.float(target, 'Miễn khống chế', 'immune');
            return 0;
        }
        const st = this.stateOf(target);
        const stats = target.isPlayer ? Game.s : target.s;
        const ten = (type === 'air' || type === 'knockback') ? 0 : Math.min(75, stats?.tenacity || 0);
        const finalDur = Math.max(0.25, dur * (1 - ten / 100));
        const t = Game.time;
        if (!target.practiceDummy && st) {
            if (type === 'stun') {
                st.stunUntil = Math.max(st.stunUntil || 0, t + finalDur);
                st.recall = null;
                if (target.isPlayer) window.World?.interruptBasicAttack();
                else target.kit?.cancelBasicAttack(null, true);
            } else if (type === 'fear') {
                st.fearUntil = Math.max(st.fearUntil || 0, t + finalDur);
                const o = origin || src || { x: target.x + 1, y: target.y };
                st.fearFrom = { x: o.x, y: o.y };
                st.recall = null;
                if (target.isPlayer) window.World?.interruptBasicAttack();
                else target.kit?.cancelBasicAttack(null, true);
            } else if (type === 'root') {
                st.rootUntil = Math.max(st.rootUntil || 0, t + finalDur);
            } else if (type === 'slow') {
                st.slowUntil = Math.max(st.slowUntil || 0, t + finalDur);
            } else if (type === 'air') {
                const kit = src?.isPlayer ? window.World?.kit : src?.kit;
                if (kit?.knockUp) kit.knockUp(target, finalDur, 185);
                else this.knockUp(target, finalDur, 185);
                st.recall = null;
            }
        }
        const ccLabels = { stun: 'Choáng!', fear: 'Hoảng Sợ!', root: 'Trói Chân!', air: 'Hất Tung!' };
        if (ccLabels[type]) window.World?.float(target, ccLabels[type], 'magic');
        const phase = type === 'fear' ? 'fear' : type === 'stun' ? 'stun' : type === 'root' ? 'root' : 'impact';
        const color = type === 'fear' ? '#c855ff' : type === 'stun' ? '#ffe066' : type === 'root' ? '#70e8ff' : '#9ed4ff';
        if (this._ctx?.card) {
            window.World?.augmentFx({ type: 'circle', phase, x: target.x, y: target.y, r: Math.max(85, (target.r || 65) + 32), dur: Math.min(1.5, Math.max(0.55, finalDur)), color, subjectTeam: target.team });
            if (type === 'fear') window.World?.gameSound?.('aug_fear', target, target.team);
            this.recordMetric(this._ctx.st, this._ctx.card, 'ccSec', finalDur);
        }
        return finalDur;
    },
    cleanse(st) {
        if (!st) return;
        st.stunUntil = st.fearUntil = st.rootUntil = st.slowUntil = 0;
        st.sorakaSlowUntil = st.silencedUntil = 0;
        const unit = this.unitOf(st);
        if (unit) this.burns = this.burns.filter(b => b.target !== unit);
        this.queueVisual('restore', st.pos, 155);
    },
    displace(target, toX, toY, world = window.World) {
        if (!target?.alive || target.kind || target.practiceDummy || this.isImmuneCC(target)) return false;
        const st = this.stateOf(target);
        if (!st?.pos) return false;
        const clamped = Mode.clampToLane(Nav.ready ? Nav.fix({ x: toX, y: toY }, 52) : { x: toX, y: toY });
        this.clampToRealm(target, clamped);
        st.pos.x = clamped.x;
        st.pos.y = clamped.y;
        if (target.isPlayer) { st.dest = null; world?.walkRoute && (world.walkRoute = null); }
        else { st.dest = null; st.route = null; }
        return true;
    },
    isBehind(attacker, target) {
        if (!attacker || !target) return false;
        let fx, fy;
        if (target.practiceDummy && target.mesh) {
            // Cọc gỗ hướng mặt về hướng mesh.rotation.y (hệ 3D: +Z là -y game)
            const rot = target.mesh.rotation.y;
            fx = Math.sin(rot);
            fy = -Math.cos(rot);
        } else {
            const ang = target.isPlayer ? (Game.st.facing ?? 0) : (target.facing ?? 0);
            fx = Math.cos(ang);
            fy = Math.sin(ang);
        }
        const dx = attacker.x - target.x, dy = attacker.y - target.y;
        const len = Math.hypot(dx, dy) || 1;
        return (dx * fx + dy * fy) / len < -0.10;
    },
    isActiveSpellCard(card) {
        return Boolean(card && typeof AugmentEffects[card.key]?.castSpell === 'function');
    },
    preferredSpellSlot(st) {
        const sums = st?.summoners || st?.sums;
        if (sums && sums[1] === 'SummonerFlash' && sums[0] !== 'SummonerFlash') return 0;
        return 1;
    },
    spellSlotKeyOf(st, cardKey) {
        if (st?.augmentSpells?.[0]?.key === cardKey) return 'D';
        if (st?.augmentSpells?.[1]?.key === cardKey) return 'F';
        return this.preferredSpellSlot(st) === 0 ? 'D' : 'F';
    },
    assignAugmentSpell(st, card, chosenSlot = null) {
        if (!st || !card || typeof AugmentEffects[card.key]?.castSpell !== 'function') return false;
        const slot = (chosenSlot === 0 || chosenSlot === 1) ? chosenSlot : this.preferredSpellSlot(st);
        const other = slot === 0 ? 1 : 0;
        st.augmentSpells ||= {};
        if (st.augmentSpells[other]?.key === card.key) delete st.augmentSpells[other];
        st.augmentSpells[slot] = { key: card.key, cardId: card.id };
        const slotKey = slot === 0 ? 'D' : 'F';
        if (st.cds?.[slotKey]) delete st.cds[slotKey];
        if (st === Game.st && window.HUD) {
            HUD.syncSummonerSlots?.();
            HUD.dirty = true;
        }
        return true;
    },
    activeSpellForSlot(st, slot) {
        if (!st?.augments?.length) return null;
        let key = null, card = null;
        const assigned = st.augmentSpells?.[slot];
        if (assigned) {
            card = st.augments.find(c => c.key === assigned.key || c.id === assigned.cardId);
            key = card?.key;
        }
        if (!card && !st.augmentSpells && this.preferredSpellSlot(st) === slot) {
            for (let i = st.augments.length - 1; i >= 0; i--) {
                const c = st.augments[i];
                if (typeof AugmentEffects[c.key]?.castSpell === 'function') { card = c; key = c.key; break; }
            }
        }
        if (!card || !key) return null;
        const effect = AugmentEffects[key];
        if (!effect?.castSpell) return null;
        const spec = typeof effect.spell === 'function' ? effect.spell(st, card) : (effect.spell || {});
        return { card, effect, spec, slot, slotKey: slot === 0 ? 'D' : 'F' };
    },
    castAugmentSpell(st, slot, aim, world = window.World) {
        const active = this.activeSpellForSlot(st, slot);
        if (!active) return false;
        const { card, effect, spec, slotKey } = active;
        const isPlayer = st === Game.st;
        const unit = this.unitOf(st, world);
        if (Game.result || !unit || st.dead || st.frostgate?.flight || st.cannonFlight) return true;
        if (this.isStasis(unit) || (st.channelLockUntil || 0) > Game.time) { if (isPlayer) Sfx.play('error'); return true; }
        if (!spec.usableWhileCC && this.isHardCC(unit)) { if (isPlayer) Sfx.play('error'); return true; }
        const state = this.effectState(st, card);
        const recasting = Boolean(state.recastUntil > Game.time);
        const cdLeft = isPlayer ? Game.cdLeft(slotKey) : Math.max(0, (st.cds?.[slotKey] || 0) - Game.time);
        if (!recasting && cdLeft > 0) {
            if (isPlayer) Sfx.play('error');
            return true;
        }
        if (isPlayer) world?.transport?.stop();
        if (!spec.keepStealth) this.breakStealth(st, 'spell');
        const targetAim = aim || st.pos;
        const res = this.withContext(st, card, () => effect.castSpell(st, card, targetAim, world, { recasting, slot, slotKey }));
        if (res === false) {
            if (isPlayer) { Chat.sys('Không có mục tiêu trong tầm.'); Sfx.play('error'); }
            return true;
        }
        const team = isPlayer ? 'order' : st.team;
        if (res === 'recast') {
            if (isPlayer) HUD.flash(slotKey);
            else st.kit?.a?.flash(slotKey);
            world?.gameSound?.(spec.sound || 'aug_recast', st.pos, team);
            if (spec.layerSound) world?.gameSound?.(spec.layerSound, st.pos, team);
            return true;
        }
        const baseCd = (typeof res === 'object' && res?.cd != null) ? res.cd : (typeof res === 'number' ? res : (spec.cooldown || 60));
        if (isPlayer) {
            Game.startCd(slotKey, baseCd);
            HUD.flash(slotKey);
        } else {
            st.kit?.a?.startCd(slotKey, baseCd);
            st.kit?.a?.flash(slotKey);
        }
        this.recordMetric(st, card, 'casts', 1);
        const snd = recasting ? (spec.recastSound || 'aug_recast') : (spec.sound || 'aug_prism');
        world?.gameSound?.(snd, st.pos, team);
        if (!recasting && spec.layerSound) world?.gameSound?.(spec.layerSound, st.pos, team);
        return true;
    },
    startRealm(st, target, opts = {}) {
        const caster = this.unitOf(st);
        if (!caster || !target?.alive) return null;
        for (const rm of this.realms.slice()) {
            if (rm.a === caster || rm.b === caster || rm.a === target || rm.b === target) this.endRealm(rm, null);
        }
        const r = opts.r || 560;
        const dur = opts.dur || 5.5;
        const mid = Mode.clampToLane({ x: (caster.x + target.x) * 0.5, y: (caster.y + target.y) * 0.5 });
        const card = this._ctx?.card || opts.card || null;
        const rm = {
            id: ++this._realmSeq,
            a: caster, b: target, stA: st, stB: this.stateOf(target),
            cx: mid.x, cy: mid.y, r,
            start: Game.time, end: Game.time + dur,
            color: opts.color || '#2ce0b8',
            edgeColor: opts.edgeColor || '#b77eff',
            augmentKey: card?.key || opts.augmentKey || 'Custom_SpellDeathRealm',
            card,
            onTick: opts.onTick || null,
            onEnd: opts.onEnd || null,
            onKill: opts.onKill || null,
            nextTick: Game.time + (opts.interval || 1),
            interval: opts.interval || 1
        };
        this.realms.push(rm);
        this.clampToRealm(caster, st.pos);
        if (!target.practiceDummy && rm.stB?.pos) this.clampToRealm(target, rm.stB.pos);
        window.World?.augmentFx({ type: 'ult', phase: 'realm', x: mid.x, y: mid.y, r, dur: 0.95, color: rm.color });
        if (st === Game.st || target.isPlayer) {
            Chat.sys(`⚔ Chiều Không Gian [${card?.name || 'Vương Quốc'}] đã mở ra (${dur.toFixed(1)}s)!`, 'team');
        }
        return rm;
    },
    realmOf(unit) {
        if (!unit || !this.realms.length) return null;
        for (let i = 0; i < this.realms.length; i++) {
            const rm = this.realms[i];
            if (rm.a === unit || rm.b === unit) return rm;
        }
        return null;
    },
    sameRealm(u1, u2) {
        if (!this.realms.length) return true;
        return this.realmOf(u1) === this.realmOf(u2);
    },
    clampToRealm(unit, pos) {
        if (!pos || !this.realms.length) return pos;
        const rm = this.realmOf(unit);
        if (!rm) return pos;
        const dx = pos.x - rm.cx, dy = pos.y - rm.cy;
        const d = Math.hypot(dx, dy);
        const lim = Math.max(60, rm.r - 42);
        if (d > lim) {
            pos.x = rm.cx + dx / d * lim;
            pos.y = rm.cy + dy / d * lim;
        }
        return pos;
    },
    endRealm(rm, winner = null) {
        const idx = this.realms.indexOf(rm);
        if (idx < 0) return;
        this.realms.splice(idx, 1);
        const run = () => {
            if (winner && rm.onKill) rm.onKill(winner, rm);
            if (rm.onEnd) rm.onEnd(winner, rm);
            window.World?.gameSound?.('aug_realmEnd', { x: rm.cx, y: rm.cy }, rm.a?.team);
            window.World?.augmentFx({ type: 'circle', phase: 'burst', x: rm.cx, y: rm.cy, r: rm.r * 0.85, dur: 0.55, color: rm.edgeColor });
        };
        if (rm.card && rm.stA) this.withContext(rm.stA, rm.card, run);
        else run();
    },
    tickRealms(world) {
        if (!this.realms.length) return;
        const now = Game.time;
        for (const rm of this.realms.slice()) {
            if (!rm.a?.alive || !rm.b?.alive || now >= rm.end) {
                const winner = !rm.b?.alive && rm.a?.alive ? rm.a : (!rm.a?.alive && rm.b?.alive ? rm.b : null);
                this.endRealm(rm, winner);
                continue;
            }
            if (rm.stA?.pos) this.clampToRealm(rm.a, rm.stA.pos);
            if (!rm.b.practiceDummy && rm.stB?.pos) this.clampToRealm(rm.b, rm.stB.pos);
            if (rm.onTick && now >= rm.nextTick) {
                rm.nextTick += rm.interval;
                if (rm.card && rm.stA) this.withContext(rm.stA, rm.card, () => rm.onTick(rm, world));
                else rm.onTick(rm, world);
            }
        }
    },
    exportRealms() {
        if (!this.realms.length) return null;
        return this.realms.map(rm => [
            rm.id, Math.round(rm.cx), Math.round(rm.cy), Math.round(rm.r),
            Math.round(rm.start * 100) / 100, Math.round(rm.end * 100) / 100,
            rm.color, rm.edgeColor, rm.augmentKey,
            rm.a?.isPlayer ? 'player' : (rm.a?.onlineId || ''),
            rm.b?.isPlayer ? 'player' : (rm.b?.onlineId || '')
        ]);
    },
    addZone(st, opts) {
        const card = this._ctx?.card || opts.card || null;
        const z = {
            id: ++this._zoneSeq,
            st, card, team: st === Game.st ? 'order' : st.team,
            x: opts.x, y: opts.y, r: opts.r || 260,
            start: Game.time, end: Game.time + (opts.dur || 4),
            interval: opts.interval || 0.5,
            nextTick: Game.time + (opts.firstDelay ?? 0),
            color: opts.color || '#78d8ff',
            phase: opts.phase || 'warning',
            triggerRadius: opts.triggerRadius || 0,
            oneShot: Boolean(opts.oneShot),
            persistOnDeath: Boolean(opts.persistOnDeath),
            onTick: opts.onTick || null,
            onTrigger: opts.onTrigger || null,
            onEnd: opts.onEnd || null,
            nextFx: 0, fxInterval: opts.fxInterval || 0.9,
            data: opts.data || {}
        };
        this.zones.push(z);
        return z;
    },
    tickZones(world) {
        if (!this.zones.length) return;
        const now = Game.time;
        this.zones = this.zones.filter(z => {
            if (!z.persistOnDeath && z.st?.dead) return false;
            const run = fn => (z.card && z.st) ? this.withContext(z.st, z.card, fn) : fn();
            if (now >= z.nextFx && now < z.end) {
                z.nextFx = now + z.fxInterval;
                run(() => world.augmentFx({
                    type: 'circle', phase: z.phase, x: z.x, y: z.y, r: z.r,
                    dur: Math.min(z.fxInterval + 0.15, Math.max(0.25, z.end - now)),
                    color: z.color
                }));
            }
            if (z.triggerRadius > 0 && z.onTrigger) {
                const src = this.unitOf(z.st, world);
                const hit = src && world.hitList(z.team).find(u => u.alive && !this.isUntargetable(u) && this.sameRealm(src, u) && dist(u, z) <= z.triggerRadius + (u.r || 0));
                if (hit) {
                    run(() => z.onTrigger(z, hit, world));
                    if (z.oneShot) return false;
                }
            }
            if (z.onTick && now >= z.nextTick && now < z.end) {
                z.nextTick += z.interval;
                run(() => z.onTick(z, world));
            }
            if (now >= z.end) {
                if (z.onEnd) run(() => z.onEnd(z, world));
                return false;
            }
            return true;
        });
    },
    attackProc(st, stats, target) {
        return st.augments.reduce((sum, card) => sum + (AugmentEffects[card.key]?.attackProc?.(st, card, stats, target) ?? 0), 0);
    },
    runAttackProcs(st, stats, target, attack, apply) {
        for (const card of st.augments) {
            if (!target?.alive) break;
            const fn = AugmentEffects[card.key]?.attackProc;
            if (!fn) continue;
            const amount = this.withContext(st, card, () => fn(st, card, stats, target) ?? 0);
            if (amount > 0) this.withContext(st, card, () => apply(card, amount), { attack });
        }
    },
    onCriticalHit(st, basic, damage, target) {
        if (st.dead || damage <= 0 || Game.result) return;
        this.dispatch(st, 'critical', basic, damage, target);
        if (!basic || !target) return;
        for (const card of st.augments) {
            const stat = AUGMENT_CRIT_CONVERSION.get(card.key);
            if (stat && this.effectState(st, card).finalStats?.[stat] > 0) {
                this.augmentVisual(st, card, 'critFacet', target, 120,
                    { kind: 'phys', critical: 1, subjectTeam: target.team, championHit: target.isChamp ? 1 : 0 });
            }
        }
    },
    onDamage(st, damage, stats) { this.dispatch(st, 'damage', damage, stats); },
    reset() {
        window.World?.augmentVfx?.clear();
        this.headliner = Mode.is('mayhem') ? pick(Object.keys(this.headliners)) : null;
        this.rounds = [];
        this.blobs = [];
        this.burns = [];
        this.realms = [];
        this.zones = [];
        this.effectStates = new WeakMap();
        this.pendingEffects = [];
    },
    experience(n) { return this.headliner === 'superfans' ? n * 1.6 : n; },
    arcadeTokens(st) { return st.kills + st.assists - (st.arcadeSpent || 0); },
    arcadeRevive(st, respawn) {
        if (this.headliner !== 'arcade' || Game.result || !st.dead || this.arcadeTokens(st) < 4) return false;
        st.arcadeSpent = (st.arcadeSpent || 0) + 4;
        respawn();
        return true;
    },
    onHealthChanged(st, stats, recalc) {
        this.dispatch(st, 'healthChanged', stats, recalc);
    },
    activate(st, choice, opts = null) {
        if (!this.eligible(choice.key, st) || st.augments.some(card => card.id === choice.id || card.key === choice.key)) return false;
        st.augments.push(choice);
        this.assignAugmentSpell(st, choice, opts?.slot);
        this.withContext(st, choice, () => {
            AugmentEffects[choice.key].activate?.(st, choice);
            if (!st.dead && window.World?.engine) this.queueVisual('acquire', st.pos, 150);
            else this.effectState(st, choice).pendingAcquireVisual = true;
        });
        return true;
    },
    tick(world) {
        if (Game.result || (!Game.st.augments.length && !Bots.list.some(bot => bot.augments.length) && !this.blobs.length && !this.burns.length && !this.pendingEffects.length && !this.realms.length && !this.zones.length)) return;
        if (this.pendingEffects.length) this.tickScheduled(world);
        this.tickMotions(world);
        if (this.realms.length) this.tickRealms(world);
        if (this.zones.length) this.tickZones(world);
        if (this.burns.length) {
            this.burns = this.burns.filter(b => {
                if (!b.target?.alive || Game.time > b.end + 0.05) return false;
                while (Game.time >= b.next && b.next <= b.end + 0.05) {
                    b.next += 0.5;
                    const src = this.unitOf(b.st, world);
                    if (src && b.target.alive) {
                        const deal = () => world.dealDamage(src, b.target, b.dps * 0.5, 'magic', false, false, { augment: true, onHit: false });
                        if (b.card) this.withContext(b.st, b.card, deal, { burn: true });
                        else deal();
                    }
                }
                return b.target.alive && Game.time < b.end;
            });
        }
        const units = [world.playerUnit, ...Bots.list].filter(unit => unit?.alive);
        for (const unit of units) {
            const st = unit.isPlayer ? Game.st : unit;
            for (const card of st.augments) {
                const state = this.effectState(st, card);
                if (!state.pendingAcquireVisual) continue;
                delete state.pendingAcquireVisual;
                this.augmentVisual(st, card, 'acquire', st.pos, 150);
            }
            this.onHealthChanged(st, unit.isPlayer ? Game.s : unit.s, () => unit.isPlayer ? Game.recalc() : unit.recalc());
            this.dispatch(st, 'tick', unit, units, world);
        }
        for (const key in AugmentEffects) AugmentEffects[key].worldTick?.(units, world);
    }
};
