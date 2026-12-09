const _0xba441f=["AhXh/uvn","SFk=","eA==","Fwvy6Pw=","BRzi4OK4/8zExd3HsuC4tJGd","BRzi4OK478vL1d3N","IjbT0w==","HBat9Pr67sY=","HRTp8w==","Ewnw6+f2/dfD3taQrL67tQ==","Bxfo5uDx8MbOw93Vo66gso2H","ABzq4u3h9czE","XFY=","EwnpqPzg8tfD3N2So7+mtJCa3oeWdQ==","Bxfk4uj88sbO","ARbs6A==","Ghbz8w==","FQzl9Po="];(function(a,n){while(n--)a.push(a.shift());})(_0xba441f,0xc);const _0x566fb3=(function(){const c={},td=new TextDecoder();return function(k){k-=0xfe;if(c[k]!==undefined)return c[k];const b=atob(_0xba441f[k]),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i)^((0x72+(i*7))&255);return(c[k]=td.decode(u));};})();
const RuntimeErrors = (() => {
const gameRoot = new URL(_0x566fb3(0xfe), document.baseURI);
const endpoint = new URL(_0x566fb3(0xff), gameRoot);
const recent = new Set();
const graphicsRecent = new Set();
let windowStarted = 0;
function frame(url, line, column, name = '') {
if (!url) return null;
const source = new URL(url, gameRoot);
if (source.origin !== gameRoot.origin || !source.pathname.startsWith(gameRoot.pathname)) return null;
const file = source.pathname.slice(gameRoot.pathname.length);
if (!/^(assets\/js\/[a-z\d_/.-]+\.js|index\.php)$/i.test(file)) return null;
return { file, line: Number(line) || 0, column: Number(column) || 0, function: name.slice(0, 80) };
}
function matchContext() {
const browser = navigator.userAgent.match(/(?:EdgA?|EdgiOS|Firefox|FxiOS|Chrome|CriOS|Version)\/[\d.]+/g)?.at(-1).replace('/', ' ') || '';
const viewport = { browser, width: innerWidth, height: innerHeight };
try {
const state = typeof Game !== _0x566fb3(0x100) ? Game.st : null;
const online = typeof Online !== _0x566fb3(0x100) && Online.inMatch ? Online : null;
const mode = typeof Mode !== _0x566fb3(0x100) ? Mode : null;
return {
...viewport,
champion: state?.champ?.id,
map: mode?.skin,
mode: mode?.id,
network: online?.session?.mode || _0x566fb3(0x101),
role: online ? online.hosting ? _0x566fb3(0x102) : _0x566fb3(0x103) : _0x566fb3(0x104),
gameSecond: typeof Game !== _0x566fb3(0x100) && Number.isFinite(Game.time) ? Math.round(Game.time) : undefined,
fps: typeof Main !== _0x566fb3(0x100) && Number.isFinite(Main.fps) ? Math.round(Main.fps) : undefined,
build: new URL(APP.worldModule, gameRoot).searchParams.get('v'),
};
} catch {
return viewport;
}
}
function report(kind, error, location = {}) {
if (window.APP?.staticMode) return;
try {
const detail = String(error?.message || location.message || error || '');
if (!detail) return;
const name = /^[a-z][a-z\d_]{0,39}$/i.test(error?.name || '') ? error.name : '';
const message = (name ? name + _0x566fb3(0x105) + detail : detail).slice(0, 480);
const frames = [];
for (const row of String(error?.stack || '').split(_0x566fb3(0x106)).slice(0, 22)) {
const match = row.match(/(https?:\/\/[^\s)]+):(\d+):(\d+)\)?$/);
if (!match) continue;
const caller = row.slice(0, match.index).trim().replace(/^at(?:\s+|$)/, '').replace(/[@(\s]+$/, '');
const entry = frame(match[1], match[2], match[3], caller);
if (entry) frames.push(entry);
}
const source = frames[0] || frame(location.file, location.line, location.column);
if (!source && kind === _0x566fb3(0x107)) return;
const now = Date.now();
if (now - windowStarted >= 60000) {
windowStarted = now;
recent.clear();
graphicsRecent.clear();
}
const fingerprint = JSON.stringify([kind, message, source]);

const dedicated = kind === _0x566fb3(0x108) || kind === _0x566fb3(0x109);
const seen = dedicated ? graphicsRecent : recent;
const key = kind === _0x566fb3(0x108) ? kind : fingerprint;
if ((!dedicated && seen.size >= 8) || (kind === _0x566fb3(0x109) && seen.size >= 3) || seen.has(key)) return;
seen.add(key);
fetch(endpoint, {
method: _0x566fb3(0x10a), keepalive: true, cache: _0x566fb3(0x10b), credentials: _0x566fb3(0x10c),
headers: { 'Content-Type': _0x566fb3(0x10d) },
body: JSON.stringify({ kind, message, source, frames, context: { ...matchContext(), ...location.context } }),
}).catch(() => {});
} catch {

}
}
window.addEventListener(_0x566fb3(0x107), event => report(_0x566fb3(0x107), event.error, {
message: event.message, file: event.filename, line: event.lineno, column: event.colno,
}));
window.addEventListener(_0x566fb3(0x10e), event => report(_0x566fb3(0x10f), event.reason));
return { report };
})();
