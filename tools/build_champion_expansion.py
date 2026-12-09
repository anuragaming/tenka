#!/usr/bin/env python3
"""Install the seven rigged champion kits into Tenka's encrypted runtime bundle."""
import base64
import hashlib
import json
import os
from pathlib import Path
import re
import zlib

ROOT = Path(__file__).resolve().parents[1]
LOADER = ROOT / "mr/ki/wz/282629762b3d2e.js"
BUNDLE_FILE = ROOT / "review/decrypted/raw/bundle.json"
RAW_DIR = ROOT / "review/decrypted/raw"

MODULES = {
    "@m/aa000002": ROOT / "src/champions/gltf-loader.js",
    "@m/aa000001": ROOT / "src/champions/hero-kit.js",
    "@m/aa000010": ROOT / "src/champions/ahri.js",
    "@m/aa000011": ROOT / "src/champions/lux.js",
    "@m/aa000012": ROOT / "src/champions/akali.js",
    "@m/aa000013": ROOT / "src/champions/jinx.js",
    "@m/aa000014": ROOT / "src/champions/garen.js",
    "@m/aa000015": ROOT / "src/champions/darius.js",
    "@m/aa000016": ROOT / "src/champions/missfortune.js",
}
CHAMPIONS = {
    "Ahri": "@m/aa000010",
    "Lux": "@m/aa000011",
    "Akali": "@m/aa000012",
    "Jinx": "@m/aa000013",
    "Garen": "@m/aa000014",
    "Darius": "@m/aa000015",
    "MissFortune": "@m/aa000016",
}
MODELS = [
    "Ahri", "Lux", "Akali", "Jinx", "Garen", "Darius", "MissFortune"
]
# Existing mode-2 assets were sealed with the original checked-in bundle key.
ASSET_BASE_HASH = bytes.fromhex("66afef573288d9f2bd6f76f0738852cb8847bedc466ba4873b4045ffb6429432")
ASSET_BIN_KEY = (0x39E52316, 0x96BB060A, 0xC4460AC8, 0x679A9B97)


def js_strings_and_constants(source):
    array_text = re.search(r"const _0x195acd=(\[.*?\]);", source, re.S).group(1)
    strings = json.loads(array_text)
    for _ in range(8):
        strings.append(strings.pop(0))

    def dec(index):
        raw = base64.b64decode(strings[index - 0xD2])
        return bytes(value ^ ((0xB2 + i * 7) & 0xFF) for i, value in enumerate(raw)).decode()

    paths = [dec(i) for i in range(0xD2, 0xD2 + 22)]
    values = {}
    for name in ("BH", "MA", "MB"):
        match = re.search(rf"const _{name} = new Uint8Array\(\[([^]]+)\]\);", source)
        if not match:
            match = re.search(rf"const _{name} = new Uint8Array\(\[([^]]+)\]\);", source)
        if not match:
            raise ValueError(f"Could not find _{name} in bootloader")
        values[name] = bytes(int(x.strip()) for x in match.group(1).split(","))
    return paths, values


def rc4_prga(key, length):
    state = list(range(256))
    j = 0
    for i in range(256):
        j = (j + state[i] + key[i & 31]) & 255
        state[i], state[j] = state[j], state[i]
    i = j = 0
    output = bytearray()
    for _ in range(length):
        i = (i + 1) & 255
        j = (j + state[i]) & 255
        state[i], state[j] = state[j], state[i]
        output.append(state[(state[i] + state[j]) & 255])
    return bytes(output)


def derive_master(paths, old_hash, values):
    marker = json.dumps(paths, separators=(",", ":")) + "|" + old_hash.hex()
    derived = hashlib.sha256(marker.encode()).digest()
    return bytes(a ^ b ^ c for a, b, c in zip(values["MA"], values["MB"], derived))


def unseal(raw, master, tag):
    salt, mac, cipher = raw[:16], raw[16:48], raw[48:]
    if hashlib.sha256(salt + cipher).digest() != mac:
        raise ValueError(f"Asset MAC mismatch for {tag}")
    key = hashlib.sha256(master + tag.encode() + salt).digest()
    stream = rc4_prga(key, 768 + len(cipher))[768:]
    plain = bytearray(len(cipher))
    previous = salt[0]
    for offset, value in enumerate(cipher):
        plain[offset] = value ^ stream[offset] ^ previous
        previous = value
    return bytes(plain)


def seal(part, master, tag):
    salt = os.urandom(16)
    tag = tag.encode()
    key = hashlib.sha256(master + tag + salt).digest()
    stream = rc4_prga(key, 768 + len(part))[768:]
    cipher = bytearray(len(part))
    previous = salt[0]
    for offset, value in enumerate(part):
        cipher[offset] = value ^ stream[offset] ^ previous
        previous = cipher[offset]
    mac = hashlib.sha256(salt + cipher).digest()
    return salt + mac + cipher


def update_loader_hash(source, digest):
    replacement = "const _BH = new Uint8Array([" + ",".join(map(str, digest)) + "]);"
    source = re.sub(r"const _BH = new Uint8Array\(\[[^]]+\]\);", replacement, source, count=1)
    key_line = "const " + ",".join(f"_K{i}=0x{value:08x}" for i, value in enumerate(ASSET_BIN_KEY)) + ";"
    source, count = re.subn(
        r"(?:const _MKV = new DataView\(_MK\.buffer\);\s*)?const _K0=.*?;",
        key_line,
        source,
        count=1,
    )
    if count != 1:
        raise ValueError("Could not preserve the original mode-1 asset key")
    return source


