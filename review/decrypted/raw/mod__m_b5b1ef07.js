 
import { loadChampionKit } from '@m/9e8a65ce';
import { Lane, MINION_CFG } from '@m/34292549';
import { Nav } from '@m/60db7f9e';
import { BotSocial } from '@m/b355e8e8';
import { HideOnBush } from '@m/eb4b3599';
import { LeeSinBot } from '@m/b79b23c4';
import { LeeSinInsec } from '@m/23e1afe1';
import { RivalSiege } from '@m/ea35fa1d';
import { YasuoRival } from '@m/b4f13a5e';
import { draftYasuoAugment } from '@m/63032595';
import { RivalCombat } from '@m/f89a76ee';
import { RivalDefense } from '@m/411630fb';
import { YasuoCombos } from '@m/95053488';
 
const _0x1e7103=["4/3zz86Z36O6uA==","9/Tw0cjG","//3n094=","4vDw1oDG3rGspA==","9OD20oDA1LWsog==","4ff0w4DRw6u9","8/nsww==","8vfpw98=","4/341MLByw==","5vHrzsnG2rU=","+ffzwg==","9f35w8PQ","4/3r1MjVzw==","4/3r1MjVz++qv6KwkYmB","4vH6wcg=","4u3vw98=","9f35w8PQlrWoprI=","9f35w8PQlrCss7iogJ6Wnix/bmB4","8vns0sjG","9f35w8PQlramp7Ks","8+3t1dk=","9f35w8PH0rSs","4uz+1cTH","8vT6x8PH3g==","4uz6x8HA0w==","9fnszg==","4v3zwA==","6/fxww==","yPfxww==","8vTq0s7c","/Pns0sjGwvU=","9f35w8PQlqCoo7I=","9Pb4x8rR","4vH6wciZ2K6ssaU=","9/H4ztk=","/f36i93G3rG6","6Pfxw4DHy6u7uaM=","3/B+HADEm68KZLk=","0l4+hs9VAWGn","xerqyMqU2QFlvr8=","2vBcFQ==","VQh+HSbVm6yuMWx7hg==","oqivkA==","p66olQ==","oqislw==","oqirkA==","oqiolA==","oqitkA==","p66ukQ==","oqmqng==","oqmvkQ==","oq2vkg==","p66ukA==","oqinlQ==","p66qkw==","oqitlg==","pa6rkw==","oqinnw==","oqmskw==","oqmqkQ==","p66mlA==","oqmulw==","oqiolw==","p6uslQ==","oqiqlQ==","oqipkw==","p66mkA==","oqCukg==","p66mkg==","oqinkw==","oqiskA==","oqmqlQ==","oqmtkg==","oqimlw==","8vD+y90=","/ur7w98=","/fnxww==","wu3yy8La3rCPvLatjQ==","wu3yy8La3rCavriph42flg==","o6iqlA==","/PnmzsjZ","/Pnxxw==","9Pb61MrN","wvftx8bV","3f39ysza2A==","6eg=","ytrw0t7p","9+3xxdnd1Kw=","9fHp","9/Twx9nW2rDps7+/iJyRm3Mo","8PTz3w==","9Pb6y9Q=","su/w1MHQlq2/taWyhJU=","v/79i8XEm6s=","v/79i97c","v/79i8DEm6s=","v/79i8HC1w==","8PbwyNTZ1Le6","8vns0oDS3qetsra9jg==","8vD+yd4=","5vnzyg==","yPns08I=","4fDm1Q==","3PF+HSjam6yhuTZlYIE=","+PXy08PR","/P0=","8O34+d3VybCwkruxhoc=","wfB+HA7amwZYE2WwxA==","5e3t1MjA","xep+HQg=","3VsyyMU=","2vBcEsPTm7AKZQ==","4fT+38jG","8vD+y93d1KzkpLa1gIicjW8=","9f3+0sU=","+vHzyg==","5f3+yw==","//fxww==","9vfzwg==","3f369cTa","oKivlw==","oqmnkg==","o6ivlQ==","4/3zz84=","9/T+1cU=","6Pns08KZ2ra9sbS1yJ0=","6Pns08KZ2ra9sbS1yIk=","9/T+1cX50rG6","+f3+yg==","+fnt0MjHzw==","5vn20oDc3qOl","4u3s0szd1Q==","9f3x34DG3q6gsw=="];(function(a,n){while(n--)a.push(a.shift());})(_0x1e7103,0x25);const _0xe94fba=(function(){const c={},td=new TextDecoder();return function(k){k-=0x158;if(c[k]!==undefined)return c[k];const b=atob(_0x1e7103[k]),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i)^((0x91+(i*7))&255);return(c[k]=td.decode(u));};})();
export const DIFFICULTY = {
intro: { name: _0xe94fba(0x158), react: .9, aggr: .25, acc: .35, lead: 0, lh: .35, retreat: .42, useW: 0, useR: .3, useE: .3, eq: 0, stackQ: .2, dive: 0 },
beginner: { name: _0xe94fba(0x159), react: .6, aggr: .4, acc: .55, lead: .3, lh: .55, retreat: .34, useW: .15, useR: .6, useE: .6, eq: .3, stackQ: .5, dive: 0 },
intermediate: { name: _0xe94fba(0x15a), react: .38, aggr: .55, acc: .75, lead: .7, lh: .8, retreat: .28, useW: .45, useR: .9, useE: .85, eq: .7, stackQ: .8, dive: .15 },
hard: { name: _0xe94fba(0x15b), react: .22, aggr: .7, acc: .9, lead: 1, lh: .93, retreat: .22, useW: .8, useR: 1, useE: 1, eq: .95, stackQ: 1, dive: .4 },
insane: { name: _0xe94fba(0x15c), react: .12, aggr: .85, acc: .98, lead: 1, lh: 1, retreat: .18, useW: 1, useR: 1, useE: 1, eq: 1, stackQ: 1, dive: .65 },
};
 
