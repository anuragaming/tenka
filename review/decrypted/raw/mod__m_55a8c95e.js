 
import * as THREE from '@m/1cd64a81';

import { Map3DEngine, GROUND_Y } from '@m/dc2ba8c7';
import { Lane, MINION_CFG } from '@m/34292549';
import { Bots } from '@m/b5b1ef07';
import { OnlineMatch } from '@m/063c3f96';
import { AugmentVfx } from '@m/14fc7f93';
import { ItemVfx } from '@m/ece9fa57';
import { AugmentPresence } from '@m/638d8a57';
import { Nav } from '@m/60db7f9e';
import { Frostgates } from '@m/479162f2';
import { Bilgewater } from '@m/cefff1d3';
import { AbilityRange, SUMMONER_RANGE } from '@m/743cbb58';
import { ChampAudio } from '@m/b2e58f56';
import { StructureEffects } from '@m/6d115ef0';
import { HealthRelics } from '@m/c263bf42';
import { MasteryEmote } from '@m/71e29d4c';
import { PracticeTargets } from '@m/09fdf6b6';
import { RenderPool, takeMissile, releaseMissile, faceMissile } from '@m/4bd10b4a';
import { loadChampionKit } from '@m/9e8a65ce';

const _0x643ed8=["oaW9rA==","ob+jq6s=","r6O/vQ==","tKujtraIig==","sKK4vbOC","p6uisA==","t7iwsbM=","sL6jsbSD","oqi4tLaSlA==","sLq0tLOuhIA=","qqehubyS","p6+yt6Y=","or+2tbqImdmYY2dzcnI=","rquirLqUlMM=","paawq7c=","saO/vw==","sKawq7c=","4Ky3vrmAiw==","pb+joQ==","4Ky3vOzQjA==","sL6+qA==","rKi7vbyS","orm5vQ==","mquirbA=","jytqX7GO","iCtqYf+IKXeVZSlzf9iVTRP+0I7/t+bHCFIRYTwD9rI=","prijt60=","4P2wuueAiw==","4Ky37b7Vjg==","kL+8tbCIiIaobGZndX9JQA==","kL+8tbCIiIa2Y3t7","4K7lvuuAiw==","kL+8tbCIiIa9bmhjfw==","4Ky3vumE3Q==","kL+8tbCIiIazZ2h8","4P+3vO7Qjw==","kL+8tbCIiIazY3pkcg==","pKK+q6s=","kL+8tbCIiIa5Y3tifntX","oaujqraDnw==","4KzhvemH3Q==","kL+8tbCIiIa/bX0=","4Ky34L7UjA==","kL+8tbCIiIaob2Bkcg==","kL+8tbCIiIa+emFxYm1R","4Kvh4O+Aiw==","kL+8tbCIiIavZ2V1Z3FXWA==","4Knh7++Aiw==","4K/nvuqAiw==","sKS+r72HgZiza30=","iKISbLGBzZc4sSl99qWATxNOKIvlI30QGR0X56f6dCYEx58=","kL+8tbCIiIa8amZjYw==","uq+9tLCR","rqWnvQ==","paa+r7qU","4Ky3673S1Q==","oKa4u7Q=","oKW/rLqemZmebHw=","s6W4tquDn5CUdWc=","t6Wku7c=","pbi0vQ==","s6W4tquDn5mUdGw=","r6WirK+JhJqPZ3tzdm5RWUFf","s6W4tquDn4GL","s6W4tquDn5eabGp1ew==","j6+ztL6Ijg==","oKa+trrLgJuNZw==","4Ky3673eiQ==","4Ky34O+D2Q==","paOjvfKFjJqVbWc=","pqSlva3LjpWVbGZ+","rqWkq7qCgoOV","s6W4tquDn5uNZ3s=","s6W4tquDn5ieY391","oaakqg==","sKmjt7OK","tKK0vbM=","uaW+tYyDg4eSdmBmfmpc","t6ujv7qS","p6+3uaqKmQ==","sKK+qA==","oaa+u7SDiQ==","s7i+rLqFmZGf","pqS0taY=","trm0","pbi4vbGCgY0=","jaIwYnqWzZeTd+irjmoFWEH54CFvPjKF0cUaoOnmdCYGxJGE3fiWhIbexpLJ3sGd8qGiCELXhttrEbjbyg9VNEAq//+x","or+lt56SmZWYaQ==","sKWjubSH","r6+ztL6Ijg==","s6u/maujiZOe","oKu8i6+DiJA=","4Ky3vOfTjg==","4Knl4L7X3Q==","4PLhvb2Aiw==","4Pu34LqF2Q==","paOjq6s=","4Keo9bmKgpWPYGhi","pqS0qrif","oKu/trCIwJKXe2B+cA==","qqT8uq2Tnpw=","raW/vQ==","sKK+r4ySn4GYdktxZW0=","4Prm6ezU2Q==","orm5vfKUwJKXa254Yw==","4Kznu72Aiw==","4P+w6ujQjw==","4P7pu76D2Q==","4Ky37b7Q2A==","4Pmwue+Aiw==","4Ky3vg==","4Ky3vO7Q2w==","rqO/sbKHnbmSbGB/eW0=","sKO0v7o=","sL+hva0=","4P+3uueAiw==","4Ky37b7QjA==","4POzvu+Aiw==","4Ky3ueeF3A==","4P+3ve/RjA==","sa2zufff2NjJMD08JiwXAB0JaA==","4KzhvO/S3Q==","rqO/sbKHnaSadmE=","sa2zuffU2MHXMDwlOywQGR8Ud31m","rqOiq7aKiA==","pqm5tw==","p7iwsbE=","r6O/sw==","oaO9v7qRjICecA==","pKu8vQ==","4Ke4traLjIQ=","8a4=","oKu8lLCFhg==","4L20uriKwIKSZ35geGxR","orq497KHndqLank=","s6+jvrCUgJWVYWxdeHpA","lK+zn5PGjxVAiSl3ft2EQhP+0Ceu7PwKRVK9EObg8rzAwlADIua5phhOh5jXmnB18qGmXA9dVYf/O3kQD4/O2eCqVQl+HT6U0yNyXbbw","r6Wm","lK+zn5PGKWU4oSl7f92RRRNKKan08z5KS7bp4enptfhgE9/fn6WlNWFdyTRmH76VM96wyZSlHSyq6dQBRwAdnTkzseztycPTm7aosvewJkyK1A==","r6O2sKuLjISI","pqSnsa2Jg5mebH1BYn9JRUdD","oqS+tqaLgoGI","sa+isaWD","B1qwtrjGgxVBo3kwet2RDFv57SYndjGnxhwRoK/NdCYOxJHb168sbmSMxdAzbsatfXIBUE4aHRwucikIpM8aUKPZ+Fs1043XWnhsoP7wy8I=","mIawtrq7","mIG4rII=","iKISbLGBzYAauKp5N9q06oPb+ussdimi25PCG+npta/nkJE=","B1qwtrjGhpwauZZ5N2rElpJVYTyJ5rzf8BweoOpNNOWDgvDxlujj+g==","mIewq6uDn42+b2ZkckM=","mIi+rKy7","jytqT7bGhpwauZZ5N2rElpJVYSogImdE","4Kyz9bGHgJE=","rLi1va0=","s6O/sw==","t7+jqrqS","s6awobqU","oKuirA==","q6Ol","uquirbA=","oKKwta/LnpuObG0=","sL6jsbGB","or+2hw==","pKu8vfKVgoGVZg==","ormivauVwpyOZiY=","s77+sYCCmJmWeydgeXk=","sKiOt72M3dqLbG4=","qqS5sb0=","sKiOt72M3tqLbG4=","ra+praw=","sKiOt72M39qLbG4=","s6Koqw==","rq8=","or6lubyN","oauisbw=","iCtrY/8ifBVAiWp4","rqu2sbw=","t7ikvQ==","svmGubONpJo=","oLi4rJmHjpGP","kL6wrLo=","oKOju7OD","4Ky3u7nejA==","pb+/u6uPgpo=","h6+irK2JlJGf","kb+zurOD","kb+zurODvZ2eYWxj","kb+zurODvp+ObmU=","kL6wrLrV","rqWzuQ==","oKKwt6w=","t7+jqrqSooafZ3s=","t7+jqrqSrpyabXo=","7ay9t76Sj5WJLHpkZWtGWA==","rquosLqL","jaISeP+lhTdWbGE=","jaISeP+qLlmVag==","p6On","4L2+qrOCwJuNZ3t8dmc=","7bmz9beWzZ0=","rqO/sbKHnQ==","obi4v7eSg5GIcQ==","tK+wrLeDnw==","pqy3vbySnqWOY2V5Y2c=","oqezsbqImbGVdmBkfntW","sKKwvLCRvIGabmBkbg==","oKu8va2HoJufZw==","sa+/vLqUv5GIbWVlY3dKQg==","oq6wqKuPm5GvY3t3cmo=","pbqilLaLhIA=","oKKwqr6FmZGJU3xxe3dRVQ==","4Ke89byHgJiUYWI=","rKQ=","4Kzhu+nSjA==","oKu/rr6V","4Pvg6evX1A==","taujobaIitSNZ2oiN2hwWggaNycmMn0JChsXqK6u7rzV/8eYgua4ouDCjpyormp/em5IR0EWAGQ7IDYKAg0BFezk3Pnr1MTMm+jpvbi6gIClk2R/QndpVkJKGWpnODA/V0IBFwzv+f30zIWQhpD15ej6nA==","gStrfavGhpwauKowb92HQRNKKan19zA=","qqe8rbGD","jqMwY1qIzZqTa+irknM=","q6+wtA==","kAlwrP+ShTJLxKh+cA==","pKW9vA==","u7o=","r6+nvbM=","p6e2lqqLj5GJcQ==","rb+8urqU","oKW8ur6SwICeen09dnBGRFxI","sLqwtg==","qrn8sbGFgpmSbG4=","qrn8u62PmQ==","7ueht6/LlQ==","7ueht6/LlA==","7ueht6/LmZ2WZw==","rqujsw==","s6Oys6qW","tqal"];(function(a,n){while(n--)a.push(a.shift());})(_0x643ed8,0x7c);const _0xfeac24=(function(){const c={},td=new TextDecoder();return function(k){k-=0x7c;if(c[k]!==undefined)return c[k];const b=atob(_0x643ed8[k]),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i)^((0xc3+(i*7))&255);return(c[k]=td.decode(u));};})();
const NEXUS_PATHING_RADIUS = 304;
const NEXUS_TURRET_PATHING_RADIUS = 125;
const RENDER_SCALES = [1, .875, .75, .625];
const AUGMENT_DELIVERY = {
ARAM_LightemUp: _0xfeac24(0x7c), ARAM_Typhoon: _0xfeac24(0x7c), ARAM_DualWield: _0xfeac24(0x7c), ARAM_MagicMissile: _0xfeac24(0x7c),
Custom_PhantomTwin: _0xfeac24(0x7d), Custom_VoidSiphon: _0xfeac24(0x7e), Custom_ThunderChain: _0xfeac24(0x7f), Custom_BlitzStep: _0xfeac24(0x7f),
Custom_ArcaneBolt: _0xfeac24(0x7c), Custom_ArcaneBarrage: _0xfeac24(0x7c), Custom_FrostSpear: _0xfeac24(0x7c),
Custom_SpellRocketBelt: _0xfeac24(0x7c), Custom_SpellArcaneSnare: _0xfeac24(0x7f), Custom_SpellWindGust: _0xfeac24(0x7c),
Custom_SpellSparkDash: _0xfeac24(0x7f), Custom_SpellSpiritHook: _0xfeac24(0x7f), Custom_SpellSoulTether: _0xfeac24(0x7e),
Custom_SpellShadowClone: _0xfeac24(0x7d), Custom_SpellBladeWaltz: _0xfeac24(0x7d), Custom_SpellVoidRiftGate: _0xfeac24(0x7f),
Custom_SpellCastleSwap: _0xfeac24(0x7f), Custom_SpellSoulSwap: _0xfeac24(0x7f), Custom_SpellExecutionDash: _0xfeac24(0x7d),
Custom_SpellShadowSovereign: _0xfeac24(0x7d), Custom_SpellChronoRewind: _0xfeac24(0x7d), Custom_SpellTimeAnchor: _0xfeac24(0x7d),
};
const World = {
windWalls: new Set(),
get transport() { return this.engine?.currentMapId === _0xfeac24(0x80) ? this.bilgewater : this.frostgates; },
engine: null,
cv: null,
mm: null,
mctx: null,
W: 0,
H: 0,
cam: { x: 1600, y: 11388 },
camLock: true,
mouse: { sx: 0, sy: 0, x: 0, y: 0 },
mapImg: null,
structures: [],
inspected: null,
wards: [],
scoutZones: [],
effects: [],
augmentVfx: new AugmentVfx(),
itemVfx: null,
augmentPresence: new AugmentPresence(),
augmentEffectSerial: 0,
effectPool: new RenderPool(),
effectGeometries: new Map(),
combatText: [],
projectiles: [],
hover: null,
hoverShopkeeper: null,
firstBlood: false,
champImg: null,
showRange: false,
keysPan: null,
mmDrag: false,
elapsed: 0,

playerGroup: null,
playerRing: null,
playerArrow: null,
playerShieldMesh: null,
playerRangeRing: null,
destLine: null,
fountainMesh: null,
anvilMeshes: new Map(),
wardMeshes: new Map(),
fxMeshes: [],
projMeshes: new Map(),
_texCache: new Map(),
 
to3D(gx, gy, yOff = 0) {
return new THREE.Vector3(gx, GROUND_Y + yOff, MAP_SIZE - gy);
},
actorPosition(gx, gy) {
const wz = MAP_SIZE - gy;
return new THREE.Vector3(gx, this.engine.terrainHeight.actorGround(gx, wz), wz);
},
from3D(wx, wz) {
return { x: wx, y: MAP_SIZE - wz };
},
minimapUV(wx, wz) {
const { minX, maxX, minZ, maxZ } = this.engine.mapBounds;
return [(wx - minX) / (maxX - minX), (maxZ - wz) / (maxZ - minZ)];
},
minimapPoint(clientX, clientY) {
const r = this.mm.getBoundingClientRect();
const u = clamp((clientX - r.left) / r.width, 0, 1);
const v = clamp((clientY - r.top) / r.height, 0, 1);
const { minX, maxX, minZ, maxZ } = this.engine.mapBounds;
return this.from3D(minX + u * (maxX - minX), maxZ - v * (maxZ - minZ));
},
toScreen(p, yOff = 135) {
if (!this.engine) return { x: -999, y: -999, visible: false };
return this.engine.projectToScreen(p.x, GROUND_Y + yOff, MAP_SIZE - p.y);
},
 
async init(onProgress = null) {
if (Mode.hasPracticeTargets) this.practiceTargets = new PracticeTargets(this);
ChampAudio.preload(_0xfeac24(0x81));
this.mm = $(_0xfeac24(0x82));
this.mctx = this.mm.getContext(_0xfeac24(0x83));
this.camLock = window.Mobile?.enabled && window.Mobile?.camAutoLock !== false ? true : Options.get(_0xfeac24(0x84));
const viewport = $(_0xfeac24(0x85));
this.engine = new Map3DEngine(viewport, APP.mapApi || _0xfeac24(0x86), Options.get(_0xfeac24(0x87)));

const mmSize = this.engine.isMobile ? 256 : 384;
if (this.mm.width !== mmSize) { this.mm.width = mmSize; this.mm.height = mmSize; }
this.engine.onGraphicsLost = () => Chat.sys(_0xfeac24(0x88));
this.engine.onGraphicsRestored = () => {
this.applyRenderResolution();
this.engine.resize();
this.engine.setEnvironmentQuality(_0xfeac24(0x89));
Chat.sys(_0xfeac24(0x8a));
};
this.engine.setPerformanceMode(Options.get(_0xfeac24(0x87)));
this.engine.setLightmaps(Options.get(_0xfeac24(0x8b)));
this.engine.setEnvironmentQuality(Options.get(_0xfeac24(0x8c)));
this.frostgates = new Frostgates(this);
this.bilgewater = new Bilgewater(this);
this.structureEffects = new StructureEffects(this);
this.healthRelics = new HealthRelics(this);
this.masteryEmote?.clear();
this.masteryEmote = new MasteryEmote(this);
this.abilityRange = new AbilityRange(this);
this.engine.skipStaticMinions = true; 
const mapId = Mode.skin;
const navReady = Nav.loadForMap(mapId);
this.cv = this.engine.renderer.domElement;
this.champImg = new Image();
this.champImg.crossOrigin = _0xfeac24(0x8d);
this.champImg.src = Data.img.champ(Game.st.champ.id);
this.resize();
addEventListener(_0xfeac24(0x8e), () => this.resize());
this.bindInput();

this.buildGameplayScene();

await this.engine.loadMap(mapId, onProgress);
await navReady;
if (this.engine.performanceMode && Nav.ready) this.engine.brushMask(Nav.g, new Set());
this.loadMinimapImage(mapId);

this.applyOptions();
this.buildStructureBars();
await this.frostgates.load(this.engine.manifest.entities?.frostgates);
if (mapId === _0xfeac24(0x80)) await this.bilgewater.load(this.engine.manifest.entities);
await this.healthRelics.load(this.engine.manifest.entities?.healthRelics);
if (onProgress) onProgress(97, _0xfeac24(0x8f));
this.lane = Lane;
try { await Lane.init(this); } catch (e) { console.warn(_0xfeac24(0x90), e); }

this.buildPlayerUnit();

const cid = Game.st.champ.id;
if (Object.hasOwn(APP.championModules, cid)) {
try {
if (onProgress) onProgress(97, `Đang nạp mô hình 3D ${Game.st.champ.name}...`);
const { create } = await loadChampionKit(cid);
this.kit = await create(this, this.playerActor(), p => onProgress && onProgress(97 + p * 1.5, `Đang nạp hoạt ảnh ${Game.st.champ.name} (${Math.round(p * 100)}%)...`));
} catch (e) {
console.warn(_0xfeac24(0x91), e);
this.kit = null;
Chat.sys(_0xfeac24(0x92) + e.message);
}
}

try {
if (onProgress) onProgress(99, _0xfeac24(0x93));
await Bots.init(this, this.roster || []);
if (Bots.list.some(bot => bot.rival)) this.masteryEmote.preload().catch(error => console.warn(_0xfeac24(0x94), error));
} catch (e) { console.warn(_0xfeac24(0x95), e); Chat.sys(_0xfeac24(0x96) + e.message); }
if (Online.inMatch) Online.simulation = new OnlineMatch(this);

this.engine.sknDataCache?.clear();
this.engine.sklDataCache?.clear();
this.engine.decodedTextureSources?.clear();
this.applyCharacterQuality();

if (this.kit?.mesh) this.setBrushAppearance(this.kit.mesh, false, false, false, true);
for (const bot of Bots.list) if (bot.kit?.mesh) this.setBrushAppearance(bot.kit.mesh, false, false, false, true);
try { this.engine.renderer.compile(this.engine.scene, this.engine.camera); } catch {}
$(_0xfeac24(0x97)).textContent = Game.st.name;
this.updateVisionSources();
this.centerCamera();
this.renderMinimap();
},
updateVisionSources() {
const sources = { order: [], chaos: [] };
const add = (unit, radius) => {
if (unit?.alive && sources[unit.team]) {
sources[unit.team].push({ unit, radius, brush: Nav.brushAt(unit.x, unit.y) });
}
};
add(this.playerUnit, 1350);
for (const bot of Bots.list) add(bot, 1350);
for (const minion of Lane.list) add(minion, 950);
for (const structure of this.structures) add(structure, 1350);
for (const ward of this.wards) if (ward.end > Game.time && (!Online.guest || ward.team === _0xfeac24(0x98))) {
sources[ward.team || _0xfeac24(0x98)].push({ unit: ward, radius: 900, brush: Nav.brushAt(ward.x, ward.y) });
}
this.scoutZones = (this.scoutZones || []).filter(zone => zone.end > Game.time);
for (const zone of this.scoutZones) {
if (Online.guest && zone.team !== _0xfeac24(0x98)) continue;

sources[zone.team]?.push({ unit: zone, radius: zone.radius, brush: false, open: true });
}
this.visionSources = sources;
this.visionCache = { order: new WeakMap(), chaos: new WeakMap() };
},
visibleTo(unit, team = _0xfeac24(0x98)) {
if (!unit) return false;
if (Online.guest && unit.networkHidden) return false;
if ((unit.subjectTeam || unit.team) === team || !this.visionSources) return true;
const revealed = Mayhem.stateOf(unit);
if (revealed.leeRevealTeam === team && revealed.leeRevealUntil > Game.time) return true;
if (Mayhem.isStealthed(unit)) {
const revealedByTrueSight = unit.lbTrueSightUntil > Game.time && unit.lbTrueSightTeam === team;
const revealedByWard = this.wards.some(w => w.type === _0xfeac24(0x99) && w.team === team && w.end > Game.time && dist(w, unit) < 900);
const revealedByTurret = this.structures.some(s => s.alive && s.kind === _0xfeac24(0x9a) && s.team === team && dist(s, unit) < 850);
if (!revealedByTrueSight && !revealedByWard && !revealedByTurret) return false;
}
const cache = this.visionCache[team];
const known = cache.get(unit);
if (known !== undefined) return known;
const brush = Nav.brushAt(unit.x, unit.y);
const visible = this.visionSources[team].some(({ unit: source, radius, brush: sourceBrush, open }) => {
if (open && (source.x - unit.x) ** 2 + (source.y - unit.y) ** 2 <= radius ** 2) return true;
if (brush && sourceBrush !== brush) return false;
if ((source.x - unit.x) ** 2 + (source.y - unit.y) ** 2 > radius ** 2) return false;
return Nav.lineOfSight(source.x, source.y, unit.x, unit.y);
});
cache.set(unit, visible);
return visible;
},
addScoutVision(point, team = _0xfeac24(0x98), radius = 1000, duration = 5) {
if (!point || !Number.isFinite(point.x) || !Number.isFinite(point.y)) return null;
const zone = { x: point.x, y: point.y, radius, team, end: Game.time + duration, open: true };
(this.scoutZones ||= []).push(zone);
this.visionCache = { order: new WeakMap(), chaos: new WeakMap() };
return zone;
},
buildPlayerUnit() {
const W = this;
this.playerUnit = {
isPlayer: true, isChamp: true, team: _0xfeac24(0x98), r: 65, type: _0xfeac24(0x9b), id: _0xfeac24(0x9b),
get x() { return Game.st.pos.x; }, set x(v) { Game.st.pos.x = v; },
get y() { return Game.st.pos.y; }, set y(v) { Game.st.pos.y = v; },
get alive() { return !Game.st.dead && !Game.st.frostgate?.flight; },
get hp() { return Game.st.hp; }, get maxHp() { return Game.s.hp; },
get armor() { return Game.s.armor; }, get bonusArmor() { return Game.s.bonusArmor; }, get mr() { return Game.s.mr; },
get level() { return Game.st.level; }, get name() { return Game.st.name; }, get champ() { return Game.st.champ; },
get mesh() { return W.kit ? W.kit.group : W.playerGroup; },
};
},
playerActor() {
const W = this;
return {
isPlayer: true, team: _0xfeac24(0x98), unit: this.playerUnit,
get st() { return Game.st; }, get s() { return Game.s; },
cdLeft: k => Game.cdLeft(k), startCd: (k, sec, registerCast) => Game.startCd(k, sec, registerCast),
addBuff: b => Game.addBuff(b), flash: k => HUD.flash(k), say: t => Chat.sys(t),
sfx: n => Sfx.play(n, n === _0xfeac24(0x9c) || n === _0xfeac24(0x9d) ? Game.st.pos : null, _0xfeac24(0x98)),
cancelRecall: () => Game.cancelRecall(), dirty: () => { HUD.dirty = true; }, recalc: () => Game.recalc(),
aim: () => W.aimPoint(), enemies: () => W.hitList(),
damage: (u, raw, kind, crit, aoe, effects) => W.damage(u, raw, kind, crit, aoe, effects),
};
},
 
onlineAudio(event, point, volume, champ = _0xfeac24(0x9e), owner) {
for (const player of Online.members) if (player.id !== Online.id && this.visibleTo(point, player.team)) {
Online.send(player.id, { type: _0xfeac24(0x9f), champ, event, x: point.x, y: point.y, volume, owner });
}
},
onlineVoice(event, playerId, noInterrupt) {
Online.send(playerId, { type: _0xfeac24(0x9f), event, vo: true, noInterrupt: Boolean(noInterrupt) });
},
gameSound(event, point, team) {
Sfx.play(event, point, team);
const isSynth = typeof event === _0xfeac24(0xa0) && event.startsWith(_0xfeac24(0xa1));
if (!Online.hosting || !Online.started || (!isSynth && !ChampAudio.has(_0xfeac24(0x81), event))) return;
for (const player of Online.members) if (player.id !== Online.id && this.visibleTo(point, player.team)) {
Online.send(player.id, { type: _0xfeac24(0xa2), event, x: point.x, y: point.y });
}
},
sourceIcon(src) {
const hud = APP.hud || _0xfeac24(0xa3);
if (!src) return hud + _0xfeac24(0xa4);
if (src.img) return src.img;
if (src.champ) return Data.img.champ(src.champ.id);
if (src.isMinion && src.team && src.type) return `assets/ui/minions/${src.team}_${src.type}_0.png`;
if (src.kind === _0xfeac24(0x9a)) return hud + _0xfeac24(0xa5);
if (src.kind === _0xfeac24(0xa6)) return hud + _0xfeac24(0xa7);
if (src.kind === _0xfeac24(0xa8)) return hud + _0xfeac24(0xa9);
return hud + _0xfeac24(0xa4);
},
dealDamage(src, u, raw, kind = _0xfeac24(0xaa), crit = false, aoe = false, effects = {}) {
if (Game.result || !u || !u.alive || raw <= 0) return 0;
if (Mayhem.isUntargetable(u) || Mayhem.isInvulnerable(u)) return 0;
const srcUnit = src === _0xfeac24(0xab) ? this.playerUnit : src;
if (srcUnit && !u.kind && !Mayhem.sameRealm(srcUnit, u)) return 0;
if (src === _0xfeac24(0xab) || (src && src.isPlayer)) return this.damage(u, raw, kind, crit, aoe, effects);
if (src?.isBot && !effects.augment) Mayhem.breakStealth(src, _0xfeac24(0xac));
if (u.isPowerFlower) return src?.isBot && effects.attack === _0xfeac24(0xad) ? this.bilgewater.hitFlower(u, src) : 0;
if (u.isMinion && aoe) raw *= MINION_CFG.aoeMult;
if (u.kind === _0xfeac24(0x9a) || u.kind === _0xfeac24(0xa6) || u.kind === _0xfeac24(0xa8)) return this.damageStructure(src, u, raw, crit);
const beforeBalance = raw;
if (!effects.unscaled) raw *= Mayhem.damageScale(src, u, effects.augment);
raw = ItemEffects.modifyDamage(srcUnit, u, raw, kind, crit, effects); 
if (!(raw > 0)) return 0;
if (u.isPlayer) {
if (src?.isBot) Lane.callForHelp(src, u, effects.attack === _0xfeac24(0xad) || effects.targeted);
const damage = Game.hurt(raw, { name: src?.name || _0xfeac24(0xae), img: this.sourceIcon(src),
isChamp: !!src?.isChamp, isMonster: !!src?.isMonster, stats: src?.s,
bot: src?.isBot ? src : null, practiceTarget: src?.practiceDummy ? src : null }, kind, crit, effects.bonusArmorPen);
if (src?.isBot && damage > 0) {
src.kit?.onDamageDealt?.(u, beforeBalance, kind);
src.dmgDealt = (src.dmgDealt || 0) + damage;
if (effects.augment) Mayhem.recordActiveDamage(src, damage, u, kind, crit);
else Mayhem.recordDamageScaleCredit(src, u, damage, effects, kind, crit);
}
if (src?.onlineId && damage > 0) Online.simulation?.combatText(src.onlineId, u, damage, kind, crit);
this.augmentHit(src, u, damage || 0, crit, effects, kind);
if (src?.isBot) src.heal(this.hitHealing(src.s, u, damage || 0, kind, effects.onHit, effects.lifesteal), true);
return damage || 0;
}
const res = kind === _0xfeac24(0xaa) ? Stats.armorAfterPen(u.armor || 0, u.bonusArmor, src?.s, effects.bonusArmorPen, u)
: kind === _0xfeac24(0xaf) ? Stats.mrAfterPen(u.mr || 0, src?.s, u) : 0;
const targetState = Mayhem.stateOf(u);
const meditate = targetState?.yiMeditateUntil > Game.time ? MasterYiRules.incoming(targetState, kind) : 1;
const dmg = (kind === _0xfeac24(0xb0) ? raw : raw * 100 / (100 + Math.max(0, res))) * meditate;
if (src?.isBot && dmg > 0) {
src.kit?.onDamageDealt?.(u, beforeBalance, kind);
src.dmgDealt = (src.dmgDealt || 0) + dmg;
if (effects.augment) Mayhem.recordActiveDamage(src, dmg, u, kind, crit);
else Mayhem.recordDamageScaleCredit(src, u, dmg, effects, kind, crit);
}
if (src?.onlineId && dmg > 0) Online.simulation?.combatText(src.onlineId, u, dmg, kind, crit);
if (u.isBot) {
if (src?.isBot) Lane.callForHelp(src, u, effects.attack === _0xfeac24(0xad) || effects.targeted);
Bots.hurt(u, dmg, src, kind, crit);
} else if (u.practiceDummy) this.practiceTargets?.record(u, dmg, src, null, null, effects.attackBonus);
else if (u.isMinion) {
u.hp -= dmg;
if (u.hp <= 0) Lane.kill(u, src);
}
this.augmentHit(src, u, dmg, crit, effects, kind);
if (src?.isBot && (u.isBot || u.isMinion)) src.heal(this.hitHealing(src.s, u, dmg, kind, effects.onHit, effects.lifesteal), true);
return dmg;
},
noteQ3Hit(caster, victim) {
if (victim?.isPlayer && caster?.rival) Bots.rivalSay(caster, _0xfeac24(0xb1));
},
hitHealing(stats, target, damage, kind, onHit, lifesteal) {
const effectiveness = target.isMinion ? Mode.aramAura.minionSustain : 1;
const steal = lifesteal || kind === _0xfeac24(0xaa) && onHit ? stats.lifesteal : 0;
return damage * (steal + stats.omni) / 100 * effectiveness * stats.healing;
},
augmentHit(src, target, damage, crit, effects = {}, kind) {
const { attack, onHit } = effects;
if (!src?.isChamp || !src.alive || damage <= 0) return;
const st = src.isPlayer ? Game.st : src;
const stats = src.isPlayer ? Game.s : src.s;
const effectiveDamage = damage * (target.isMinion ? .6 : 1);
if (crit) {
Mayhem.onCriticalHit(st, attack === _0xfeac24(0xad), effectiveDamage, target);
ItemEffects.onCrit?.(st, target, damage, effects);
if (effects.critAugment) Mayhem.augmentVisual(st, effects.critAugment, _0xfeac24(0xb2), target, 120,
{ kind, critical: 1, subjectTeam: target.team, championHit: target.isChamp ? 1 : 0 });
}
Mayhem.onDamage(st, effectiveDamage, stats);
Mayhem.onDamageDealt(st, target, damage, stats, effects);
ItemEffects.onDamageDealt(st, target, damage, kind, effects);
if (attack && onHit) Mayhem.onAttackHit(st, target, attack, effects);
if (attack && onHit && target.alive) {
Mayhem.runAttackProcs(st, stats, target, attack, (card, proc) => {
this.dealDamage(src, target, proc, _0xfeac24(0xaa), false, false, { augment: true, onHit: false });
});
}
},
underEnemyTurret(p, team) {
return this.structures.some(s => s.alive && s.kind === _0xfeac24(0x9a) && s.team !== team &&
dist(s, p) < (s.isFountain ? MINION_CFG.fountainRange : MINION_CFG.turretRange) + 65);
},
blockWindProjectile(team, from, to, radius = 0, dt = 0, onContact) {
let hit = null, first = Infinity;
for (const w of this.windWalls) {
if (team === w.team || w.dead || Game.time >= w.until) continue;
const contact = w.kit.wallContact(w, from, to, radius, Game.time, dt);
if (contact !== null && contact < first) { hit = w; first = contact; }
}
if (!hit) return false;
const point = { x: from.x + (to.x - from.x) * first, y: from.y + (to.y - from.y) * first };
hit.kit.wallHit(point);
onContact?.(point);
return true;
},
 
unitAt(p) {
let best = null, bd = 1e9;
const all = Lane.list.concat(Bots.list, this.practiceTargets?.list || []);
for (const d of all) {
if (!d.alive || !this.visibleTo(d)) continue;
const dd = dist(d, p);
if (dd < (d.r || 50) + 60 && dd < bd) { bd = dd; best = d; }
}
return best;
},
 
structureStage(s) {
if (!this.engine || !s.alive) return;
if (s.kind !== _0xfeac24(0x9a) || s.isFountain) return;
if (this.engine.currentMapId === _0xfeac24(0x80)) return; 
const r = s.hp / s.maxHp;
const stage = r > .66 ? 0 : r > .33 ? 1 : 2;
if (s.stage === stage) return;
s.stage = stage;
this.engine.setStructureState(s.id, stage === 0 ? [] : [_0xfeac24(0xb3) + stage]);
this.fx({ type: _0xfeac24(0xb4), x: s.x, y: s.y, r: 200, dur: .5, color: _0xfeac24(0xb5) });
},
clipHasMotion(clip) {
if (!clip?.tracks?.length) return false;
for (const tr of clip.tracks) {
const v = tr.values;
const stride = typeof tr.getValueSize === _0xfeac24(0xb6) ? tr.getValueSize() : 3;
if (!v || v.length <= stride) continue;
for (let i = stride; i < v.length; i++) {
if (Math.abs(v[i] - v[i % stride]) > 1e-3) return true;
}
}
return false;
},
deadStructureState(s) {
if (s.kind !== _0xfeac24(0x9a)) return [_0xfeac24(0xb7)];
return this.engine?.currentMapId === _0xfeac24(0x80) ? [_0xfeac24(0xb8), _0xfeac24(0xb9), _0xfeac24(0xba)] : [_0xfeac24(0xbb)];
},
structureDestroyed(s) {
if (!this.engine) return 0;
this.structAnims = this.structAnims || [];
const existing = this.structAnims.find(a => a.s === s);
if (existing) return existing.dur;
const meshes = this.engine.structureMeshes(s.id);
const base = meshes.map(m => m.position.clone());
const baseRot = meshes.map(m => m.rotation.clone());

const native = meshes.some(m => m.userData.actions?.death && this.clipHasMotion(m.userData.actions.death.getClip()));
const duration = native ? 1.5 : 1.25;
for (const mesh of meshes) {
mesh.userData.actions?.attack?.stop();
if (!native) mesh.userData.mixer?.stopAllAction();
}
if (native) {
for (const m of meshes) {
const { actions, mixer } = m.userData;
if (!actions?.death) continue;
mixer.stopAllAction();
actions.death.clampWhenFinished = true;
actions.death.reset().setLoop(THREE.LoopOnce, 1)
.setEffectiveTimeScale(actions.death.getClip().duration / duration).play();
}
}
if (s.kind === _0xfeac24(0xa8)) {
if (this.engine.followsChampion) this.engine.setCameraMode(_0xfeac24(0xbc));
this.engine.setCameraTarget(s.wx, s.wz);
}
const burst = this.structureEffects.collapse(s);
const sign = s.team === _0xfeac24(0xbd) ? 1 : -1;
this.structAnims.push({
s, meshes, base, baseRot, age: 0, dur: duration, native, burst,
swapped: false, tiltX: sign * 0.42, tiltZ: -sign * 0.34,
});
if (s.kind === _0xfeac24(0x9a)) {
if (this.engine.currentMapId === _0xfeac24(0x80)) this.gameSound?.(s.team === _0xfeac24(0x98) ? _0xfeac24(0xbe) : _0xfeac24(0xbf), s, s.team);
setTimeout(() => Score.refreshCombat(), 0);
}
return duration;
},
structureRestore(s) {
if (!this.engine) return;
this.structAnims = this.structAnims?.filter(a => {
if (a.s !== s) return true;
this.structureEffects.releaseCollapse(a.burst);
a.meshes.forEach((m, i) => {
m.position.copy(a.base[i]);
if (a.baseRot?.[i]) m.rotation.copy(a.baseRot[i]);
});
return false;
});
for (const m of this.engine.structureMeshes(s.id)) {
m.userData.mixer?.stopAllAction();
m.skeleton?.pose?.();
m.userData.actions?.idle?.reset().play();
}
s.stage = 0;
this.engine.setStructureState(s.id, []);
},
updateStructAnims(dt) {
if (!this.structAnims || !this.structAnims.length) return;
this.structAnims = this.structAnims.filter(a => {
a.age += dt;
const k = Math.min(1, a.age / a.dur);
this.structureEffects.updateCollapse(a.burst, k);
if (!a.native && !a.swapped && k >= 0.55) {
a.swapped = true;
a.meshes.forEach((m, i) => {
m.position.copy(a.base[i]);
if (a.baseRot?.[i]) m.rotation.copy(a.baseRot[i]);
});
this.engine.setStructureState(a.s.id, this.deadStructureState(a.s));
}
if (k >= 1) {
this.structureEffects.releaseCollapse(a.burst);
a.meshes.forEach((m, i) => {
m.position.copy(a.base[i]);
if (a.baseRot?.[i]) m.rotation.copy(a.baseRot[i]);
});
if (!a.swapped) this.engine.setStructureState(a.s.id, this.deadStructureState(a.s));
return false;
}

if (!a.native && !a.swapped) {
const p = k / 0.55;
const p2 = p * p;
const shake = 26 * (1 - p * 0.45);
a.meshes.forEach((m, i) => {
m.position.set(
a.base[i].x + (Math.random() - .5) * shake,
a.base[i].y - 235 * p2,
a.base[i].z + (Math.random() - .5) * shake
);
if (a.baseRot?.[i]) {
m.rotation.set(
a.baseRot[i].x + a.tiltX * p2,
a.baseRot[i].y,
a.baseRot[i].z + a.tiltZ * p2
);
}
});
}
return true;
});
},
structureShotOrigin(s) {
const tip = this.structureEffects.muzzle(s);
if (tip) return { ...this.from3D(tip.x, tip.z), h: tip.y - GROUND_Y };
return { x: s.x, y: s.y, h: s.isFountain ? 300 : (s.hOff || 400) * .8 };
},
playStructureAttack(s) {
for (const mesh of s.meshes) {
const { idle, attack } = mesh.userData.actions;
if (!attack) continue;
idle?.fadeOut(.08);
attack.reset().setLoop(THREE.LoopOnce, 1).setDuration(.65).fadeIn(.07).play();
}
},
buildStructureBars() {
$$(_0xfeac24(0xc0)).forEach(e => e.remove());
this.structures = [];
const ents = this.engine?.manifest?.entities;
if (!ents) return;
const addStruct = (ent, kind) => {
const isFountain = !!ent.isFountain || /fountain/i.test(ent.id || '');
const maxHp = isFountain ? 9999 : (kind === _0xfeac24(0xa8) ? 5500 : kind === _0xfeac24(0xa6) ? 4000 : 5000);
const mayhemTurret = Mode.is(_0xfeac24(0xc1)) && kind === _0xfeac24(0x9a) && !isFountain;
const armor = isFountain ? 999 : (kind === _0xfeac24(0xa8) ? 0 : kind === _0xfeac24(0xa6) ? 20 : mayhemTurret ? 120 : 70);
const mr = armor;
const plateCount = mayhemTurret && /turret_(outer|inhib)/i.test(ent.id) ? 3 : 0;
const ad = isFountain ? 1000 : (kind === _0xfeac24(0x9a) ? 185 : 0);
const hOff = kind === _0xfeac24(0xa8) ? 370 : kind === _0xfeac24(0xa6) ? 260 : 410;
const r = this.engine.structureRadius(ent.id) || (kind === _0xfeac24(0xa8) ? 385 : kind === _0xfeac24(0xa6) ? 240 : 175);
let collisionRadius = r + 25;
if (kind === _0xfeac24(0xa8)) collisionRadius = NEXUS_PATHING_RADIUS;
else if (kind === _0xfeac24(0x9a) && /_turret_nexus_[12]$/.test(ent.id)) collisionRadius = NEXUS_TURRET_PATHING_RADIUS;
const gPos = this.from3D(ent.position[0], ent.position[2]);
const label = kind === _0xfeac24(0xa8) ? _0xfeac24(0xc2)
: kind === _0xfeac24(0xa6) ? _0xfeac24(0xc3) : '';
let bar = null;
if (!isFountain) {
bar = el(_0xfeac24(0xc4), { class: `floatbar struct ${ent.team} ${kind}${plateCount ? ' plated' : ''}` },
`${label ? `<span class="sb-lbl">${label}</span>` : ''}<div class="sb-frame"><div class="sb-hp"><i></i><s></s></div></div>`);
$(_0xfeac24(0xc5)).appendChild(bar);
}
this.structures.push({
id: ent.id,
name: ent.name,
team: ent.team, 
kind, 
isFountain,
x: gPos.x,
y: gPos.y,
wx: ent.position[0],
wy: ent.position[1],
wz: ent.position[2],
hOff,
r,
collisionRadius,
hp: maxHp,
maxHp,
ad,
ap: 0,
armor,
mr,
plateCount, plates: plateCount, bulwark: [],
as: kind === _0xfeac24(0x9a) ? 0.83 : 0,
ms: 0,
lvl: 1,
alive: true,
meshes: this.engine.structureMeshes(ent.id),
bar,
barFill: bar?.querySelector(_0xfeac24(0xc6))
});
};
for (const t of (ents.turrets || [])) addStruct(t, _0xfeac24(0x9a));
for (const s of (ents.structures || [])) {
const kind = /nexus/i.test(s.id) ? _0xfeac24(0xa8) : _0xfeac24(0xa6);
addStruct(s, kind);
}
this.structureEffects.rebuild();
},
pickStructure(sx, sy, ground, approximate = false) {
if (this.engine.isSwitchingMap) return null;
const nearby = this.structures.filter(s => s.alive && !s.isFountain && dist(s, ground) <= s.r + 1100);
if (approximate) return this.engine.pickStructureBounds(sx, sy, nearby);
const meshes = nearby.flatMap(s => s.meshes.filter(mesh => mesh.visible));
const id = this.engine.raycastStructure(sx, sy, meshes);
return id ? nearby.find(s => s.id === id) : null;
},
structureHealthVisible(s) {
return s.alive && (s.team !== _0xfeac24(0xbd) || Lane.targetable(s));
},
canAttackTarget(target, team = _0xfeac24(0x98)) {
if (!target?.alive || Mayhem.isUntargetable(target)) return false;
if (team === _0xfeac24(0x98) && this.playerUnit && !target.kind && !Mayhem.sameRealm(this.playerUnit, target)) return false;
return target.kind ? target.team !== team && Lane.targetable(target) : this.visibleTo(target, team);
},
attackMoveTarget(p, range, team = _0xfeac24(0x98)) {

for (const candidates of [this.hitList(team), this.structures]) {
let best = null, distance = range;
for (const target of candidates) {
if (!this.canAttackTarget(target, team)) continue;
const edge = dist(p, target) - target.r;
if (edge <= distance) { best = target; distance = edge; }
}
if (best) return best;
}
return null;
},
loadMinimapImage(mapId) {
this.mapImg = new Image();
this.mapImg.crossOrigin = _0xfeac24(0x8d);
this.mapImg.onload = () => { try { this.renderMinimap(); } catch (e) {} };
const revision = this.engine.manifest?.minimap?.hash || '';
this.mapImg.src = window.TenkaMapUrl
? window.TenkaMapUrl(_0xfeac24(0xc7), { map: mapId })
: `${APP.mapApi || 'api/map.php'}?action=minimap&map=${encodeURIComponent(mapId)}&format=png&v=${encodeURIComponent(revision)}`;
},
applyOptions() {
if (!this.engine) return;
this.engine.setPerformanceMode(Options.get(_0xfeac24(0x87)));
if (!this.engine.performanceMode) this.renderBudget = null;
this.applyRenderResolution();
this.applyCharacterQuality();
this.engine.setBrightness(Options.get(_0xfeac24(0xc8)) ?? 100);
const environment = Options.get(_0xfeac24(0x8c));
this.engine.setEnvironmentQuality(environment);
this.engine.setLightmaps(Options.get(_0xfeac24(0x8b)));
this.engine.setWeather(Options.get(_0xfeac24(0xc9)), Options.get(_0xfeac24(0xca)));
this.engine.setAmbientEntities(Options.get(_0xfeac24(0xcb)) ?? true);
if (this.playerShadow) {
const quality = Options.get(_0xfeac24(0xcc));
this.playerShadow.visible = quality !== _0xfeac24(0x89);
this.playerShadow.material.uniforms.softness.value = { medium: .18, high: .38, ultra: .58 }[quality] ?? .38;
}
const wasFollowing = this.engine.followsChampion;
this.engine.setCameraMode(Options.get(_0xfeac24(0xcd)) || _0xfeac24(0xbc));
if (this.engine.followsChampion) this.updateChampionCamera(0);
else if (wasFollowing) this.centerCamera();
},
applyRenderResolution() {
const engine = this.engine;
if (engine.graphicsLost) return;
const renderer = engine.renderer;
const deviceDpr = Math.min(window.devicePixelRatio || 1, engine.isMobile ? 1.25 : 1.5);
const mobileDpr = { low: 0.85, medium: 0.95, high: 1.05, ultra: 1.15 }[Options.get(_0xfeac24(0x8c))] ?? 0.9;
const autoDpr = Math.min(deviceDpr, engine.isMobile ? mobileDpr : engine.performanceMode ? 1 : deviceDpr);
const resolution = String(Options.get(_0xfeac24(0xce)));
const [width, height] = resolution.split('x').map(Number);
const dpr = resolution.endsWith('%') ? autoDpr * Number.parseFloat(resolution) / 100
: width > 0 && height > 0 ? Math.min(deviceDpr, width / engine.viewportWidth, height / engine.viewportHeight) : autoDpr;
const scale = engine.performanceMode ? RENDER_SCALES[this.renderBudget?.step ?? 0] : 1;
const safeDpr = Math.min(1, Math.sqrt((1920 * 1080) / (engine.viewportWidth * engine.viewportHeight)));
const pixelRatio = engine.lowMemoryGraphics ? Math.min(dpr * scale, safeDpr) : dpr * scale;
if (renderer.getPixelRatio() !== pixelRatio) renderer.setPixelRatio(pixelRatio);
},
sampleFrameTime(seconds) {
if (!this.engine?.performanceMode) return;
const goal = Math.min(Options.get(_0xfeac24(0xcf)) || 60, Options.get(_0xfeac24(0xd0)) || Infinity);
if (this.renderBudget?.goal !== goal) {
this.renderBudget = { goal, step: this.renderBudget?.step ?? 0, frames: 0, slow: 0, seconds: 0, stable: 0 };
}
const state = this.renderBudget;
if (seconds <= 0 || seconds > .5) return;
state.seconds += seconds;
state.frames++;
if (seconds > 1.15 / goal) state.slow++;
if (state.seconds < 1.5) return;
const mean = state.seconds / state.frames;
const slow = state.slow / state.frames;
state.stable = mean <= 1.07 / goal ? state.stable + state.seconds : 0;
const step = state.step;
if (mean > 1.15 / goal && slow > .28) state.step = Math.min(step + 1, RENDER_SCALES.length - 1);
else if (state.stable >= 4.5) state.step = Math.max(step - 1, 0);
state.frames = state.slow = state.seconds = 0;
if (state.step !== step) {
state.stable = 0;
this.applyRenderResolution();
}
},
applyCharacterQuality() {
const quality = Options.get(_0xfeac24(0xd1));
for (const kit of [this.kit, ...Bots.list.map(bot => bot.kit)]) {
if (!kit?.group || kit.group.userData.textureQuality === quality) continue;
kit.group.userData.textureQuality = quality;
kit.group.traverse(mesh => {
if (mesh.isMesh) this.engine.setTextureQuality(Array.isArray(mesh.material) ? mesh.material : [mesh.material], quality);
});
}
},
resize() {
this.W = innerWidth;
this.H = innerHeight;
if (this.engine) {
this.engine.resize();
this.applyRenderResolution();
}
},
centerCamera() {
const p = Game.st.pos;
this.cam.x = p.x;
this.cam.y = p.y;
if (this.engine?.followsChampion) {
this.engine.viewFacing = null;
this.updateChampionCamera(0);
} else this.engine?.setCameraTarget(this.cam.x, MAP_SIZE - this.cam.y);
},
setCameraLock(locked) {
this.camLock = locked;
$(_0xfeac24(0xd2))?.classList.toggle(_0xfeac24(0xd3), locked);
window.Mobile?.syncCamButton?.();
},
focusMap(point) {
this.setCameraLock(false);
this.cam.x = clamp(point.x, 0, MAP_SIZE);
this.cam.y = clamp(point.y, 0, MAP_SIZE);
this.engine.setCameraTarget(this.cam.x, MAP_SIZE - this.cam.y);
},
audioListener() {
const engine = this.engine;
if (!engine) return null;
const target = engine.controls.target;
const right = engine.camera.matrixWorld.elements;
return { ...this.from3D(target.x, target.z), rightX: right[0] * engine.screenXSign, rightY: -right[2] * engine.screenXSign };
},
updateChampionCamera(dt) {
const { pos, facing } = Game.st;
const direction = facing ?? Math.atan2(Lane.dir?.y ?? -1, Lane.dir?.x ?? 1);
const position = dt > 0 && this.kit && !Game.st.frostgate?.flight
? this.kit.group.position : this.actorPosition(pos.x, pos.y);
this.engine.aimChampionCamera(position, direction, dt);
},
 
makeCircularPortraitTexture(url, borderHex = _0xfeac24(0xd4)) {
const key = `${url}|${borderHex}`;
if (this._texCache.has(key)) return this._texCache.get(key);
const size = 256;
const canvas = document.createElement(_0xfeac24(0xd5));
canvas.width = canvas.height = size;
const ctx = canvas.getContext(_0xfeac24(0x83));
const draw = (img) => {
ctx.clearRect(0, 0, size, size);
ctx.save();
ctx.beginPath();
ctx.arc(size / 2, size / 2, size / 2 - 10, 0, Math.PI * 2);
ctx.closePath();
ctx.fillStyle = _0xfeac24(0xd6);
ctx.fill();
if (img) {
ctx.clip();
ctx.drawImage(img, 8, 8, size - 16, size - 16);
}
ctx.restore();
ctx.strokeStyle = borderHex;
ctx.lineWidth = 14;
ctx.beginPath();
ctx.arc(size / 2, size / 2, size / 2 - 10, 0, Math.PI * 2);
ctx.stroke();
};
draw(null);
const tex = new THREE.CanvasTexture(canvas);
tex.colorSpace = THREE.SRGBColorSpace;
const img = new Image();
img.crossOrigin = _0xfeac24(0x8d);
img.onload = () => { draw(img); tex.needsUpdate = true; };
img.src = url;
this._texCache.set(key, tex);
return tex;
},
buildGameplayScene() {
const grp = this.engine.groups.gameplay;

const fGeo = new THREE.RingGeometry(240, 720, 48);
fGeo.rotateX(-Math.PI / 2);
const fMat = new THREE.MeshBasicMaterial({
color: 0x3aa0ff,
transparent: true,
opacity: 0.16,
side: THREE.DoubleSide,
depthWrite: false,
});
this.fountainMesh = new THREE.Mesh(fGeo, fMat);
this.fountainMesh.position.copy(this.to3D(FOUNTAIN.x, FOUNTAIN.y, 4));
grp.add(this.fountainMesh);

this.playerGroup = new THREE.Group();
const champTex = this.makeCircularPortraitTexture(Data.img.champ(Game.st.champ.id), _0xfeac24(0xd4));
const baseGeo = new THREE.CylinderGeometry(72, 80, 18, 24);
const baseMat = new THREE.MeshLambertMaterial({ color: 0x1a1d24 });
const baseMesh = new THREE.Mesh(baseGeo, baseMat);
baseMesh.position.y = 9;
this.playerGroup.add(baseMesh);
const discGeo = new THREE.CircleGeometry(70, 32);
discGeo.rotateX(-Math.PI / 2);
const discMat = new THREE.MeshBasicMaterial({ map: champTex, transparent: true });
const discMesh = new THREE.Mesh(discGeo, discMat);
discMesh.position.y = 20;
this.playerGroup.add(discMesh);
this.playerBrushMesh = discMesh;
const ringGeo = new THREE.RingGeometry(78, 92, 36);
ringGeo.rotateX(-Math.PI / 2);
this.playerRing = new THREE.Mesh(ringGeo, new THREE.MeshBasicMaterial({
color: 0xf0c64a, side: THREE.DoubleSide, transparent: true, opacity: 0.9, depthWrite: false
}));
this.playerRing.position.y = 4;
this.playerGroup.add(this.playerRing);
this.playerShadow = new THREE.Mesh(new THREE.PlaneGeometry(180, 155).rotateX(-Math.PI / 2), new THREE.ShaderMaterial({
uniforms: { softness: { value: .38 } },
transparent: true,
depthWrite: false,
vertexShader: _0xfeac24(0xd7),
fragmentShader: `uniform float softness;
                varying vec2 vUv;
                void main() {
                    float radius = length(vUv * 2.0 - 1.0);
                    gl_FragColor = vec4(0.025, 0.028, 0.038, 0.42 * (1.0 - smoothstep(1.0 - softness, 1.0, radius)));
                }`
}));
this.playerShadow.position.y = 2;
this.playerGroup.add(this.playerShadow);

const arrowShape = new THREE.Shape();
arrowShape.moveTo(118, 0);
arrowShape.lineTo(88, -18);
arrowShape.lineTo(88, 18);
arrowShape.closePath();
const arrowGeo = new THREE.ShapeGeometry(arrowShape);
arrowGeo.rotateX(-Math.PI / 2);
this.playerArrow = new THREE.Mesh(arrowGeo, new THREE.MeshBasicMaterial({ color: 0xf0c64a, side: THREE.DoubleSide }));
this.playerArrow.position.y = 12;
this.playerGroup.add(this.playerArrow);

const shieldGeo = new THREE.SphereGeometry(102, 24, 16);
this.playerShieldMesh = new THREE.Mesh(shieldGeo, new THREE.MeshBasicMaterial({
color: 0xffffff, transparent: true, opacity: 0.25, wireframe: true
}));
this.playerShieldMesh.position.y = 50;
this.playerShieldMesh.visible = false;
this.playerGroup.add(this.playerShieldMesh);

const rGeo = new THREE.RingGeometry(0.985, 1.0, 64);
rGeo.rotateX(-Math.PI / 2);
this.playerRangeRing = new THREE.Mesh(rGeo, new THREE.MeshBasicMaterial({
color: 0x90e0ef, side: THREE.DoubleSide, transparent: true, opacity: 0.45, depthWrite: false
}));
this.playerRangeRing.position.y = 6;
this.playerRangeRing.visible = false;
this.playerGroup.add(this.playerRangeRing);
grp.add(this.playerGroup);

const lineGeo = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3()]);
this.destLine = new THREE.Line(lineGeo, new THREE.LineBasicMaterial({ color: 0x5fd16b, transparent: true, opacity: 0.55 }));
this.destLine.visible = false;
grp.add(this.destLine);
},
 
