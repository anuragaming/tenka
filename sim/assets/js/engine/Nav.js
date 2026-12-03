/* ===== Nav – Va chạm địa hình & đơn vị =====
 * Lưới di chuyển thật của Map12 (ASSETS/Maps/NavGrid/Map12/AIPath.aimesh_ngrid, ô 50 đơn vị)
 * được tools/extract_navgrid.php trích ra, chuyển thành data/map12/navgrid/map12.json (bit0 = tường, bit1 = bụi cỏ).
 *  - fix(p)            : đẩy điểm ra khỏi tường & thân công trình (dùng cho mọi di chuyển / điểm đến / lướt)
 *  - collide(p, r, me) : tách khỏi lính / tướng khác (va chạm đơn vị)
 *  - walkable(x, y)    : ô đi được?
 */
class RouteQueue {
    items = [];
    get length() { return this.items.length; }

    push(node) {
        const items = this.items;
        let i = items.length;
        while (i > 0) {
            const parent = (i - 1) >> 1;
            if (items[parent].score <= node.score) break;
            items[i] = items[parent];
            i = parent;
        }
        items[i] = node;
    }

    pop() {
        const items = this.items;
        const best = items[0], last = items.pop();
        if (!items.length) return best;
        let i = 0;
        while (i * 2 + 1 < items.length) {
            let child = i * 2 + 1;
            if (child + 1 < items.length && items[child + 1].score < items[child].score) child++;
            if (last.score <= items[child].score) break;
            items[i] = items[child];
            i = child;
        }
        items[i] = last;
        return best;
    }
}

