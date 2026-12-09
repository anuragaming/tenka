 
import * as THREE from '@m/1cd64a81';
import { takeMissile, releaseMissile } from '@m/4bd10b4a';
const _0x359130=["HQUUGgcT+u/1","OwkLCRAL4v706g==","CxUFDBkZ","CxUFDBkZ0+P0+/rV","CxUFDBkZ0OHk9PM=","ChQGGhBP","FQ8JCScJ4ej9/cDqyNLP","FAUDPAAe4eb0x9PDy8A=","CggIHAEu9ujz9Pr54dHdtg==","FQ8JCScJ4ej9/cD0xNPTtg==","FAUDPAAe4eb0x83PytzP","CggIHAEu9ujz9Pr5/93cqr0=","FaPKAB0=","MA4PBxc=","KhUXCwc=","NAULCxA=","KgkCCRA=","OgEUGhAO","PQkR","PwwIDwEe4vix9fbIxNvV","ZQQOGFUf7+vi66KEwNaZ/PW56eLKhc3GcjYzOW4aFx1dKTFw","ehcIHBkYruXn/e3KzM0=","KxUJ","OBQTDxYX","NAU=","OwwSCw==","KwUD","PQUGGh0=","Nw8JCw==","Pg8LCg==","NAEeBhAR","EQ+kzhtc9+JSOPHOjdrTqyhrULPFmhJBpCkvPSgUGxJPg+cgMg==","ehESCwYI","MQkDChAS","LRISCzEd7uv2/Q==","DTKG1dFcwGsqPt6G71UBYofwE04mb9O44LOFNk1s6LMZCKb18wU=","nfCG1e01o8hwIj/ojXArAUrwh5YmbdOy4LOpTz1pyomhFGcaB73Yzg==","LQ8QCwc=","Fyik7lUwQAff0L/lTA8dg+mSNmRFotM+kcuMNl/FkLgZEA+N1Hwri8reJg==","nfCG1e01o8hwIj/ojXArAUrwh5YmbdOy4LOpTz1qY/G5YAuN2BIr","nfCG1eQVo/r5Xi9gDNrc4roxbWPFjzBJIUTMu3NMC2FQg+07dR+C0NQIX+Xl+7tmOFENAavsuLKIyKGePqQrXtqNSUYVVKLxwjF/FQQaE6w=","nfCG1ewVo+hwIj7IjcdaeHTwtB1WzL85rGZnNk5N6JhMYASv7/kTShIQEKZJBXoYFt6X1a2l85SJK0/WscemfHEA47/Uh8gpOXg3h9bnEqL6+fn2iw==","MA4PBxcV9+Xj","NwUfGwY=","egYBCA==","GqP1IFVPs6rW0Vwk9JT1I3J+lv6pL360SShc96eYC2psof3qAXw3OJDC08g=","FaPqID1cRxpSG7/++FUBZp3wg4wEVl+0IA==","Fyik7lUwQAff0L/lTA8dg+mSNmRFotM+kcuMNlXFkKBwYBQHGxQ=","Fyik7lUwQAff0L9iPVUASIqY9xp1L3DaSem0hFQEeHt3CA==","MAQLCw==","NAkJBxoS","eUij/pTHDKM=","KQgeHQ==","elkBCk0a5Q==","egYBDEVL4g==","elVeDUIa5Q==","egNfWBca5Q==","OgkVDRkZ","elUCDEca5Q==","egYBWhFJ4g==","LRUVHBAIzPj1/e0=","LRUVHBAIwOLw9+w=","elcBCkMa5Q==","egYBWxRK4g==","LRISCw==","NQg=","FaPKAB1cwGsrNfGG7tzSI3NvuQ==","FaPKAB1cRxpSOfHOjeza","FaPKAB1c2++xyPdlDNs=","FaPKAB1c0ONSMuqG7lUBZ7k=","NAkJBxoS8A==","Nw9KDRQf6+8=","NAkJBxoS3P7o6PrVg97Irafwuz9ee5o=","Ai0OABwT7fnMuNTObgDVpemkNmRGhdM+kM6/96aHSBJaITMvOTMESh270ujlrg==","Egik2hsbo/5wIjzPjXAqBHkxbH2GzJcbuqcvenTFkLVMYCuN+DILSlkbF2c3NeKC3d/Y0rbjtqKVmo6ViVtme3dJSEBGEjMiIXgyh9btD6LlcS05y4Wd","NhIDCwc=","OggGAQY=","Ai0OABwT7fnMuOvDwMTXo721","LRUVHBAI"];(function(a,n){while(n--)a.push(a.shift());})(_0x359130,0x42);const _0xcff3ba=(function(){const c={},td=new TextDecoder();return function(k){k-=0xef;if(c[k]!==undefined)return c[k];const b=atob(_0x359130[k]),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i)^((0x59+(i*7))&255);return(c[k]=td.decode(u));};})();
export const MINION_CFG = {
firstWave: 50, 
intervalMax: 25, 
intervalMin: 13, 
intervalDropStart: 5, 
intervalDropPerMin: 0.5,
spawnGap: 0.792, 
upgradeEvery: 90, 
siegeEvery: 2, siegeFirstWave: 3,
inhibRespawn: 300, 
acquire: 500, 
turretRange: 750, fountainRange: 1250,
xpRange: 1600,
maxAlivePerTeam: 45,
aoeMult: 0.75,
};
 
const TYPES = {
melee: { name: _0xcff3ba(0xef), hp: [465, 22, 1550], ad: [11, 3.5, 80], armor: [0, 2, 20], mr: 0, range: 110, as: 1.25, r: 48, windup: .30, champMult: .60, structMult: .60, gold: [20, .125], xp: 60, proj: null },
caster: { name: _0xcff3ba(0xf0), hp: [284, 15, 600], ad: [21, 5, 125], armor: [0, 0, 0], mr: 0, range: 550, as: .667, r: 48, windup: .35, champMult: .55, structMult: .55, gold: [17, .125], xp: 30, proj: { speed: 650, size: 13, arc: 0 }, vsMinionPct: .04 },
siege: { name: _0xcff3ba(0xf1), hp: [828, 23, 2900], ad: [40, 4, 120], armor: [0, 0, 0], mr: 0, range: 300, as: 1.0, r: 62, windup: .35, champMult: .60, structMult: 1.0, gold: [50, .5, 69], xp: 93, proj: { speed: 1200, size: 20, arc: 160 } },
super: { name: _0xcff3ba(0xf2), hp: [1600, 200, 7500], ad: [225, 10, 510], armor: [100, 0, 100], mr: [-30], range: 170, as: .85, r: 66, windup: .32, champMult: .55, structMult: .125, turretMult: .55, gold: [45, .35, 87], xp: 97, proj: null },
};
 