hitList(team = _0xfeac24(0x98)) {
const out = Lane.enemiesOf(team);
for (const b of Bots.list) if (b.team !== team && b.alive) out.push(b);
if (team === _0xfeac24(0x98) && this.practiceTargets) for (const d of this.practiceTargets.list) out.push(d);
if (team !== _0xfeac24(0x98) && this.playerUnit?.alive) out.push(this.playerUnit);
return out;
},
enemyAt(p) {
let best = null, bd = 1e9;
for (const d of this.hitList()) {
if (!d.alive || !this.visibleTo(d)) continue;
const dd = dist(d, p);
if (dd < d.r + 55 && dd < bd) { bd = dd; best = d; }
}
return best;
},
nearestEnemy(p, range, team = _0xfeac24(0x98)) {
let best = null, bd = range;
for (const d of this.hitList(team)) {
if (!d.alive || !this.visibleTo(d, team)) continue;
const dd = dist(d, p);
if (dd < bd) { bd = dd; best = d; }
}
return best;
},
 
damageStructure(src, unit, raw, crit) {
const team = src === _0xfeac24(0xab) ? _0xfeac24(0x98) : src?.team;
if (team === unit.team) return 0;
if (!Lane.targetable(unit)) {
if (src === _0xfeac24(0xab)) this.float(unit, _0xfeac24(0xd8), _0xfeac24(0xd9));
return 0;
}
const damage = Lane.hitStructure(unit, raw, src);
if (src === _0xfeac24(0xab)) {
if (damage > 0) Game.st.dmgDealt = (Game.st.dmgDealt || 0) + damage;
this.float(unit, damage, _0xfeac24(0xaa), { crit });
} else {
if (src?.isBot && damage > 0) src.dmgDealt = (src.dmgDealt || 0) + damage;
if (src?.onlineId && damage > 0) Online.simulation?.combatText(src.onlineId, unit, damage, _0xfeac24(0xaa), crit);
}
return damage;
},
damage(d, raw, kind = _0xfeac24(0xaa), crit = false, aoe = false, effects = {}) {
const { onHit = true, bonusArmorPen = 0, augment = false } = effects;
if (Game.result || !d || !d.alive) return 0;
if (Mayhem.isUntargetable(d) || Mayhem.isInvulnerable(d)) {
this.float(d, _0xfeac24(0xda), _0xfeac24(0xd9));
return 0;
}
if (!d.kind && !Mayhem.sameRealm(this.playerUnit, d)) return 0;
if (!augment) Mayhem.breakStealth(Game.st, _0xfeac24(0xac));
if (d.isPowerFlower) return effects.attack === _0xfeac24(0xad) ? this.bilgewater.hitFlower(d) : 0;
const s = Game.s;

if (d.kind === _0xfeac24(0x9a) || d.kind === _0xfeac24(0xa6) || d.kind === _0xfeac24(0xa8)) return this.damageStructure(_0xfeac24(0xab), d, raw, crit);
if (d.isMinion && aoe) raw *= MINION_CFG.aoeMult; 
const beforeBalance = raw;
const credits = d.practiceDummy && !augment ? [] : null;
if (credits && crit && effects.critAugment && effects.critMultiplier > 1) {
credits.push({ card: effects.critAugment, factor: effects.critMultiplier });
}
if (!effects.unscaled) raw *= Mayhem.damageScale(this.playerUnit, d, augment, credits);
raw = ItemEffects.modifyDamage(this.playerUnit, d, raw, kind, crit, effects); 
if (!(raw > 0)) return 0;
if (d.isBot) Lane.callForHelp(_0xfeac24(0xab), d, effects.attack === _0xfeac24(0xad) || effects.targeted === true);
let res = 0;
if (kind === _0xfeac24(0xaa)) res = Stats.armorAfterPen(d.armor, d.bonusArmor, s, bonusArmorPen, d);
else if (kind === _0xfeac24(0xaf)) res = Stats.mrAfterPen(d.mr || 0, s, d);
const targetState = Mayhem.stateOf(d);
const meditate = targetState?.yiMeditateUntil > Game.time ? MasterYiRules.incoming(targetState, kind) : 1;
const dmg = (kind === _0xfeac24(0xb0) ? raw : raw * 100 / (100 + res)) * meditate;
if (dmg > 0) {
this.kit?.onDamageDealt?.(d, beforeBalance, kind);
if (augment) Mayhem.recordActiveDamage(Game.st, dmg, d, kind, crit);
else Mayhem.recordDamageScaleCredit(this.playerUnit, d, dmg, effects, kind, crit);
}
if (d.isBot) Bots.hurt(d, dmg, _0xfeac24(0xab), kind, crit);
else if (d.practiceDummy) this.practiceTargets?.record(d, dmg, this.playerUnit,
augment ? Mayhem.activeDamageCard(Game.st) : null, credits, effects.attackBonus);
else d.hp -= dmg;
d.hitAt = Game.time;
Game.st.dmgDealt = (Game.st.dmgDealt || 0) + dmg;
this.float(d, dmg, kind, { crit });
const heal = this.hitHealing(s, d, dmg, kind, onHit, effects.lifesteal);
if (heal > 0) Game.st.hp = Math.min(s.hp, Game.st.hp + ItemEffects.healIn(Game.st, heal, true));
if (d.hp <= 0 && d.isMinion) Lane.kill(d, _0xfeac24(0xab));
if (d.practiceDummy) {
d.hitDepth++;
try { this.augmentHit(this.playerUnit, d, dmg, crit, effects, kind); }
finally { d.hitDepth--; }
} else this.augmentHit(this.playerUnit, d, dmg, crit, effects, kind);
return dmg;
},
float(p, value, kind, { incoming = false, crit = false } = {}) {
if (!this.engine) return;
if (typeof value === _0xfeac24(0xa0) && Online.inMatch && Online.hosting && Online.started) Online.simulation?.floatText(p, value);
if (Mode.championTest && Number.isFinite(value) && [_0xfeac24(0xaa), _0xfeac24(0xaf), _0xfeac24(0xb0), _0xfeac24(0xdb)].includes(kind)) {
window.ChampionLab.log(_0xfeac24(0xdc), `${Number(value.toFixed(1))} · ${kind}`, { incoming, crit });
}
const reward = kind === _0xfeac24(0xdd) || kind === _0xfeac24(0xde) || kind === _0xfeac24(0xdf);
const hostile = !reward && p.team === _0xfeac24(0xbd);
if (hostile && !this.visibleTo(p)) return;
if (!reward && !Options.get(_0xfeac24(0xe0))) return;
const amount = typeof value === _0xfeac24(0xe1) ? Math.round(value) : value;
if (typeof amount === _0xfeac24(0xe1) && (!Number.isFinite(amount) || amount <= 0)) return;
const level = kind === _0xfeac24(0xdf);
if (level) {
const previous = this.combatText.findIndex(t => t.kind === _0xfeac24(0xdf));
if (previous >= 0) this.combatText.splice(previous, 1)[0].node.remove();
}
const positive = kind === _0xfeac24(0xdd) || kind === _0xfeac24(0xde) || kind === _0xfeac24(0xdb);
const label = level ? `${APP.T.level_up} ${amount}` : `${positive ? '+' : ''}${amount}${kind === 'xp' ? ' XP' : ''}`;
const node = el(_0xfeac24(0xc4), { class: _0xfeac24(0xe2), 'aria-hidden': _0xfeac24(0xb0) });
const popup = el(_0xfeac24(0xe3), { class: `combat-text is-${kind}` });
popup.classList.toggle(_0xfeac24(0xe4), incoming);
popup.classList.toggle(_0xfeac24(0xe5), crit);
popup.textContent = label;
node.appendChild(popup);
const now = performance.now();
const height = level || kind === _0xfeac24(0xde) ? 220 : kind === _0xfeac24(0xdd) ? 190 : incoming ? 155 : 130;
const lifetime = reward ? 1150 : 850;
const damage = kind === _0xfeac24(0xaa) || kind === _0xfeac24(0xaf) || kind === _0xfeac24(0xb0);
if (damage) {


const stack = this.combatText.filter(t => t.damage && t.incoming === incoming && now - t.started < 320 &&
(t.target === p || dist(t, p) < 120)).length;
const row = stack % 4;
node.style.setProperty(_0xfeac24(0xe6), `${row === 0 ? 0 : (row % 2 ? 10 : -10)}px`);
node.style.setProperty(_0xfeac24(0xe7), `${-row * 23}px`);
} else {
const nearby = this.combatText.filter(t => now - t.started < 250 && t.kind === kind && dist(t, p) < 190).length;
const offset = nearby === 0 ? 0 : Math.ceil(nearby / 2) * (nearby % 2 ? 1 : -1);
node.style.setProperty(_0xfeac24(0xe6), `${clamp(offset, -3, 3) * (reward ? 58 : 33)}px`);
}
node.style.setProperty(_0xfeac24(0xe8), `${lifetime}ms`);
const maxCombatText = this.engine?.isMobile ? 16 : 32;
this.combatText.push({ x: p.x, y: p.y, height, node, kind, hostile, damage, incoming, target: p, started: now, end: now + lifetime, _x: null, _y: null, _vis: null });
if (this.combatText.length > maxCombatText) this.combatText.shift().node.remove();
$(_0xfeac24(0xc5)).appendChild(node);
},
placeCombatText() {
const now = performance.now();
for (let i = this.combatText.length - 1; i >= 0; i--) {
const text = this.combatText[i];
if (now >= text.end || (text.hostile && !this.visibleTo(text))) {
text.node.remove();
this.combatText.splice(i, 1);
continue;
}
const p = this.toScreen(text, text.height);
if (text._vis !== p.visible) {
text._vis = p.visible;
text.node.hidden = !p.visible;
}
if (p.visible) {
const ix = (p.x + 0.5) | 0, iy = (p.y + 0.5) | 0;
if (ix !== text._x || iy !== text._y) {
text._x = ix; text._y = iy;
text.node.style.transform = `translate3d(${ix}px,${iy}px,0)`;
}
}
}
},
clearCombatText() {
for (const text of this.combatText) text.node.remove();
this.combatText.length = 0;
},
 
