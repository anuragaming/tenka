const CELL = 128;
const FLOOR_MATERIALS = {
    base: /^(LM_Lane3|LM_Stairs_Lane|LM_SnowShelf|LM_polySurface172386_shader)(?:_inst)?$/i,
    bilgewater: /^(?:LM_(?:ground_base_(?:north|south)_[A-D]1|ground_lane_[A-D]\d+|BaseGroundTrim|LaneTrim_Wood3|BridgeCutout16|BridgeCutaway14)|BW_Ground_G_MAT)(?:_inst)?$/i,
    bloom: /^(?:Bloom_Struc_(?:Bridge_[A-I]|(?:Twilight|Kinkou)_Base_[A-I]|Kinkou_Shrine_A_Floor|Twilight_Temple_Floor_A)_MAT1?|Bloom_Kinkou_RockPath_A_MAT)$/i,
};

export class TerrainHeight {
    constructor(flatHeight) {
        this.flatHeight = flatHeight;
        this.cells = new Map();
    }

    clear() { this.cells.clear(); }

    addMapMesh(mapId, mesh, positions, indices) {
        const materials = FLOOR_MATERIALS[mapId];
        if (!materials) return;
        const floor = mesh.submeshes.filter(sub => materials.test(sub.material.split('/').pop()));
        if (!floor.length) return;
        const matrix = mesh.matrix;
        const vertices = new Float32Array(positions.length);
        for (let i = 0; i < positions.length; i += 3) {
            const x = positions[i], y = positions[i + 1], z = positions[i + 2];
            vertices[i] = matrix[0] * x + matrix[4] * y + matrix[8] * z + matrix[12];
            vertices[i + 1] = matrix[1] * x + matrix[5] * y + matrix[9] * z + matrix[13];
            vertices[i + 2] = matrix[2] * x + matrix[6] * y + matrix[10] * z + matrix[14];
        }
        for (const sub of floor) {
            const end = sub.startIndex + sub.indexCount;
            for (let i = sub.startIndex; i + 2 < end; i += 3) {
                this.addTriangle(vertices, indices[i] * 3, indices[i + 1] * 3, indices[i + 2] * 3);
            }
        }
    }

    addTriangle(p, a, b, c) {
        const x = p[a], y = p[a + 1], z = p[a + 2];
        const dx = p[b] - x, dy = p[b + 1] - y, dz = p[b + 2] - z;
        const ex = p[c] - x, ey = p[c + 1] - y, ez = p[c + 2] - z;
        const area = dx * ez - dz * ex;
        const nx = dy * ez - dz * ey, nz = dx * ey - dy * ex;
        // Bỏ vách đứng và mặt dốc hơn bậc thang.
        if (Math.abs(area) < 1 || Math.hypot(nx, nz) > Math.abs(area) * 1.45) return;
        if (y < this.flatHeight - 150 || y > this.flatHeight + 145 ||
            p[b + 1] < this.flatHeight - 150 || p[b + 1] > this.flatHeight + 145 ||
            p[c + 1] < this.flatHeight - 150 || p[c + 1] > this.flatHeight + 145) return;
        const tri = { x, y, z, dx, dy, dz, ex, ey, ez, inv: 1 / area };
        for (let j = Math.floor(Math.min(z, p[b + 2], p[c + 2]) / CELL);
            j <= Math.floor(Math.max(z, p[b + 2], p[c + 2]) / CELL); j++) {
            for (let i = Math.floor(Math.min(x, p[b], p[c]) / CELL);
                i <= Math.floor(Math.max(x, p[b], p[c]) / CELL); i++) {
                const key = i + ',' + j;
                let bucket = this.cells.get(key);
                if (!bucket) this.cells.set(key, bucket = []);
                bucket.push(tri);
            }
        }
    }

    sample(x, z) {
        const bucket = this.cells.get(Math.floor(x / CELL) + ',' + Math.floor(z / CELL));
        let height = -Infinity;
        for (const t of bucket || []) {
            const rx = x - t.x, rz = z - t.z;
            const u = (rx * t.ez - rz * t.ex) * t.inv;
            const v = (t.dx * rz - t.dz * rx) * t.inv;
            if (u >= -1e-5 && v >= -1e-5 && u + v <= 1 + 1e-5) {
                height = Math.max(height, t.y + u * t.dy + v * t.ey);
            }
        }
        return Number.isFinite(height) ? height : null;
    }

    actorGround(x, z) {
        const center = this.sample(x, z);
        if (center === null) return this.flatHeight;
        const foot = 14;
        return Math.max(center, this.sample(x - foot, z) ?? center, this.sample(x + foot, z) ?? center,
            this.sample(x, z - foot) ?? center, this.sample(x, z + foot) ?? center) + 4;
    }

    projectDecal(geometry, x, z, radius, height) {
        const points = geometry.getAttribute('position');
        for (let i = 0; i < points.count; i++) {
            const sample = this.sample(x + points.getX(i) * radius, z + points.getZ(i) * radius);
            points.setY(i, (sample ?? height) - height);
        }
        points.needsUpdate = true;
    }
}