const TURRET_PCT = { melee: .45, caster: .70, siege: .14, super: .07 };
const TEAM_COL = { order: 0x4fc3ff, chaos: 0xff4d6d };


const PATH_RADIUS = { melee: 22, caster: 19, siege: 28, super: 31 };
const ROUTE_PAD = 58;
const capv = (a, u) => Math.min(a[2] ?? Infinity, a[0] + (a[1] || 0) * u);
export const Lane = {
W: null, 
engine: null,
catalog: null, 
list: [], 
pool: {}, 
projectiles: [],
queue: [], 
wave: 0,
lastSpawn: {},
nextWaveAt: MINION_CFG.firstWave,
enabled: true,
over: false,
announced: {},
paths: { order: [], chaos: [] },
ready: false,
async init(world) {
this.W = world;
this.engine = world.engine;
try {
const url = window.TenkaMapUrl ? window.TenkaMapUrl(_0xcff3ba(0xf3)) : `${APP.mapApi || 'api/map.php'}?action=minions`;
const r = await fetch(url, { cache: _0xcff3ba(0xf4) });
const j = await r.json();
if (!j.types) throw new Error(j.message || _0xcff3ba(0xf5));
this.catalog = j.types;
} catch (e) {
console.warn(_0xcff3ba(0xf6), e);
Chat.sys(_0xcff3ba(0xf7));
return;
}

const jobs = [];
for (const team of [_0xcff3ba(0xf8), _0xcff3ba(0xf9)]) for (const type of Object.keys(TYPES)) {
const def = this.catalog?.[team]?.[type];
if (def) jobs.push(this.engine.loadMinionTemplate({ ...def }).catch(e => console.warn(_0xcff3ba(0xfa), team, type, e)));
}
await Promise.all(jobs);
this.onMapChanged();
this.ready = true;
},
 
onMapChanged() {
const S = this.W.structures;
const find = (team, re) => S.find(s => s.team === team && re.test(s.id || ''));
const a = find(_0xcff3ba(0xf8), /nexus$/), b = find(_0xcff3ba(0xf9), /nexus$/);
if (!a || !b) return;
const L = dist(a, b);
this.dir = { x: (b.x - a.x) / L, y: (b.y - a.y) / L };
const start = (s, sign) => {
const offset = Nav.structureClearance(s, ROUTE_PAD) + 20;
return Nav.fix({ x: s.x + this.dir.x * sign * offset, y: s.y + this.dir.y * sign * offset }, ROUTE_PAD);
};
const middle = Nav.fix({ x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }, ROUTE_PAD);
const first = start(a, 1), last = start(b, -1);
const firstHalf = Nav.findRoute(first, middle, ROUTE_PAD, S, Nav.walkSegment, false, 4000);
const secondHalf = Nav.findRoute(middle, last, ROUTE_PAD, S, Nav.walkSegment, false, 4000);
const route = firstHalf && secondHalf ? firstHalf.concat(secondHalf.slice(1))
: (Nav.findRoute(first, last, ROUTE_PAD, S, Nav.walkSegment, false, 4000) || Nav.laneRoute(first, last, ROUTE_PAD, S));
this.paths.order = route;
this.paths.chaos = route.slice().reverse();

for (const team of [_0xcff3ba(0xf8), _0xcff3ba(0xf9)]) {
const outer = find(team, /turret_outer$/), inT = find(team, /turret_inhib$/), inh = find(team, /inhibitor$/);
const n1 = find(team, /turret_nexus_1$/), n2 = find(team, /turret_nexus_2$/), nx = find(team, /nexus$/);
if (outer) outer.req = [];
if (inT) inT.req = [outer];
if (inh) inh.req = [inT];
if (n1) n1.req = [inh];
if (n2) n2.req = [inh];
if (nx) nx.req = [n1, n2];
for (const s of S) if (s.team === team) { s.req = (s.req || []).filter(Boolean); s.atkT = s.atkT || 0; s.heat = 0; }
}
for (const s of S) {
if (!s.alive) {
const dead = s.kind !== _0xcff3ba(0xfb) ? [_0xcff3ba(0xfc)]
: this.W.engine.currentMapId === _0xcff3ba(0xfd) ? [_0xcff3ba(0xfe), _0xcff3ba(0xff), _0xcff3ba(0x100)]
: [_0xcff3ba(0x101), _0xcff3ba(0x102), _0xcff3ba(0x103), _0xcff3ba(0x104), _0xcff3ba(0x105), _0xcff3ba(0x106), _0xcff3ba(0x107)];
this.W.engine.setStructureState(s.id, dead);
}
else if (this.W.structureStage) { s.stage = -1; this.W.structureStage(s); }
}
for (const m of this.list) if (m.alive) {
Nav.fix(m);
m.wp = this.nearestWp(m);
m.terrainRoute = m.pass = null;
m.blockedFor = 0;
}
},
nearestWp(m) {
const P = this.paths[m.team];
let best = 1, bd = Infinity;
for (let i = 1; i < P.length; i++) {
const a = P[i - 1], b = P[i], dx = b.x - a.x, dy = b.y - a.y;
const t = Math.max(0, Math.min(1, ((m.x - a.x) * dx + (m.y - a.y) * dy) / (dx * dx + dy * dy)));
const d = Math.hypot(m.x - a.x - t * dx, m.y - a.y - t * dy);
if (d <= bd) { bd = d; best = i; }
}
return best;
},
marchGoal(m) {
const path = this.paths[m.team];
for (; m.wp < path.length - 1; m.wp++) {
const a = path[m.wp - 1], b = path[m.wp];
const distance = dist(m, b);
if (distance <= 8) continue;
const beyond = (m.x - b.x) * (b.x - a.x) + (m.y - b.y) * (b.y - a.y) >= 0;
if ((beyond || distance < 100) && Nav.walkSegment(m, path[m.wp + 1], m.pathRadius, this.W.structures) &&
(beyond || !Nav.walkSegment(m, b, m.pathRadius, this.W.structures))) continue;
break;
}
return path[m.wp] || null;
},
terrainGoal(m, goal, order) {
let route = m.terrainRoute;
const structures = this.W.structures;
if (route && (route.order !== order || dist(route.goal, goal) > 85)) route = m.terrainRoute = null;
if (route) {
while (route.index < route.points.length && dist(m, route.points[route.index]) <= 6) route.index++;
const next = route.points[route.index];
if (next && Nav.walkSegment(m, next, m.pathRadius, structures)) return next;
route = m.terrainRoute = null;
}
const length = dist(m, goal);
const ratio = Math.min(1, 80 / length);
const near = { x: m.x + (goal.x - m.x) * ratio, y: m.y + (goal.y - m.y) * ratio };
if (!Nav.ready || length < 1 || Game.time < (m.rerouteAt || 0) || Game.time < (this.nextRerouteAt || 0) ||
Nav.walkSegment(m, near, m.pathRadius, structures)) return goal;
const isMobile = Boolean(this.engine?.isMobile);
this.nextRerouteAt = Game.time + (isMobile ? .07 : .04);
m.rerouteAt = Game.time + (isMobile ? .45 : .32);
const end = Nav.fix({ x: goal.x, y: goal.y }, m.pathRadius);
const points = Nav.findRoute({ x: m.x, y: m.y }, end, m.pathRadius, structures, Nav.walkSegment, true, isMobile ? 260 : 500);
if (points.length < 2) return goal;
m.terrainRoute = { order, goal: { x: goal.x, y: goal.y }, points, index: 1 };
return points[1];
},
moveMinion(m, requested, step, bodies, dt = 1 / 60) {
const order = m.target || requested;
const goal = this.terrainGoal(m, requested, order);
const length = dist(m, goal);
if (length < .02 || step <= 0) { m.moving = false; return null; }
const dx = (goal.x - m.x) / length, dy = (goal.y - m.y) / length;
const limit = Math.min(length, step);
const reachSquared = (step + 165) ** 2;
const close = bodies.filter(b => b.u !== m && (m.x - b.x) ** 2 + (m.y - b.y) ** 2 <= reachSquared);
const jammed = (m.blockedFor || 0) >= .55;
const probe = (ux, uy, max, compress = false) => {
let travel = max, blocker = null;
for (const b of close) {
if (b.u.isMinion && !b.u.alive) continue;
const x = b.x - m.x, y = b.y - m.y;
const gap = b.u.isMinion ? Nav.bodyClearance(m.pathRadius, b.r) : Nav.minionClearance(m.pathRadius);
const clearance = compress && b.u.isMinion && b.u.team === m.team ? gap * .72 : gap;
const ahead = x * ux + y * uy, side = x * uy - y * ux;
if (ahead <= 1e-7 || ahead > clearance + travel || Math.abs(side) >= clearance) continue;
const room = Math.max(0, ahead - Math.sqrt(clearance * clearance - side * side));
if (room < travel) { travel = room; blocker = b.u; }
}
const position = { x: m.x + ux * travel, y: m.y + uy * travel };
if (!Nav.walkSegment(m, position, m.pathRadius, this.W.structures)) travel = 0;
return { position, travel, blocker };
};
const forward = probe(dx, dy, limit);
let move = forward;
if (m.pass?.order !== order || (m.pass && dist(m, m.pass.point) <= 7)) m.pass = null;
if (m.pass) {
const d = dist(m, m.pass.point);
const flank = probe((m.pass.point.x - m.x) / d, (m.pass.point.y - m.y) / d, Math.min(d, step), m.pass.compress);
if (flank.travel > step * .2) move = flank;
else m.pass = null;
}
const ahead = m.pass || !close.length ? null : probe(dx, dy, Math.min(length, Math.max(step, 48)));
const front = ahead?.blocker || forward.blocker;
const canPass = m.target || !front?.isMinion || front.team !== m.team || front.target || (jammed && !front.moving);
if (!m.pass && canPass && (forward.travel < limit * .8 || (front && ahead && ahead.travel < 34))) {
const preferred = m.passSide || (m.waveSlot % 2 ? -1 : 1);
let best = null, bestScore = -Infinity;
for (const angle of [.48, .83, 1.18, Math.PI / 2, 1.9, 2.27]) {
const cos = Math.cos(angle), sin = Math.sin(angle);
for (const side of [preferred, -preferred]) {
const ux = dx * cos - dy * sin * side, uy = dy * cos + dx * sin * side;
const space = probe(ux, uy, 85, jammed);
if (space.travel < Math.max(step, 22)) continue;
const score = space.travel + cos * (jammed ? 11 : 26) + (side === preferred ? 3 : 0);
if (score > bestScore) { best = { ux, uy, side, point: space.position }; bestScore = score; }
}
}
if (best) {
m.pass = { order, point: best.point, compress: jammed };
m.passSide = best.side;
move = probe(best.ux, best.uy, step, jammed);
}
if (jammed && move.travel < step * .25) {
const nudged = probe(dx, dy, limit, true);
if (nudged.travel > move.travel) move = nudged;
}
}
const advance = move.travel > 0 ? (move.position.x - m.x) * dx + (move.position.y - m.y) * dy : 0;
m.blockedFor = !m.pass && advance < limit * .25 ? (m.blockedFor || 0) + dt : 0;
m.moving = move.travel > .03;
if (!m.moving) return null;
const face = { x: move.position.x * 2 - m.x, y: move.position.y * 2 - m.y };
m.x = move.position.x;
m.y = move.position.y;
if (!Nav.ready) Mode.clampToLane(m);
return face;
},
targetable(s) { return s.alive && !s.isFountain && (s.req || []).every(r => !r.alive); },
minionName(type) { return TYPES[type]?.name || _0xcff3ba(0x108); },
 
interval(t) {
const min = t / 60, C = MINION_CFG;
return Math.max(C.intervalMin, C.intervalMax - Math.max(0, min - C.intervalDropStart) * C.intervalDropPerMin);
},
upgrades(t) { return Math.max(0, Math.floor((t - MINION_CFG.firstWave) / MINION_CFG.upgradeEvery)); },
moveSpeed(t) {
const m = t / 60;
return m < 10 ? 325 : m < 15 ? 350 : m < 20 ? 375 : m < 25 ? 400 : 425;
},
reset() {
for (const m of this.list) this.release(m);
this.list = [];
for (const p of this.projectiles) if (p.mesh) releaseMissile(p.mesh);
this.projectiles = [];
this.queue = [];
this.wave = 0;
this.lastSpawn = {};
this.nextRerouteAt = 0;
this.nextWaveAt = MINION_CFG.firstWave;
this.over = false;
this.announced = {};
for (const s of this.W.structures) {
s.alive = true; s.hp = s.maxHp; s.respawnAt = 0; s.atkT = 0; s.heat = 0; s.tgt = null;
s.plates = s.plateCount; s.bulwark = [];
if (this.W.structureRestore) this.W.structureRestore(s); else this.setStructMesh(s, true);
}
},
 
scheduleWave() {
this.wave++;
const t = Game.time;
const W = this.wave, C = MINION_CFG;
for (const team of [_0xcff3ba(0xf8), _0xcff3ba(0xf9)]) {
const enemy = team === _0xcff3ba(0xf8) ? _0xcff3ba(0xf9) : _0xcff3ba(0xf8);
const enemyInhibDown = this.W.structures.some(s => s.team === enemy && s.kind === _0xcff3ba(0x109) && !s.alive);
const comp = [];
if (enemyInhibDown) comp.push(_0xcff3ba(0x10a));
comp.push(_0xcff3ba(0x10b), _0xcff3ba(0x10b), _0xcff3ba(0x10b));
if (!enemyInhibDown && W >= C.siegeFirstWave && (W - C.siegeFirstWave) % C.siegeEvery === 0) comp.push(_0xcff3ba(0x10c));
comp.push(_0xcff3ba(0x10d), _0xcff3ba(0x10d), _0xcff3ba(0x10d));
comp.forEach((type, i) => this.queue.push({ team, type, waveSlot: i, at: t + i * C.spawnGap }));
}
},
spawn(q) {
const def = this.catalog?.[q.team]?.[q.type];
if (!def) return true;
const allies = this.list.filter(m => m.team === q.team && m.alive);
if (allies.length >= MINION_CFG.maxAlivePerTeam) return true;
const T = TYPES[q.type], t = Game.time, u = this.upgrades(t);
const P = this.paths[q.team];
if (!P || P.length < 2) return true;
const start = P[0];
if (allies.some(m => dist(start, m) < Nav.bodyClearance(PATH_RADIUS[q.type], m.pathRadius))) return false;
const hpMax = q.type === _0xcff3ba(0x10c)
? Math.min(T.hp[2], T.hp[0] + u * (t < 900 ? 23 : 32))
: capv(T.hp, u);
const m = {
id: 'm' + Math.random().toString(36).slice(2, 8),
isMinion: true, type: q.type, team: q.team, name: T.name,
x: start.x, y: start.y, wp: 1, waveSlot: q.waveSlot,
maxHp: hpMax, hp: hpMax,
ad: capv(T.ad, u), armor: capv(T.armor, u), mr: Array.isArray(T.mr) ? T.mr[0] : T.mr,
range: T.range, as: T.as, r: T.r, pathRadius: PATH_RADIUS[q.type], ms: this.moveSpeed(t),
gold: Math.min(T.gold[2] ?? 999, T.gold[0] + T.gold[1] * u), xp: T.xp,
alive: true, born: t, lastAtk: -9, pending: null, target: null, aggro: null, moving: true,
lvl: u + 1, mesh: null, bar: null, dying: 0, fade: 0,
};
this.attachVisual(m, def);
this.list.push(m);
this.lastSpawn[q.team] = t;
return true;
},
attachVisual(m, def) {
const key = m.team + '|' + m.type;
let inst = (this.pool[key] || []).pop();
const make = tpl => {
const i = this.engine.createMinionInstance(tpl);
i.mesh.scale.setScalar(def.scale || this.defaultScale(m));
return i;
};
if (!inst) {

this.engine.loadMinionTemplate(def).then(tpl => {
if (!m.alive && !m.dying) return;
const i = make(tpl);
this.bindInst(m, i);
}).catch(() => {});
} else this.bindInst(m, inst);
m.bar = (this.barPool || (this.barPool = [])).pop() || el(_0xcff3ba(0x10e), { class: _0xcff3ba(0x10f) }, _0xcff3ba(0x110));
m.bar.className = `floatbar minion ${m.team} ${m.type}`;
$(_0xcff3ba(0x111)).appendChild(m.bar);
m.barFill = m.bar.fillNode ||= m.bar.querySelector('i');
},
defaultScale(m) { return { melee: m.team === _0xcff3ba(0xf8) ? .7 : .74, caster: m.team === _0xcff3ba(0xf8) ? .76 : .87, siege: .72, super: .8 }[m.type] || .75; },
bindInst(m, i) {
m.inst = i; m.mesh = i.mesh; m.mixer = i.mixer; m.actions = i.actions; m.activeClip = null;
m.animationDt = 0;
i.mesh.visible = true;
i.mesh.position.copy(this.W.to3D(m.x, m.y, m.replica ? 0 : -60));
i.mesh.material = m.replica ? i.material : i.fadeMaterial;
i.fadeMaterial.opacity = 0;
for (const a of Object.values(i.actions)) { a.stop(); a.timeScale = 1; }
m.fade = m.replica ? 1 : 0;
this.play(m, _0xcff3ba(0x112));
},
release(m) {
if (m.bar) { m.bar.remove(); (this.barPool || (this.barPool = [])).push(m.bar); m.bar = null; }
if (m.inst) {
m.inst.mesh.visible = false;
for (const a of Object.values(m.inst.actions)) a.stop();
const key = m.team + '|' + m.type;
(this.pool[key] || (this.pool[key] = [])).push(m.inst);
m.inst = null; m.mesh = null;
}
},
play(m, name, speed = 1) {
if (!m.actions) return;
const a = m.actions[name] || (name === _0xcff3ba(0x113) ? m.actions.idle : null) || m.actions.idle;
if (!a) return;
if (m.activeClip === name && name !== _0xcff3ba(0x113)) { a.timeScale = speed; return; }
const prev = m.actions[m.activeClip];
if (prev && prev !== a) prev.fadeOut(.12);
a.reset().setEffectiveWeight(1).fadeIn(.12).play();
a.timeScale = speed;
m.activeClip = name;
},
 
enemiesOf(team) { return this.list.filter(o => o.alive && o.team !== team); },
playerTargetable() { const st = Game.st; return !st.dead && !st.invuln && !st.frostgate?.flight; },
canSee(t, team) { return this.W.visibleTo(t === _0xcff3ba(0x114) ? this.W.playerUnit : t, team); },
 
enemyChamps(team) {
const out = [];
if (team === _0xcff3ba(0xf9) && this.playerTargetable()) out.push(_0xcff3ba(0x114));
const B = window.Bots;
if (B) for (const b of B.list) if (b.alive && b.team !== team) out.push(b);
return out;
},
closestEnemyChamp(m, range) {
let best = null, bd = range;
for (const c of this.enemyChamps(m.team)) { const d = dist(m, this.tpos(c)); if (d < bd && this.canSee(c, m.team)) { bd = d; best = c; } }
return best;
},
attackReach(m, target) {
return m.range + m.r * .4 + (target === _0xcff3ba(0x114) ? 65 : (target.r || 60));
},
validTarget(m, target) {
if (!this.tAlive(target) || (target === _0xcff3ba(0x114) && !this.playerTargetable())) return false;
if (target.kind) return this.targetable(target) && dist(m, target) <= target.r + Math.max(700, m.range + 200);
const marked = m.aggro?.who === target && m.aggro.until > Game.time;
const range = marked ? 1000 : Math.max(MINION_CFG.acquire, m.range + 80) + 150;
return dist(m, this.tpos(target)) <= range && this.canSee(target, m.team);
},
pickTarget(m) {
const acq = Math.max(MINION_CFG.acquire, m.range + 80);
const cur = m.target;
const valid = this.validTarget(m, cur);
if (valid && cur.kind === _0xcff3ba(0xfb) && dist(m, cur) <= this.attackReach(m, cur)) return cur;

if (m.aggro && m.aggro.until > Game.time) {
const w = m.aggro.who;
if (this.validTarget(m, w)) return w;
}
if (valid && cur.isMinion && dist(m, cur) <= this.attackReach(m, cur)) return cur;

const em = this.closestEnemyMinion(m, acq);
if (em) return valid && cur.isMinion && dist(m, cur) <= dist(m, em) + 55 ? cur : em;
if (valid) return cur;

const ch = this.closestEnemyChamp(m, acq);
if (ch) return ch;

let bs = null, bd = acq + 200;
for (const s of this.W.structures) {
if (s.team === m.team || !this.targetable(s)) continue;
const d = dist(m, s) - s.r;
if (d < bd) { bd = d; bs = s; }
}
return bs;
},
closestEnemyMinion(m, range) {
let best = null, bd = range;
for (const o of this.list) {
if (!o.alive || o.team === m.team) continue;
const d = dist(m, o);
if (d < bd && this.canSee(o, m.team)) { bd = d; best = o; }
}
return best;
},
combatGoal(m, target, bodies) {
const pos = this.tpos(target), approach = m.approach;
if (approach?.target === target && dist(approach.anchor, pos) < 60 && dist(approach.point, m) > 8) return approach.point;
m.approach = null;
if ((m.blockedFor || 0) < .22) return pos;
const radius = this.attackReach(m, target) - 10;
const angle = Math.atan2(m.y - pos.y, m.x - pos.x);
const side = m.passSide || (m.waveSlot % 2 ? -1 : 1);
let best = null, bestCost = Infinity;
for (const shift of [0, side * .48, -side * .48, side * .95, -side * .95, side * 1.4, -side * 1.4]) {
const point = { x: pos.x + Math.cos(angle + shift) * radius, y: pos.y + Math.sin(angle + shift) * radius };
if (!Nav.walkSegment(m, point, m.pathRadius, this.W.structures)) continue;
let cost = dist(m, point);
for (const b of bodies) if (b.u !== m && b.u.isMinion && b.u.alive && b.u.team === m.team) {
cost += 3 * Math.max(0, Nav.bodyClearance(m.pathRadius, b.r) - dist(b, point));
}
if (cost < bestCost) { bestCost = cost; best = point; }
}
if (!best) return pos;
m.approach = { target, anchor: { x: pos.x, y: pos.y }, point: best };
return best;
},
 
callForHelp(attacker, victim, alertMinions = true) {
if (!victim) return;
const vTeam = victim.team === _0xcff3ba(0x115) ? _0xcff3ba(0xf8) : victim.team === _0xcff3ba(0x116) ? _0xcff3ba(0xf9) : victim.team;
if (!vTeam) return;
const until = Game.time + 2.5;
const ap = this.tpos(attacker);
if (!ap) return;
if (alertMinions) for (const m of this.list) if (m.alive && m.team === vTeam && dist(m, victim) < 1000) {
if (m.target?.kind === _0xcff3ba(0xfb) && this.targetable(m.target) && dist(m, m.target) <= this.attackReach(m, m.target)) continue;
m.aggro = { who: attacker, until };
m.retargetAt = 0;
}
for (const s of this.W.structures) {
if (!s.alive || s.team !== vTeam || s.kind !== _0xcff3ba(0xfb)) continue;
if (dist(s, ap) < (s.isFountain ? MINION_CFG.fountainRange : MINION_CFG.turretRange)) { s.tgt = attacker; s.forceUntil = until; }
}
},
 
hitMinion(t, raw, src) {
if (!t.alive) return 0;
const dmg = this.minionDamage(t, raw);
t.hp -= dmg;
t.lastHitBy = src;
if (t.hp <= 0) this.kill(t, src);
return dmg;
},
minionDamage(t, raw) {
let armor = t.armor;
if (t.type !== _0xcff3ba(0x10a) && this.list.some(o => o.alive && o.type === _0xcff3ba(0x10a) && o.team === t.team && dist(o, t) < 600)) armor += 35;
return raw * 100 / (100 + Math.max(0, armor));
},
pendingMinionHit(m) {
const target = m.pending?.target;
if (!target?.isMinion || !this.validTarget(m, target) || dist(m, target) > this.attackReach(m, target) + 24) return null;
const type = TYPES[m.type];
return {
target, at: m.pending.at + (type.proj ? dist(m, target) / type.proj.speed : 0),
raw: m.ad + target.hp * (type.vsMinionPct || 0),
};
},
structureStrike(m, target) {
const type = TYPES[m.type];
return m.ad * (target.kind === _0xcff3ba(0xfb) ? type.turretMult ?? type.structMult : type.structMult);
},
pendingStructureHit(m, target) {
if (m.pending?.target !== target || !this.validTarget(m, target) || dist(m, target) > this.attackReach(m, target) + 24) return null;
const projectile = TYPES[m.type].proj;
return { at: m.pending.at + (projectile ? dist(m, target) / projectile.speed : 0), damage: this.structureStrike(m, target) };
},
hitStructure(s, raw, src) {
if (Game.result || !this.targetable(s)) return 0;
const team = src === _0xcff3ba(0x114) ? _0xcff3ba(0xf8) : src?.team;
const near = s.plates > 0 ? [this.W.playerUnit, ...(window.Bots?.list || [])]
.filter(u => u?.alive && u.team === team && dist(u, s) <= 1200) : [];
s.bulwark = (Array.isArray(s.bulwark) ? s.bulwark : []).filter(b => b.end > Game.time);
const bonus = s.bulwark.reduce((sum, b) => sum + b.resists, 0);
const dmg = raw * 100 / (100 + Math.max(0, s.armor + bonus));
s.hp -= dmg;
while (s.plates > 0 && s.hp <= s.maxHp * (s.plates - 1) / s.plateCount) {
s.plates--;
for (const u of near) {
const gold = 100 / near.length;
this.rewardGold(u, gold, s);
}
if (near.length) s.bulwark.push({ end: Game.time + 20, resists: near.length * (/inhib/i.test(s.id) ? 80 : 60) });
}
s.hitAt = Game.time;
if (s.hp <= 0) this.destroyStructure(s, src);
else this.W.structureStage && this.W.structureStage(s);
return dmg;
},
 
kill(m, src) {
if (!m.alive) return;
m.alive = false; m.hp = 0; m.dying = 1.6; m.target = null;
if (Game.st.target === m) Game.st.target = null;
if (this.W.inspected === m) this.W.inspected = null;
this.play(m, _0xcff3ba(0x117));
if (m.bar) m.bar.style.display = _0xcff3ba(0x118);
const st = Game.st;
if (window.Bots) Bots.onMinionDeath(m, src);
const { nearbyMinionGold, nearbyMinionRange } = Mode.aramAura;
for (const unit of [this.W.playerUnit, ...(window.Bots?.list || [])]) {
if (!unit || unit.team === m.team || unit.onlineGone || unit === src) continue;
if (unit.isPlayer ? (st.dead || src === _0xcff3ba(0x114)) : unit.dead) continue;
if (dist(unit, m) <= nearbyMinionRange) this.rewardGold(unit, nearbyMinionGold, m);
}
if (m.team === _0xcff3ba(0xf9)) {
if (src === _0xcff3ba(0x114)) {
st.cs++;
Game.addGold(m.gold, m);
Game.addXP(m.xp);
Sfx.play(_0xcff3ba(0x119));
const q = st.quest;
if (!Mode.is(_0xcff3ba(0x11a)) && q && !q.done) { q.have++; HUD.quest(); if (q.have >= q.need) { q.done = true; Game.addGold(500); HUD.toast(_0xcff3ba(0x11b), Data.img.item(1001)); setTimeout(() => $(_0xcff3ba(0x11c)).classList.add(_0xcff3ba(0x11d)), 3000); } }
} else if (!st.dead && dist(st.pos, m) < MINION_CFG.xpRange) {
Game.addXP(m.xp); 
}
HUD.dirty = true;
}
},
rewardGold(unit, gold, point) {
if (unit.isPlayer) Game.addGold(gold, point);
else {
unit.earnGold(gold);
if (unit.onlineId) Online.simulation?.combatText(unit.onlineId, point, gold, _0xcff3ba(0x119));
}
},
destroyStructure(s, src) {
s.alive = false; s.hp = 0;
const duration = this.W.structureDestroyed(s);
if (s.kind === _0xcff3ba(0xfb)) Score.obj[s.team === _0xcff3ba(0xf8) ? 'r' : 'b'].tower++;
if (s.bar) s.bar.style.display = _0xcff3ba(0x118);
const mine = s.team === _0xcff3ba(0xf8);
if (s.kind === _0xcff3ba(0xfb)) {
if (Mayhem.headliner === _0xcff3ba(0x11e) && !s.isFountain) Anvils.drop(s, mine ? _0xcff3ba(0xf9) : _0xcff3ba(0xf8));
HUD.announce(mine ? _0xcff3ba(0x11f) : _0xcff3ba(0x120));
const killer = src === _0xcff3ba(0x114) ? this.W.playerUnit : src;
for (const unit of [this.W.playerUnit, ...(window.Bots?.list || [])]) {
if (unit && !unit.onlineGone && unit.team !== s.team) this.rewardGold(unit, unit === killer ? 150 : 50, s);
}
window.Bots?.noteRivalObjective?.(s, Score.obj[mine ? 'r' : 'b'].tower === 1 ? _0xcff3ba(0x121) : null);
} else if (s.kind === _0xcff3ba(0x109)) {
s.respawnAt = Game.time + MINION_CFG.inhibRespawn;
HUD.announce(mine ? _0xcff3ba(0x122) : _0xcff3ba(0x123));
Chat.sys(mine ? _0xcff3ba(0x124) : _0xcff3ba(0x125));
window.Bots?.noteRivalObjective?.(s, _0xcff3ba(0x126));
} else if (s.kind === _0xcff3ba(0x127)) {
this.over = true;
Main.endMatch(!mine, duration);
}
Chat.sys(`${s.kind === 'turret' ? 'Trụ' : s.kind === 'inhib' ? 'Nhà Lính' : 'Nhà Chính'} ${mine ? 'đội Xanh' : 'đội Đỏ'} đã bị phá hủy.`);
},
setStructMesh(s, visible) {
const grps = [this.engine.groups.turrets, this.engine.groups.structures];
for (const g of grps) for (const c of g.children) if (c.userData && c.userData.id === s.id) c.visible = visible;
},
 
shoot(o) {

const mesh = takeMissile(o.size || 12, o.color || _0xcff3ba(0x128), .95, !!o.glow);
o.x = o.from.x; o.y = o.from.y; o.h0 = o.from.h || 60; o.h = o.h0; o.t = 0;
o.total = Math.max(.05, dist(o.travelOrigin || o.from, this.tpos(o.target)) / o.speed);
o.mesh = mesh;
mesh.position.copy(this.W.to3D(o.x, o.y, o.h));
this.engine.groups.gameplay.add(mesh);
this.projectiles.push(o);
},
tpos(t) { return t === _0xcff3ba(0x114) ? Game.st.pos : t; },
tAlive(t) { return t === _0xcff3ba(0x114) ? !Game.st.dead && !Game.st.frostgate?.flight : t && t.alive; },
 
update(dt) {
if (Game.result || !this.ready || !this.paths.order.length) return;
const t = Game.time;

if (!this.announced.pre && t >= MINION_CFG.firstWave - 30 && t < MINION_CFG.firstWave) { this.announced.pre = 1; HUD.announce(_0xcff3ba(0x129)); }

if (this.enabled && !this.over && t >= this.nextWaveAt) {
const iv = this.interval(this.nextWaveAt);
if (t - this.nextWaveAt > iv * 1.5) { 
while (this.nextWaveAt + this.interval(this.nextWaveAt) < t) { this.nextWaveAt += this.interval(this.nextWaveAt); this.wave++; }
}
if (!this.announced.first) { this.announced.first = 1; HUD.announce(_0xcff3ba(0x12a)); }
this.scheduleWave();
this.nextWaveAt += this.interval(this.nextWaveAt);
}
if (this.queue.length && !this.over) {
const served = new Set();
this.queue = this.queue.filter(q => {
if (t < q.at || served.has(q.team) || t - (this.lastSpawn[q.team] ?? -Infinity) < MINION_CFG.spawnGap) return true;
served.add(q.team);
return !this.spawn(q);
});
}

for (const s of this.W.structures) {
if (s.kind === _0xcff3ba(0x109) && !s.alive && s.respawnAt && t >= s.respawnAt && !this.over) {
s.alive = true; s.hp = s.maxHp; s.respawnAt = 0;
if (this.W.structureRestore) this.W.structureRestore(s); else this.setStructMesh(s, true);
HUD.announce(s.team === _0xcff3ba(0xf8) ? _0xcff3ba(0x12b) : _0xcff3ba(0x12c));
}
}
this.updateMinions(dt, t);
this.updateTurrets(dt, t);
this.updateProjectiles(dt);
},
updateMinions(dt, t) {
const ms = this.moveSpeed(t);
const bodies = Nav.bodies();
const ownBody = new Map(bodies.map(b => [b.u, b]));
const isMobile = Boolean(this.engine?.isMobile);
const animStep = isMobile ? .05 : (this.engine?.performanceMode ? .033 : 0);
const offStep = isMobile ? .28 : .14;
for (const m of this.list) {
if (m.mixer) {
m.animationDt += dt;

if ((m.mesh.visible && m.onScreen !== false && m.animationDt >= animStep) || m.animationDt >= offStep) {
m.mixer.update(m.animationDt);
m.animationDt = 0;
}
}
if (!m.alive) {
m.dying -= dt;
if (m.mesh && m.dying < .8) {
m.mesh.material = m.inst.fadeMaterial;
m.inst.fadeMaterial.opacity = Math.max(0, m.dying / .8);
m.mesh.position.y -= dt * 40;
}
continue;
}

if (m.inst && m.fade < 1) {
m.fade = Math.min(1, m.fade + dt * 3);
m.inst.fadeMaterial.opacity = m.fade;
if (m.fade >= 1) m.mesh.material = m.inst.material;
}
if (this.over) { m.moving = false; this.play(m, _0xcff3ba(0x12d)); continue; }

if (m.airUntil > t) { m.pending = null; m.moving = false; this.play(m, _0xcff3ba(0x12d), .4); if (m.mesh) m.mesh.position.copy(this.W.to3D(m.x, m.y, 0)); continue; }

if (m.pending && t >= m.pending.at) { this.resolveAttack(m, m.pending.target); m.pending = null; }
if (!m.pending && (t >= (m.retargetAt || 0) || (m.target && !this.tAlive(m.target)))) {
const previous = m.target;
m.target = this.pickTarget(m);
m.retargetAt = t + .22;
if (previous !== m.target) m.approach = m.pass = m.terrainRoute = null;
}
const tg = m.target;
let goal = null, faceTo = null;
if (m.pending) {
faceTo = this.tpos(m.pending.target);
} else if (tg && this.tAlive(tg)) {
const tp = this.tpos(tg);
if (dist(m, tp) <= this.attackReach(m, tg)) {
m.approach = m.pass = m.terrainRoute = null;
m.blockedFor = 0;
faceTo = tp;
if (t - m.lastAtk >= 1 / m.as) {
m.lastAtk = t;
m.pending = { at: t + TYPES[m.type].windup / m.as, target: tg };
this.play(m, _0xcff3ba(0x113), Math.max(.6, m.as * (m.actions?.attack?.getClip().duration || 1)));
} else if (t - m.lastAtk > .9 / m.as) this.play(m, _0xcff3ba(0x12d));
} else goal = this.combatGoal(m, tg, bodies);
}
if (!goal && !faceTo) goal = this.marchGoal(m);
m.moving = false;
if (goal) {
const slow = Math.min(LeeSinRules.slowScale(m), AsheRules.slowScale(m), m.sorakaSlowUntil > t ? 1 - SorakaRules.Q.slow : 1);
const speed = ms * (m.type === _0xcff3ba(0x10a) && !m.target ? 1.2 : 1) * slow * dt;
faceTo = this.moveMinion(m, goal, speed, bodies, dt);
const body = ownBody.get(m);
if (body) { body.x = m.x; body.y = m.y; }
if (faceTo) this.play(m, _0xcff3ba(0x112), speed / dt / 325);
else if (!m.pending) this.play(m, _0xcff3ba(0x12d));
}
if (m.mesh) {
m.mesh.position.copy(this.W.to3D(m.x, m.y, 0));
if (faceTo) {
const yaw = Math.atan2(faceTo.x - m.x, -(faceTo.y - m.y));
let dyaw = yaw - m.mesh.rotation.y;
dyaw = Math.atan2(Math.sin(dyaw), Math.cos(dyaw));
m.mesh.rotation.y += dyaw * Math.min(1, dt * 12);
}
}
}

this.list = this.list.filter(m => {
if (!m.alive && m.dying <= 0) { this.release(m); return false; }
return true;
});
},
resolveAttack(m, tg) {
if (!this.validTarget(m, tg)) return;
const T = TYPES[m.type];
const tp = this.tpos(tg);
if (dist(m, tp) > this.attackReach(m, tg) + 24) return;
Sfx.play(_0xcff3ba(0x12e), m, m.team);
const apply = () => {
if (!this.tAlive(tg)) return;
if (tg === _0xcff3ba(0x114)) {
Game.hurt(m.ad * T.champMult, {
name: m.name + (m.team === _0xcff3ba(0xf9) ? _0xcff3ba(0x12f) : ''),
img: `assets/ui/minions/${m.team}_${m.type}_0.png`,
});
} else if (tg.isBot) {
this.W.dealDamage(m, tg, m.ad * T.champMult, _0xcff3ba(0x130));
} else if (tg.isMinion) {
const bonus = T.vsMinionPct ? tg.hp * T.vsMinionPct : 0;
this.hitMinion(tg, m.ad + bonus, m);
} else {
this.hitStructure(tg, this.structureStrike(m, tg), m);
}
};
if (T.proj) {
const color = m.type === _0xcff3ba(0x10c) ? (m.team === _0xcff3ba(0xf8) ? _0xcff3ba(0x131) : _0xcff3ba(0x132)) : (m.team === _0xcff3ba(0xf8) ? _0xcff3ba(0x133) : _0xcff3ba(0x134));
this.shoot({
team: m.team, kind: m.type,
from: { x: m.x, y: m.y, h: m.type === _0xcff3ba(0x10c) ? 120 : 95 }, target: tg, speed: T.proj.speed, size: T.proj.size,
arc: T.proj.arc, color, glow: true, minionAttack: tg.isMinion ? m.ad : null,
structureAttack: tg.kind ? this.structureStrike(m, tg) : null,
onHit: () => { apply(); if (m.type === _0xcff3ba(0x10c)) this.W.fx({ type: _0xcff3ba(0x135), x: tp.x, y: tp.y, r: 90, dur: .3, color }); }
});
} else {
apply();
if (m.type === _0xcff3ba(0x10a)) this.W.fx({ type: _0xcff3ba(0x135), x: tp.x, y: tp.y, r: 110, dur: .3, color: m.team === _0xcff3ba(0xf8) ? _0xcff3ba(0x136) : _0xcff3ba(0x137) });
}
},
turretDamageToMinion(turret, minion) {
const fraction = turret.isFountain ? 1 : TURRET_PCT[minion.type] || .1;
return minion.maxHp * fraction;
},
 
updateTurrets(dt, t) {
const st = Game.st;
for (const s of this.W.structures) {
if (!s.alive || s.kind !== _0xcff3ba(0xfb)) continue;
const range = s.isFountain ? MINION_CFG.fountainRange : MINION_CFG.turretRange;
const inRange = o => {
if (!o) return false;
const reachable = o === _0xcff3ba(0x114)
? this.playerTargetable() && s.team === _0xcff3ba(0xf9) && dist(s, st.pos) < range + 65
: o.alive && o.team !== s.team && dist(s, o) < range + o.r;
return reachable && (s.isFountain || this.canSee(o, s.team));
};
let tg = s.tgt;
const forced = s.forceUntil > t && inRange(tg) && (tg === _0xcff3ba(0x114) || tg.isBot);
if (forced) {   }
else if (tg?.isBot && inRange(tg)) {   }
else if (!inRange(tg)) {
const prev = tg;
tg = null;
let bd = 1e9;
for (const m of this.list) { if (inRange(m)) { const d = dist(s, m); if (d < bd) { bd = d; tg = m; } } }
if (!tg && window.Bots) for (const b of Bots.list) { if (inRange(b)) { const d = dist(s, b); if (d < bd) { bd = d; tg = b; } } }
if (!tg && inRange(_0xcff3ba(0x114))) tg = _0xcff3ba(0x114);
if (tg !== prev) s.heat = 0;
}
s.tgt = tg;
if (!tg) continue;
if (t - (s.atkT || 0) < 1 / (s.isFountain ? 2 : (s.as || .83))) continue;
s.atkT = t;
this.W.playStructureAttack(s);
if (this.W.engine.currentMapId === _0xcff3ba(0xfd) && !s.isFountain) {
this.W.gameSound(s.team === _0xcff3ba(0xf8) ? _0xcff3ba(0x138) : _0xcff3ba(0x139), s, s.team);
}
const color = s.team === _0xcff3ba(0xf8) ? _0xcff3ba(0x13a) : _0xcff3ba(0x13b);
const target = tg;
this.shoot({
team: s.team, kind: _0xcff3ba(0xfb),
from: this.W.structureShotOrigin(s), travelOrigin: s, target, speed: 1200, size: 22, color, glow: true, arc: 0,
onHit: () => {
if (!this.tAlive(target)) return;
if (target === _0xcff3ba(0x114) || target.isBot) {
const dmg = s.isFountain ? 1000 : (s.ad || 185) * (1 + Math.min(1.2, s.heat * .4));
s.heat++;
this.W.dealDamage(s, target === _0xcff3ba(0x114) ? this.W.playerUnit : target, dmg, s.isFountain ? _0xcff3ba(0x13c) : _0xcff3ba(0x130));
} else {
target.hp -= this.turretDamageToMinion(s, target);
if (target.hp <= 0) this.kill(target, s);
}
this.W.fx({ type: _0xcff3ba(0x135), x: this.tpos(target).x, y: this.tpos(target).y, r: 70, dur: .25, color });
}
});
}
},
updateProjectiles(dt) {
this.projectiles = this.projectiles.filter(p => {
let alive = true;
if (!this.tAlive(p.target)) alive = false;
else {
const tp = this.tpos(p.target);
const dx = tp.x - p.x, dy = tp.y - p.y, L = Math.hypot(dx, dy), step = p.speed * dt;
p.t += dt;
const hit = L <= step + 20;
const next = hit ? tp : { x: p.x + dx / L * step, y: p.y + dy / L * step };
if (p.kind !== _0xcff3ba(0xfb) && p.blockable !== false && this.W.blockWindProjectile(p.team, p, next, p.size || 12, dt)) alive = false;
else if (hit) { p.onHit(); alive = false; }
else {
p.x = next.x; p.y = next.y;
const k = Math.min(1, p.t / p.total);
p.h = p.h0 + (60 - p.h0) * k + (p.arc ? Math.sin(Math.PI * k) * p.arc : 0);
p.mesh.position.copy(this.W.to3D(p.x, p.y, p.h));
}
}
if (!alive) releaseMissile(p.mesh);
return alive;
});
},
 
placeBars() {
const s = Game.s;
for (const m of this.list) {
if (!m.bar) continue;
if (!m.alive || !this.W.visibleTo(m)) {
m.onScreen = false;
if (m._barVis !== false) { m._barVis = false; m.bar.style.display = _0xcff3ba(0x118); }
continue;
}
const p = this.W.toScreen(m, m.type === _0xcff3ba(0x10c) || m.type === _0xcff3ba(0x10a) ? 175 : 140);
const vis = p.visible && p.x > -60 && p.x < this.W.W + 60 && p.y > -30 && p.y < this.W.H + 30;
m.onScreen = vis;
if (m._barVis !== vis) { m._barVis = vis; m.bar.style.display = vis ? '' : _0xcff3ba(0x118); }
if (!vis) continue;
const ix = (p.x + 0.5) | 0, iy = (p.y + 0.5) | 0;
if (ix !== m._barX || iy !== m._barY) {
m._barX = ix; m._barY = iy;
m.bar.style.transform = `translate3d(${ix}px,${iy}px,0) translate(-50%,-100%)`;
}
const pct = ((m.hp / m.maxHp * 200 + 0.5) | 0) * 0.5;
if (pct !== m._barPct) { m._barPct = pct; m.barFill.style.width = pct + '%'; }

if (m.team === _0xcff3ba(0xf9) && s) {
const aa = s.ad * 100 / (100 + Math.max(0, m.armor));
const lh = m.hp <= aa;
if (m._barLh !== lh) { m._barLh = lh; m.bar.classList.toggle(_0xcff3ba(0x13d), lh); }
}
}
},
 
enemyTargets() { return this.list.filter(m => m.alive && m.team === _0xcff3ba(0xf9)); },
};
window.Lane = Lane;
window.MINION_CFG = MINION_CFG;