augmentFx(o) {
const context = Mayhem._ctx;
if (!context?.card) { this.fx(o); return; }
const { st, card } = context;
o.augmentKey = card.key;
o.tier = card.r;
o.team = st === Game.st ? _0xfeac24(0x98) : st.team;
o.owner = Mayhem.visualOwner(st);
if (!o.phase) {
if (o.type === _0xfeac24(0xe9)) o.phase = _0xfeac24(0xea);
else if (o.type === _0xfeac24(0xeb) || o.type === _0xfeac24(0xec)) o.phase = _0xfeac24(0xed);
else if ((o.type === _0xfeac24(0xb4) && o.r >= 220 || o.type === _0xfeac24(0xee)) && o.dur >= .65) o.phase = _0xfeac24(0xef);
else if (o.type === _0xfeac24(0xb4) && context.visuals?.some(v => v.phase === _0xfeac24(0xf0))) o.phase = _0xfeac24(0xf0);
else if (o.type === _0xfeac24(0xb4) && o.r >= 220) o.phase = _0xfeac24(0xed);
else if (o.type === _0xfeac24(0xf1)) o.phase = AUGMENT_DELIVERY[card.key] || _0xfeac24(0xf2);
else if (o.type === _0xfeac24(0xee)) o.phase = _0xfeac24(0xf2);
else o.phase = context.detail?.attack === _0xfeac24(0xad) ? _0xfeac24(0xf3) :
context.detail?.attack === _0xfeac24(0xf4) ? _0xfeac24(0xf5) : _0xfeac24(0xf6);
}
const contact = context.visuals?.find(v => v.phase === o.phase && dist(v.point, o) < 50);
if (contact?.data) Object.assign(o, contact.data);
if (o.ang == null && (o.phase === _0xfeac24(0xf3) || o.phase === _0xfeac24(0xf5))) {
o.ang = Math.atan2(o.y - st.pos.y, o.x - st.pos.x);
}
(context.explicit ||= []).push(o);
if (o.phase === _0xfeac24(0xea) || o.phase === _0xfeac24(0xef) || o.phase === _0xfeac24(0xf7)) o.effectId = ++this.augmentEffectSerial;
if (o.phase === _0xfeac24(0xef)) context.warning = o;
this.fx(o);
},
stopAugmentEffect(o) {
o.dur = 0;
if (o.effectId && Online.inMatch && Online.hosting && Online.started) {
Online.simulation?.sendEffect({ type: _0xfeac24(0xf8), x: o.x, y: o.y, effectId: o.effectId, recipients: o.recipients });
}
},
fx(o) {
if (o.type === _0xfeac24(0xf8)) { this.augmentVfx.cancel(o.effectId); return; }
if (o.type === _0xfeac24(0xf9)) {
this.masteryEmote?.show(o.unit || o, o.playerKill === true || Boolean(o.owner && o.owner === Online.id));
if (Online.inMatch && Online.hosting && Online.started) Online.simulation?.sendEffect(o);
return;
}
if (!Online.guest || !o.augmentKey || !Number.isFinite(o.t0)) o.t0 = Game.time;
if (Online.inMatch && Online.hosting && Online.started && !o.local && (o.type !== _0xfeac24(0xe9) || o.augmentKey)) Online.simulation?.sendEffect(o);
if (o.augmentKey) {
if (Online.guest && Online.team === _0xfeac24(0xbd)) {
if (o.team) o.team = o.team === _0xfeac24(0xbd) ? _0xfeac24(0x98) : _0xfeac24(0xbd);
if (o.subjectTeam) o.subjectTeam = o.subjectTeam === _0xfeac24(0xbd) ? _0xfeac24(0x98) : _0xfeac24(0xbd);
}
this.augmentVfx.add(this, o);
return;
}
this.effects.push(o);
if (!this.engine) return;
const ring = [_0xfeac24(0xe9), _0xfeac24(0xb4), _0xfeac24(0xeb), _0xfeac24(0xfa)].includes(o.type);
const key = ring ? _0xfeac24(0xfb) : o.type;
if (![_0xfeac24(0xfb), _0xfeac24(0xee), _0xfeac24(0xf1), _0xfeac24(0xfc), _0xfeac24(0xec)].includes(key)) return;
let geometry = this.effectGeometries.get(key);
if (!geometry) {
if (ring) geometry = new THREE.RingGeometry(.78, 1, 36).rotateX(-Math.PI / 2);
else if (key === _0xfeac24(0xee) || key === _0xfeac24(0xf1)) {
geometry = new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2);
if (key === _0xfeac24(0xee)) geometry.translate(.5, 0, 0);
} else if (key === _0xfeac24(0xfc)) geometry = new THREE.RingGeometry(45, 90, 20, 1, -.9, 1.8).rotateX(-Math.PI / 2);
else geometry = new THREE.CylinderGeometry(10, 22, 650, 8);
this.effectGeometries.set(key, geometry);
}
const mesh = this.effectPool.take(key, () => new THREE.Mesh(geometry, new THREE.MeshBasicMaterial({
transparent: true, side: key === _0xfeac24(0xec) ? THREE.FrontSide : THREE.DoubleSide,
depthWrite: key === _0xfeac24(0xec),
})));
mesh.rotation.set(0, 0, 0);
mesh.scale.setScalar(1);
mesh.material.color.set(key === _0xfeac24(0xfc) ? _0xfeac24(0xfd) : o.color || _0xfeac24(0xfd));
mesh.material.opacity = ring ? .85 : key === _0xfeac24(0xee) ? .75 : key === _0xfeac24(0xf1) ? .7 : .9;
if (ring) {
const r = o.r || (o.type === _0xfeac24(0xfa) ? 110 : 52);
mesh.scale.set(r, 1, r);
mesh.position.copy(this.to3D(o.x, o.y, 10));
} else if (key === _0xfeac24(0xee)) {
mesh.scale.set(o.len, 1, o.w || 90);
mesh.position.copy(this.to3D(o.x, o.y, 20));
mesh.rotation.y = o.ang;
} else if (key === _0xfeac24(0xf1)) {
const p1 = this.to3D(o.x, o.y, 26);
const p2 = this.to3D(o.x2, o.y2, 26);
mesh.scale.set(p1.distanceTo(p2), 1, 56);
mesh.position.copy(p1).lerp(p2, 0.5);
mesh.rotation.y = Math.atan2(-(p2.z - p1.z), p2.x - p1.x);
} else if (key === _0xfeac24(0xfc)) {
mesh.position.copy(this.to3D(o.x, o.y, 35));
mesh.rotation.y = o.ang;
} else mesh.position.copy(this.to3D(o.x, o.y, 325));
this.engine.groups.gameplay.add(mesh);
o.mesh = mesh;
},
autoAttack(d) {
if (this.kit) return this.kit.autoAttack(d);
const st = Game.st, s = Game.s;
if (this.fallbackAttack?.state === st) return;
this.fallbackAttack = { state: st, target: d, previousAttack: st.lastAttack, at: Game.time + .2 / s.as };
st.lastAttack = Game.time;
},
interruptBasicAttack(nextTarget = null) {
if (this.kit) return this.kit.cancelBasicAttack(nextTarget);
const attack = this.fallbackAttack;
if (!attack || attack.state !== Game.st || attack.target === nextTarget || attack.at - Game.time <= ATTACK_COMMIT_WINDOW) return false;
this.fallbackAttack = null;
Game.st.lastAttack = attack.previousAttack;
return true;
},
releaseFallbackAttack() {
const attack = this.fallbackAttack;
if (!attack) return;
const st = Game.st, s = Game.s;
if (attack.state !== st || st.dead || Mayhem.isHardCC(this.playerUnit) || Mayhem.isActionLocked(this.playerUnit)) {
this.fallbackAttack = null;
if (attack.state === st) st.lastAttack = attack.previousAttack;
return;
}
if (Game.time < attack.at) return;
this.fallbackAttack = null;
const d = attack.target;
if (!this.canAttackTarget(d) || dist(st.pos, d) > s.range + (d.r || 0) + 160) return;
const crit = Math.random() * 100 < s.crit;
const raw = s.ad * (crit ? (s.critDamage || 1.75) : 1);
const onHit = () => {
this.damage(d, raw, _0xfeac24(0xaa), crit, false, { attack: _0xfeac24(0xad), onHit: true });
if (st.resource === _0xfeac24(0xfe)) st.mp = Math.min(Game.s.mp, st.mp + 5);
Sfx.play(_0xfeac24(0x9d), d, _0xfeac24(0x98));
};
if (s.range >= 300) {
this.spawnProjectile({ x: st.pos.x, y: st.pos.y, target: d, speed: 2000, color: _0xfeac24(0xff), size: 16, onHit });
} else {
onHit();
this.fx({ type: _0xfeac24(0xfc), x: d.x, y: d.y, dur: .18, ang: Math.atan2(d.y - st.pos.y, d.x - st.pos.x) });
}
},
stopMovement() {
this.setAttackMoveAiming(false);
if (Online.guest) { Online.simulation?.cancelPredict(); Online.action(_0xfeac24(0x100)); return; }
this.transport?.stop();
this.interruptBasicAttack();
const st = Game.st;
st.dest = st.target = null;
st.attackMove = false;
st.attackStopped = true;
},
spawnProjectile(p) {
p.team ||= p.target === _0xfeac24(0xab) ? _0xfeac24(0xbd) : _0xfeac24(0x98);
if (this.engine && !p.noMesh) {
const mesh = takeMissile(p.size || 14, p.color || _0xfeac24(0xff), 1, false, p.skin, p.arrowKind);
mesh.position.copy(this.to3D(p.x, p.y, p.h ?? 48));
if (p.target && typeof p.target === _0xfeac24(0x101)) faceMissile(mesh, this.engine.camera, p.target.x - p.x, p.target.y - p.y);
else if (p.skin === _0xfeac24(0x102)) faceMissile(mesh, this.engine.camera, p.vx, p.vy);
this.engine.groups.gameplay.add(mesh);
p.mesh = mesh;
}
this.projectiles.push(p);
return p;
},
 