def main():
    loader = LOADER.read_text()
    shard_paths, values = js_strings_and_constants(loader)
    candidate_masters = [derive_master(shard_paths, values["BH"], values)]
    if values["BH"] != ASSET_BASE_HASH:
        candidate_masters.append(derive_master(shard_paths, ASSET_BASE_HASH, values))
    bundle = json.loads(BUNDLE_FILE.read_text())

    for module_id, source_path in MODULES.items():
        bundle["m"][module_id] = source_path.read_text()

    bundle["o"] = [module_id for module_id in bundle["o"] if module_id not in MODULES]
    bundle["o"].extend(MODULES)
    bundle["k"].update(CHAMPIONS)
    for name in MODELS:
        path = f"assets/champion_models/glb/{name}.glb"
        if not (ROOT / path).is_file():
            raise FileNotFoundError(path)
        bundle["v"][path.lower()] = [path, 0]

    old_champion_map = re.compile(r"championModules:\s*\{[^}]*\}")
    replacement = "championModules: {" + ",".join(
        f'"{name}":"assets/js/champions/{name}.js?v=1796544317"'
        for name in ["Yasuo", "Yone", "Zed", *CHAMPIONS.keys()]
    ) + "}"
    bundle["a"] = old_champion_map.sub(replacement, bundle["a"], count=1)

    serialized = json.dumps(bundle, ensure_ascii=False, separators=(",", ":")).encode()
    compressor = zlib.compressobj(level=9, wbits=-15)
    compressed = compressor.compress(serialized) + compressor.flush()
    digest = hashlib.sha256(compressed).digest()
    master = derive_master(shard_paths, digest, values)
    pieces = [compressed[i * len(compressed) // len(shard_paths):(i + 1) * len(compressed) // len(shard_paths)] for i in range(len(shard_paths))]
    sealed = [seal(piece, master, f"S:{i}") for i, piece in enumerate(pieces)]

    # Mode-2 VFS assets use the bundle-derived key too. Reseal them whenever the
    # bundle hash changes, or the loader would return ciphertext where JSON is expected.
    mode2_assets = [(key, path) for key, (path, mode) in bundle["v"].items() if mode == 2]
    old_master = None
    for candidate in candidate_masters:
        key, path = mode2_assets[0]
        try:
            sample = unseal((ROOT / path).read_bytes(), candidate, "J:" + key)
            json.loads(zlib.decompress(sample, -15))
            old_master = candidate
            break
        except (ValueError, zlib.error, json.JSONDecodeError):
            continue
    if mode2_assets and old_master is None:
        raise ValueError("Could not identify the current VFS asset encryption key")

    seen_assets = set()
    for key, (path, mode) in bundle["v"].items():
        if mode != 2 or path in seen_assets:
            continue
        seen_assets.add(path)
        tag = "J:" + key
        old_data = (ROOT / path).read_bytes()
        packed_asset = unseal(old_data, old_master, tag)
        zlib.decompress(packed_asset, -15)
        (ROOT / path).write_bytes(seal(packed_asset, master, tag))

    for path, data in zip(shard_paths, sealed):
        (ROOT / path).write_bytes(data)

    new_loader = update_loader_hash(loader, digest)
    dynamic_map = "window.APP.championModules = Object.fromEntries(Object.entries(B.k).map(([name, id]) => [name, modUrls[id]]).filter(([, url]) => url));"
    if dynamic_map not in new_loader:
        new_loader = new_loader.replace(
            "window.APP.championModules = {\nYasuo: modUrls[B.k.Yasuo],\nYone: modUrls[B.k.Yone],\nZed: modUrls[B.k.Zed],\n};",
            dynamic_map,
        )
    if new_loader == loader and digest != values["BH"]:
        raise ValueError("Bootloader update did not apply")
    LOADER.write_text(new_loader)
    BUNDLE_FILE.write_text(json.dumps(bundle, ensure_ascii=False, indent=2) + "\n")

    RAW_DIR.mkdir(parents=True, exist_ok=True)
    for module_id, source in bundle["m"].items():
        filename = "mod_" + re.sub(r"[^A-Za-z0-9]+", "_", module_id) + ".js"
        (RAW_DIR / filename).write_text(source)
    (RAW_DIR / "app.js").write_text(bundle["a"])
    (ROOT / "review/decrypted/module-order.txt").write_text("\n".join(bundle["o"]) + "\n")

    # Re-open the files and verify that the packed payload matches the new digest.
    recovered = []
    for index, path in enumerate(shard_paths):
        raw = (ROOT / path).read_bytes()
        salt, mac, cipher = raw[:16], raw[16:48], raw[48:]
        if hashlib.sha256(salt + cipher).digest() != mac:
            raise ValueError(f"Shard MAC mismatch: {path}")
        key = hashlib.sha256(master + f"S:{index}".encode() + salt).digest()
        stream = rc4_prga(key, 768 + len(cipher))[768:]
        plain = bytearray(len(cipher))
        previous = salt[0]
        for offset, value in enumerate(cipher):
            plain[offset] = value ^ stream[offset] ^ previous
            previous = value
        recovered.append(plain)
    check = b"".join(recovered)
    if hashlib.sha256(check).digest() != digest:
        raise ValueError("Repacked bundle hash mismatch")
    json.loads(zlib.decompress(check, -15))
    for key, (path, mode) in bundle["v"].items():
        if mode == 2:
            asset = unseal((ROOT / path).read_bytes(), master, "J:" + key)
            json.loads(zlib.decompress(asset, -15))
    print(f"Installed {len(CHAMPIONS)} champions and {len(MODELS)} rigged models; bundle {len(serialized):,} bytes, compressed {len(compressed):,} bytes.")


if __name__ == "__main__":
    main()
