/* ===== Trạng thái trận đấu ===== */
const XP_TABLE = [0, 280, 660, 1140, 1720, 2400, 3180, 4060, 5040, 6120, 7300, 8580, 9960, 11440, 13020, 14700, 16480, 18360];
const KEYS = ['Q', 'W', 'E', 'R'];
const ATTACK_COMMIT_WINDOW = 1 / 30;

const Game = {
    st: null,
    time: 0,
    speed: 1,
    paused: false,

    /** Khởi tạo trận với dữ liệu chi tiết tướng */
    create(champ, opts) {
        this.result = null;
        Mayhem.reset();
        const spells = champ.spells;
        const resource = this.resourceType(champ);
        this.time = 0;
        this.s = null;
        this.st = {
            champ, resource,
            name: PlayerProfile.current.name,
            level: Mode.cur.startLevel, xp: XP_TABLE[Mode.cur.startLevel - 1], points: Mode.cur.startLevel,
            ranks: { Q: 0, W: 0, E: 0, R: 0 },
            maxRanks: { Q: spells[0].maxrank, W: spells[1].maxrank, E: spells[2].maxrank, R: spells[3].maxrank },
            hp: 1, mp: 1, shield: 0,
            gold: Mode.cur.startGold, totalGold: Mode.cur.startGold,
            items: [null, null, null, null, null, null],
            stacks: [0, 0, 0, 0, 0, 0],
            trinket: '2052',
            summoners: opts.summoners,          // [key, key]
            cds: {},                            // key -> {end, total}
            kills: 0, deaths: 0, assists: 0, cs: 0, champDamage: 0,
            buffs: [], augments: [],
            nocd: false, invuln: false,
            dead: false, respawnAt: 0,
            pos: { ...FOUNTAIN }, dest: null, target: null, lastAttack: -Infinity, attackStopped: false,
            recall: null, history: [],
            quest: { need: 10, have: 0, done: false },
            useAugments: Mode.is('mayhem') || opts.augments, shopLeft: false,
            augPending: 0, augOffered: [], anvils: [], anvilStats: {}, shopOpen: false,
            augmentsTaken: 0
        };
        this.recalc();
        this.st.hp = this.s.hp;
        this.st.mp = resource === 'mana' || resource === 'energy' ? this.s.mp : 0;
    },

    resourceType(c) {
        if (c.id === 'Yasuo') return 'flow';
        const s = c.stats, p = (c.partype || '').toLowerCase();
        if (s.mp <= 0) return 'none';
        if (/energy|nội năng|năng lượng kĩ thuật/.test(p) || (s.mp === 200 && s.mpperlevel === 0)) return 'energy';
        if (s.mpperlevel > 0) return 'mana';
        return 'fury';
    },

    recalc() {
        const prev = this.s;
        this.s = Stats.compute(this.st);
        // giữ tỉ lệ máu khi tăng máu tối đa
        if (prev) {
            if (this.s.hp > prev.hp) this.st.hp += this.s.hp - prev.hp;
            if (this.s.mp > prev.mp && this.st.resource !== 'fury') this.st.mp += this.s.mp - prev.mp;
        }
        this.st.hp = Math.min(this.st.hp, this.s.hp);
        this.st.mp = Math.min(this.st.mp, this.s.mp);
    },

    baseOf(k) {
        const b = this.st.champ.stats, L = this.st.level;
        if (k === 'armor') return b.armor + Stats.growth(b.armorperlevel, L);
        if (k === 'mr') return b.spellblock + Stats.growth(b.spellblockperlevel, L);
        if (k === 'as') return b.attackspeed * (1 + Stats.growth(b.attackspeedperlevel, L) / 100);
        return 0;
    },

    spell(key) {
        const i = KEYS.indexOf(key);
        return i >= 0 ? this.st.champ.spells[i] : null;
    },

    /* ---------- Cấp độ & kinh nghiệm ---------- */
    addXP(n, passive = false) {
        const st = this.st;
        if (st.level >= 18) return;
        n = Math.min(Mayhem.experience(n), XP_TABLE.at(-1) - st.xp);
        st.xp += n;
        if (!passive && n > 0) World.float(st.pos, n, 'xp');
        while (st.level < 18 && st.xp >= XP_TABLE[st.level]) this.levelUp(true);
    },
    levelUp(fromXP) {
        const st = this.st;
        if (st.level >= 18) return;
        st.level++;
        if (!fromXP) st.xp = XP_TABLE[st.level - 1];
        st.points++;
        this.recalc();
        HUD.levelUp();
        World.float(st.pos, st.level, 'level');
        Sfx.play('level');
        if (st.useAugments && Mode.cur.augLevels.includes(st.level)) Augments.grant();
    },
    canRank(key) {
        const st = this.st, r = st.ranks[key], max = st.maxRanks[key];
        if (st.points <= 0 || r >= max) return false;
        if (key === 'R') {
            const need = [6, 11, 16][r];
            return st.level >= need;
        }
        // kỹ năng thường: hạng tối đa = ceil(level / 2)
        return r < Math.ceil(st.level / 2);
    },
    rankUp(key) {
        if (Online.guest) { Online.action('rank', { skill: key }); return false; }
        if (!this.canRank(key)) return false;
        this.st.ranks[key]++;
        this.st.points--;
        HUD.dirty = true;
        Sfx.play('buy');
        return true;
    },

    /* ---------- Hồi chiêu ---------- */
    cdLeft(key) {
        const c = this.st.cds[key];
        return c ? Math.max(0, c.end - this.time) : 0;
    },
    startCd(key, sec) {
        if (this.st.nocd) sec = 0.3;
        else if (key === 'D' || key === 'F') sec = Mode.summonerCooldown(sec);
        this.st.cds[key] = { end: this.time + sec, total: sec };
        if (KEYS.includes(key)) Mayhem.onSpellCast(this.st, key, sec);
    },
    spellCd(key) {
        const sp = this.spell(key), r = this.st.ranks[key];
        if (this.st.champ.id === 'Yasuo') return YasuoRules.cooldown(key, r, this.s);
        if (this.st.champ.id === 'Soraka') return SorakaRules.cooldown(key, r, this.s);
        if (this.st.champ.id === 'Leblanc') return LeblancRules.cooldown(key, r, this.s);
        if (this.st.champ.id === 'LeeSin') return LeeSinRules.cooldown(key, r, this.s);
        const ranks = Mayhem.balance(this.st.champ.id).cooldowns?.[key] || sp.cooldown;
        const base = ranks[Math.max(0, r - 1)] || 0;
        const slotHaste = this.s[key.toLowerCase() + 'Haste'] || 0;
        const haste = this.s.haste + slotHaste + (key === 'E' ? this.s.mobilityHaste : 0);
        return base * (1 - (this.s.cdrPct || 0)) * 100 / (100 + haste);
    },
    spellCost(key) {
        const sp = this.spell(key), r = this.st.ranks[key];
        if (this.st.champ.id === 'Soraka') return SorakaRules.mana(key, r);
        if (this.st.champ.id === 'Leblanc') return LeblancRules.mana(key, r, this.st);
        if (this.st.champ.id === 'LeeSin') return LeeSinRules.cost(key, LeeSinRules.recast(this.st, key));
        if (this.st.resource === 'none' || this.st.resource === 'fury' || this.st.resource === 'flow') return 0;
        const ct = (sp.costType || '') + (sp.resource || '');
        if (/no cost|không tiêu hao|không tốn|không cần/i.test(ct)) return 0;
        if (/health|máu/i.test(ct)) return 0;
        return sp.cost[Math.max(0, r - 1)] || 0;
    },

    /* ---------- Vàng ---------- */
    addGold(n, at = this.st.pos) {
        this.st.gold += n;
        if (n > 0) this.st.totalGold += n;
        HUD.goldFlash();
        if (n > 0) World.float(at, n, 'gold');
    },

    /* ---------- Sát thương lên tướng mình ---------- */
    activeShield(layer) {
        return layer?.end > this.time && layer.amount > 0 ? layer.amount : 0;
    },
    bonusShieldTotal(st) {
        let total = this.activeShield(st.cannonShield) + this.activeShield(st.flowShield) + this.activeShield(st.barrierShield);
        for (const layer of st.bilgewaterShields || []) total += this.activeShield(layer);
        for (const layer of st.augmentShields || []) total += this.activeShield(layer);
        return total;
    },
    shieldTotal(st = this.st) {
        return (st.shield || 0) + this.bonusShieldTotal(st);
    },
    absorbShield(st, damage) {
        if (damage <= 0) return damage;
        const absorb = layer => {
            const used = Math.min(damage, this.activeShield(layer));
            if (used > 0) { layer.amount -= used; damage -= used; }
        };
        absorb(st.cannonShield);
        for (const layer of st.bilgewaterShields || []) absorb(layer);
        for (const layer of st.augmentShields || []) absorb(layer);
        absorb(st.flowShield);
        absorb(st.barrierShield);
        const used = Math.min(st.shield || 0, damage);
        if (used > 0) st.shield -= used;
        return damage - used;
    },
    hurt(n, src, kind = 'phys', crit = false, bonusArmorPen = 0) {
        const st = this.st;
        if (st.dead || st.invuln || st.frostgate?.flight || this.result) return 0;
        if (Mayhem.isInvulnerable(window.World?.playerUnit)) {
            window.World?.float(st.pos, 'Miễn nhiễm', 'immune');
            return 0;
        }
        st.dmgLog = (st.dmgLog || []).filter(l => this.time - l.t < 15);
        const resist = kind === 'magic' ? Stats.mrAfterPen(this.s.mr, src?.stats, st) : kind === 'true' ? 0
            : Stats.armorAfterPen(this.s.armor, this.s.bonusArmor, src?.stats, bonusArmorPen, st);
        let dmg = n * 100 / (100 + Math.max(0, resist));
        if (st.parryUntil > this.time && st.parryMitigation > 0) {
            const blocked = dmg * st.parryMitigation;
            st.parryBlocked = (st.parryBlocked || 0) + blocked;
            dmg -= blocked;
            window.World?.gameSound?.('aug_parryBlock', st.pos, 'order');
            window.World?.float(st.pos, 'Phản đòn!', 'immune');
        }
        const left = this.absorbShield(st, dmg);
        if (src?.bot && dmg > 0) {
            src.bot.champDamage += Math.max(0, Math.min(st.hp, left));
            window.Bots?.recordChampionHit(Bots.playerHits, src.bot);
        }
        if (st.unkillableUntil > this.time && st.unkillableFloor > 0) {
            const floorHp = Math.max(1, this.s.hp * st.unkillableFloor);
            st.hp = Math.max(floorHp, st.hp - left);
        } else {
            st.hp -= left;
        }
        if (st.hp <= 0 && typeof st.onFatalSave === 'function' && st.onFatalSave(st)) {
            st.hp = Math.max(1, st.hp);
        }
        if (src) st.dmgLog.push({ t: this.time, dmg, src: src.name, img: src.img });
        World.float(st.pos, dmg, kind, { incoming: true, crit });
        if (dmg > 0) Mayhem.onHurt(st, dmg, src);
        if (dmg > 0 && st.frostgate?.channelEnd !== undefined) World.transport?.stop();
        this.cancelRecall();
        if (st.hp <= 0) this.die(src?.bot);
        else Mayhem.onHealthChanged(st, this.s, () => this.recalc());
        return dmg;
    },
    heal(n, fromChampion = true) {
        const st = this.st;
        if (st.dead) return;
        const previous = st.hp;
        st.hp = Math.min(this.s.hp, st.hp + n * (fromChampion ? this.s.healing : 1));
        Mayhem.onHealthChanged(st, this.s, () => this.recalc());
        World.float(st.pos, st.hp - previous, 'heal');
    },
    restoreHealth(st, amount) {
        if (amount <= 0) return;
        if (st === this.st) { this.heal(amount, false); return; }
        const before = st.hp;
        st.heal(amount);
        if (st.onlineId && st.hp > before) Online.simulation?.combatText(st.onlineId, st, st.hp - before, 'heal');
    },
    takeHealthRelic(st, relic) {
        if (st.dead || st.frostgate?.flight || st.cannonFlight ||
            this.time < (st.cannonRelicUntil ?? 0) || this.time < relic.readyAt || dist(relic, st.pos) >= 140) return;
        const s = st === this.st ? this.s : st.s;
        relic.readyAt = this.time + 40;
        this.restoreHealth(st, (s.hp - st.hp) * .22);
        if (st.resource === 'mana') st.mp += (s.mp - st.mp) * .22;
        World.gameSound('healRelic', relic, st === this.st ? 'order' : st.team);
    },
    die(source) {
        const st = this.st;
        if (this.result || st.dead) return;
        st.hp = 0; st.dead = true; st.deaths++;
        Mayhem.onDeath(st);
        st.shield = 0;
        st.cannonShield = st.flowShield = st.barrierShield = null;
        st.bilgewaterShields = [];
        st.augmentShields = [];
        const activeBuffs = st.buffs.length;
        st.buffs = st.buffs.filter(b => !b.fromAugment);
        if (st.buffs.length !== activeBuffs) this.recalc();
        st.respawnTotal = Mode.cur.respawn(st.level);
        st.respawnAt = this.time + st.respawnTotal;
        st.dest = null; st.target = null;
        World.kit?.startDeath();
        window.Bots?.onPlayerDeath(source);
        Chat.sys('Bạn đã bị hạ gục!', 'kill');
        HUD.deathRecap(st.dmgLog || []);
    },
    respawn() {
        const st = this.st;
        st.dead = false;
        st.shopLeft = false;
        st.pos = { ...FOUNTAIN };
        st.dmgLog = [];
        st.hp = this.s.hp;
        Mayhem.onHealthChanged(st, this.s, () => this.recalc());
        if (st.resource === 'flow') st.mp = 0;
        else if (st.resource !== 'fury') st.mp = this.s.mp;
        World.kit?.startRespawn?.();
        World.centerCamera();
    },

    /* ---------- Biến về ---------- */
    startRecall() {
        if (Online.guest) { Online.action('recall'); return; }
        const st = this.st;
        if (this.result || st.dead || st.recall || st.frostgate?.flight) return;
        if (Mode.skin === 'bilgewater' && World.bilgewater?.enterFromRecall()) { World.interruptBasicAttack(); return; }
        if (!Mode.cur.recall) { Chat.sys(APP.T.no_recall || 'Không thể biến về trong ARAM.'); Sfx.play('error'); return; }
        World.transport?.stop();
        World.interruptBasicAttack();
        st.dest = null; st.target = null;
        st.recall = { start: this.time, end: this.time + 8 };
        $('#recall-bar').classList.remove('hidden');
    },
    cancelRecall() {
        if (!this.st.recall) return;
        this.st.recall = null;
        $('#recall-bar').classList.add('hidden');
    },

    /* ---------- Vòng lặp logic ---------- */
    tick(dt) {
        const st = this.st;
        const lastSecond = Math.floor(this.time);
        this.time += dt;

        const passiveXP = (Math.floor(this.time) - lastSecond) * Mode.cur.xpPerSec;
        if (passiveXP > 0) {
            this.addXP(passiveXP, true);
            for (const b of window.Bots?.list || []) if (!b.onlineGone) b.addXP(passiveXP, true);
        }
        st.vision = (st.vision || 0) + World.wards.length * dt / 60;
        // Vàng thụ động
        if (this.time > Mode.cur.goldDelay) this.addGoldSilent(dt * Mode.cur.goldPerSec);

        // Kiểm tra Đe mới nhận cả khi cửa hàng đã mở từ trước.
        if (Mode.is('mayhem') && !st.dead && dist(st.pos, FOUNTAIN) >= 1400) st.shopLeft = true;
        const canShop = Mode.canShop();
        if (canShop) {
            Anvils.consume();
            if (!st.shopOpen) Augments.tryOpen();
        } else if (st.shopOpen && Mode.is('mayhem')) {
            if (Shop.isOpen()) Shop.close();
            if (Augments.isOpen()) Augments.close();
            Anvils.hide();
        }
        st.shopOpen = canShop;

        if (st.dead) {
            if (this.time >= st.respawnAt) this.respawn();
            return;
        }

        // Hồi phục (ở giếng thì hồi rất nhanh)
        const atFountain = dist(st.pos, FOUNTAIN) < 900;
        const regenMul = !Mode.is('mayhem') && atFountain ? 40 : 1;
        if (!Mode.is('lab') || !st.labNoRegen) st.hp = Math.min(this.s.hp, st.hp + this.s.hpregen / 5 * dt * regenMul);
        Mode.regenerateResource(st, this.s, dt, regenMul);

        if (st.bilgewaterShields?.length) st.bilgewaterShields = st.bilgewaterShields.filter(layer => {
            layer.amount = Math.max(0, layer.amount - layer.decay * dt);
            return layer.end > this.time && layer.amount > 0;
        });
        if (st.augmentShields?.length) st.augmentShields = st.augmentShields.filter(layer => layer.end > this.time && layer.amount > 0);

        // Hồi Máu trên cầu (ARAM): hồi 22% máu/năng lượng đã mất
        for (const r of RELICS) this.takeHealthRelic(st, r);
        Anvils.pickup();

        // Buff hết hạn
        const before = st.buffs.length;
        st.buffs = st.buffs.filter(b => {
            if (b.tick) b.tick(dt);
            return b.end > this.time;
        });
        if (st.buffs.length !== before) { this.recalc(); HUD.dirty = true; }

        // Biến về
        if (st.recall) {
            const p = (this.time - st.recall.start) / 8;
            $('#recall-fill').style.width = (p * 100) + '%';
            if (this.time >= st.recall.end) {
                st.pos = { ...FOUNTAIN };
                st.shopLeft = false;
                this.cancelRecall();
                World.centerCamera();
                Chat.sys('Đã biến về nhà.');
            }
        }
    },
    addGoldSilent(n) { this.st.gold += n; this.st.totalGold += n; },

    /* ---------- Buff ---------- */
    addBuff(b) {
        this.st.buffs = this.st.buffs.filter(x => x.id !== b.id);
        b.start = this.time;
        b.end = this.time + b.dur;
        this.st.buffs.push(b);
        this.recalc();
        HUD.dirty = true;
    }
};
