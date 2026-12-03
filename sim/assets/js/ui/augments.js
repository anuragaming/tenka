/* ===== Lõi Công Nghệ – ARAM: Hỗn Loạn =====
 * Dữ liệu 26.23 từ snapshot KIWI cục bộ. Icon tiếp tục tải từ CommunityDragon.
 * Luật (LoL Wiki): chọn ở cấp 3/7/11/15, chỉ khi cửa hàng mở (chết hoặc ở bệ đá cổ);
 * 3 lựa chọn cùng bậc, mỗi thẻ được đổi 1 lần; 4 ô lõi + 1 ô đặc biệt.
 */
const RARITY_NAME = { 1: 'BẠC', 2: 'VÀNG', 3: 'LĂNG KÍNH' };
const RARITY_NAME_EN = { 1: 'SILVER', 2: 'GOLD', 3: 'PRISMATIC' };
const TAG_NAME = {
    vi: { kGeneral: 'Tổng quát', kDamage: 'Sát thương', kResilience: 'Tính bền bỉ', kUtility: 'Đa dụng', kSpeed: 'Tốc độ', kAlly: 'Đồng minh', kQuest: 'Nhiệm vụ', kQuestline: 'Chuỗi nhiệm vụ', kEconomy: 'Kinh tế' },
    en: { kGeneral: 'General', kDamage: 'Damage', kResilience: 'Resilience', kUtility: 'Utility', kSpeed: 'Speed', kAlly: 'Ally', kQuest: 'Quest', kQuestline: 'Questline', kEconomy: 'Economy' }
};
const STAT_LABEL = { ad: 'Sức mạnh công kích', ap: 'Sức mạnh phép thuật', hp: 'Máu', armor: 'Giáp', mr: 'Kháng phép', as: '% Tốc độ đánh', msPct: '% Tốc độ di chuyển', haste: 'Điểm hồi kỹ năng', crit: '% Chí mạng', omni: '% Hút máu toàn phần', lethality: 'Sát lực' };

const ANVIL_LABEL = { mpen: 'Xuyên kháng phép', arpenPct: '% Xuyên giáp', tenacity: '% Kháng hiệu ứng' };

