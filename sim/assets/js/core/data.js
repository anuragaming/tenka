/* ===== Tải dữ liệu: PHP proxy (có cache) → dự phòng gọi thẳng CDN ===== */
const Data = {
    version: APP.fallbackVersion,
    lang: APP.lang,
    champions: {},   // id -> tóm tắt
    champCache: {},  // id -> chi tiết
    items: {},
    itemCatalog: null,
    summoners: {},
    mayhem: null,
    augments: [],

    async json(proxyParams, directUrl) {
        const qs = new URLSearchParams({ ...proxyParams, lang: this.lang }).toString();
        try {
            const r = await fetch(APP.api + '?' + qs);
            if (r.ok) {
                const j = await r.json();
                if (!j.error) return j;
            }
        } catch (e) { /* proxy lỗi → thử CDN */ }
        const r2 = await fetch(directUrl);
        if (!r2.ok) throw new Error('Không tải được ' + directUrl);
        return r2.json();
    },

    async init() {
        this.lang = store.get('opt', {}).lang || APP.lang;
        try {
            const v = await this.json({ r: 'version' }, APP.dd + '/api/versions.json');
            this.version = Array.isArray(v) ? v[0] : (v.version || this.version);
        } catch (e) { console.warn('Dùng phiên bản dự phòng', this.version); }
        const base = `${APP.dd}/cdn/${this.version}/data/${this.lang}/`;
        const [champs, items, sums, mayhem] = await Promise.all([
            this.json({ r: 'champions' }, base + 'champion.json'),
            this.loadItems(),
            this.json({ r: 'summoners' }, base + 'summoner.json'),
            this.loadMayhem(),
        ]);
        this.champions = champs.data;
        this.itemCatalog = items;
        this.items = Object.fromEntries(Object.entries(items.items).map(([id, item]) => [
            id, { ...item, ...(item.text[this.lang] || item.text.en_US) }
        ]));
        this.summoners = sums.data;
        // Lõi công nghệ (Hỗn Loạn) + mô tả
        this.mayhem = mayhem;
        this.augments = mayhem.augments;
        return this;
    },

    async loadMayhem() {
        const response = await fetch('data/mayhem/26.23.json', { cache: 'no-cache' });
        if (!response.ok) throw new Error('Không tải được dữ liệu ARAM Hỗn Loạn 26.23.');
        return response.json();
    },

    async loadItems() {
        const response = await fetch('data/map12/items-26.23.json', { cache: 'no-cache' });
        if (!response.ok) throw new Error('Không tải được dữ liệu trang bị Map12 26.23.');
        return response.json();
    },

    async champion(id) {
        if (this.champCache[id]) return this.champCache[id];
        const j = await this.json({ r: 'champion', id }, `${APP.dd}/cdn/${this.version}/data/${this.lang}/champion/${id}.json`);
        return (this.champCache[id] = j.data[id]);
    },

    /* ---------- URL hình ảnh ---------- */
    modSkins: {
        Yasuo: { name: 'Chitose Yasuo', loading: 'assets/champions/yasuo/loading.png', portrait: 'assets/champions/yasuo/portrait.png', square: 'assets/champions/yasuo/square.png' },
        Soraka: { name: 'Prestige Firecracker Soraka', loading: 'assets/champions/soraka/hud/loading.png', portrait: 'assets/champions/soraka/hud/portrait.png', square: 'assets/champions/soraka/hud/portrait.png' },
        Leblanc: { name: 'Denia LeBlanc', loading: 'assets/champions/leblanc/hud/loading.png', portrait: 'assets/champions/leblanc/hud/portrait.png', square: 'assets/champions/leblanc/hud/square.png' },
        LeeSin: { name: 'Blue Gogeta Lee Sin', loading: 'assets/champions/leesin/hud/loading.png', portrait: 'assets/champions/leesin/hud/portrait.png', square: 'assets/champions/leesin/hud/square.png' },
    },
    img: {
        champ: id => Data.modSkins[id]?.square || `${APP.dd}/cdn/${Data.version}/img/champion/${id}.png`,
        portrait: id => Data.modSkins[id]?.portrait || Data.img.champ(id),
        spell: f => `${APP.dd}/cdn/${Data.version}/img/spell/${f}`,
        passive: f => `${APP.dd}/cdn/${Data.version}/img/passive/${f}`,
        item: id => `${APP.dd}/cdn/${Data.itemCatalog?.imageVersion || Data.version}/img/item/${Data.items[id]?.icon || id + '.png'}`,
        recall: enabled => {
            const cd = APP.cd.replace(/\/latest\/?$/, '/' + (Data.mayhem?.clientVersion || 'latest'));
            return `${cd}/game/assets/items/icons2d/${enabled ? 'teleporthome' : 'teleporthomedisabled'}.png`;
        },
        splash: (id, n = 0) => `${APP.dd}/cdn/img/champion/splash/${id}_${n}.jpg`,
        loading: (id, n = 0) => (n === 0 && Data.modSkins[id]?.loading) || `${APP.dd}/cdn/img/champion/loading/${id}_${n}.jpg`,
        centered: (id, n = 0) => `${APP.dd}/cdn/img/champion/centered/${id}_${n}.jpg`,
        map: (n = 11) => `${APP.dd}/cdn/${Data.version}/img/map/map${n}.png`,
        mapCD: (n = 11) => `${APP.cd}/game/assets/maps/info/map${n}/2dlevelminimap.png`,
        augment: p => {
            if (!p) return '';
            if (p.startsWith('assets/')) return p;
            const cd = APP.cd.replace(/\/latest\/?$/, '/' + (Data.mayhem?.clientVersion || 'latest'));
            p = p.toLowerCase();
            if (p.startsWith('/lol-game-data/assets/')) return `${cd}/plugins/rcp-be-lol-game-data/global/default/` + p.replace('/lol-game-data/assets/', '');
            return `${cd}/game/` + p.replace(/^\//, '').replace(/\.tex$/, '.png');
        },
        tex: p => `${APP.tex}/${p}`
    },

    augmentDesc(a) {
        const text = a.text[this.lang] || a.text.en_US;
        const values = a.rootSpell.dataValues || {};
        const calculations = a.rootSpell.calculations || {};
        const keys = new Map(Object.keys(values).map(key => [key.toLowerCase(), key]));
        const raw = text.summary || text.tooltip || "";
        return raw.replace(/%[A-Za-z0-9_.:]+%/g, "").replace(/@([A-Za-z0-9_]+)(\*100)?@/g, (match, token, pct) => {
            const lower = token.toLowerCase();
            let hash = 2166136261;
            for (const letter of lower) hash = Math.imul(hash ^ letter.charCodeAt(0), 16777619);
            const calculation = calculations[token] || calculations[`{${(hash >>> 0).toString(16).padStart(8, '0')}}`];
            let ranks = values[keys.get(lower)];
            const parts = calculation?.mFormulaParts;
            if (parts?.length === 1) {
                const part = parts[0];
                if (part.__type === 'NamedDataValueCalculationPart') ranks = values[part.mDataValue];
                if (part.__type === 'NumberCalculationPart') ranks = [part.mNumber];
                if (part.__type === 'ByCharLevelInterpolationCalculationPart') ranks = [part.mStartValue, part.mEndValue];
            }
            const nums = (ranks || []).filter(Number.isFinite);
            if (!nums.length) return "…";
            const percent = pct || calculation?.mDisplayAsPercent;
            const fmt = n => Number((n * (percent ? 100 : 1)).toFixed(3)) + (calculation?.mDisplayAsPercent ? '%' : '');
            const low = Math.min(...nums), high = Math.max(...nums);
            return low === high ? fmt(low) : fmt(low) + "–" + fmt(high);
        });
    },

    summonerList() {
        const m = Mode.cur;
        return Object.values(this.summoners).filter(s => s.modes && s.modes.includes(m.summonerMode) && !m.noSummoners.includes(s.id) && !/_|Cherry|Poro|Placeholder|URF/.test(s.id)).sort((a, b) => a.name.localeCompare(b.name));
    },

    summonerByKey(key) {
        return Object.values(this.summoners).find(s => s.id === key);
    }
};