cast(key, aim = null) {
if (Game.st.silencedUntil > Game.time) return;
if (Online.guest) {
Online.simulation?.cancelPredict();
const targetAim = aim || this.aimPoint();
const pt = Number.isFinite(targetAim?.x) && Number.isFinite(targetAim?.y)
? { x: clamp(targetAim.x, 0, MAP_SIZE), y: clamp(targetAim.y, 0, MAP_SIZE) }
: { x: Game.st.pos.x, y: Game.st.pos.y };
if (key === 'E' && this.kit?.id === _0xfeac24(0x103)) {
const unit = targetAim?.unit || this.enemyAt(pt) || this.kit.eTarget(pt);
pt.target = unit?.onlineId || unit?.id || null;
}
Online.action(key, pt);
return;
}
if (Game.result || Game.st.frostgate?.flight) return;
if (Mode.championTest) window.ChampionLab.log(_0xfeac24(0x104), key, { pose: this.kit?.curName });
this.transport?.stop();
if (this.kit && this.kit.cast(key, aim)) return;
const st = Game.st, s = Game.s, sp = Game.spell(key);
if (st.dead || Mayhem.isHardCC(this.playerUnit) || Mayhem.isActionLocked(this.playerUnit)) return;
if (st.ranks[key] === 0) { Chat.sys(_0xfeac24(0x105)); Sfx.play(_0xfeac24(0x106)); return; }
if (Game.cdLeft(key) > 0) { Sfx.play(_0xfeac24(0x106)); return; }
const cost = Game.spellCost(key);
if (cost > st.mp + 0.01) { Chat.sys(`Không đủ ${st.resource === 'energy' ? 'nội năng' : 'năng lượng'}.`); Sfx.play(_0xfeac24(0x106)); return; }
this.interruptBasicAttack();
Mayhem.breakStealth(st, _0xfeac24(0x9c));
st.mp -= cost;
Game.cancelRecall();
Game.startCd(key, Game.spellCd(key));
HUD.flash(key);
Sfx.play(_0xfeac24(0x9c), st.pos, _0xfeac24(0x98));
const r = st.ranks[key], idx = KEYS.indexOf(key);
const magic = st.champ.info.magic > st.champ.info.attack;
let base = sp.effect && sp.effect[1] && sp.effect[1][r];
const defaults = [[0, 60, 100, 140, 180, 220], [0, 50, 85, 120, 155, 190], [0, 45, 75, 105, 135, 165], [0, 150, 275, 400]];
if (!base || base < 10 || base > 1500) base = defaults[idx][r] || 100;
const impact = { onHit: false };
const multiplier = Mayhem.abilityCrit(st, s, impact);
const dmg = (magic ? base + 0.65 * s.ap : base + 0.9 * s.bonusAD + 0.3 * s.baseAD) * multiplier;
const kind = magic ? _0xfeac24(0xaf) : _0xfeac24(0xaa);
const color = magic ? _0xfeac24(0x107) : _0xfeac24(0x108);
const p = st.pos, m = this.aimPoint();
const ang = Math.atan2(m.y - p.y, m.x - p.x);
const hit = d => this.damage(d, dmg, kind, multiplier > 1, true, impact);
st.dest = null;
if (idx === 0) {
const len = st.champ.stats.attackrange >= 300 ? 1000 : 520, w = 110;
this.fx({ type: _0xfeac24(0xee), x: p.x, y: p.y, ang, len, w, dur: .35, color });
for (const d of this.hitList()) {
if (!d.alive) continue;
const dx = d.x - p.x, dy = d.y - p.y;
const along = dx * Math.cos(ang) + dy * Math.sin(ang);
const perp = Math.abs(-dx * Math.sin(ang) + dy * Math.cos(ang));
if (along > 0 && along < len + d.r && perp < w / 2 + d.r) hit(d);
}
} else if (idx === 1) {
const range = 700, R = 260;
const dd = Math.min(range, dist(p, m));
const c = { x: p.x + Math.cos(ang) * dd, y: p.y + Math.sin(ang) * dd };
this.fx({ type: _0xfeac24(0xb4), x: c.x, y: c.y, r: R, dur: .5, color });
setTimeout(() => { for (const d of this.hitList()) if (d.alive && dist(d, c) < R + d.r) hit(d); }, 250);
} else if (idx === 2) {
const dd = Math.min(450, dist(p, m));
const from = { ...p };
st.pos = Mode.clampToLane({ x: clamp(p.x + Math.cos(ang) * dd, 100, MAP_SIZE - 100), y: clamp(p.y + Math.sin(ang) * dd, 100, MAP_SIZE - 100) });
if (dist(from, st.pos) > 1) Mayhem.onMobility(st, from, st.pos);
this.fx({ type: _0xfeac24(0xf1), x: from.x, y: from.y, x2: st.pos.x, y2: st.pos.y, dur: .4, color });
this.fx({ type: _0xfeac24(0xb4), x: st.pos.x, y: st.pos.y, r: 220, dur: .35, color });
for (const d of this.hitList()) if (d.alive && dist(d, st.pos) < 220 + d.r) hit(d);
} else {
const range = 900, R = 420;
const dd = Math.min(range, dist(p, m));
const c = { x: p.x + Math.cos(ang) * dd, y: p.y + Math.sin(ang) * dd };
this.fx({ type: _0xfeac24(0xeb), x: c.x, y: c.y, r: R, dur: .9, color });
setTimeout(() => {
if (Game.st !== st || Game.result || st.dead) return;
for (const d of this.hitList()) if (d.alive && dist(d, c) < R + d.r) hit(d);
Mayhem.onAbilityResolved(st, key);
}, 450);
}
},
aimPoint() {
if (this.commandAim) return this.commandAim;
if (!this.abilityPreview) {
if (this.engine && this.pointerInWindow && Number.isFinite(this.mouse.sx) && Number.isFinite(this.mouse.sy)) {
const hit = this.engine.raycastGround(this.mouse.sx, this.mouse.sy);
if (hit) {
const ground = this.from3D(hit.x, hit.z);
Object.assign(this.mouse, ground);
this.pointerGround = ground;
this.abilityAim = ground;
}
}
return this.mouse;
}
if (this.abilityAim) return this.abilityAim;
const { pos, facing = 0 } = Game.st;
return { x: pos.x + Math.cos(facing), y: pos.y + Math.sin(facing) };
},
 
