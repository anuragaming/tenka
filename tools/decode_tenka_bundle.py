#!/usr/bin/env python3
import base64, hashlib, json, os, sys, zlib

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
JS = os.path.join(ROOT, 'mr/ki/wz/282629762b3d2e.js')
src = open(JS, encoding='utf-8').read()

# 1. get array + decode strings (same algorithm as JS)
import re
arr = json.loads(re.search(r'const _0x195acd=(\[.*?\]);', src, re.S).group(1))
for _ in range(8):
    arr.append(arr.pop(0))

def dec(i):
    i -= 0xd2
    b = base64.b64decode(arr[i])
    return bytes([c ^ ((0xb2 + k * 7) & 255) for k, c in enumerate(b)]).decode()

SL = [dec(i) for i in range(0xd2, 0xd2 + 22)]
BH = bytes([102,175,239,87,50,136,217,242,189,111,118,240,115,136,82,203,136,71,190,220,70,107,164,135,59,64,69,255,182,66,148,50])
MA = bytes([192,133,212,8,60,229,29,122,170,89,88,31,208,136,61,107,121,145,126,206,116,25,214,103,152,163,252,0,250,31,141,175])
MB = bytes([92,225,226,123,202,72,80,217,130,189,151,97,42,108,203,145,151,245,44,130,250,37,86,4,170,46,190,155,180,19,121,63])

th = hashlib.sha256((json.dumps(SL, separators=(',', ':')) + '|' + BH.hex()).encode()).digest()
MK = bytes(a ^ b ^ c for a, b, c in zip(MA, MB, th))

def rc4_prga(key, n):
    S = list(range(256)); j = 0
    for i in range(256):
        j = (j + S[i] + key[i & 31]) & 255
        S[i], S[j] = S[j], S[i]
    i = j = 0
    out = bytearray()
    for _ in range(n):
        i = (i + 1) & 255; j = (j + S[i]) & 255
        S[i], S[j] = S[j], S[i]
        out.append(S[(S[i] + S[j]) & 255])
    return bytes(out)

def unseal(raw, tag):
    salt, mac, ct = raw[:16], raw[16:48], raw[48:]
    assert hashlib.sha256(salt + ct).digest() == mac, 'mac fail ' + tag
    key = hashlib.sha256(MK + tag.encode() + salt).digest()
    ks = rc4_prga(key, 768 + len(ct))
    ks = ks[768:]
    out = bytearray(len(ct)); prev = salt[0]
    for p, c in enumerate(ct):
        out[p] = c ^ ks[p] ^ prev
        prev = c
    return bytes(out)

parts = []
for idx, p in enumerate(SL):
    raw = open(os.path.join(ROOT, p), 'rb').read()
    parts.append(unseal(raw, 'S:' + str(idx)))
comp = b''.join(parts)
assert hashlib.sha256(comp).digest() == BH, 'bundle hash fail'
print('bundle encrypted size:', len(comp))
bundle = zlib.decompress(comp, -15).decode()
B = json.loads(bundle)
print('keys:', list(B.keys()))
print('vfs entries:', len(B['v']))
print('modules:', list(B['m'].keys()))
print('order:', B['o'])
print('w:', B['w'])
print('k:', B['k'])
print('html len:', len(B['h']), 'css len:', len(B['c']), 'app len:', len(B['a']), 'scripts:', [len(x) for x in B['s']])
os.makedirs(os.path.join(ROOT, 'dump'), exist_ok=True)
out = os.path.join(ROOT, 'review', 'decrypted', 'raw')
json.dump(B, open(os.path.join(out, 'bundle.json'), 'w'), ensure_ascii=False)
open(os.path.join(out, 'index.html'), 'w').write(B['h'])
open(os.path.join(out, 'style.css'), 'w').write(B['c'])
open(os.path.join(out, 'app.js'), 'w').write(B['a'])
for i, s in enumerate(B['s']):
    open(os.path.join(out, f'script_{i}.js'), 'w').write(s)
for k, v in B['m'].items():
    open(os.path.join(out, 'mod_' + re.sub(r'[^A-Za-z0-9]+', '_', k) + '.js'), 'w').write(v)
print('dumped to', out)
