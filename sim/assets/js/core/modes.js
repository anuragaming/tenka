/* ===== Chế độ chơi & 3 Bản Đồ 3D ARAM (Map12.wad.client) ===== */
let MAP_SIZE = 12988;
let FOUNTAIN = { x: 980, y: 12008 }; // hệ toạ độ game: y hướng xuống (Riot Z = MAP_SIZE - y)
let RELICS = [];

const MODES = {
    mayhem: {
        id: 'mayhem', name: 'ARAM: Hỗn Loạn', nameEn: 'ARAM: Mayhem',
        map: 12, size: 12988,
        startLevel: 3, startGold: 1400, goldPerSec: 3.2, goldDelay: 0, xpPerSec: 5,
        recall: false,
        shopAnywhere: false,
        augLevels: [3, 7, 11, 15],
        anvils: true,
        noSummoners: ['SummonerExhaust', 'SummonerSmite', 'SummonerTeleport'],
        summonerMode: 'ARAM',
        respawn: lvl => 8 + lvl * 1.2,
        laneWidth: 1350
    },
    custom: {
        id: 'custom', name: 'ARAM 3D – Tự Chọn Tướng', nameEn: 'ARAM 3D – Free Pick',
        map: 12, size: 12988,
        startLevel: 3, startGold: 1400, goldPerSec: 3.2, goldDelay: 0, xpPerSec: 5,
        recall: true,
        shopAnywhere: true,
        augLevels: [3, 7, 11, 15],
        anvils: true,
        noSummoners: [],
        summonerMode: 'CLASSIC',
        respawn: lvl => 6 + lvl * 1.2,
        laneWidth: 1350
    }
};
MODES.lab = { ...MODES.mayhem, id: 'lab', name: 'Thử nghiệm Lõi', nameEn: 'Augment Lab',
    shopAnywhere: true, xpPerSec: 0, goldPerSec: 0, augLevels: [] };

/* 3 Bản đồ 3D xoay tua từ Map12.wad.client */
const MAP_SKINS = {
    base:       { name: 'Vực Gió Hú',      en: 'Howling Abyss',      ld: 'abyss' },
    bilgewater: { name: 'Cây Cầu Đồ Tể',   en: "Butcher's Bridge",   ld: 'bilgewater' },
    bloom:      { name: 'Độc Đạo Koeshin', en: "Koeshin's Crossing", ld: 'bloom' }
};

const ARAM_AURA = Object.freeze({
    summonerHaste: 70,
    manaRegenPerSecond: 0.001,
    energyRegenBonus: 0.20,
    energyChampions: Object.freeze(['Akali', 'Kennen', 'LeeSin', 'Zed']),
    allyHealing: 0.50,
    minionSustain: 0.60,
    nearbyMinionGold: 6,
    nearbyMinionRange: 1250,
    meleeMagicResist: 15
});

const Mode = {
    cur: MODES.mayhem,
    skin: APP.defaultMap,
    mapLocked: false,
    aramAura: ARAM_AURA,
    summonerCooldown(seconds) {
        return seconds * 100 / (100 + this.aramAura.summonerHaste);
    },
    isMelee(champ) {
        return champ.stats.attackrange <= 225 || champ.id === 'Lillia' || champ.id === 'Rakan';
    },
    regenerateResource(st, stats, dt, fountainMultiplier) {
        if (st.resource === 'mana') {
            const rate = stats.mpregen / 5 * fountainMultiplier + stats.mp * this.aramAura.manaRegenPerSecond;
            st.mp = Math.min(stats.mp, st.mp + rate * dt);
        } else if (st.resource === 'energy') {
            const bonus = this.aramAura.energyChampions.includes(st.champ.id) ? this.aramAura.energyRegenBonus : 0;
            st.mp = Math.min(stats.mp, st.mp + 10 * (1 + bonus) * dt);
        } else if (st.resource === 'fury') {
            st.mp = Math.max(0, st.mp - 5 * dt);
        }
    },
    setSkin(k) {
        if (this.mapLocked) return;
        if (k === 'abyss') k = 'base';
        this.skin = APP.playableMaps.includes(k) ? k : APP.defaultMap;
        store.set('mapskin', this.skin);
    },
    minimapSrc() {
        return `${APP.mapApi || 'api/map.php'}?action=minimap&map=${encodeURIComponent(this.skin)}&format=png`;
    },
    loadingSrc() {
        const info = MAP_SKINS[this.skin];
        return 'assets/map12/ld_' + info.ld + '.jpg';
    },
    get id() { return this.cur.id; },
    get practice() { return this.id === 'custom' || this.id === 'lab'; },
    get mayhemContent() { return this.id === 'mayhem' || this.id === 'lab'; },
    is(id) { return this.cur.id === id; },
    load() {
        const savedMode = store.get('mode', 'mayhem');
        this.cur = MODES[savedMode] || MODES.mayhem;
        const urlMap = APP.map;
        const savedSkin = urlMap || store.get('mapskin', APP.defaultMap);
        this.setSkin(savedSkin);
        return this.cur;
    },
    set(id) {
        this.cur = MODES[id] || MODES.mayhem;
        store.set('mode', this.cur.id);
    },
    label() {
        return (APP.T.recommended === 'RECOMMENDED') ? this.cur.nameEn : this.cur.name;
    },
    mapLabel() {
        const en = APP.T.recommended === 'RECOMMENDED';
        const k = MAP_SKINS[this.skin];
        return en ? k.en : k.name;
    },

    /** Đặt tọa độ ARAM Map12 khớp chính xác với thế giới 3D */
    apply() {
        const S = this.cur.size;
        MAP_SIZE = S;
        const F = (x, y) => ({ x, y: S - y }); // Riot (X, Z) -> game (x, y)
        FOUNTAIN = this.skin === 'bilgewater' ? F(936, 1060) : F(980, 980);
    },

    /** Giữ tướng trên cây cầu ARAM (khoảng cách tới đường chéo x + y = S) */
    clampToLane(p) {
        // Có lưới di chuyển thật (Nav) → chặn tường địa hình + thân công trình
        if (window.Nav && Nav.ready) return Nav.fix(p);
        const w = this.cur.laneWidth;
        if (!w) return window.Nav?.fix(p) || p;
        const S = MAP_SIZE, d = (p.x + p.y - S) / Math.SQRT2;
        if (Math.abs(d) > w) {
            const k = (Math.abs(d) - w) * Math.sign(d) / Math.SQRT2;
            p.x -= k;
            p.y -= k;
        }
        return window.Nav?.fix(p) || p;
    },

    canShop(st = Game.st) {
        if (!st || Game.result) return false;
        if (st === Game.st && Online.guest && typeof st.onlineCanShop === 'boolean') return st.onlineCanShop;
        return this.cur.shopAnywhere || st.dead || (!st.shopLeft && dist(st.pos, st.fountain || FOUNTAIN) < 1400);
    }
};
