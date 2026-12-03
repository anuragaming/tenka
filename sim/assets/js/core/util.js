/* ===== Tiện ích dùng chung ===== */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const rand = (a, b) => a + Math.random() * (b - a);
const randi = (a, b) => Math.floor(rand(a, b + 1));
const pick = arr => arr[Math.floor(Math.random() * arr.length)];
const shuffle = arr => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const HIDE_ON_BUSH_LABEL = '???';
const isHideOnBush = name => typeof name === 'string' && /^(?:hide|fake)\s+on\s+bush$/i.test(name.trim());
const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
const fmt = n => (Math.round(n * 10) / 10).toString();
const fmtInt = n => Math.round(n).toString();
const fmtTime = s => { s = Math.max(0, Math.floor(s)); const m = Math.floor(s / 60); return String(m).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0'); };

function el(tag, attrs = {}, html) {
    const e = document.createElement(tag);
    for (const k in attrs) {
        if (k === 'class') e.className = attrs[k];
        else if (k === 'style') e.style.cssText = attrs[k];
        else if (k.startsWith('on')) e.addEventListener(k.slice(2), attrs[k]);
        else e.setAttribute(k, attrs[k]);
    }
    if (html !== undefined) e.innerHTML = html;
    return e;
}

/** Bỏ thẻ HTML nguy hiểm khỏi mô tả Data Dragon (chỉ giữ thẻ định dạng) */
function cleanDesc(html) {
    if (!html) return '';
    return String(html)
        .replace(/<script[\s\S]*?<\/script>/gi, '')
        .replace(/\son\w+="[^"]*"/gi, '')
        .replace(/\{\{[^}]*\}\}/g, '?');
}