const Augments = {
    choices: [], tier: 1, screens: 0, hidden: false,

    init() {
        $('#aug-close').addEventListener('click', () => this.hide());
        $('#aug-pending').addEventListener('click', () => this.tryOpen(true));
        this.renderOwned();
        this.updatePending();
    },

    available(st) {
        const owned = new Set(st.augments.map(a => a.id));
        return Data.augments.filter(a => a.availability === 'draft' && !owned.has(a.id) && Mayhem.eligible(a.key, st));
    },

    isOpen() { return !$('#augments').classList.contains('hidden'); },

    /** Đạt cấp mốc → thêm 1 lượt chọn */
    grant() {
        const st = Game.st;
        if (!this.available(st).length) return;
        st.augPending = (st.augPending || 0) + 1;
        HUD.toast(APP.T.aug_ready || 'Có Lõi Công Nghệ mới!', APP.hud + 'pt/i_augment.png');
        this.updatePending();
        this.tryOpen();
    },

    /** Mở màn chọn nếu đang được phép (chết / ở bệ đá cổ). force = bấm nút */
    tryOpen(force) {
        if (Mode.is('lab')) return;
        const st = Game.st;
        if (!st || Game.result || !st.augPending || this.isOpen() || Anvils.queue.length) return;
        if (!Mode.canShop()) { if (force) { Chat.sys(APP.T.aug_need_base || 'Chỉ chọn được Lõi khi ở bệ đá cổ hoặc khi đã chết.'); Sfx.play('error'); } return; }
        if (this.hidden && !force) return;
        this.hidden = false;
        if (!this.choices.length) this.roll();
        if (!this.choices.length) return;
        $('#augments').classList.remove('hidden');
    },
    open() { // dùng cho nút Practice Tool: cho thêm 1 lượt
        if (Mode.is('mayhem')) return this.tryOpen(true);
        Game.st.augPending = Math.max(1, Game.st.augPending || 0);
        this.tryOpen(true);
    },
    hide() { this.hidden = true; $('#augments').classList.add('hidden'); $('#mini-tip').classList.add('hidden'); Tip.hide(); this.updatePending(); },
    close() { $('#augments').classList.add('hidden'); $('#mini-tip').classList.add('hidden'); Tip.hide(); this.updatePending(); },

    updatePending() {
        const n = (Game.st && Game.st.augPending) || 0;
        const b = $('#aug-pending');
        if (!b) return;
        b.classList.toggle('hidden', n <= 0 || this.isOpen());
        $('#aug-pending-n').textContent = n;
    },

    /** Bậc ngẫu nhiên cho màn chọn (màn 1 & 2 không cùng là Bạc) */
    pickTier(round = this.screens) {
        if (Mayhem.rounds[round]) return Mayhem.rounds[round];
        const r = Math.random();
        let t = r < .2 ? 3 : r < .6 ? 2 : 1;
        if (round === 1 && Mayhem.rounds[0] === 1 && t === 1) t = 2;
        Mayhem.rounds[round] = t;
        return t;
    },

    availableTier(available, tier) {
        return [1, 2, 3].sort((a, b) => Math.abs(a - tier) - Math.abs(b - tier))
            .find(candidate => available.some(a => a.tier === candidate));
    },

    rerollPool() {
        return this.available(Game.st).filter(a => a.tier === this.tier && !this.roundOffered.has(a.id));
    },

    roll() {
        const st = Game.st;
        const available = this.available(st);
        if (!available.length) {
            this.choices = [];
            st.augPending = 0;
            this.updatePending();
            return;
        }
        this.tier = this.availableTier(available, this.pickTier());
        const cards = shuffle(available.filter(a => a.tier === this.tier));
        const seen = new Set(st.augOffered);
        cards.sort((a, b) => Number(seen.has(a.id)) - Number(seen.has(b.id)));
        const count = Mayhem.headliner === 'maestro' ? 4 : 3;
        const picks = cards.slice(0, count);
        this.roundOffered = new Set(picks.map(a => a.id));
        st.augOffered.push(...picks.filter(a => !seen.has(a.id)).map(a => a.id));
        this.choices = picks.map(a => ({ ...this.make(a), rerolled: false }));
        this.render();
    },

    rerollCard(i) {
        const c = this.choices[i];
        if (!c || c.rerolled) return;
        if (Online.guest) { Online.action('reroll', { choice: c.id }); return; }
        const offered = Game.st.augOffered;
        const pool = this.rerollPool();
        const a = pick(pool.filter(a => !offered.includes(a.id))) || pick(pool);
        if (!a) return;
        this.roundOffered.add(a.id);
        if (!offered.includes(a.id)) offered.push(a.id);
        this.choices[i] = { ...this.make(a), rerolled: true };
        Sfx.play('buy');
        this.render();
    },

    botGrant(bot, brain = null) {
        const available = this.available(bot);
        if (!available.length) return;
        const tier = this.availableTier(available, this.pickTier(bot.augments.length));
        const pool = available.filter(a => a.tier === tier);
        if (bot.rival && bot.champ.id === 'Yasuo' && brain) {
            const draft = brain.draftYasuoAugment(bot, pool, tier);
            if (draft && Mayhem.activate(bot, this.make(draft.card), { slot: draft.slot })) {
                bot.rivalAugmentMomentum = tier === 3 && bot.rivalLastDraft.score >= 34 ? Game.time + 24 : 0;
                if (bot.rivalAugmentMomentum) brain.rivalSay(bot, 'prismatic');
            }
            return;
        }
        const choice = pick(pool);
        if (choice) Mayhem.activate(bot, this.make(choice));
    },

    make(a) {
        const locale = Data.lang;
        const tags = a.tags.length ? a.tags : ["kGeneral"];
        const tagNames = TAG_NAME[locale === "en_US" ? "en" : "vi"];
        const desc = (locale !== 'en_US' && Mayhem.effect(a.key)?.descVi) || Data.augmentDesc(a);
        return {
            id: a.id, key: a.key, name: a.name[locale] || a.name.en_US, r: a.tier,
            tagLabels: tags.map(t => tagNames[t] || t.slice(1)),
            icon: Data.img.augment(a.icon.large),
            iconSmall: Data.img.augment(a.icon.small),
            desc,
            spell: a.rootSpell
        };
    },

    render() {
        const box = $('#aug-cards'); box.innerHTML = '';
        box.dataset.count = this.choices.length;
        $('#augments').dataset.tier = this.tier;
        const canReroll = this.choices.length > 0 && this.rerollPool().length > 0;
        this.choices.forEach((c, i) => {
            const card = el('div', { class: 'aug-card r' + c.r },
                `<i class="ac-glow"></i><i class="ac-hover"></i><i class="ac-bg"></i><i class="ac-edge"></i><i class="ac-sheen"></i><i class="ac-frame"></i>
                 <div class="aug-inner">
                    <img class="aug-icon" src="${c.icon}" alt="" onerror="this.onerror=null;this.src='${c.iconSmall}'">
                    <h3>${c.name}</h3>
                    <div class="aug-tags">${c.tagLabels.map(t => `<span>${t}</span>`).join('')}</div>
                    <div class="desc">${c.desc ? cleanDesc(c.desc) : ''}</div>
                 </div>`);
            card.addEventListener('click', () => this.take(c));
            Tip.bind(card, () => ({ icon: c.iconSmall, title: c.name, sub: c.tagLabels.join(' · '),
                body: c.desc || '' }));
            const used = c.rerolled || !canReroll;
            const rr = el('button', { class: 'aug-reroll' + (used ? ' used' : ''), type: 'button', 'aria-label': 'Đổi lựa chọn Lõi' });
            rr.disabled = used;
            rr.addEventListener('click', e => { e.stopPropagation(); this.rerollCard(i); });
            const wrap = el('div', { class: 'aug-col' });
            wrap.appendChild(card); wrap.appendChild(rr);
            box.appendChild(wrap);
        });
    },

    chooseSpellSlot(card, onPick) {
        const dlg = $('#aug-slot-pick');
        if (!dlg || !Mayhem.isActiveSpellCard(card)) { onPick(null); return; }
        const st = Game.st;
        const spec = AugmentEffects[card.key]?.spell || {};
        $('#aug-slot-icon').src = card.iconSmall || '';
        $('#aug-slot-sub').textContent = `${card.name} → Phép chủ động: ${spec.name || card.name} (nhấn phím D hoặc F)`;
        const pref = Mayhem.preferredSpellSlot(st);
        [0, 1].forEach(slot => {
            const btn = $('#aug-slot-' + slot);
            const active = Mayhem.activeSpellForSlot(st, slot);
            const sum = !active ? Data.summonerByKey(st.summoners[slot]) : null;
            const img = $('img', btn);
            const nameEl = $('.aug-slot-name', btn);
            const hintEl = $('.aug-slot-hint', btn);
            if (active) {
                img.src = active.card.iconSmall;
                nameEl.textContent = active.spec?.name || active.card.name;
                hintEl.textContent = `Đang có Lõi · Thay ô [${slot === 0 ? 'D' : 'F'}]`;
            } else if (sum) {
                img.src = Data.img.spell(sum.image.full);
                nameEl.textContent = sum.name;
                hintEl.textContent = (slot === pref ? 'Khuyên dùng · ' : '') + `Thay ô [${slot === 0 ? 'D' : 'F'}]`;
            }
            btn.classList.toggle('is-pref', slot === pref);
        });
        const cleanup = () => {
            removeEventListener('keydown', onKey, true);
            $('#aug-slot-0').onclick = $('#aug-slot-1').onclick = $('#aug-slot-cancel').onclick = null;
        };
        const pickSlot = slot => {
            cleanup();
            if (dlg.open) dlg.close();
            onPick(slot);
        };
        const cancel = () => {
            cleanup();
            if (dlg.open) dlg.close();
        };
        const onKey = e => {
            if (!dlg.open) return;
            if (e.code === 'KeyD') { e.preventDefault(); e.stopPropagation(); pickSlot(0); }
            else if (e.code === 'KeyF') { e.preventDefault(); e.stopPropagation(); pickSlot(1); }
            else if (e.code === 'Escape') { e.preventDefault(); cancel(); }
        };
        $('#aug-slot-0').onclick = () => pickSlot(0);
        $('#aug-slot-1').onclick = () => pickSlot(1);
        $('#aug-slot-cancel').onclick = cancel;
        dlg.oncancel = () => { cleanup(); };
        addEventListener('keydown', onKey, true);
        if (!dlg.open) dlg.showModal();
    },

    take(c, chosenSlot = null) {
        const st = Game.st;
        if (Game.result || !this.choices.includes(c) || !st.augPending || (Mode.is('mayhem') && !Mode.canShop())) return;
        if (chosenSlot === null && Mayhem.isActiveSpellCard(c)) {
            this.chooseSpellSlot(c, slot => this.take(c, slot));
            return;
        }
        if (Online.guest) { Online.action('augment', { choice: c.id, slot: chosenSlot }); return; }
        if (!Mayhem.activate(st, c, { slot: chosenSlot })) return;
        Tip.hide();
        st.augPending = Math.max(0, (st.augPending || 0) - 1);
        this.screens++;
        this.choices = [];
        Game.recalc();
        HUD.dirty = true;
        Sfx.play('level');
        this.renderOwned();
        if (st.augPending > 0) this.roll();
        if (!this.choices.length) { this.close(); if (Anvils.queue.length) Anvils.next(); }
        this.updatePending();
    },

    ownedTooltip(st, a) {
        if (!a) return null;
        const tierLabel = RARITY_NAME[a.r] || '';
        const tags = a.tagLabels ? a.tagLabels.join(' · ') : '';
        const sub = [tierLabel ? `Lõi ${tierLabel}` : 'Lõi Công Nghệ', tags].filter(Boolean).join(' · ');
        return {
            icon: a.iconSmall || a.icon || '',
            title: a.name,
            sub,
            body: a.desc || '',
            foot: Mayhem.augmentDetailHtml(st, a),
            live: true
        };
    },

    /** Bảng 3x2 ô Lõi trên HUD (ô trống vẫn hiện như client) */
    renderOwned() {
        const box = $('#aug-owned');
        if (!box) return;
        const own = (Game.st && Game.st.augments) || [];
        const n = Math.max(6, Math.ceil(own.length / 3) * 3);
        box.innerHTML = Array.from({ length: n }, (_, i) => own[i]
            ? `<div class="aslot r${own[i].r}"><img src="${own[i].iconSmall}" alt=""></div>`
            : '<div class="aslot empty"></div>').join('');
        $$('.aslot', box).forEach((s, i) => {
            const a = own[i];
            if (a) Tip.bind(s, () => this.ownedTooltip(Game.st, a));
        });
    }
};

