/* ===== Cửa hàng trang bị ===== */
const CORE = {
    Fighter: ['3078', '6631', '3053', '3071', '6333', '3074', '6610', '3161', '6630'],
    Marksman: ['3031', '3036', '3046', '3094', '3085', '6672', '3072', '3153', '3032'],
    Assassin: ['6692', '3142', '6694', '3814', '6676', '6697', '3179', '6698'],
    Mage: ['6655', '3089', '3135', '4645', '3157', '3165', '3100', '3116', '3118'],
    Tank: ['3068', '3075', '3065', '3143', '3110', '2502', '6665', '3742', '3084'],
    Support: ['3190', '3107', '3504', '6617', '3222', '3011', '4005', '3109']
};
const CLASS_MATCH = {
    Fighter: t => t.has('Damage') && (t.has('Health') || t.has('AbilityHaste') || t.has('CooldownReduction') || t.has('LifeSteal') || t.has('Armor')),
    Marksman: t => t.has('AttackSpeed') || t.has('CriticalStrike'),
    Assassin: t => t.has('ArmorPenetration') || (t.has('Damage') && t.has('NonbootsMovement')),
    Mage: t => t.has('SpellDamage'),
    Tank: t => t.has('Health') && (t.has('Armor') || t.has('SpellBlock')) && !t.has('Damage') && !t.has('SpellDamage'),
    Support: t => t.has('ManaRegen') || t.has('GoldPer') || t.has('Aura') || (t.has('HealthRegen') && !t.has('Damage'))
};
const STAT_MATCH = {
    Boots: t => t.has('Boots') || t.has('NonbootsMovement'),
    Mana: t => t.has('Mana') || t.has('ManaRegen'),
    Health: t => t.has('Health') || t.has('HealthRegen'),
    LifeSteal: t => t.has('LifeSteal') || t.has('SpellVamp'),
    AbilityHaste: t => t.has('AbilityHaste') || t.has('CooldownReduction')
};

