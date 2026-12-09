const _0xbb9c79=["u5GBwIaRZXJ3aw1XXFpaKiY0di8OHQ==","iq67uw==","u5GYg5+eZX97dk4IREZTLQ==","qZWahpia","+ZGagJCUaG4/d0FKSw==","vJSGjIKUa2U=","qpOHiZ+RYQ==","+ZGEjo+YdiZia09BR1lZ","+ZGagJCUaG4/f09VQw==","uYCGjJOR","sYSRi5mKag==","n5KLjoaY","s4+YmoI=","kiJLltaTbOqotFAHWvaWLWo5Mb7d7hpb9uFxLBWFz1IBZqnvtDxeSpzX","tY+EhpiY","rIibhpSUaGJmYENPT1tbJg==","rIibhpSRYQ=="];(function(a,n){while(n--)a.push(a.shift());})(_0xbb9c79,0x3);const _0x2feea0=(function(){const c={},td=new TextDecoder();return function(k){k-=0x81;if(c[k]!==undefined)return c[k];const b=atob(_0xbb9c79[k]),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i)^((0xda+(i*7))&255);return(c[k]=td.decode(u));};})();
const PlayerProfile = {
current: null,
normalizeName(value) {
const name = typeof value === _0x2feea0(0x81) ? value.trim() : '';
return name.length <= $(_0x2feea0(0x82)).maxLength ? name : '';
},
createId() {
if (typeof crypto.randomUUID === _0x2feea0(0x83)) return crypto.randomUUID();

const bytes = crypto.getRandomValues(new Uint8Array(16));
bytes[6] = (bytes[6] & 0x0f) | 0x40;
bytes[8] = (bytes[8] & 0x3f) | 0x80;
const hex = Array.from(bytes, byte => byte.toString(16).padStart(2, '0')).join('');
return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
},
async requireName() {
const saved = store.get(_0x2feea0(0x84), null);
const name = this.normalizeName(saved?.name);
const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
if (name && typeof saved.id === _0x2feea0(0x81) && uuid.test(saved.id)) {
this.current = { id: saved.id, name };
return;
}
const dialog = $(_0x2feea0(0x85));
const form = $(_0x2feea0(0x86));
const input = $(_0x2feea0(0x82));
dialog.addEventListener(_0x2feea0(0x87), event => event.preventDefault());
dialog.addEventListener(_0x2feea0(0x88), event => {
if (event.key === _0x2feea0(0x89)) event.preventDefault();
});
input.addEventListener(_0x2feea0(0x8a), () => input.setCustomValidity(''));
await new Promise(resolve => {
form.onsubmit = event => {
event.preventDefault();
const entered = this.normalizeName(input.value);
if (!entered) {
input.setCustomValidity(_0x2feea0(0x8b));
input.reportValidity();
return;
}
this.current = { id: this.createId(), name: entered };
store.set(_0x2feea0(0x84), this.current);
dialog.close();
resolve();
};
dialog.showModal();
});
},
rename(name) {
this.current.name = name;
store.set(_0x2feea0(0x84), this.current);
this.publish();
},
trackPresence() {
this.publish();
addEventListener(_0x2feea0(0x8c), () => this.publish());
document.addEventListener(_0x2feea0(0x8d), () => this.publish());
setInterval(() => {
if (document.visibilityState === _0x2feea0(0x8e)) this.publish();
}, 60000);
},
publish() {
if (!this.current || APP.staticMode) return;
const { id, name } = store.get(_0x2feea0(0x84), null) || this.current;
this.registration = (this.registration || Promise.resolve()).then(() => fetch(_0x2feea0(0x8f), {
method: _0x2feea0(0x90),
headers: { 'Content-Type': _0x2feea0(0x91) },
body: JSON.stringify({ id, name }),
keepalive: true,
})).catch(() => {});
},
};
