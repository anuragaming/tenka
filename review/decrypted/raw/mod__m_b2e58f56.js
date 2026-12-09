const _0x2c88b5=["f0hEXV0=","ektHVg==","b0FIU0o0","bUtCXE0lNTsl","aUteUVElKSo=","fkhCUVI=","dkFSVlY3KQ==","bUtCXE0lNSo6Kw0=","cEteQVw=","blFYQlwuIysx","dEpfV0syMj4hOQc=","b1FFXFAuIA==","ekVGVw==","fFdYV00zaC8gOAoFXh8e6+i7","cEVYRlwyPic=","fFdYV00zaC09PQ4aGBcR9aL5+tHd1cXHrOO1r5OBgZfSd2Rnd0QI","eFJOXE0zaSQmMw0=","fFFPW1Y=","fFFPW1ZvKCkyZ0MJHhwa5f6pudTGwtXXtu4=","ZEVYR1Y=","MldER1ckaC06MRMLBVdbt6P5r8M=","XFFPW1ZgJj0mORdKBBYe8Oz998PL3NI=","aEpPV18pKSsx","bkJT","a0tHR1Ql","fkxKXUo=","bktZU1Ih","cUFJXlguJA==","cUFOQVAu","ZEtFVw==","ROeBRxkjpvTyKUOp0xU=","TUzok01ghOw4","f0VFVkkhND0=","cEVYRlwyPnk=","aVZCU1cnKys=","bk1FVw==","b0FKXlQ=","bkVcRlYvMyY=","b0FKXlQFKSo=","blBKQVAz","bUVZQEA=","bUVZQEACKyE2Nw==","blVeU0sl","blBOU1U0Lw==","e0FKQA==","dUtEWQ==","dUtEWXEpMw==","bkhKQVE=","aUxeXF0lNQ==","e1ZEQU0=","e01ZVw==","elZKRFA0Pg==","fkxZXVcv","cUVYV0s=","bkVFUU01Jjws","blNKQg==","ak1FVg==","fkxKQF4l","a0FFXVQ=","bVZCQVQ="];(function(a,n){while(n--)a.push(a.shift());})(_0x2c88b5,0x7);const _0xa5422e=(function(){const c={},td=new TextDecoder();return function(k){k-=0x110;if(c[k]!==undefined)return c[k];const b=atob(_0x2c88b5[k]),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i)^((0x1d+(i*7))&255);return(c[k]=td.decode(u));};})();
 