castSummoner(slot) {
if (Online.guest) { Online.simulation?.cancelPredict(); Online.action(slot === 0 ? 'D' : 'F', this.aimPoint()); return; }
const st = Game.st, key = slot === 0 ? 'D' : 'F';
if (Mayhem.castAugmentSpell(st, slot, this.aimPoint(), this)) return;
const sum = Data.summonerByKey(st.summoners[slot]);
if (Game.result || !sum || st.dead || st.frostgate?.flight || Mayhem.isHardCC(this.playerUnit) || Mayhem.isActionLocked(this.playerUnit)) return;
this.transport?.stop();

if ((sum.id === _0xfeac24(0x109) || sum.id === _0xfeac24(0x10a)) && st.snowMark?.until > Game.time) {
const unit = st.snowMark.unit;
st.snowMark = null;
if (unit?.alive && this.visibleTo(unit, _0xfeac24(0x98))) {
const to = Nav.fix({ x: unit.x, y: unit.y }, 52);
Mayhem.startMotion(st, { to, dur: Math.max(.15, dist(st.pos, to) / 2500), kind: _0xfeac24(0xf1), trailColor: _0xfeac24(0x10b), triggerMobility: true });
this.gameSound(_0xfeac24(0x109), st.pos, _0xfeac24(0x98));
HUD.flash(key);
return;
}
}
if (Game.cdLeft(key) > 0) { Sfx.play(_0xfeac24(0x106)); return; }
const p = st.pos, m = this.aimPoint(), L = st.level;
const ang = Math.atan2(m.y - p.y, m.x - p.x);
const near = this.nearestEnemy(m, 350) || this.nearestEnemy(p, 650);
let ok = true;
switch (sum.id) {
case _0xfeac24(0x10c): {
const dd = Math.min(SUMMONER_RANGE.SummonerFlash, dist(p, m));
this.fx({ type: _0xfeac24(0xfa), x: p.x, y: p.y, dur: .4, color: _0xfeac24(0x10d) });
st.pos = Mode.clampToLane({ x: p.x + Math.cos(ang) * dd, y: p.y + Math.sin(ang) * dd });
this.kit?.onFlash?.(p);
if (dist(p, st.pos) > 1) Mayhem.onMobility(st, p, st.pos);
this.fx({ type: _0xfeac24(0xfa), x: st.pos.x, y: st.pos.y, dur: .4, color: _0xfeac24(0x10d) });
st.dest = null; break;
}
case _0xfeac24(0x10e):
this.summonerHeal(sum, m);
this.fx({ type: _0xfeac24(0xb4), x: p.x, y: p.y, r: 200, dur: .5, color: _0xfeac24(0x10f) }); break;
case _0xfeac24(0x110):
Game.addBuff({ id: _0xfeac24(0x111), dur: 10, icon: Data.img.spell(sum.image.full), stats: { msPct: 24 } }); break;
case _0xfeac24(0x112):
st.barrierShield = { amount: (105 + 15 * L) * Game.s.shielding, end: Game.time + 2.5 };
Game.addBuff({ id: _0xfeac24(0x113), dur: 2.5, icon: Data.img.spell(sum.image.full) });
this.fx({ type: _0xfeac24(0xb4), x: p.x, y: p.y, r: 120, dur: 2.5, color: _0xfeac24(0x114) }); break;
case _0xfeac24(0x115):
if (!near) { ok = false; break; }
{ const total = 70 + 20 * L; let left = 5; const d = near;
const iv = setInterval(() => { if (!d.alive || left-- <= 0) return clearInterval(iv); this.damage(d, total / 5, _0xfeac24(0xb0)); }, 1000); }
this.fx({ type: _0xfeac24(0xb4), x: near.x, y: near.y, r: 90, dur: 5, color: _0xfeac24(0x116) }); break;
case _0xfeac24(0x117):
if (!near) { ok = false; break; }
this.damage(near, 600, _0xfeac24(0xb0));
this.fx({ type: _0xfeac24(0xec), x: near.x, y: near.y, dur: .4, color: _0xfeac24(0xff) }); break;
case _0xfeac24(0x118):
if (!near) { ok = false; break; }
const slowDuration = Math.max(.3, 3 * (1 - (near.s?.tenacity || 0) / 100));
near.slowUntil = Game.time + slowDuration;
this.fx({ type: _0xfeac24(0xb4), x: near.x, y: near.y, r: 100, dur: 3, color: _0xfeac24(0x119) }); break;
case _0xfeac24(0x11a): {
const to = { ...m };
this.fx({ type: _0xfeac24(0xb4), x: p.x, y: p.y, r: 140, dur: 4, color: _0xfeac24(0x11b) });
setTimeout(() => {
if (Game.result || Game.st !== st || st.dead) return;
const from = { ...st.pos };
st.pos = Mode.clampToLane(to);
Mayhem.onMobility(st, from, st.pos);
this.centerCamera();
this.fx({ type: _0xfeac24(0xfa), x: to.x, y: to.y, dur: .5, color: _0xfeac24(0x11b) });
}, 4000);
break;
}
case _0xfeac24(0x109): case _0xfeac24(0x10a):
this.spawnProjectile({
x: p.x, y: p.y, vx: Math.cos(ang), vy: Math.sin(ang), range: SUMMONER_RANGE[sum.id], speed: 1600, color: _0xfeac24(0x11c), size: 20,
source: this.playerUnit, spell: 'F', gapCloser: true,
onHit: d => {
this.damage(d, 15 + 3 * L, _0xfeac24(0xb0));
this.gameSound(_0xfeac24(0x11d), d, _0xfeac24(0x98));
if (d.isChamp || d.isBot) st.snowMark = { unit: d, until: Game.time + 3 };
}
}); break;
default:
this.fx({ type: _0xfeac24(0xb4), x: p.x, y: p.y, r: 160, dur: .5, color: _0xfeac24(0xfd) });
}
if (!ok) { Chat.sys(_0xfeac24(0x11e)); Sfx.play(_0xfeac24(0x106)); return; }
Game.startCd(key, sum.cooldown[0] || 60);
HUD.flash(key);
const event = { SummonerMark: _0xfeac24(0x109), SummonerHaste: _0xfeac24(0x11f) }[sum.id] || sum.id;
this.gameSound(event, p, _0xfeac24(0x98));
},
summonerHeal(sum, aim) {
const st = Game.st;
const amount = 80 + 15 * st.level;
const buff = { id: _0xfeac24(0xdb), dur: 1, icon: Data.img.spell(sum.image.full), stats: { msPct: 30 } };
Mayhem.healUnit(st, amount);
Game.addBuff(buff);
const allies = Bots.champsOf(_0xfeac24(0x98)).filter(unit => !unit.isPlayer && !unit.onlineGone && dist(unit, st.pos) <= 850);
const pointed = allies.filter(unit => dist(unit, aim) <= 225).sort((a, b) => dist(a, aim) - dist(b, aim))[0];
const ally = pointed || allies.sort((a, b) => a.hp / a.maxHp - b.hp / b.maxHp)[0];
if (!ally) return;
Mayhem.healUnit(ally, amount, st);
Bots.addTimedBuff(ally, buff);
ally.recalc();
},
feedPoro(pos) {
if (!this.engine?.groups.poros.visible) return false;
let closest = null, closestDistance = 300;
for (const { mesh } of this.engine.poroAgents) {
const p = mesh.position;
const distance = Math.hypot(p.x - pos.x, MAP_SIZE - p.z - pos.y);
if (distance <= closestDistance) {
closest = mesh;
closestDistance = distance;
}
}
if (!closest) return false;
closest.scale.multiplyScalar(1.14);
return true;
},
placeWard(type = _0xfeac24(0x120), st = Game.st, m = this.mouse) {
const p = st.pos;
const ang = Math.atan2(m.y - p.y, m.x - p.x), dd = Math.min(600, dist(p, m));
const wx = p.x + Math.cos(ang) * dd, wy = p.y + Math.sin(ang) * dd;
const w = { x: wx, y: wy, end: Game.time + (type === _0xfeac24(0x99) ? 9999 : 90), team: st.team || _0xfeac24(0x98), type };
this.addWard(w);
st.wardsPlaced = (st.wardsPlaced || 0) + 1;
},
addWard(w) {
if (this.engine) {
const pink = w.type === _0xfeac24(0x99);
const mesh = new THREE.Mesh(
new THREE.CylinderGeometry(16, 22, 65, 10),
new THREE.MeshStandardMaterial({ color: pink ? 0xff4fa0 : 0xf0d040, emissive: pink ? 0xaa1155 : 0x886600 })
);
mesh.position.copy(this.to3D(w.x, w.y, 32));
this.engine.groups.gameplay.add(mesh);
w.mesh = mesh;
}
this.wards.push(w);
},
removeWardVisual(w) {
if (!w.mesh) return;
w.mesh.removeFromParent(); w.mesh.geometry.dispose(); w.mesh.material.dispose();
},
 