const Shop = {
    list: [], groups: {}, sel: null, selOwned: -1,
    filter: { text: '', cls: '', stat: '', sort: false },

    catalog() { return Data.itemCatalog.shops[Mode.mayhemContent ? 'mayhem' : 'aram']; },
    valid(it, champion = Game.st.champ.id) {
        return !!(it && this.catalog().items.includes(it.id) &&
            (!it.requiredChampion || it.requiredChampion === champion));
    },
    words(vi, en) { return Data.lang === 'vi_VN' ? vi : en; },

    init() {
        this.list = this.catalog().items.map(id => Data.items[id]).filter(it => this.valid(it));
        this.quickIds = new Set([...this.catalog().quick.consumables, ...this.catalog().quick.boots]);
        this.list.forEach(it => { it._tags = new Set(it.tags); });
        this._rec = new Set(this.coreFor());

        $$('.shop-tabs button').forEach(b => b.addEventListener('click', () => this.tab(b.dataset.tab)));
        $('#shop-search').addEventListener('input', e => { this.filter.text = e.target.value.trim().toLowerCase(); if (this.filter.text) this.tab('all'); this.renderAll(); });
        $$('#shop-classes button[data-class]').forEach(b => b.addEventListener('click', () => {
            $$('#shop-classes button[data-class]').forEach(x => x.classList.remove('active')); b.classList.add('active');
            this.filter.cls = b.dataset.class; this.renderAll();
        }));
        $('#shop-sort').addEventListener('click', () => { this.filter.sort = !this.filter.sort; this.renderAll(); });
        $$('#shop-statfilters button').forEach(b => b.addEventListener('click', () => {
            const was = b.classList.contains('active');
            $$('#shop-statfilters button').forEach(x => x.classList.remove('active'));
            if (!was && b.dataset.stat) b.classList.add('active');
            this.filter.stat = was ? '' : b.dataset.stat; this.renderAll();
        }));
        $('#shop-buy').addEventListener('click', () => this.sel && this.buy(this.sel));
        $('#shop-sell').addEventListener('click', () => this.sell());
        $('#shop-undo').addEventListener('click', () => this.undo());
        $('#shop-close').addEventListener('click', () => this.close());

        this.renderRec();
        this.renderAll();
        this.renderSets();
        this.renderQuick();
        makeDraggable($('#shop'), $('.shop-tabs'));
        makeDraggable($('#shop'), $('#shop-right h5'));
    },

    isOpen() { return !$('#shop').classList.contains('hidden'); },
    toggle() { this.isOpen() ? this.close() : this.open(); },
    open() { $('#shop').classList.remove('hidden'); this.refresh(); },
    close() { $('#shop').classList.add('hidden'); Tip.hide(); this.selOwned = -1; this.updateButtons(); },

    tab(name) {
        $$('.shop-tabs button').forEach(b => b.classList.toggle('active', b.dataset.tab === name));
        $$('.shop-pane').forEach(p => p.classList.toggle('hidden', p.dataset.pane !== name));
    },

    /* ---------- Ô vật phẩm ---------- */
    itemEl(id, opts = {}) {
        const it = Data.items[id];
        if (!it) return el('span');
        const bag = opts.slot !== undefined;
        const recommended = !bag && this._rec.has(id) ? ' rec' : '';
        const card = el('button', { type: 'button', class: 'it' + recommended, 'data-id': id, 'aria-label': it.name });
        card.appendChild(el('img', { src: Data.img.item(id), alt: '', loading: 'lazy' }));
        if (!opts.noPrice) {
            card.appendChild(el('span', { class: 'item-cost' }, it.gold.total || APP.T.free));
            card.appendChild(el('i', { class: 'item-lock', 'aria-hidden': 'true' }));
        }
        if (bag) card.dataset.bagSlot = opts.slot;
        card.addEventListener('click', () => bag ? this.selectOwned(opts.slot) : this.select(id));
        if (!bag) card.addEventListener('dblclick', () => this.buy(id));
        card.addEventListener('contextmenu', ev => {
            ev.preventDefault();
            if (bag) this.sellSlot(opts.slot);
            else this.buy(id);
        });
        Tip.bind(card, () => this.itemTip(id, bag));
        return card;
    },

    itemTip(id, owned) {
        const it = Data.items[id];
        const cost = this.cost(id);
        return {
            icon: Data.img.item(id), title: it.name,
            sub: it.plaintext || '',
            cd: `<span class="tt-gold">${owned ? 'Bán: ' + it.gold.sell : (cost < it.gold.total ? cost + ' (' + it.gold.total + ')' : it.gold.total)}</span>`,
            body: it.description,
            foot: owned ? '' : '<div class="row"><span>' + (this.requirement(it) || this.words('Chuột phải để mua nhanh', 'Right-click to buy')) + '</span></div>'
        };
    },

    /* ---------- Giá có trừ thành phần đã có ---------- */
    resolve(id, inv) {
        const it = Data.items[id];
        let cost = it.gold.base, consumed = [];
        for (const comp of it.from || []) {
            const k = inv.indexOf(comp);
            if (k >= 0) { inv.splice(k, 1); consumed.push(comp); }
            else if (Data.items[comp]) { const r = this.resolve(comp, inv); cost += r.cost; consumed.push(...r.consumed); }
        }
        return { cost, consumed };
    },
    cost(id) { return this.resolve(id, Game.st.items.filter(Boolean)).cost; },

    requirement(it, st = Game.st) {
        if (!this.valid(it, st.champ.id)) return this.words('Trang bị không có trong cửa hàng này.', 'Unavailable in this shop.');
        if (it.rewardOnly) return this.words('Chỉ nhận qua Lõi Công Nghệ.', 'Available through Augments.');
        const level = it.minLevel;
        if (st.level < level) return this.words('Yêu cầu cấp ' + level, 'Requires level ' + level);
        return '';
    },

    quote(id, st = Game.st, canShop = Mode.canShop(), busy = Augments.isOpen() || Anvils.queue.length) {
        const it = Data.items[id], remaining = st.items.filter(Boolean);
        const { cost, consumed } = this.resolve(id, remaining);
        const stackSlot = it.stacks > 1 ? st.items.findIndex((x, i) => x === id && st.stacks[i] < it.stacks) : -1;
        let reason = this.requirement(it, st);
        if (!reason && !canShop) reason = APP.T.shop_locked;
        if (!reason && Anvils.isShopItem(id) && busy) {
            reason = this.words('Hãy hoàn tất lựa chọn đang mở.', 'Finish your current selection.');
        }
        if (!reason && stackSlot < 0 && Object.entries(it.limits).some(([group, limit]) =>
            remaining.filter(owned => Data.items[owned]?.limits[group]).length >= limit)) {
            reason = this.words('Đã đạt giới hạn sở hữu của nhóm trang bị.', 'Item group ownership limit reached.');
        }
        if (!reason && cost > st.gold) reason = APP.T.not_enough;
        if (!reason && !Anvils.isShopItem(id) && stackSlot < 0 && !st.items.includes(null) && !consumed.length) {
            reason = APP.T.inv_full;
        }
        return { cost, consumed, stackSlot, reason };
    },

    missingComponents(ids, owned) {
        const missing = [];
        for (const id of ids) {
            const slot = owned.indexOf(id);
            if (slot >= 0) owned.splice(slot, 1);
            else if (Data.items[id]) missing.push(id);
        }
        return missing.flatMap(id => [id, ...this.missingComponents(Data.items[id].from || [], owned)]);
    },

    componentPlan(id, st = Game.st, canShop = Mode.canShop()) {
        const from = Data.items[id].from || [];
        const draft = { ...this.snapshot(st), champ: st.champ, level: st.level };
        const purchased = [];
        for (;;) {
            const candidates = this.missingComponents(from, draft.items.filter(Boolean))
                .sort((a, b) => Data.items[b].gold.total - Data.items[a].gold.total);
            let next = null;
            for (const component of new Set(candidates)) {
                if (Anvils.isShopItem(component)) continue;
                const quote = this.quote(component, draft, canShop);
                if (!quote.reason) { next = { component, quote }; break; }
            }
            if (!next) break;
            this.applyPurchase(draft, next.component, next.quote);
            purchased.push(next.component);
        }
        return { draft: this.snapshot(draft), purchased };
    },

    snapshot(st = Game.st) {
        return { gold: st.gold, items: st.items.slice(), stacks: st.stacks.slice() };
    },

    buy(id) {
        id = String(id);
        if (Online.guest) { Online.action('buy', { item: id }); return false; }
        const st = Game.st;
        if (!Data.items[id]) return false;
        const quote = this.quote(id);
        const { cost, reason } = quote;
        if (reason) {
            const plan = reason === APP.T.not_enough ? this.componentPlan(id) : null;
            if (!plan?.purchased.length) { Sfx.play('error'); HUD.toast(reason); return false; }
            st.history.push(this.snapshot());
            Object.assign(st, plan.draft);
            this.after();
            HUD.toast(`${this.words('Đã mua mảnh ghép', 'Purchased components')} (${plan.purchased.length})`, Data.img.item(id));
            return true;
        }
        if (Anvils.isShopItem(id)) {
            st.gold -= cost;
            st.history = [];
            st.anvils.push(Anvils.rollTier());
            Anvils.consume();
            this.after();
            return true;
        }
        st.history.push(this.snapshot());
        this.applyPurchase(st, id, quote);
        this.after();
        return true;
    },

    applyPurchase(st, id, { cost, consumed, stackSlot }) {
        if (stackSlot >= 0) {
            st.stacks[stackSlot]++;
        } else {
            for (const component of consumed) {
                const slot = st.items.indexOf(component);
                st.items[slot] = null;
                st.stacks[slot] = 0;
            }
            const free = st.items.indexOf(null);
            st.items[free] = id;
            st.stacks[free] = 1;
        }
        st.gold -= cost;
    },
    after() {
        Game.recalc();
        HUD.dirty = true;
        Sfx.play('buy');
        this.refresh();
    },

    selectOwned(i) {
        this.selOwned = Game.st.items[i] ? i : -1;
        $$('.slot.item').forEach(s => s.classList.toggle('sel-owned', +s.dataset.slot === this.selOwned));
        if (this.selOwned >= 0) this.select(Game.st.items[i], true);
        this.renderBag();
        this.updateButtons();
    },
    sellSlot(i) {
        if (i < 0 || !Game.st.items[i]) return;
        this.selOwned = i;
        this.sell();
    },
    sell() {
        const st = Game.st;
        let i = this.selOwned;
        if ((i < 0 || !st.items[i]) && this.sel) i = st.items.indexOf(this.sel);
        if (i < 0 || !st.items[i]) return;
        if (Online.guest) { Online.action('sell', { item: st.items[i], slot: i }); this.selOwned = -1; return; }
        if (!Mode.canShop()) { Sfx.play('error'); HUD.toast(APP.T.shop_locked); return; }
        const it = Data.items[st.items[i]];
        if (!it?.canSell) return;
        st.history.push(this.snapshot());
        const gain = it.gold ? (it.gold.sell ?? Math.round((it.gold.total || 0) * 0.7)) : 0;
        st.gold += gain;
        st.stacks[i]--;
        if (st.stacks[i] <= 0) { st.items[i] = null; st.stacks[i] = 0; this.selOwned = -1; }
        $$('.slot.item').forEach(s => s.classList.toggle('sel-owned', +s.dataset.slot === this.selOwned));
        HUD.toast(`${APP.T.sold || 'Đã bán'} ${it.name} (+${gain})`, Data.img.item(it.id));
        this.after();
    },
    undo() {
        if (Online.guest) { Online.action('undo'); return; }
        if (!Mode.canShop()) return;
        const st = Game.st, s = st.history.pop();
        if (!s) return;
        Object.assign(st, s);
        this.selOwned = -1;
        $$('.slot.item').forEach(s => s.classList.remove('sel-owned'));
        this.after();
    },
    updateButtons() {
        const st = Game.st;
        const selected = st.items[this.selOwned] || (st.items.includes(this.sel) ? this.sel : null);
        $('#shop-sell').disabled = !Data.items[selected]?.canSell || !Mode.canShop();
        $('#shop-undo').disabled = !(Online.guest ? st.onlineCanUndo : st.history.length) || !Mode.canShop();
        const reason = this.sel ? this.quote(this.sel).reason : '';
        const partial = this.sel && reason === APP.T.not_enough && this.componentPlan(this.sel).purchased.length > 0;
        const buy = $('#shop-buy'), status = $('#shop-status');
        const label = partial ? this.words('Mua mảnh ghép', 'Purchase components') :
            reason && this.requirement(Data.items[this.sel]) ? this.words('Trang bị chưa khả dụng', 'Item unavailable') : APP.T.purchase;
        buy.disabled = !this.sel || (!!reason && !partial);
        if (buy.textContent !== label) buy.textContent = label;
        const message = partial ? this.words('Ưu tiên mảnh đắt nhất có thể mua.', 'Buys the most expensive affordable components first.') : reason;
        if (status.textContent !== message) status.textContent = message;
    },

    /* ---------- Chi tiết ---------- */
    select(id, fromOwned = false) {
        this.sel = id;
        if (!fromOwned) {
            const ownedIdx = id ? Game.st.items.indexOf(id) : -1;
            this.selOwned = ownedIdx;
            $$('.slot.item').forEach(s => s.classList.toggle('sel-owned', +s.dataset.slot === this.selOwned));
        }
        if (!id) return;
        const it = Data.items[id], cost = this.cost(id);
        const into = $('#builds-into'); into.innerHTML = '';
        (it.into || []).filter(x => Data.items[x] && this.valid(Data.items[x])).slice(0, 7).forEach(x => into.appendChild(this.itemEl(x, { noPrice: true })));
        for (let k = into.children.length; k < 7; k++) into.appendChild(el('i'));
        $('#shop-right').classList.remove('empty');

        const d = $('#item-detail'), recipe = $('#shop-recipe');
        recipe.textContent = '';
        d.innerHTML = `<div class="id-head"><img src="${Data.img.item(id)}" alt=""><div><h4>${it.name}</h4>
            <div class="price">${cost}${cost !== it.gold.total ? `<small>(${it.gold.total})</small>` : ''}</div></div></div>`;
        const tree = el('div', { class: 'tree' });
        tree.appendChild(this.itemEl(id));
        if (it.from.length) tree.appendChild(this.recipeBranches(it.from));
        recipe.appendChild(tree);
        d.appendChild(el('div', { class: 'desc' }, cleanDesc(it.description)));
        this.refresh();
    },

    recipeBranches(ids) {
        const row = el('div', { class: 'lvl branches' });
        for (const id of ids) {
            const node = el('div', { class: 'node' });
            node.appendChild(this.itemEl(id));
            const children = Data.items[id].from;
            if (children.length) node.appendChild(this.recipeBranches(children));
            row.appendChild(node);
        }
        return row;
    },

    /* ---------- Tab Tất cả ---------- */
    renderAll() {
        const f = this.filter, box = $('#shop-list');
        let arr = this.list.filter(it => f.text || it.category === 'anvil' || !this.quickIds.has(it.id));
        if (f.text) arr = arr.filter(it => (it.name + ' ' + (it.plaintext || '') + ' ' + (it.colloq || '')).toLowerCase().includes(f.text));
        if (f.cls === 'rec') { const rec = new Set(this.coreFor()); arr = arr.filter(it => rec.has(it.id) || it.category === 'starter'); }
        else if (f.cls) arr = arr.filter(it => CLASS_MATCH[f.cls](it._tags));
        if (f.stat) arr = arr.filter(it => (STAT_MATCH[f.stat] || (t => t.has(f.stat)))(it._tags));
        const order = [
            ['unique', this.words('Trang bị độc nhất', 'Unique items')],
            ['anvil', this.words('Gói trang bị', 'Item packages')],
            ['starter', APP.T.starter], ['basic', APP.T.basic], ['epic', APP.T.epic],
            ['legendary', APP.T.legendary], ['quick', APP.T.consumable],
        ];
        box.innerHTML = '';
        for (const [tier, label] of order) {
            let g = arr.filter(it => it.category === tier);
            if (!g.length) continue;
            g.sort((a, b) => f.sort ? b.gold.total - a.gold.total : a.gold.total - b.gold.total);
            const sec = el('div', { class: 'shop-group' }, `<h5>${label}</h5>`);
            const row = el('div', { class: 'item-row' });
            g.forEach(it => row.appendChild(this.itemEl(it.id)));
            sec.appendChild(row); box.appendChild(sec);
        }
        if (!box.children.length) box.innerHTML = '<p style="color:#666;padding:20px">Không tìm thấy trang bị.</p>';
        this.refresh();
    },

    /* ---------- Tab Đề xuất ---------- */
    coreFor() {
        const tags = Game.st.champ.tags || ['Fighter'];
        let ids = [];
        tags.forEach(t => ids.push(...(CORE[t] || [])));
        ids = [...new Set(ids)].filter(id => Data.items[id] && this.valid(Data.items[id]));
        if (ids.length < 6) {
            const fb = this.list.filter(it => it.category === 'legendary' && tags.some(t => CLASS_MATCH[t] && CLASS_MATCH[t](it._tags))).map(it => it.id);
            ids = [...new Set([...ids, ...fb])];
        }
        return ids.slice(0, 9);
    },
    renderRec() {
        const box = $('#rec-starts'); box.innerHTML = '';
        const starts = this.list.filter(it => it.limits.GuardianItems && it.gold.total <= Mode.cur.startGold).slice(0, 4);
        const pot = this.catalog().quick.consumables.includes('2003') ? '2003' : null;
        const tags = { Damage: 'Physical Offense', SpellDamage: 'Magic Offense', AttackSpeed: 'Fast Auto Attack Item', Health: 'Healing', HealthRegen: 'Healing', Mana: 'Mana' };
        starts.forEach(it => {
            const potN = pot ? Math.min(Data.items[pot].stacks, Math.max(0, Math.floor((Mode.cur.startGold - it.gold.total) / Data.items[pot].gold.total))) : 0;
            const items = [it.id].concat(Array(potN).fill(pot)).filter(Boolean);
            const total = items.reduce((a, id) => a + Data.items[id].gold.total, 0);
            const tagKey = ['AttackSpeed', 'SpellDamage', 'Damage', 'Health', 'Mana'].find(t => it._tags.has(t)) || 'Health';
            const card = el('div', { class: 'rec-start' }, `<h6>${it.name} ${APP.T.start_suffix}</h6>
                <div class="pair"><div class="p"><img src="${Data.img.item(it.id)}" alt=""></div>${potN ? `<em>+</em><div class="p"><img src="${Data.img.item(pot)}" alt=""><b>${potN}</b></div>` : ''}</div>
                <div class="price">${total}</div><span class="tag">${tags[tagKey]}</span>
                <div class="info"><span>i</span></div><div class="good">${APP.T.generally_good}</div>`);
            card.addEventListener('click', () => { $$('.rec-start').forEach(c => c.classList.toggle('sel', c === card)); this.select(it.id); });
            card.addEventListener('dblclick', () => items.forEach(id => this.buy(id)));
            card.title = 'Double-click: buy all';
            box.appendChild(card);
        });
        const core = $('#rec-core'); core.innerHTML = '';
        this.coreFor().forEach(id => core.appendChild(this.itemEl(id)));
        const boots = $('#rec-boots'); boots.innerHTML = '';
        this.catalog().quick.boots.forEach(id => boots.appendChild(this.itemEl(id)));
    },

    /* ---------- Bộ trang bị ---------- */
    renderSets() {
        const core = this.coreFor();
        const boots = this.catalog().quick.boots.filter(id => Data.items[id].gold.total > 300);
        const tank = (CORE.Tank || []).filter(id => Data.items[id] && this.valid(Data.items[id]));
        const sets = [
            { name: `Bộ chuẩn – ${Game.st.champ.name}`, items: [boots[0], ...core.slice(0, 5)] },
            { name: 'Bộ dồn sát thương', items: [boots[1] || boots[0], ...core.slice(2, 7)] },
            { name: 'Bộ chống chịu', items: [boots[2] || boots[0], core[0], ...tank.slice(0, 4)] },
        ];
        const box = $('#shop-sets'); box.innerHTML = '';
        sets.forEach(s => {
            const ids = s.items.filter(Boolean);
            const total = ids.reduce((a, id) => a + Data.items[id].gold.total, 0);
            const div = el('div', { class: 'set' }, `<h6>${s.name}<small>${total} vàng</small></h6>`);
            const row = el('div', { class: 'item-row' });
            ids.forEach(id => row.appendChild(this.itemEl(id)));
            div.appendChild(row);
            box.appendChild(div);
        });
    },

    /* ---------- Cột mua nhanh ---------- */
    renderQuick() {
        const q = $('#shop-quick');
        q.textContent = '';
        const quick = this.catalog().quick;
        for (const [label, items] of [
            [this.words('Dùng nhanh', 'Consumables'), quick.consumables],
            [APP.T.boots, quick.boots],
        ]) {
            const section = el('section', { class: 'qbox' });
            section.appendChild(el('h6', {}, label));
            items.forEach(id => section.appendChild(this.itemEl(id)));
            q.appendChild(section);
        }
        const section = el('section', { class: 'qbox compact' });
        section.appendChild(el('h6', {}, this.words('Túi đồ', 'Inventory')));
        section.appendChild(el('div', { id: 'shop-bag' }));
        q.appendChild(section);
        this.bagSignature = '';
        this.renderBag();
    },

    renderBag() {
        const { items, stacks } = Game.st;
        const signature = items.join(',') + '|' + stacks.join(',') + '|' + this.selOwned;
        if (signature === this.bagSignature) return;
        this.bagSignature = signature;
        const bag = $('#shop-bag');
        bag.replaceChildren(...items.map((id, i) => {
            if (!id) return el('i', { class: 'bag-empty' });
            const card = this.itemEl(id, { noPrice: true, slot: i });
            card.classList.toggle('sel', i === this.selOwned);
            if (stacks[i] > 1) card.appendChild(el('b', { class: 'bag-count' }, stacks[i]));
            return card;
        }));
    },

    /** cập nhật trạng thái đủ/không đủ tiền */
    refresh() {
        if (!this.isOpen()) return;
        const st = Game.st, owned = new Set(st.items.filter(Boolean));
        this.renderBag();
        $$('#shop .it').forEach(e => {
            const id = e.dataset.id, it = Data.items[id];
            if (!it || e.dataset.bagSlot !== undefined) return;
            const c = this.cost(id);
            const locked = !!this.requirement(it);
            e.classList.toggle('locked', locked);
            e.classList.toggle('cant', c > st.gold || locked);
            e.classList.toggle('sel', this.sel === id);
            e.classList.toggle('owned', owned.has(id));
            const sp = e.querySelector('.item-cost');
            if (sp) sp.textContent = c || APP.T.free;
        });
        if (this.sel) {
            const p = $('#item-detail .price');
            if (p) { const c = this.cost(this.sel); p.innerHTML = c + (c !== Data.items[this.sel].gold.total ? `<small>(${Data.items[this.sel].gold.total})</small>` : ''); }
        }
        this.updateButtons();
    }
};