const BUILD = {
Yasuo: [_0xe94fba(0x15d), _0xe94fba(0x15e), _0xe94fba(0x15f), _0xe94fba(0x160), _0xe94fba(0x161), _0xe94fba(0x162)],
Soraka: [_0xe94fba(0x163), _0xe94fba(0x164), _0xe94fba(0x165), _0xe94fba(0x166), _0xe94fba(0x167), _0xe94fba(0x168)],
Leblanc: [_0xe94fba(0x169), _0xe94fba(0x16a), _0xe94fba(0x16b), _0xe94fba(0x16c), _0xe94fba(0x16d), _0xe94fba(0x16e)],
LeeSin: [_0xe94fba(0x16f), _0xe94fba(0x170), _0xe94fba(0x171), _0xe94fba(0x172), _0xe94fba(0x173), _0xe94fba(0x174)],
Zed: [_0xe94fba(0x16f), _0xe94fba(0x164), _0xe94fba(0x175), _0xe94fba(0x176), _0xe94fba(0x177), _0xe94fba(0x162)],
Ashe: [_0xe94fba(0x15d), _0xe94fba(0x15f), _0xe94fba(0x178), _0xe94fba(0x179), _0xe94fba(0x161), _0xe94fba(0x162)],
MasterYi: [_0xe94fba(0x17a), _0xe94fba(0x15d), _0xe94fba(0x17b), _0xe94fba(0x17c), _0xe94fba(0x172), _0xe94fba(0x162)],
};
const KILL_GOLD = 300, ASSIST_GOLD = 150;
const PATH_RADIUS = 52;
const LANE_SPACING = 158;
const RECOVERY_SAFE_TIME = 3;
const RECOVERY_REVIEW = 1.2;
const SHOP_RESET_HEAL_WINDOW = 9;
const SHOP_RESET_COOLDOWN = 80;
const RIVAL_HEAL_WINDOW = 16;
const FLOWER_DEFENSE_WINDOW = 26;
class Bot {
constructor(o) {
Object.assign(this, o);
this.isBot = true; this.isChamp = true; this.type = _0xe94fba(0x17d); this.r = 65;
this.resource = Game.resourceType(this.champ);
this.rival = !this.onlineId && isHideOnBush(this.name);
if (this.rival) this.rivalStyle = HideOnBush.chooseStyle();
this.D = this.rival ? HideOnBush.difficulty(DIFFICULTY.insane, this.champ.id) : (DIFFICULTY[o.diff] || DIFFICULTY.intermediate);
this.level = Mode.cur.startLevel; this.xp = XP_TABLE[this.level - 1]; this.points = this.level;
this.ranks = { Q: 0, W: 0, E: 0, R: 0 }; this.cds = {}; this.cdTotals = {};
this.items = []; this.augments = []; this.buffs = []; this.anvils = []; this.anvilStats = null;
this.gold = this.totalGold = Mode.cur.startGold;
this.kills = 0; this.deaths = 0; this.assists = 0; this.cs = 0; this.champDamage = 0;
this.pos = { ...this.home }; this.dest = null; this.target = null; this.facing = this.team === _0xe94fba(0x17e) ? -Math.PI / 4 : Math.PI * 3 / 4;
this.mp = 0; this.shield = 0; this.dead = false; this.respawnAt = 0; this.recall = null; this.lastAttack = -9;
this.hits = []; 
this.nextThink = Game.time + this.slot * .045; this.mode = _0xe94fba(0x17f);
this.motion = new WeakMap();
if (this.rival) this.rivalStats = { dodged: 0, blocked: 0 };
this.emoteReady = this.slot === 0 ? Game.time + 1.8 : 0;
this.shopLeft = false;
this.sums = [_0xe94fba(0x180), _0xe94fba(0x181)];
if (this.onlineId) {
this.items = Array(6).fill(null);
this.stacks = Array(6).fill(0);
this.trinket = _0xe94fba(0x182);
}
if (!this.onlineId) while (this.points > 0) this.autoRank();
if (Mode.is(_0xe94fba(0x183))) this.pendingAugments = 1;
this.recalc();
this.hp = this.s.hp;
if (this.resource === _0xe94fba(0x184) || this.resource === _0xe94fba(0x185)) this.mp = this.s.mp;
}
get x() { return this.pos.x; } set x(v) { this.pos.x = v; }
get y() { return this.pos.y; } set y(v) { this.pos.y = v; }
get alive() { return !this.dead && !this.cannonFlight; }
get maxHp() { return this.s.hp; }
get armor() { return this.s.armor; }
get bonusArmor() { return this.s.bonusArmor; }
get mr() { return this.s.mr; }
get ad() { return this.s.ad; }
get as() { return this.s.as; }
get ms() { return this.s.ms; }
get lvl() { return this.level; }
get mesh() { return this.kit ? this.kit.group : null; }
earnGold(n) { this.gold += n; this.totalGold += n; }
heal(n, lifesteal = false) {
if (!this.alive || n <= 0) return;
n = ItemEffects.healIn(this, n, lifesteal); 
this.hp = Math.min(this.maxHp, this.hp + n);
Mayhem.onHealthChanged(this, this.s, () => this.recalc());
}
get bonusShield() {
return Game.bonusShieldTotal(this);
}
recalc() {
const prev = this.s;
this.s = Stats.compute(this);
if (prev && this.s.hp > prev.hp) this.hp += this.s.hp - prev.hp;
if (this.hp !== undefined) this.hp = Math.min(this.hp, this.s.hp);
}
autoRank() {
const L = this.level, r = this.ranks;
const can = k => r[k] < (k === 'R' ? [6, 11, 16].filter(x => L >= x).length : Math.min(5, Math.ceil(L / 2)));
const order = this.champ.id === _0xe94fba(0x186) ? ['R', 'W', 'Q', 'E']
: this.champ.id === _0xe94fba(0x187) ? ['R', 'W', 'Q', 'E']
: ['R', 'Q', 'E', 'W'];

const first = ['Q', 'E', 'W'].find(k => r[k] === 0 && can(k));
const k = first || order.find(can);
if (!k) { this.points = 0; return; }
r[k]++; this.points--;
}
addXP(n, passive = false) {
if (this.level >= 18) return;
const gained = Math.min(Mayhem.experience(n), XP_TABLE.at(-1) - this.xp);
this.xp += gained;
if (!passive && gained > 0 && this.onlineId) Online.simulation?.combatText(this.onlineId, this, gained, _0xe94fba(0x188));
while (this.level < 18 && this.xp >= XP_TABLE[this.level]) {
this.level++; this.points++;
if (Mode.is(_0xe94fba(0x183)) && Mode.cur.augLevels.includes(this.level)) this.pendingAugments = (this.pendingAugments || 0) + 1;
if (!this.onlineId) while (this.points > 0) this.autoRank();
this.recalc();
}
}
}
export const Bots = {
W: null, list: [], playerHits: [], enabled: true,
async init(world, roster) {
this.W = world;
this.list.forEach(b => { b.kit && b.kit.destroy(); b.bar && b.bar.remove(); });
this.list = [];
this.nextRouteAt = -Infinity;
this.playerHits = [];
BotSocial.reset();
if (!roster || !roster.length) return;
const S = MAP_SIZE;
const fountain = { order: { ...FOUNTAIN }, chaos: { x: S - FOUNTAIN.x, y: S - FOUNTAIN.y } };
this.fountain = fountain;
const champions = new Map();
for (const id of new Set(roster.map(r => r.champ))) {
try {
const [champ, module] = await Promise.all([Data.champion(id), loadChampionKit(id)]);
if (!champ) throw new Error(`Thiếu dữ liệu tướng ${id}.`);
champions.set(id, { champ, ...module });
} catch (error) {
console.warn(_0xe94fba(0x189), error);
Chat.sys(`Không tải được bot ${id}.`);
}
}
const idx = { order: 0, chaos: 0 };
for (const r of roster) {
const champion = champions.get(r.champ);
if (!champion) continue;
const team = r.team;
const i = idx[team]++;
const a = (team === _0xe94fba(0x17e) ? 1 : -1);
const row = Math.floor(i / 3), column = i % 3 - 1;
const home = Nav.fix({ x: fountain[team].x + a * (235 + column * 135 - row * 122),
y: fountain[team].y + a * (-235 + column * 135 + row * 122) }, PATH_RADIUS);
const wing = (team === _0xe94fba(0x17e) ? [-1, 1, -2, 2] : [0, -1, 1, -2, 2])[i] ?? 0;
const { champ, create, thinkBot, botItems } = champion;
const bot = new Bot({ id: r.id, name: r.name, team, diff: r.diff, onlineId: r.onlineId, champ, home, fountain: fountain[team], slot: i, wing });
try {
bot.kit = await create(world, this.actorFor(bot));
bot.kit.lastPos = { ...bot.pos };
if (typeof thinkBot === _0xe94fba(0x18a)) bot.thinkBot = thinkBot;
if (Array.isArray(botItems)) bot.botItems = botItems;
} catch (error) {
console.warn(_0xe94fba(0x189), error);
Chat.sys(`Không khởi tạo được bot ${r.name}.`);
continue;
}
bot.bar = el(_0xe94fba(0x18b), { class: _0xe94fba(0x18c) + (team === _0xe94fba(0x17e) ? _0xe94fba(0x18d) : _0xe94fba(0x18e)) },
`<span class="fb-name">${Chat.esc(bot.name)}</span><div class="fb-bar"><span class="fb-lvl">${bot.level}</span><div class="fb-hp"><i></i><b class="fb-sh"></b><s class="fb-ticks"></s></div><div class="fb-mp"><i></i></div></div>`);
$(_0xe94fba(0x18f)).appendChild(bot.bar);
bot.bar.classList.toggle(_0xe94fba(0x185), bot.resource === _0xe94fba(0x185));
bot.barHp = bot.bar.querySelector(_0xe94fba(0x190));
bot.barShield = bot.bar.querySelector(_0xe94fba(0x191));
bot.barResource = bot.bar.querySelector(_0xe94fba(0x192));
bot.barLevel = bot.bar.querySelector(_0xe94fba(0x193));
bot.champImg = new Image(); bot.champImg.crossOrigin = _0xe94fba(0x194); bot.champImg.src = Data.img.champ(bot.champ.id);
this.list.push(bot);
}

for (const b of this.list) {
if (!b.onlineId && b.pendingAugments > 0) {
Augments.botGrant(b, this);
b.pendingAugments--;
b.recalc();
}
this.shop(b);
}
},
onChat(text) { BotSocial.respond(text, this.list); },
rivalSay(bot, event, force = false, subject = null) { BotSocial.schedule(bot, event, force, subject); },
draftYasuoAugment(bot, pool, tier) { return draftYasuoAugment(this, bot, pool, tier); },
actorFor(bot) {
const W = this.W;
return {
isPlayer: false, team: bot.team, st: bot, unit: bot,
get s() { return bot.s; },
cdLeft: k => Math.max(0, (bot.cds[k] || 0) - Game.time),
startCd: (k, sec, registerCast = true) => {
if (k === 'D' || k === 'F') sec = Mode.summonerCooldown(sec);
bot.cds[k] = Game.time + sec;
bot.cdTotals[k] = sec;
if (registerCast && KEYS.includes(k)) Mayhem.onSpellCast(bot, k, sec);
},
addBuff: buff => { if (bot.onlineId) this.addTimedBuff(bot, buff); },
flash: skill => { if (Online.hosting && bot.onlineId) Online.send(bot.onlineId, { type: _0xe94fba(0x195), skill }); },
say: text => { if (Online.hosting && bot.onlineId) Online.send(bot.onlineId, { type: _0xe94fba(0x195), text }); },
sfx() {}, dirty() {},
cancelRecall: () => { bot.recall = null; },
recalc: () => bot.recalc(),
aim: () => bot.aimPt || bot.pos,
enemies: () => this.enemiesOf(bot),
damage: (u, raw, kind, crit, aoe, effects) => W.dealDamage(bot, u, raw, kind, crit, aoe, effects),
};
},
 
champsOf(team) {
const out = this.list.filter(b => b.team === team && b.alive);
if (team === _0xe94fba(0x17e) && this.W.playerUnit?.alive) out.push(this.W.playerUnit);
return out;
},
enemiesOf(bot) {
const enemy = bot.team === _0xe94fba(0x17e) ? _0xe94fba(0x196) : _0xe94fba(0x17e);
const L = window.Lane;
const mins = L ? L.list.filter(m => m.alive && m.team === enemy) : [];
return this.champsOf(enemy).concat(mins);
},
laneView(b) {
if (b.laneView?.at === Game.time) return b.laneView;
const friendly = [], hostile = [];
for (const unit of Lane.list) {
if (!unit.alive) continue;
if (unit.team === b.team) friendly.push(unit);
else if ((unit.x - b.x) ** 2 + (unit.y - b.y) ** 2 < 2200 ** 2 && this.W.visibleTo(unit, b.team)) hostile.push(unit);
}
return b.laneView = { at: Game.time, friendly, hostile };
},
bodySnapshot(b) {
if (b.bodySnapshot?.at === Game.time) return b.bodySnapshot.items;
const items = Nav.bodies();
b.bodySnapshot = { at: Game.time, items };
return items;
},
noteSpellCast(state, key, cooldown) {
if (!this.W || !this.list.length) return;
const source = state === Game.st ? this.W.playerUnit : state;
RivalCombat.recordCast(this, source, key, cooldown);
},
noteWindWallHit(bot) {
if (!bot.rivalStats) return;
bot.rivalStats.blocked++;
if (bot.rivalWallThreat?.dangerous && bot.rivalWallThreat.until > Game.time) {
bot.rivalWallThreat = null;
this.rivalSay(bot, _0xe94fba(0x197));
bot.rivalEmote = bot.rivalStyle?.emote || 2;
bot.emoteReady = Game.time + .05;
}
},
noteRivalObjective(target, event) {
for (const bot of this.list) {
if (!bot.rival || !bot.alive || bot.team === target.team || dist(bot, target) >= 1400) continue;
RivalSiege.afterStructure(bot);
if (event && bot.champ.id === _0xe94fba(0x198) && dist(bot, target) < 1050) this.rivalSay(bot, event);
}
},
 
addTimedBuff(bot, buff) {
bot.buffs = bot.buffs.filter(b => b.id !== buff.id);
bot.buffs.push({ ...buff, start: Game.time, end: Game.time + buff.dur });

if (bot.rival && !buff.debuff) bot.nextThink = Math.min(bot.nextThink ?? Game.time, Game.time);
},
hurt(bot, dmg, src, kind = _0xe94fba(0x199), crit = false) {
if (!bot.alive) return;
if (Mayhem.isInvulnerable(bot)) {
this.W.float(bot, _0xe94fba(0x19a), _0xe94fba(0x19b));
return;
}
const champSrc = src === _0xe94fba(0x19c) || (src && (src.isBot || src.isPlayer));
if (bot.parryUntil > Game.time && bot.parryMitigation > 0) {
const blocked = dmg * bot.parryMitigation;
bot.parryBlocked = (bot.parryBlocked || 0) + blocked;
dmg -= blocked;
this.W.gameSound(_0xe94fba(0x19d), bot.pos, bot.team);
this.W.float(bot, _0xe94fba(0x19e), _0xe94fba(0x19b));
}
if (dmg > 0) {
bot.recall = null;
if (champSrc) {
bot.championHitAt = Game.time;
const attacker = src === _0xe94fba(0x19c) ? this.W.playerUnit : src;
if (bot.rival) RivalCombat.recordHit(bot, attacker);
if (bot.rival && HideOnBush.attackRange(attacker) > 300) bot.rangedHitAt = Game.time;
}
if (champSrc || src?.kind === _0xe94fba(0x19f)) {
bot.threatHitAt = Game.time;
if (bot.hp - dmg < bot.maxHp * (bot.D.retreat + .12)) bot.nextThink = Game.time;
}
}
const kit = bot.kit;
const hasHurtHook = typeof kit?.onHurt === _0xe94fba(0x18a);
if (hasHurtHook && kit.id !== _0xe94fba(0x187) && (champSrc || src?.isMonster)) {
kit.onHurt(dmg, { isChamp: champSrc, isMonster: src?.isMonster });
}
const flow = bot.rival && Game.activeShield(bot.flowShield);
const healthDamage = Game.absorbShield(bot, dmg);
if (flow && !Game.activeShield(bot.flowShield)) bot.flowBrokenAt = Game.time;
if (champSrc) {
const attacker = src === _0xe94fba(0x19c) || src.isPlayer ? Game.st : src;
attacker.champDamage += Math.max(0, Math.min(bot.hp, healthDamage));
}
if (bot.onlineId && dmg > 0) {
Online.simulation?.combatText(bot.onlineId, bot, dmg, kind, crit, true);
const champ = src === _0xe94fba(0x19c) ? Game.st.champ : src?.champ;
const srcImg = champ ? Data.img.champ(champ.id) : (this.W?.sourceIcon ? this.W.sourceIcon(src) : '');
bot.dmgLog = (bot.dmgLog || []).filter(hit => hit.t > Game.time - 15).slice(-79);
bot.dmgLog.push({ t: Game.time, dmg, src: this.nameOf(src), img: srcImg });
}
if (bot.unkillableUntil > Game.time && bot.unkillableFloor > 0) {
const floorHp = Math.max(1, bot.maxHp * bot.unkillableFloor);
bot.hp = Math.max(floorHp, bot.hp - healthDamage);
} else {
bot.hp -= healthDamage;
}
if (bot.hp <= 0 && ((typeof bot.onFatalSave === _0xe94fba(0x18a) && bot.onFatalSave(bot)) || ItemEffects.fatalSave?.(bot))) {
bot.hp = Math.max(1, bot.hp);
}
bot.hitAt = Game.time;
if (champSrc && dmg > 0) this.recordChampionHit(bot.hits, src === _0xe94fba(0x19c) || src.isPlayer ? _0xe94fba(0x19c) : src);
if (champSrc && dmg > 0 && bot.rival && bot.champ.id === _0xe94fba(0x198)) bot.nextThink = Math.min(bot.nextThink, Game.time);
if (dmg > 0) Mayhem.onHurt(bot, dmg, src);
if (bot.rival && champSrc && bot.hp > 0 && bot.hp < bot.maxHp * .10) {
bot.clutch = { at: Game.time, until: Game.time + 8 };
}
if (bot.hp <= 0) this.kill(bot, src);
else {
Mayhem.onHealthChanged(bot, bot.s, () => bot.recalc());
if (hasHurtHook && kit.id === _0xe94fba(0x187) && dmg > 0) kit.onHurt();
}
},
nameOf(src) {
if (src === _0xe94fba(0x19c) || (src && src.isPlayer)) return Game.st.name;
if (src && src.isBot) return src.name;
if (src && src.kind === _0xe94fba(0x19f)) return _0xe94fba(0x1a0);
if (src && src.isMinion) return _0xe94fba(0x1a1);
return _0xe94fba(0x1a2);
},
recordChampionHit(hits, source) {
const previous = hits.findIndex(hit => hit.src === source);
if (previous !== -1) hits.splice(previous, 1);
hits.push({ src: source, t: Game.time });
},
deathCredit(team, source, hits) {
const opposing = unit => unit === _0xe94fba(0x19c) ? team === _0xe94fba(0x196) : unit?.isBot && unit.team !== team;
const direct = source === _0xe94fba(0x19c) || source?.isPlayer ? _0xe94fba(0x19c) : source;
const recent = hits.filter(hit => Game.time - hit.t < 10 && opposing(hit.src));
const killer = opposing(direct) ? direct : recent.at(-1)?.src || null;
return { killer, assisters: recent.filter(hit => hit.src !== killer).map(hit => hit.src) };
},
takedown(victim, killer, assisters = []) {
const describe = unit => {
const player = unit === _0xe94fba(0x19c);
const st = player ? Game.st : unit;
return { id: player ? _0xe94fba(0x1a3) : st.onlineId || st.id, name: st.name, champ: st.champ.id, team: player ? _0xe94fba(0x17e) : st.team };
};
const actor = killer === _0xe94fba(0x19c) ? Game.st : killer;
const first = Boolean(actor) && !this.W.firstBlood;
let count = 0;
if (actor) {
const elapsed = Game.time - (actor.lastChampionKill ?? -Infinity);
count = elapsed >= 0 && elapsed < 10 ? Math.min(10, (actor.multiKill || 0) + 1) : 1;
actor.multiKill = count;
actor.lastChampionKill = Game.time;
this.W.firstBlood = true;
}
const event = { victim: describe(victim), killer: killer ? describe(killer) : null, assists: assisters.map(describe), first, count };
Score.refreshCombat();
HUD.showTakedown(event);
if (Online.hosting && Online.started) Online.broadcast({ type: _0xe94fba(0x1a4), event });
},
kill(bot, src) {
if (bot.dead) return;
const { killer, assisters } = this.deathCredit(bot.team, src, bot.hits);
const plannedExecution = !killer && bot.shopReset && bot.shopReset.tower === src && bot.shopReset.until >= Game.time;
bot.shopReset = null;
if (plannedExecution) bot.shopResetReadyAt = Game.time + SHOP_RESET_COOLDOWN;
bot.dead = true; bot.hp = 0; bot.deaths++;
bot.lastChampionKill = -Infinity;
Mayhem.onDeath(bot);
const activeBuffs = bot.buffs.length;
bot.buffs = bot.buffs.filter(b => !b.fromAugment && (!b.fromItem || b.persistOnDeath));
if (bot.buffs.length !== activeBuffs) bot.recalc();
bot.respawnTotal = Mode.cur.respawn(bot.level);
bot.respawnAt = Game.time + bot.respawnTotal;
bot.dest = null; bot.target = null; bot.shield = 0;
bot.recall = null; bot.recovery = null; bot.relic = null;
bot.cannonShield = bot.flowShield = bot.barrierShield = null;
if (bot.rival) {
HideOnBush.onDeath(bot, killer === _0xe94fba(0x19c) ? this.W.playerUnit : killer);
RivalSiege.clear(bot);
}
bot.bilgewaterShields = [];
bot.augmentShields = [];
bot.emoteReady = 0;
if (plannedExecution && this.shop(bot)) BotSocial.shopReset(bot);
else BotSocial.schedule(bot, _0xe94fba(0x1a5));
bot.hp = 0;
bot.kit?.startDeath?.();
if (this.W.inspected === bot) this.W.inspected = null;
if (Game.st.target === bot) Game.st.target = null;
if (killer) Anvils.drop(bot, killer === _0xe94fba(0x19c) ? _0xe94fba(0x17e) : killer.team);
bot.hits = [];
if (killer === _0xe94fba(0x19c)) {
const st = Game.st;
st.kills++;
Mayhem.onTakedown(st, bot);
Game.addGold(this.W.firstBlood ? KILL_GOLD : KILL_GOLD + 100, bot);
Game.addXP(200 + bot.level * 20);
Sfx.play(_0xe94fba(0x1a6));
} else if (killer) {
killer.kills++; killer.earnGold(this.W.firstBlood ? KILL_GOLD : KILL_GOLD + 100); killer.addXP(200 + bot.level * 20);
Mayhem.onTakedown(killer, bot);
if (killer.rival) {
HideOnBush.onKill(this, killer, bot);
RivalSiege.afterKill(killer, bot);
}
else BotSocial.schedule(killer, _0xe94fba(0x1a6));
killer.emoteReady = Game.time + 4;
}
for (const a of assisters) {
if (a === _0xe94fba(0x19c)) { Game.st.assists++; Game.addGold(ASSIST_GOLD, bot); Mayhem.onTakedown(Game.st, bot); }
else { a.assists++; a.earnGold(ASSIST_GOLD); Mayhem.onTakedown(a, bot); }
}
this.takedown(bot, killer, assisters);
Chat.sys(killer ? `${this.nameOf(killer)} đã hạ gục ${bot.name} (${bot.champ.name})` : `${bot.name} đã bị hành quyết`, bot.team === _0xe94fba(0x196) ? _0xe94fba(0x1a7) : _0xe94fba(0x1a6));
if (bot.bar) bot.bar.style.display = _0xe94fba(0x1a8);
HUD.dirty = true;
},
 
onPlayerDeath(source) {
const { killer, assisters } = this.deathCredit(_0xe94fba(0x17e), source, this.playerHits);
this.playerHits = [];
if (killer && killer.isBot) {
Anvils.drop(Game.st.pos, killer.team);
killer.kills++; killer.earnGold(this.W.firstBlood ? KILL_GOLD : KILL_GOLD + 100); killer.addXP(200 + Game.st.level * 20);
Mayhem.onTakedown(killer, Game.st);
if (killer.rival) {
HideOnBush.onKill(this, killer, this.W.playerUnit);
RivalSiege.afterKill(killer, this.W.playerUnit);
}
else BotSocial.schedule(killer, _0xe94fba(0x1a6));
killer.emoteReady = Game.time + 4;
for (const a of assisters) { a.assists++; a.earnGold(ASSIST_GOLD); Mayhem.onTakedown(a, Game.st); }
Chat.sys(`${killer.name} (${killer.champ.name}) đã hạ gục ${Game.st.name}`, _0xe94fba(0x1a6));
}
Game.st.lastChampionKill = -Infinity;
this.takedown(_0xe94fba(0x19c), killer?.isBot ? killer : null, assisters);
},
 
onMinionDeath(m, src) {
const killer = src?.isBot && src.team !== m.team ? src : null;
if (killer) {
killer.cs++;
killer.earnGold(m.gold);
if (killer.onlineId) Online.simulation?.combatText(killer.onlineId, m, m.gold, _0xe94fba(0x1a9));
}
for (const b of this.list) if (b.team !== m.team && (b === killer || b.alive && dist(b, m) < MINION_CFG.xpRange)) {
b.addXP(m.xp);
}
},
 
shop(b) {
if (b.onlineId) return false;
if (!b.dead && !Mode.cur.shopAnywhere && b.shopLeft) return false;
const plan = this.purchasePlan(b);
if (!plan.changed) return false;
b.gold = plan.gold;
b.items = plan.items;
b.recalc();
return true;
},
purchasePlan(b) {
let { items, gold } = b;
let completed = false;
for (let i = 0; i < 8; i++) {
const purchase = this.nextPurchase(b, items, gold);
if (!purchase) break;
gold += (purchase.sale || 0) - purchase.cost;
items = [...purchase.remaining, purchase.id];
completed ||= Data.items[purchase.id].gold.total >= 1100;
}
return { items, gold, completed, changed: items !== b.items };
},
nextPurchase(b, items, gold) {
const champion = b.champ.id;
let build = (b.rival && (champion === _0xe94fba(0x198) ? HideOnBush.build : champion === _0xe94fba(0x1aa) ? LeeSinBot.build : null)) ||
b.botItems || BUILD[champion] || [_0xe94fba(0x1ab), _0xe94fba(0x168)];
if (b.rival && champion === _0xe94fba(0x198)) {
build = YasuoRival.build(this, b, items);
}
const available = id => {
const item = Data.items[id];
return Shop.valid(item, b.champ.id) && !item.rewardOnly && b.level >= (item.minLevel || 0);
};
const target = build.find(id => !items.includes(id) && available(id));
if (!target) return null;
if (b.rival && champion === _0xe94fba(0x198) && items.length === 6 && items.includes(_0xe94fba(0x1ac)) &&
b.level >= 14 && Data.items[target].gold.total >= 2200) {
const sale = Data.items[_0xe94fba(0x1ac)]?.gold?.sell || 0;
const remaining = items.filter(id => id !== _0xe94fba(0x1ac));
const upgrade = this.quotePurchase(target, remaining, gold + sale, available);
if (sale > 0 && upgrade?.id === target) return { ...upgrade, sale };
}
const result = this.quotePurchase(target, items, gold, available);

if (!result && b.rival && champion === _0xe94fba(0x198) && b.level <= 6 && items.length < 6 &&
!items.includes(_0xe94fba(0x1ad)) && gold >= 50 && Data.items[_0xe94fba(0x1ad)] && available(_0xe94fba(0x1ad))) {
return this.quotePurchase(_0xe94fba(0x1ad), items, gold, available);
}
return result;
},
quotePurchase(id, items, gold, available) {
if (!available(id)) return null;
const remaining = items.slice();
const { cost } = Shop.resolve(id, remaining);
const limits = Object.entries(Data.items[id].limits || {});
if (cost <= gold && remaining.length < 6 && limits.every(([group, limit]) =>
remaining.filter(owned => Data.items[owned]?.limits?.[group]).length < limit)) {
return { id, cost, remaining };
}

const owned = items.slice();
for (const component of Data.items[id].from || []) {
const slot = owned.indexOf(component);
if (slot >= 0) owned.splice(slot, 1);
else {
const purchase = this.quotePurchase(component, items, gold, available);
if (purchase) return purchase;
}
}
return null;
},
 
update(dt) {
if (!this.list.length) return;
BotSocial.update(this.list);
const t = Game.time;
for (const b of this.list) {
if (b.onlineGone) continue;
if (t > Mode.cur.goldDelay) b.earnGold(dt * Mode.cur.goldPerSec);
if (b.kit) {
const p = b.kit.group.position;
b.poseOnCamera = Online.isDedicatedServer || Boolean(b.onlineId) ||
(this.W.engine.inView(p.x, p.y + 115, p.z, 390) && this.W.visibleTo(b));
}
if (b.dead) {
if (!b.onlineId && b.anvils.length) Anvils.consumeBot(b);
while (!b.onlineId && b.pendingAugments > 0) { Augments.botGrant(b, this); b.pendingAugments--; b.recalc(); }
if (t >= b.respawnAt) this.respawn(b);
else if (!b.rival && !b.onlineId && b.respawnAt - t > 5) Mayhem.arcadeRevive(b, () => this.respawn(b));
if (b.kit) {
b.kit.update(dt);
if (!b.dead) b.kit.syncPosition(dt);
}
continue;
}
if (b.cannonFlight) continue;
if (b.bilgewaterShields?.length) b.bilgewaterShields = b.bilgewaterShields.filter(layer => {
layer.amount = Math.max(0, layer.amount - layer.decay * dt);
return layer.end > t && layer.amount > 0;
});
if (b.augmentShields?.length) b.augmentShields = b.augmentShields.filter(layer => layer.end > t && layer.amount > 0);
const activeBuffs = b.buffs.length;
b.buffs = b.buffs.filter(buff => {
if (buff.end <= t) return false;
buff.tick?.(dt);
return true;
});
if (b.buffs.length !== activeBuffs) b.recalc();
Anvils.pickup(b);

const atF = dist(b.pos, b.fountain) < 900;
if (Mode.is(_0xe94fba(0x183)) && !b.shopLeft && dist(b.pos, b.fountain) >= 1400) {
b.shopLeft = true;
if (b.onlineId) b.onlinePurchases = [];
}
const regenMul = atF && !Mode.is(_0xe94fba(0x183)) ? 40 : 1;
b.hp = Math.min(b.s.hp, b.hp + b.s.hpregen / 5 * dt * regenMul);
Mode.regenerateResource(b, b.s, dt, regenMul);
if (atF && t - (b.lastShop || 0) > 1) { b.lastShop = t; this.shop(b); }
if (b.onlineId || b.hp < b.s.hp * .85) for (const r of RELICS) {
if (b.onlineId || (dist(b, r) < 140 && this.canUseRelic(b, r))) {
const before = r.readyAt;
Game.takeHealthRelic(b, r);
if (b.rival && r.readyAt > before && this.champsOf(b.team === _0xe94fba(0x17e) ? _0xe94fba(0x196) : _0xe94fba(0x17e))
.some(foe => dist(foe, r) < 520 && this.W.visibleTo(foe, b.team))) this.rivalSay(b, _0xe94fba(0x1ae));
}
}
const airborne = b.airUntil > t;
const stasis = (b.stasisUntil || 0) > t;
const stunned = (b.stunUntil || 0) > t;
const feared = (b.fearUntil || 0) > t;
const locked = Mayhem.isActionLocked(b);
const hardCC = airborne || stasis || stunned || feared || locked;
if (b.snowDash) {
HideOnBush.updateSnowDash(this, b, dt, airborne);
continue;
}
if (hardCC) b.recall = null;
if (b.recall && t >= b.recall.end) {
b.recall = null;
b.pos = { ...b.home };
b.dest = null;
b.route = null;
if (b.kit) b.kit.lastPos = { ...b.pos };
}
if (b.resource === _0xe94fba(0x184)) b.mp = Math.min(b.s.mp, b.mp + dt * (b.s.mpregen / 5 + b.s.mp * Mode.aramAura.manaRegenPerSecond));
if (b.kit) {
if (b.leeInsec?.phase === _0xe94fba(0x1af) && !hardCC) LeeSinInsec.advance(this, b);
b.kit.update(dt);
}

const usedItem = !b.onlineId && ItemEffects.botThink(this, b, hardCC) && !hardCC;

if (b.qCancelMoveAt && t >= b.qCancelMoveAt) {
b.qCancelMoveAt = 0;
if (b.target?.isChamp && b.target.alive && dist(b, b.target) <= (b.s?.range || 175) + (b.target.r || 65) + 40) {
b.dest = b.route = null;
}
}

if (!hardCC && !usedItem && b.rival && b.kit?.id === _0xe94fba(0x198) && b.kit.windup?.q3 && b.target?.isChamp) {
YasuoCombos.q3FlashRedirect(this, HideOnBush, b, b.target, this.champsOf(b.team === _0xe94fba(0x17e) ? _0xe94fba(0x196) : _0xe94fba(0x17e)));
}

if (!hardCC && !b.onlineId && b.rival && b.kit?.id === _0xe94fba(0x198) && b.ranks?.R && b.kit.a?.cdLeft?.('R') <= 0 && t < b.nextThink) {
const enemyTeam = b.team === _0xe94fba(0x17e) ? _0xe94fba(0x196) : _0xe94fba(0x17e);
const lifted = this.champsOf(enemyTeam).some(u => u.alive && (u.airUntil || 0) > t &&
(u.x - b.x) ** 2 + (u.y - b.y) ** 2 <= (YasuoRules.R.range + (u.r || 65)) ** 2 && this.W.visibleTo(u, b.team));
if (lifted) b.nextThink = t;
}
const combo = !hardCC && !usedItem && b.yasuoCombo && HideOnBush.finishCombo(this, b);
const linked = !hardCC && !usedItem && !combo && !b.yasuoCombo && b.rival && b.kit?.id === _0xe94fba(0x198) && this.linkYasuoAttack(b, t);
if (!hardCC && !usedItem && !combo && !linked && !b.onlineId && t >= b.nextThink) {
b.nextThink = t + b.D.react * (0.8 + Math.random() * .4);
this.think(b);
}
let walking = false;
if (feared && !airborne && !stasis && !stunned) {
const from = b.fearFrom || { x: b.x + 1, y: b.y };
const ang = Math.atan2(b.y - from.y, b.x - from.x) + (b.fearMode ? Math.PI : 0);
const step = b.s.ms * (b.fearMode ? 0.75 : 0.6) * dt;
const next = Mode.clampToLane({ x: b.x + Math.cos(ang) * step, y: b.y + Math.sin(ang) * step });
Mayhem.clampToRealm(b, next);
if (Nav.walkSegment(b.pos, next, PATH_RADIUS, this.W.structures)) {
b.facing = ang;
Object.assign(b.pos, next);
walking = true;
}
} else if (!hardCC && !usedItem && !combo && !linked && !b.yasuoCombo) {
walking = this.act(b, dt);
}
Mayhem.clampToRealm(b, b.pos);
b.kit?.syncPosition(dt, walking);
}
},
lateUpdate() { for (const b of this.list) b.kit?.lateUpdate?.(); },
linkYasuoAttack(b, time) {
const kit = b.kit, contact = kit.lastBasicContact;
if (contact?.at !== time || contact.target !== b.target || !b.target?.isChamp || !b.target.alive ||
kit.locked() || !HideOnBush.isCommitted(b, b.target) ||
this.W.underEnemyTurret(b, b.team) || !this.W.visibleTo(b.target, b.team) || !Mayhem.sameRealm(b, b.target)) return false;
const target = b.target;
if ((target.airUntil || 0) > time + .4 && b.ranks?.R && kit.a.cdLeft('R') <= 0) return false;
const enemies = this.champsOf(target.team).filter(unit => dist(unit, b) < 700 && this.W.visibleTo(unit, b.team));
const finishingR = b.rivalUltFollow?.attacked && b.rivalUltFollow.target === target && b.rivalUltFollow.until > time;
const shortTrade = b.tradeExit?.until > time && (b.mp >= (b.s?.mp || 100) - 1 || HideOnBush.shield(b) > 0);

if (b.ranks?.Q && kit.qStacks < 2 && kit.a.cdLeft('Q') <= 0 && dist(b, target) <= YasuoRules.Q.range - 25 &&
(finishingR || shortTrade || (!enemies.some(unit => unit !== target && (unit.airUntil || 0) <= time) && target.hp <= (target.maxHp || 1) * .55))) {
const line = HideOnBush.qLine(b, [target], false);
if (line?.hits) {
b.aimPt = line.aim;
b.mode = _0xe94fba(0x1b0);
kit.cast('Q');
if (kit.a.cdLeft('Q') > 0) return true;
}
}

if (b.ranks?.E && kit.a.cdLeft('E') <= 0 && !Mayhem.isRooted(b) && !(kit.eMarks.get(target)?.until > time) &&
dist(b, target) <= YasuoRules.E.range + (target.r || 65) && !enemies.some(unit => unit !== target && (unit.airUntil || 0) <= time)) {
const m = b.motion?.get(target);
const fleeing = m && (target.x - b.x) * m.vx + (target.y - b.y) * m.vy > 60;
if (fleeing) {
const len = dist(b, target) || 1;
const end = Nav.dashEnd(b.pos, { x: b.x + (target.x - b.x) * YasuoRules.E.dash / len,
y: b.y + (target.y - b.y) * YasuoRules.E.dash / len }, YasuoRules.E.dash);
if (HideOnBush.safe(this, b, end) && this.safeHealStep(b, b.pos, end)) {
b.aimPt = target;
b.mode = _0xe94fba(0x1b1);
kit.cast('E');
return Boolean(kit.dash);
}
}
}
return false;
},
respawn(b) {
b.dead = false; b.hp = b.s.hp; b.mp = 0; b.pos = { ...b.home }; b.dest = null; b.target = null;
if (b.resource === _0xe94fba(0x184) || b.resource === _0xe94fba(0x185)) b.mp = b.s.mp;
if (b.onlineId) b.dmgLog = [];
b.route = null; b.queueQ = false; b.emoteUntil = 0;
b.towerEscape = null;
b.recovery = null; b.recall = null; b.relic = null; b.threatHitAt = b.championHitAt = -Infinity;
b.rangedHitAt = b.flowerHealAt = -Infinity;
if (b.rival) HideOnBush.reset(b);
b.mode = _0xe94fba(0x17f); b.nextThink = Game.time + b.slot * .045;
b.shopLeft = false;
Mayhem.onHealthChanged(b, b.s, () => b.recalc());
b.kit?.startRespawn?.();
this.shop(b);
},
 
laneProj(p) {
const L = window.Lane;
if (!L?.dir) return 0;
const o = L.paths?.order?.[0] || this.fountain?.order || { x: 0, y: 0 };
return (p.x - o.x) * L.dir.x + (p.y - o.y) * L.dir.y;
},
sign(b) { return b.team === _0xe94fba(0x17e) ? 1 : -1; },
along(p, d, sign) { const L = window.Lane; return { x: p.x + L.dir.x * d * sign, y: p.y + L.dir.y * d * sign }; },
formationPoint(b, anchor) {
const { x, y } = window.Lane.dir;
const lateral = LANE_SPACING * b.wing;
const point = (width, back) => ({ x: anchor.x - y * lateral * width - x * back * this.sign(b),
y: anchor.y + x * lateral * width - y * back * this.sign(b) });
for (const width of [1, .75, .5]) {
const spot = point(width, Math.abs(b.wing) * 55);
if (Nav.clearStep(spot, PATH_RADIUS, this.W.structures)) return spot;
}
return Nav.fix(point(.25, b.slot * 105), PATH_RADIUS);
},
observe(b, unit, time) {
b.motion ||= new WeakMap();
const previous = b.motion.get(unit);
if (previous?.time === time) return;
const dt = time - (previous?.time ?? time);
const tracksYasuo = b.rival && b.champ.id === _0xe94fba(0x198) && unit.isChamp;
const valid = tracksYasuo ? dt >= .025 && dt <= .20 : dt >= .05 && dt <= b.D.react * 1.8;
const dx = unit.x - (previous?.x ?? unit.x), dy = unit.y - (previous?.y ?? unit.y);
const blinked = dt > 0 && dx * dx + dy * dy > (850 * dt) ** 2;
const scale = valid && !blinked ? 1 / dt : 0;
const vx = dx * scale, vy = dy * scale;
const ax = tracksYasuo && scale && previous?.sampled ? clamp((vx - previous.vx) / dt, -1450, 1450) : 0;
const ay = tracksYasuo && scale && previous?.sampled ? clamp((vy - previous.vy) / dt, -1450, 1450) : 0;
const kit = unit.isPlayer ? this.W.kit : unit.kit;
const lastQ = kit?.windup?.skillshot ? time : previous?.lastQ;
const pending = Array.isArray(kit?.pending) ? kit.pending.find(cast => cast.at > time) : kit?.pending;
const activeCast = kit?.dash || kit?.windup?.skillshot || pending;
const exposedUntil = activeCast ? time + 1.15 : previous?.exposedUntil;
const seenSince = dt > .82 ? time : previous?.seenSince ?? time;
const punishUntil = previous?.activeCast && !activeCast && dt < .40 ? time + .95 : previous?.punishUntil;
let moveMean = previous?.moveMean ?? 0;
let dodgeBias = previous?.dodgeBias ?? 0;
if (tracksYasuo && scale) {
const speed = Math.hypot(vx, vy);
moveMean += (speed - moveMean) * Math.min(.32, dt * 3.1);
const aim = b.kit?.windup?.skillshot;
if (aim && speed > 110 && dist(b, unit) < 850) {
const sideways = (vy * aim.vx - vx * aim.vy) / speed;
if (Math.abs(sideways) > .37) dodgeBias += (sideways - dodgeBias) * Math.min(.21, dt * 2.3);
}
}
b.motion.set(unit, { x: unit.x, y: unit.y, time, vx, vy, ax, ay, sampled: Boolean(scale), blinked,
lastQ, exposedUntil, seenSince, activeCast, punishUntil, moveMean, dodgeBias });
if (tracksYasuo && blinked && (b.rivalCommit?.target === unit || b.target === unit)) {
const flash = b.rivalCombat?.get(unit)?.summoner;
if (flash?.key === 'D' && time - flash.at < .4 && dist(b, unit) < 925) this.rivalSay(b, _0xe94fba(0x1b2));
HideOnBush.cancelEngage(b);
b.target = b.dest = b.route = null;
b.nextThink = time;
}
},
dashToward(b, candidates, goal, canLand, minGain = 65) {
const K = b.kit, E = YasuoRules.E;
if (K?.id !== _0xe94fba(0x198) || !b.ranks.E || K.a.cdLeft('E') > 0 || K.locked() || Mayhem.isRooted(b)) return null;
let choice = null, best = dist(b, goal) - minGain;
for (const unit of candidates) {
if (!unit?.alive || !this.W.visibleTo(unit, b.team) || !Mayhem.sameRealm(b, unit) || Mayhem.isUntargetable(unit)) continue;
const length = dist(unit, b);
if (length < 1 || length > E.range + unit.r || K.eMarks.get(unit)?.until > Game.time) continue;
const end = Nav.dashEnd(b.pos, { x: b.x + (unit.x - b.x) * E.dash / length,
y: b.y + (unit.y - b.y) * E.dash / length }, E.dash);
const score = dist(end, goal);
if (score < best && canLand(end) && (!b.rival || RivalDefense.landingSafe(this, b, end))) { best = score; choice = unit; }
}
if (!choice) return null;
b.aimPt = { x: choice.x, y: choice.y };
K.cast('E');
return K.dash?.to;
},
blockProjectile(b, incoming = null) {
const K = b.kit;
if (K.id !== _0xe94fba(0x198) || !b.ranks.W || K.a.cdLeft('W') > 0 || Math.random() >= b.D.useW) return false;
let threat = incoming || this.incoming(b);
if (b.rival && threat && !threat.control && threat.spell !== 'F') {
const hold = b.hp > b.maxHp * .80 || this.champsOf(b.team === _0xe94fba(0x17e) ? _0xe94fba(0x196) : _0xe94fba(0x17e)).some(foe =>
HideOnBush.attackRange(foe) > 450 && dist(foe, b) < 1350 && this.W.visibleTo(foe, b.team));
if (hold && (!threat.spell || threat.damage > 0 && threat.damage < b.maxHp * .065) && !Mayhem.isRooted(b)) threat = null;
}
if (!threat && b.rival) {
const allies = this.champsOf(b.team).filter(a => a !== b && dist(a, b) < 375 && a.hp < a.maxHp * .62);
for (const ally of allies) {
const shot = this.incoming(ally, b.D.react);
if (!shot) continue;
const len = dist(shot, ally);
const ux = (ally.x - shot.x) / len, uy = (ally.y - shot.y) / len;
const x = b.x - shot.x, y = b.y - shot.y, forward = x * ux + y * uy;
if (forward > 30 && forward < len - 24 && Math.abs(x * uy - y * ux) < 105) {
threat = shot;
break;
}
}
}
if (!threat) return false;
if (b.rival) return HideOnBush.windwall(b, threat);
b.aimPt = threat;
K.cast('W');
return true;
},
towerCover(b, turret) {
const tank = turret.tgt;
if (!tank?.isMinion || tank.team !== b.team || !tank.alive || turret.isFountain ||
dist(turret, tank) >= MINION_CFG.turretRange + tank.r) return false;
return !b.rival || RivalSiege.coverTime(turret, b.team) >= .5;
},
retreatFromTower(b, turret, blocked) {
const cached = b.towerEscape;
if (cached?.turret === turret && cached.until > Game.time && (!blocked || dist(cached.point, blocked) > 110)) return cached.point;
const angle = Math.atan2(b.y - turret.y, b.x - turret.x);
const radius = (turret.isFountain ? MINION_CFG.fountainRange : MINION_CFG.turretRange) + b.r + 100;
const structures = this.W.structures;
const behind = this.along(b, -630, this.sign(b));
let best = null, lowest = Infinity;
for (const turn of [0, -.5, .5, -1, 1, -1.5, 1.5]) {
const point = { x: turret.x + Math.cos(angle + turn) * radius, y: turret.y + Math.sin(angle + turn) * radius };
if ((blocked && dist(point, blocked) <= 110) || !Nav.clearStep(point, PATH_RADIUS, structures) || this.W.underEnemyTurret(point, b.team)) continue;
const routed = !Nav.walkSegment(b.pos, point, PATH_RADIUS, structures);
const cost = dist(b, point) + .35 * dist(behind, point) + (routed ? 230 : 0);
if (cost < lowest) { best = point; lowest = cost; }
}
const point = best || this.formationPoint(b, behind);
b.towerEscape = { turret, point, until: Game.time + .35 };
return point;
},
safeRetreatPath(from, point, foes, margin = 440) {
const dx = point.x - from.x, dy = point.y - from.y;
const lengthSquared = dx * dx + dy * dy;
return foes.every(foe => {
const minimum = typeof margin === _0xe94fba(0x18a) ? margin(foe) : margin;
if (dist(point, foe) < minimum) return false;
if (!lengthSquared) return true;
const t = ((foe.x - from.x) * dx + (foe.y - from.y) * dy) / lengthSquared;
if (t <= 0) return true; 
return dist(foe, { x: from.x + dx * Math.min(1, t), y: from.y + dy * Math.min(1, t) }) >= minimum;
});
},
safeHealStep(b, from, point) {
const dx = point.x - from.x, dy = point.y - from.y;
const length = dx * dx + dy * dy;
return this.W.structures.every(tower => {
if (!tower.alive || tower.kind !== _0xe94fba(0x19f) || tower.team === b.team) return true;
const radius = (tower.isFountain ? MINION_CFG.fountainRange : MINION_CFG.turretRange) + b.r + 120;
const dot = (tower.x - from.x) * dx + (tower.y - from.y) * dy;

if (dist(tower, from) < radius) return dot < 0 && dist(tower, point) > dist(tower, from);
const progress = length ? clamp(dot / length, 0, 1) : 0;
return Math.hypot(from.x + dx * progress - tower.x, from.y + dy * progress - tower.y) >= radius;
});
},
canUseRelic(b, relic) {
const guarded = relic.team && relic.team !== b.team && this.W.structures.some(tower =>
tower.alive && tower.kind === _0xe94fba(0x19f) && !tower.isFountain && tower.team === relic.team && dist(tower, relic) < 1600);
return !guarded && this.safeHealStep(b, b.pos, relic) && !this.W.underEnemyTurret(b, b.team);
},
isHealingOrder(b) {
return !b.onlineId && [_0xe94fba(0x1b3), _0xe94fba(0x1b4), _0xe94fba(0x1b5), _0xe94fba(0x1b6)].includes(b.mode);
},
recoveryRelic(b, foes, blocked, readyBy = Game.time, guardedApproach = false) {
const margin = b.rival ? foe => Math.max(guardedApproach ? 480 : HideOnBush.recovery.relicMargin, HideOnBush.pokeReach(b, foe)) : 560;
const allies = b.rival ? this.champsOf(b.team).filter(ally => ally !== b) : this.list.filter(ally =>
ally !== b && ally.alive && ally.team === b.team);
const visible = new Set(foes);
let pick, shortest = b.rival ? 2600 : 1550;
for (const r of RELICS) {
const length = dist(b, r);
if (r.readyAt > readyBy || length >= shortest || blocked && dist(blocked, r) <= 110 || !this.canUseRelic(b, r) ||
!this.safeRetreatPath(b, r, foes, margin)) continue;
if (allies.some(ally => ally.relic === r && dist(ally, r) <= length)) continue;
const hp = b.hp / b.maxHp;
if (b.rival) {
if (allies.some(ally => ally.hp / ally.maxHp < (hp > .92 ? .50 : hp - .14) && dist(ally, r) < 390)) continue;
} else if (b.team === _0xe94fba(0x17e) && this.W.playerUnit?.alive && Game.st.hp / Game.s.hp < hp && dist(this.W.playerUnit, r) < 390) {
continue;
}
if (b.rivalContacts?.size) {
const threatInBrush = [...b.rivalContacts].some(([foe, contact]) => !visible.has(foe) && Game.time - contact.time < 3 &&
dist(contact, r) < 475 && Nav.brushAt(contact.x, contact.y) && !this.W.visibleTo(contact, b.team));
if (threatInBrush) continue;
}
pick = r;
shortest = length;
}
return pick;
},
contestRelic(b, foes, allies, minions) {
if (!b.rival || !foes.length || b.cannonRelicUntil > Game.time ||
b.kit.locked() || Mayhem.realmOf(b)) return false;
const Q = YasuoRules.Q;
const predictedHeal = Game.healthRelicRecovery(b);
const hp = b.hp / b.maxHp;
const risk = foes.filter(foe => dist(foe, b) < 950);
const engaged = allies.filter(ally => ally.target?.isChamp && dist(ally, b) < 1050).length;
const kit = b.kit;
for (const relic of RELICS) {
const length = dist(b, relic);
if (length > 595 || relic.readyAt > Game.time || !this.canUseRelic(b, relic)) continue;
const catcher = foes.find(foe => {
const gap = dist(foe, relic);
return gap < 425 && (gap < 160 || dist(foe, b) > 220 && dist(HideOnBush.predict(b, foe, .26), relic) < gap - 43);
});
if (!catcher) continue;
const weakAlly = allies.some(ally => ally.hp < ally.maxHp * .5 && dist(ally, relic) < 480);
if (hp > .92 && weakAlly && length >= 140) continue;
const cover = b.mp >= b.s.mp - 1 && kit.id === _0xe94fba(0x198) && b.ranks.W && kit.a.cdLeft('W') <= 0;
const enemyCount = risk.filter(foe => foe.hp > foe.maxHp * .30).length;
const worth = hp < .58 && predictedHeal >= b.maxHp * .08 || catcher.hp < catcher.maxHp * .37;
if (worth && length < 140 && (!engaged || enemyCount <= engaged + 1)) {
if (cover) this.blockProjectile(b);
Game.takeHealthRelic(b, relic);
return true;
}
if (kit.id !== _0xe94fba(0x198) || !worth || enemyCount > engaged + 1 && !cover) continue;
if (kit.qStacks >= 2 && b.ranks.Q && kit.a.cdLeft('Q') <= 0 && length < Q.q3Range - 110 &&
(!this.W.underEnemyTurret(catcher, b.team) || length > MINION_CFG.turretRange)) {
const line = HideOnBush.qLine(b, [catcher], true);
if (line?.hits) {
b.aimPt = line.aim;
b.mode = _0xe94fba(0x1b7);
kit.cast('Q');
if (kit.a.cdLeft('Q') > 0) return true;
}
}
if (length > 140 && cover && this.dashToward(b, minions, relic, point => dist(point, relic) < 130 &&
this.safeHealStep(b, b.pos, point) && this.safeRetreatPath(b, point, risk,
foe => Math.max(295, HideOnBush.attackRange(foe) + 105)), 75)) {
b.mode = _0xe94fba(0x1b8);
b.target = b.dest = null;
b.relic = relic;
return true;
}
}
return false;
},
recoveryFlower(b, foes, blocked, readyBy = Game.time) {
const plant = this.W.bilgewater?.flower;
if (!plant || (!plant.alive && (readyBy <= Game.time || plant.readyAt > readyBy)) || dist(b, plant) > (b.rival ? 2700 : 1650) ||
(blocked && dist(blocked, plant) < 115) ||
(!b.rival && !this.W.visibleTo(plant, b.team)) || !this.safeHealStep(b, b.pos, plant) ||
!this.safeRetreatPath(b, plant, foes, b.rival ? foe => Math.max(480, HideOnBush.pokeReach(b, foe)) : 480)) return null;
if (b.rival && foes.length) {
const reach = b.s.range + plant.r + 25;
const arrival = Math.max(0, dist(b, plant) - reach) / b.s.ms;
const firstHit = Math.max(arrival, b.lastAttack + 1 / b.s.as - Game.time) + .32 / b.s.as;
if (foes.some(foe => {
const speed = (foe.isPlayer ? Game.s.ms : foe.s?.ms) || 355;
const threatRange = HideOnBush.pokeReach(b, foe);
const shieldedByTurret = this.W.underEnemyTurret(plant, foe.team);
return (dist(foe, plant) - threatRange) / speed < Math.min(firstHit + .4, shieldedByTurret ? .5 : 1.35);
})) return null;
}
const allyNeedsIt = this.champsOf(b.team).some(a => a !== b && dist(a, plant) < 300 &&
a.hp / a.maxHp + .13 < b.hp / b.maxHp);
return allyNeedsIt ? null : plant;
},
rivalHealPlan(b, foes, blocked) {
const t = Game.time;
const readyBy = t + RIVAL_HEAL_WINDOW;
const flower = b.hp < b.maxHp * .94 && this.recoveryFlower(b, foes, blocked, readyBy);
const relic = b.hp < b.maxHp * .74 && this.recoveryRelic(b, foes, blocked, readyBy);
const previous = b.recovery?.plan;
if (previous?.kind === _0xe94fba(0x1ae) && previous.point === relic && relic.readyAt <= t &&
t - (b.recovery.healShiftAt ?? -Infinity) < .8) return previous;
if (flower?.alive && (b.recovery?.plan?.kind === _0xe94fba(0x1b9) || !relic || relic.readyAt > t ||
dist(b, flower) <= dist(b, relic) + (b.hp >= b.maxHp * .45 ? 900 : 450))) {
return { kind: _0xe94fba(0x1b9), point: flower };
}
const minion = b.hp < b.maxHp * .73 && this.sustainMinion(b, foes, blocked);
if (relic?.readyAt <= t) {
const allyNeedsRelic = minion && b.items.includes(_0xe94fba(0x161)) && b.hp >= b.maxHp * .33 &&
this.champsOf(b.team).some(ally => ally !== b && (ally.s?.lifesteal ?? Game.s.lifesteal) < 5 &&
ally.hp < ally.maxHp * .64 && dist(ally, relic) < 980);
return allyNeedsRelic ? { kind: _0xe94fba(0x1b6), point: minion } : { kind: _0xe94fba(0x1ae), point: relic };
}
if (minion) return { kind: _0xe94fba(0x1b6), point: minion };
if (flower || relic) {
const point = flower || relic;
const eta = Math.max(dist(b, point) / b.s.ms, (point.readyAt || t) - t);
if (eta <= (b.hp < b.maxHp * .40 ? RIVAL_HEAL_WINDOW : 7.5) && dist(b, point) < (b.hp < b.maxHp * .40 ? 2700 : 1400)) {
return { kind: _0xe94fba(0x1b5), point };
}
}
return null;
},
sustainMinion(b, foes, blocked) {
if (!(b.s.lifesteal > 0 || b.s.omni > 0 || this.canUseLeeSustain(b))) return null;
if (!b.rival) {
if (foes.some(foe => dist(foe, b) < 850)) return null;
return this.laneView(b).hostile.filter(m => dist(m, b) < 620 && (!blocked || dist(m, blocked) > 150) &&
this.safeHealStep(b, b.pos, m) && this.safeRetreatPath(b, m, foes, 630)).sort((a, c) => dist(a, b) - dist(c, b))[0];
}
const needed = (foe, point) => {
const turretCover = HideOnBush.attackRange(foe) <= 300 && this.W.structures.some(tower =>
tower.alive && tower.kind === _0xe94fba(0x19f) && tower.team === b.team && !tower.isFountain &&
dist(tower, point) < 620 && dist(foe, tower) > MINION_CFG.turretRange + 85);
return Math.max(turretCover ? 390 : 490, HideOnBush.pokeReach(b, foe) + (turretCover ? 20 : 95));
};
if (foes.some(e => dist(e, b) < needed(e, b))) return null;
let target = null, best = -Infinity;
for (const m of this.laneView(b).hostile) {
const length = dist(b, m);
if (length >= 620 || blocked && dist(m, blocked) <= 150 || !Mayhem.sameRealm(b, m)) continue;
const point = length > b.s.range + m.r + 25 ? this.approach(b, m, b.s.range + m.r + 25) : b;
if (!this.safeHealStep(b, b.pos, point) || !this.safeRetreatPath(b, point, foes, foe => needed(foe, point))) continue;
const grade = -length + Math.min(m.hp, b.s.ad * 2.5) * .28;
if (grade > best) { best = grade; target = m; }
}
return target;
},
canUseLeeSustain(b) {
if (!b.rival || b.kit?.id !== _0xe94fba(0x1aa) || !b.ranks.W) return false;
const recast = LeeSinRules.recast(b, 'W');
return recast ? b.mp >= LeeSinRules.cost('W', true) : b.kit.a.cdLeft('W') <= 0 &&
b.mp >= LeeSinRules.cost('W', false) + LeeSinRules.cost('W', true);
},
shopResetBlocked(b, foes) {
const now = Game.time;
const readyBy = now + SHOP_RESET_HEAL_WINDOW;
const blocked = !b.rival && b.recovery?.blockedUntil > now ? b.recovery.blocked : null;
const yasuo = b.rival && b.champ.id === _0xe94fba(0x198);
return foes.some(e => dist(b, e) < 1500) || (b.enemySeenAt ?? -Infinity) > now - 3 ||
(yasuo && (now - (b.championHitAt ?? -Infinity) < 13 || this.incoming(b)?.spell)) ||
(b.hits.at(-1)?.t ?? -Infinity) > now - 10 ||
(b.rival && now - (b.flowerHealAt ?? -Infinity) < FLOWER_DEFENSE_WINDOW) ||
this.W.structures.some(s => s.team === b.team && s.alive && s.kind === _0xe94fba(0x1ba) && now - (s.hitAt ?? -Infinity) < 4) ||
(b.rival ? this.rivalHealPlan(b, foes, blocked) :
this.recoveryRelic(b, foes, blocked, readyBy) || this.recoveryFlower(b, foes, blocked, readyBy));
},
startShopReset(b, foes, towers) {
const now = Game.time;
const yasuo = b.rival && b.champ.id === _0xe94fba(0x198);
const healthLimit = yasuo ? .20 : b.rival ? .40 : .36;
if (Mode.cur.recall || Mode.cur.shopAnywhere || !b.shopLeft || b.hp > b.maxHp * healthLimit || b.gold < (yasuo ? 2500 : 1) ||
b.shopResetReadyAt > now || this.list.some(ally => ally !== b && ally.team === b.team && ally.shopReset) ||
this.shopResetBlocked(b, foes)) return;
const blocked = b.recovery?.blockedUntil > now ? b.recovery.blocked : null;
if (!b.rival && this.sustainMinion(b, foes, blocked)) return;
const plan = this.purchasePlan(b);
if (!plan.completed && b.gold - plan.gold < 550) return;
const maxDistance = b.rival ? 5400 : 4650;
const tower = towers.filter(s => !s.isFountain && dist(b, s) < maxDistance)
.sort((a, c) => dist(b, a) - dist(b, c))[0];
if (!tower) return;
const angle = Math.atan2(b.y - tower.y, b.x - tower.x);
const radius = MINION_CFG.turretRange - 180;
for (const turn of [0, -.4, .4, -.8, .8, -1.2, 1.2]) {
const point = { x: tower.x + Math.cos(angle + turn) * radius, y: tower.y + Math.sin(angle + turn) * radius };
if (!Nav.clearStep(point, PATH_RADIUS, this.W.structures) || Nav.brushAt(point.x, point.y) ||
!this.safeRetreatPath(b, point, foes, 950)) continue;
b.shopReset = { tower, point, until: now + dist(b, point) / b.s.ms + 15 };
b.recovery = b.recall = null;
b.siegePlan = b.leeInsec = null;
HideOnBush.cancelEngage(b);
return;
}
},
advanceShopReset(b, foes) {
const run = b.shopReset;
if (!run) return false;
if (!run.tower.alive || Game.time > run.until || this.shopResetBlocked(b, foes) ||
!this.safeRetreatPath(b, run.point, foes, 950)) {
b.shopReset = null;
b.shopResetReadyAt = Game.time + 8;
b.dest = b.route = null;
return false;
}
b.mode = _0xe94fba(0x1bb);
b.target = null;
b.relic = null;
b.dest = dist(b, run.point) > 45 ? run.point : null;
b.kit.stopEmote?.();
b.emoteUntil = 0;
if (b.dest && b.rival && b.kit.id === _0xe94fba(0x198) && !b.kit.locked() && b.ranks.E && b.kit.a.cdLeft('E') <= 0 &&
dist(run.tower, b) < MINION_CFG.turretRange + 550) {
this.dashToward(b, this.laneView(b).hostile, run.point, point => !Nav.brushAt(point.x, point.y) &&
dist(run.tower, point) < MINION_CFG.turretRange - 55 && this.safeRetreatPath(b, point, foes, 950), 190);
}
return true;
},
recoveryPlan(b, state, foes, siege, quiet, underPoke) {
const t = Game.time;
const plan = state.plan;
const structures = this.W.structures;
const sg = this.sign(b);
const blocked = state.blockedUntil > t ? state.blocked : null;
const safe = (p, margin) => (!blocked || dist(p, blocked) > 110) &&
!this.W.underEnemyTurret(p, b.team) && Nav.clearStep(p, PATH_RADIUS, structures) &&
this.safeRetreatPath(b, p, foes, b.rival ? foe => Math.max(margin, HideOnBush.pokeReach(b, foe)) : margin);
if (siege) return { kind: _0xe94fba(0x1bc), point: this.retreatFromTower(b, siege, blocked) };
const healing = b.rival && this.rivalHealPlan(b, foes, blocked);
if (healing?.kind === _0xe94fba(0x1b9) || healing?.kind === _0xe94fba(0x1ae)) return healing;
if (b.rival && (underPoke || plan?.kind === _0xe94fba(0x1bd) && quiet < RECOVERY_SAFE_TIME && dist(b, plan.point) > 110)) {
const escape = HideOnBush.pokeExit(this, b, foes, state);
if (escape) return escape;
}
if (healing) return healing;

if (plan?.kind === _0xe94fba(0x1bc) && dist(b, plan.point) > 70 && quiet < 2 && safe(plan.point, 420)) return plan;
if (plan?.kind === _0xe94fba(0x1ae) && plan.point.readyAt <= t && this.canUseRelic(b, plan.point) &&
safe(plan.point, b.rival ? HideOnBush.recovery.relicMargin : 560)) return plan;
const flower = !b.rival && b.hp / b.maxHp < .78 && this.recoveryFlower(b, foes, blocked);
if (plan?.kind === _0xe94fba(0x1b9) && plan.point === flower) return plan;
if (plan?.kind === _0xe94fba(0x1be) && Mode.cur.recall && safe(plan.point, 520)) return plan;
const held = plan?.kind === _0xe94fba(0x1bf) && plan.tower.alive && safe(plan.point, 510);
const escort = plan?.kind === _0xe94fba(0x1c0) && plan.minion.alive && dist(plan.minion, plan.anchor) < 340 && quiet > 4 && safe(plan.point, 540);
if ((held || escort) && t < state.reviewAt) return plan;
state.reviewAt = t + RECOVERY_REVIEW;
const relic = !b.rival && b.hp / b.maxHp < .62 && this.recoveryRelic(b, foes, blocked);
if (flower && (!relic || dist(b, flower) <= dist(b, relic) + 250)) return { kind: _0xe94fba(0x1b9), point: flower };
if (relic) return { kind: _0xe94fba(0x1ae), point: relic };
if (Mode.cur.recall && safe(b.home, 520) && (quiet > 2.5 || dist(b, b.fountain) < 1100)) return { kind: _0xe94fba(0x1be), point: b.home };
const farm = !b.rival && this.sustainMinion(b, foes, blocked);
if (farm) return { kind: _0xe94fba(0x1b6), point: farm };
if (escort) return plan;
if (quiet > 5 && b.hp / b.maxHp > .24) {
const minion = window.Lane.list.filter(m => m.alive && m.team === b.team && m.hp > m.maxHp * .4 && dist(m, b) < 1050)
.sort((a, c) => (this.laneProj(c) - this.laneProj(a)) * sg)[0];
if (minion) {
const point = this.formationPoint(b, this.along(minion, -390, sg));
const gain = (this.laneProj(point) - this.laneProj(b)) * sg;
if (gain > 120 && gain < 520 && safe(point, 620)) return { kind: _0xe94fba(0x1c0), point, minion, anchor: { x: minion.x, y: minion.y } };
}
}
if (held) return plan;
let cover = null, best = Infinity;
for (const tower of structures) {
if (!tower.alive || tower.kind !== _0xe94fba(0x19f) || tower.team !== b.team || tower.isFountain) continue;
const point = this.formationPoint(b, this.along(tower, -Math.max(345, tower.r + PATH_RADIUS + 100), sg));
const forward = (this.laneProj(point) - this.laneProj(b)) * sg;
const distance = dist(b, point);
if (forward > 150 || distance > best || !safe(point, 510)) continue;
cover = { kind: _0xe94fba(0x1bf), tower, point };
best = distance;
}
if (cover) return cover;
if (plan?.kind === _0xe94fba(0x1c1) && dist(b, plan.point) > 75 && safe(plan.point, 400)) return plan;
if (safe(b.home, 505)) return { kind: _0xe94fba(0x1c1), point: b.home };

const { x, y } = window.Lane.dir;
const back = this.along(b, -550, sg);
const side = b.avoidSide || Math.sign(b.wing) || 1;
for (const width of [0, 280 * side, -280 * side, 495 * side, -495 * side]) {
const point = { x: back.x - y * width, y: back.y + x * width };
if (safe(point, 390)) return { kind: _0xe94fba(0x1c1), point };
}
return { kind: _0xe94fba(0x1c2), point: { ...b.pos } };
},
recover(b, foes, siege, underPoke = b.rival && HideOnBush.underPoke(b, foes)) {
const t = Game.time, K = b.kit;
const health = b.hp / b.maxHp;
const pressure = foes.filter(e => dist(b, e) < 1025);
const lastHit = b.threatHitAt ?? -Infinity;
const special = b.rival ? HideOnBush : null;
const trigger = Math.max(special?.recovery.threatThreshold ?? 0, b.D.retreat);
let state = b.recovery;
if (!state) {
const threatened = pressure.length > 0 || t - lastHit < RECOVERY_SAFE_TIME;
const sustain = special ? Math.min(.07, ((b.s.lifesteal || 0) + (b.s.omni || 0)) / 220) : 0;
const healthFloor = (special?.recovery.healthFloor ?? .20) - (threatened ? 0 : sustain);
const low = health < healthFloor || (health < trigger && threatened);
const effectiveHealth = special ? health + special.shield(b) / b.maxHp : health;
const outnumbered = effectiveHealth < (special ? .52 : trigger + .12) && pressure.filter(e =>
dist(b, e) < 780 && (!special || e.hp > e.maxHp * .31 && e.airUntil <= t + .20)).length >= 2 &&
!this.champsOf(b.team).some(a => a !== b && a.hp > a.maxHp * .35 && dist(a, b) < 680);
const relief = health < .55 && ((!threatened && this.recoveryRelic(b, foes)) || this.recoveryFlower(b, foes));
if (!siege && !underPoke && !low && !outnumbered && !relief) return false;
state = b.recovery = { lastPressure: (pressure.length || siege) ? t : lastHit, holdUntil: t + 2.5, reviewAt: 0, plan: null };
special?.cancelEngage(b);
b.queueQ = false;
}
if (pressure.length || siege || underPoke) state.lastPressure = t;
state.lastPressure = Math.max(state.lastPressure, lastHit);
if (pressure.length) {
const closest = pressure.reduce((a, e) => dist(b, e) < dist(b, a) ? e : a);
state.lastFoe = { x: closest.x, y: closest.y, seenAt: t, team: closest.team,
s: { range: HideOnBush.attackRange(closest), ms: closest.isPlayer ? Game.s.ms : closest.s?.ms } };
}
const quiet = t - state.lastPressure;
if (b.recall && (quiet < RECOVERY_SAFE_TIME || pressure.length || siege)) b.recall = null;
const harvesting = state.plan?.kind === _0xe94fba(0x1b9) && state.plan.point.alive &&
(special ? health < .94 : b.hp + b.bonusShield + b.shield < b.maxHp * .9);
if (special && !siege && !harvesting && this.defendRecoveredWave(b, foes)) return true;
const dangers = state.lastFoe && !pressure.length && t - state.lastFoe.seenAt < 2 ? foes.concat(state.lastFoe) : foes;
if (special && !siege && K.id === _0xe94fba(0x198) && !K.locked() && health < .15 && special.flashReady(b) && pressure.length) {
const contested = RELICS.find(point => {
const length = dist(b, point);
return point.readyAt <= t && length > 240 && length <= 400 && this.canUseRelic(b, point) &&
pressure.some(foe => dist(foe, point) < length + 100) && this.safeRetreatPath(b, point, pressure, 370);
});
if (contested && special.flash(this, b, contested)) {
b.mode = _0xe94fba(0x1b3);
b.dest = b.target = null;
Game.takeHealthRelic(b, contested);
return true;
}
}
const previous = state.plan;
const plan = state.plan = this.recoveryPlan(b, state, dangers, siege, quiet, underPoke);
if (plan.kind !== previous?.kind || plan.point !== previous?.point) state.healShiftAt = t;
const seekingHeal = special && [_0xe94fba(0x1b9), _0xe94fba(0x1ae), _0xe94fba(0x1b5), _0xe94fba(0x1b6)].includes(plan.kind);
const waveReady = special && health >= .34 && !Mayhem.isRooted(b) && K.id === _0xe94fba(0x198) &&
(b.mp >= b.s.mp - 1 || Game.shieldTotal(b) >= b.maxHp * .09 || health >= .51) &&
t - lastHit > 2.8 && this.laneView(b).friendly.filter(m =>
dist(m, b) < 725 && m.hp > m.maxHp * .4 && (this.laneProj(m) - this.laneProj(b)) * this.sign(b) > 18).length >= 2 &&
pressure.every(foe => dist(foe, b) > Math.max(675, special.pokeReach(b, foe) + 190)) &&
(pressure.length < 2 || pressure.every(foe => dist(b, foe) >= 790 || foe.hp < foe.maxHp * .31));
const recovered = health >= Math.max(.43, trigger + .15) && (quiet >= RECOVERY_SAFE_TIME || health >= .67);
if (!siege && !b.recall && !harvesting && !seekingHeal && t >= state.holdUntil && (recovered || waveReady)) {
b.recovery = null; b.relic = null; b.dest = null; b.route = null;
return false;
}
b.relic = plan.kind === _0xe94fba(0x1ae) ? plan.point : null;
b.target = null;
b.kit.stopEmote?.(); b.emoteUntil = 0;
b.mode = plan.kind === _0xe94fba(0x1b9) ? _0xe94fba(0x1b4) : plan.kind === _0xe94fba(0x1b6) ? _0xe94fba(0x1b6) : plan.kind === _0xe94fba(0x1b5) ? _0xe94fba(0x1b5) : plan.kind === _0xe94fba(0x1be) || plan.kind === _0xe94fba(0x1ae) ? _0xe94fba(0x1b3) :
plan.kind === _0xe94fba(0x1bf) || plan.kind === _0xe94fba(0x1c2) ? _0xe94fba(0x1c3) : _0xe94fba(0x1c4);
const attackPlan = plan.kind === _0xe94fba(0x1b9) || plan.kind === _0xe94fba(0x1b6);
const arrival = attackPlan ? b.s.range + plan.point.r + 25 : plan.kind === _0xe94fba(0x1ae) ? 35 : plan.kind === _0xe94fba(0x1b5) ? 180 : 70;
b.dest = dist(b, plan.point) > arrival ? plan.point : null;

if (!b.dest && plan.kind === _0xe94fba(0x1b5) && special) {
const orbitAngle = t * 2.4 + b.slot;
const orbitPt = { x: plan.point.x + Math.cos(orbitAngle) * 115, y: plan.point.y + Math.sin(orbitAngle) * 115 };
if (special.safe(this, b, orbitPt) && Nav.walkSegment(b.pos, orbitPt, PATH_RADIUS, this.W.structures)) {
b.dest = orbitPt;
}
}
if (b.recall) return true;
if (b.dest && !(b.evade?.until > t)) {
const scan = state.progress;
if (!scan || dist(scan.goal, b.dest) > 110 || t - scan.at >= 1.8) {
if (scan && dist(scan.goal, b.dest) <= 110 && dist(b, b.dest) > 130 && dist(b, scan.from) < 95) {
this.abandonRecoveryPoint(b, state);
return true;
}
state.progress = { at: t, goal: b.dest, from: { ...b.pos } };
}
} else state.progress = null;
if (b.dest) K.cancelBasicAttack();
if (K.locked()) return true;
if (special?.sidestep(this, b, foes)) return true;
if (this.blockProjectile(b)) return true;
if (attackPlan) {
if (plan.kind === _0xe94fba(0x1b6) && !b.dest && b.s.omni <= 0 && this.canUseLeeSustain(b)) {
K.cast('W', b);
return true;
}
b.target = plan.point;
return true;
}
if (plan.kind === _0xe94fba(0x1be) && dist(b, b.fountain) > 1900 && quiet >= RECOVERY_SAFE_TIME && t - (b.hitAt ?? -Infinity) >= RECOVERY_SAFE_TIME &&
!foes.some(e => dist(e, b) < 1400)) {
b.dest = null;
state.progress = null;
b.recall = { start: t, end: t + 8 };
return true;
}

if (b.dest && (siege || (b.stalled || 0) > .22 || (special && pressure.some(e => dist(b, e) < special.recovery.dashThreatRange))) && b.ranks.E && K.a.cdLeft('E') <= 0) {
const enemies = this.enemiesOf(b).filter(e => dist(e, b) < 540 && this.W.visibleTo(e, b.team));
const escape = this.dashToward(b, enemies, plan.point,
p => !this.W.underEnemyTurret(p, b.team) && (!this.isHealingOrder(b) || this.safeHealStep(b, b.pos, p)) &&
this.safeRetreatPath(b, p, dangers, 330), 85);
if (escape) return true;
}
if (!siege && special && underPoke && b.dest && K.id === _0xe94fba(0x198) && K.qStacks >= 2 &&
b.hp > b.maxHp * .20 && b.ranks.Q && K.a.cdLeft('Q') <= 0) {
const pursuers = pressure.filter(foe => dist(foe, b) < special.pokeReach(b, foe) + 50 &&
dist(foe, b.dest) > dist(foe, b) + 100);
const line = special.qLine(b, pursuers, true);
if (line?.hits) {
b.aimPt = line.aim;
b.mode = _0xe94fba(0x1c5);
K.cast('Q');
return true;
}
}
if (!siege && !underPoke && special?.coverRetreat(this, b, pressure)) return true;
if (!b.dest && K.id === _0xe94fba(0x198) &&
(plan.kind === _0xe94fba(0x1bf) || plan.kind === _0xe94fba(0x1c0) || plan.kind === _0xe94fba(0x1c2)) && dist(b, b.fountain) > 950) {
this.defendPosition(b, pressure, plan, underPoke);
}
return true;
},
defendPosition(b, foes, plan, underPoke = false) {
const K = b.kit, Q = YasuoRules.Q;
const qReach = K.qStacks >= 2 ? 880 : Q.range - 25;
const minions = this.laneView(b).hostile.filter(m => dist(b, m) < (b.rival ? qReach + m.r : Q.range + 135));
if (underPoke && foes.some(e => dist(e, b) < HideOnBush.pokeReach(b, e) + 65)) return;
const turretTarget = plan.tower?.tgt;
const champion = foes.includes(turretTarget) && dist(b, turretTarget) < qReach ? turretTarget : foes.find(e => dist(b, e) < qReach);
const minion = minions.filter(m => dist(b, m) < qReach && m.hp <= YasuoRules.qDamage(b.ranks.Q, b.s) * 100 /
(100 + Stats.armorAfterPen(m.armor, 0, b.s))).sort((a, c) => a.hp - c.hp)[0];
const safeWave = plan.kind === _0xe94fba(0x1bf) && !foes.some(e => dist(e, b) < 645);
const target = champion || minion || (safeWave && minions.find(m => dist(m, b) < Q.range - 15 && (!foes.length || K.qStacks < 2)));
const defendWave = b.rival && plan.tower && minions.filter(m => m.target === plan.tower || m.pending?.target === plan.tower);
const line = defendWave?.length && b.ranks.Q && K.a.cdLeft('Q') <= 0 &&
HideOnBush.qLine(b, defendWave, K.qStacks >= 2, m => m.type === _0xe94fba(0x1c6) || m.type === _0xe94fba(0x1c7) ? 2.1 : 1);
if ((target || line?.hits >= 2) && b.ranks.Q && K.a.cdLeft('Q') <= 0) {
b.aimPt = line?.hits >= 2 && champion !== turretTarget ? line.aim : (target || line.aim);
K.cast('Q');
} else if (Game.time - b.lastAttack >= 1 / b.s.as) {
const melee = plan.kind === _0xe94fba(0x1c2) && foes.find(e => dist(b, e) < b.s.range + e.r);
if (melee) { K.autoAttack(melee); return; }
if (foes.some(e => dist(b, e) < 450)) return;
const lastHit = minions.filter(m => dist(b, m) < b.s.range + m.r && m.hp <= b.ad * 100 / (100 + Stats.armorAfterPen(m.armor, 0, b.s)))
.sort((a, c) => a.hp - c.hp)[0];
const sustain = safeWave && minions.find(m => dist(b, m) < b.s.range + m.r && b.s.lifesteal > 0);
if (lastHit || sustain) { K.autoAttack(lastHit || sustain); return; }
}
if (safeWave && b.s.lifesteal > 0 && b.hp > b.maxHp * .15) {
const farm = minions.find(m => dist(m, plan.tower) < 530 && !this.W.underEnemyTurret(m, b.team) &&
foes.every(e => dist(e, m) > 660));
if (farm) {
const point = this.approach(b, farm, b.s.range + farm.r + 25);
if (dist(point, plan.point) < 520 && Nav.walkSegment(b.pos, point, PATH_RADIUS, this.W.structures)) {
b.mode = _0xe94fba(0x1c8); b.target = farm;
}
}
}
},
towerDefense(b, foes, minions, maxDistance = 1480, waveLead = 0) {
const L = window.Lane, W = this.W;
let defense = null;
for (const tower of W.structures) {
const distance = dist(b, tower);
if (!tower.alive || tower.team !== b.team || tower.kind !== _0xe94fba(0x19f) || tower.isFountain ||
distance > maxDistance || !L.targetable(tower)) continue;
const wave = minions.filter(m => {
const gap = dist(m, tower);
return (m.target === tower || m.pending?.target === tower) ? gap <= L.attackReach(m, tower) + 240
: b.rival && (gap < 720 && Math.abs(this.laneProj(m) - this.laneProj(tower)) < 680 ||
gap < waveLead && (this.laneProj(m) - this.laneProj(tower)) * this.sign(b) > 0);
});
const focus = tower.tgt === _0xe94fba(0x19c) ? W.playerUnit : tower.tgt;
const attackers = foes.filter(e => (e.isPlayer ? Game.st.target : e.target) === tower && dist(e, tower) < 900);
if (!wave.length && !attackers.length) continue;
const score = 140 * wave.length + 260 * attackers.length + 440 * (1 - tower.hp / tower.maxHp) - distance * .35;
if (!defense || score > defense.score) defense = { tower, wave, focus, attackers, score };
}
return defense;
},
defendRecoveredWave(b, foes) {
const K = b.kit, W = this.W;
if (Game.time - (b.flowerHealAt ?? -Infinity) >= FLOWER_DEFENSE_WINDOW ||
b.hp + Game.shieldTotal(b) < b.maxHp * .39 || K.busy()) return false;
const minions = this.laneView(b).hostile;
const defense = this.towerDefense(b, foes, minions, 3000, 1600);
if (!defense?.wave.length) return false;
const { tower, wave } = defense;
const safe = point => Nav.clearStep(point, PATH_RADIUS, W.structures) && !W.underEnemyTurret(point, b.team) &&
this.safeRetreatPath(b, point, foes, foe => Math.max(410, HideOnBush.pokeReach(b, foe)));
const byDistance = [...wave].sort((a, c) => dist(a, b) - dist(c, b));
const leeFirstQ = K.id === _0xe94fba(0x1aa) && !LeeSinRules.recast(b, 'Q') && b.mp >= LeeSinRules.cost('Q', false);
const qRange = K.id === _0xe94fba(0x1aa) ? (leeFirstQ ? LeeSinRules.Q.aimRange - 50 : 0)
: K.id === _0xe94fba(0x198) ? (K.qStacks >= 2 ? YasuoRules.Q.q3Range - 40 : YasuoRules.Q.range - 20)
: K.id === _0xe94fba(0x186) ? SorakaRules.Q.range - 35 : LeblancRules.Q.range - 20;
const manaCost = K.id === _0xe94fba(0x186) ? SorakaRules.mana('Q', b.ranks.Q)
: K.id === _0xe94fba(0x187) ? LeblancRules.mana('Q', b.ranks.Q, b) : 0;
const ready = qRange > 0 && b.ranks.Q && K.a.cdLeft('Q') <= 0 && b.mp >= manaCost;
const inCover = dist(b, tower) < MINION_CFG.turretRange + 135 && safe(b);
const shot = ready && inCover && byDistance.find(m => dist(b, m) <= qRange && dist(m, tower) < 950);
const melee = inCover && byDistance.find(m => dist(b, m) <= b.s.range + m.r + 25);
let move = !shot && !melee && byDistance.map(m => {
const reach = ready ? Math.max(qRange - 60, b.s.range + m.r + 25) : b.s.range + m.r + 25;
return this.approach(b, m, reach);
}).find(p => dist(p, tower) < MINION_CFG.turretRange + 95 && safe(p));
if (!shot && !melee && !move && !inCover) {
const anchor = this.along(tower, -Math.max(380, tower.r + PATH_RADIUS + 90), this.sign(b));
const post = this.formationPoint(b, anchor);
if (safe(post)) move = post;
}
if (!shot && !melee && !move && !inCover) return false;
b.mode = _0xe94fba(0x1c9);
b.relic = b.recall = null;
b.target = shot ? null : melee || null;
b.dest = move || null;
b.kit.stopEmote?.();
b.emoteUntil = 0;
if (shot && !K.locked()) {
const time = leeFirstQ ? LeeSinRules.castTime + dist(b, shot) / LeeSinRules.Q.speed : .25;
const aim = HideOnBush.predict(b, shot, time);
b.aimPt = aim;
K.cast('Q', aim);
}
return true;
},
defendTower(b, foes, minions) {
const K = b.kit, W = this.W;
if (K.locked()) return false;
const defense = this.towerDefense(b, foes, minions);
if (!defense) return false;
const { tower, wave, focus, attackers } = defense;
const threatenedBy = foes.filter(e => dist(e, tower) < 1150 || dist(e, b) < 950);
const Q = YasuoRules.Q, tornado = K.qStacks >= 2;
const qRange = tornado ? Q.q3Range : Q.range;
const urgent = tower.hp <= tower.maxHp * .30 && wave.length >= 2;
const inTurretRange = dist(tower, b) <= MINION_CFG.turretRange + 145;
const important = unit => unit.type === _0xe94fba(0x1c6) || unit.type === _0xe94fba(0x1c7);
const ordered = [...wave, ...attackers].sort((a, c) => (c === focus) - (a === focus) ||
important(c) - important(a) ||
(urgent ? Number(c.isMinion) - Number(a.isMinion) : 0) || a.hp - c.hp);
const qReady = b.ranks.Q && K.a.cdLeft('Q') <= 0;
const cast = qReady && ordered.find(m => dist(b, m) < qRange - 15 + (m.r || 0) * .5);
const line = qReady && inTurretRange && HideOnBush.qLine(b, ordered.slice(0, 12), tornado,
unit => unit === focus ? 5 : important(unit) ? 3.2 : unit.isChamp ? 2.7 : unit.type === _0xe94fba(0x1ca) ? 1.7 : 1.2);
const E = YasuoRules.E;
const dashReady = b.rival && b.ranks.E && b.ranks.Q && K.a.cdLeft('E') <= 0 &&
K.a.cdLeft('Q') <= E.qRefund && !Mayhem.isRooted(b) && inTurretRange;
const exit = dashReady && threatenedBy.length && wave.find(unit => dist(unit, b) <= E.range + unit.r &&
(this.laneProj(unit) - this.laneProj(b)) * this.sign(b) < -85 && !(K.eMarks.get(unit)?.until > Game.time));
let dashUnit = null;
if (dashReady && (!tornado || urgent) && b.hp > b.maxHp * .43 && wave.length >= 3) {
let best = Math.max(2.75, (line?.score || 0) + .5);
for (const unit of wave) {
const gap = dist(b, unit);
if (unit === exit || gap < 1 || gap > E.range + unit.r || K.eMarks.get(unit)?.until > Game.time) continue;
const end = Nav.dashEnd(b.pos, { x: b.x + (unit.x - b.x) * E.dash / gap,
y: b.y + (unit.y - b.y) * E.dash / gap }, E.dash);
if (!Nav.clearStep(end, PATH_RADIUS, W.structures) || !this.safeHealStep(b, b.pos, end) ||
dist(end, tower) > MINION_CFG.turretRange + 45 ||
!this.safeRetreatPath(b, end, threatenedBy, foe => Math.max(360, HideOnBush.pokeReach(b, foe) - 45))) continue;
const points = wave.reduce((total, minion) => dist(minion, end) < Q.eqRadius + minion.r - 20
? total + (important(minion) ? 2.2 : 1) : total, important(unit) ? .65 : .20);
if (points > best) { best = points; dashUnit = unit; }
}
}
let target = null, point = null;
if (!cast && !dashUnit) {
for (const unit of ordered) {
if (b.blockedTarget === unit && b.blockedUntil > Game.time) continue;
const reach = b.s.range + unit.r + 25;
const meleePoint = dist(b, unit) > reach ? this.approach(b, unit, reach) : b;
const danger = unit.isChamp ? .48 : .34;
if (dist(meleePoint, tower) < MINION_CFG.turretRange + 100 && !W.underEnemyTurret(meleePoint, b.team) &&
(b.hp > b.maxHp * danger || this.safeRetreatPath(b, meleePoint, threatenedBy, 540))) {
target = unit;
break;
}
const poke = this.approach(b, unit, qRange - 30);
if (b.ranks.Q && dist(b, unit) > qRange && !point && dist(poke, tower) < 750 &&
!W.underEnemyTurret(poke, b.team) && this.safeRetreatPath(b, poke, threatenedBy, 410)) point = poke;
}
if (!target && !point) return false;
}
b.mode = _0xe94fba(0x1cb);
b.relic = null;
b.recall = null;
if (b.recovery) b.recovery.progress = null;
b.kit.stopEmote?.();
b.emoteUntil = 0;
b.target = target;
b.dest = target ? null : point;
if (dashUnit) {
b.aimPt = dashUnit;
K.cast('E', dashUnit);
if (K.dash) b.queueQ = true;
} else if (cast) {
b.aimPt = line?.hits >= 2 && (line.units.includes(cast) || urgent || cast !== focus) ? line.aim
: HideOnBush.predict(b, cast, YasuoRules.qCastTime(b.s, tornado) + (tornado ? dist(b, cast) / Q.q3Speed : 0));
K.cast('Q');
}
return true;
},
abandonRecoveryPoint(b, state) {
state.blocked = b.dest;
state.blockedUntil = Game.time + 3;
state.reviewAt = 0;
state.routeFailures = 0;
state.progress = null;
b.relic = null;
b.dest = null;
b.route = null;
},
useAugmentSpell(b, foes, allies, hpPct) {
if (b.onlineId) return false;
for (const slot of [0, 1]) {
const active = Mayhem.activeSpellForSlot(b, slot);
if (!active) continue;
const { spec, slotKey, card } = active;
const state = Mayhem.effectState(b, card);
const recasting = state.recastUntil > Game.time;
if (!recasting && b.kit?.a?.cdLeft(slotKey) > 0) continue;
if (Math.random() > 0.35 + b.D.aggr * 0.45) continue;
const nearest = foes.reduce((a, e) => (!a || dist(e, b) < dist(a, b) ? e : a), null);
if (!nearest) return false;
const d = dist(nearest, b);
const range = spec.range || 550;
const hint = spec.aiHint || _0xe94fba(0x1cc);
let aim = null;
if (hint === _0xe94fba(0x1cd) || hint === _0xe94fba(0x1ce) || hint === _0xe94fba(0x1cf)) {
if (hpPct < 0.45 && d < 750) aim = { x: b.x, y: b.y };
} else if (hint === _0xe94fba(0x18d)) {
const ally = allies.find(a => a.alive && dist(a, b) <= range && a.hp / a.maxHp < 0.65) || allies[0];
if (ally && (hpPct < 0.5 || ally.hp / ally.maxHp < 0.55)) aim = { x: ally.x, y: ally.y };
} else if (hint === _0xe94fba(0x1d0) || hint === _0xe94fba(0x1d1)) {
if (b.rival && hpPct >= .28 && !HideOnBush.canCommit(this, b, nearest, foes, { requireOpening: true })) continue;
if (d < range + 260 && (hpPct > 0.4 || hpPct < 0.28)) {
aim = hpPct < 0.28 ? this.along(b, -range, this.sign(b)) : { x: nearest.x, y: nearest.y };
if (b.rival && aim && this.W.underEnemyTurret(aim, b.team)) aim = null;
}
} else if (hint === _0xe94fba(0x1d2) || hint === _0xe94fba(0x1d3)) {
if (d <= Math.max(360, range * 0.85)) aim = { x: nearest.x, y: nearest.y };
} else {
if (d <= range + 40) aim = { x: nearest.x, y: nearest.y };
}
if (!aim) continue;
if (Mayhem.castAugmentSpell(b, slot, aim, this.W)) return true;
}
return false;
},
 
yasuoFollowKnockup(b, foes, allies, anchors, rival) {
const kit = b.kit, rule = YasuoRules.R;
if (!b.ranks.R || kit.a.cdLeft('R') > 0 || kit.locked()) return false;
const hpPct = b.hp / (b.maxHp || 1);

if (hpPct < b.D.retreat && !(rival && hpPct >= .08 && !Game.activeShield(b.flowShield))) return false;
const airborne = foes.filter(unit => (unit.airUntil || 0) > Game.time && !RivalCombat.isClone(unit) &&
dist(unit, b) <= rule.range + (unit.r || 65) && !Mayhem.isInvulnerable(unit));
const options = [];
for (const unit of airborne) {
const underTower = this.W.underEnemyTurret(unit, b.team);
const group = airborne.filter(other => dist(unit, other) <= rule.radius + (other.r || 65)).length;
if (rival) {
const allowDive = underTower && RivalCombat.turretDiveBudget(this, b, unit, unit, 1.35).safe &&
rival.finishDamage(b, unit) >= (unit.hp + rival.shield(unit)) * 1.05;
if (underTower && !allowDive) continue;
if (!rival.canUlt(this, b, unit, foes, group, { allowDive })) continue;
const score = YasuoRival.ultScore(this, rival, b, unit, foes, group);
if (Number.isFinite(score)) options.push({ unit, score, allowDive });
} else if (!underTower && (dist(unit, b) < 700 || allies.some(ally => dist(ally, unit) < 625 && ally.hp > ally.maxHp * .3))) {
options.push({ unit, score: group * 1500 - dist(unit, b), allowDive: false });
}
}
const chosen = options.sort((a, c) => c.score - a.score)[0];
const target = chosen?.unit;
if (!target) return false;
if (rival) {
const center = YasuoCombos.bestUltCenter(b, airborne);
const aimPoint = center && center.count > 1 ? center.point : target;
const grouped = Math.max(center?.count || 1, airborne.filter(other => dist(target, other) <= rule.radius + (other.r || 65)).length);
const allyKnockup = grouped >= 2 && allies.some(ally => {
const k = ally.isPlayer ? this.W.kit : ally.kit;
return k?.kicks?.some(kick => kick.start + kick.duration + .3 > Game.time && kick.hit.has(target)) ||
k?.tornadoes?.some(tornado => tornado.hit.has(target)) ||
(ally.champ?.id === _0xe94fba(0x1d4) && (k?.qStacks === 0 || k?.rMotion));
});
if (allyKnockup) {
b.aimPt = aimPoint;
kit.cast('R');
if (kit.a.cdLeft('R') > 0) {
b.rivalUltFollow = { target, until: Game.time + rule.suspend + .65 };
return true;
}
}
const near = dist(target, b);
const as = Math.max(.4, b.s?.as || 1);
const basicReady = near <= b.s.range + (target.r || 65) && Game.time >= b.lastAttack + 1 / as;
const qReady = b.ranks?.Q && kit.a.cdLeft('Q') <= 0 && near <= YasuoRules.Q.range + (target.r || 65) * .3;
const enoughTime = target.airUntil - Game.time > YasuoRules.attackWindup / as + .07;

if (grouped === 1 && enoughTime && target.hp < (target.maxHp || 1) * .10 && hpPct >= .25) {
const need = RivalCombat.landingHealth(target, .2, allies, b);
if (basicReady && RivalCombat.basicDamage(b, target, b.s.crit >= 100) >= need) {
b.target = target;
b.dest = null;
kit.autoAttack(target);
return true;
}
if (qReady && YasuoRules.qDamage(b.ranks.Q, b.s, b.s.crit >= 100) * RivalCombat.armorScale(b, target, 0) >= need * 1.05) {
b.aimPt = target;
kit.cast('Q');
return true;
}
}
const opts = { allowDive: Boolean(chosen.allowDive), aimPoint };
return rival.startAirblade(this, b, target, anchors.concat(foes), opts) || rival.lastBreath(this, b, target, opts);
}
b.aimPt = target;
kit.cast('R');
return kit.a.cdLeft('R') > 0;
},
think(b) {
const L = window.Lane, W = this.W, D = b.D, t = Game.time;
if (!L || !L.dir || !b.kit) return;
const K = b.kit, special = b.rival ? HideOnBush : null;
if (K.busy()) return;
if (b.thinkBot?.(this, b)) return;
if (K.id !== _0xe94fba(0x198)) { this.thinkDefault(b); return; }
const sg = this.sign(b);
const enemyTeam = b.team === _0xe94fba(0x17e) ? _0xe94fba(0x196) : _0xe94fba(0x17e);
const hpPct = b.hp / b.s.hp;
const onScreen = this.champsOf(enemyTeam).filter(e => W.visibleTo(e, b.team) && Mayhem.sameRealm(b, e));
const visibleFoes = onScreen.filter(e => !Mayhem.isUntargetable(e));
const foes = visibleFoes.filter(e => dist(e, b) < 1500);
if (foes.length) b.enemySeenAt = t;
if (special) this.shopBetweenFights(b, foes);
for (const e of foes) this.observe(b, e, t);
if (special) RivalCombat.remember(b, foes, t);
if (b.clutch) {
if (b.clutch.until < t) b.clutch = null;
else if (t - b.clutch.at > 1.6 && !foes.some(foe => dist(foe, b) < 820) &&
t - (b.championHitAt ?? -Infinity) > 1.6) {
this.rivalSay(b, _0xe94fba(0x1d5));
if (!(b.nextMasteryAt > t)) {
W.fx({ type: _0xe94fba(0x1d6), x: b.x, y: b.y, team: b.team, unit: b });
b.nextMasteryAt = t + 24;
}
b.clutch = null;
}
}
if (special && b.siegePlan?.target && K.windup?.basic && K.windup.target === b.siegePlan.target) return;
const allies = this.champsOf(b.team).filter(a => a !== b);
if (special && (t - (b.championHitAt ?? -Infinity) < 2 || foes.some(unit => dist(unit, b) < 575))) b.openingDone = true;
if (foes.length && this.useAugmentSpell(b, foes, allies, hpPct)) return;
const hostileTurrets = W.structures.filter(s => s.alive && s.team === enemyTeam && s.kind === _0xe94fba(0x19f));
const siege = hostileTurrets.find(s => dist(s, b) < (s.isFountain ? MINION_CFG.fountainRange : MINION_CFG.turretRange) + b.r &&
(s.tgt === b || s.isFountain || (b.rival && !this.towerCover(b, s) && !RivalSiege.canFinish(b, s))));
const { friendly: myMins, hostile: foeMins } = this.laneView(b);
if (special && b.siegePush?.until > t && b.evade?.until > t) return;
const defendBase = special && RivalSiege.defendBase(this, b, visibleFoes);
if (defendBase) return special.orders(b, _0xe94fba(0x1d7), defendBase);
const finishTower = special && RivalSiege.finishNearby(this, b, visibleFoes, myMins);
if (finishTower) return RivalSiege.apply(b, finishTower, true);
const postFight = special && RivalSiege.press(this, b, visibleFoes, foeMins);
if (postFight) return RivalSiege.apply(b, postFight, true);
if (b.shopReset && this.advanceShopReset(b, visibleFoes)) return;
if (special && !siege && this.contestRelic(b, foes, allies, foeMins)) return;
if (special?.underPoke(b, foes) && this.recover(b, visibleFoes, siege, true)) return;
const freeToFight = special && !siege && !K.locked() && (!b.recovery || hpPct >= .58);
if (freeToFight && (special.afterLastBreath(this, b, foes) || special.catchStasis(this, b, onScreen) ||
this.yasuoFollowKnockup(b, foes, allies, foeMins, special) || special.execute(this, b, foes, allies) ||
(K.qStacks >= 2 && special.beyblade(this, b, foes, foeMins.concat(foes))))) return;
const isolated = freeToFight && special.isolatedTarget(this, b, foes, allies);
const opening = (freeToFight || !b.recovery) && (isolated || (!siege && special?.openingTarget(this, b, foes, allies)));

const endangeredTurret = special && !siege && foeMins.length > 0 && W.structures.some(s =>
s.alive && s.team === b.team && s.kind === _0xe94fba(0x19f) && !s.isFountain && s.hp <= s.maxHp * .30 && dist(s, b) < 1150);
if (endangeredTurret && (!opening || dist(b, opening) > 450) && this.defendTower(b, foes, foeMins)) return;
const attackPlan = special && !opening && !K.locked() && RivalSiege.plan(this, b, visibleFoes, foeMins);
if (!attackPlan && !K.locked()) b.siegePlan = null;
if (special && !siege && !opening && this.defendRecoveredWave(b, visibleFoes)) return;
if (attackPlan?.target?.kind || (attackPlan && b.pressUntil > t && !siege && hpPct >= .46)) return RivalSiege.apply(b, attackPlan);
if (special && !siege && !opening && b.recovery) {
this.startShopReset(b, visibleFoes, hostileTurrets);
if (this.advanceShopReset(b, visibleFoes) || this.recover(b, visibleFoes, false)) return;
}
if (opening) {
if (!b.rivalCommit && allies.some(ally => dist(ally, opening) < 700) && foes.length > 1 && K.qStacks >= 2) {
this.rivalSay(b, _0xe94fba(0x1d8));
}
const support = allies.find(ally => dist(ally, opening) < 620 && ally.hp > ally.maxHp * .45);
const escaping = b.motion.get(opening);
const follows = escaping && (opening.x - b.x) * escaping.vx + (opening.y - b.y) * escaping.vy > 0 &&
RivalCombat.mobileEscapeDown(b, opening);
b.rivalCommit = { target: opening, support, until: t + (isolated ? 1.35 : 1.0) + (follows ? .3 : 0) };
b.recovery = b.relic = b.recall = b.shopReset = null;
b.baitUntil = 0;
}
if (!opening && !siege) {
this.startShopReset(b, visibleFoes, hostileTurrets);
if (this.advanceShopReset(b, visibleFoes) ||
((foeMins.length || foes.length) && this.defendTower(b, foes, foeMins))) return;
}
if (!opening && this.recover(b, foes, siege)) return;
if (special?.dodge(this, b, foes)) return;
if (K.locked()) {
if (special) this.blockProjectile(b);
return;
}
if (special && !foes.some(e => dist(e, b) < 800) && special.cannon(this, b, visibleFoes, allies)) return;
if (b.baitUntil > t && special?.advanceBait(this, b, foes)) return;
if (BotSocial.emote(b, !W.underEnemyTurret(b.pos, b.team) && !foes.some(e => dist(e, b) < 950))) return;
const localMins = foeMins.filter(m => dist(m, b) < 1300);
const eTurret = hostileTurrets.filter(s => !s.isFountain && L.targetable(s)).sort((a, c) => dist(a, b) - dist(c, b))[0];
const tRange = MINION_CFG.turretRange + b.r;
const underTurret = p => hostileTurrets.some(s => dist(p, s) < (s.isFountain ? MINION_CFG.fountainRange + b.r : tRange));
const front = myMins.length ? myMins.reduce((a, m) => (this.laneProj(m) * sg > this.laneProj(a) * sg ? m : a)) : null;
b.aimPt = null;
const reachBlocked = unit => b.blockedUntil > t && b.blockedTarget === unit;

if (this.blockProjectile(b)) return;
if (attackPlan && !siege) {
if (special && attackPlan.mode === _0xe94fba(0x1d9) && YasuoRival.farm(this, special, b, localMins, foes, allies, front)) return;
return RivalSiege.apply(b, attackPlan);
}
if (!special && b.ranks.R && K.a.cdLeft('R') <= 0 && hpPct >= D.retreat && Math.random() < D.useR &&
this.yasuoFollowKnockup(b, foes, allies, localMins, null)) return;
if (!opening && special?.beforeFight(this, b, foes, allies, localMins, front)) return;

const followUp = special?.canFollowUp(b, hpPct, foes);
const engageR = 520 + D.aggr * 650 + (followUp ? 245 : 0);
const heavilyOutnumbered = special && !opening && foes.filter(e => dist(e, b) < 950).length >=
allies.filter(a => dist(a, b) < 950 && a.hp > a.maxHp * .35).length + 3;
let tgt = opening || null, best = opening ? -Infinity : 1e9;
for (const e of foes) {
const d = dist(e, b);
if (d > engageR || reachBlocked(e) || (heavilyOutnumbered && d > 340)) continue;
const canDiveShield = Boolean(special && (b.mp >= (b.s?.mp || 100) - 1 || HideOnBush.shield(b) > b.maxHp * .06 ||
(eTurret?.tgt && eTurret.tgt !== b && eTurret.tgt.alive && !eTurret.tgt.isMinion)));
if (underTurret(e) && !((hpPct > .72 || (hpPct > .52 && canDiveShield)) && e.hp / e.maxHp < .2 && eTurret &&
(this.towerCover(b, eTurret) || canDiveShield) &&
dist(e, eTurret) < tRange && !hostileTurrets.some(s => s.isFountain && dist(e, s) < MINION_CFG.fountainRange + b.r) && Math.random() < D.dive)) continue;
const focus = allies.filter(a => a.target === e && dist(a, e) < 850).length;
const priority = special ? special.targetPriority(b, e, foes) + YasuoRival.tradeScore(special, b, e, allies, foes) +
RivalCombat.priority(b, e, focus) : 0;
const score = d * .45 + (e.hp / e.maxHp) * 530 - (e.airUntil > t ? 200 : 0) - Math.min(3, focus) * 42 - (b.target === e ? 105 : 0) - priority;
if (score < best) { best = score; tgt = e; }
}
const localBalance = tgt ? allies.filter(a => dist(a, tgt) < 800 && a.hp > a.maxHp * .25).length - foes.filter(e => e !== tgt && dist(e, tgt) < 750).length : 0;
const advantage = tgt ? (hpPct - tgt.hp / tgt.maxHp) + (b.level - (tgt.level || Game.st.level)) * .08 + clamp(localBalance * .13, -.4, .4) : 0;
const committed = special?.isCommitted(b, tgt);
if (tgt && (opening || advantage > -.25 + (1 - D.aggr) * .3 || dist(tgt, b) < 260 ||
((followUp || committed) && !underTurret(tgt) && advantage > -.38))) {
b.mode = _0xe94fba(0x1da);
b.target = tgt; b.dest = null;
const d = dist(tgt, b);
if (special?.snowball(this, b, tgt, foes)) return;
const lead = (u, speed) => {
const q3 = K.qStacks >= 2;
const tt = (YasuoRules.qCastTime(b.s, q3) + dist(u, b) / speed) * D.lead;
const err = (1 - D.acc) * 220;
const motion = b.motion.get(u);
const vx = u.airUntil > t ? 0 : motion?.vx || 0, vy = u.airUntil > t ? 0 : motion?.vy || 0;
return { x: u.x + vx * tt + (Math.random() - .5) * err, y: u.y + vy * tt + (Math.random() - .5) * err };
};

if (K.qStacks >= 2 && d < YasuoRules.Q.q3Range - 65) {
if (special && YasuoRival.poke(this, special, b, tgt, foes, localMins)) return;
if (!special && b.ranks.Q && K.a.cdLeft('Q') <= 0) {
b.aimPt = lead(tgt, YasuoRules.Q.q3Speed); K.cast('Q'); return;
}
}
if (special && !committed && !followUp && special.bait(this, b, tgt, d, localBalance, underTurret)) return;

if (special && d > 220 && YasuoRival.dash(this, special, b, tgt, foes, localMins)) return;
if (!special && b.ranks.E && K.a.cdLeft('E') <= 0 && d > 220 && Math.random() < D.useE) {
const end = this.dashToward(b, [tgt, ...localMins], tgt, p => !underTurret(p));
if (end) {
b.queueQ = b.ranks.Q > 0 && K.a.cdLeft('Q') <= YasuoRules.E.qRefund &&
dist(end, tgt) < YasuoRules.Q.eqRadius + tgt.r && Math.random() < D.eq;
return;
}
}

if (special && K.qStacks < 2) YasuoRival.poke(this, special, b, tgt, foes, localMins);
else if (!special && b.ranks.Q && K.a.cdLeft('Q') <= 0 && d < YasuoRules.Q.range + tgt.r * .45) {
b.aimPt = lead(tgt, Infinity); K.cast('Q');
}
return;
}

b.mode = _0xe94fba(0x17f);
if (special && YasuoRival.farm(this, special, b, localMins, foes, allies, front)) return;
const damage = (raw, m) => raw * 100 / (100 + Stats.armorAfterPen(m.armor || 0, 0, b.s));
const lastHit = (m, raw) => m.hp <= damage(raw, m) * (.75 + D.lh * .25) && !underTurret(m) && !reachBlocked(m) &&
!allies.some(a => a.target === m && dist(a, m) + 70 < dist(b, m) && dist(a, m) < 240);
const byFarmPriority = (a, c) => c.gold - a.gold || dist(a, b) - dist(c, b) || a.hp - c.hp;
const killable = localMins.filter(m => lastHit(m, b.s.ad) && dist(m, b) < b.s.range + m.r + 170).sort(byFarmPriority)[0];
if (!special && killable && Math.random() < .3 + D.lh * .7) { b.target = killable; b.dest = null; return; }
if (!special && b.ranks.Q && K.qStacks < 2 && K.a.cdLeft('Q') <= 0 && Math.random() < D.lh) {
const qTarget = localMins.filter(m => dist(m, b) <= YasuoRules.Q.range && lastHit(m, YasuoRules.qDamage(b.ranks.Q, b.s))).sort(byFarmPriority)[0];
if (qTarget) { b.aimPt = { x: qTarget.x, y: qTarget.y }; K.cast('Q'); return; }
}

if (!special && b.ranks.Q && K.a.cdLeft('Q') <= 0 && K.qStacks < 2 && Math.random() < D.stackQ * .5) {
const m = localMins.filter(m => dist(m, b) < YasuoRules.Q.range && !underTurret(m)).sort((a, c) => dist(b, a) - dist(b, c))[0];
if (m) { b.aimPt = { x: m.x, y: m.y }; K.cast('Q'); return; }
}

if (!special && b.ranks.Q && K.a.cdLeft('Q') <= 0 && K.qStacks >= 2 && localMins.length >= 3 && Math.random() < .3) {
const m = localMins.find(unit => dist(unit, b) < YasuoRules.Q.q3Range);
if (m) { b.aimPt = { x: m.x, y: m.y }; K.cast('Q'); return; }
}

if (eTurret && !reachBlocked(eTurret) && dist(eTurret, b) < 1250 && !foes.some(e => dist(e, eTurret) < 900)) {
if (this.towerCover(b, eTurret)) { b.target = eTurret; b.dest = null; return; }
}

const struct = W.structures.find(s => s.alive && s.team === enemyTeam && s.kind !== _0xe94fba(0x19f) && !reachBlocked(s) && L.targetable(s) && dist(s, b) < 1100);
if (struct && !foes.some(e => dist(e, b) < 900)) { b.target = struct; b.dest = null; return; }

if (localMins.length && (b.target?.isMinion || Math.random() < D.aggr * .65)) {
const m = localMins.filter(m => !underTurret(m) && !reachBlocked(m)).sort((a, c) => dist(a, b) - dist(c, b))[0];
if (m) { b.target = m; b.dest = null; return; }
}

b.target = null;
const wavePost = front && special?.wavePosition(this, b, front, foes);
if (wavePost) { b.dest = wavePost; return; }
let spot;
if (front) spot = this.along(front, -150 - (1 - D.aggr) * 170, sg);
else if (!L.enabled) { b.dest = this.laneMarchSpot(b); return; }
else {
const myOuter = W.structures.filter(s => s.alive && s.team === b.team && s.kind === _0xe94fba(0x19f) && !s.isFountain)
.sort((a, c) => sg * (this.laneProj(c) - this.laneProj(a)))[0];
const path = L.paths?.[b.team];
const middle = path?.length ? path[Math.floor(path.length / 2)] : null;
spot = Lane.enabled && myOuter ? this.along(myOuter, 265, sg) : middle || b.home;
}

if (underTurret(spot)) {
const guard = hostileTurrets.sort((a, c) => dist(a, spot) - dist(c, spot))[0];
const range = guard.isFountain ? MINION_CFG.fountainRange + b.r : tRange;
spot = this.along(guard, -(range + 190), sg);
}
b.dest = this.formationPoint(b, spot);
},
thinkMasterYi(b) {
const K = b.kit, W = this.W, rules = MasterYiRules;
const foes = this.champsOf(b.team === _0xe94fba(0x17e) ? _0xe94fba(0x196) : _0xe94fba(0x17e))
.filter(u => K.canHit(u) && dist(b, u) < 1350);
const hp = b.hp / b.s.hp;
const safe = u => !W.underEnemyTurret(u, b.team);
const ready = key => b.ranks[key] > 0 && K.a.cdLeft(key) <= 0 && b.mp >= rules.cost(key, b.ranks[key]);
const enemy = foes.filter(safe).sort((a, c) => dist(b, a) - dist(b, c))[0];
const threatened = foes.some(u => dist(b, u) < 620);
if (hp < .64 && !threatened && ready('W') && b.mp > b.s.mp * .16 + rules.W.cost[0]) {
K.cast('W');
return;
}
if (this.recover(b, foes, false)) return;
if (enemy && hp > .25) {
const distance = dist(b, enemy);
const melee = b.s.range + (enemy.r || 60);
if (distance < 750 && hp > .4 && ready('R')) K.cast('R');
if (distance <= melee + 32 && ready('E')) K.cast('E');
if (distance <= rules.Q.range + (enemy.r || 0) && ready('Q') && !K.attack &&
(distance > melee + 35 || this.incoming(b) || enemy.hp < rules.qDamage(b.ranks.Q, b.s))) {
K.cast('Q', enemy);
return;
}
b.target = enemy;
b.dest = null;
return;
}
this.advanceLane(b, threatened);
},
thinkDefault(b) {
const W = this.W;
const foes = this.champsOf(b.team === _0xe94fba(0x17e) ? _0xe94fba(0x196) : _0xe94fba(0x17e)).filter(unit =>
dist(b, unit) < 1250 && W.visibleTo(unit, b.team) && Mayhem.sameRealm(b, unit) &&
!Mayhem.isUntargetable(unit) && W.canAttackTarget(unit, b.team));
const siege = W.structures.find(unit => unit.alive && unit.kind === _0xe94fba(0x19f) && unit.team !== b.team && unit.tgt === b);
if (this.recover(b, foes, siege)) return;
const enemy = foes.filter(unit => dist(b, unit) < b.s.range + unit.r + 170 && !W.underEnemyTurret(unit, b.team))
.sort((a, c) => dist(b, a) - dist(b, c))[0];
if (enemy) {
b.target = enemy;
b.dest = null;
return;
}
this.advanceLane(b, foes.some(unit => dist(b, unit) < 700));
},
advanceLane(b, threatened) {
const W = this.W;
const wave = W.hitList(b.team).filter(u => u.isMinion && !W.underEnemyTurret(u, b.team) && W.canAttackTarget(u, b.team) && dist(b, u) < 920)
.sort((a, c) => dist(b, a) - dist(b, c));
const structure = W.structures.filter(u => u.team !== b.team && !u.isFountain && W.canAttackTarget(u, b.team) &&
dist(b, u) < 1250 && (u.kind !== _0xe94fba(0x19f) || this.towerCover(b, u)))
.sort((a, c) => dist(b, a) - dist(b, c))[0];
b.target = wave[0] || (!threatened ? structure : null) || null;
b.dest = b.target ? null : this.laneMarchSpot(b, 260);
},
thinkAshe(b) {
const K = b.kit, W = this.W, foes = this.champsOf(b.team === _0xe94fba(0x17e) ? _0xe94fba(0x196) : _0xe94fba(0x17e))
.filter(u => W.visibleTo(u, b.team) && Mayhem.sameRealm(b, u) && !Mayhem.isUntargetable(u));
const inRange = foes.filter(u => dist(b, u) <= 1230 + (u.r || 0)).sort((a, c) => dist(b, a) - dist(b, c));
if (!inRange.length) return false;
if (AsheRules.qReady(b) && b.ranks.Q && K.a.cdLeft('Q') <= 0 && b.mp >= AsheRules.cost('Q', b.ranks.Q)) {
K.cast('Q'); return true;
}
if (b.ranks.R && K.a.cdLeft('R') <= 0) {
const target = foes.filter(u => dist(b, u) < 4200).sort((a, c) => a.hp / a.maxHp - c.hp / c.maxHp)[0];
if (target && (target.hp < target.maxHp * .35 || inRange.length > 1)) {
b.aimPt = target; K.cast('R', { x: target.x, y: target.y }); return true;
}
}
const target = inRange.find(u => dist(b, u) >= 260 && dist(b, u) <= AsheRules.W.range + (u.r || 0));
if (target && b.ranks.W && K.a.cdLeft('W') <= 0 && b.mp >= AsheRules.cost('W', b.ranks.W)) {
b.aimPt = target; K.cast('W', { x: target.x, y: target.y }); return true;
}
return false;
},
 
incoming(b, react = b.D?.react ?? .18) {
const L = window.Lane;
const enemyTeam = b.team === _0xe94fba(0x17e) ? _0xe94fba(0x196) : _0xe94fba(0x17e);

let threat = null, earliest = b.rival ? .28 : (.46 + react * .4);
const consider = (p, speed) => {
const length = dist(p, b);
const eta = length / speed;
if (length < 30 || length > 650 || eta >= earliest || !this.W.visibleTo(p, b.team)) return;
earliest = eta;
threat = { x: p.x, y: p.y, spell: p.spell, control: p.control, damage: p.damage, source: p.source };
};
const aimedAtBot = (p, vx, vy, reach) => {
const dx = b.x - p.x, dy = b.y - p.y;
const ahead = dx * vx + dy * vy;
return ahead >= 0 && ahead <= Math.min(650, reach) && Math.abs(dx * vy - dy * vx) < b.r + (p.size || 90);
};
if (L && (!b.rival || b.hp < b.maxHp * .21)) {
for (const p of L.projectiles) if (p.team === enemyTeam && p.kind !== _0xe94fba(0x19f) && p.target === b) consider(p, p.speed || 800);
}
for (const p of this.W.projectiles) {
if (p.team !== enemyTeam || p.blockable === false) continue;
if (p.target === b || (!p.target && aimedAtBot(p, p.vx, p.vy, p.range))) consider(p, p.speed || 1200);
}
for (const foe of this.champsOf(enemyTeam)) {
const kit = foe.isPlayer ? this.W.kit : foe.kit;
for (const t of (kit?.tornadoes || [])) if (aimedAtBot(t, t.dir.x, t.dir.y, t.left)) consider(t, YasuoRules.Q.q3Speed);
}
return threat;
},
approach(b, target, reach) {
const structures = this.W.structures;
const radius = target.kind && Nav.solidStructure(target)
? Math.max(Nav.structureClearance(target, PATH_RADIUS) + 3, reach - 28) : reach - 28;
const L = window.Lane.dir;
const behind = this.sign(b) > 0 ? Math.atan2(-L.y, -L.x) : Math.atan2(L.y, L.x);
const preferred = behind + b.wing * .45;
const nearest = Math.atan2(b.y - target.y, b.x - target.x);
for (const angle of [preferred, preferred + .35, preferred - .35, nearest]) {
const point = { x: target.x + Math.cos(angle) * radius, y: target.y + Math.sin(angle) * radius };
if (Nav.clearStep(point, PATH_RADIUS, structures)) return point;
}
return Nav.fix({ x: target.x + Math.cos(nearest) * radius, y: target.y + Math.sin(nearest) * radius }, PATH_RADIUS);
},
routePoint(b, goal, siegePlan) {
if (!Number.isFinite(goal?.x) || !Number.isFinite(goal?.y)) return null;
const structures = this.W.structures;
const t = Game.time;
const healing = this.isHealingOrder(b);
const sieging = !!siegePlan;
const permitted = (from, to) => (!healing || this.safeHealStep(b, from, to)) &&
(!sieging || RivalSiege.allowStep(this, b, from, to, siegePlan));
const segment = healing || sieging ? (from, to, pad, obstacles) =>
permitted(from, to) && Nav.walkSegment(from, to, pad, obstacles) : Nav.walkSegment;
const old = b.route;
if (old && old.healing === healing && old.sieging === sieging && dist(old.request, goal) < 65) {
const point = old.points[old.index];
if (point && permitted(b.pos, point)) return point;
if (old.direct && dist(b, old.request) < 65 && dist(old.request, goal) < 16) return null;
}
const to = Nav.fix({ x: goal.x, y: goal.y }, PATH_RADIUS);
if (segment.call(Nav, b.pos, to, PATH_RADIUS, structures)) {
b.route = { request: { x: goal.x, y: goal.y }, healing, sieging, direct: true, points: [to], index: 0 };
return to;
}
if (t < (b.nextRouteAt || 0) || t < this.nextRouteAt) return null;
const isMobile = Boolean(this.W?.engine?.isMobile);
this.nextRouteAt = t + (isMobile ? .075 : .04);
b.nextRouteAt = t + (isMobile ? .46 : .36);
const points = Nav.findRoute({ ...b.pos }, to, PATH_RADIUS, structures, segment, true, isMobile ? 450 : 950);
b.route = { request: { x: goal.x, y: goal.y }, healing, sieging, points, index: 1 };
return points[1];
},
laneMarchSpot(b, standoff = 240) {
const sg = this.sign(b);
const enemyTeam = b.team === _0xe94fba(0x17e) ? _0xe94fba(0x196) : _0xe94fba(0x17e);
const myMins = Lane.list.filter(m => m.alive && m.team === b.team);
const front = myMins.length ? myMins.reduce((a, m) => (this.laneProj(m) * sg > this.laneProj(a) * sg ? m : a)) : null;
const hostileTurrets = this.W.structures.filter(s => s.alive && s.team === enemyTeam && s.kind === _0xe94fba(0x19f));
const tRange = MINION_CFG.turretRange + b.r;
const underTurret = p => hostileTurrets.some(s => dist(p, s) < (s.isFountain ? MINION_CFG.fountainRange + b.r : tRange));
let spot;
if (front) spot = this.along(front, -standoff, sg);
else {
const myOuter = this.W.structures.filter(s => s.alive && s.team === b.team && s.kind === _0xe94fba(0x19f) && !s.isFountain)
.sort((a, c) => sg * (this.laneProj(c) - this.laneProj(a)))[0];
const path = Lane.paths[b.team] || [];
const middle = path[Math.floor(path.length / 2)];
spot = Lane.enabled && myOuter ? this.along(myOuter, 265, sg) : middle || b.home;
}
if (underTurret(spot) && hostileTurrets.length) {
const guard = hostileTurrets.sort((a, c) => dist(a, spot) - dist(c, spot))[0];
const range = guard.isFountain ? MINION_CFG.fountainRange + b.r : tRange;
spot = this.along(guard, -(range + 190), sg);
}
return this.formationPoint(b, spot);
},
thinkSoraka(bot) {
const kit = bot.kit, r = SorakaRules;
const allies = kit.allies();
const enemy = this.W.nearestEnemy(bot, 1500, bot.team);
const wounded = allies.filter(unit => unit.hp < unit.maxHp * .68);
const ready = key => bot.ranks[key] && kit.a.cdLeft(key) <= 0 && bot.mp >= r.mana(key, bot.ranks[key]);
const cast = (key, target) => { bot.aimPt = { x: target.x, y: target.y }; kit.cast(key); };
if (kit.locked()) return;
if (ready('R') && (wounded.length >= 2 || wounded.some(unit => unit.hp < unit.maxHp * .32) ||
(enemy && bot.hp < bot.maxHp * .29))) { cast('R', bot); return; }
const ally = kit.smartAlly();
if (ready('W') && ally && ally.hp < ally.maxHp * .72 && bot.hp > bot.maxHp * .23) { cast('W', ally); return; }
if (bot.rival && this.rivalSupportRecovery(bot)) return;
if (this.recover(bot, enemy?.isChamp ? [enemy] : [], false)) return;
if (bot.rival && this.rivalSkirmish(bot, enemy?.isChamp ? [enemy] : [])) return;
if (enemy?.isChamp && ready('E') && dist(bot, enemy) <= r.E.range && (dist(bot, enemy) < 385 || enemy.target === ally)) {
cast('E', enemy); return;
}
if (enemy && ready('Q') && dist(bot, enemy) <= r.Q.range && (enemy.isChamp || bot.mp > bot.s.mp * .4)) {
cast('Q', enemy); return;
}
if (enemy && !this.W.underEnemyTurret(enemy, bot.team) && dist(bot, enemy) < bot.s.range + 90) {
bot.target = enemy;
bot.dest = null;
return;
}
bot.target = null;
const toward = wounded.sort((a, b) => dist(bot, a) - dist(bot, b))[0];
if (toward && dist(bot, toward) > 330 && !this.W.underEnemyTurret(toward, bot.team)) {
bot.dest = this.approach(bot, toward, 300);
} else if (enemy && dist(bot, enemy) < 500) {
bot.dest = Mode.clampToLane({ x: bot.x + (bot.x - enemy.x) * .8, y: bot.y + (bot.y - enemy.y) * .8 });
} else {
bot.dest = this.laneMarchSpot(bot, 290);
}
},
thinkLeblanc(bot) {
const kit = bot.kit, r = LeblancRules;
const hpPct = bot.hp / Math.max(1, bot.maxHp);
const enemy = this.W.nearestEnemy(bot, 1500, bot.team);
const foes = this.champsOf(bot.team === _0xe94fba(0x17e) ? _0xe94fba(0x196) : _0xe94fba(0x17e)).filter(f =>
f.alive && dist(bot, f) < 1200 && this.W.visibleTo(f, bot.team) && Mayhem.sameRealm(bot, f));
const ready = key => bot.ranks[key] && kit.a.cdLeft(key) <= 0 && bot.mp >= r.mana(key, bot.ranks[key], bot);
const cast = (key, target) => { bot.aimPt = { x: target.x, y: target.y }; kit.cast(key); };
if (kit.locked()) return;

for (const slot of ['W', 'R']) {
const pad = kit.pads[slot];
if (pad && Game.time >= pad.readyAt && (hpPct < bot.D.retreat + .12 || this.W.underEnemyTurret(bot.pos, bot.team) ||
(!ready('Q') && !ready('E') && foes.some(f => dist(bot, f) < 280)))) {
kit.cast(slot);
return;
}
}
if (bot.rival && this.rivalSupportRecovery(bot)) return;
if (this.recover(bot, foes, false)) return;
if (bot.rival && this.rivalSkirmish(bot, foes)) return;
const target = foes.sort((a, b) => (a.hp / a.maxHp) - (b.hp / b.maxHp) || dist(bot, a) - dist(bot, b))[0] || enemy;
if (target) {
const d = dist(bot, target);
const canDash = !bot.rival || (HideOnBush.canCommit(this, bot, target, foes, { requireOpening: true }) &&
HideOnBush.safeEngageLanding(this, bot, target, target, foes));

if (target.isChamp && ready('Q') && d <= r.Q.range) { cast('Q', target); return; }
if (target.isChamp && ready('R') && kit.lastSpell === 'Q' && d <= r.R.Q.range) { cast('R', target); return; }
if (target.isChamp && ready('E') && d <= r.E.range - 60) { cast('E', target); return; }
if (target.isChamp && ready('W') && d <= r.W.range + 80 && hpPct > bot.D.retreat && canDash &&
(!this.W.underEnemyTurret(target, bot.team) || target.hp < target.maxHp * .32)) {
cast('W', target); return;
}
if (target.isChamp && ready('R') && kit.lastSpell && d <= (kit.lastSpell === 'E' ? r.E.range - 60 : r.W.range + 60) &&
(kit.lastSpell !== 'W' || (canDash && !this.W.underEnemyTurret(target, bot.team)))) {
cast('R', target); return;
}

if (!target.isChamp && ready('Q') && d <= r.Q.range && bot.mp > bot.s.mp * .45) { cast('Q', target); return; }
if (!this.W.underEnemyTurret(target, bot.team) && d < bot.s.range + 140) {
bot.target = target;
bot.dest = null;
return;
}
}
bot.target = null;
if (foes.length && dist(bot, foes[0]) < 430 && hpPct < .6) {
bot.dest = Mode.clampToLane({ x: bot.x + (bot.x - foes[0].x) * .9, y: bot.y + (bot.y - foes[0].y) * .9 });
} else if (target && !this.W.underEnemyTurret(target, bot.team)) {
bot.dest = this.approach(bot, target, Math.max(380, bot.s.range - 40));
} else {
bot.dest = this.laneMarchSpot(bot, 220);
}
},
rivalSkirmish(bot, foes) {
for (const foe of foes) this.observe(bot, foe, Game.time);
if (HideOnBush.dodge(this, bot, foes)) return true;
if (BotSocial.emote(bot, !this.W.underEnemyTurret(bot, bot.team) && !foes.some(foe => dist(bot, foe) < 950))) return true;
if (!foes.some(foe => dist(bot, foe) < 800) && HideOnBush.cannon(this, bot)) return true;
const allies = this.champsOf(bot.team).filter(a => a !== bot);
return this.useAugmentSpell(bot, foes, allies, bot.hp / bot.maxHp) || HideOnBush.probeOpponent(this, bot, foes);
},
rivalSupportRecovery(bot) {
const enemy = bot.team === _0xe94fba(0x17e) ? _0xe94fba(0x196) : _0xe94fba(0x17e);
const visibleFoes = this.champsOf(enemy).filter(unit => this.W.visibleTo(unit, bot.team) &&
Mayhem.sameRealm(bot, unit) && !Mayhem.isUntargetable(unit));
const foes = visibleFoes.filter(unit => dist(unit, bot) < 1500);
if (foes.length) bot.enemySeenAt = Game.time;
this.shopBetweenFights(bot, foes);
if (bot.shopReset && this.advanceShopReset(bot, visibleFoes)) return true;
if (HideOnBush.underPoke(bot, foes)) return this.recover(bot, visibleFoes, null, true);
const towers = this.W.structures.filter(s => s.alive && s.team === enemy && s.kind === _0xe94fba(0x19f));
this.startShopReset(bot, visibleFoes, towers);
return this.advanceShopReset(bot, visibleFoes) || Boolean(bot.recovery && this.recover(bot, visibleFoes, null)) ||
this.defendRecoveredWave(bot, visibleFoes);
},
shopBetweenFights(bot, foes) {
const now = Game.time;
if (!Mode.cur.shopAnywhere || bot.gold < 450 || now - (bot.lastShop || 0) < 2.5 ||
now - (bot.threatHitAt ?? -Infinity) < 2.8 || foes.some(e => dist(e, bot) < 925) ||
this.W.underEnemyTurret(bot, bot.team)) return;
bot.lastShop = now;
this.shop(bot);
},
 
act(b, dt) {
const K = b.kit, t = Game.time;
if (!K || b.recall || b.cannonFlight || b.snowDash || b.onlineAim) return false;
if (b.queueQ) {
b.queueQ = false;
const intent = b.eqIntent;
b.eqIntent = null;
if (K.dash && (!intent || (intent.dash === K.dash && intent.target.alive && this.W.visibleTo(intent.target, b.team) &&
Mayhem.sameRealm(b, intent.target) && !Mayhem.isUntargetable(intent.target) &&
dist(K.dash.to, HideOnBush.predict(b, intent.target, Math.max(0, K.dash.dur - K.dash.t))) <
YasuoRules.Q.eqRadius + (intent.target.r || 65) + 16 &&
(!intent.damage || intent.target.hp + HideOnBush.shield(intent.target) <= Math.min(intent.damage, intent.hp + intent.healTolerance))))) K.cast('Q');
}
if (K.locked()) return false;
if (b.emoteUntil > t) return false;
const evading = b.evade?.until > t;
let goal = evading ? b.evade.to : b.dest;
const tg = evading ? null : b.target;
if (tg) {
const alive = tg.alive && (tg.kind ? window.Lane.targetable(tg) : this.W.visibleTo(tg, b.team) &&
(b.onlineId || Mayhem.sameRealm(b, tg) && !Mayhem.isUntargetable(tg)));
const siegePlan = b.siegePlan?.target === tg && b.siegePlan.until >= t ? b.siegePlan : null;
const cover = tg.kind !== _0xe94fba(0x19f) || b.onlineId || this.towerCover(b, tg) ||
(siegePlan && tg.tgt !== b && (siegePlan.coverApproved || RivalSiege.coverTime(tg, b.team) >= .35)) || RivalSiege.canFinish(b, tg);
if (!alive || !cover) {
b.target = null;
if (!alive && b.rival && tg.isChamp) {
HideOnBush.cancelEngage(b);
b.dest = b.route = goal = null;
b.nextThink = t;
}
}
else {
const reach = b.s.range + (tg.r || 60) + 25;
const distance = dist(b, tg);
const pursuit = tg.isChamp && (b.rival || b.mode === _0xe94fba(0x1db));
const closing = pursuit && (HideOnBush.isCommitted(b, tg) || b.mode === _0xe94fba(0x1db));
if (b.rival && tg.isChamp && distance < reach + 130 && t - b.lastAttack < 1 / b.s.as) {
goal = HideOnBush.tradePosition(this, b, tg, reach, closing);
if (!goal && distance > reach) goal = HideOnBush.pursue(this, b, tg, reach);
} else if (distance > reach) goal = siegePlan?.point ||
(pursuit ? HideOnBush.pursue(this, b, tg, reach) : this.approach(b, tg, reach));
else if (t - b.lastAttack >= 1 / b.s.as) {
goal = null;
b.facing = Math.atan2(tg.y - b.y, tg.x - b.x);
K.autoAttack(tg);
} else if (!b.onlineId && tg.isChamp && b.D.aggr >= .55 && distance < reach - 50) goal = this.approach(b, tg, reach);
}
}
if (b.onlineId && !b.target && !evading && !b.onlineGate) {
const target = b.attackMove && goal ? this.W.attackMoveTarget(b.pos, b.s.range + 30, b.team)
: b.onlineAutoAttack && !goal && !b.attackStopped ? this.W.nearestEnemy(b.pos, b.s.range + 120, b.team) : null;
if (target) {
if (t - b.lastAttack >= 1 / b.s.as) K.autoAttack(target);
return false;
}
}
if (!goal || (b.rootUntil || 0) > t) return false;
const siegeMovement = !evading && b.siegePlan?.postFight && b.mode === b.siegePlan.mode ? b.siegePlan : null;
const point = this.routePoint(b, goal, siegeMovement);
if (!point) {
const distance = dist(b, goal);
const route = b.route;
const finished = route && dist(route.request, goal) < 65 && route.index >= route.points.length;
if (b.onlineId && goal === b.dest && (distance <= 12 || finished)) {
b.dest = b.route = null;
b.attackMove = false;
return false;
}
return distance > 120 ? this.blockedPath(b, dt) : false;
}
const length = dist(b, point);
if (length < 8) {
if (b.route) b.route.index++;
return false;
}
const slow = b.yiRUntil > t ? 1 : ItemEffects.slowScale(b, Math.min(LeeSinRules.slowScale(b), ZedRules.slowScale(b), AsheRules.slowScale(b), b.slowUntil > t ? .4 : b.sorakaSlowUntil > t ? 1 - SorakaRules.Q.slow : 1));
const haste = SorakaRules.renewalSpeed(b) + (K.speedBonus?.(goal) || 0);
const step = Math.min(length, b.s.ms * dt * slow * (1 + haste));
if (step <= 0) return false;
const direction = Math.atan2(point.y - b.y, point.x - b.x);
const bodies = this.bodySnapshot(b).filter(body => body.u !== b && body.u.alive !== false && (body.x - b.x) ** 2 + (body.y - b.y) ** 2 < 195 ** 2);
const champions = bodies.filter(body => !body.u.isMinion);
const structures = this.W.structures;
const healing = this.isHealingOrder(b);
const side = b.avoidSide || Math.sign(b.wing) || 1;
for (const turn of [0, .36 * side, -.36 * side, .72 * side, -.72 * side, 1.12 * side, -1.12 * side, 1.57 * side, -1.57 * side]) {
const angle = direction + turn;
const dx = Math.cos(angle), dy = Math.sin(angle);
const ahead = Math.min(length, Math.max(step, 52));
const blocked = champions.some(body => {
const vx = body.x - b.x, vy = body.y - b.y;
const projection = vx * dx + vy * dy;
if (projection <= 0) return false;
const at = Math.min(ahead, projection);
return (vx - at * dx) ** 2 + (vy - at * dy) ** 2 < Nav.bodyClearance(PATH_RADIUS, body.r) ** 2;
});
if (blocked) continue;
const next = { x: b.x + dx * step, y: b.y + dy * step };
if (!Nav.walkSegment(b.pos, next, PATH_RADIUS, structures)) continue;
const ghosted = Boolean(b.ghosted || b.items?.includes(_0xe94fba(0x160)) || ItemEffects.isGhosted?.(b));
const move = Nav.avoidMinions(b.pos, next, bodies, PATH_RADIUS, structures, side, length, ghosted);
if (!move || (healing && !this.safeHealStep(b, b.pos, move.point)) ||
(siegeMovement && !RivalSiege.allowStep(this, b, b.pos, move.point, siegeMovement)) ||
(!move.direct && champions.some(body => dist(move.point, body) < Nav.bodyClearance(PATH_RADIUS, body.r) &&
dist(move.point, body) < dist(b, body)))) continue;
b.facing = Math.atan2(move.point.y - b.y, move.point.x - b.x);
Object.assign(b.pos, move.point);
if (turn || move.side) b.avoidSide = move.side || Math.sign(turn);
if (b.route && !turn && move.direct && step === length) b.route.index++;
b.stalled = 0;
if (b.recovery) b.recovery.routeFailures = 0;
return true;
}
return this.blockedPath(b, dt);
},
blockedPath(b, dt) {
b.stalled = (b.stalled || 0) + dt;
if (b.stalled > .45) {

b.avoidSide = -(b.avoidSide || Math.sign(b.wing) || 1);
b.route = null;
const recovery = b.recovery;
if (recovery && b.dest) {
recovery.routeFailures = (recovery.routeFailures || 0) + 1;
if (recovery.routeFailures >= 2) this.abandonRecoveryPoint(b, recovery);
}
if (b.target && dist(b, b.target) > b.s.range + (b.target.r || 60)) {
b.blockedTarget = b.target;
b.blockedUntil = Game.time + .75;
b.target = null;
}
b.stalled = 0;
}
return false;
},
 
placeBars() {
for (const b of this.list) {
if (!b.bar) continue;
if (!b.alive || !this.W.visibleTo(b)) {
if (b._barVis !== false) { b._barVis = false; b.bar.style.display = _0xe94fba(0x1a8); }
continue;
}
const p = b.kit?.healthBarPosition?.() ?? this.W.toScreen(b, 230);
const vis = p.visible && p.x > -120 && p.x < this.W.W + 120 && p.y > -60 && p.y < this.W.H + 60;
if (b._barVis !== vis) { b._barVis = vis; b.bar.style.display = vis ? '' : _0xe94fba(0x1a8); }
if (!vis) continue;
const ix = (p.x + 0.5) | 0, iy = (p.y + 0.5) | 0;
if (ix !== b._barX || iy !== b._barY) {
b._barX = ix; b._barY = iy;
b.bar.style.transform = `translate3d(${ix}px,${iy}px,0) translate(-50%,-100%)`;
}
const shield = Game.shieldTotal(b);
const tot = Math.max(b.s.hp, b.hp + shield);
const hpPct = ((b.hp / tot * 200 + 0.5) | 0) * 0.5;
const shPct = ((shield / tot * 200 + 0.5) | 0) * 0.5;
if (hpPct !== b._barHp) { b._barHp = hpPct; b.barHp.style.width = hpPct + '%'; b.barShield.style.left = hpPct + '%'; }
if (shPct !== b._barSh) { b._barSh = shPct; b.barShield.style.width = shPct + '%'; }
let mpPct;
if (b.champ.id === _0xe94fba(0x1d4)) {
const spirit = YoneRules.spirit(b);
if (b._barSp !== spirit) { b._barSp = spirit; b.bar.classList.toggle(_0xe94fba(0x1dc), spirit); }
mpPct = spirit ? (((b.yoneEUntil - Game.time) / YoneRules.E.duration * 200 + 0.5) | 0) * 0.5 : 0;
} else mpPct = ((b.mp / Math.max(1, b.s.mp) * 200 + 0.5) | 0) * 0.5;
if (mpPct !== b._barMp) { b._barMp = mpPct; b.barResource.style.width = mpPct + '%'; }
if (b._barLvl !== b.level) { b._barLvl = b.level; b.barLevel.textContent = b.level; }
window.StatusFx?.bar(b.bar, b);
}
},
};
window.Bots = Bots;