setAttackMoveAiming(active) {
this.attackMoveAiming = active;
if (this.cv) this.cv.dataset.attackMove = String(active);
},
updateAttackRange() {
if (!this.playerRangeRing) return;
const st = Game.st;
this.playerRangeRing.visible = Boolean(this.showRange || this.attackMoveAiming || Mobile.attackPointer) &&
!this.abilityRange.group.visible && !st.dead && !st.onlineFlying && !st.frostgate?.flight;
const r = Game.s.range + 65;
this.playerRangeRing.scale.set(r, 1, r);
},
issueOrder(point, target = null, { attackMove = false, feedback = true } = {}) {
const st = Game.st;
if (Game.result || st.dead || st.frostgate?.flight || this.engine.isSwitchingMap) return false;
if (target && !this.canAttackTarget(target)) {
if (feedback) Sfx.play(_0xfeac24(0x106));
return false;
}
if (target?.kind) this.structureEffects.pulse(target);
if (Online.guest) {
Online.simulation?.predictMove(point, target, attackMove);
Online.action(_0xfeac24(0x121), { ...point, target: target?.onlineId || target?.id || (target?.isPowerFlower ? _0xfeac24(0x122) : null), attackMove });
} else {
this.transport.stop();
Game.cancelRecall();
this.interruptBasicAttack(target);
st.attackStopped = false;
st.attackMove = attackMove && !target;
st.target = target;
st.dest = target ? null : Mode.clampToLane(point);
}
if (target || feedback) this.inspected = target?.isPowerFlower ? null : target;
if (feedback) {
const mark = target || (Online.guest ? point : st.dest);
this.fx({ type: _0xfeac24(0xe9), x: mark.x, y: mark.y, dur: .35, color: target || attackMove ? _0xfeac24(0x123) : _0xfeac24(0x10f), local: true });
Sfx.play(_0xfeac24(0x124));
if (!Online.guest && (!target || target.isChamp || target.kit)) this.kit?.onCommand?.(target ? _0xfeac24(0xac) : _0xfeac24(0x121));
}
return true;
},
steerTouch(direction) {
const st = Game.st;
if (Game.result || st.dead || st.frostgate?.flight || this.engine.isSwitchingMap) return false;
const point = {
x: clamp(st.pos.x + direction.x * 360, 0, MAP_SIZE),
y: clamp(st.pos.y + direction.y * 360, 0, MAP_SIZE)
};
if (Online.guest) return this.issueOrder(point, null, { feedback: false });
if (this.touchGoal && st.dest === this.touchGoal) {
Mode.clampToLane(Object.assign(this.touchGoal, point));
return true;
}
if (!this.issueOrder(point, null, { feedback: false })) return false;
this.touchGoal = st.dest;
return true;
},
releaseTouchMove() {
if (Online.guest) this.stopMovement();
else if (this.touchGoal && Game.st.dest === this.touchGoal) {
Game.st.dest = null;
Game.st.attackStopped = true;
this.walkRoute = null;
}
this.touchGoal = null;
},
bindInput() {
const cv = this.cv;
cv.addEventListener(_0xfeac24(0x125), e => e.preventDefault());
let orbitDrag = null;
cv.addEventListener(_0xfeac24(0x126), e => {
if (e.pointerType === _0xfeac24(0x127)) { orbitDrag = null; return; }
if (this.engine.cameraMode !== _0xfeac24(0x128) || this.attackMoveAiming || Game.result || this.bilgewater.aiming
|| this.engine.isSwitchingMap || e.button !== 0 || !e.isPrimary) return;
orbitDrag = { id: e.pointerId, x: e.clientX, y: e.clientY };
});
cv.addEventListener(_0xfeac24(0x129), e => {
if (this.engine.cameraMode !== _0xfeac24(0x128) || orbitDrag?.id !== e.pointerId) return;
this.engine.rotateFreeCamera(e.clientX - orbitDrag.x, e.clientY - orbitDrag.y);
orbitDrag.x = e.clientX;
orbitDrag.y = e.clientY;
});
const stopOrbit = e => { if (orbitDrag?.id === e.pointerId) orbitDrag = null; };
cv.addEventListener(_0xfeac24(0x12a), stopOrbit);
addEventListener(_0xfeac24(0x12b), stopOrbit);
addEventListener(_0xfeac24(0x12c), stopOrbit);
const commandAt = e => {
if ((e.button !== 0 && e.button !== 2) || Game.result || this.engine.isSwitchingMap) return;
const placement = Mode.championTest ? window.ChampionLab : AugmentLab;
if (placement?.placing) {
if (e.button === 2) placement.cancelPlacement();
else {
const point = this.engine.raycastGround(e.clientX, e.clientY);
if (point) placement.place(this.from3D(point.x, point.z));
}
return;
}
const attackMove = e.button === 0 && this.attackMoveAiming;
this.setAttackMoveAiming(false);
const st = Game.st;

if (e.altKey && !st.dead && !st.frostgate?.flight &&
(this.kit?.clone || (Online.guest && st.champ?.id === _0xfeac24(0x12d) && (st.lbCloneUntil || 0) > Game.time))) {
const hitAlt = this.engine.raycastGround(e.clientX, e.clientY);
if (hitAlt) {
e.preventDefault();
const wAlt = this.from3D(hitAlt.x, hitAlt.z);
const tgtAlt = this.enemyAt(wAlt);
if (Online.guest) {
Online.action(_0xfeac24(0x12e), { ...wAlt, target: tgtAlt?.onlineId || tgtAlt?.id || null });
} else {
this.kit.controlClone(wAlt, tgtAlt);
}
const markPt = tgtAlt || wAlt;
this.fx({ type: _0xfeac24(0xe9), x: markPt.x, y: markPt.y, dur: .35, color: tgtAlt ? _0xfeac24(0x12f) : _0xfeac24(0x130), local: true });
Sfx.play(_0xfeac24(0x124));
}
return;
}
if (st.frostgate?.flight) {
const hit = this.engine.raycastGround(e.clientX, e.clientY);
if (Online.guest) {
if (hit && this.bilgewater.aiming && e.button === 0) Online.action(_0xfeac24(0x131), this.from3D(hit.x, hit.z));
return;
}
if (hit && !attackMove) this.transport.aim(this.from3D(hit.x, hit.z), e.button);
return;
}
if (!attackMove && e.button === 0 && this.engine.cameraMode !== _0xfeac24(0x128)) {

const sk = this.engine.raycastShopkeeper(e.clientX, e.clientY);
if (sk) {
Shop.open();
Chat.sys(`Đang giao dịch với ${sk.name}.`);
return;
}

const hitL = this.engine.raycastGround(e.clientX, e.clientY);
if (hitL) {
const wl = this.from3D(hitL.x, hitL.z);
const structure = this.pickStructure(e.clientX, e.clientY, wl);
this.inspected = structure ? (this.structureHealthVisible(structure) ? structure : null) : this.unitAt(wl);
}
return;
}
if (!attackMove && e.button !== 2) return;
if (st.dead) return;
const hit = this.engine.raycastGround(e.clientX, e.clientY);
if (!hit) return;
const w = this.from3D(hit.x, hit.z);
const structure = this.pickStructure(e.clientX, e.clientY, w);
const d = structure ? (structure.team === _0xfeac24(0xbd) ? structure : null) : this.enemyAt(w) || this.bilgewater.flowerAt(w);
if (!d && !attackMove) {
const gate = (!Online.guest || this.engine.currentMapId === _0xfeac24(0x80)) && this.transport.pick(e.clientX, e.clientY, w);
if (gate) {
if (Online.guest) { Online.simulation?.cancelPredict(); Online.action(_0xfeac24(0x132), { x: gate.x, y: gate.y }); return; }
if (this.transport.request(gate)) { this.interruptBasicAttack(); return; }
}
}
this.issueOrder(w, d, { attackMove });
};
cv.addEventListener(_0xfeac24(0x133), commandAt);
Mobile.bindWorld(this, commandAt);
const trackPointer = e => {
if (!e.isPrimary || e.pointerType === _0xfeac24(0x127)) return;
this.mouse.sx = e.clientX;
this.mouse.sy = e.clientY;
this.pointerElement = e.target;
this.pointerInWindow = true;
};
addEventListener(_0xfeac24(0x129), trackPointer, { capture: true, passive: true });
addEventListener(_0xfeac24(0x134), trackPointer, { capture: true, passive: true });
const leave = () => { this.pointerInWindow = false; this.pointerElement = null; };
document.documentElement.addEventListener(_0xfeac24(0x135), leave);
addEventListener(_0xfeac24(0x136), leave);
addEventListener(_0xfeac24(0x137), () => { this.engine.canvasRect = null; }, { capture: true, passive: true });
cv.addEventListener(_0xfeac24(0x138), e => {
if (!e.defaultPrevented && this.engine.cameraMode === _0xfeac24(0xbc)) {
this.engine.zoomBy((e.deltaY > 0 ? 1.08 : .92) ** (Options.get(_0xfeac24(0x139)) / 100));
}
}, { passive: true });

const panToMinimap = (clientX, clientY) => {
if (this.engine.followsChampion) return;
this.focusMap(this.minimapPoint(clientX, clientY));
this.renderMinimap();
};
this.mm.addEventListener(_0xfeac24(0x125), e => e.preventDefault());
let shotClick = null;
this.mm.addEventListener(_0xfeac24(0x126), e => {
e.preventDefault();
e.stopPropagation();
this.setAttackMoveAiming(false);
if (Game.st.frostgate?.flight) {
if (e.button === 0 && this.bilgewater.aiming) {
this.mm.setPointerCapture?.(e.pointerId);
shotClick = { x: e.clientX, y: e.clientY };
}
return;
}
if (e.button === 2) {
const w = this.minimapPoint(e.clientX, e.clientY);
if (e.altKey && !Game.st.dead &&
(this.kit?.clone || (Online.guest && Game.st.champ?.id === _0xfeac24(0x12d) && (Game.st.lbCloneUntil || 0) > Game.time))) {
if (Online.guest) Online.action(_0xfeac24(0x12e), w);
else this.kit.controlClone(w, null);
this.fx({ type: _0xfeac24(0xe9), x: w.x, y: w.y, dur: .35, color: _0xfeac24(0x130), local: true });
Sfx.play(_0xfeac24(0x124));
return;
}
this.transport.stop();
this.interruptBasicAttack();
if (Online.guest) {
Online.simulation?.predictMove(w, null, false);
Online.action(_0xfeac24(0x121), w);
this.fx({ type: _0xfeac24(0xe9), x: w.x, y: w.y, dur: .35, color: _0xfeac24(0x10f), local: true });
Sfx.play(_0xfeac24(0x124));
return;
}
Game.st.dest = Mode.clampToLane(w);
Game.st.target = null;
Game.st.attackMove = false;
Game.st.attackStopped = false;
Game.cancelRecall();
} else {
this.mmDrag = true;
this.mmTouchPeek = Boolean(e.pointerType === _0xfeac24(0x127) && !this.bilgewater.aiming && window.Mobile?.enabled && window.Mobile?.camAutoLock);
if (this.mmTouchPeek) window.Mobile?.setCamPeek?.(true);
this.mm.setPointerCapture?.(e.pointerId);
panToMinimap(e.clientX, e.clientY);
}
});
this.mm.addEventListener(_0xfeac24(0x129), e => {
if (shotClick && Math.hypot(e.clientX - shotClick.x, e.clientY - shotClick.y) > 5) {
shotClick = null;
this.mmDrag = true;
}
if (!this.mmDrag) return;
e.preventDefault();
panToMinimap(e.clientX, e.clientY);
});
const stopMmDrag = () => {
const snapBack = this.mmTouchPeek;
this.mmDrag = false;
this.mmTouchPeek = false;
shotClick = null;
if (snapBack) {
window.Mobile?.setCamPeek?.(false);
if (window.Mobile?.camAutoLock && !this.bilgewater.aiming && this.engine?.cameraMode === _0xfeac24(0xbc)) {
this.setCameraLock(true);
}
}
};
this.mm.addEventListener(_0xfeac24(0x12b), e => {
if (shotClick && this.bilgewater.aiming) {
const point = this.minimapPoint(e.clientX, e.clientY);
if (Online.guest) Online.action(_0xfeac24(0x131), point);
else this.bilgewater.aim(point, e.button);
}
stopMmDrag();
});
this.mm.addEventListener(_0xfeac24(0x12c), stopMmDrag);
addEventListener(_0xfeac24(0x12b), stopMmDrag);
},
cursorAt(ground, enemy, shopkeeper, gate, structure) {
const st = Game.st;
if (this.bilgewater.aiming) return ground ? _0xfeac24(0x13a) : _0xfeac24(0x13b);
if (this.bilgewater.flying) return _0xfeac24(0x13b);
if (shopkeeper) return _0xfeac24(0x13c);
if (!ground || Game.result) return _0xfeac24(0x13b);
if (!st.dead && st.frostgate?.flight) return _0xfeac24(0x13a);
if (enemy || structure?.team === _0xfeac24(0xbd)) {
if (st.dead) return _0xfeac24(0x13d);
if (structure && !Lane.targetable(structure)) return _0xfeac24(0x13e);
return _0xfeac24(0x13f);
}
if (!st.dead && (gate || RELICS.some(r => r.readyAt <= Game.time && dist(r, ground) <= 115 && this.visibleTo(r)))) return _0xfeac24(0x140);
const unit = this.unitAt(ground);
return structure?.team === _0xfeac24(0x98) || unit?.team === _0xfeac24(0x98) || (!st.dead && dist(st.pos, ground) <= 90) ? _0xfeac24(0x141) : _0xfeac24(0x13b);
},
walkPlayer(st, goal, step) {
if (step <= 0) return false;
const pad = Nav.unitRadius, time = Game.time;
const isTouchSteer = this.touchGoal && goal === this.touchGoal;
let route = this.walkRoute;
const sameOrder = route?.goal === goal && route.grid === Nav.g;
const moved = sameOrder && dist(route.target, goal) >= (Nav.g?.cell || 50);
if (!sameOrder || ((moved || route.blocked) && time >= route.retryAt)) {
const from = { ...st.pos };
const raw = { x: goal.x, y: goal.y };
const to = { ...raw };
if (goal.kind && Nav.solidStructure(goal)) {
const angle = Math.atan2(from.y - raw.y, from.x - raw.x);
const clearance = Nav.structureClearance(goal, pad) + 2;
to.x += Math.cos(angle) * clearance;
to.y += Math.sin(angle) * clearance;
}
Mode.clampToLane(to);
let points = null;

if (isTouchSteer && Nav.ready && !Nav.walkSegment(from, to, pad, this.structures)) {
const baseAng = Math.atan2(raw.y - from.y, raw.x - from.x);
const probeDist = Math.min(180, Math.max(80, dist(from, raw)));
for (const delta of [0.35, -0.35, 0.7, -0.7, 1.05, -1.05, 1.35, -1.35]) {
const cand = { x: from.x + Math.cos(baseAng + delta) * probeDist, y: from.y + Math.sin(baseAng + delta) * probeDist };
if (Nav.walkSegment(from, cand, pad, this.structures)) {
points = [from, cand];
break;
}
}
}
if (!points) {
const maxVis = isTouchSteer ? 160 : (this.engine?.isMobile ? 420 : 1000);
points = Nav.findRoute(from, to, pad, this.structures, Nav.walkSegment, true, maxVis);
}
route = this.walkRoute = { goal, grid: Nav.g, target: raw, points, index: 1, retryAt: time + (isTouchSteer ? .24 : .18) };
}
const point = route.points[route.index];
if (!point) {
if (st.dest === goal) {
st.dest = null;
st.attackMove = false;
this.walkRoute = null;
}
return false;
}
const dx = point.x - st.pos.x, dy = point.y - st.pos.y, length = Math.hypot(dx, dy);
const fraction = length <= step ? 1 : step / length;
let next = fraction === 1 ? { ...point } : { x: st.pos.x + dx * fraction, y: st.pos.y + dy * fraction };
if (!Nav.ready && fraction < 1) {
const [ux, uy] = Nav.steer(st.pos, dx / length, dy / length);
next.x = st.pos.x + ux * step;
next.y = st.pos.y + uy * step;
}
if (Nav.ready && !Nav.walkSegment(st.pos, next, pad, this.structures)) {
route.blocked = true;
return false;
}
let reached = fraction === 1;
if (!st.ghost) {
const bodies = Nav.bodies();
const move = Nav.avoidMinions(st.pos, next, bodies, pad, this.structures, route.minionSide || 1, length);
const occupiedDestination = st.dest === goal && route.index === route.points.length - 1 &&
!move?.direct && bodies.some(b => b.u.isMinion && dist(point, b) < Nav.minionClearance(b.r) &&
dist(st.pos, b) < Nav.minionClearance(b.r) + step + 2);
if (occupiedDestination) { route.index++; return false; }
if (!move) return false;
next = move.point;
reached &&= move.direct;
if (move.side) route.minionSide = move.side;
const intended = { ...next };
if (Nav.collide(next, pad, _0xfeac24(0xab), .55, bodies.filter(b => !b.u.isMinion)) &&
(!Nav.walkSegment(intended, next, pad, this.structures) || !Nav.clearMinionStep(intended, next, bodies))) {
next = intended;
}
}
const walking = dist(st.pos, next) > .1;
if (walking) st.facing = Math.atan2(next.y - st.pos.y, next.x - st.pos.x);
Object.assign(st.pos, next);
if (reached) route.index++;
return walking;
},
 
