/* ===== Tính chỉ số tướng theo cấp + trang bị (công thức LMHT) ===== */
const Stats = {
    // hệ số tăng trưởng chính thức: g * (n-1) * (0.7025 + 0.0175 * (n-1))
    growth(per, lvl) { const n = lvl - 1; return per * n * (0.7025 + 0.0175 * n); },
    armorAfterPen(armor, bonusArmor = 0, src, bonusPen = 0, target = null) {
        const shred = target ? Mayhem.resistShred(target) : 0;
        const ar = armor * (1 - shred);
        const arpen = (src?.arpen || 0) / 100;
        return Math.max(0, ar * (1 - arpen) - Math.max(0, bonusArmor * (1 - shred)) * bonusPen - (src?.lethality || 0));
    },
    mrAfterPen(mr, src, target = null) {
        const shred = target ? Mayhem.resistShred(target) : 0;
        const mpenPct = (src?.mpenPct || 0) / 100;
        return Math.max(0, mr * (1 - shred) * (1 - mpenPct) - (src?.mpen || 0));
    },

    // Nhãn chỉ số trong mô tả trang bị (vi + en) → khoá nội bộ
    LABELS: [
        [/điểm hồi kỹ năng|ability haste/i, 'haste'],
        [/sát lực|lethality/i, 'lethality'],
        [/xuyên giáp|armor penetration/i, 'arpenPct'],
        [/xuyên kháng phép|xuyên phép|magic penetration/i, 'mpen'],
        [/hút máu toàn phần|omnivamp/i, 'omni'],
        [/hút máu|life steal/i, 'lifesteal'],
        [/kháng hiệu ứng|tenacity/i, 'tenacity'],
        [/hồi máu cơ bản|base health regen/i, 'hpregenPct'],
        [/hồi năng lượng cơ bản|hồi năng lượng|base mana regen/i, 'mpregenPct'],
        [/tốc độ di chuyển|move speed/i, 'ms'],
        [/sát thương chí mạng|critical strike damage/i, 'critDamage'],
        [/tỉ lệ chí mạng|tỷ lệ chí mạng|critical strike chance/i, 'critD'],
        [/sức mạnh phép thuật|ability power/i, 'apD'],
        [/sức mạnh công kích|attack damage/i, 'adD'],
        [/tốc độ đánh|attack speed/i, 'asD'],
        [/kháng phép|magic resist/i, 'mrD'],
        [/giáp|armor/i, 'armorD'],
        [/năng lượng|mana/i, 'mpD'],
        [/máu|health/i, 'hpD'],
    ],

    _itemCache: {},
    /** Phân tích chỉ số 1 trang bị (stats + phần <stats> trong mô tả) */
    itemStats(id) {
        if (this._itemCache[id]) return this._itemCache[id];
        const it = Data.items[id]; const o = {};
        if (!it) return o;
        const s = it.stats || {};
        o.hp = s.FlatHPPoolMod || 0;
        o.mp = s.FlatMPPoolMod || 0;
        o.ad = s.FlatPhysicalDamageMod || 0;
        o.ap = s.FlatMagicDamageMod || 0;
        o.armor = s.FlatArmorMod || 0;
        o.mr = s.FlatSpellBlockMod || 0;
        o.as = (s.PercentAttackSpeedMod || 0) * 100;
        o.msFlat = s.FlatMovementSpeedMod || 0;
        o.msPct = (s.PercentMovementSpeedMod || 0) * 100;
        o.crit = (s.FlatCritChanceMod || 0) * 100;
        o.critDamage = (s.FlatCritDamageMod || 0) * 100;
        o.lifesteal = (s.PercentLifeStealMod || 0) * 100;
        // Mô tả
        const m = /<stats>([\s\S]*?)<\/stats>/i.exec(it.description || '');
        if (m) {
            const parts = m[1].split(/<br\s*\/?>/i);
            for (const p of parts) {
                const num = /([\d.]+)\s*(%?)/.exec(p.replace(/<[^>]+>/g, ' '));
                if (!num) continue;
                const label = p.replace(/<[^>]+>/g, ' ').replace(/[\d.%+]/g, '').trim();
                const v = parseFloat(num[1]);
                for (const [re, key] of this.LABELS) {
                    if (re.test(label)) {
                        if (key === 'ms') { if (num[2]) o.msPct = o.msPct || v; else o.msFlat = o.msFlat || v; }
                        else if (key.endsWith('D')) { const k = key.slice(0, -1); if (k === 'crit' || k === 'as') { if (!o[k]) o[k] = v; } else if (!o[k]) o[k] = v; }
                        else if (key === 'lifesteal') { if (!o.lifesteal) o.lifesteal = v; }
                        else if (key === 'critDamage') { if (!o.critDamage) o.critDamage = v; }
                        else o[key] = (o[key] || 0) + v;
                        break;
                    }
                }
            }
        }
        return (this._itemCache[id] = o);
    },

    /** Tính toàn bộ chỉ số hiện tại */
    compute(st) {
        const c = st.champ, b = c.stats, L = st.level;
        const balance = Mayhem.balance(c.id);
        const add = { hp: 0, mp: 0, ad: 0, ap: 0, armor: 0, mr: 0, as: 0, msFlat: 0, msPct: 0, range: 0, crit: 0, critDamage: 0, lifesteal: 0, haste: 0, mobilityHaste: 0, qHaste: 0, wHaste: 0, eHaste: 0, rHaste: 0, cdrPct: 0, lethality: 0, arpenPct: 0, mpen: 0, mpenPct: 0, omni: 0, tenacity: 0, healShieldPower: 0, hpregenPct: 0, mpregenPct: 0, hpMult: 1, apMult: 1, asMult: 1, forceRange: null };
        const sources = [];
        st.items.forEach(id => { if (id) sources.push(this.itemStats(id)); });
        if (st.anvilStats) sources.push(st.anvilStats);
        st.buffs.forEach(bf => bf.stats && sources.push(bf.stats));
        for (const s of sources) for (const k in s) if (k in add) add[k] += s[k] || 0;
        if (c.id === 'LeeSin') {
            if (st.leeFlurry > 0 && st.leeFlurryUntil > Game.time) add.as += LeeSinRules.attackSpeed() * 100;
            if (st.leeOmniUntil > Game.time) add.omni += st.leeOmni || 0;
        }
        add.itemMp = st.items.reduce((sum, id) => sum + (id ? (this.itemStats(id).mp || 0) : 0), 0);
        Mayhem.beginStatAudit(st);
        Mayhem.addStats(st, add);
        Mayhem.addDerivedStats(st, add, b);
        for (const k in add) {
            if (k === 'forceRange') {
                if (add[k] != null && !Number.isFinite(add[k])) add[k] = null;
            } else if (k === 'hpMult' || k === 'apMult' || k === 'asMult') {
                if (!Number.isFinite(add[k]) || add[k] <= 0) add[k] = 1;
            } else if (!Number.isFinite(add[k])) {
                add[k] = 0;
            }
        }

        const yasuo = c.id === 'Yasuo';
        const adPerLvl = yasuo ? YasuoRules.adGrowth
            : c.id === 'Leblanc' ? LeblancRules.adGrowth
            : (c.id === 'Soraka' && !b.attackdamageperlevel) ? 3.0
            : b.attackdamageperlevel;
        const baseAD = b.attackdamage + this.growth(adPerLvl, L);
        const baseHP = b.hp + this.growth(b.hpperlevel, L);
        const baseMP = b.mp + this.growth(b.mpperlevel, L);
        const asRatio = b.attackspeedratio || b.attackspeed;
        const asGrowth = this.growth(b.attackspeedperlevel, L);
        const totalAS = (b.attackspeed + asRatio * (asGrowth + add.as) / 100) * (balance.attackSpeed ?? 1) * add.asMult;
        const bonusAS = asRatio ? (totalAS - b.attackspeed) * 100 / asRatio : 0;
        const hpreg = (b.hpregen + this.growth(b.hpregenperlevel, L)) * (1 + add.hpregenPct / 100);
        const mpreg = (b.mpregen + this.growth(b.mpregenperlevel, L)) * (1 + add.mpregenPct / 100);
        const crit = add.crit * (yasuo ? YasuoRules.P.critChance : 1);
        const excessCritAD = yasuo ? Math.max(0, crit - 100) * YasuoRules.P.excessCritAD : 0;
        const bonusAD = (baseAD + add.ad + excessCritAD) * Mayhem.adMultiplier(st) - baseAD;
        Mayhem.finishStatAudit(st, add, { baseAD, baseHP, baseAS: b.attackspeed, asRatio, asGrowth, yasuo, excessCritAD });
        const critDamage = yasuo ? (2 + add.critDamage / 100) * YasuoRules.P.critPenalty : (1.75 + add.critDamage / 100);
        const baseArmor = b.armor + this.growth(b.armorperlevel, L);
        const totalHP = Math.max(100, (baseHP + add.hp) * add.hpMult);
        const totalAP = add.ap * add.apMult;
        const healShieldMult = 1 + add.healShieldPower / 100;
        const auraMR = Mode.isMelee(c) ? Mode.aramAura.meleeMagicResist : 0;

        return {
            baseAD,
            bonusAD, excessCritAD,
            ad: baseAD + bonusAD,
            ap: totalAP,
            hp: totalHP,
            bonusHP: totalHP - baseHP,
            mp: yasuo ? YasuoRules.P.maxFlow : baseMP + add.mp,
            armor: baseArmor + add.armor,
            bonusArmor: add.armor,
            mr: b.spellblock + this.growth(b.spellblockperlevel, L) + add.mr + auraMR,
            as: Math.min(3.5, totalAS),
            bonusAS,
            haste: add.haste + (balance.haste ?? 0),
            mobilityHaste: add.mobilityHaste,
            qHaste: add.qHaste, wHaste: add.wHaste, eHaste: add.eHaste, rHaste: add.rHaste,
            cdrPct: Math.min(0.6, add.cdrPct),
            crit: st.labCrit && Mode.is('lab') ? 100 : Math.min(100, crit), critDamage,
            ms: (b.movespeed + add.msFlat) * (1 + add.msPct / 100),
            range: add.forceRange != null ? add.forceRange : (b.attackrange + add.range),
            hpregen: hpreg,
            mpregen: mpreg,
            lethality: add.lethality,
            arpen: add.arpenPct,
            mpen: add.mpen,
            mpenPct: add.mpenPct,
            lifesteal: add.lifesteal,
            omni: add.omni,
            healShieldPower: add.healShieldPower,
            healing: (balance.healing ?? 1) * healShieldMult,
            shielding: (balance.shielding ?? 1) * healShieldMult,
            tenacity: add.tenacity + (100 - add.tenacity) * (balance.tenacity ?? 0)
        };
    }
};
