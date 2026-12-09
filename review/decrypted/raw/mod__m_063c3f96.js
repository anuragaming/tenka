import { HideOnBush } from '@m/eb4b3599';
import { takeMissile, releaseMissile, faceMissile } from '@m/4bd10b4a';
import { GROUND_Y } from '@m/dc2ba8c7';
import { SorakaFx } from '@m/a4879e61';
import { LeblancFx } from '@m/30b92218';
import { LeeSinFx } from '@m/58393c75';
import { ZedFx } from '@m/ae165e8b';
import { AsheFx } from '@m/4008b21b';
import { MasterYiFx } from '@m/ab14e6a6';
import { YoneFx, loadYoneTextures } from '@m/6fcedf27';
const _0x2388fb=["YH9NRA==","ZnRFRw==","cm9GRUpYSQ==","YX9TR0Na","cnRXQUM=","cHtSXAJQWCEvMDgDDA==","UHLAk6YWUDEqcjujxgBVuBJMIXkkBc6UWnlW8LU/XmvTPpDLrjZ+xZCnGSgor+/rAEoaEBamSQX6zM6Q1NYkd076iQlUZZQkeHt3SAk=","R2hARkgWX6Xw2XkOpM4MXOjiUizxwY3XeHHppKWxi4vTmeCzonc9TOiSVydnLbTnxAtRGxdnNjO70sFzBdCi7PuyIkuW1onlsbFwAEvPj50qaiUqPggKVL8TaCsUvsZvCtSm6L++tCdBnNli5rS2cgoE","YXtPQw==","dndOXEo=","YX9CSUNa","WHLinEFRHTAjs+LjRwwcnTk1/7jpRxY1m7a7v7m5xa2hu0wm","Z2hIRkRTSQ==","ISoUGg==","YG5OWA==","em5ERQ==","ZnRFTUlfUyEv","UHLnmE4WSSyq6dpAA63MEuSq5er+yMqU2SNyW/eyJlaQ2m/Lr28z","dXNTTQJVXColPTc=","dnRVTV0bXiUlPDYO","cHZORkobUCs9Nw==","fnVXTQ==","14pARkgWX6Xw2XkjpMwYXM9rKy/xwYM=","X39DRE5YXg==","X39Ee0ZY","SX9F","WPuakQ9Y+cclNXmk9g8bG6PicCMMz43X06sKeqLw","Z3tTT0pC","QG9MRUBYWDYYPDYXBQ8ZEA==","MH4VThtQWw==","Z2hUTQ==","YHROX01XUSgDOy0=","fntEW1tEUg==","cHtPRkBYECInOz4IEw==","UmlJTQ==","XntSXEpEZC0=","SnVPTQ==","cHVMSk5CEDAuKi0=","YG5AXFpF","YG5URg==","dX9AWg==","YXVOXA==","YHNNTUFVWA==","R09zZg==","fn9SQA==","dXNPSUMbTjAqJjw=","YHRAWFxeUjA=","MHxHTg==","cmlJTQ==","cmlJTQJEECInOz4IEw==","YX9NQU5UUSE=","YG5AXEo=","QHVTSURX","YW9P","YW9PGQ==","QW9PGQ==","en5NTQ==","en5NTR4=","Wn5NTR4=","ZCg=","Z29TWkpC","f39XTUM=","cm5VSUxd","YGpTQVtT","fntTQw==","Z2NRTQ==","ayg=","aig=","d29T","f39P","cnRG","cHVNR10=","cm9GRUpYSQ8uKw==","Z3NEWg==","Y3JAW0o=","Z39ARQ==","YG9DQkpVSRAuMzQ=","dnxHTUxCdCA=","eHNPTA==","cGhIXEZVXCg=","cHJARV9fUioDOy0=","cHVURls=","Z3VVSUM=","fG1PTV0=","dXVNREBB","e39IT0dC","aX9F","fntSXEpERC0=","anVPTQ==","cnRGREo=","YXtFQVpF","d3NSXE5YXiE=","d29TSVtfUio=","dndRR1hTTyEv","ZXtTQU5YSQ==","Zyo=","cm9GRUpYSWkoMzcDAgI=","dWI=","YHVTSURX","f39DRE5YXg==","f39EW0ZY","YU5TSVlTUQ==","fGhFTV0=","cHJAR1w=","SntSXUA=","QGpEREMF","QGpEREMHYgAqITE=","fW9MSkpE","YG5TQUFR","Y3ZAUUpE","dXZOX0pE","Y2hETkpEWCooNyo=","cXVOREpXUw==","YX9XQVlT","cW9Y"];(function(a,n){while(n--)a.push(a.shift());})(_0x2388fb,0x66);const _0x2d057d=(function(){const c={},td=new TextDecoder();return function(k){k-=0x17a;if(c[k]!==undefined)return c[k];const b=atob(_0x2388fb[k]),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i)^((0x13+(i*7))&255);return(c[k]=td.decode(u));};})();
const opposite = team => team === _0x2d057d(0x17a) ? _0x2d057d(0x17b) : _0x2d057d(0x17a);
const short = n => Math.round(n * 10) / 10;
const short2 = n => Number.isFinite(n) ? Math.round(n * 100) / 100 : n;
const short3 = n => Number.isFinite(n) ? Math.round(n * 1000) / 1000 : n;
const TAU = Math.PI * 2;
const lerpAngle = (a, b, t) => {
const d = ((b - a + Math.PI) % TAU + TAU) % TAU - Math.PI;
return a + d * t;
};
const isLoopPose = p => !p || /^(idle|run|walk|sheath_run|spiritRun)/i.test(p) || /_loop$/i.test(p);
const isYasuoDashPose = (kit, pose) => kit?.id === _0x2d057d(0x17c) && (pose === _0x2d057d(0x17d) || pose === _0x2d057d(0x17e));
const SKILLS = ['Q', 'W', 'E', 'R'];
const targetStats = ({ ad, ap, as, haste, crit, ms, armor, mr }) => ({
ad: short(ad), ap: short(ap), as: short2(as), haste: short(haste), crit: short(crit), ms: short(ms), armor: short(armor), mr: short(mr)
});
const compactStats = s => {
const out = {};
for (const [k, v] of Object.entries(s)) out[k] = typeof v === _0x2d057d(0x17f) ? short2(v) : v;
return out;
};
export class OnlineMatch {
constructor(world) {
this.W = world;
this.units = new Map(Bots.list.map(b => [b.onlineId || b.id, b]));
this.minions = new Map();
this.shots = new Map();
this.shotIds = new WeakMap();
this.nextShot = 0;
this.effectIds = new WeakMap();
this.effects = new Map();
this.sorakaFx = new SorakaFx(world);
this.leblancFx = new LeblancFx(world);
this.leeSinFx = new LeeSinFx(world);
this.zedFx = new ZedFx(world);
this.asheFx = new AsheFx(world);
this.masterYiFx = new MasterYiFx(world);
this.flights = new Map();
this.nextEffect = 0;
this.anvilModels = new Map();
this.wardModels = new Map();
this.structures = new Map(world.structures.map(s => [s.id, s]));
this.nextState = 0;
this.sequence = 0;
this.peerCache = new Map();

this.buffer = [];
this.renderTime = 0;
this.clockOffset = null;
this.snapInterval = 0.0333;
this.jitter = 0.008;
this.lastRecvAt = 0;
this.pred = null;
this.diag = { count: 0, rate: 0, maxGapMs: 0, winStart: 0, winCount: 0, winMaxGap: 0, interpMs: 0, jitterMs: 0, buf: 0, sentRate: 0, sentWinStart: 0, sentWinCount: 0 };
this._prevPairSeq = -1;
this._prevPlayers = new Map();
this._prevMinions = new Map();
this._prevShots = new Map();
this._prevFx = new Map();
this._visibleMap = new Map();
this._keptSet = new Set();
if (Online.guest) for (const b of this.units.values()) b.networkHidden = true;
if (Online.guest && Online.team === _0x2d057d(0x17b)) {
for (const s of world.structures) {
s.team = opposite(s.team);
if (s.bar) {
s.bar.classList.toggle(_0x2d057d(0x17a), s.team === _0x2d057d(0x17a));
s.bar.classList.toggle(_0x2d057d(0x17b), s.team === _0x2d057d(0x17b));
}
}
for (const gate of world.bilgewater.entries) gate.team = opposite(gate.team);
for (const gate of world.frostgates.entries) gate.team = opposite(gate.team);
FOUNTAIN = { ...Bots.fountain.chaos };
}
}
target(id) {
if (typeof id !== _0x2d057d(0x180)) return null;
return id === _0x2d057d(0x181) ? this.W.playerUnit : id === _0x2d057d(0x182) ? this.W.bilgewater.flower :
this.units.get(id) || this.structures.get(id) || Lane.list.find(m => m.id === id);
}
command(id, msg) {
const b = this.units.get(id), now = Game.time;
if (!b || b.onlineGone || Game.result) return;
const peer = Online.peers.get(id), at = performance.now();
if (!peer) return;
if (at - (peer.inputWindow ?? -Infinity) >= 1000) { peer.inputWindow = at; peer.inputs = 0; }
if (++peer.inputs > 40) return;
if (msg.key === _0x2d057d(0x183)) {
if (typeof msg.autoAttack === _0x2d057d(0x184)) b.onlineAutoAttack = msg.autoAttack;
return;
}
if (msg.key === _0x2d057d(0x185)) { Mayhem.arcadeRevive(b, () => Bots.respawn(b)); return; }
if ([_0x2d057d(0x186), _0x2d057d(0x187), _0x2d057d(0x188), _0x2d057d(0x189), _0x2d057d(0x18a), _0x2d057d(0x18b)].includes(msg.key)) {
if (!Mode.canShop(b)) {
if ([_0x2d057d(0x186), _0x2d057d(0x187), _0x2d057d(0x188)].includes(msg.key)) Online.send(id, { type: _0x2d057d(0x18c), text: _0x2d057d(0x18d) });
return;
}
if (msg.key === _0x2d057d(0x189) || msg.key === _0x2d057d(0x18a)) { this.chooseAugment(b, msg); return; }
if (msg.key === _0x2d057d(0x18b)) {
const offer = this.anvilOffer(b);
const choice = offer?.version === msg.version && Number.isInteger(msg.index) && offer.cards[msg.index];
if (!choice) return;
Anvils.apply(b, choice[1], choice[2]); b.anvils.shift(); b.onlineAnvil = null; b.recalc();
if (b.dead) b.hp = 0;
return;
}
b.onlinePurchases ||= [];
if (msg.key === _0x2d057d(0x188)) {
const previous = b.onlinePurchases.pop();
if (previous) { b.gold += previous.delta; b.items = previous.items; b.stacks = previous.stacks; b.recalc(); if (b.dead) b.hp = 0; }
return;
}
if (typeof msg.item !== _0x2d057d(0x180) || !/^\d{1,7}$/.test(msg.item)) return;
if (msg.key === _0x2d057d(0x187)) {
const slot = msg.slot, item = Data.items[msg.item];
if (!Number.isInteger(slot) || b.items[slot] !== msg.item || !item?.canSell) return;
const gain = item.gold.sell ?? Math.round(item.gold.total * .7);
b.onlinePurchases.push({ ...Shop.snapshot(b), delta: -gain });
if (--b.stacks[slot] <= 0) { b.items[slot] = null; b.stacks[slot] = 0; }
b.gold += gain; b.recalc(); if (b.dead) b.hp = 0;
return;
}
if (!Data.items[msg.item] || !Shop.valid?.(Data.items[msg.item], b.champ?.id)) {
Online.send(id, { type: _0x2d057d(0x18c), text: _0x2d057d(0x18e) });
return;
}
const quote = Shop.quote(msg.item, b, true, Boolean(b.anvils.length));
const previous = Shop.snapshot(b);
if (quote.reason) {
const plan = quote.reason === APP.T.not_enough && !Anvils.isShopItem(msg.item) && Shop.componentPlan(msg.item, b, true);
if (!plan?.purchased.length) { Online.send(id, { type: _0x2d057d(0x18c), text: quote.reason }); return; }
Object.assign(b, plan.draft);
} else if (Anvils.isShopItem(msg.item)) {
b.gold -= quote.cost; b.anvils.push(Anvils.rollTier()); b.onlinePurchases = [];
return;
} else Shop.applyPurchase(b, msg.item, quote);
b.onlinePurchases.push({ ...previous, delta: previous.gold - b.gold });
b.recalc(); if (b.dead) b.hp = 0;
return;
}
if (msg.key === _0x2d057d(0x18f)) {
const key = msg.skill, rank = b.ranks[key];
const idx = SKILLS.indexOf(key);
const maxRank = idx >= 0 ? (b.champ?.spells?.[idx]?.maxrank || (key === 'R' ? 3 : 5)) : 0;
const limit = Math.min(maxRank, key === 'R' ? [6, 11, 16].filter(level => b.level >= level).length : Math.ceil(b.level / 2));
if (idx >= 0 && b.points > 0 && rank < limit) {
b.points--; b.ranks[key]++;
}
return;
}
if (!b.alive || !b.kit) return;
if (msg.key === _0x2d057d(0x190)) {
if (Number.isInteger(msg.index) && msg.index >= 1 && msg.index <= 5 && !b.onlineAim && !(b.airUntil > now)) {
b.kit.emote?.(msg.index);
}
return;
}
if (msg.key === _0x2d057d(0x191)) {
const gate = Mayhem.cannonUpgrade(b)?.recall && this.W.bilgewater.botCannon(b);
if (gate && !b.kit.locked() && !(b.airUntil > now)) {
b.kit.cancelBasicAttack();
b.pos = Nav.fix({ x: gate.x, y: gate.y }, 52);
b.target = b.dest = b.onlineGate = null;
b.onlineAim = { gate, until: now + 10 };
} else Online.send(id, { type: _0x2d057d(0x18c), text: _0x2d057d(0x192) });
return;
}
if (msg.key === _0x2d057d(0x193)) {
if (b.trinket === _0x2d057d(0x194) && this.W.feedPoro(b.pos)) b.trinket = null;
return;
}
if (msg.key === _0x2d057d(0x195)) {
b.target = b.dest = b.onlineGate = b.onlineAim = null;
b.attackMove = false; b.attackStopped = true;
b.kit.cancelBasicAttack(); return;
}
const isSkill = SKILLS.includes(msg.key);
let aim;
if (isSkill) {
aim = {
x: Number.isFinite(msg.x) ? clamp(msg.x, 0, MAP_SIZE) : b.pos.x,
y: Number.isFinite(msg.y) ? clamp(msg.y, 0, MAP_SIZE) : b.pos.y,
};
} else {
if (!Number.isFinite(msg.x) || !Number.isFinite(msg.y) || msg.x < 0 || msg.y < 0 || msg.x > MAP_SIZE || msg.y > MAP_SIZE) return;
aim = { x: msg.x, y: msg.y };
}
if (msg.key === _0x2d057d(0x196)) {
if (!Number.isInteger(msg.slot) || msg.slot < 0 || msg.slot >= 6 || b.onlineAim || !b.items[msg.slot]) return;
if (Inventory.useFor(b, msg.slot, aim)) b.onlinePurchases = [];
else {
const left = typeof ItemEffects !== _0x2d057d(0x197) ? ItemEffects.slotCooldown(b, msg.slot)?.left : 0;
Online.send(id, { type: _0x2d057d(0x18c), text: left > 0 ? `Trang bị đang hồi (${Math.ceil(left)} giây).` : _0x2d057d(0x198) });
}
return;
}
if (b.onlineAim) {
if (msg.key === _0x2d057d(0x199) && b.onlineAim.until > now && this.W.bilgewater.fireBot(b, b.onlineAim.gate, aim)) b.onlineAim = null;
return;
}
if (msg.key === _0x2d057d(0x19a)) {
const gate = this.W.bilgewater.botCannon(b);
if (gate && dist(gate, aim) < 100) {
b.onlineGate = gate; b.target = null; b.attackMove = false;
b.dest = Nav.fix({ x: gate.x, y: gate.y }, 52);
}
} else if (msg.key === _0x2d057d(0x19b)) {
const unit = this.target(msg.target);
const valid = unit?.alive && unit.team !== b.team && this.W.visibleTo(unit, b.team);
b.kit?.controlClone?.(aim, valid ? unit : null);
} else if (msg.key === _0x2d057d(0x19c)) {
b.onlineGate = null;
const unit = this.target(msg.target);
const valid = unit?.alive && unit.team !== b.team && this.W.visibleTo(unit, b.team) &&
(!unit.kind || Lane.targetable(unit));
b.kit.cancelBasicAttack(valid ? unit : null);
b.target = valid ? unit : null;
b.dest = valid ? null : Nav.fix(aim, 52);
b.attackMove = !valid && msg.attackMove === true;
b.attackStopped = false;
} else if (isSkill) {
if (b.silencedUntil > now) { Online.send(id, { type: _0x2d057d(0x18c), text: _0x2d057d(0x19d) }); return; }
const lbRecast = b.kit.id === _0x2d057d(0x19e) && (LeblancRules.recast(b, msg.key) || Boolean(b.kit.pads?.[msg.key]));
const leeRecast = b.kit.id === _0x2d057d(0x19f) && LeeSinRules.recast(b, msg.key);
const zedRecast = b.kit.id === _0x2d057d(0x1a0) && ZedRules.recast(b, msg.key);
if (b.kit.a.cdLeft(msg.key) > 0 && !lbRecast && !leeRecast && !zedRecast && !(msg.key === 'Q' && b.kit.dash?.canRefundQ)) {
Online.send(id, { type: _0x2d057d(0x18c), text: _0x2d057d(0x1a1) });
return;
}
b.aimPt = aim;
if (msg.key === 'E' && b.kit.id === _0x2d057d(0x17c) && Object.hasOwn(msg, _0x2d057d(0x1a2))) {
b.kit.cast('E', aim, this.target(msg.target) || null);
} else b.kit.cast(msg.key);
} else if (msg.key === 'D') {
if (Mayhem.castAugmentSpell(b, 0, aim, this.W)) return;
if (b.kit.a.cdLeft('D') <= 0 && !Mayhem.isHardCC(b)) {
const length = dist(b, aim) || 1, range = Math.min(length, 400);
const point = Nav.fix({ x: b.x + (aim.x - b.x) * range / length, y: b.y + (aim.y - b.y) * range / length }, 52);
HideOnBush.flash(Bots, b, point);
}
} else if (msg.key === 'F') {
if (Mayhem.castAugmentSpell(b, 1, aim, this.W)) return;
if (Mayhem.isHardCC(b)) return;
if (b.snowMark?.until > now && b.snowMark.unit.alive && this.W.visibleTo(b.snowMark.unit, b.team)) {
const unit = b.snowMark.unit, point = Nav.fix({ x: unit.x, y: unit.y }, 52);
b.snowMark = null;
b.snowDash = { from: { ...b.pos }, point, target: unit, start: now, duration: Math.max(.15, dist(b, point) / 2500) };
} else if (b.kit.a.cdLeft('F') <= 0) {
const length = dist(b, aim) || 1;
const base = Data.summonerByKey(b.sums[1])?.cooldown?.[0] || 80;
b.kit.a.startCd('F', base);
this.W.gameSound(_0x2d057d(0x1a3), b.pos, b.team);
this.W.spawnProjectile({ team: b.team, x: b.x, y: b.y, vx: (aim.x - b.x) / length, vy: (aim.y - b.y) / length,
speed: 1600, range: 1600, size: 25, color: _0x2d057d(0x1a4), onHit: unit => {
this.W.dealDamage(b, unit, 15 + b.level * 3, _0x2d057d(0x1a5));
this.W.gameSound(_0x2d057d(0x1a6), unit, b.team);
b.snowMark = { unit, until: Game.time + 3 };
} });
}
}
}
offers(b) {
if (!b.pendingAugments) return [];
if (b.onlineOffers) return b.onlineOffers;
const pool = Augments.available(b);
const tier = Augments.availableTier(pool, Augments.pickTier(b.augments.length));
b.onlineDraftSeen = new Set();
const count = Mayhem.headliner === _0x2d057d(0x1a7) ? 4 : 3;
return b.onlineOffers = shuffle(pool.filter(a => a.tier === tier)).slice(0, count).map(a => {
b.onlineDraftSeen.add(a.id);
return { id: a.id, rerolled: false };
});
}
anvilOffer(b) {
const tier = b.anvils[0];
if (!tier) return null;
if (!b.onlineAnvil) {
b.anvilVersion = (b.anvilVersion || 0) + 1;
b.onlineAnvil = { version: b.anvilVersion, tier, cards: shuffle(Anvils.STATS[tier]).slice(0, 3) };
}
return b.onlineAnvil;
}
chooseAugment(b, msg) {
if (!b.pendingAugments) return;
const offers = this.offers(b), index = offers.findIndex(o => o.id === msg.choice);
if (index < 0) return;
const selected = Data.augments.find(a => a.id === offers[index].id);
if (!selected) return;
if (msg.key === _0x2d057d(0x18a)) {
if (offers[index].rerolled) return;
const pool = Augments.available(b).filter(a => a.tier === selected.tier && !b.onlineDraftSeen.has(a.id));
const choice = pick(pool);
if (choice) { offers[index] = { id: choice.id, rerolled: true }; b.onlineDraftSeen.add(choice.id); }
} else if (Mayhem.activate(b, Augments.make(selected), { slot: (msg.slot === 0 || msg.slot === 1) ? msg.slot : null })) {
b.pendingAugments--; b.onlineOffers = null; b.recalc(); if (b.dead) b.hp = 0;
}
}
disconnect(id) {
const b = this.units.get(id);
if (b) { b.onlineGone = true; b.dead = true; b.target = b.dest = null; b.respawnAt = Infinity; }
}
holdGuest(id) {
const b = this.units.get(id);
if (!b) return;
b.dest = b.target = b.onlineAim = b.onlineGate = null;
b.attackMove = false;
b.attackStopped = true;
}
playerView(unit, st, s, kit, publicId, withMetrics = false, full = true, isSelf = false, viewerTeam = unit.team) {
const flight = st.cannonFlight || (st.frostgate?.flight?.phase === _0x2d057d(0x1a8) ? st.frostgate.flight : null);
const cannon = flight?.gate || flight?.from;
const air = short2(Math.max(0, (unit.airUntil || 0) - Game.time));
const mapShield = this.W.bilgewater.mapShield(st);
const out = {
id: publicId,
x: short(unit.x),
y: short(unit.y),
facing: short2(st.facing || 0),
hp: short(st.hp),
maxHp: short(s.hp),
level: st.level,
mp: short(st.mp),
mpMax: s.mp,
shield: short(Game.shieldTotal(st)),
pose: kit?.curName,
walking: kit?.moving ? 1 : 0,
model: kit ? [short(kit.group.position.x), short(kit.group.position.y), short(kit.group.position.z), short2(kit.group.rotation.y)] : null,
};
if (air > 0) out.air = air;
if (st.dead) { out.dead = 1; out.respawnAt = short(st.respawnAt); }
if (flight) out.flying = 1;
if (cannon) out.launch = [short2(flight.start), short2(flight.duration), short(cannon.x), short(cannon.y), short(flight.to.x), short(flight.to.y)];
if (kit?.cur) {
out.poseTime = short2(kit.cur.time);
if (kit.cur.timeScale !== 1) out.poseSpeed = short2(kit.cur.timeScale);
if (kit.cur.clampWhenFinished) out.poseOnce = 1;
}
if (kit?.qStacks) out.q = kit.qStacks;
if (isSelf && kit?.id === _0x2d057d(0x17c) && kit.eMarks.size) {
out.yasuoEMarks = [...kit.eMarks].filter(([target, mark]) =>
mark.until > Game.time && target.alive && this.W.visibleTo(target, viewerTeam)
).map(([target, mark]) => [target.onlineId || target.id, short2(mark.until)]);
}
if (st.sorakaRenewal?.until > Game.time) out.renewal = [short2(st.sorakaRenewal.until), st.sorakaRenewal.haste];
if (st.champ?.id === _0x2d057d(0x19e)) {
out.lb = [st.lbLastSpell || '', short2(st.lbWPadUntil || 0), short2(st.lbRWPadUntil || 0), short2(st.lbPassiveCdUntil || 0), short2(st.lbCloneUntil || 0)];
if (kit?.pads) {
const pads = ['W', 'R'].filter(slot => {
const pad = kit.pads[slot];
return pad && pad.until > Game.time && (isSelf || this.W.visibleTo(pad.pos, viewerTeam));
}).map(slot => {
const pad = kit.pads[slot];
return [slot, short(pad.pos.x), short(pad.pos.y), short2(pad.facing)];
});
if (pads.length) out.lbPads = pads;
}
}
if (st.champ?.id === _0x2d057d(0x19f)) out.lee = [st.leeFlurry || 0, short2(st.leeFlurryUntil || 0), st.leeOmni || 0,
short2(st.leeOmniUntil || 0), ...['Q', 'W', 'E'].map(k => short2(st.leeRecasts?.[k] || 0))];
if (st.champ?.id === _0x2d057d(0x1a9)) {
out.ashe = [st.asheFocus || 0, short2(st.asheFocusDecay || 0), short2(st.asheFocusUntil || 0)];
if (isSelf) out.ashe.push(st.asheCharges ?? AsheRules.E.charges, short2(st.asheRechargeQueue?.[0] || 0),
short2(st.asheRechargeDuration || 0), Number(Boolean(st.asheFocusDecaying)), Number(Boolean(st.asheHawkInFlight)));
}
if (st.champ?.id === _0x2d057d(0x1aa)) out.yi = [st.yiStacks || 0, short2(st.yiEUntil || 0),
short2(st.yiRUntil || 0), short2(st.yiAlphaUntil || 0), short2(st.yiMeditateUntil || 0),
short2(st.yiStackUntil || 0), short2(st.yiMeditateStart || 0)];
if (st.champ?.id === _0x2d057d(0x1ab)) {
const anchor = st.yoneAnchor;
const showAnchor = anchor && (isSelf || this.W.visibleTo({ ...anchor, team: unit.team }, viewerTeam));
out.yone = [st.yoneQStacks || 0, short2(st.yoneQUntil || 0), short2(st.yoneEUntil || 0),
showAnchor ? short(anchor.x) : null, showAnchor ? short(anchor.y) : null,
showAnchor ? short2(anchor.angle) : null, short2(st.yoneShieldUntil || 0)];
}
if (kit?.id === _0x2d057d(0x1a0)) {
out.shadows = Object.entries(kit.shadows).filter(([, shadow]) => shadow.ready &&
(isSelf || this.W.visibleTo(shadow.pos, viewerTeam)))
.map(([key, shadow]) => [key, short(shadow.pos.x), short(shadow.pos.y), short2(shadow.facing), kit.ghosts[key].name]);
if (isSelf) out.zedSwap = st.zedSwap;
if (kit.jump && Game.time >= kit.jump.hideAt) out.zedJump = 1;
}
if (mapShield > 0) out.mapShield = mapShield;
if ((st.stealthUntil || 0) > Game.time) out.stealth = 1;
if ((st.stasisUntil || 0) > Game.time) out.stasis = 1;
if ((st.frostTombUntil || 0) > Game.time) out.iced = 1;
const status = this.statusRow(unit);
if (status) out.sfx = status;
if (full || isSelf) {
out.kills = st.kills;
out.deaths = st.deaths;
out.assists = st.assists;
out.cs = st.cs;
out.champDamage = Math.round(st.champDamage || 0);
out.totalGold = Math.round(st.totalGold || 0);
}
if (full) {
out.items = st.items;
out.trinket = st.trinket;
out.sums = st.sums || st.summoners;
if (!isSelf) out.stats = targetStats(s);
out.augs = st.augments.map(a => a.id);
out.augSpells = st.augmentSpells ? [st.augmentSpells[0]?.cardId || 0, st.augmentSpells[1]?.cardId || 0] : null;
}
const visuals = Mayhem.visualState(st);
if (visuals) out.augVisuals = visuals;
if (withMetrics) {
const metrics = Mayhem.exportMetrics(st);
if (metrics) out.augMetrics = metrics;
}
return out;
}
 
statusRow(unit) {
if (typeof StatusFx === _0x2d057d(0x197)) return null;
let list;
try { list = StatusFx.collect(unit); } catch { return null; }
if (!list?.length) return null;
return list.slice(0, 6).map(c => [c.id, c.label, c.cat, c.until ? short2(Math.max(0, c.until - Game.time)) : -1]);
}
 
itemRow(b) {
if (typeof ItemEffects === _0x2d057d(0x197)) return null;
let any = false;
const rows = (b.items || []).slice(0, 6).map((id, slot) => {
if (!id) return null;
const cd = ItemEffects.slotCooldown(b, slot);
const armed = ItemEffects.slotArmed(b, slot);
const badge = ItemEffects.slotBadge(b, slot);
if (!cd && !armed && (badge === null || badge === '')) return null;
any = true;
return [cd ? short2(cd.left) : 0, cd ? short2(cd.total) : 0, armed ? 1 : 0, badge === null ? '' : String(badge).slice(0, 6)];
});
return any ? rows : null;
}
 
floatText(p, text) {
if (typeof text !== _0x2d057d(0x180) || !text || !p || !Number.isFinite(p.x) || !Number.isFinite(p.y)) return;
for (const member of Online.members) {
if (member.id === Online.id || !this.units.get(member.id) || !this.W.visibleTo(p, member.team)) continue;
Online.send(member.id, { type: _0x2d057d(0x1ac), x: short(p.x), y: short(p.y), damage: text.slice(0, 32), kind: _0x2d057d(0x1ad) });
}
}
 
applyStatus(st, unit, row, isSelf) {
unit.airUntil = row.air > 0 ? Game.time + row.air : 0;
const list = Array.isArray(row.sfx) ? row.sfx.map(([id, label, cat, left]) =>
({ id, label, cat, until: left >= 0 ? Game.time + left : null })) : [];
st.remoteStatus = list;
if (!isSelf) return;
const until = id => list.find(c => c.id === id)?.until || 0;
st.stunUntil = until(_0x2d057d(0x1ae));
st.fearUntil = until(_0x2d057d(0x1af));
st.rootUntil = until(_0x2d057d(0x1b0));
st.silencedUntil = until(_0x2d057d(0x1b1));
}
publish(final = false) {
Online.updatePing();
if (!final && Game.time < this.nextState) return;
let slowRelay = false;
let renderRelay = false;
for (const peer of Online.peers.values()) {
if (peer.httpRelay || peer.via === _0x2d057d(0x1b2)) { slowRelay = true; break; }
if (peer.relay) renderRelay = true;
}

this.nextState = Game.time + (slowRelay ? .05 : renderRelay ? .04 : .0333);
const nowPerf = performance.now();
if (!this.diag.sentWinStart) this.diag.sentWinStart = nowPerf;
this.diag.sentWinCount++;
if (nowPerf - this.diag.sentWinStart >= 1000) {
this.diag.sentRate = Math.round(this.diag.sentWinCount * 1000 / (nowPerf - this.diag.sentWinStart));
this.diag.sentWinCount = 0;
this.diag.sentWinStart = nowPerf;
}
const seq = ++this.sequence;
const effects = (Online.isDedicatedServer ? Bots.list.map(b => b.kit) : [this.W.kit, ...Bots.list.map(b => b.kit)])
.flatMap(kit => kit?.fx.list || [])
.filter(e => !e.dead && e.kind && e.m.material.opacity > .002 && (e.kind !== _0x2d057d(0x1b3) || e.o.mesh));
const allChamps = Online.isDedicatedServer
? Bots.list.map(b => [b.onlineId || b.id, b])
: [[_0x2d057d(0x181), Game.st], ...Bots.list.map(b => [b.onlineId || b.id, b])];
const scoreData = allChamps.map(([id, u]) => [
id,
u.kills,
u.deaths,
u.assists,
u.cs,
u.level,
Math.round(u.totalGold || 0),
Math.round(u.champDamage || 0),
(u.items || []).filter(Boolean),
u.trinket || null,
u.sums || u.summoners || [],
u.dead ? 1 : 0,
u.dead ? short(u.respawnAt || 0) : 0,
(u.augments || []).map(a => a.id),
u.augmentSpells ? [u.augmentSpells[0]?.cardId || 0, u.augmentSpells[1]?.cardId || 0] : null
]);

const scoreFastKey = allChamps.map(([id, u]) =>
`${id}:${u.kills}/${u.deaths}/${u.assists}/${u.cs}/${u.level}/${u.dead ? 1 : 0}/${(u.items || []).join('.')}/${u.trinket || ''}/${(u.augments || []).length}`
).join('|');
const scoreMetrics = (final || seq % 12 === 1) ? Object.fromEntries(
allChamps
.map(([id, u]) => [id, Mayhem.exportMetrics(u)])
.filter(([, m]) => Boolean(m))
) : null;
const porosData = (final || seq % 3 === 1)
? this.W.engine.poroAgents.map(({ mesh }) => [short(mesh.position.x), short(mesh.position.z), short2(mesh.rotation.y), short2(mesh.scale.x)])
: null;
const structuresData = this.W.structures.map(s => [
s.id, short(s.hp), s.alive ? 1 : 0, s.plates, short2(s.atkT),
short((Array.isArray(s.bulwark) ? s.bulwark : []).reduce((sum, b) => sum + (b.end > Game.time ? b.resists : 0), 0)),
short2(s.respawnAt),
]);
const structKey = JSON.stringify(structuresData);
const relicsData = RELICS.map(r => short(r.readyAt));
const relicsKey = relicsData.join(',');
const realmsData = Mayhem.exportRealms();
const frame = {
type: final ? _0x2d057d(0x1b4) : _0x2d057d(0x1b5),
seq,
time: short3(Game.time),
flower: this.W.bilgewater.flower && [short(this.W.bilgewater.flower.hp),
Boolean(this.W.bilgewater.flower.alive), short(this.W.bilgewater.flower.readyAt), short(this.W.bilgewater.flower.idleAt)],
towers: [Score.obj.b.tower, Score.obj.r.tower],
headliner: Mayhem.headliner,
};
if (realmsData && realmsData.length) frame.realms = realmsData;
for (const p of Online.members) {
if (p.id === Online.id) continue;
const b = this.units.get(p.id);
if (!b || b.onlineGone) continue;
const peer = Online.peers.get(p.id);
const reliableOrder = Boolean(peer?.relay || peer?.httpRelay);
const repeatCount = reliableOrder ? 1 : 2;
let cache = this.peerCache.get(p.id);
if (!cache) { cache = { minionIds: new Set() }; this.peerCache.set(p.id, cache); }
const keyframe = final || !peer?.firstStateSent || seq % 15 === 1;
const fullMinionRefresh = final || !peer?.firstStateSent || seq % 30 === 1;
if (fullMinionRefresh) cache.minionIds.clear();
const gate = b.onlineGate;
if (gate && b.alive && dist(b, gate) <= 480 && !b.kit.locked() && this.W.bilgewater.canUseCannon(b, gate)) {
b.onlineAim = { gate, until: Game.time + 10 };
b.onlineGate = b.dest = null;
}
if (b.onlineAim && (!b.alive || b.onlineAim.until <= Game.time || b.airUntil > Game.time)) b.onlineAim = null;
const meView = this.playerView(b, b, b.s, b.kit, b.onlineId, keyframe, keyframe, true);
const players = [];
if (!Online.isDedicatedServer && this.W.visibleTo(this.W.playerUnit, p.team)) {
players.push(this.playerView(this.W.playerUnit, Game.st, Game.s, this.W.kit, _0x2d057d(0x181), keyframe, keyframe, false, p.team));
}
for (const unit of Bots.list) if (unit !== b && !unit.onlineGone && this.W.visibleTo(unit, p.team)) {
players.push(this.playerView(unit, unit, unit.s, unit.kit, unit.onlineId || unit.id, keyframe, keyframe, false, p.team));
}
const seenMinions = new Set();
const minions = [];
for (const m of Lane.list) {
if (!this.W.visibleTo(m, p.team)) continue;
seenMinions.add(m.id);
if (!cache.minionIds.has(m.id)) {
cache.minionIds.add(m.id);
minions.push([m.id, m.team, m.type, short(m.x), short(m.y),
short(m.hp), m.maxHp, m.armor, m.r, m.alive ? 1 : 0, m.activeClip, short2(m.mesh?.rotation.y ?? 0), short2(m.lastAtk || 0),
m.mesh ? short(m.mesh.position.y) : null, short(m.ad), m.mr, short2(m.as), m.lvl, m.gold, m.ms]);
} else {

minions.push([m.id, short(m.x), short(m.y), short(m.hp), m.alive ? 1 : 0, m.activeClip,
short2(m.mesh?.rotation.y ?? 0), short2(m.lastAtk || 0), m.mesh ? short(m.mesh.position.y) : null]);
}
}
for (const mid of cache.minionIds) if (!seenMinions.has(mid)) cache.minionIds.delete(mid);
const shots = [...Lane.projectiles, ...this.W.projectiles].filter(shot => !shot.cancelled && this.W.visibleTo(shot, p.team)).slice(0, 120).map(shot => {
if (!this.shotIds.has(shot)) this.shotIds.set(shot, ++this.nextShot);
const row = [this.shotIds.get(shot), short(shot.x), short(shot.y), short(shot.h ?? 48), shot.size || 15, shot.color || _0x2d057d(0x1b6)];
if (shot.skin) row.push(shot.skin);
if (shot.skin === _0x2d057d(0x1b7)) {
const dx = shot.target ? shot.target.x - shot.x : shot.vx;
const dy = shot.target ? shot.target.y - shot.y : shot.vy;
row.push(shot.arrowKind, short2(Math.atan2(dy, dx)));
}
return row;
});
const championEffects = effects.filter(e => e.visibleTo ? e.visibleTo(p.team) :
this.W.visibleTo(this.W.from3D(e.m.position.x, e.m.position.z), p.team))
.slice(-45).map(e => this.effectView(e));
const anvils = Anvils.ground.filter(a => a.team === p.team && this.W.visibleTo(a, p.team));
const wards = this.W.wards.filter(w => this.W.visibleTo(w, p.team)).map(({ x, y, team, type, end }) => ({ x: short(x), y: short(y), team, type, end: short(end) }));
const scouts = (this.W.scoutZones || []).filter(z => z.team === p.team && z.end > Game.time)
.map(z => [short(z.x), short(z.y), z.radius, short2(z.end), z.kind === _0x2d057d(0x1b8) ? 1 : 0]);
const statsObj = compactStats(b.s);
const statsKey = JSON.stringify(statsObj);
if (cache.statsKey !== statsKey) { cache.statsKey = statsKey; cache.statsRepeat = repeatCount; }
const includeStats = keyframe || (cache.statsRepeat || 0) > 0;
if (cache.statsRepeat > 0) cache.statsRepeat--;
const buffsArr = b.buffs.filter(buff => buff.icon).map(({ id, icon, title, name, desc, stack, start, end, dur }) =>
({ id, icon, title, name, desc, stack, start: short2(start), end: short2(end), dur: short2(dur) }));
const buffsKey = JSON.stringify(buffsArr);
if (cache.buffsKey !== buffsKey) { cache.buffsKey = buffsKey; cache.buffsRepeat = repeatCount; }
const includeBuffs = keyframe || (cache.buffsRepeat || 0) > 0;
if (cache.buffsRepeat > 0) cache.buffsRepeat--;
if (cache.scoreFastKey !== scoreFastKey) { cache.scoreFastKey = scoreFastKey; cache.scoreRepeat = repeatCount; }
const includeScore = keyframe || (cache.scoreRepeat || 0) > 0;
if (cache.scoreRepeat > 0) cache.scoreRepeat--;
if (cache.structKey !== structKey) { cache.structKey = structKey; cache.structRepeat = repeatCount; }
const includeStruct = keyframe || (cache.structRepeat || 0) > 0;
if (cache.structRepeat > 0) cache.structRepeat--;
if (cache.relicsKey !== relicsKey) { cache.relicsKey = relicsKey; cache.relicsRepeat = repeatCount; }
const includeRelics = keyframe || (cache.relicsRepeat || 0) > 0;
if (cache.relicsRepeat > 0) cache.relicsRepeat--;
const outFrame = {
...frame,
players,
minions,
shots,
championEffects,
anvils,
wards,
scouts,
me: {
...meView,
shield: short(b.shield),
xp: short(b.xp),
gold: short(b.gold),
totalGold: short(b.totalGold),
dmgDealt: Math.round(b.dmgDealt || 0),
pendingAugs: b.pendingAugments || 0,
points: b.points,
ranks: b.ranks,
cds: compactStats(b.cds),
cdTotals: compactStats(b.cdTotals),
shopLeft: b.shopLeft,
canShop: Mode.canShop(b) ? 1 : 0,
slots: b.items,
stacks: b.stacks,
trinket: b.trinket,
wardsPlaced: b.wardsPlaced,
arcadeSpent: b.arcadeSpent,
shieldLayers: b.bilgewaterShields,
augmentShields: b.augmentShields,
cannonShield: b.cannonShield,
flowShield: b.flowShield,
barrierShield: b.barrierShield,
steadfast: b.steadfastEmpowered,
nextSlime: b.nextSlime,
anvil: this.anvilOffer(b),
anvils: b.anvils,
log: b.dead ? b.dmgLog : undefined,
respawnTotal: b.respawnTotal,
draft: this.offers(b),
canUndo: b.onlinePurchases?.length ? 1 : 0,
itemFx: this.itemRow(b),
snow: b.snowMark?.until > Game.time && b.snowMark.unit?.alive ? short2(b.snowMark.until - Game.time) : 0,
cannon: b.onlineAim ? [b.onlineAim.gate.x, b.onlineAim.gate.y, short2(b.onlineAim.until),
this.W.bilgewater.range(b.onlineAim.gate, Mayhem.cannonUpgrade(b))] : null
}
};
if (includeStats) outFrame.me.stats = statsObj;
if (includeBuffs) outFrame.me.buffs = buffsArr;
if (includeScore) outFrame.score = scoreData;
if (scoreMetrics) outFrame.scoreMetrics = scoreMetrics;
if (includeStruct) outFrame.structures = structuresData;
if (includeRelics) outFrame.relics = relicsData;
if (porosData) outFrame.poros = porosData;
const sentOk = Online.send(p.id, outFrame, final ? _0x2d057d(0x1b9) : _0x2d057d(0x1ba));
if (sentOk === false) {

cache.minionIds.clear();
if (includeScore) cache.scoreRepeat = Math.max(1, cache.scoreRepeat || 0);
if (includeStruct) cache.structRepeat = Math.max(1, cache.structRepeat || 0);
if (includeStats) cache.statsRepeat = Math.max(1, cache.statsRepeat || 0);
}
}
}
predictMove(point, target = null, attackMove = false) {
if (!Online.guest || !point || Game.st.dead || Game.st.onlineFlying) { this.pred = null; return; }
if (target || attackMove) { this.pred = null; return; }
const dest = Mode.clampToLane({ x: point.x, y: point.y });
this.pred = { dest, at: performance.now() };
}
cancelPredict() {
this.pred = null;
}
accept(frame) {
if (frame.seq <= this.sequence || !frame.me) return;
const prev = this.frame;
if (!frame.poros) frame.poros = prev?.poros || [];
if (!frame.score) frame.score = prev?.score || [];
if (!frame.scoreMetrics && prev?.scoreMetrics) frame.scoreMetrics = prev.scoreMetrics;
if (!frame.structures) frame.structures = prev?.structures || [];
if (!frame.relics) frame.relics = prev?.relics || [];
if (!frame.me.buffs) frame.me.buffs = prev?.me?.buffs || [];
if (!frame.me.stats || !Number.isFinite(frame.me.stats.hp)) frame.me.stats = prev?.me?.stats || Game.s;
if (!frame.me.augMetrics && prev?.me?.augMetrics) frame.me.augMetrics = prev.me.augMetrics;
if (!frame.me.augs) frame.me.augs = prev?.me?.augs || [];
if (frame.me.augSpells === undefined && prev?.me?.augSpells !== undefined) frame.me.augSpells = prev.me.augSpells;
const nowMs = performance.now();
const nowSec = nowMs / 1000;
if (this.lastRecvAt > 0 && prev) {
const wallGapMs = Math.max(1, Math.round((nowSec - this.lastRecvAt) * 1000));
const wallDelta = Math.max(0.005, Math.min(0.25, nowSec - this.lastRecvAt));
const srvDelta = Math.max(0.005, Math.min(0.25, frame.time - prev.time));
this.snapInterval = this.snapInterval * 0.88 + srvDelta * 0.12;
const j = Math.abs(wallDelta - srvDelta);
this.jitter = this.jitter * 0.88 + j * 0.12;
if (wallGapMs > this.diag.winMaxGap) this.diag.winMaxGap = wallGapMs;
}
this.lastRecvAt = nowSec;
if (!this.diag.winStart) this.diag.winStart = nowMs;
this.diag.count++;
this.diag.winCount++;
if (nowMs - this.diag.winStart >= 1000) {
this.diag.rate = Math.round(this.diag.winCount * 1000 / (nowMs - this.diag.winStart));
this.diag.maxGapMs = this.diag.winMaxGap;
this.diag.winCount = 0;
this.diag.winMaxGap = 0;
this.diag.winStart = nowMs;
}

const sampleOffset = frame.time - nowSec;
if (this.clockOffset === null) this.clockOffset = sampleOffset;
else {
const diff = sampleOffset - this.clockOffset;
if (Math.abs(diff) > 0.35) this.clockOffset = sampleOffset;
else this.clockOffset += diff > 0 ? diff * 0.22 : diff * 0.025;
}
this.sequence = frame.seq;
this.frame = frame;
this.buffer.push({ frame, recvAt: nowSec });
if (this.buffer.length > 16) this.buffer.shift();
}
sampleTimeline(dt) {
const f = this.frame;
const nowSec = performance.now() / 1000;

const interpDelay = Math.max(0.052, Math.min(0.135, this.snapInterval * 1.45 + this.jitter * 1.25));
const estServerNow = this.clockOffset !== null ? nowSec + this.clockOffset : f.time;
const targetRender = Math.min(f.time, estServerNow - interpDelay);
if (!this.applied || Math.abs(targetRender - this.renderTime) > 0.32) {
this.renderTime = targetRender;
} else {
const drift = targetRender - this.renderTime;

const maxSlew = Math.abs(drift) > 0.12 ? 0.12 : 0.04;
const rate = Math.max(1 - maxSlew, Math.min(1 + maxSlew, 1 + drift * 1.8));
this.renderTime += dt * rate;
if (this.renderTime > f.time + 0.032) this.renderTime = f.time + 0.032;
}
Game.time = this.renderTime;
this.diag.interpMs = Math.round(interpDelay * 1000);
this.diag.jitterMs = Math.round(this.jitter * 1000);
this.diag.buf = this.buffer.length;
const buf = this.buffer;
if (buf.length < 2) return { prev: f, next: f, alpha: 1 };
let i = buf.length - 1;
while (i > 0 && buf[i].frame.time > this.renderTime) i--;
if (i < buf.length - 1) {
const prev = buf[i].frame, next = buf[i + 1].frame;
const span = Math.max(0.001, next.time - prev.time);
return { prev, next, alpha: Math.max(0, Math.min(1, (this.renderTime - prev.time) / span)) };
}

const prev = buf[buf.length - 2].frame, next = buf[buf.length - 1].frame;
const span = Math.max(0.015, next.time - prev.time);
const extra = Math.max(0, Math.min(0.030, this.renderTime - next.time));
return { prev, next, alpha: Math.min(1.22, 1 + extra / span) };
}
ensurePrevMaps(prev) {
if (this._prevPairSeq === prev.seq) return;
this._prevPairSeq = prev.seq;
this._prevPlayers.clear();
for (const row of prev.players) this._prevPlayers.set(row.id, row);
this._prevMinions.clear();
for (const row of prev.minions) this._prevMinions.set(row[0], row);
this._prevShots.clear();
for (const row of prev.shots) this._prevShots.set(row[0], row);
this._prevFx.clear();
if (prev.championEffects) for (const row of prev.championEffects) this._prevFx.set(row[0], row);
}
syncPose(kit, animRow, dt, newFrame, prevRow, alpha) {
if (!kit) return;
const qStacks = animRow.q || 0;
if (kit.qStacks !== qStacks && kit.setQIcon) { kit.qStacks = qStacks; kit.setQIcon(false); }
if (animRow.dead) kit.startDeath();
else if (kit.dying) kit.restoreIdle();
const run = [_0x2d057d(0x1bb), _0x2d057d(0x19f), _0x2d057d(0x1a0), _0x2d057d(0x1a9), _0x2d057d(0x1aa), _0x2d057d(0x1ab)].includes(kit.id) ? _0x2d057d(0x1bc) : kit.id === _0x2d057d(0x19e) ? _0x2d057d(0x1bd) : _0x2d057d(0x1be);
const idle = [_0x2d057d(0x19f), _0x2d057d(0x1a0), _0x2d057d(0x1a9), _0x2d057d(0x1aa), _0x2d057d(0x1ab)].includes(kit.id) ? _0x2d057d(0x1bf) : (kit.id === _0x2d057d(0x1bb) || kit.id === _0x2d057d(0x19e)) ? _0x2d057d(0x1c0) : _0x2d057d(0x1c1);
if (kit.id === _0x2d057d(0x1a0)) {
kit.mesh.visible = !animRow.zedJump;
kit.syncShadowFrame(animRow.shadows, dt);
} else if (kit.id === _0x2d057d(0x19e)) {
kit.syncPadFrame?.(animRow.lbPads);
}
const pose = animRow.pose || (animRow.walking ? run : idle);
const poseTime = Number.isFinite(animRow.poseTime) ? animRow.poseTime : null;
const once = Boolean(animRow.poseOnce);
const speed = Number.isFinite(animRow.poseSpeed) ? animRow.poseSpeed : 1;
const changed = !animRow.dead && kit.curName !== pose;
const restarted = !animRow.dead && !changed && once && poseTime !== null &&
kit._netPoseName === pose && Number.isFinite(kit._netPoseTime) && (poseTime + 0.10 < kit._netPoseTime);
const dashPose = isYasuoDashPose(kit, pose);
if (changed || restarted) kit.play(pose, { once, restart: restarted, speed, fade: dashPose ? .045 : undefined });
if (kit.cur && (!animRow.dead || animRow.pose === kit.curName) && poseTime !== null) {
if (dashPose && kit.curName === pose) {

const from = prevRow?.pose === pose && Number.isFinite(prevRow.poseTime) && prevRow.poseTime <= poseTime
? prevRow.poseTime : poseTime;
kit.cur.time = from + (poseTime - from) * alpha;
kit.cur.paused = true;
} else if (changed || restarted) kit.cur.time = poseTime;
else if (newFrame && !isLoopPose(pose) && Math.abs(kit.cur.time - poseTime) > 0.22) kit.cur.time = poseTime;
}
if (kit.cur && (!animRow.dead || animRow.pose === kit.curName)) kit.cur.timeScale = speed;
kit._netPoseName = pose;
if (poseTime !== null) kit._netPoseTime = poseTime;
if (animRow.dead || (!animRow.stasis && !animRow.iced))
kit.advancePose(dt, Boolean(animRow.walking), kit.id === _0x2d057d(0x1aa) ? animRow.yi : kit.id === _0x2d057d(0x1ab) ? animRow.yone : animRow.ashe);
}
renderSelf(unit, prevRow, nextRow, latestRow, alpha, dt, newFrame) {
const row = latestRow || nextRow;
const st = Game.st, kit = this.W.kit;
st.hp = row.hp; st.mp = row.mp; st.shield = row.shield; st.level = row.level;
st.dead = Boolean(row.dead); st.respawnAt = row.respawnAt || 0;
if (row.kills !== undefined) st.kills = row.kills;
if (row.deaths !== undefined) st.deaths = row.deaths;
if (row.assists !== undefined) st.assists = row.assists;
if (row.cs !== undefined) st.cs = row.cs;
if (row.champDamage !== undefined) st.champDamage = row.champDamage;
if (row.totalGold !== undefined) st.totalGold = row.totalGold;
st.onlineFlying = Boolean(row.flying);
if (kit?.id === _0x2d057d(0x17c)) st.onlineYasuoEMarks = row.yasuoEMarks;
if (st.champ.id === _0x2d057d(0x1a0)) st.zedSwap = row.zedSwap || {};
st.sorakaRenewal = row.renewal ? { until: row.renewal[0], haste: row.renewal[1] } : null;
if (row.lb) {
st.lbLastSpell = row.lb[0] || null;
st.lbWPadUntil = row.lb[1] || 0;
st.lbRWPadUntil = row.lb[2] || 0;
st.lbPassiveCdUntil = row.lb[3] || 0;
st.lbCloneUntil = row.lb[4] || 0;
}
if (row.lee) {
const [flurry, flurryUntil, omni, omniUntil, Q, W, E] = row.lee;
st.leeFlurry = flurry;
st.leeFlurryUntil = flurryUntil;
st.leeOmni = omni;
st.leeOmniUntil = omniUntil;
st.leeRecasts = { Q, W, E };
if (!row.dead && omniUntil > Game.time) this.leeSinFx.show(_0x2d057d(0x1c2), unit, 0, omniUntil - Game.time);
}
if (row.ashe) {
const [focus, decay, active, charges, next, rechargeDuration, decaying, hawkInFlight] = row.ashe;
st.asheFocus = focus;
st.asheFocusDecay = decay;
st.asheFocusUntil = active;
st.asheFocusDecaying = Boolean(decaying);
st.asheCharges = charges;
st.asheRechargeQueue = next ? [next] : [];
st.asheRechargeDuration = rechargeDuration;
st.asheHawkInFlight = Boolean(hawkInFlight);
}
if (row.yi) {
[st.yiStacks, st.yiEUntil, st.yiRUntil, st.yiAlphaUntil, st.yiMeditateUntil, st.yiStackUntil, st.yiMeditateStart] = row.yi;
}
if (row.yone) {
const [stacks, qUntil, eUntil, x, y, angle, shieldUntil] = row.yone;
Object.assign(st, { yoneQStacks: stacks, yoneQUntil: qUntil, yoneEUntil: eUntil,
yoneAnchor: Number.isFinite(x) ? { x, y, angle } : null, yoneShieldUntil: shieldUntil });
}
st.stealthUntil = row.stealth ? Game.time + 0.5 : 0;
st.stasisUntil = row.stasis ? Game.time + 0.5 : 0;
st.frostTombUntil = row.iced ? Game.time + 0.5 : 0;
this.applyStatus(st, unit, row, true);
if (row.augSpells !== undefined) {
if (row.augSpells) {
const map = {};
for (const sIdx of [0, 1]) {
const cid = row.augSpells[sIdx];
if (!cid) continue;
const c = st.augments.find(a => a.id === cid);
if (c) map[sIdx] = { cardId: c.id, key: c.key };
}
st.augmentSpells = map;
} else st.augmentSpells = null;
}


const animRow = nextRow || row;
const nowMs = performance.now();
const serverLocked = Boolean(animRow.dead || animRow.flying || (animRow.air || 0) > 0 || animRow.stasis || animRow.iced || !isLoopPose(animRow.pose));
if (serverLocked) this.pred = null;
else if (this.pred) {
const dDest = Math.hypot(this.pred.dest.x - st.pos.x, this.pred.dest.y - st.pos.y);
if (dDest <= 24 || (!animRow.walking && nowMs - this.pred.at > Math.max(220, (Online.ping || 60) * 1.8 + 140))) {
this.pred = null;
}
}
const canLerp = prevRow && nextRow && Math.hypot(nextRow.x - prevRow.x, nextRow.y - prevRow.y) < 320;
const aClamped = Math.max(0, Math.min(1, alpha));
const aPos = canLerp ? (isYasuoDashPose(kit, animRow.pose) ? aClamped : Math.min(1.22, alpha)) : 1;
if (canLerp) {
const tx = prevRow.x + (nextRow.x - prevRow.x) * aPos;
const ty = prevRow.y + (nextRow.y - prevRow.y) * aPos;
st.pos.x = tx;
st.pos.y = ty;
st.facing = lerpAngle(prevRow.facing, nextRow.facing, aClamped);
} else {
const d = Math.hypot(animRow.x - st.pos.x, animRow.y - st.pos.y);
const weight = d > 375 ? 1 : 1 - Math.exp(-dt * 24);
st.pos.x += (animRow.x - st.pos.x) * weight;
st.pos.y += (animRow.y - st.pos.y) * weight;
st.facing = lerpAngle(st.facing || 0, animRow.facing, Math.min(1, dt * 24));
}
if (!kit) return;
this.syncPose(kit, animRow, dt, newFrame, prevRow, aClamped);
const p = kit.group.position;
const liftY = (rawX, rawY, rawZ, flying) => {
if (!Online.serverAuth || flying) return rawY;
const gY = this.W.engine.terrainHeight.actorGround(rawX, rawZ);
return gY + Math.max(0, rawY - GROUND_Y);
};
if (canLerp && prevRow.model && nextRow.model) {
const pm = prevRow.model, nm = nextRow.model;
const mx = pm[0] + (nm[0] - pm[0]) * aPos;
const mz = pm[2] + (nm[2] - pm[2]) * aPos;
const my = liftY(mx, pm[1] + (nm[1] - pm[1]) * aPos, mz, Boolean(animRow.flying));
p.set(mx, my, mz);
kit.group.rotation.y = lerpAngle(pm[3], nm[3], aClamped);
} else if (animRow.model) {
const [x, y, z, yaw] = animRow.model;
const my = liftY(x, y, z, Boolean(animRow.flying));
const d3 = Math.hypot(x - p.x, z - p.z);
const w = d3 > 375 ? 1 : 1 - Math.exp(-dt * 24);
p.set(p.x + (x - p.x) * w, p.y + (my - p.y) * w, p.z + (z - p.z) * w);
kit.group.rotation.y = lerpAngle(kit.group.rotation.y, yaw, Math.min(1, dt * 24));
}
}
renderRemotePlayer(unit, prevRow, row, alpha, dt, newFrame) {
if (row.lee) {
[unit.leeFlurry, unit.leeFlurryUntil] = row.lee;
if (!row.dead && row.lee[3] > Game.time) this.leeSinFx.show(_0x2d057d(0x1c2), unit, 0, row.lee[3] - Game.time);
}
const st = unit, kit = unit.kit;
const canLerp = prevRow && Math.hypot(row.x - prevRow.x, row.y - prevRow.y) < 320;
const aClamped = Math.max(0, Math.min(1, alpha));
const aPos = canLerp ? (isYasuoDashPose(kit, row.pose) ? aClamped : Math.min(1.35, alpha)) : 1;
const tx = canLerp ? prevRow.x + (row.x - prevRow.x) * aPos : row.x;
const ty = canLerp ? prevRow.y + (row.y - prevRow.y) * aPos : row.y;
const jump = Math.hypot(tx - st.pos.x, ty - st.pos.y) > 375;
if (jump || canLerp) {
st.pos.x = tx; st.pos.y = ty;
} else {
const w = 1 - Math.exp(-dt * 20);
st.pos.x += (tx - st.pos.x) * w; st.pos.y += (ty - st.pos.y) * w;
}
st.hp = row.hp; st.mp = row.mp; st.shield = row.shield;
st.dead = Boolean(row.dead);
if (row.dead) st.respawnAt = row.respawnAt || 0;
if (!st.onlineScoreSynced) {
st.level = row.level;
if (row.kills !== undefined) {
st.kills = row.kills; st.deaths = row.deaths; st.assists = row.assists; st.cs = row.cs;
st.champDamage = row.champDamage; st.totalGold = row.totalGold;
}
if (row.items) st.items = row.items.filter(Boolean);
if (row.trinket !== undefined) st.trinket = row.trinket;
if (row.sums) st.sums = row.sums;
if (row.augs) {
const augKey = row.augs.join(',');
if (st.onlineAugmentsKey !== augKey) {
st.onlineAugmentsKey = augKey;
st.augments = row.augs.map(id => Data.augments.find(a => a.id === id)).filter(Boolean).map(a => Augments.make(a));
}
}
if (row.augSpells !== undefined) {
if (row.augSpells) {
const map = {};
for (const sIdx of [0, 1]) {
const cid = row.augSpells[sIdx];
if (!cid) continue;
const c = st.augments.find(a => a.id === cid);
if (c) map[sIdx] = { cardId: c.id, key: c.key };
}
st.augmentSpells = map;
} else st.augmentSpells = null;
}
}
st.onlineMapShield = row.mapShield || 0;
if (row.augMetrics) st.remoteAugMetrics = row.augMetrics;
st.remoteAugVisuals = row.augVisuals || null;
st.facing = canLerp ? lerpAngle(prevRow.facing, row.facing, aClamped) : lerpAngle(st.facing || 0, row.facing, Math.min(1, dt * 20));
st.onlineFlying = Boolean(row.flying);
st.stealthUntil = row.stealth ? Game.time + 0.5 : 0;
st.stasisUntil = row.stasis ? Game.time + 0.5 : 0;
st.frostTombUntil = row.iced ? Game.time + 0.5 : 0;
this.applyStatus(st, unit, row, false);
if (row.yi) st.yiAlphaUntil = row.yi[3];
if (row.yone) st.yoneEUntil = row.yone[2];
if (row.stats) Object.assign(unit.s, row.stats, { hp: row.maxHp, mp: row.mpMax });
else { unit.s.hp = row.maxHp; unit.s.mp = row.mpMax; }
if (!kit) return;
this.syncPose(kit, row, dt, newFrame, prevRow, aClamped);
if (row.model) {
const [x, y, z, yaw] = row.model;
const pm = canLerp && prevRow.model ? prevRow.model : null;
const p = kit.group.position;
const adjY = (rx, ry, rz) => {
if (!Online.serverAuth || row.flying) return ry;
return this.W.engine.terrainHeight.actorGround(rx, rz) + Math.max(0, ry - GROUND_Y);
};
if (pm) {
const mx = pm[0] + (x - pm[0]) * aPos;
const mz = pm[2] + (z - pm[2]) * aPos;
p.set(mx, adjY(mx, pm[1] + (y - pm[1]) * aPos, mz), mz);
kit.group.rotation.y = lerpAngle(pm[3], yaw, aClamped);
} else {
const my = adjY(x, y, z);
const w = jump ? 1 : 1 - Math.exp(-dt * 22);
p.set(p.x + (x - p.x) * w, p.y + (my - p.y) * w, p.z + (z - p.z) * w);
kit.group.rotation.y = lerpAngle(kit.group.rotation.y, yaw, Math.min(1, dt * 22));
}
}
}
update(dt) {
const f = this.frame;
if (!f) return;
const { prev, next, alpha } = this.sampleTimeline(dt);
this.ensurePrevMaps(prev);
const st = Game.st, me = f.me;
const lastLevel = this.applied ? st.level : me.level;
const newFrame = this.applied !== f.seq;
const scoreBefore = newFrame ? Score.combatKey() : null;
if (!this.applied) {
st.pos = { x: me.x, y: me.y };
if (this.W.kit && me.model) {
this.W.kit.group.position.set(me.model[0], me.model[1], me.model[2]);
this.W.kit.group.rotation.y = me.model[3];
}
this.W.centerCamera();
}
if (newFrame) {
const wasDead = st.dead;
this.W.scoutZones = (f.scouts || []).map(([x, y, radius, end, marker]) => ({
x, y, radius, end, team: _0x2d057d(0x17a), open: true, kind: marker ? _0x2d057d(0x1b8) : null,
}));
this.applied = f.seq;
st.xp = me.xp; st.gold = me.gold; st.totalGold = me.totalGold;
st.points = me.points; st.ranks = me.ranks; st.shopLeft = me.shopLeft; st.onlineCanUndo = Boolean(me.canUndo);
st.onlineCanShop = Boolean(me.canShop);
st.dead = Boolean(me.dead); st.respawnAt = me.respawnAt || 0; st.respawnTotal = me.respawnTotal; st.trinket = me.trinket;
st.arcadeSpent = me.arcadeSpent || 0; st.wardsPlaced = me.wardsPlaced || 0; st.dmgDealt = me.dmgDealt || 0; st.buffs = me.buffs;
st.steadfastEmpowered = me.steadfast; st.nextSlime = me.nextSlime;
st.bilgewaterShields = me.shieldLayers || []; st.augmentShields = me.augmentShields || [];
st.cannonShield = me.cannonShield; st.flowShield = me.flowShield; st.barrierShield = me.barrierShield;
if (me.stats && Number.isFinite(me.stats.hp)) Game.s = { ...Game.s, ...me.stats };
else if (me.stats) Object.assign(Game.s, me.stats);
if (!Number.isFinite(Game.s.hp) && Number.isFinite(me.maxHp)) Game.s.hp = me.maxHp;
if (!Number.isFinite(Game.s.mp) && Number.isFinite(me.mpMax)) Game.s.mp = me.mpMax;
if (me.augMetrics) st.remoteAugMetrics = me.augMetrics;
st.remoteAugVisuals = me.augVisuals || null;
Mayhem.headliner = f.headliner;
this.remoteRealms = (f.realms || []).map(([id, cx, cy, r, start, end, color, edgeColor, augmentKey, aId, bId]) =>
({ id, cx, cy, r, start, end, color, edgeColor, augmentKey, aId, bId }));
this.syncDraft(me);
if (me.dead && !wasDead) { this.pred = null; HUD.deathRecap(me.log || []); }
if (wasDead && !me.dead) { this.pred = null; st.pos = { x: me.x, y: me.y }; this.W.centerCamera(); }
const bridge = this.W.bilgewater;
if (me.cannon) {
const gate = bridge.entries.find(g => g.x === me.cannon[0] && g.y === me.cannon[1]);
if (gate) {
gate.replicaRange = me.cannon[3];
if (!bridge.aiming) bridge.enter(gate);
st.frostgate.flight.until = me.cannon[2];
}
} else if (!me.cannon && bridge.aiming) bridge.stop(true);
for (const key in st.cds) if (!(key in me.cds)) delete st.cds[key];
for (const key in me.cds) {
const entry = st.cds[key];
if (entry) { entry.end = me.cds[key]; entry.total = me.cdTotals[key]; }
else st.cds[key] = { end: me.cds[key], total: me.cdTotals[key] };
}
st.remoteItemFx = me.itemFx ? { rows: me.itemFx, at: Game.time } : null;
st.snowMark = me.snow > 0 ? { until: Game.time + me.snow } : null;
const inventory = `${me.slots.join(',')}/${me.stacks.join(',')}/${me.trinket || ''}`;
if (this.inventory !== inventory) {
st.items = me.slots;
st.stacks = me.stacks;
HUD.dirty = true; this.inventory = inventory;
}
const swap = Online.team === _0x2d057d(0x17b);
Score.obj.b.tower = f.towers[swap ? 1 : 0]; Score.obj.r.tower = f.towers[swap ? 0 : 1];
for (const row of f.score) {
const [id, kills, deaths, assists, cs, level, totalGold, champDamage, items, trinket, sums, dead, respawnAt, augs, augSpells] = row;
const unit = this.units.get(id);
if (!unit) continue;
unit.onlineScoreSynced = true;
unit.kills = kills; unit.deaths = deaths; unit.assists = assists; unit.cs = cs;
unit.level = level; unit.totalGold = totalGold; unit.champDamage = champDamage;
unit.items = Array.isArray(items) ? items : [];
if (row.length > 9) {
unit.trinket = trinket || null;
if (Array.isArray(sums) && sums.length) unit.sums = sums;
unit.dead = Boolean(dead);
unit.respawnAt = respawnAt || 0;
if (Array.isArray(augs)) {
const augKey = augs.join(',');
if (unit.onlineAugmentsKey !== augKey) {
unit.onlineAugmentsKey = augKey;
unit.augments = augs.map(aid => Data.augments.find(a => a.id === aid)).filter(Boolean).map(a => Augments.make(a));
}
}
if (augSpells) {
const map = {};
for (const sIdx of [0, 1]) {
const cid = augSpells[sIdx];
if (!cid) continue;
const c = (unit.augments || []).find(a => a.id === cid);
if (c) map[sIdx] = { cardId: c.id, key: c.key };
}
unit.augmentSpells = map;
} else unit.augmentSpells = null;
}
if (f.scoreMetrics?.[id]) unit.remoteAugMetrics = f.scoreMetrics[id];
}
for (const [id, hp, aliveRaw, plates, atkT, bulwark, respawnAt] of f.structures) {
const s = this.structures.get(id);
if (!s) continue;
const alive = Boolean(aliveRaw);
const before = s.alive;
const shot = s.kind === _0x2d057d(0x1c3) && atkT > (s.atkT || 0) && f.time - atkT < .25;
s.hp = hp; s.alive = alive; s.plates = plates; s.atkT = atkT;
s.bulwark = typeof bulwark === _0x2d057d(0x17f) && bulwark > 0 ? [{ end: Infinity, resists: bulwark }] : [];
s.respawnAt = respawnAt;
if (alive && shot) this.W.playStructureAttack(s);
if (before && !alive) this.W.structureDestroyed(s);
else if (!before && alive) this.W.structureRestore(s);
else if (alive) this.W.structureStage(s);
}
for (let i = 0; i < f.relics.length; i++) if (RELICS[i]) RELICS[i].readyAt = f.relics[i];
this.syncMapObjects(f, swap);
this.W.bilgewater.applyFlowerSnapshot(f.flower);
}
this.renderSelf(this.W.playerUnit, prev.me, next.me, me, alpha, dt, newFrame);
if (st.level > lastLevel) {
HUD.levelUp();
this.W.float(st.pos, st.level, _0x2d057d(0x1c4));
Sfx.play(_0x2d057d(0x1c4));
}
if (!Mode.canShop() && st.shopOpen) {
if (Shop.isOpen()) Shop.close();
if (Augments.isOpen()) Augments.close();
}
st.shopOpen = Mode.canShop();
this.syncAnvil(me);
const visible = this._visibleMap;
visible.clear();
for (const row of next.players) visible.set(row.id, row);
for (const b of this.units.values()) {
const row = visible.get(b.onlineId || b.id);
b.networkHidden = !row;
if (row) this.renderRemotePlayer(b, this._prevPlayers.get(row.id), row, alpha, dt, newFrame);
else if (b.kit?.id === _0x2d057d(0x1a0) && b.kit.emoteAudio) b.kit.restoreIdle();
else if (b.kit?.id === _0x2d057d(0x19e)) b.kit.syncPadFrame?.(null);
}
if (newFrame && scoreBefore !== Score.combatKey()) Score.refreshCombat();
this.updateMinions(next.minions, alpha, dt);
this.updateShots(next.shots, alpha, dt);
this.updateChampionEffects(next.championEffects, alpha, dt);
this.sorakaFx.update();
this.leblancFx.update();
this.leeSinFx.update();
this.zedFx.tick();
this.asheFx.update();
this.masterYiFx.update();
this.yoneFx?.update();
this.updateFlights(me, next.players);
const poros = next.poros, prevPoros = prev.poros;
if (poros && poros.length) {
const aClamped = Math.max(0, Math.min(1, alpha));
const agents = this.W.engine.poroAgents;
for (let i = 0; i < poros.length; i++) {
const agent = agents[i];
const mesh = agent?.mesh;
if (!mesh) continue;
const [x, z, yaw, rawScale] = poros[i];
const baseScale = Number.isFinite(mesh.userData?.scale) ? mesh.userData.scale : 0.28;
const scale = Number.isFinite(rawScale) && rawScale > 0.05 && rawScale < 1.8 ? rawScale : baseScale;
const ox = mesh.position.x, oz = mesh.position.z;
const pp = prevPoros && prevPoros[i];
if (pp && Math.hypot(x - pp[0], z - pp[1]) < 350) {
mesh.position.x = pp[0] + (x - pp[0]) * aClamped;
mesh.position.z = pp[1] + (z - pp[1]) * aClamped;
mesh.rotation.y = lerpAngle(pp[2], yaw, aClamped);
const pScale = Number.isFinite(pp[3]) && pp[3] > 0.05 && pp[3] < 1.8 ? pp[3] : scale;
mesh.scale.setScalar(pScale + (scale - pScale) * aClamped);
} else {
const k = Math.min(1, dt * 14);
mesh.position.x += (x - mesh.position.x) * k;
mesh.position.z += (z - mesh.position.z) * k;
mesh.rotation.y = lerpAngle(mesh.rotation.y, yaw, k);
mesh.scale.setScalar(scale);
}
if (Online.serverAuth) {
const py = this.W.engine.terrainHeight.actorGround(mesh.position.x, mesh.position.z);
if (Number.isFinite(py)) mesh.position.y = py;
}
const moved = Math.hypot(mesh.position.x - ox, mesh.position.z - oz);
this.W.engine.playEntityClip?.(agent, moved > 0.35 ? _0x2d057d(0x1bc) : _0x2d057d(0x1bf));
}
}
Online.updatePing();
}
updateMinions(rows, alpha, dt) {
const kept = this._keptSet;
kept.clear();
const aClamped = Math.max(0, Math.min(1, alpha));
const aPos = Math.min(1.35, alpha);
const swap = Online.team === _0x2d057d(0x17b);
for (let i = 0; i < rows.length; i++) {
const row = rows[i];
const compact = row.length === 9;
const id = row[0];
let m = this.minions.get(id);
let x, y, hp, alive, clip, facing, attack, height;
if (compact) {
if (!m) continue;
[, x, y, hp, alive, clip, facing, attack, height] = row;
alive = Boolean(alive);
} else {
let side, type, maxHp, armor, r, ad, mr, as, lvl, gold, ms;
[, side, type, x, y, hp, maxHp, armor, r, alive, clip, facing, attack, height, ad, mr, as, lvl, gold, ms] = row;
alive = Boolean(alive);
const team = swap ? opposite(side) : side;
if (!m) {
const def = Lane.catalog?.[team]?.[type];
if (!def || !alive) continue;
m = { id, team, type, x, y, alive, isMinion: true, r, maxHp, name: Lane.minionName(type), replica: true };
this.minions.set(id, m); Lane.list.push(m); Lane.attachVisual(m, def);
}
m.maxHp = maxHp; m.armor = armor; m.ad = ad;
m.mr = mr; m.as = as; m.lvl = lvl; m.gold = gold; m.ms = ms;
}
kept.add(m);
m.hp = hp; m.alive = alive;
const pr = this._prevMinions.get(id);
const prCompact = pr && pr.length === 9;
const px = pr ? (prCompact ? pr[1] : pr[3]) : 0;
const py = pr ? (prCompact ? pr[2] : pr[4]) : 0;
const pf = pr ? (prCompact ? pr[6] : pr[11]) : 0;
const ph = pr ? (prCompact ? pr[8] : pr[13]) : null;
let iy = height;
if (pr && Math.hypot(x - px, y - py) < 260) {
m.x = px + (x - px) * aPos;
m.y = py + (y - py) * aPos;
if (height !== null && ph !== null) iy = ph + (height - ph) * aClamped;
} else {
const w = Math.min(dt * 20, 1);
m.x += (x - m.x) * w; m.y += (y - m.y) * w;
}
if (m.mesh) {
const mz = MAP_SIZE - m.y;
const my = Online.serverAuth
? this.W.engine.terrainHeight.actorGround(m.x, mz) + (iy !== null ? Math.max(0, iy - GROUND_Y) : 0)
: (iy !== null ? iy : GROUND_Y);
m.mesh.position.set(m.x, my, mz);
m.mesh.rotation.y = pr ? lerpAngle(pf, facing, aClamped) : lerpAngle(m.mesh.rotation.y, facing, Math.min(1, dt * 18));
const nextClip = clip || _0x2d057d(0x1bf);
if (m.activeClip !== nextClip || (nextClip === _0x2d057d(0x1c5) && m.replicaAttack !== attack)) Lane.play(m, nextClip);
m.replicaAttack = attack;
m.mixer?.update(dt);
}
}
let write = 0;
for (let i = 0; i < Lane.list.length; i++) {
const m = Lane.list[i];
if (kept.has(m)) {
Lane.list[write++] = m;
} else {
m.alive = false; m.dying = 0; Lane.release(m); this.minions.delete(m.id);
}
}
Lane.list.length = write;
}
syncDraft(me) {
const ownedKey = me.augs.join(',');
if (ownedKey !== this.ownedKey) {
Game.st.augments = me.augs.map(id => Data.augments.find(a => a.id === id)).filter(Boolean).map(a => Augments.make(a));
this.ownedKey = ownedKey;
Augments.renderOwned();
}
let draftKey = '';
for (let i = 0; i < me.draft.length; i++) draftKey += `${me.draft[i].id}:${me.draft[i].rerolled ? 1 : 0},`;
if (draftKey === this.draftKey) return;
const initial = this.draftKey === undefined;
this.draftKey = draftKey;
const choices = me.draft.flatMap(offer => {
const data = Data.augments.find(a => a.id === offer.id);
return data ? [{ ...Augments.make(data), rerolled: offer.rerolled }] : [];
});
Game.st.augPending = Number.isFinite(me.pendingAugs) ? me.pendingAugs : (choices.length ? 1 : 0);
Augments.choices = choices;
Augments.roundOffered = new Set(choices.map(c => c.id));
if (choices.length) { Augments.tier = choices[0].r; Augments.render(); if (initial) Augments.tryOpen(); }
else Augments.close();
Augments.updatePending();
}
syncAnvil(me) {
const ready = Mode.canShop() && !Augments.isOpen() && Boolean(me.anvil);
const key = `${me.anvil?.version || 0}:${ready}:${me.anvils.length}`;
if (this.anvilKey === key) return;
this.anvilKey = key;
Game.st.anvils = ready ? [] : me.anvils;
Anvils.queue = ready ? me.anvils : [];
Anvils.offer = ready ? me.anvil.cards : null;
HUD.dirty = true;
if (ready) Anvils.next(me.anvil.version);
else Anvils.hide();
}
syncMapObjects(frame, swap) {
const sync = (rows, active, add, remove) => {
const next = new Map();
for (const row of rows) {
const id = `${row.team}/${row.x}/${row.y}/${row.end ?? row.until}`;
let object = active.get(id);
if (!object) {
object = { ...row, team: swap ? opposite(row.team) : row.team };
add(object);
}
next.set(id, object);
}
for (const [id, object] of active) if (!next.has(id)) remove(object);
return next;
};
if (frame.anvils.length || this.anvilModels.size) {
this.anvilModels = sync(frame.anvils, this.anvilModels, () => {}, () => {});
Anvils.ground = [...this.anvilModels.values()];
}
if (frame.wards.length || this.wardModels.size) {
this.wardModels = sync(frame.wards, this.wardModels, ward => this.W.addWard(ward), ward => this.W.removeWardVisual(ward));
this.W.wards = [...this.wardModels.values()];
}
}
updateShots(shots, alpha, dt) {
const kept = this._keptSet;
kept.clear();
const aPos = Math.min(1.4, alpha);
for (let i = 0; i < shots.length; i++) {
const [id, x, y, height, size, color, skin, arrowKind, heading] = shots[i];
kept.add(id);
let mesh = this.shots.get(id);
const pr = this._prevShots.get(id);
const ix = pr ? pr[1] + (x - pr[1]) * aPos : x;
const iy = pr ? pr[2] + (y - pr[2]) * aPos : y;
const ih = pr ? pr[3] + (height - pr[3]) * aPos : height;
const ground = Online.serverAuth ? this.W.engine.terrainHeight.actorGround(ix, MAP_SIZE - iy) : GROUND_Y;
if (!mesh) {
mesh = takeMissile(size, color, .95, true, skin, arrowKind);
mesh.position.set(ix, ground + ih, MAP_SIZE - iy);
this.W.engine.groups.gameplay.add(mesh);
this.shots.set(id, mesh);
if (Number.isFinite(heading)) faceMissile(mesh, this.W.engine.camera, Math.cos(heading), Math.sin(heading));
} else if (pr) {
mesh.position.set(ix, ground + ih, MAP_SIZE - iy);
faceMissile(mesh, this.W.engine.camera, x - pr[1], y - pr[2]);
} else {
const w = Math.min(dt * 32, 1);
mesh.position.x += (ix - mesh.position.x) * w;
mesh.position.y += (ground + ih - mesh.position.y) * w;
mesh.position.z += (MAP_SIZE - iy - mesh.position.z) * w;
}
}
for (const [id, mesh] of this.shots) if (!kept.has(id)) { releaseMissile(mesh); this.shots.delete(id); }
}
effectView(e) {
if (!this.effectIds.has(e)) this.effectIds.set(e, ++this.nextEffect);
const { m, o } = e, { position: pos, rotation: rot, scale, material: mat } = m;
const row = [this.effectIds.get(e), e.kind, o.mesh, o.tex, o.normal, o.anchorStart,
short(pos.x), short(pos.y), short(pos.z), short2(rot.x), short2(rot.y), short2(rot.z),
short2(scale.x), short2(scale.y), short2(scale.z), short2(mat.opacity), mat.color.getHex(),
Boolean(o.scroll), short2(mat.map?.offset.x), short2(mat.map?.offset.y), short2(mat.rotation), o.round];
if (o.markTarget) row.push(o.markTarget.onlineId || o.markTarget.id, o.h);
return row;
}
updateFlights(me, players) {
const bridge = this.W.bilgewater, kept = this._keptSet;
kept.clear();
const check = row => {
if (!row.launch) return;
const [start, duration, x, y, x2, y2] = row.launch;
const gate = bridge.entries.find(g => g.x === x && g.y === y);
if (!gate) return;
let launch = this.flights.get(row.id);
if (launch?.start !== start) {
if (launch) bridge.cannonEffects.dispose(launch.effect.group);
launch = { start, effect: bridge.launchEffect(gate, { x: x2, y: y2 }) };
this.flights.set(row.id, launch);
}
kept.add(row.id);
const age = Math.max(0, Game.time - start);
bridge.cannonEffects.moveFlight(launch.effect, Math.min(1, age / duration), age, duration);
};
check(me);
for (let i = 0; i < players.length; i++) check(players[i]);
for (const [id, launch] of this.flights) if (!kept.has(id)) {
bridge.cannonEffects.dispose(launch.effect.group);
this.flights.delete(id);
}
}
updateChampionEffects(rows, alpha, dt) {
const fx = (Game.st.champ.id === _0x2d057d(0x17c) ? this.W.kit : Bots.list.find(unit => unit.champ.id === _0x2d057d(0x17c))?.kit)?.fx;
if (!fx || !rows) return;
const kept = this._keptSet;
kept.clear();
const aClamped = Math.max(0, Math.min(1, alpha));
const aPos = Math.min(1.35, alpha);
let dirtyFx = false;
const adjY = (rx, ry, rz) => Online.serverAuth ? this.W.engine.terrainHeight.actorGround(rx, rz) + (ry - GROUND_Y) : ry;
for (let i = 0; i < rows.length; i++) {
const [id, kind, mesh, tex, normal, anchorStart, x, y, z, rx, ry, rz, sx, sy, sz, opacity, color, scroll, u, v, angle, round, markId, markHeight] = rows[i];
const marked = markId && (markId === Online.id ? this.W.playerUnit :
this.units.get(markId) || this.minions.get(markId));
if (markId && (!marked?.alive || marked.networkHidden)) continue;
let effect = this.effects.get(id);
if (!effect) {
const point = this.W.from3D(x, z);
effect = fx[kind]({ ...point, mesh, tex, normal, anchorStart, round, color,
scroll: scroll ? [0, 0] : undefined, dur: 3600, netReplica: true });
if (!effect) continue;
effect.m.position.set(x, adjY(x, y, z), z);
this.effects.set(id, effect);
dirtyFx = true;
}
kept.add(id);
const m = effect.m, p = m.position;
const pr = this._prevFx.get(id);
if (pr) {
const ex = pr[6] + (x - pr[6]) * aPos;
const ez = pr[8] + (z - pr[8]) * aPos;
p.set(ex, adjY(ex, pr[7] + (y - pr[7]) * aPos, ez), ez);
m.rotation.set(lerpAngle(pr[9], rx, aClamped), lerpAngle(pr[10], ry, aClamped), lerpAngle(pr[11], rz, aClamped));
m.scale.set(pr[12] + (sx - pr[12]) * aClamped, pr[13] + (sy - pr[13]) * aClamped, pr[14] + (sz - pr[14]) * aClamped);
m.material.opacity = pr[15] + (opacity - pr[15]) * aClamped;
if (scroll && m.material.map && Number.isFinite(u) && Number.isFinite(pr[18])) {
m.material.map.offset.set(pr[18] + (u - pr[18]) * aClamped, pr[19] + (v - pr[19]) * aClamped);
}
} else {
const weight = Math.min(dt * 32, 1);
const ey = adjY(x, y, z);
p.set(p.x + (x - p.x) * weight, p.y + (ey - p.y) * weight, p.z + (z - p.z) * weight);
m.rotation.set(rx, ry, rz);
m.scale.set(sx, sy, sz);
m.material.opacity = opacity;
if (scroll && m.material.map && Number.isFinite(u)) m.material.map.offset.set(u, v);
}
m.material.color.setHex(color);
if (marked) {
p.copy(this.W.actorPosition(marked.x, marked.y));
p.y += markHeight || 0;
}
if (kind === _0x2d057d(0x1c6)) m.material.rotation = angle || 0;
}
for (const [id, e] of this.effects) if (!kept.has(id)) {
e.dead = true; e.m.visible = false; this.effects.delete(id); dirtyFx = true;
}
if (dirtyFx) fx.update(0);
}
sendEffect(fx) {
if (fx.local || (fx.type === _0x2d057d(0x1c7) && !fx.augmentKey) || !Number.isFinite(fx.x) || !Number.isFinite(fx.y)) return;
const effect = Object.fromEntries([_0x2d057d(0x1c8), 'x', 'y', _0x2d057d(0x1c9), _0x2d057d(0x1ca), _0x2d057d(0x1cb), 'r', 'w', _0x2d057d(0x1cc), _0x2d057d(0x1cd), _0x2d057d(0x1ce),
_0x2d057d(0x1cf), _0x2d057d(0x1d0), _0x2d057d(0x1d1), _0x2d057d(0x1d2), _0x2d057d(0x1d3), _0x2d057d(0x1d4), _0x2d057d(0x1d5), _0x2d057d(0x1d6), _0x2d057d(0x1d7), _0x2d057d(0x1d8), _0x2d057d(0x1d9),
_0x2d057d(0x1da), _0x2d057d(0x1db), _0x2d057d(0x1dc), ...([_0x2d057d(0x1dd), _0x2d057d(0x1b7), _0x2d057d(0x1de), _0x2d057d(0x1df)].includes(fx.type) ? [_0x2d057d(0x1e0), _0x2d057d(0x1e1), _0x2d057d(0x1e2), _0x2d057d(0x1e3), _0x2d057d(0x1e4), _0x2d057d(0x1e5)] : []), ...(fx.augmentKey ? [_0x2d057d(0x1e6)] : [])]
.filter(key => typeof fx[key] === _0x2d057d(0x180) || Number.isFinite(fx[key])).map(key => [key, fx[key]]));
if (fx.type === _0x2d057d(0x1e7)) {
for (const id of fx.recipients || []) Online.send(id, { type: _0x2d057d(0x1e8), fx: effect });
return;
}
for (const p of Online.members) if (p.id !== Online.id && this.W.visibleTo(fx, p.team)) {
Online.send(p.id, { type: _0x2d057d(0x1e8), fx: effect });
if (fx.effectId) (fx.recipients ||= []).push(p.id);
}
}
effect(fx) {
if (!fx) return;
if (fx.type === _0x2d057d(0x1e9)) {
const unit = fx.follow === Online.id ? this.W.playerUnit : this.target(fx.follow);
const origin = Number.isFinite(fx.x2) && Number.isFinite(fx.y2) ? { x: fx.x2, y: fx.y2, h: fx.height } : undefined;
this.sorakaFx.show(fx.phase, unit?.alive ? unit : { ...fx, h: fx.height }, fx.r, fx.dur, { origin, angle: fx.ang });
} else if (fx.type === _0x2d057d(0x1ea)) {
const unit = fx.follow === Online.id ? this.W.playerUnit : this.target(fx.follow);
const origin = Number.isFinite(fx.x2) && Number.isFinite(fx.y2) ? { x: fx.x2, y: fx.y2, h: fx.height } : undefined;
this.leblancFx.show(fx.phase, unit?.alive ? unit : { ...fx, h: fx.height }, fx.r, fx.dur, { origin, angle: fx.ang });
} else if (fx.type === _0x2d057d(0x1eb)) {
const unit = fx.follow === Online.id ? this.W.playerUnit : this.units.get(fx.follow) || this.target(fx.follow);
const origin = Number.isFinite(fx.x2) && Number.isFinite(fx.y2) ? { x: fx.x2, y: fx.y2 } : undefined;
this.leeSinFx.show(fx.phase, unit && (unit.alive || fx.phase === _0x2d057d(0x1ec)) ? unit : { ...fx, h: fx.height },
fx.r, fx.dur, { origin, angle: fx.ang, owner: fx.owner });
} else if (fx.type === _0x2d057d(0x1dd)) {
const unit = fx.follow === Online.id ? this.W.playerUnit : this.units.get(fx.follow) || this.target(fx.follow);
this.zedFx.show(fx.phase, fx, { ...fx, follow: unit?.alive ? unit : undefined });
} else if (fx.type === _0x2d057d(0x1b7)) {
const follow = fx.follow === Online.id ? this.W.playerUnit : this.target(fx.follow);
this.asheFx.show(fx.phase, fx, { angle: fx.angle, radius: fx.radius, duration: fx.duration, height: fx.height, follow });
} else if (fx.type === _0x2d057d(0x1de)) {
this.masterYiFx.show(fx.phase, fx, fx);
} else if (fx.type === _0x2d057d(0x1df)) {
const data = { ...fx, local: fx.owner === Online.id };
if (this.yoneFx) this.yoneFx.show(fx.phase, fx, data);
else {
this.yoneFxLoading ||= loadYoneTextures().then(maps => (this.yoneFx = new YoneFx(this.W, maps)));
const received = Game.time;
this.yoneFxLoading.then(renderer => {
if (Online.simulation === this && Game.time - received < .3) renderer.show(fx.phase, fx, data);
}).catch(() => { this.yoneFxLoading = null; });
}
} else this.W.fx(fx);
}
combatText(id, unit, damage, kind, crit, incoming = false) {
Online.send(id, { type: _0x2d057d(0x1ac), x: unit.x, y: unit.y, damage, kind, crit, incoming });
}
}
