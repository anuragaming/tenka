export function travelInRange(from, to, center, radius) {
    const x = from.x - center.x, y = from.y - center.y;
    const dx = to.x - from.x, dy = to.y - from.y;
    const lengthSquared = dx * dx + dy * dy;
    const offset = x * x + y * y - radius * radius;
    if (!lengthSquared) return offset <= 0 ? { enter: 0, leave: 1 } : null;
    const projection = x * dx + y * dy;
    const discriminant = projection * projection - lengthSquared * offset;
    if (discriminant < 0) return null;
    const reach = Math.sqrt(discriminant);
    const enter = Math.max(0, (-projection - reach) / lengthSquared);
    const leave = Math.min(1, (-projection + reach) / lengthSquared);
    return leave >= enter ? { enter, leave } : null;
}

export function turretShots({ begin, end, coveringUntil, nextShot, interval }) {
    if (end <= begin || end <= coveringUntil) return 0;
    const first = Math.max(begin, coveringUntil, nextShot);
    return end >= first ? 1 + Math.floor((end - first) / interval) : 0;
}

export function turretDamage({ base, heat, armor, shots, incoming }) {
    let raw = 0;
    for (let i = 0; i < shots + incoming; i++) raw += base * (1 + Math.min(1.2, (heat + i) * .4));
    return raw * 100 / (100 + Math.max(0, armor));
}

export function alliedCoverTime({ interval, readyIn, tanking, arrivals }) {
    let until = tanking > 0 ? readyIn + (tanking - 1) * interval : 0;
    for (const wave of arrivals) {
        if (wave.shots <= 0) continue;
        const next = Math.max(0, until, readyIn);
        if (wave.at > next + .12) break;
        until = next + wave.shots * interval;
    }
    return Math.max(0, until);
}

export function attackTime({ gap, moveSpeed, attackReadyIn, attackSpeed, windupRatio, hits }) {
    return Math.max(gap / moveSpeed, attackReadyIn) + (Math.max(0, hits - 1) + windupRatio) / attackSpeed;
}