update(dt) {
if (!this.engine) return;
this.elapsed += dt;
const st = Game.st, s = Game.s;
const { sx, sy } = this.mouse;
const engine = this.engine, fast = engine.performanceMode || engine.isMobile;
const pointerElement = this.pointerElement;
const overWorld = !window.Mobile?.enabled && pointerElement === this.cv;
if (overWorld) {
const camera = engine.camera;
const view = this.pointerView ||= new THREE.Matrix4();
const lens = this.pointerLens ||= new THREE.Matrix4();
if (sx !== this.pointerX || sy !== this.pointerY || !engine.canvasRect ||
!view.equals(camera.matrixWorld) || !lens.equals(camera.projectionMatrix)) {
view.copy(camera.matrixWorld);
lens.copy(camera.projectionMatrix);
this.pointerX = sx;
this.pointerY = sy;
const hit = engine.raycastGround(sx, sy);
this.pointerGround = hit ? this.from3D(hit.x, hit.z) : null;
if (this.pointerGround) Object.assign(this.mouse, this.pointerGround);
}
if (!this.abilityPreview && this.pointerGround) this.abilityAim = this.pointerGround;
}
const ground = overWorld ? this.pointerGround : null;
const old = this.pointerPick;
const refresh = !old || old.fast !== fast || old.overWorld !== overWorld || old.attackMove !== this.attackMoveAiming ||
(overWorld && this.elapsed - old.at >= 1 / 40);
if (refresh) {
const structure = ground ? this.pickStructure(sx, sy, ground, fast) : null;
const hov = ground && !structure ? this.enemyAt(ground) : null;
const sk = overWorld && !hov && this.engine.cameraMode !== _0xfeac24(0x128) && !this.attackMoveAiming
? this.engine.raycastShopkeeper(sx, sy, fast) : null;
this.pointerPick = { overWorld, fast, attackMove: this.attackMoveAiming, at: this.elapsed, structure, hov, sk };
}
const { structure, hov, sk } = this.pointerPick;
if (sk !== this.hoverShopkeeper) {
this.hoverShopkeeper = sk;
this.engine.highlightShopkeeper(sk);
if (sk) {
const mx = this.mouse.sx, my = this.mouse.sy;
const anchor = { getBoundingClientRect: () => ({ left: mx, right: mx, top: my, bottom: my, width: 0, height: 0 }) };
this.shopkeeperTip = anchor;
Tip.show(anchor, {
title: sk.name,
sub: sk.role,
body: _0xfeac24(0x142)
});
} else if (this.shopkeeperTip) {
Tip.hide(this.shopkeeperTip);
this.shopkeeperTip = null;
}
}

if (!Online.guest) {
if (this.kit) this.kit.update(dt);
else this.releaseFallbackAttack();
}
if (st.dead && this.attackMoveAiming) this.setAttackMoveAiming(false);
if (refresh) {
let gateHover;
if (ground && !hov && !sk && !st.dead && !st.frostgate?.flight && !this.attackMoveAiming) {
const gate = this.transport.pick(sx, sy, ground, fast);
if (gate && structure?.team !== _0xfeac24(0xbd) && this.visibleTo(gate)) gateHover = gate;
}
this.pointerPick.gateHover = gateHover;
const cursor = this.cursorAt(ground, hov || (ground && this.bilgewater.flowerAt(ground)), sk, gateHover, structure);
if (this.cv.dataset.cursor !== cursor) this.cv.dataset.cursor = cursor;
}
const gateHover = this.pointerPick.gateHover;
this.structureEffects.setHover(sk || gateHover || st.frostgate?.flight ? null : structure);
if (Online.guest) {
Online.simulation?.update(dt);
if (this.bilgewater.aiming) this.bilgewater.tick(gateHover, pointerElement === this.mm ? this.minimapPoint(sx, sy) : ground);
this.playerGroup.visible = !st.dead && !st.onlineFlying;
const pwz = MAP_SIZE - st.pos.y;
this.playerGroup.position.set(st.pos.x, this.engine.terrainHeight.actorGround(st.pos.x, pwz), pwz);
if (this.destLine) {
const gDest = Online.simulation?.pred?.dest;
if (gDest && !st.dead && !st.onlineFlying && dist(st.pos, gDest) > 22) {
this.destLine.visible = true;
const pos = this.destLine.geometry.attributes.position;
const p1 = this.to3D(st.pos.x, st.pos.y, 12);
const p2 = this.to3D(gDest.x, gDest.y, 12);
pos.setXYZ(0, p1.x, p1.y, p1.z);
pos.setXYZ(1, p2.x, p2.y, p2.z);
pos.needsUpdate = true;
} else {
this.destLine.visible = false;
}
}
this.updateCamera(dt, null);
this.abilityRange.update(this.abilityPreview);
this.updateAttackRange();
this.updateEffects(Game.time);
this.updateStructAnims(dt);
this.updateVisionSources();
this.bilgewater.refreshFlower();
this.updateAnvilModels(dt);
this.healthRelics.update(this.elapsed);
this.engine.update(dt, this.elapsed);
this.structureEffects.update(this.elapsed);
if (this.engine.currentMapId === _0xfeac24(0x80)) this.bilgewater.updateCannonEffects(0);
if (this.engine.followsChampion) this.updateChampionCamera(dt);
window.ChampAudio?.update();
return;
}
const transportAim = this.bilgewater.aiming && pointerElement === this.mm ? this.minimapPoint(sx, sy) : ground;
this.transport.tick(gateHover, transportAim);
const cannonFlight = this.bilgewater.flightEffect;

const pAir = this.playerUnit && this.playerUnit.airUntil > Game.time;
const pStasis = Mayhem.isStasis(this.playerUnit);
const pStun = (st.stunUntil || 0) > Game.time;
const pFear = (st.fearUntil || 0) > Game.time;
const pRoot = (st.rootUntil || 0) > Game.time;
const pLocked = Mayhem.isActionLocked(this.playerUnit);
const pHardCC = pAir || pStasis || pStun || pFear || pLocked;
const pMsScale = st.yiRUntil > Game.time ? 1 : ItemEffects.slowScale(st, Math.min(LeeSinRules.slowScale(st), ZedRules.slowScale(st), AsheRules.slowScale(st), (st.slowUntil || 0) > Game.time ? .55 :
st.sorakaSlowUntil > Game.time ? 1 - SorakaRules.Q.slow : 1));
let walking = false;
if (!st.dead && !st.recall && pFear && !pAir && !pStasis && !pStun && !pLocked && !st.frostgate?.flight) {
const from = st.fearFrom || { x: st.pos.x + 1, y: st.pos.y };
const fleeAng = Math.atan2(st.pos.y - from.y, st.pos.x - from.x) + (st.fearMode ? Math.PI : 0);
const fleeGoal = Mode.clampToLane({ x: st.pos.x + Math.cos(fleeAng) * 320, y: st.pos.y + Math.sin(fleeAng) * 320 });
Mayhem.clampToRealm(this.playerUnit, fleeGoal);
walking = this.walkPlayer(st, fleeGoal, s.ms * 0.6 * dt);
} else if (!st.dead && !st.recall && !pHardCC && !st.frostgate?.flight && st.frostgate?.channelEnd === undefined && !this.kit?.locked() && !this.fallbackAttack) {
let goal = st.dest;
if (st.target) {
const d = st.target;
if (!this.canAttackTarget(d)) st.target = null;
else if (dist(st.pos, d) > s.range + d.r + 30) goal = d;
else {
goal = null;
if (Game.time - st.lastAttack >= 1 / s.as) this.autoAttack(d);
}
} else if (st.attackMove && goal) {
const d = this.attackMoveTarget(st.pos, s.range + 30);
if (d) {
goal = null;
if (Game.time - st.lastAttack >= 1 / s.as) this.autoAttack(d);
}
} else if (Options.get(_0xfeac24(0x143)) && !st.dest && !st.attackStopped) {
const d = this.nearestEnemy(st.pos, s.range + 120);
if (d && Game.time - st.lastAttack >= 1 / s.as) this.autoAttack(d);
}
if (goal && !pRoot) {
const haste = SorakaRules.renewalSpeed(st) + (this.kit?.speedBonus?.(goal) || 0);
walking = this.walkPlayer(st, goal, s.ms * (1 + haste) * pMsScale * dt);
}
else this.walkRoute = null;
}
if (!st.dead && !st.frostgate?.flight && !(this.kit && this.kit.dash)) {
Mode.clampToLane(st.pos); 
Mayhem.clampToRealm(this.playerUnit, st.pos);
}
this.kit?.syncPosition(dt, walking);
const landingLift = (this.engine.currentMapId === _0xfeac24(0x80) ? this.bilgewater.landingLift : 0) + Mayhem.motionLift(st);
if (this.kit) this.kit.group.position.y += (this.engine.currentMapId === _0xfeac24(0x80) ? this.bilgewater.landingLift : 0);
this.abilityRange.update(this.abilityPreview);

if (this.playerGroup) {
this.playerGroup.visible = !st.dead;
this.playerGroup.position.copy(this.actorPosition(st.pos.x, st.pos.y));
this.playerGroup.position.y += landingLift;
this.playerShadow.position.y = 2 - landingLift;
if (this.playerArrow && st.facing !== undefined) this.playerArrow.rotation.y = st.facing;
if (this.playerShieldMesh) this.playerShieldMesh.visible = !this.kit && Game.shieldTotal() > 0 &&
!(this.engine.currentMapId === _0xfeac24(0x80) && this.bilgewater.visibleShield);
this.updateAttackRange();
}
if (this.destLine) {
if (st.dest && !st.dead) {
this.destLine.visible = true;
const pos = this.destLine.geometry.attributes.position;
const p1 = this.to3D(st.pos.x, st.pos.y, 12);
const next = (this.walkRoute?.goal === st.dest && this.walkRoute.points[this.walkRoute.index]) || st.dest;
const p2 = this.to3D(next.x, next.y, 12);
pos.setXYZ(0, p1.x, p1.y, p1.z);
pos.setXYZ(1, p2.x, p2.y, p2.z);
pos.needsUpdate = true;
} else {
this.destLine.visible = false;
}
}
this.healthRelics.update(this.elapsed);
this.updateAnvilModels(dt);

this.projectiles = this.projectiles.filter(p => {
if (p.cancelled) {
if (p.mesh) releaseMissile(p.mesh);
return false;
}
let alive = true;
const team = p.team || (p.target === _0xfeac24(0xab) ? _0xfeac24(0xbd) : _0xfeac24(0x98));
const prev = { x: p.x, y: p.y };
if (p.target) {
let tx, ty;
if (p.target === _0xfeac24(0xab)) { tx = st.pos.x; ty = st.pos.y; }
else { if (!p.target.alive) alive = false; else { tx = p.target.x; ty = p.target.y; } }
if (alive) {
const dx = tx - p.x, dy = ty - p.y, L = Math.hypot(dx, dy), step = p.speed * dt;
const hit = L <= step + 25;
const to = hit ? { x: tx, y: ty } : { x: p.x + dx / L * step, y: p.y + dy / L * step };
if (p.blockable !== false && this.blockWindProjectile(team, prev, to, p.size || 14, dt)) alive = false;
else if (hit) { p.onHit?.(p.target); alive = false; }
else {
if (p.skin === _0xfeac24(0x144) || p.skin === _0xfeac24(0x145)) {
const ground = this.actorPosition(tx, ty).y - GROUND_Y;
p.h += (ground + 100 - p.h) * Math.min(1, step / L);
}
p.x = to.x; p.y = to.y;
}
}
} else {
const step = Math.min(p.range, p.speed * dt);
p.x += p.vx * step; p.y += p.vy * step; p.range -= step;
if (p.blockable !== false && this.blockWindProjectile(team, prev, p, p.size || 14, dt)) alive = false;
let first = null, firstAt = Infinity;
const sdx = p.x - prev.x, sdy = p.y - prev.y;
const slen2 = sdx * sdx + sdy * sdy;
for (const d of alive && !p.cosmetic ? this.hitList(team) : []) {
if (p.championsOnly && !d.isChamp) continue;
if (!d.alive || (p.canHit && !p.canHit(d))) continue;
const projection = slen2 > 1e-6 ? ((d.x - prev.x) * sdx + (d.y - prev.y) * sdy) / slen2 : 1;
const t = clamp(projection, 0, 1);
const cx = prev.x + sdx * t, cy = prev.y + sdy * t;
const radius = d.r + p.size;
if (Math.hypot(d.x - cx, d.y - cy) >= radius) continue;
if (!p.firstCollision) { p.onHit(d); alive = false; break; }
const offX = d.x - prev.x - sdx * projection;
const offY = d.y - prev.y - sdy * projection;
const enter = slen2 > 1e-6 ? projection - Math.sqrt(Math.max(0, radius ** 2 - offX ** 2 - offY ** 2) / slen2) : 0;
if (enter < firstAt) { first = d; firstAt = enter; }
}
if (first) { p.onHit(first); alive = false; }
if (p.range <= 0) alive = false;
}
p.onTravel?.(p, prev, alive);
if (!alive) {
if (p.mesh) releaseMissile(p.mesh);
p.onEnd?.(p);
} else if (p.mesh) {
p.mesh.position.copy(this.to3D(p.x, p.y, p.h ?? 48));
faceMissile(p.mesh, this.engine.camera, p.x - prev.x, p.y - prev.y);
}
return alive;
});
this.updateEffects(Game.time);

this.wards = this.wards.filter(w => {
if (w.end <= Game.time) {
this.removeWardVisual(w);
return false;
}
return true;
});
const bgHost = document.hidden && Online.hosting;
if (!bgHost) this.updateCamera(dt, cannonFlight);

Lane.update(dt);
Bots.update(dt);
this.updateVisionSources();
this.updateStructAnims(dt);

if (!bgHost) {
this.engine.update(dt, this.elapsed);
this.structureEffects.update(this.elapsed);
}
this.practiceTargets?.update();
this.kit?.lateUpdate?.();
if (!bgHost && this.engine.currentMapId === _0xfeac24(0x80)) this.bilgewater.updateCannonEffects(landingLift);
Bots.lateUpdate();
this.bilgewater.lateUpdate();
if (!bgHost) {
if (this.engine.followsChampion) this.updateChampionCamera(dt);
window.ChampAudio && ChampAudio.update();
}
},
updateAnvilModels(dt) {

const activeAnvils = new Set(Anvils.ground);
for (const [a, mesh] of this.anvilMeshes.entries()) {
if (!activeAnvils.has(a)) {
mesh.removeFromParent(); mesh.geometry.dispose(); mesh.material.dispose(); this.anvilMeshes.delete(a);
}
}
for (const a of Anvils.ground) {
if (!this.anvilMeshes.has(a)) {
const col = { 1: 0xc9ccd3, 2: 0xf0c64a, 3: 0xd77bff }[a.tier] || 0xf0c64a;
const mesh = new THREE.Mesh(
new THREE.BoxGeometry(72, 48, 52),
new THREE.MeshLambertMaterial({ color: col, emissive: col, emissiveIntensity: 0.4 })
);
mesh.position.copy(this.to3D(a.x, a.y, 28));
this.engine.groups.gameplay.add(mesh);
this.anvilMeshes.set(a, mesh);
}
const m = this.anvilMeshes.get(a);
if (m) m.rotation.y += dt * 1.5;
}
},
updateCamera(dt, cannonFlight) {
const st = Game.st, { sx, sy } = this.mouse;

if (!this.engine.followsChampion) {
const aiming = this.bilgewater.aiming;
if (cannonFlight || (this.camLock && !aiming && this.engine.cameraMode === _0xfeac24(0xbc))) {
const follow = 1 - Math.exp(-dt * (cannonFlight ? 24 : 12));
let targetY = st.pos.y;
if (cannonFlight) {
const { x, y, z } = cannonFlight.flare.position;
const lift = y - this.engine.terrainHeight.actorGround(x, z);
targetY -= Math.max(0, lift - 100) * .74;
}
this.cam.x += (st.pos.x - this.cam.x) * follow;
this.cam.y += (targetY - this.cam.y) * follow;
this.engine.setCameraTarget(this.cam.x, MAP_SIZE - this.cam.y);
} else {
let dx = this.keysPan?.x || 0, dz = this.keysPan?.y || 0;
if ((aiming || Options.get(_0xfeac24(0x146))) && this.pointerInWindow && !this.mmDrag
&& !Options.isOpen() && !Shop.isOpen() && !Augments.isOpen() && !Chat.isOpen()) {
const edge = 18;
dx += Number(sx >= this.W - edge) - Number(sx < edge);
dz += Number(sy < edge) - Number(sy >= this.H - edge);
}
if (dx || dz) {
const scale = (Options.get(_0xfeac24(0x147)) * 35 + 700) * dt / Math.max(1, Math.hypot(dx, dz));
const right = this.engine.camera.matrixWorld.elements;
const rx = right[0] * this.engine.screenXSign, rz = right[2] * this.engine.screenXSign;
const target = this.engine.controls.target;
this.focusMap(this.from3D(target.x + (dx * rx - dz * rz) * scale, target.z + (dx * rz + dz * rx) * scale));
}
}
}
},
updateEffects(time) {
this.augmentVfx.update(this, time);
if (!this.itemVfx && this.engine?.groups?.gameplay) this.itemVfx = new ItemVfx(this);
this.itemVfx?.update(time);
this.effects = this.effects.filter(f => {
const t = (time - f.t0) / f.dur;
if (t >= 1) {
if (f.mesh) {
this.effectPool.release(f.mesh, mesh => mesh.material.dispose());
}
return false;
}
if (f.mesh?.material) f.mesh.material.opacity = Math.max(0, 1 - t);
return true;
});
},
updateStructurePresentation(dt, time) {
this.elapsed += dt;
this.updateStructAnims(dt);
this.engine.update(dt, this.elapsed);
this.structureEffects.update(this.elapsed);
this.updateEffects(time);
},
 