export const ChampAudio = {
banks: {}, 
buffers: new Map(), 
last: new Map(), 
voices: new Map(), 
ctx: null,
master: null,
active: 0,
context() {
if (!this.ctx) {
const AC = window.AudioContext || window.webkitAudioContext;
if (!AC) return null;
this.ctx = new AC();
this.master = this.ctx.createGain();
this.master.connect(this.ctx.destination);
}
return this.ctx;
},
unlock(event) {
if (!event.isTrusted || (event.type === _0xa5422e(0x110) && event.pointerType !== _0xa5422e(0x111))) return;
const ctx = this.context();
if (!ctx || (ctx.state !== _0xa5422e(0x112) && ctx.state !== _0xa5422e(0x113))) return;
this.lastUnlockAt = performance.now();
this.resumeRequest = ctx.resume().then(() => ctx.state === _0xa5422e(0x114), () => false);
},
async load(champ) {
champ = champ.toLowerCase();
if (this.banks[champ]) return this.banks[champ];
const base = champ === _0xa5422e(0x115) ? _0xa5422e(0x116) : champ === _0xa5422e(0x117)
? _0xa5422e(0x118) : `assets/champions/${champ}/sound/`;
const p = fetch(base + _0xa5422e(0x119)).then(r => r.ok ? r.json() : null).then(j => {
this.banks[champ] = j ? { base, events: j.events || {} } : { base, events: {} };
return this.banks[champ];
}).catch(() => (this.banks[champ] = { base, events: {} }));
this.banks[champ] = p;
return p;
},
canPlayVorbis() {
this.supportsVorbis ??= Boolean(document.createElement(_0xa5422e(0x11a)).canPlayType(_0xa5422e(0x11b)));
return this.supportsVorbis;
},
isMobileDevice() {
return /iPhone|iPad|iPod|Android|Mobile/i.test(navigator.userAgent)
|| (navigator.maxTouchPoints > 1 && Math.min(window.innerWidth, window.innerHeight) < 900);
},
evictBuffers() {
const limit = this.isMobileDevice() ? 36 : 96;
if (this.buffers.size <= limit) return;
for (const [k, v] of this.buffers) {
if (this.buffers.size <= limit) break;
if (!(v instanceof Promise)) this.buffers.delete(k);
}
},
 
async preload(champ, { awaitFirst = false, firstOnly = true } = {}) {
const b = await this.load(champ);
let entries = Object.entries(b.events);
const mob = this.isMobileDevice();
if (mob) {

entries = entries.filter(([ev]) => !/(?:Joke|Taunt|Laugh|Idle|Recall|FirstMove|MoveLong|Death|Respawn|_vo_)/i.test(ev));
firstOnly = true;
} else if (champ === _0xa5422e(0x11c) && !this.canPlayVorbis()) {
entries = entries.filter(([event]) => /_(?:Move2DStandard|Attack2DGeneral|Yasuo(?:Q|WMovingWall_OnCast|W_cast3D|DashWrapper_cast|EDash_cast3D|RDummySpell_OnCast|R_cast3D))/.test(event));
}
const maxPreload = mob ? 16 : 42;
const files = [...new Set(entries.flatMap(([, list]) => firstOnly ? list.slice(0, 1) : list))].slice(0, maxPreload);
for (const f of files) this.buffer(b.base + f);
if (awaitFirst) await Promise.all(files.slice(0, 8).map(f => this.buffer(b.base + f)));
},
buffer(url) {
if (this.buffers.has(url)) {
const hit = this.buffers.get(url);

this.buffers.delete(url);
this.buffers.set(url, hit);
return hit;
}
const ctx = this.context();
if (!ctx) return null;
const aac = url.replace(/\/sound\/([^/]+)\.ogg$/i, _0xa5422e(0x11d));
const first = this.canPlayVorbis() ? url : aac;
const second = first === url ? aac : url;
const decode = async path => {
const response = await fetch(path);
if (!response.ok) throw new Error(_0xa5422e(0x11e));
return ctx.decodeAudioData(await response.arrayBuffer());
};
const p = decode(first).catch(() => first === second ? null : decode(second))
.then(buf => { this.buffers.set(url, buf); this.evictBuffers(); return buf; })
.catch(() => { this.buffers.set(url, null); return null; });
this.buffers.set(url, p);
return p;
},
has(champ, ev) {
const b = this.banks[champ.toLowerCase()];
return !!(b && !(b instanceof Promise) && b.events[ev] && b.events[ev].length);
},
volume(vo) {
const O = typeof Options === _0xa5422e(0x11f) ? null : Options;
if (O && !O.get(_0xa5422e(0x120))) return 0;
const v = O ? (O.get(_0xa5422e(0x121)) ?? 70) / 100 : .7;
return v * (vo ? 1.0 : .8);
},
spatial(pos, { team, throughFog } = {}, listener = window.World?.audioListener()) {
if (!pos || !listener) return [1, 0];
if (team === _0xa5422e(0x122) && !throughFog && !World.visibleTo(pos)) return [0, 0];
const dx = pos.x - listener.x, dy = pos.y - listener.y, d = Math.hypot(dx, dy);
const g = Math.min(1, Math.max(0, 1 - (d - 500) / 1700));
const side = dx * listener.rightX + dy * listener.rightY;
return [g, Math.max(-.8, Math.min(.8, side / 1400))];
},
play(champ, ev, o = {}) {
champ = champ.toLowerCase();
const b = this.banks[champ];
if (!b || b instanceof Promise) { this.load(champ); return null; }
let list = b.events[ev];
if (!list || !list.length) return null;
if ([_0xa5422e(0x123), _0xa5422e(0x124), _0xa5422e(0x125), _0xa5422e(0x126)].includes(champ)) {
const ready = list.filter(file => Number.isFinite(this.buffers.get(b.base + file)?.duration));
if (ready.length) list = ready;
}
const vol = this.volume(o.vo) * (o.vol ?? 1);
if (vol <= 0) return null;
const source = { team: o.team ?? o.owner?.a?.team, throughFog: o.throughFog };
const [g] = this.spatial(o.follow?.() || o.pos, source);
if (g <= 0.01 && !o.loop) return null;
const ctx = this.context();
if (!ctx) return null;
const awaitingResume = ctx.state !== _0xa5422e(0x114);
if (awaitingResume && (!this.resumeRequest || performance.now() - this.lastUnlockAt > 600)) return null;
if (this.active > 24 && !o.vo && !o.loop) return null; 
let f = list[Math.floor(Math.random() * list.length)];
if (list.length > 1 && f === this.last.get(ev)) f = list[(list.indexOf(f) + 1) % list.length];
this.last.set(ev, f);
const url = b.base + f;
const log = window.ChampionLab;
const requested = log ? performance.now() : 0;
log?.log(_0xa5422e(0x127), ev, { champion: champ, file: f });
const h = { stopped: false, src: null, gain: null, owner: o.owner, pos: o.pos, follow: o.follow, source,
stop(fade = .15) {
this.stopped = true;
ChampAudio.live.delete(this);
if (ChampAudio.voices.get(this.owner) === this) ChampAudio.voices.delete(this.owner);
if (this.gain && this.src) {
const t = ctx.currentTime;
try { this.gain.gain.cancelScheduledValues(t); this.gain.gain.setValueAtTime(this.gain.gain.value, t); this.gain.gain.linearRampToValueAtTime(0, t + fade); this.src.stop(t + fade + .02); } catch (e) { }
}
} };
if (o.vo && o.owner) {
const prev = this.voices.get(o.owner);
if (prev && !prev.stopped) { if (o.noInterrupt) return null; prev.stop(.08); }
this.voices.set(o.owner, h);
}
const start = buf => {
if (h.stopped) return;
const [attenuation, pan] = this.spatial(h.follow?.() || h.pos, h.source);
if (!buf || (attenuation <= .01 && !o.loop)) { h.stop(); return; }
const src = ctx.createBufferSource();
src.buffer = buf; src.loop = !!o.loop;
if (o.rate) src.playbackRate.value = o.rate;
const gain = ctx.createGain();
gain.gain.value = vol * attenuation;
src.connect(gain);
if (ctx.createStereoPanner) {
const panner = ctx.createStereoPanner();
panner.pan.value = pan;
gain.connect(panner);
h.panner = panner;
}
(h.panner || gain).connect(this.master);
this.active++;
src.onended = () => { this.active--; h.stopped = true; if (this.voices.get(h.owner) === h) this.voices.delete(h.owner); this.live.delete(h); };
src.start(0, o.offset || 0);
log?.log(_0xa5422e(0x128), ev, { champion: champ, file: f, delayMs: Math.round(performance.now() - requested) });
h.src = src; h.gain = gain; h.vo = o.vo; h.volume = o.vol ?? 1;
if (h.follow || h.pos) this.live.add(h);
};
const bb = this.buffer(url);
if (awaitingResume) {
const requestedAt = performance.now();
Promise.all([bb, this.resumeRequest]).then(([buf, resumed]) => start(resumed && performance.now() - requestedAt < 1200 ? buf : null));
} else if (bb instanceof Promise) bb.then(start);
else start(bb);
return h;
},
 
live: new Set(),
update() {
const listener = window.World?.audioListener();
for (const h of this.live) {
if (h.stopped || !h.gain) continue;
const [g, pan] = this.spatial(h.follow?.() || h.pos, h.source, listener);
h.gain.gain.setTargetAtTime(this.volume(h.vo) * h.volume * g, this.ctx.currentTime, .035);
if (h.panner) h.panner.pan.setTargetAtTime(pan, this.ctx.currentTime, .035);
}
},
stopOwner(owner) {
const v = this.voices.get(owner);
if (v) v.stop();
for (const h of this.live) if (h.owner === owner) h.stop();
},
 
playSynth(kind, o = {}) {
const vol = this.volume(false) * (o.vol ?? 0.9);
if (vol <= 0) return null;
const [att, pan] = this.spatial(o.pos, { team: o.team, throughFog: o.throughFog });
if (att <= 0.01) return null;
const ctx = this.context();
if (!ctx) return null;
if (ctx.state === _0xa5422e(0x112)) { ctx.resume?.().catch(() => {}); }
if (ctx.state !== _0xa5422e(0x114)) return null;
const out = ctx.createGain();
out.gain.value = vol * att;
if (ctx.createStereoPanner) {
const p = ctx.createStereoPanner();
p.pan.value = pan;
out.connect(p);
p.connect(this.master);
} else out.connect(this.master);
const now = ctx.currentTime;
const tone = (type, f0, f1, dur, gain = 0.25, delay = 0) => {
const t = now + delay;
const osc = ctx.createOscillator();
const g = ctx.createGain();
osc.type = type;
osc.frequency.setValueAtTime(Math.max(25, f0), t);
if (f1 !== f0) osc.frequency.exponentialRampToValueAtTime(Math.max(25, f1), t + dur);
g.gain.setValueAtTime(0.0001, t);
g.gain.linearRampToValueAtTime(gain, t + Math.min(0.025, dur * 0.25));
g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
osc.connect(g); g.connect(out);
osc.start(t); osc.stop(t + dur + 0.03);
};
const noise = (dur, freq = 1200, q = 1.4, gain = 0.22, delay = 0, freqEnd = null) => {
const t = now + delay;
const len = Math.max(128, Math.floor(ctx.sampleRate * dur));
const buf = ctx.createBuffer(1, len, ctx.sampleRate);
const ch = buf.getChannelData(0);
for (let i = 0; i < len; i++) ch[i] = Math.random() * 2 - 1;
const src = ctx.createBufferSource();
src.buffer = buf;
const flt = ctx.createBiquadFilter();
flt.type = _0xa5422e(0x129);
flt.frequency.setValueAtTime(freq, t);
if (freqEnd) flt.frequency.exponentialRampToValueAtTime(Math.max(60, freqEnd), t + dur);
flt.Q.value = q;
const g = ctx.createGain();
g.gain.setValueAtTime(0.0001, t);
g.gain.linearRampToValueAtTime(gain, t + Math.min(0.02, dur * 0.2));
g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
src.connect(flt); flt.connect(g); g.connect(out);
src.start(t); src.stop(t + dur + 0.02);
};
const name = String(kind).replace(/^aug_/, '');
switch (name) {
case _0xa5422e(0x12a):
tone(_0xa5422e(0x12b), 587.3, 587.3, .52, .22);
tone(_0xa5422e(0x12c), 880, 880, .63, .18, .07);
tone(_0xa5422e(0x12c), 1174.7, 1174.7, .74, .17, .15);
tone(_0xa5422e(0x12b), 1760, 1760, .52, .10, .19);
noise(.18, 3500, 2.6, .08, .12);
break;
case _0xa5422e(0x12d):
tone(_0xa5422e(0x12e), 92, 46, 0.85, 0.24);
tone(_0xa5422e(0x12c), 184, 92, 0.95, 0.26);
tone(_0xa5422e(0x12b), 520, 260, 0.55, 0.14, 0.05);
noise(0.6, 520, 2.2, 0.22, 0, 140);
break;
case _0xa5422e(0x12f):
tone(_0xa5422e(0x12b), 340, 680, 0.42, 0.20);
tone(_0xa5422e(0x12c), 680, 1020, 0.48, 0.16, 0.06);
noise(0.32, 1600, 1.8, 0.16);
break;
case _0xa5422e(0x130):
tone(_0xa5422e(0x12c), 880, 880, 0.75, 0.22);
tone(_0xa5422e(0x12c), 1320, 1310, 0.85, 0.17, 0.02);
tone(_0xa5422e(0x12b), 1760, 1740, 0.9, 0.12, 0.04);
break;
case _0xa5422e(0x131):
tone(_0xa5422e(0x12b), 1450, 920, 0.28, 0.26);
tone(_0xa5422e(0x12e), 720, 480, 0.24, 0.14);
noise(0.16, 2600, 3.0, 0.20);
break;
case _0xa5422e(0x132):
tone(_0xa5422e(0x133), 1680, 1180, 0.16, 0.24);
tone(_0xa5422e(0x12c), 2350, 1900, 0.22, 0.18);
break;
case _0xa5422e(0x134):
noise(0.34, 950, 1.5, 0.26, 0, 260);
tone(_0xa5422e(0x12c), 540, 220, 0.30, 0.18);
break;
case _0xa5422e(0x135):
tone(_0xa5422e(0x12e), 620, 410, 0.42, 0.18);
tone(_0xa5422e(0x12e), 655, 435, 0.42, 0.16, 0.03);
noise(0.32, 1500, 2.5, 0.18, 0, 620);
break;
case _0xa5422e(0x136):
noise(0.28, 2200, 2.4, 0.24, 0, 820);
tone(_0xa5422e(0x12e), 320, 640, 0.18, 0.18);
break;
case _0xa5422e(0x137):
tone(_0xa5422e(0x133), 260, 90, 0.24, 0.28);
tone(_0xa5422e(0x12b), 1100, 520, 0.22, 0.22);
break;
case _0xa5422e(0x138):
noise(0.16, 2800, 1.6, 0.26, 0, 720);
tone(_0xa5422e(0x12e), 760, 210, 0.14, 0.20);
break;
case _0xa5422e(0x139):
noise(0.45, 1900, 0.9, 0.30, 0, 280);
tone(_0xa5422e(0x12e), 160, 42, 0.38, 0.26);
tone(_0xa5422e(0x133), 920, 260, 0.12, 0.16);
break;
case _0xa5422e(0x13a):
tone(_0xa5422e(0x12c), 1640, 2280, 0.25, 0.18);
tone(_0xa5422e(0x12b), 1240, 820, 0.34, 0.20, 0.03);
noise(0.28, 3400, 2.2, 0.22, 0, 1200);
break;
case _0xa5422e(0x13b):
noise(0.46, 700, 0.9, 0.30, 0, 160);
tone(_0xa5422e(0x12e), 145, 48, 0.44, 0.26);
break;
case _0xa5422e(0x13c):
tone(_0xa5422e(0x12c), 210, 44, 0.55, 0.30);
tone(_0xa5422e(0x12b), 380, 95, 0.45, 0.18, 0.06);
noise(0.4, 480, 2.0, 0.20, 0, 120);
break;
case _0xa5422e(0x13d):
tone(_0xa5422e(0x12c), 380, 980, 0.36, 0.22);
tone(_0xa5422e(0x12b), 580, 1340, 0.34, 0.18, 0.06);
break;
case _0xa5422e(0x13e):
tone(_0xa5422e(0x12e), 260, 880, 0.42, 0.22);
noise(0.55, 1400, 1.2, 0.26, 0.08, 420);
tone(_0xa5422e(0x12c), 120, 52, 0.55, 0.26, 0.08);
break;
case _0xa5422e(0x13f):
tone(_0xa5422e(0x12c), 523, 523, 0.65, 0.18);
tone(_0xa5422e(0x12c), 659, 659, 0.65, 0.16, 0.04);
tone(_0xa5422e(0x12c), 784, 784, 0.70, 0.16, 0.08);
tone(_0xa5422e(0x12b), 1046, 1046, 0.75, 0.12, 0.12);
break;
case _0xa5422e(0x140):
tone(_0xa5422e(0x12c), 320, 740, 0.22, 0.22);
tone(_0xa5422e(0x12c), 740, 320, 0.22, 0.20, 0.08);
break;
case _0xa5422e(0x141):
noise(0.38, 1200, 1.8, 0.28, 0, 420);
tone(_0xa5422e(0x12c), 420, 180, 0.30, 0.16);
break;
case _0xa5422e(0x142):
tone(_0xa5422e(0x12e), 120, 210, 0.34, 0.24);
noise(0.34, 520, 1.1, 0.24, 0, 220);
break;
case _0xa5422e(0x143):
noise(0.32, 3200, 2.0, 0.24, 0, 1400);
tone(_0xa5422e(0x12b), 460, 180, 0.22, 0.18);
break;
case _0xa5422e(0x144):
tone(_0xa5422e(0x12c), 587, 880, 0.30, 0.18);
tone(_0xa5422e(0x12c), 740, 1174, 0.34, 0.16, 0.05);
tone(_0xa5422e(0x12b), 880, 1760, 0.42, 0.16, 0.10);
noise(0.34, 2000, 1.5, 0.18, 0.08, 600);
break;
case _0xa5422e(0x145):
tone(_0xa5422e(0x12c), 110, 48, 0.32, 0.30);
tone(_0xa5422e(0x12e), 165, 82, 0.36, 0.20, 0.08);
break;
case _0xa5422e(0x146):
tone(_0xa5422e(0x12c), 1174, 1568, 0.20, 0.20);
tone(_0xa5422e(0x12c), 1568, 2093, 0.26, 0.18, 0.07);
break;
case _0xa5422e(0x147):
tone(_0xa5422e(0x12b), 680, 1120, 0.18, 0.22);
break;
default:
tone(_0xa5422e(0x12b), 440, 720, 0.26, 0.20);
noise(0.20, 1400, 1.5, 0.16);
}
return true;
}
};
window.ChampAudio = ChampAudio;
for (const type of [_0xa5422e(0x110), _0xa5422e(0x148), _0xa5422e(0x149), _0xa5422e(0x14a), _0xa5422e(0x14b)]) {
window.addEventListener(type, event => ChampAudio.unlock(event), { capture: true, passive: true });
}