export const Nav = {
    ready: false,
    g: null,
    unitRadius: 60,

    async loadForMap(mapId) {
        if (mapId === 'bilgewater' && await this.load('data/map12/navgrid/bilgewater.json')) return true;
        return this.load();
    },

    async load(url = 'data/map12/navgrid/map12.json') {
        try {
            const j = await fetch(url).then(r => r.json());
            const raw = atob(j.mask), m = new Uint8Array(raw.length);
            for (let i = 0; i < raw.length; i++) m[i] = raw.charCodeAt(i);
            this.g = { minX: j.minX, minZ: j.minZ, cell: j.cell, cx: j.cx, cz: j.cz, m };
            this.labelBrushes();
            this.ready = true;
        } catch (e) { console.warn('[Nav] không tải được navgrid', e); this.ready = false; }
        return this.ready;
    },

    /* game (x, y) ↔ ô lưới (i, k).  Riot X = x, Riot Z = MAP_SIZE - y */
    cellOf(x, y) {
        const g = this.g;
        return [Math.floor((x - g.minX) / g.cell), Math.floor((MAP_SIZE - y - g.minZ) / g.cell)];
    },
    flag(i, k) {
        const g = this.g;
        if (i < 0 || k < 0 || i >= g.cx || k >= g.cz) return 1;
        return g.m[k * g.cx + i];
    },
    walkable(x, y) {
        if (!this.ready) return true;
        const g = this.g;
        const i = Math.floor((x - g.minX) / g.cell), k = Math.floor((MAP_SIZE - y - g.minZ) / g.cell);
        return i >= 0 && k >= 0 && i < g.cx && k < g.cz && !(g.m[k * g.cx + i] & 1);
    },
    inBrush(x, y) {
        return this.brushAt(x, y) !== 0;
    },
    brushAt(x, y) {
        if (!this.ready) return 0;
        const g = this.g;
        const i = Math.floor((x - g.minX) / g.cell), k = Math.floor((MAP_SIZE - y - g.minZ) / g.cell);
        return i >= 0 && i < g.cx && k >= 0 && k < g.cz ? g.brush[k * g.cx + i] : 0;
    },
    labelBrushes() {
        const { m, cx, cz } = this.g, brush = new Uint16Array(m.length);
        let id = 0;
        for (let start = 0; start < m.length; start++) {
            if ((m[start] & 3) !== 2 || brush[start]) continue;
            brush[start] = ++id;
            const queue = [start];
            for (let q = 0; q < queue.length; q++) {
                const p = queue[q], i = p % cx, k = Math.floor(p / cx);
                for (const [x, z] of [[i - 1, k], [i + 1, k], [i, k - 1], [i, k + 1]]) {
                    if (x < 0 || x >= cx || z < 0 || z >= cz) continue;
                    const next = z * cx + x;
                    if ((m[next] & 3) !== 2 || brush[next]) continue;
                    brush[next] = id;
                    queue.push(next);
                }
            }
        }
        // Gộp các ô liền nhau trên một hàng để vẽ mặt nạ mà không quét lại cả lưới.
        const brushSpans = [];
        for (let z = 0; z < cz; z++) {
            const row = z * cx;
            for (let x = 0; x < cx;) {
                const id = brush[row + x];
                if (!id) { x++; continue; }
                const start = x++;
                while (x < cx && brush[row + x] === id) x++;
                brushSpans.push({ id, x: this.g.minX + start * this.g.cell,
                    z: this.g.minZ + z * this.g.cell, width: (x - start) * this.g.cell });
            }
        }
        Object.assign(this.g, { brush, brushSpans });
    },
    lineOfSight(x, y, tx, ty) {
        if (!this.ready) return true;
        const { minX, minZ, cell, m, cx, cz } = this.g;
        const count = Math.ceil(Math.hypot(tx - x, ty - y) / (cell * .65));
        if (count <= 1) return true;
        const i0 = (x - minX) / cell, k0 = (MAP_SIZE - y - minZ) / cell;
        const di = (tx - x) / (count * cell), dk = (y - ty) / (count * cell);
        for (let i = 1; i < count; i++) {
            const col = Math.floor(i0 + di * i), row = Math.floor(k0 + dk * i);
            if (col < 0 || row < 0 || col >= cx || row >= cz || (m[row * cx + col] & 1)) return false;
        }
        return true;
    },

    /** Kéo điểm về ô đi được gần nhất (kẹp vào mép ô → trượt dọc tường) */
    pushOutWalls(p) {
        const g = this.g;
        const [i, k] = this.cellOf(p.x, p.y);
        if (!(this.flag(i, k) & 1)) return p;
        let best = null, bd = Infinity;
        for (let r = 1; r <= 40 && !best; r++) {
            for (let dk = -r; dk <= r; dk++) for (let di = -r; di <= r; di++) {
                if (Math.max(Math.abs(di), Math.abs(dk)) !== r) continue;
                const ii = i + di, kk = k + dk;
                if (this.flag(ii, kk) & 1) continue;
                // Điểm gần nhất bên trong ô (ii, kk), lùi vào 2 đơn vị
                const x0 = g.minX + ii * g.cell + 2, x1 = x0 + g.cell - 4;
                const z0 = g.minZ + kk * g.cell + 2, z1 = z0 + g.cell - 4;
                const X = Math.min(Math.max(p.x, x0), x1);
                const Z = Math.min(Math.max(MAP_SIZE - p.y, z0), z1);
                const d = (X - p.x) ** 2 + (MAP_SIZE - Z - p.y) ** 2;
                if (d < bd) { bd = d; best = { x: X, y: MAP_SIZE - Z }; }
            }
        }
        if (best) { p.x = best.x; p.y = best.y; }
        return p;
    },

    solidStructure(s) { return s.kind !== 'turret' || s.alive; },
    structureClearance(s, pad) { return (s.collisionRadius ?? s.r) + pad; },
    hitsStructure(p, pad, structures) {
        return structures.some(s => this.solidStructure(s) && (p.x - s.x) ** 2 + (p.y - s.y) ** 2 < this.structureClearance(s, pad) ** 2);
    },

    /** Thân công trình và khoảng hở cho chân của đơn vị. */
    pushOutStructures(p, pad = p.pathRadius ?? p.r ?? this.unitRadius) {
        const structures = window.World?.structures || [];
        for (let pass = 0; pass < 3; pass++) {
            let moved = false;
            for (const s of structures) {
                if (!this.solidStructure(s)) continue;
                const r = this.structureClearance(s, pad);
                const dx = p.x - s.x, dy = p.y - s.y;
                if (dx * dx + dy * dy >= r * r) continue;
                const angle = Math.atan2(dy, dx);
                const candidate = a => ({ x: s.x + Math.cos(a) * (r + .01), y: s.y + Math.sin(a) * (r + .01) });
                let to = candidate(angle);
                const valid = q => this.walkable(q.x, q.y) && !this.hitsStructure(q, pad, structures);
                if (!valid(to)) {
                    for (let i = 1; i <= 16; i++) {
                        const left = candidate(angle - i * Math.PI / 16);
                        const right = candidate(angle + i * Math.PI / 16);
                        if (valid(left)) { to = left; break; }
                        if (valid(right)) { to = right; break; }
                    }
                }
                p.x = to.x;
                p.y = to.y;
                moved = true;
            }
            if (!moved) break;
        }
        return p;
    },

    /** Lái vòng qua công trình: nếu hướng đi (dx, dy) đâm vào thân công trình → trượt theo tiếp tuyến */
    steer(p, dx, dy, look = 90) {
        const W = window.World;
        if (!W || !W.structures) return [dx, dy];
        for (const s of W.structures) {
            if (!this.solidStructure(s)) continue;
            const R = this.structureClearance(s, p.pathRadius ?? p.r ?? this.unitRadius);
            const rx = p.x - s.x, ry = p.y - s.y, d = Math.hypot(rx, ry);
            if (d > R + look || d < 1) continue;
            const ahead = -(rx * dx + ry * dy);
            if (ahead <= 0) continue;
            const nearest = Math.min(ahead, look);
            if ((rx + dx * nearest) ** 2 + (ry + dy * nearest) ** 2 >= R * R) continue;
            const nx = rx / d, ny = ry / d;
            // tiếp tuyến cùng phía với hướng đi (đâm thẳng → rẽ trái)
            let tx = -ny, ty = nx;
            if (tx * dx + ty * dy < 0) { tx = -tx; ty = -ty; }
            if (Math.abs(tx * dx + ty * dy) < .05) { tx = -ny; ty = nx; }
            const w = Math.min(1, (R + look - d) / look);
            dx = dx * (1 - w) + tx * w; dy = dy * (1 - w) + ty * w;
            const L = Math.hypot(dx, dy) || 1; dx /= L; dy /= L;
        }
        return [dx, dy];
    },

    fix(p, pad = p?.pathRadius ?? p?.r ?? this.unitRadius) {
        if (!p) return p;
        p.x = Math.min(Math.max(p.x, 60), MAP_SIZE - 60);
        p.y = Math.min(Math.max(p.y, 60), MAP_SIZE - 60);
        if (this.ready) this.pushOutWalls(p);
        return this.pushOutStructures(p, pad);
    },

    /** Lướt/nhảy: dừng ở điểm đi được cuối cùng trên đoạn thẳng (tường dày không xuyên qua được) */
    dashEnd(from, to, maxWall = 150) {
        const L = Math.hypot(to.x - from.x, to.y - from.y), n = Math.max(1, Math.ceil(L / 20));
        const structures = window.World?.structures || [];
        const start = this.fix({ ...from });
        let last = start, wall = 0;
        for (let i = 1; i <= n; i++) {
            const q = { x: start.x + (to.x - start.x) * i / n, y: start.y + (to.y - start.y) * i / n };
            if (this.hitsStructure(q, this.unitRadius, structures)) break;
            if (this.walkable(q.x, q.y)) { last = q; wall = 0; }
            else if ((wall += L / n) > maxWall) break;
        }
        return this.fix(last);
    },

    clearStep(p, pad, structures) {
        return this.walkable(p.x, p.y) && !this.hitsStructure(p, pad, structures);
    },

    clearSegment(a, b, pad, structures) {
        const count = Math.ceil(Math.hypot(b.x - a.x, b.y - a.y) / 16);
        for (let i = 1; i <= count; i++) {
            const t = i / count;
            if (!this.clearStep({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t }, pad, structures)) return false;
        }
        return true;
    },

    // Lính vẫn dùng điểm đến dự phòng khi dựng tuyến ở đầu trận.
    laneRoute(from, to, pad, structures) {
        return this.findRoute(from, to, pad, structures, this.clearSegment) || [from, to];
    },

    walkSegment(a, b, pad, structures) {
        if (!this.clearStep(b, pad, structures)) return false;
        const dx = b.x - a.x, dy = b.y - a.y, lengthSquared = dx * dx + dy * dy;
        for (const s of structures) {
            if (!this.solidStructure(s) || !lengthSquared) continue;
            const t = Math.max(0, Math.min(1, ((s.x - a.x) * dx + (s.y - a.y) * dy) / lengthSquared));
            if ((a.x + dx * t - s.x) ** 2 + (a.y + dy * t - s.y) ** 2 < this.structureClearance(s, pad) ** 2) return false;
        }
        if (!this.ready) return true;
        const { cell, minX, minZ } = this.g;
        let [i, k] = this.cellOf(a.x, a.y);
        const [endI, endK] = this.cellOf(b.x, b.y);
        const stepI = Math.sign(dx), stepK = Math.sign(-dy);
        const gx = (a.x - minX) / cell, gz = (MAP_SIZE - a.y - minZ) / cell;
        const incrementI = cell / Math.abs(dx), incrementK = cell / Math.abs(dy);
        let nextI = stepI ? (stepI > 0 ? i + 1 - gx : gx - i) * incrementI : Infinity;
        let nextK = stepK ? (stepK > 0 ? k + 1 - gz : gz - k) * incrementK : Infinity;
        while (i !== endI || k !== endK) {
            if (i !== endI && k !== endK && Math.abs(nextI - nextK) < 1e-9) {
                if ((this.flag(i + stepI, k) | this.flag(i, k + stepK)) & 1) return false;
                i += stepI; k += stepK; nextI += incrementI; nextK += incrementK;
            } else if (k === endK || (i !== endI && nextI < nextK)) {
                i += stepI; nextI += incrementI;
            } else {
                k += stepK; nextK += incrementK;
            }
            if (this.flag(i, k) & 1) return false;
        }
        return true;
    },

    findRoute(from, to, pad, structures, segment = this.walkSegment, allowPartial = false, maxVisited = Infinity) {
        const clear = (a, b) => segment.call(this, a, b, pad, structures);
        if (!this.ready || clear(from, to)) return [from, to];
        const { cx, cell, minX, minZ } = this.g;
        const [xi, zi] = this.cellOf(from.x, from.y);
        const [xf, zf] = this.cellOf(to.x, to.y);
        const start = zi * cx + xi, finish = zf * cx + xf;
        const distance = p => Math.hypot(p.x - to.x, p.y - to.y);
        const first = { id: start, i: xi, k: zi, p: from, cost: 0, score: distance(from), prev: null };
        const open = new RouteQueue();
        open.push(first);
        const nodes = new Map([[start, first]]);
        const visited = new Set();
        const neighbors = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]];
        let closest = first, closestDistance = first.score, end = null;
        while (open.length && visited.size < maxVisited) {
            const best = open.pop();
            if (nodes.get(best.id) !== best || visited.has(best.id)) continue;
            const remaining = distance(best.p);
            if ((best.id === finish || remaining <= cell) && clear(best.p, to)) {
                end = { p: to, prev: best };
                break;
            }
            if (remaining < closestDistance) { closest = best; closestDistance = remaining; }
            visited.add(best.id);
            for (const [di, dk] of neighbors) {
                const i = best.i + di, k = best.k + dk, id = k * cx + i;
                if (visited.has(id) || (this.flag(i, k) & 1)) continue;
                const p = { x: minX + (i + .5) * cell, y: MAP_SIZE - minZ - (k + .5) * cell };
                const cost = best.cost + Math.hypot(p.x - best.p.x, p.y - best.p.y);
                if (cost >= (nodes.get(id)?.cost ?? Infinity) || !clear(best.p, p)) continue;
                const node = { id, i, k, p, cost, score: cost + distance(p), prev: best };
                nodes.set(id, node);
                open.push(node);
            }
        }
        if (!end && !allowPartial) return null;
        const raw = [];
        for (let node = end || closest; node; node = node.prev) raw.push(node.p);
        raw.reverse();
        const route = [from];
        for (let i = 0; i < raw.length - 1;) {
            let j = raw.length - 1;
            while (j > i + 1 && !clear(raw[i], raw[j])) j--;
            if (raw[i].x !== raw[j].x || raw[i].y !== raw[j].y) route.push(raw[j]);
            i = j;
        }
        return route;
    },

    /** Danh sách đơn vị có thân (lính, bot, người chơi) */
    bodies() {
        const out = [];
        const L = window.Lane;
        if (L && L.list) for (const m of L.list) if (m.alive && !(m.airUntil > Game.time)) out.push({ u: m, x: m.x, y: m.y, r: m.pathRadius });
        const B = window.Bots;
        if (B && B.list) for (const b of B.list) if (b.alive) out.push({ u: b, x: b.x, y: b.y, r: 60 });
        const st = Game.st;
        if (st && !st.dead && !st.ghost && !st.frostgate?.flight) out.push({ u: 'me', x: st.pos.x, y: st.pos.y, r: 60 });
        return out;
    },

    bodyClearance(r, other) { return (r + other) * .78; },

    // Khoảng cách né lính dành cho tướng, tách biệt bán kính chặn tường và công trình.
    minionClearance(r) { return 21 + r * .64; },

    clearMinionStep(from, to, bodies) {
        const dx = to.x - from.x, dy = to.y - from.y;
        const lengthSquared = dx * dx + dy * dy;
        if (!lengthSquared) return true;
        for (const b of bodies) {
            if (!b.u.isMinion) continue;
            const x = from.x - b.x, y = from.y - b.y;
            const projection = x * dx + y * dy;
            if (projection >= 0) continue;
            const clearance = this.minionClearance(b.r);
            const t = Math.min(1, -projection / lengthSquared);
            if ((x + dx * t) ** 2 + (y + dy * t) ** 2 < clearance ** 2) return false;
        }
        return true;
    },

    avoidMinions(from, to, bodies, pad, structures, preferred, remaining) {
        const dx = to.x - from.x, dy = to.y - from.y;
        const length = Math.hypot(dx, dy);
        if (!length) return { point: to, direct: true };
        const look = Math.max(length, Math.min(52, remaining));
        const scale = look / length;
        const nearby = bodies.filter(b => b.u.isMinion &&
            (b.x - from.x) ** 2 + (b.y - from.y) ** 2 < (look + this.minionClearance(b.r)) ** 2);
        const sight = (x, y) => this.clearMinionStep(from, { x: from.x + x * scale, y: from.y + y * scale }, nearby);
        if (!nearby.length || sight(dx, dy)) return { point: to, direct: true };
        let fallback = this.clearMinionStep(from, to, nearby) ? { point: to, direct: true } : null;
        // Nhìn trước để bắt đầu rẽ trước khi chạm chỗ hai thân lính giao nhau.
        for (const angle of [.28, .54, .82, 1.1, 1.36, Math.PI / 2, 1.9, 2.2]) {
            const cos = Math.cos(angle), sin = Math.sin(angle);
            for (const side of [preferred, -preferred]) {
                const x = dx * cos - dy * sin * side, y = dy * cos + dx * sin * side;
                const point = { x: from.x + x, y: from.y + y };
                if (this.clearMinionStep(from, point, nearby) && this.walkSegment(from, point, pad, structures)) {
                    const move = { point, side, direct: false };
                    const ahead = { x: from.x + x * scale, y: from.y + y * scale };
                    if (sight(x, y) && this.walkSegment(from, ahead, pad, structures)) return move;
                    fallback ||= move;
                }
            }
        }
        return fallback;
    },

    /** Va chạm mềm với đơn vị khác (k: độ cứng 0..1). Trả về true nếu bị đẩy */
    collide(p, r, self, k = .55, bodies = null) {
        let hit = false;
        for (const b of bodies || this.bodies()) {
            if (b.u === self) continue;
            const need = this.bodyClearance(r, b.r);
            const dx = p.x - b.x, dy = p.y - b.y, d = Math.hypot(dx, dy);
            if (d >= need) continue;
            hit = true;
            if (d < .01) { p.x += need * k; continue; }
            const push = (need - d) * k;
            p.x += dx / d * push; p.y += dy / d * push;
        }
        return hit;
    }
};
window.Nav = Nav;