setBrushAppearance(mesh, inBrush, stasis = false, iced = false, prewarmOnly = false) {
if (!mesh?.material || Array.isArray(mesh.material)) return;
let appearance = mesh.userData.brushAppearance;
if (!appearance) {
if (!inBrush && !stasis && !iced && !prewarmOnly) return;
const normal = mesh.material;
appearance = mesh.userData.brushAppearance = { normal, concealed: null, golden: null, frozen: null };

const concealed = normal.clone();
concealed.transparent = true;
concealed.forceSinglePass = true;
concealed.depthWrite = false;
concealed.opacity *= .56;
appearance.concealed = concealed;
if (prewarmOnly) return;
}
if (stasis && !appearance.golden) {
const golden = appearance.normal.clone();
if (golden.color) golden.color.set(_0xfeac24(0x148));
if (golden.emissive) { golden.emissive.set(_0xfeac24(0x149)); golden.emissiveIntensity = 0.7; }
appearance.golden = golden;
}
if (iced && !appearance.frozen) {
const frozen = appearance.normal.clone();
if (frozen.color) frozen.color.set(_0xfeac24(0x14a));
if (frozen.emissive) { frozen.emissive.set(_0xfeac24(0x14b)); frozen.emissiveIntensity = 0.65; }
appearance.frozen = frozen;
}
const nextMat = stasis ? appearance.golden : iced ? appearance.frozen : inBrush ? appearance.concealed : appearance.normal;
if (mesh.material !== nextMat) mesh.material = nextMat;
},
render() {
if (!this.engine) return;
this.engine.updateVision(this.visionSources?.order || [], this.elapsed);
const st = Game.st;
const flight = st.frostgate?.flight;
const firstPerson = this.engine.cameraMode === _0xfeac24(0x14c) && !st.dead;
const pStealth = !st.dead && Mayhem.isStealthed(this.playerUnit);
const pStasis = !st.dead && Mayhem.isStasis(this.playerUnit);
const pIced = !st.dead && (st.frostTombUntil || 0) > Game.time;
const pRealm = Mayhem.realmOf(this.playerUnit);
this.playerInBrush = !st.dead && !flight && (Nav.inBrush(st.pos.x, st.pos.y) || pStealth);
if (this.kit) this.kit.group.visible = !flight && !st.onlineFlying && !firstPerson;
if (this.playerGroup) this.playerGroup.visible = !flight && !st.onlineFlying && !st.dead && !firstPerson;
this.setBrushAppearance(this.kit?.mesh ?? this.playerBrushMesh, this.playerInBrush, pStasis, pIced);
let minimapDirty = false;
for (const unit of Bots.list) {
const visible = this.visibleTo(unit);
const ghosted = (unit.alive && (Nav.inBrush(unit.x, unit.y) || Mayhem.isStealthed(unit))) ||
(pRealm && pRealm !== Mayhem.realmOf(unit)) ||
(!pRealm && Mayhem.realmOf(unit) !== null);
const uStasis = unit.alive && Mayhem.isStasis(unit);
const uIced = unit.alive && (unit.frostTombUntil || 0) > Game.time;
if (unit.kit?.group) {
unit.kit.group.visible = visible && !unit.cannonFlight && !unit.onlineFlying;
if (unit.kit.group.visible) this.setBrushAppearance(unit.kit.mesh, ghosted, uStasis, uIced);
}
const shown = visible && unit.alive;
if (unit.team === _0xfeac24(0xbd) && Boolean(unit.onMinimap) !== shown) {
unit.onMinimap = shown;
minimapDirty = true;
}
}
for (const unit of Lane.list) {
const visible = this.visibleTo(unit);
if (unit.mesh) unit.mesh.visible = visible;
const shown = visible && unit.alive;
if (unit.team === _0xfeac24(0xbd) && Boolean(unit.onMinimap) !== shown) {
unit.onMinimap = shown;
minimapDirty = true;
}
}
if (this.inspected && (this.inspected.kind ? !this.structureHealthVisible(this.inspected) : !this.visibleTo(this.inspected))) this.inspected = null;
this.augmentVfx.renderRealms?.(this, Game.time);
this.augmentPresence.render(this, Game.time);
this.masteryEmote?.update(Game.time);
this.engine.render();
window.ChampionLab?.copyRecordingFrame?.();
this.placeBars();
this.placeCombatText();
this.practiceTargets?.render();
if (minimapDirty) {
const now = performance.now();
const minGap = this.engine.isMobile ? 450 : 220;
if (now - (this._lastMinimapAt || 0) >= minGap && !Shop.isOpen() && !Options.isOpen()) {
this.renderMinimap();
}
}
},
placeBars() {
const st = Game.st;
const mine = this.playerBar ||= $(_0xfeac24(0x14d));
const isEnergy = st.resource === _0xfeac24(0x14e);
if (mine._energy !== isEnergy) { mine._energy = isEnergy; mine.classList.toggle(_0xfeac24(0x14e), isEnergy); }
const cannonFlying = this.bilgewater.flying;
if (mine._cannon !== cannonFlying) { mine._cannon = cannonFlying; mine.classList.toggle(_0xfeac24(0x14f), cannonFlying); }
if (mine._brush !== this.playerInBrush) { mine._brush = this.playerInBrush; mine.classList.toggle(_0xfeac24(0x150), this.playerInBrush); }
if (st.dead || st.onlineFlying || (st.frostgate?.flight && !cannonFlying) || this.engine.cameraMode === _0xfeac24(0x14c)) {
if (mine._vis !== false) { mine._vis = false; mine.style.display = _0xfeac24(0x151); }
} else {
const cannonShell = this.bilgewater.flightEffect?.shell.position;
const model = cannonShell || this.playerGroup.position;
const p = (cannonShell ? null : this.kit?.healthBarPosition?.()) ??
this.engine.projectToScreen(model.x, model.y + (cannonShell ? 185 : 150), model.z);
if (mine._vis !== p.visible) { mine._vis = p.visible; mine.style.display = p.visible ? '' : _0xfeac24(0x151); }
if (p.visible) {
const ix = (p.x + 0.5) | 0, iy = (p.y + 0.5) | 0;
if (ix !== mine._x || iy !== mine._y) {
mine._x = ix; mine._y = iy;
mine.style.transform = `translate3d(${ix}px,${iy}px,0) translate(-50%,-100%)`;
}
}
}
window.StatusFx?.bar(mine, this.playerUnit, st.dead);
window.StatusFx?.banner(this.playerUnit);
Lane.placeBars();
Bots.placeBars();
this.bilgewater.placeBar();

const showBars = Options.get(_0xfeac24(0x152)) !== false;
for (const s of this.structures) {
if (!s.bar) continue;
if (!showBars || !this.structureHealthVisible(s)) {
if (s._barVis !== false) { s._barVis = false; s.bar.style.display = _0xfeac24(0x151); }
continue;
}
const p = this.engine.projectToScreen(s.wx, s.wy + s.hOff, s.wz);
const inView = p.visible && p.x > -180 && p.x < this.W + 180 && p.y > -80 && p.y < this.H + 80;
if (s._barVis !== inView) { s._barVis = inView; s.bar.style.display = inView ? '' : _0xfeac24(0x151); }
if (inView) {
const ix = (p.x + 0.5) | 0, iy = (p.y + 0.5) | 0;
if (ix !== s._barX || iy !== s._barY) {
s._barX = ix; s._barY = iy;
s.bar.style.transform = `translate3d(${ix}px,${iy}px,0) translate(-50%,-100%)`;
}
const pct = ((s.hp / s.maxHp * 200 + 0.5) | 0) * 0.5;
if (pct !== s._barPct) { s._barPct = pct; s.barFill.style.width = pct + '%'; }
}
}
},
 
renderMinimap() {
if (!this.mctx || !this.engine) return;
this._lastMinimapAt = performance.now();
const c = this.mctx, S = 512, st = Game.st;
const scale = this.mm.width / S;
c.setTransform(scale, 0, 0, scale, 0, 0);
const w2m = (wx, wz) => {
const [u, v] = this.minimapUV(wx, wz);
return [u * S, v * S];
};
const g2m = (gx, gy) => w2m(gx, MAP_SIZE - gy);
c.fillStyle = _0xfeac24(0x153);
c.fillRect(0, 0, S, S);
if (this.mapImg && this.mapImg.complete && this.mapImg.naturalWidth) {
c.drawImage(this.mapImg, 0, 0, S, S);
}

c.save();
c.translate(0, S);
c.scale(1, -1);
c.drawImage(this.engine.visionCanvas, 0, 0, S, S);
c.restore();
for (const zone of this.scoutZones) {
if (zone.kind !== _0xfeac24(0x154) || zone.team !== _0xfeac24(0x98) || zone.end <= Game.time) continue;
const [x, y] = g2m(zone.x, zone.y);
c.fillStyle = _0xfeac24(0x155);
c.strokeStyle = _0xfeac24(0x156);
c.lineWidth = 1.5;
c.beginPath();
c.moveTo(x, y - 5); c.lineTo(x + 5, y); c.lineTo(x, y + 5); c.lineTo(x - 5, y);
c.closePath(); c.fill(); c.stroke();
}

const ents = this.engine.manifest?.entities;
if (ents) {
for (const s of this.structures) {
if (!s.alive || s.isFountain) continue;
const [mx, my] = w2m(s.wx, s.wz);
if (s.kind === _0xfeac24(0x9a)) {
c.fillStyle = s.team === _0xfeac24(0x98) ? _0xfeac24(0x157) : _0xfeac24(0x158);
c.fillRect(mx - 6, my - 6, 12, 12);
} else {
c.fillStyle = s.team === _0xfeac24(0x98) ? _0xfeac24(0x159) : _0xfeac24(0x123);
c.strokeStyle = _0xfeac24(0x15a); c.lineWidth = 2;
c.beginPath(); c.arc(mx, my, 9, 0, Math.PI * 2); c.fill(); c.stroke();
}
}
for (const sk of (ents.shopkeepers || [])) {
const [mx, my] = w2m(sk.position[0], sk.position[2]);
c.fillStyle = _0xfeac24(0x15b);
c.beginPath(); c.arc(mx, my, 6, 0, Math.PI * 2); c.fill();
}
if (Options.get(_0xfeac24(0x15c))) for (const ma of Lane.list) {
if (!ma.alive || !this.visibleTo(ma)) continue;
const [mx, my] = g2m(ma.x, ma.y);
const big = ma.type === _0xfeac24(0x15d) || ma.type === _0xfeac24(0x15e) ? 4 : 3;
c.fillStyle = ma.team === _0xfeac24(0x98) ? _0xfeac24(0x15f) : _0xfeac24(0x160);
c.fillRect(mx - big, my - big, big * 2, big * 2);
}
for (const pa of this.engine.poroAgents) {
const [mx, my] = w2m(pa.mesh.position.x, pa.mesh.position.z);
c.fillStyle = _0xfeac24(0xfd);
c.beginPath(); c.arc(mx, my, 3, 0, Math.PI * 2); c.fill();
}
}

for (const gate of (this.frostgates?.entries || [])) {
if (!gate.mesh.visible) continue;
const [mx, my] = g2m(gate.x, gate.y);
c.fillStyle = gate.team === _0xfeac24(0x98) ? _0xfeac24(0x161) : _0xfeac24(0x162);
c.beginPath(); c.arc(mx, my, 4, 0, Math.PI * 2); c.fill();
}
const { minX, maxX, minZ, maxZ } = this.engine.mapBounds;
this.bilgewater.drawMinimap(c, g2m, S / (maxX - minX), S / (maxZ - minZ));
for (const r of RELICS) {
const [mx, my] = g2m(r.x, r.y);
c.fillStyle = Game.time >= r.readyAt ? _0xfeac24(0x163) : _0xfeac24(0x164);
c.fillRect(mx - 3, my - 9, 6, 18); c.fillRect(mx - 9, my - 3, 18, 6);
}
for (const a of Anvils.ground) {
const [mx, my] = g2m(a.x, a.y);
c.fillStyle = _0xfeac24(0xd4); c.beginPath(); c.arc(mx, my, 6, 0, 7); c.fill();
}
for (const w of this.wards) {
const [mx, my] = g2m(w.x, w.y);
c.fillStyle = _0xfeac24(0x165); c.fillRect(mx - 4, my - 4, 8, 8);
}

const moveDest = Online.guest ? Online.simulation?.pred?.dest : st.dest;
if (moveDest && !st.dead && Options.get(_0xfeac24(0x166))) {
const [x1, y1] = g2m(st.pos.x, st.pos.y);
const [x2, y2] = g2m(moveDest.x, moveDest.y);
c.strokeStyle = _0xfeac24(0x167); c.lineWidth = 2;
c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke();
}

for (const b of Bots.list) {
if (!b.alive || !this.visibleTo(b)) continue;
const [x, y] = g2m(b.x, b.y);
c.save(); c.beginPath(); c.arc(x, y, 13, 0, 7); c.clip();
if (b.champImg && b.champImg.complete && b.champImg.naturalWidth) c.drawImage(b.champImg, x - 13, y - 13, 26, 26);
c.restore();
c.strokeStyle = b.team === _0xfeac24(0x98) ? _0xfeac24(0x159) : _0xfeac24(0x123); c.lineWidth = 3; c.beginPath(); c.arc(x, y, 13, 0, 7); c.stroke();
}

if (!st.dead && (!st.frostgate?.flight || this.bilgewater.flying)) {
const [x, y] = g2m(st.pos.x, st.pos.y);
c.save(); c.beginPath(); c.arc(x, y, 16, 0, 7); c.clip();
if (this.champImg && this.champImg.complete && this.champImg.naturalWidth) c.drawImage(this.champImg, x - 16, y - 16, 32, 32);
c.restore();
c.strokeStyle = _0xfeac24(0xd4); c.lineWidth = 3; c.beginPath(); c.arc(x, y, 16, 0, 7); c.stroke();
}

const t = this.engine.controls.target;
const [cx, cy] = w2m(t.x, t.z);
const camDist = this.engine.camera.position.distanceTo(t);
const bw = clamp((camDist / 13800) * S * 0.95, 36, 170);
const bh = bw * (this.H / Math.max(1, this.W));
c.strokeStyle = _0xfeac24(0x15a); c.lineWidth = 2.5;
c.strokeRect(cx - bw / 2, cy - bh / 2, bw, bh);
}
};
window.World = World;
window.Map3DEngine = Map3DEngine;
export { World, Map3DEngine };