const store = {
    get(k, d) { try { const v = localStorage.getItem('redink.' + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem('redink.' + k, JSON.stringify(v)); } catch (e) { } }
};

/* ---------- Tooltip ---------- */
const Tip = {
    box: null, mini: null, cur: null, miniAnchor: null,
    shiftHeld: false, detailProvider: null, data: null,
    init() {
        this.box = $('#tooltip');
        this.mini = $('#mini-tip');
        const setShift = held => {
            if (this.shiftHeld === held) return;
            this.shiftHeld = held;
            this.refreshDetails();
        };
        const onShift = e => { if (e.key === 'Shift') setShift(e.shiftKey); };
        addEventListener('keydown', onShift, { capture: true });
        addEventListener('keyup', onShift, { capture: true });
        addEventListener('blur', () => setShift(false));
        document.addEventListener('visibilitychange', () => { if (document.hidden) setShift(false); });
        // tooltip đơn giản qua data-tip
        document.addEventListener('mouseover', e => {
            const t = e.target.closest('[data-tip]');
            if (t && t !== this.miniAnchor && !t.closest('#tooltip')) this.showMini(t);
        });
        document.addEventListener('mouseout', e => {
            const t = e.target.closest('[data-tip]');
            if (t && t !== e.relatedTarget?.closest?.('[data-tip]')) this.hideMini(t);
        });
    },
    showMini(anchor) {
        this.miniAnchor = anchor;
        this.mini.textContent = anchor.dataset.tip;
        this.mini.classList.remove('hidden');
        const r = anchor.getBoundingClientRect();
        const m = this.mini.getBoundingClientRect();
        this.mini.style.left = (r.right + 8 + m.width <= innerWidth ? r.right + 8 : Math.max(0, r.left - m.width - 8)) + 'px';
        this.mini.style.top = Math.max(0, Math.min(r.top, innerHeight - m.height - 4)) + 'px';
    },
    hideMini(anchor) {
        if (this.miniAnchor !== anchor) return;
        this.miniAnchor = null;
        this.mini.classList.add('hidden');
    },
    /** data: {icon, title, sub, cd, cost, body, foot, details} */
    show(anchor, data, provider = null) {
        const b = this.box;
        this.detailProvider = (data.details === undefined && !data.live) ? null : provider;
        this.data = data;
        $('#tt-icon', b).src = data.icon || '';
        $('#tt-title', b).innerHTML = data.title || '';
        $('#tt-sub', b).innerHTML = data.sub || '';
        $('#tt-cd', b).innerHTML = data.cd || '';
        $('#tt-cost', b).innerHTML = data.cost || '';
        const body = $('#tt-body', b);
        body.className = 'tt-body desc';
        body.innerHTML = cleanDesc(data.body || '');
        const hasDetails = data.details !== undefined;
        b.classList.toggle('ability-details', hasDetails);
        $('#tt-foot', b).innerHTML = hasDetails
            ? (this.shiftHeld ? data.details : '<div class="tt-shift">Giữ [Shift] để xem chi tiết</div>')
            : data.foot || '';
        b.classList.remove('hidden');
        this.cur = anchor;
        const r = anchor.getBoundingClientRect();
        const s = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--vs')) * 1.15;
        const w = b.offsetWidth * s, h = b.offsetHeight * s;
        let x = r.left + r.width / 2 - w / 2;
        let y = r.top - h - 12;
        if (y < 8 && r.bottom + 12 + h <= innerHeight - 8) y = r.bottom + 12;
        x = clamp(x, 8, Math.max(8, innerWidth - w - 8));
        b.style.left = x + 'px';
        b.style.top = Math.max(8, y) + 'px';
    },
    refreshDetails(live = false) {
        if (!this.detailProvider) return;
        if (!this.cur?.isConnected || !this.cur.getClientRects().length) { this.hide(); return; }
        const data = this.detailProvider();
        if (!live || Object.keys(data).some(key => data[key] !== this.data[key])) {
            this.show(this.cur, data, this.detailProvider);
        }
    },
    hide(anchor) {
        if (anchor && anchor !== this.cur) return;
        this.box.classList.add('hidden');
        this.cur = this.detailProvider = this.data = null;
    },
    bind(elm, fn) {
        elm.addEventListener('mouseenter', () => { const d = fn(); if (d) this.show(elm, d, fn); });
        elm.addEventListener('mouseleave', () => this.hide(elm));
    }
};

/* ---------- Âm thanh chung trích từ dữ liệu game ---------- */
const Sfx = {
    play(type, position = null, team = null) {
        const pos = position && { x: position.x, y: position.y };
        if (typeof type === 'string' && type.startsWith('aug_')) {
            return window.ChampAudio?.playSynth?.(type, { pos, team });
        }
        return window.ChampAudio?.play('game', type, { pos, team });
    }
};

/* ---------- Kéo thả cửa sổ HUD (Bảng điểm TAB / Cửa hàng P) ---------- */
function makeDraggable(panel, handle) {
    if (!panel || !handle || handle.dataset.dragBound) return;
    handle.dataset.dragBound = '1';
    handle.classList.add('drag-handle');
    let dragging = false, sx = 0, sy = 0, ox = 0, oy = 0;

    handle.addEventListener('mousedown', e => {
        if (e.button !== 0 || e.target.closest('button, input, select, a')) return;
        dragging = true;
        sx = e.clientX;
        sy = e.clientY;
        ox = parseFloat(panel.style.getPropertyValue('--dx')) || 0;
        oy = parseFloat(panel.style.getPropertyValue('--dy')) || 0;
        panel.classList.add('dragging');
        e.preventDefault();
    });
    addEventListener('mousemove', e => {
        if (!dragging) return;
        const nx = clamp(ox + (e.clientX - sx), -innerWidth * 0.45, innerWidth * 0.45);
        const ny = clamp(oy + (e.clientY - sy), -innerHeight * 0.4, innerHeight * 0.6);
        panel.style.setProperty('--dx', nx + 'px');
        panel.style.setProperty('--dy', ny + 'px');
    });
    addEventListener('mouseup', () => {
        if (!dragging) return;
        dragging = false;
        panel.classList.remove('dragging');
    });
}