/* ===== Đe Chỉ Số (Stat Anvil) – rơi khi hạ gục, dùng khi cửa hàng mở ===== */
const Anvils = {
    ground: [],
    prismaticDrops: new Set(),
    isShopItem(id) { return Mode.mayhemContent && String(id) === '6032'; },
    rollTier() { const r = Math.random(); return r < .15 ? 3 : r < .575 ? 2 : 1; },
    isOpen() { return !$('#anvil-pick').classList.contains('hidden'); },
    hide() { $('#anvil-pick').classList.add('hidden'); },
    reset() { this.ground = []; this.queue = []; this.offer = null; this.prismaticDrops.clear(); this.hide(); },
    drop(at, team = 'order') {
        if (!Mode.cur.anvils || (Mode.is('mayhem') && Mayhem.headliner !== 'trueDamage') || Math.random() > .6) return;
        let tier = this.rollTier();
        if (tier === 3 && this.prismaticDrops.has(team) && Mode.is('mayhem')) tier = 2;
        if (tier === 3) this.prismaticDrops.add(team);
        this.ground.push({ x: at.x + rand(-80, 80), y: at.y + rand(-80, 80), team, tier, until: Game.time + 60 });
    },
    pickup(st = Game.st) {
        if (st.dead) return;
        this.ground = this.ground.filter(a => {
            if (Game.time > a.until) return false;
            if ((!Mode.is('mayhem') || a.team === (st.team || 'order')) && dist(a, st.pos) < 160) {
                st.anvils.push(a.tier);
                if (st.isBot) return false;
                HUD.toast((APP.T.anvil_got || 'Nhặt Đe Chỉ Số') + ' – ' + RARITY_NAME[a.tier], Data.img.item('6032'));
                Sfx.play('gold');
                HUD.dirty = true;
                return false;
            }
            return true;
        });
    },
    /* Bảng chỉ số của Đe theo bậc – biểu tượng lấy từ Map12.wad (ux/cherry/augments/statanvil) */
    STATS: {
        1: [['ad', 'ad', 10], ['ap', 'ap', 18], ['hp', 'hp', 150], ['ar', 'armor', 12], ['mr', 'mr', 12], ['as', 'as', 12], ['ah', 'haste', 8], ['critchance', 'crit', 10], ['apen', 'lethality', 6], ['mpen', 'mpen', 6]],
        2: [['ad', 'ad', 20], ['ap', 'ap', 36], ['hp', 'hp', 300], ['ar', 'armor', 25], ['mr', 'mr', 25], ['as', 'as', 25], ['ah', 'haste', 15], ['critchance', 'crit', 20], ['apen', 'lethality', 12], ['mpen', 'mpen', 12]],
        3: [['hp', 'hp', 500], ['apen', 'arpenPct', 15], ['mpen', 'mpen', 18], ['ms', 'msPct', 8], ['tenacity', 'tenacity', 30], ['vamp', 'omni', 10]]
    },
    TIER_FILE: { 1: 'silver', 2: 'gold', 3: 'prismatic' },
    queue: [],
    icon(t, f) { return `assets/map12/anvil/${this.TIER_FILE[t]}_${f}.png`; },
    /** Biểu tượng Đe đang giữ (bậc cao nhất) cho HUD */
    heldIcon() { const t = Math.max(...Game.st.anvils, ...this.queue); return this.icon(t, t === 1 ? 'pristine' : t === 2 ? 'faith' : 'hp'); },
    apply(st, stat, value) {
        st.anvilStats ||= {};
        st.anvilStats[stat] = (st.anvilStats[stat] || 0) + value;
    },
    consumeBot(st) {
        for (const tier of st.anvils.splice(0)) {
            const [, stat, value] = pick(this.STATS[tier]);
            this.apply(st, stat, value);
        }
        st.recalc();
    },

    /** Cửa hàng mở → dùng Đe: mỗi Đe cho chọn 1 trong 3 chỉ số cùng bậc */
    consume() {
        const st = Game.st;
        if (!st || (!st.anvils.length && !this.queue.length) || Online.guest || !Mode.canShop()) return;
        if (st.anvils.length) {
            this.queue.push(...st.anvils.splice(0));
            HUD.dirty = true;
        }
        if (!Augments.isOpen() && !this.isOpen()) this.next();
    },
    next(version) {
        const box = $('#anvil-pick');
        if (!this.queue.length || !Mode.canShop()) { this.hide(); Augments.tryOpen(); return; }
        const t = this.queue[0];
        $('#ap-title').textContent = (APP.T.anvil_used || 'Dùng Đe Chỉ Số') + ' – ' + RARITY_NAME[t] + (this.queue.length > 1 ? ` (${this.queue.length})` : '');
        const cards = $('#ap-cards'); cards.innerHTML = '';
        this.offer ||= shuffle(this.STATS[t].slice()).slice(0, 3);
        this.offer.forEach(([f, k, v], index) => {
            const lbl = STAT_LABEL[k] || ANVIL_LABEL[k] || k;
            const c = el('button', { class: 'ap-card r' + t }, `<img src="${this.icon(t, f)}" alt=""><b>+${v}${['arpenPct', 'msPct', 'tenacity', 'omni', 'crit', 'as'].includes(k) && !lbl.startsWith('%') ? '%' : ''}</b><span>${lbl}</span>`);
            c.addEventListener('click', () => {
                if (Game.result || !c.isConnected || !this.queue.length || !Mode.canShop()) return;
                if (Online.guest) {
                    Online.action('anvil', { version, index });
                    return;
                }
                const st = Game.st;
                this.apply(st, k, v);
                this.queue.shift();
                this.offer = null;
                Sfx.play('level');
                Game.recalc(); HUD.dirty = true;
                this.next();
            });
            cards.appendChild(c);
        });
        box.classList.remove('hidden');
    }
};
