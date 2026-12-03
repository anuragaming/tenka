/* ===== Bảng điểm (TAB) + đồng đội / đối thủ mô phỏng + kéo thả + tooltip chi tiết ===== */
const BOT_NAMES = ['Blitzcrank', 'Hide on bush', 'Faker Fan', 'Mèo Mập', 'Gà Rán', 'ProVN', 'Bé Ba', 'Kẻ Lang Thang', 'Mây Trắng', 'Rồng Đỏ', 'Sương Mù', 'Tiểu Long'];

const Score = {
    obj: { b: { tower: 0 }, r: { tower: 0 } },

    starterItems(champ) {
        const tag = (champ.tags || [])[0] || 'Fighter';
        // Trang bị khởi đầu ARAM (Vệ Quân + Giày + Bình máu) nếu có trong Data Dragon
        const pref = {
            Tank:     ['2051', '1001', '2003'],
            Mage:     ['3112', '1001', '2003'],
            Support:  ['3112', '1001', '2003'],
            Marksman: ['3184', '1001', '2003'],
            Fighter:  ['3177', '1001', '2003'],
            Assassin: ['3177', '1001', '2003'],
        }[tag] || ['3177', '1001', '2003'];
        const out = pref.filter(id => Data.items[id]);
        if (!out.length && this.legend && this.legend.length) out.push(pick(this.legend));
        return out;
    },

    /** Bảng điểm thực: người chơi + tướng máy (Bots.js). allies/enemies chỉ dùng khi chưa có bot */
    init() {
        this.obj.b.tower = this.obj.r.tower = 0;
        makeDraggable($('#scoreboard'), $('.sc-top'));
        makeDraggable($('#scoreboard'), $('.sc-band'));
        this.bindTooltips();
    },
    bots(team) { return window.Bots ? Bots.list.filter(b => b.team === team) : []; },
    get blue() { return [{ me: true }].concat(this.bots('order')); },
    get red() { return this.bots('chaos'); },

    bindTooltips() {
        const sb = $('#scoreboard');
        if (!sb || sb.dataset.tipBound) return;
        sb.dataset.tipBound = '1';

        sb.addEventListener('mouseover', e => {
            const itEl = e.target.closest('[data-tip-item]');
            if (itEl) {
                const it = Data.items[itEl.dataset.tipItem];
                if (!it) return;
                Tip.show(itEl, {
                    icon: Data.img.item(it.id),
                    title: it.name,
                    sub: it.plaintext || '',
                    cost: it.gold ? `<span class="tt-gold">${it.gold.total} Vàng</span>` : '',
                    body: it.description || ''
                });
                return;
            }
            const sumEl = e.target.closest('[data-tip-sum]');
            if (sumEl) {
                const augKey = sumEl.dataset.tipSumAug || '';
                if (augKey && AugmentEffects[augKey]?.spell) {
                    const augData = Data.augments.find(a => a.key === augKey);
                    const card = augData ? Augments.make(augData) : null;
                    const spec = AugmentEffects[augKey].spell;
                    Tip.show(sumEl, {
                        icon: card?.iconSmall || '',
                        title: spec.name || card?.name || augKey,
                        sub: `Phép bổ trợ từ Lõi · ${card?.name || ''}`,
                        cd: `${Math.round(Mode.summonerCooldown(spec.cooldown || 20))}s`,
                        body: spec.desc || card?.desc || ''
                    });
                    return;
                }
                const s = Data.summonerByKey(sumEl.dataset.tipSum);
                if (!s) return;
                Tip.show(sumEl, {
                    icon: Data.img.spell(s.image.full),
                    title: s.name,
                    sub: 'Phép bổ trợ',
                    cd: `${Math.round(Mode.summonerCooldown(s.cooldown?.[0] || 60))}s`,
                    body: s.description || ''
                });
                return;
            }
            const augEl = e.target.closest('[data-tip-aug]');
            if (augEl) {
                const augId = Number(augEl.dataset.tipAugId || 0);
                const ownerKey = augEl.dataset.tipOwner || '';
                const ownerSt = ownerKey === 'me' ? Game.st : Bots.list.find(b => (b.onlineId || b.name) === ownerKey);
                const augCard = augId && ownerSt ? (ownerSt.augments || []).find(a => a.id === augId) : null;
                if (augCard) {
                    const prov = () => Augments.ownedTooltip(ownerSt, augCard);
                    Tip.show(augEl, prov(), prov);
                    return;
                }
                const rNames = { 1: 'Bạc', 2: 'Vàng', 3: 'Kim Cương' };
                Tip.show(augEl, {
                    icon: augEl.dataset.tipIcon || '',
                    title: augEl.dataset.tipAug,
                    sub: 'Lõi Công Nghệ · ' + (rNames[augEl.dataset.tipTier] || 'Hỗn Loạn'),
                    body: augEl.dataset.tipDesc || ''
                });
                return;
            }
            const chEl = e.target.closest('[data-tip-champ]');
            if (chEl) {
                const c = Data.champions[chEl.dataset.tipChamp];
                if (!c) return;
                Tip.show(chEl, {
                    icon: Data.img.champ(c.id),
                    title: `${c.name} — ${chEl.dataset.tipPlayer || ''}`,
                    sub: `${c.title} · Cấp ${chEl.dataset.tipLvl || 1}`,
                    cd: `KDA: ${chEl.dataset.tipKda || '0/0/0'}`,
                    cost: `Lính: ${chEl.dataset.tipCs || 0}`,
                    body: c.blurb || ''
                });
            }
        });

        sb.addEventListener('mouseout', e => {
            const hit = e.target.closest('[data-tip-item],[data-tip-sum],[data-tip-aug],[data-tip-champ]');
            if (hit && !hit.contains(e.relatedTarget)) Tip.hide(hit);
        });
    },

    blueKills() { return Game.st.kills + this.bots('order').reduce((a, b) => a + b.kills, 0); },
    redKills() { return this.bots('chaos').reduce((a, b) => a + b.kills, 0); },

    combatKey() {
        const players = [Game.st, ...this.bots('order'), ...this.bots('chaos')].map(p =>
            `${p.kills}/${p.deaths}/${p.assists}/${p.cs}/${p.level}/${p.dead ? 1 : 0}/${(p.items || []).filter(Boolean).join(',')}/${(p.augments || []).map(a => a.id).join(',')}`);
        return `${this.obj.b.tower}:${this.obj.r.tower}|${players.join('|')}`;
    },

    refreshCombat() {
        HUD.setText('#tb-blue', this.blueKills());
        HUD.setText('#tb-red', this.redKills());
        HUD.dirty = true;
        if (!$('#scoreboard').classList.contains('hidden')) this.render();
    },

    show(on) {
        $('#scoreboard').classList.toggle('hidden', !on);
        if (on) this.render();
        else Tip.hide();
    },

    row(p) {
        const st = Game.st;
        const unitState = p.me ? st : (p.isBot ? p : null);
        if (p.me) p = { ownerKey: 'me', champ: st.champ, name: st.name, level: st.level, k: st.kills, d: st.deaths, a: st.assists, cs: st.cs, items: (st.items || []).filter(Boolean), trinket: st.trinket || null, sums: st.summoners, me: true, dead: st.dead, respawnIn: st.dead ? Math.max(0, Math.ceil((st.respawnAt || 0) - Game.time)) : 0 };
        else if (p.isBot) p = { ownerKey: p.onlineId || p.name, champ: p.champ, name: p.onlineId ? p.name : p.name + ` <small class="sc-diff">${p.D.name}</small>`, rawName: p.name, level: p.level, k: p.kills, d: p.deaths, a: p.assists, cs: p.cs, items: (p.items || []).filter(Boolean), trinket: p.trinket || null, sums: p.sums || [], dead: p.dead, respawnIn: p.dead ? Math.max(0, Math.ceil((p.respawnAt || 0) - Game.time)) : 0, augs: (p.augments || []).map(a => ({ ...a, icon: a.iconSmall })) };
        const augs = (p.me ? st.augments.map(a => ({ id: a.id, icon: a.iconSmall, name: a.name, desc: a.desc || '', r: a.r })) : (p.augs || [])).slice(0, 6);
        const augI = i => augs[i]
            ? `<i class="ag r${augs[i].r}" style="background-image:url(${augs[i].icon})" data-tip-aug="${Chat.esc(augs[i].name)}" data-tip-aug-id="${augs[i].id || ''}" data-tip-owner="${Chat.esc(p.ownerKey || '')}" data-tip-icon="${augs[i].icon}" data-tip-tier="${augs[i].r}" data-tip-desc="${Chat.esc(augs[i].desc || '')}"></i>`
            : '<i class="ag"></i>';
        const showAugments = st.useAugments;
        const sumImg = (id, slotIdx) => {
            const active = unitState ? Mayhem.activeSpellForSlot(unitState, slotIdx) : null;
            if (active) return `<img src="${active.card.iconSmall}" alt="" data-tip-sum="aug" data-tip-sum-aug="${active.card.key}">`;
            const s = Data.summonerByKey(id);
            return s ? `<img src="${Data.img.spell(s.image.full)}" alt="" data-tip-sum="${s.id}">` : '<i></i>';
        };
        const trinkId = p.trinket || null;
        const items = Array.from({ length: 6 }, (_, i) => p.items[i]
            ? `<i style="background-image:url(${Data.img.item(p.items[i])})" data-tip-item="${p.items[i]}"></i>`
            : '<i></i>').join('')
            + (trinkId ? `<i style="background-image:url(${Data.img.item(trinkId)})" data-tip-item="${trinkId}"></i>` : '<i></i>');
        return `<div class="sc-row ${p.me ? 'me' : ''} ${p.dead ? 'dead' : ''}">
            ${showAugments ? `<div class="sc-augs">${[0, 1, 2, 3, 4, 5].map(augI).join('')}</div>` : ''}
            <div class="sc-mid"><div class="sc-name">${p.rawName ? p.name.replace(p.rawName, Chat.esc(p.rawName)) : Chat.esc(p.name)}${p.respawnIn ? ` <em class="sc-resp">${p.respawnIn}s</em>` : ''}</div><div class="sc-items">${items}</div></div>
            <div class="sc-kda">${p.k}/${p.d}/${p.a}</div>
            <div class="sc-cs">${p.cs}</div>
            <div class="sc-champ" data-tip-champ="${p.champ.id}" data-tip-player="${Chat.esc(p.rawName || p.name)}" data-tip-lvl="${p.level}" data-tip-kda="${p.k}/${p.d}/${p.a}" data-tip-cs="${p.cs}"><img src="${Data.img.champ(p.champ.id)}" alt=""><b>${p.level}</b><s></s></div>
            <div class="sc-sums">${sumImg(p.sums[0], 0)}${sumImg(p.sums[1], 1)}</div>
        </div>`;
    },

    render() {
        $('#sc-team-blue').innerHTML = this.blue.map(p => this.row(p)).join('');
        $('#sc-team-red').innerHTML = this.red.map(p => this.row(p)).join('');
        $('#sc-blue').textContent = this.blueKills();
        $('#sc-red').textContent = this.redKills();
        for (const t of ['b', 'r']) $(`#sc-${t}-tower`).textContent = this.obj[t].tower;
    }
};
