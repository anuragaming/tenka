const _0x8bf1ef_0x1d2217 = _0x8bf1ef_0x2a79;
(function (_0x1b2e4a, _0xda7ef6) {
  const _0x47af42 = _0x8bf1ef_0x2a79,
    _0x29bb42 = _0x1b2e4a();
  while (!![]) {
    try {
      const _0x45f9f7 =
        (parseInt("#ff76f5") / (0xb28 + -0x38 * 0x98 + 0x1619)) *
          (-parseInt("material") / (0x1bd0 + 0x2591 + 0x1 * -0x415f)) +
        (-parseInt("uTime") / (-0x7b1 + -0x1fe9 + 0x279d)) *
          (-parseInt("Group") / (0xc14 * 0x3 + -0x2 * -0xcb3 + 0x16 * -0x2cd)) +
        parseInt("ground") / (0xe66 * -0x1 + -0x59c + -0x1 * -0x1407) +
        (parseInt("#68f2ff") / (-0x1c44 + -0x1f2b + -0x3b75 * -0x1)) *
          (-parseInt("star-flare") / (0x1bf8 + 0x8 * 0x265 + -0x3 * 0xfb3)) +
        -parseInt("eRoot") / (-0x169f * 0x1 + 0xe0f + 0x898) +
        (-parseInt("#e5b2ff") / (-0x2 * 0x2ac + 0x1c9f + -0x173e)) *
          (-parseInt("IcosahedronGeometry") /
            (-0x2571 + -0x12df * -0x1 + 0x129c)) +
        (-parseInt("Weapon1") / (0x559 * 0x3 + -0xcbb + -0x1b * 0x1f)) *
          (-parseInt("p-smoke") / (-0xa0 * -0x13 + -0x6 * -0x553 + -0x2bc6));
      if (_0x45f9f7 === _0xda7ef6) break;
      else _0x29bb42["push"](_0x29bb42["shift"]());
    } catch (_0x6f2c6b) {
      _0x29bb42["push"](_0x29bb42["shift"]());
    }
  }
})(_0x8bf1ef_0x57dc, 0x65f4b + -0x6e0a3 + 0x65a * 0x116);
import * as _0x8bf1ef_0x3d6cbb from "@m/1cd64a81";
const palette = {
    cyan: _0x8bf1ef_0x1d2217(0x21c),
    teal: _0x8bf1ef_0x1d2217(0x17c),
    gold: _0x8bf1ef_0x1d2217(0x1b1),
    amber: "#ff8a2a",
    pink: _0x8bf1ef_0x1d2217(0x15a),
    magenta: _0x8bf1ef_0x1d2217(0x213),
    violet: _0x8bf1ef_0x1d2217(0x245),
    deepViolet: "#3f1c7a",
    crimson: _0x8bf1ef_0x1d2217(0x158),
    white: _0x8bf1ef_0x1d2217(0x23a),
  },
  textures = new Map(),
  assetPath = "assets/champions/leblanc/vfx/",
  plane = new _0x8bf1ef_0x3d6cbb[_0x8bf1ef_0x1d2217(0x1bd)](
    0x55 * 0x3d + -0x17e9 * 0x1 + 0x3a9,
    0x7 * 0xa7 + 0x1e28 + -0x1 * 0x22b8,
  ),
  ground = new _0x8bf1ef_0x3d6cbb[_0x8bf1ef_0x1d2217(0x1bd)](
    0x716 + 0x16db + -0x1df0,
    -0x3 * -0xb4b + -0xc7 * -0x11 + -0x2f17,
  )[_0x8bf1ef_0x1d2217(0x1d0)](
    -Math["PI"] / (0x18f5 + -0x117a * -0x2 + -0x3be7),
  ),
  thinRing = new _0x8bf1ef_0x3d6cbb[_0x8bf1ef_0x1d2217(0x23c)](
    0x9d5 + -0x9 * 0xd3 + -0x6 * 0x67 + 0.992,
    0x25b7 + -0x1348 + -0x126e,
    -0x179e + -0x23e9 + 0x3c07,
  )[_0x8bf1ef_0x1d2217(0x1d0)](
    -Math["PI"] / (-0x2553 + -0x189e + 0x1 * 0x3df3),
  ),
  ring = new _0x8bf1ef_0x3d6cbb[_0x8bf1ef_0x1d2217(0x23c)](
    0x27d + -0x1 * -0xf31 + 0x8d7 * -0x2 + 0.945,
    0xcd4 + -0x1106 * 0x1 + 0x433,
    -0x6e7 + 0x16a * 0x11 + 0x35f * -0x5,
  )[_0x8bf1ef_0x1d2217(0x1d0)](-Math["PI"] / (0x269e * 0x1 + 0x1f1a + -0x45b6)),
  triRing = new _0x8bf1ef_0x3d6cbb[_0x8bf1ef_0x1d2217(0x23c)](
    0x1a3 * 0x4 + -0xcbc + 0x630 + 0.9,
    -0x1 * -0x8d8 + 0x1bb8 + -0x7 * 0x539,
    -0xc9 * 0x27 + -0xa * 0x1a5 + 0x2f14,
  )[_0x8bf1ef_0x1d2217(0x1d0)](-Math["PI"] / (0x22 * 0x10f + 0x2330 + -0x472c)),
  names = [
    _0x8bf1ef_0x1d2217(0x1f9),
    _0x8bf1ef_0x1d2217(0x18b),
    _0x8bf1ef_0x1d2217(0x236),
    _0x8bf1ef_0x1d2217(0x1f6),
    _0x8bf1ef_0x1d2217(0x220),
    "orb",
    _0x8bf1ef_0x1d2217(0x1ff),
    _0x8bf1ef_0x1d2217(0x1e2),
    "p-smoke",
    _0x8bf1ef_0x1d2217(0x1db),
    _0x8bf1ef_0x1d2217(0x180),
  ],
  idleCapacity = -0x29d * 0x1 + 0x18 * -0xb9 + 0x3 * 0x6af,
  idlePink = new _0x8bf1ef_0x3d6cbb["Color"](_0x8bf1ef_0x1d2217(0x23f)),
  idleCyan = new _0x8bf1ef_0x3d6cbb[_0x8bf1ef_0x1d2217(0x224)](
    _0x8bf1ef_0x1d2217(0x18f),
  );
function _0x8bf1ef_0x2a79(_0x37ad9f, _0x2025c9) {
  _0x37ad9f = _0x37ad9f - (-0x6 * 0x384 + 0x437 + 0x48b * 0x4);
  const _0x3578d6 = _0x8bf1ef_0x57dc();
  let _0x49b8dc = _0x3578d6[_0x37ad9f];
  if (_0x8bf1ef_0x2a79["fXDxft"] === undefined) {
    var _0x1e280a = function (_0x518579) {
      const _0x428a19 =
        "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=";
      let _0x2bb2d3 = "",
        _0x1f255d = "";
      for (
        let _0x3195f4 = 0x5d * 0x35 + 0x44 + 0x107 * -0x13,
          _0x26e8f9,
          _0xa5084b,
          _0x1b9e57 = 0xf2e + 0x18f * -0xd + 0x1 * 0x515;
        (_0xa5084b = _0x518579["charAt"](_0x1b9e57++));
        ~_0xa5084b &&
        ((_0x26e8f9 =
          _0x3195f4 % (-0x8f0 + 0x71 * 0x3e + -0x126a)
            ? _0x26e8f9 * (0x16 * -0x3e + -0x2 * 0xabc + -0x241 * -0xc) +
              _0xa5084b
            : _0xa5084b),
        _0x3195f4++ % (-0xe23 * 0x2 + -0x18f5 * -0x1 + 0x355))
          ? (_0x2bb2d3 += String["fromCharCode"](
              (0x9d5 + -0x9 * 0xd3 + -0xb * 0x21) &
                (_0x26e8f9 >>
                  ((-(0x25b7 + -0x1348 + -0x126d) * _0x3195f4) &
                    (-0x179e + -0x23e9 + 0x3b8d))),
            ))
          : -0x2553 + -0x189e + 0x1 * 0x3df1
      ) {
        _0xa5084b = _0x428a19["indexOf"](_0xa5084b);
      }
      for (
        let _0x3281a0 = 0x27d + -0x1 * -0xf31 + 0x8d7 * -0x2,
          _0x103389 = _0x2bb2d3["length"];
        _0x3281a0 < _0x103389;
        _0x3281a0++
      ) {
        _0x1f255d +=
          "%" +
          ("00" +
            _0x2bb2d3["charCodeAt"](_0x3281a0)["toString"](
              0xcd4 + -0x1106 * 0x1 + 0x442,
            ))["slice"](-(-0x6e7 + 0x16a * 0x11 + 0x36d * -0x5));
      }
      return decodeURIComponent(_0x1f255d);
    };
    ((_0x8bf1ef_0x2a79["dvjqbu"] = _0x1e280a),
      (_0x8bf1ef_0x2a79["OhMniT"] = {}),
      (_0x8bf1ef_0x2a79["fXDxft"] = !![]));
  }
  const _0x2d63b6 = _0x3578d6[0x269e * 0x1 + 0x1f1a + -0x45b8];
  _0x8bf1ef_0x2a79["bgNPih"] !== _0x2d63b6 &&
    ((_0x8bf1ef_0x2a79["OhMniT"] = {}),
    (_0x8bf1ef_0x2a79["bgNPih"] = _0x2d63b6));
  const _0x3a7b09 = _0x8bf1ef_0x2a79["OhMniT"][_0x37ad9f];
  return (
    _0x3a7b09 === undefined
      ? ((_0x49b8dc = _0x8bf1ef_0x2a79["dvjqbu"](_0x49b8dc)),
        (_0x8bf1ef_0x2a79["OhMniT"][_0x37ad9f] = _0x49b8dc))
      : (_0x49b8dc = _0x3a7b09),
    _0x49b8dc
  );
}
let loading;
export function leblancMissileTexture() {
  const _0x280938 = _0x8bf1ef_0x1d2217;
  return textures["world"]("function") || textures["world"]("Vector3");
}
export function leblancMissileTrail() {
  const _0x4e3725 = _0x8bf1ef_0x1d2217;
  return textures["world"]("[LeBlanc VFX]");
}
export function loadLeblancFx() {
  const _0x3bf013 = _0x8bf1ef_0x1d2217;
  return (loading ||= Promise["all"](
    names["scale"](async (_0x5b34d3) => {
      const _0x4769d6 = _0x3bf013;
      try {
        const _0x27e8a3 = await new _0x8bf1ef_0x3d6cbb[
          "\n            uniform float uProgress;\n            uniform vec3 uCore, uMid, uOuter;\n            varying vec2 vUv;\n            void main() {\n                vec2 p = (vUv - 0.5) * 2.0;\n                float r = length(p);\n                if (r > 1.0) discard;\n                float ang = atan(p.y, p.x);\n                float rays = pow(abs(cos(ang * 4.0)), 3.2) * 0.65 + pow(abs(cos(ang * 6.0 + 0.5)), 5.0) * 0.45;\n                float ringR = mix(0.22, 0.92, uProgress);\n                float wave = smoothstep(0.26, 0.0, abs(r - ringR));\n                float spike = smoothstep(0.95, 0.12, r / (0.45 + rays * 0.62));\n                float core = exp(-r * r * 12.0) * (1.0 - uProgress * 0.7);\n                vec3 col = mix(uOuter, uMid, clamp(spike + wave * 0.5, 0.0, 1.0)) * (spike * 0.85 + wave * 0.95)\n                         + uCore * (core * 1.4 + wave * rays * 0.7);\n                float fade = smoothstep(1.0, 0.62, r) * (1.0 - smoothstep(0.55, 1.0, uProgress));\n                float alpha = clamp((spike * 0.85 + wave + core) * fade, 0.0, 1.0);\n                gl_FragColor = vec4(col, alpha);\n            }\n        "
        ]()["loadAsync"](assetPath + _0x5b34d3 + "trail");
        ((_0x27e8a3["#ffd260"] = _0x8bf1ef_0x3d6cbb["#fff0a8"]),
          textures["#3d2290"](_0x5b34d3, _0x27e8a3));
      } catch (_0x1ad546) {
        console["aaHit"]("reRoot", _0x5b34d3, _0x1ad546);
      }
    }),
  ));
}
function createCrystalDomeGeometry() {
  const _0x4e6e35 = _0x8bf1ef_0x1d2217,
    _0x3da479 = new _0x8bf1ef_0x3d6cbb["duration"](
      0x2349 + 0x5b8 + 0x2 * -0x1480,
      -0x54e + -0x1 * 0x1795 + -0xe72 * -0x2,
    ),
    _0x577f25 = _0x3da479["#6ef2ff"]["position"],
    _0x10194c = [],
    _0x3e5a29 = [],
    _0xac99f7 = [];
  for (
    let _0x44dfac = -0x1 * -0x2483 + -0x994 + -0x1aef;
    _0x44dfac < _0x577f25["#ffafd9"];
    _0x44dfac += 0x91c * 0x4 + -0xe35 + -0x1638
  ) {
    const _0x71a31a = _0x577f25["#ffb5e5"](_0x44dfac),
      _0x54bbc8 = _0x577f25["spin"](_0x44dfac),
      _0x4d9b1f = _0x577f25["#e02252"](_0x44dfac),
      _0x1d16f4 = _0x577f25["#ffb5e5"](
        _0x44dfac + (0x17 * -0x16f + 0x23ee + -0x36 * 0xe),
      ),
      _0x5ce947 = _0x577f25["spin"](
        _0x44dfac + (0x8dc * -0x1 + 0x1f01 + -0x1624),
      ),
      _0x417b51 = _0x577f25["#e02252"](
        _0x44dfac + (-0x1006 + 0x905 + 0x27 * 0x2e),
      ),
      _0x4c8889 = _0x577f25["#ffb5e5"](
        _0x44dfac + (-0x678 + 0x5 * -0x3c2 + 0x1944),
      ),
      _0x8b7aec = _0x577f25["spin"](
        _0x44dfac + (0x7f + 0x17 * 0xb3 + 0x3 * -0x586),
      ),
      _0x58dc8d = _0x577f25["#e02252"](
        _0x44dfac + (-0x6d2 + 0x4c * 0x7d + 0x39 * -0x88),
      );
    if (
      _0x54bbc8 < -(-0x13ae + 0xf03 + 0x4ab + 0.18) &&
      _0x5ce947 < -(0x19 * 0xa6 + -0x1 * -0x269b + -0x36d1 * 0x1 + 0.18) &&
      _0x8b7aec < -(-0x2d2 + -0x1b97 + 0x1e69 + 0.18)
    )
      continue;
    const _0x521869 = (_0x5c9037) =>
        Math["setUsage"](
          -0x50 * 0x20 + -0x1565 * -0x1 + 0xb65 * -0x1,
          _0x5c9037,
        ) *
        (0x1 * 0x17a3 + -0x21d7 + -0xa34 * -0x1 + 0.68),
      _0x2db971 = _0x521869(_0x54bbc8),
      _0x34a0cb = _0x521869(_0x5ce947),
      _0x3a5b2f = _0x521869(_0x8b7aec);
    (_0x10194c[
      "\n            uniform float uTime, uMimic;\n            varying vec2 vUv;\n            void main() {\n                vec2 p = (vUv - 0.5) * 2.0;\n                float r = length(p);\n                if (r > 1.0) discard;\n\n                float ang = atan(p.y, p.x);\n                // 3 cosmic spiral galaxy arms spinning tightly inward\n                float spiral1 = 0.5 + 0.5 * sin(ang * 3.0 - r * 11.5 + uTime * 4.8);\n                float spiral2 = 0.5 + 0.5 * sin(ang * 2.0 - r * 8.0 + uTime * 3.2 + 1.4);\n                float arms = pow(spiral1, 2.2) * 0.72 + pow(spiral2, 3.0) * 0.45;\n                arms *= smoothstep(0.96, 0.25, r) * smoothstep(0.05, 0.35, r);\n\n                float rim = smoothstep(0.14, 0.0, abs(r - 0.78)) * (0.55 + 0.45 * spiral1);\n                float centerStar = exp(-r * r * 18.0);\n\n                // Deep dark cosmic indigo-violet disc (NormalBlending makes it read clearly even over bright backgrounds!)\n                vec3 cVoid = mix(vec3(0.08, 0.05, 0.24), vec3(0.16, 0.04, 0.28), uMimic);\n                vec3 cArm = mix(vec3(0.62, 0.52, 1.0), vec3(0.92, 0.46, 1.0), uMimic);\n                vec3 cCyan = mix(vec3(0.46, 0.88, 1.0), vec3(1.0, 0.72, 0.96), uMimic);\n\n                vec3 col = cVoid\n                         + cArm * arms * 1.15\n                         + cCyan * (rim * 0.85 + pow(spiral1, 4.0) * smoothstep(0.8, 0.2, r) * 0.45)\n                         + vec3(1.0, 0.96, 1.0) * centerStar * 1.2;\n\n                float disc = smoothstep(0.98, 0.58, r) * 0.84;\n                float alpha = clamp(disc + arms * 0.55 + rim * 0.65 + centerStar, 0.0, 0.96);\n                alpha *= smoothstep(1.0, 0.84, r);\n                gl_FragColor = vec4(col, alpha);\n            }\n        "
    ](
      _0x71a31a,
      _0x2db971,
      _0x4d9b1f,
      _0x1d16f4,
      _0x34a0cb,
      _0x417b51,
      _0x4c8889,
      _0x3a5b2f,
      _0x58dc8d,
    ),
      _0x3e5a29[
        "\n            uniform float uTime, uMimic;\n            varying vec2 vUv;\n            void main() {\n                vec2 p = (vUv - 0.5) * 2.0;\n                float r = length(p);\n                if (r > 1.0) discard;\n\n                float ang = atan(p.y, p.x);\n                // 3 cosmic spiral galaxy arms spinning tightly inward\n                float spiral1 = 0.5 + 0.5 * sin(ang * 3.0 - r * 11.5 + uTime * 4.8);\n                float spiral2 = 0.5 + 0.5 * sin(ang * 2.0 - r * 8.0 + uTime * 3.2 + 1.4);\n                float arms = pow(spiral1, 2.2) * 0.72 + pow(spiral2, 3.0) * 0.45;\n                arms *= smoothstep(0.96, 0.25, r) * smoothstep(0.05, 0.35, r);\n\n                float rim = smoothstep(0.14, 0.0, abs(r - 0.78)) * (0.55 + 0.45 * spiral1);\n                float centerStar = exp(-r * r * 18.0);\n\n                // Deep dark cosmic indigo-violet disc (NormalBlending makes it read clearly even over bright backgrounds!)\n                vec3 cVoid = mix(vec3(0.08, 0.05, 0.24), vec3(0.16, 0.04, 0.28), uMimic);\n                vec3 cArm = mix(vec3(0.62, 0.52, 1.0), vec3(0.92, 0.46, 1.0), uMimic);\n                vec3 cCyan = mix(vec3(0.46, 0.88, 1.0), vec3(1.0, 0.72, 0.96), uMimic);\n\n                vec3 col = cVoid\n                         + cArm * arms * 1.15\n                         + cCyan * (rim * 0.85 + pow(spiral1, 4.0) * smoothstep(0.8, 0.2, r) * 0.45)\n                         + vec3(1.0, 0.96, 1.0) * centerStar * 1.2;\n\n                float disc = smoothstep(0.98, 0.58, r) * 0.84;\n                float alpha = clamp(disc + arms * 0.55 + rim * 0.65 + centerStar, 0.0, 0.96);\n                alpha *= smoothstep(1.0, 0.84, r);\n                gl_FragColor = vec4(col, alpha);\n            }\n        "
      ](
        -0x12e0 + 0x9a9 * 0x1 + 0x28 * 0x3b,
        0x7c0 + 0x1ed3 + -0x2693,
        0x24cf + 0xb36 + 0x13 * -0x287,
        -0x15f2 * -0x1 + -0x99 * 0x33 + 0x5 * 0x1b5,
        0x20 * -0xca + 0x1785 * 0x1 + -0x6 * -0x4a,
        -0xa * 0x3a4 + 0x1 * -0x1a7d + 0x3ee5,
        0xd3 * 0x11 + 0x189 * -0x12 + -0x13d * -0xb,
        -0x1 * -0xad1 + -0x1d43 + 0x1272,
        -0x3d9 + -0x6 * -0x392 + 0x8c9 * -0x2,
      ));
    const _0x5757ef =
        (_0x71a31a + _0x1d16f4 + _0x4c8889) *
        (0x7bb + -0xa5f + 0x2a8 + 0.3700000000000001),
      _0x4b1ec0 =
        (_0x2db971 + _0x34a0cb + _0x3a5b2f) *
        (-0x1b29 + -0x1 * 0x1982 + -0x47 * -0xbe + 0.1900000000000004),
      _0xcfa0a4 =
        (_0x4d9b1f + _0x417b51 + _0x58dc8d) *
        (0xe58 + -0x4 * 0x87f + -0x2cf * -0x7 + 0.8300000000000001),
      _0x3440f0 =
        Math["aura"](
          Math["visibleTo"](
            _0x5757ef *
              (0x1e03 + 0x1ae0 * -0x1 + 0x317 * -0x1 + 0.9898000000000007) +
              _0x4b1ec0 *
                (-0x22ee + -0x7cd + -0x1 * -0x2b09 + 0.2330000000000041) +
              _0xcfa0a4 *
                (0x118d + -0x230b + -0x1 * -0x11a3 + 0.7190000000000012),
          ) *
            (0x1 * 0x527d + 0x10bb1 + -0xb340 + 0.5452999999979511),
        ) %
        (-0x8 * -0x7a + 0x4 * -0x91 + -0x18b);
    _0xac99f7["push"](_0x3440f0, _0x3440f0, _0x3440f0);
  }
  _0x3da479["PointsMaterial"]();
  const _0x320f34 = new _0x8bf1ef_0x3d6cbb["BufferGeometry"]();
  return (
    _0x320f34["warn"](
      "local",
      new _0x8bf1ef_0x3d6cbb[".png"](_0x10194c, -0x704 + 0x1556 + -0xe4f),
    ),
    _0x320f34["warn"](
      "count",
      new _0x8bf1ef_0x3d6cbb[".png"](
        _0x3e5a29,
        -0xe1 * -0x13 + -0x2b9 * -0x4 + -0x1b94,
      ),
    ),
    _0x320f34["warn"](
      "tilt",
      new _0x8bf1ef_0x3d6cbb[".png"](_0xac99f7, -0x57c + 0x2050 + -0x1ad3),
    ),
    _0x320f34["sin"](),
    _0x320f34
  );
}
const crystalDomeGeo = createCrystalDomeGeometry(),
  BASIC_VERT =
    "\x0avarying\x20vec2\x20vUv;\x0avoid\x20main()\x20{\x0a\x20\x20\x20\x20vUv\x20=\x20uv;\x0a\x20\x20\x20\x20gl_Position\x20=\x20projectionMatrix\x20*\x20modelViewMatrix\x20*\x20vec4(position,\x201.0);\x0a}";
function makeSigilMarkMaterial(_0x44e7aa) {
  const _0x553e0b = _0x8bf1ef_0x1d2217;
  return new _0x8bf1ef_0x3d6cbb["paint"]({
    uniforms: {
      uTime: { value: 0x0 },
      uMimic: {
        value: _0x44e7aa
          ? -0x2123 + -0xe35 * -0x1 + 0x12ef
          : 0x547 + 0xb7f + -0x2 * 0x863,
      },
    },
    vertexShader: BASIC_VERT,
    fragmentShader: "renderOrder",
    transparent: !![],
    depthWrite: ![],
    depthTest: ![],
    side: _0x8bf1ef_0x3d6cbb["distanceToSquared"],
    blending: _0x8bf1ef_0x3d6cbb["phase"],
  });
}
function makeStarburstMaterial(_0x5b8b9f, _0x21eda5, _0x20252e) {
  const _0x5848e6 = _0x8bf1ef_0x1d2217;
  return new _0x8bf1ef_0x3d6cbb["paint"]({
    uniforms: {
      uProgress: { value: 0x0 },
      uCore: {
        value: new _0x8bf1ef_0x3d6cbb["#include <map_fragment>"](_0x5b8b9f),
      },
      uMid: { value: new _0x8bf1ef_0x3d6cbb["Color"](_0x21eda5) },
      uOuter: {
        value: new _0x8bf1ef_0x3d6cbb["#include <map_fragment>"](_0x20252e),
      },
    },
    vertexShader: BASIC_VERT,
    fragmentShader: "DynamicDrawUsage",
    transparent: !![],
    depthWrite: ![],
    side: _0x8bf1ef_0x3d6cbb["DoubleSide"],
    blending: _0x8bf1ef_0x3d6cbb["phase"],
  });
}
function makeRibbonMaterial(
  _0x31bfff,
  _0x2c25ec,
  _0x6773a1 = 0x494 + 0xfc2 * 0x2 + 0xe * -0x294 + 0.9,
) {
  const _0x5f4620 = _0x8bf1ef_0x1d2217;
  return new _0x8bf1ef_0x3d6cbb["ShaderMaterial"]({
    uniforms: {
      uProgress: { value: 0x0 },
      uOpacity: { value: _0x6773a1 },
      uCore: { value: new _0x8bf1ef_0x3d6cbb["Color"](_0x31bfff) },
      uEdge: { value: new _0x8bf1ef_0x3d6cbb["Color"](_0x2c25ec) },
    },
    vertexShader: BASIC_VERT,
    fragmentShader:
      "\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20uniform\x20float\x20uProgress,\x20uOpacity;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20uniform\x20vec3\x20uCore,\x20uEdge;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20varying\x20vec2\x20vUv;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20void\x20main()\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20float\x20dy\x20=\x20abs(vUv.y\x20-\x200.5)\x20*\x202.0;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20float\x20taper\x20=\x20mix(0.28,\x201.0,\x20smoothstep(0.0,\x200.85,\x20vUv.x));\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20float\x20yNorm\x20=\x20dy\x20/\x20max(0.08,\x20taper);\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20if\x20(yNorm\x20>\x201.0)\x20discard;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20float\x20core\x20=\x20exp(-yNorm\x20*\x20yNorm\x20*\x2010.0);\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20float\x20body\x20=\x20pow(1.0\x20-\x20yNorm,\x201.85);\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20float\x20wave\x20=\x200.8\x20+\x200.2\x20*\x20sin(vUv.x\x20*\x2024.0\x20-\x20uProgress\x20*\x2018.0);\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20float\x20ends\x20=\x20smoothstep(0.0,\x200.14,\x20vUv.x)\x20*\x20smoothstep(1.0,\x200.88,\x20vUv.x);\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20float\x20fade\x20=\x201.0\x20-\x20smoothstep(0.55,\x201.0,\x20uProgress);\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20vec3\x20col\x20=\x20mix(uEdge,\x20uCore,\x20clamp(core\x20*\x201.2,\x200.0,\x201.0))\x20*\x20wave;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20float\x20alpha\x20=\x20clamp((body\x20*\x200.75\x20+\x20core\x20*\x200.85)\x20*\x20ends\x20*\x20fade\x20*\x20uOpacity,\x200.0,\x201.0);\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20gl_FragColor\x20=\x20vec4(col,\x20alpha);\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20",
    transparent: !![],
    depthWrite: ![],
    side: _0x8bf1ef_0x3d6cbb["distanceToSquared"],
    blending: _0x8bf1ef_0x3d6cbb["phase"],
  });
}
function makeCrystalDomeMaterial() {
  const _0x4b3875 = _0x8bf1ef_0x1d2217;
  return new _0x8bf1ef_0x3d6cbb["paint"]({
    uniforms: { uProgress: { value: 0x0 } },
    vertexShader: "#d8ffff",
    fragmentShader:
      "\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20uniform\x20float\x20uProgress;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20varying\x20vec3\x20vNormalDir;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20varying\x20vec3\x20vLocalPos;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20varying\x20vec3\x20vBary;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20varying\x20float\x20vSeed;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20void\x20main()\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20float\x20r\x20=\x20clamp(length(vLocalPos.xz),\x200.0,\x201.0);\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20float\x20h\x20=\x20clamp(vLocalPos.y\x20/\x200.68,\x200.0,\x201.0);\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20//\x20Flat-facet\x20directional\x20light\x20+\x20strong\x20per-facet\x20crystal\x20gem\x20contrast\x20matching\x20video\x201:08\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20float\x20ndl\x20=\x20clamp(dot(normalize(vNormalDir),\x20normalize(vec3(0.35,\x200.85,\x200.4))),\x200.0,\x201.0);\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20float\x20facetShade\x20=\x20mix(0.42,\x201.38,\x20vSeed\x20*\x200.72\x20+\x20ndl\x20*\x200.28);\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20//\x20Crisp\x20cyan-white\x20->\x20electric\x20sky-blue\x20->\x20purple-violet\x20gradient\x20matching\x20video\x201:08\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20vec3\x20cCenter\x20=\x20vec3(0.92,\x201.0,\x201.0);\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20vec3\x20cCyan\x20=\x20vec3(0.24,\x200.88,\x201.0);\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20vec3\x20cBlue\x20=\x20vec3(0.26,\x200.56,\x201.0);\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20vec3\x20cViolet\x20=\x20vec3(0.62,\x200.34,\x201.0);\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20vec3\x20grad\x20=\x20mix(cCenter,\x20cCyan,\x20smoothstep(0.08,\x200.42,\x20r));\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20grad\x20=\x20mix(grad,\x20cBlue,\x20smoothstep(0.36,\x200.72,\x20r));\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20grad\x20=\x20mix(grad,\x20cViolet,\x20smoothstep(0.64,\x200.98,\x20r));\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20grad\x20=\x20mix(grad,\x20cCenter,\x20smoothstep(0.65,\x201.0,\x20h)\x20*\x200.45);\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20//\x20Crisp\x20crystalline\x20facet\x20edges\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20float\x20minBary\x20=\x20min(vBary.x,\x20min(vBary.y,\x20vBary.z));\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20float\x20seam\x20=\x201.0\x20-\x20smoothstep(0.0,\x200.055,\x20minBary);\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20//\x20Shatter\x20dissolve\x20per\x20facet\x20near\x20end\x20of\x20animation\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20float\x20shatter\x20=\x201.0\x20-\x20smoothstep(0.45\x20+\x20vSeed\x20*\x200.32,\x200.75\x20+\x20vSeed\x20*\x200.25,\x20uProgress);\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20float\x20fadeIn\x20=\x20smoothstep(0.0,\x200.08,\x20uProgress);\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20float\x20rimFade\x20=\x20smoothstep(0.0,\x200.14,\x20h\x20+\x20(1.0\x20-\x20r)\x20*\x200.4);\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20vec3\x20col\x20=\x20grad\x20*\x20facetShade\x20+\x20mix(cCyan,\x20vec3(1.0),\x200.45)\x20*\x20seam\x20*\x200.48;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20float\x20alpha\x20=\x20clamp((0.68\x20+\x20seam\x20*\x200.24\x20+\x20(1.0\x20-\x20r)\x20*\x200.25)\x20*\x20shatter\x20*\x20fadeIn\x20*\x20rimFade,\x200.0,\x200.96);\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20if\x20(alpha\x20<\x200.01)\x20discard;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20gl_FragColor\x20=\x20vec4(col,\x20alpha);\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20",
    transparent: !![],
    depthWrite: ![],
    side: _0x8bf1ef_0x3d6cbb["distanceToSquared"],
    blending: _0x8bf1ef_0x3d6cbb["phase"],
  });
}
function makeCrystalGroundMaterial() {
  const _0x5ccb42 = _0x8bf1ef_0x1d2217;
  return new _0x8bf1ef_0x3d6cbb["paint"]({
    uniforms: { uProgress: { value: 0x0 } },
    vertexShader: BASIC_VERT,
    fragmentShader: "targetMarkPosition",
    transparent: !![],
    depthWrite: ![],
    side: _0x8bf1ef_0x3d6cbb["distanceToSquared"],
    blending: _0x8bf1ef_0x3d6cbb["phase"],
  });
}
function makeRwAoEMaterial() {
  const _0x103a99 = _0x8bf1ef_0x1d2217;
  return new _0x8bf1ef_0x3d6cbb["paint"]({
    uniforms: { uProgress: { value: 0x0 } },
    vertexShader: BASIC_VERT,
    fragmentShader: "spawnTether",
    transparent: !![],
    depthWrite: ![],
    side: _0x8bf1ef_0x3d6cbb["distanceToSquared"],
    blending: _0x8bf1ef_0x3d6cbb["AdditiveBlending"],
  });
}
function makePadRuneMaterial(_0x432e4c) {
  const _0x46e813 = _0x8bf1ef_0x1d2217;
  return new _0x8bf1ef_0x3d6cbb["paint"]({
    uniforms: {
      uTime: { value: 0x0 },
      uMimic: {
        value: _0x432e4c
          ? -0x2560 + 0xceb + 0x1876
          : -0x1e40 + -0x1f44 + -0x2 * -0x1ec2,
      },
    },
    vertexShader: BASIC_VERT,
    fragmentShader: "sprite",
    transparent: !![],
    depthWrite: ![],
    side: _0x8bf1ef_0x3d6cbb["distanceToSquared"],
    blending: _0x8bf1ef_0x3d6cbb["phase"],
  });
}
function makeChainLanceMaterial(_0x5ab511) {
  const _0x18a4e5 = _0x8bf1ef_0x1d2217;
  return new _0x8bf1ef_0x3d6cbb["paint"]({
    uniforms: {
      uTime: { value: 0x0 },
      uMimic: {
        value: _0x5ab511
          ? -0x851 * 0x2 + 0x1 * 0xc5c + 0x447
          : 0x1cf8 + -0x5bc * 0x5 + 0x4 * -0x13,
      },
    },
    vertexShader: BASIC_VERT,
    fragmentShader:
      "\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20uniform\x20float\x20uTime,\x20uMimic;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20varying\x20vec2\x20vUv;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20void\x20main()\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20//\x20uv.x\x20=\x201.0\x20is\x20front\x20spearhead\x20tip,\x20uv.x\x20=\x200.0\x20is\x20tapering\x20energy\x20tail\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20float\x20x\x20=\x20vUv.x;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20float\x20y\x20=\x20abs(vUv.y\x20-\x200.5)\x20*\x202.0;\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20//\x20Streamlined\x20spear\x20silhouette:\x20pointed\x20nose\x20at\x20x=0.98,\x20widest\x20around\x20x=0.80,\x20long\x20sleek\x20taper\x20to\x20x=0.04\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20float\x20halfW\x20=\x20x\x20>\x200.82\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20?\x20smoothstep(0.99,\x200.82,\x20x)\x20*\x200.58\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:\x20mix(0.06,\x200.52,\x20smoothstep(0.02,\x200.82,\x20x));\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20float\x20yNorm\x20=\x20y\x20/\x20max(0.04,\x20halfW);\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20if\x20(yNorm\x20>\x201.0)\x20discard;\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20float\x20core\x20=\x20exp(-yNorm\x20*\x20yNorm\x20*\x2014.0)\x20*\x20smoothstep(0.04,\x200.28,\x20x)\x20*\x20smoothstep(0.99,\x200.90,\x20x);\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20float\x20body\x20=\x20pow(1.0\x20-\x20yNorm,\x202.0)\x20*\x20smoothstep(0.02,\x200.35,\x20x)\x20*\x20smoothstep(0.99,\x200.84,\x20x);\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20//\x20Blazing\x20golden-orange\x20arrowhead\x20tip\x20at\x20the\x20front\x20(exact\x20match\x20to\x20video\x201:38!)\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20float\x20tipMask\x20=\x20smoothstep(0.68,\x200.88,\x20x)\x20*\x20smoothstep(1.0,\x200.92,\x20x);\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20float\x20tipCore\x20=\x20exp(-length(vec2((x\x20-\x200.86)\x20*\x206.5,\x20y\x20*\x204.5)));\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20float\x20pulse\x20=\x200.86\x20+\x200.14\x20*\x20sin(x\x20*\x2028.0\x20-\x20uTime\x20*\x2036.0);\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20vec3\x20cBody\x20=\x20mix(vec3(0.32,\x200.86,\x201.0),\x20vec3(0.84,\x200.38,\x201.0),\x20uMimic);\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20vec3\x20cWhite\x20=\x20vec3(1.0,\x200.99,\x201.0);\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20vec3\x20cGold\x20=\x20mix(vec3(1.0,\x200.66,\x200.16),\x20vec3(1.0,\x200.55,\x200.78),\x20uMimic);\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20vec3\x20cTipHot\x20=\x20vec3(1.0,\x200.94,\x200.68);\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20vec3\x20col\x20=\x20cBody\x20*\x20body\x20*\x201.1\x20*\x20pulse\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20+\x20cWhite\x20*\x20core\x20*\x201.45\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20+\x20cGold\x20*\x20tipMask\x20*\x20(body\x20*\x201.3\x20+\x20tipCore\x20*\x201.2)\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20+\x20cTipHot\x20*\x20tipCore\x20*\x201.35;\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20float\x20alpha\x20=\x20clamp(body\x20*\x200.88\x20+\x20core\x20*\x200.95\x20+\x20tipCore\x20*\x200.9,\x200.0,\x201.0);\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20gl_FragColor\x20=\x20vec4(col,\x20alpha);\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20",
    transparent: !![],
    depthWrite: ![],
    side: _0x8bf1ef_0x3d6cbb["distanceToSquared"],
    blending: _0x8bf1ef_0x3d6cbb["phase"],
  });
}
function makeTetherBeamMaterial(_0x1da32c) {
  const _0x326d34 = _0x8bf1ef_0x1d2217;
  return new _0x8bf1ef_0x3d6cbb["ShaderMaterial"]({
    uniforms: {
      uTime: { value: 0x0 },
      uMimic: {
        value: _0x1da32c
          ? 0x39 * -0x6b + 0xb * -0x1cd + -0x2ba3 * -0x1
          : 0x90a + 0xc3e + -0x1548,
      },
    },
    vertexShader: BASIC_VERT,
    fragmentShader: "rw-ring",
    transparent: !![],
    depthWrite: ![],
    side: _0x8bf1ef_0x3d6cbb["DoubleSide"],
    blending: _0x8bf1ef_0x3d6cbb["phase"],
  });
}
function makeGalaxyOrbMaterial(_0x21147b) {
  const _0x500ae9 = _0x8bf1ef_0x1d2217;
  return new _0x8bf1ef_0x3d6cbb["paint"]({
    uniforms: {
      uTime: { value: 0x0 },
      uMimic: {
        value: _0x21147b
          ? -0x231c + -0x1 * -0x18e3 + 0xa3a * 0x1
          : -0x6a3 * -0x5 + 0x16c + 0x1 * -0x229b,
      },
    },
    vertexShader: BASIC_VERT,
    fragmentShader: "aSeed",
    transparent: !![],
    depthWrite: ![],
    depthTest: ![],
    side: _0x8bf1ef_0x3d6cbb["distanceToSquared"],
    blending: _0x8bf1ef_0x3d6cbb["visible"],
  });
}
function _0x8bf1ef_0x57dc() {
  const _0x172f07 = [
    "Cc1ZBw9Rzq",
    "CurLDg9UyxrL",
    "yxrHBJi",
    "iZLJn2vMzG",
    "i2zMztu5oa",
    "iZzLzJjMzG",
    "cIaGicaGicaGicaGihvUAwzVCM0GzMXVyxqGDvbYB2DYzxnZoWOGicaGicaGicaGicb2yxj5Aw5NihzLyZiGDLv2oWOGicaGicaGicaGicb2B2LKig1HAw4Oksb7cIaGicaGicaGicaGicaGicb2zwmYihaGpsaODLv2ic0Gmc41ksaQidiUmdSkicaGicaGicaGicaGicaGigzSB2f0ihiGpsbSzw5NDgGOCcK7cIaGicaGicaGicaGicaGicbPzIaOCIa+ideUmcKGzgLZy2fYzdSkicaGicaGicaGicaGicaGigzSB2f0igfUzYa9igf0yw4OCc55lcbWlNGPoWOkicaGicaGicaGicaGicaGic8VifnVzNqGzhjLyw15igXHDMvUzgvYig5LyNvSysbPBNrLCMLVCIaRigrLBgLJyxrLihnOAw1TzxjPBMCGB3v0zxiGCMLTicH2AwrLBYaYoJe5isKkicaGicaGicaGicaGicaGigzSB2f0ihn3AxjSid0Gmc41icSGmc41icOGC2LUkgfUzYaQidqUmcaRihiGkIa3lJaGlsb1uhjVz3jLC3mGkIa2lJaPoWOGicaGicaGicaGicaGicaGzMXVyxqGC29MDezPBgWGpsbZBw9VDgHZDgvWkdeUmcWGmc4WocWGCIKGkIaOmc40ncaRidaUmtyGkIbZD2LYBcK7cIaGicaGicaGicaGicaGicbMBg9HDcbVDxrLCLjPBsa9ihnTB290Ahn0zxaOmc4WoduSidaUmcWGywjZkhiGlsaWlJKZksKGkIaOmc42mIaRidaUmJiGkIbZAw4Oyw5NicOGnI4WicSGDvbYB2DYzxnZicOGoc4WksK7cIaGicaGicaGicaGicaGicbMBg9HDcbPBM5LCLjPBMCGpsbZBw9VDgHZDgvWkdaUmdqSidaUmcWGywjZkhiGlsaWlJu4ksKGkIaWlJe4oWOkicaGicaGicaGicaGicaGic8Vifn1yNrSzsbZCgfYA2XPBMCGzhvZDcbWB2LUDhmGAw5ZAwrLihrOzsbJAxjJBgukicaGicaGicaGicaGicaGigzSB2f0igr1C3qGpsbWB3COBwf4kdaUmcWGC2LUkhaUEcaQidi2lJaGkYb1uhjVz3jLC3mGkIa0lJaPicOGy29ZkhaUEsaQidi2lJaGlsb1uhjVz3jLC3mGkIaZlJaPksWGmtqUmcK7cGOGicaGicaGicaGicaGicaGDMvJmYbJtgf2id0GDMvJmYGWlJy4lcaWlJqYlcaWlJK2ktSkicaGicaGicaGicaGicaGihzLyZmGy1bPBMSGpsb2zwmZkdeUmcWGmc43mIWGmc45nsK7cIaGicaGicaGicaGicaGicb2zwmZignezwvWid0GDMvJmYGWlJq0lcaWlJiWlcaWlJC4ktSkcIaGicaGicaGicaGicaGicb2zwmZignVBca9ig1PEcHJrgvLCcWGy0XHDIWGC21VB3rOC3rLCcGWlJeSidaUoduSihiPksaQihnVzNrgAwXScIaGicaGicaGicaGicaGicaGicaGicaGicaRignqAw5RicOGB3v0zxjsAw0GkIaXlJe1cIaGicaGicaGicaGicaGicaGicaGicaGicaRignmyxyGkIbPBM5LCLjPBMCkicaGicaGicaGicaGicaGicaGicaGicaGicSGDMvJmYGXlJaSidaUotiSidaUodiPicOGzhvZDcaQidaUotSkcIaGicaGicaGicaGicaGicbMBg9HDcbMywrLsw4GpsbZBw9VDgHZDgvWkdaUmcWGmc4WocWGDvbYB2DYzxnZktSkicaGicaGicaGicaGicaGigzSB2f0igzHzgvpDxqGpsaXlJaGlsbZBw9VDgHZDgvWkdaUntuSideUmcWGDvbYB2DYzxnZktSkicaGicaGicaGicaGicaGigzSB2f0igfSCgHHid0Gy2XHBxaOkhnVzNrgAwXSicSGB3v0zxjsAw0GkIaWlJG4icSGAw5UzxjsAw5NicSGzhvZDcaQidaUnsKGkIbMywrLsw4GkIbMywrLt3v0lcaWlJaSidaUotiPoWOGicaGicaGicaGicaGicaGz2XFrNjHz0nVBg9Yid0GDMvJncHJB2WSigfSCgHHktSkicaGicaGicaGicaGFqOGicaGicaGia",
    "CMvsB290",
    "qNvMzMvYr2vVBwv0CNK",
    "DhjHAwW",
    "yvnLzwq",
    "rMXVyxqZmKj1zMzLCKf0DhjPyNv0zq",
    "ChvZAa",
    "q29SB3i",
    "nJu2nJe0mLjlBe9ZtG",
    "CM90yxrPB24",
    "i2u2ytHMzG",
    "CNDszxr1CM4",
    "z2v0wa",
    "z2v0qM9Uzuj5tMfTzq",
    "ywrK",
    "Cgv0ywXZ",
    "B3jKzxi",
    "y29SB3jtCgfJzq",
    "Aw52zxj0",
    "CMvWBgfJzq",
    "y29Z",
    "CNDuCMfPBa",
    "CMLUzW",
    "i2zMnJq2na",
    "B3jI",
    "C3rHCI1WB2LUDa",
    "r3jVDxa",
    "Bwf0CML4v29YBgq",
    "DgfYz2v0twfYA1bVC2L0Aw9U",
    "i2y2zMnMzG",
    "Aw52zxjZzq",
    "uMLUz0DLB21LDhj5",
    "i2zMmtG0oa",
    "qMLWmdaXuKHHBMq",
    "i2zMywzKoq",
    "CNfiAxq",
    "yujHCNK",
    "y2XLyw51Ca",
    "cIaGicaGicaGicaGigf0DhjPyNv0zsb2zwmZigfcyxj5oWOGicaGicaGicaGicbHDhrYAwj1DguGzMXVyxqGyvnLzwq7cIaGicaGicaGicaGihzHCNLPBMCGDMvJmYb2tM9YBwfSrgLYoWOGicaGicaGicaGicb2yxj5Aw5NihzLyZmGDKXVy2fSug9ZoWOGicaGicaGicaGicb2yxj5Aw5NihzLyZmGDKjHCNK7cIaGicaGicaGicaGihzHCNLPBMCGzMXVyxqGDLnLzwq7cIaGicaGicaGicaGihzVAwqGBwfPBIGPihSkicaGicaGicaGicaGicaGihzoB3jTywXeAxiGpsbUB3jTywXPEMuOBM9YBwfSktSkicaGicaGicaGicaGicaGihzmB2nHBfbVCYa9ihbVC2L0Aw9UoWOGicaGicaGicaGicaGicaGDKjHCNKGpsbHqMfYEtSkicaGicaGicaGicaGicaGihztzwvKid0GyvnLzwq7cIaGicaGicaGicaGicaGicbNBf9qB3nPDgLVBIa9ihbYB2PLy3rPB25nyxrYAxGGkIbTB2rLBfzPzxDnyxrYAxGGkIb2zwm0khbVC2L0Aw9UlcaXlJaPoWOGicaGicaGicaGicb9cIaGicaGicaG",
    "iZDHmty1ma",
    "iZHLntvMzG",
    "BwfW",
    "BgLZDa",
    "DMLZAwjSzvrV",
    "i2zMzMzMzG",
    "y29TChv0zvzLCNrLEe5VCM1HBhm",
    "y29WEq",
    "A2L0",
    "i2zMzte2oa",
    "z2v0",
    "Dw5PzM9YBxm",
    "cIaGicaGicaGicaGihvUAwzVCM0GzMXVyxqGDvbYB2DYzxnZlcb1twLTAwm7cIaGicaGicaGicaGihzHCNLPBMCGDMvJmIb2vxy7cIaGicaGicaGicaGihzVAwqGBwfPBIGPihSkicaGicaGicaGicaGicaGihzLyZiGCca9icH2vxyGlsaWlJuPicOGmI4WoWOGicaGicaGicaGicaGicaGzMXVyxqGCIa9igXLBMD0AcHWktSkicaGicaGicaGicaGicaGigLMicHYid4Gms4WksbKAxnJyxjKoWOGicaGicaGicaGicaGicaGzMXVyxqGyw5Nid0GyxrHBIHWlNKSihaUEcKGkYb1uhjVz3jLC3mGkIaYlJy7cGOGicaGicaGicaGicaGicaGzMXVyxqGB3v0zxiGpsbZBw9VDgHZDgvWkdaUmdu1lcaWlJaSigfICYHYic0Gmc45mIKPoWOGicaGicaGicaGicaGicaGzMXVyxqGAw5UzxiGpsbZBw9VDgHZDgvWkdaUmdq1lcaWlJaSigfICYHYic0Gmc42ocKPoWOGicaGicaGicaGicaGicaGzMXVyxqGDgLJA3mGpsbZBw9VDgHZDgvWkdaUmteSidaUmcWGywjZkhiGlsaWlJGWksKGkIbWB3COywjZkgnVCYHHBMCGkIa2lJaPksWGnI4WktSkicaGicaGicaGicaGicaGigzSB2f0ihn0yxiGpsbZBw9VDgHZDgvWkdaUmduSidaUmcWGywjZkhiGlsaOmc40nsaRidaUmJaGkIbJB3mOyw5NicOGnI4WksKPktSkicaGicaGicaGicaGicaGigzSB2f0igzPBgWGpsbZBw9VDgHZDgvWkdaUotuSidaUmtuSihiPicOGmc4YndSkcIaGicaGicaGicaGicaGicb2zwmZignnywLUid0GBwL4khzLyZmOmc41nIWGmc4ZnIWGms4WksWGDMvJmYGWlJKYlcaWlJmYlcaXlJaPlcb1twLTAwmPoWOGicaGicaGicaGicaGicaGDMvJmYbJsgKGpsbTAxGODMvJmYGWlJG0lcaWlJKWlcaXlJaPlcb2zwmZkdeUmcWGmc43ocWGmc45ocKSihvnAw1PyYK7cGOGicaGicaGicaGicaGicaGDMvJmYbJB2WGpsbJtwfPBIaQicHMAwXSicSGB3v0zxiGkYbPBM5LCIaQidaUocaRihrPy2TZksaRigniAsaQicHZDgfYicOGmc45nsaRig91DgvYicOGmc40nsK7cIaGicaGicaGicaGicaGicbMBg9HDcbMywrLid0GC21VB3rOC3rLCcGWlJaSidaUmdySihvqCM9NCMvZCYKGkIaOms4Wic0GC21VB3rOC3rLCcGWlJG1lcaXlJaSihvqCM9NCMvZCYKPoWOGicaGicaGicaGicaGicaGzMXVyxqGywXWAgeGpsbJBgfTCcGOzMLSBcaRig91DgvYicOGmc45nsaRigLUBMvYicOGmc43icSGDgLJA3mGkIaWlJGGkYbZDgfYicOGmc44nsKGkIbMywrLlcaWlJaSidaUotuPoWOGicaGicaGicaGicaGicaGz2XFrNjHz0nVBg9Yid0GDMvJncHJB2WSigfSCgHHktSkicaGicaGicaGicaGFqOGicaGicaGia",
    "mJrRzfPsswe",
    "ChjHy3rPy2veDw1TEq",
    "iZvJztHMzG",
    "i2zMzG",
    "u1jhqKnVBg9Yu3bHy2u",
    "BgfZDfbVC2L0Aw9U",
    "ug9PBNrZtwf0zxjPywW",
    "z2v0wq",
    "i2yYzMzMzG",
    "i2uWmJi1mG",
    "iZHLmJjMzG",
    "i2zMotzLma",
    "Cg9PBNrZ",
    "mZuXntu1m0PcCwTMyG",
    "Bg9JywW",
    "ywfdCML0sgL0",
    "i2zMyZjLoa",
    "iZDLmMvMzG",
    "i2zMnMvMma",
    "cIaGicaGicaGicaGihvUAwzVCM0GzMXVyxqGDvrPBwuSihvnAw1PyZSkicaGicaGicaGicaGDMfYEwLUzYb2zwmYihzvDJSkicaGicaGicaGicaGDM9PzcbTywLUkcKGEWOGicaGicaGicaGicaGicaGlY8GDxyUEca9idaGyxqGrgvUAweSihv2lNGGpsaXigf0ihrLDgHLCMvKihrHCMDLDaOGicaGicaGicaGicaGicaGzMXVyxqGEca9ihzvDI54oWOGicaGicaGicaGicaGicaGzMXVyxqGC3DHEsa9ihnPBIH4icOGmtGUmcaTihvuAw1LicOGmJiUmcKGkIaWlJaZnsaQihnPBIH4icOGmY4Xnde1osK7cIaGicaGicaGicaGicaGicbMBg9HDcbKEsa9igfICYH2vxyUEsaTidaUnsaRihn3yxKPicOGmI4WoWOkicaGicaGicaGicaGicaGic8VifnSAwDODgX5ihnSzwvRzxiGBMvHCIbezw5PysWGzMXHCMLUzYbZBw9VDgHSEsbPBNrVihrOzsbNywXHEhKGB3jIig9UihrHCMDLDcaODMLKzw8GmtO0mcePcIaGicaGicaGicaGicaGicbMBg9HDcb3Awr0AfbYB2zPBguGpsbTAxGOmc40ocWGms4WlcbZBw9VDgHZDgvWkdaUmcWGmc45mIWGEcKPoWOGicaGicaGicaGicaGicaGzMXVyxqGEu5VCM0GpsbKEsaVihDPzhrOuhjVzMLSztSkicaGicaGicaGicaGicaGigLMicH5tM9YBsa+ideUmcKGzgLZy2fYzdSkcIaGicaGicaGicaGicaGicbMBg9HDcbJB3jLid0GzxHWkc15tM9YBsaQihLoB3jTicOGmtyUmcK7cIaGicaGicaGicaGicaGicbMBg9HDcbTAwqGpsbLEhaOlxLoB3jTicOGEu5VCM0GkIa0lJiPoWOGicaGicaGicaGicaGicaGzMXVyxqGB3v0zxiGpsbWB3COms4Wic0GEu5VCM0SidiUmIK7cGOGicaGicaGicaGicaGicaGlY8GrMXVD2LUzYbLBMvYz3KGC3rYyw5KCYbYDxnOAw5NigzYB20GrgvUAweGDg93yxjKihrHCMDLDaOGicaGicaGicaGicaGicaGzMXVyxqGzMXVDYa9idaUnZGGkYaWlJiYicOGC2LUkhGGkIaYnI4Wic0GDvrPBwuGkIaYoc4WktSkicaGicaGicaGicaGicaGigzSB2f0ihn0CMfUzca9igv4CcGTCg93kgfICYH2vxyUEsaTidaUnsaTihnPBIH4icOGmtyUmcaTihvuAw1LicOGmJaUmcKGkIaWlJe0icOGD2LKDgHqCM9MAwXLksaQide4lJaSidiUmcKPoWOkicaGicaGicaGicaGicaGigzSB2f0igvUzhmGpsbZBw9VDgHZDgvWkdaUmcWGmc4WncWGEcKGkIbZBw9VDgHZDgvWkdeUmcWGmc45nsWGEcK7cGOGicaGicaGicaGicaGicaGDMvJmYbJq29Yzsa9ihzLyZmOms4WlcaWlJK5lcaXlJaPoWOGicaGicaGicaGicaGicaGDMvJmYbJugLUAYa9ig1PEcH2zwmZkdeUmcWGmc41nIWGmc45mIKSihzLyZmOmc45mIWGmc4ZnIWGms4WksWGDu1PBwLJktSkicaGicaGicaGicaGicaGihzLyZmGy1zPB2XLDca9ig1PEcH2zwmZkdaUnJGSidaUmZySideUmcKSihzLyZmOmc41mcWGmc4XocWGms4WksWGDu1PBwLJktSkcIaGicaGicaGicaGicaGicb2zwmZignVBca9ignwAw9SzxqGkIbVDxrLCIaQidaUotukicaGicaGicaGicaGicaGicaGicaGicaGicSGy1bPBMSGkIaOBwLKicOGms4XnsaRihn0CMfUzcaQidaUntuPicOGzMXVDWOGicaGicaGicaGicaGicaGicaGicaGicaGkYbJq29YzsaQignVCMuGkIaXlJy7cGOGicaGicaGicaGicaGicaGzMXVyxqGywXWAgeGpsbJBgfTCcGOB3v0zxiGkIaWlJy1icSGBwLKicOGmc44nsaRignVCMuPicOGzw5KCYWGmc4WlcaXlJaPoWOGicaGicaGicaGicaGicaGz2XFrNjHz0nVBg9Yid0GDMvJncHJB2WSigfSCgHHktSkicaGicaGicaGicaGFqOGicaGicaGia",
    "CgfPBNq",
    "cIaGicaGicaGicaGihvUAwzVCM0GzMXVyxqGDvrPBwuSihvnAw1PyZSkicaGicaGicaGicaGDMfYEwLUzYb2zwmYihzvDJSkicaGicaGicaGicaGDM9PzcbTywLUkcKGEWOGicaGicaGicaGicaGicaGDMvJmIbWid0GkhzvDIaTidaUnsKGkIaYlJa7cIaGicaGicaGicaGicaGicbMBg9HDcbYid0GBgvUz3rOkhaPoWOGicaGicaGicaGicaGicaGAwyGkhiGpIaXlJaPigrPC2nHCMq7cIaGicaGicaGicaGicaGicbMBg9HDcbHBMCGpsbHDgfUkhaUEsWGCc54ksaRihvuAw1LicOGkhvnAw1PyYa+idaUnsa/ic0XlJqGoIaXlJePoWOGicaGicaGicaGicaGicaGzMXVyxqGB3v0zxiGpsbZBw9VDgHZDgvWkdaUmdu1lcaWlJaSigfICYHYic0Gmc45mIKPoWOGicaGicaGicaGicaGicaGzMXVyxqGAw5UzxiGpsbZBw9VDgHZDgvWkdaUmdqSidaUmcWGywjZkhiGlsaWlJy0ksKGkIaOmc41icSGmc41icOGC2LUkgfUzYaQidyUmcKPoWOGicaGicaGicaGicaGicaGzMXVyxqGzMLSBca9igv4CcGTCIaQihiGkIaZlJaPicOGmc4ZndSkicaGicaGicaGicaGicaGihzLyZmGy01HAw4GpsbTAxGODMvJmYGXlJaSidaUodiSidaUmZGPlcb2zwmZkdaUotiSidaUntiSideUmcKSihvnAw1PyYK7cIaGicaGicaGicaGicaGicb2zwmZigndB3jLid0GBwL4khzLyZmOms4WlcaWlJK1lcaWlJCYksWGDMvJmYGXlJaSidaUodiSidaUotGPlcb1twLTAwmPoWOGicaGicaGicaGicaGicaGDMvJmYbJB2WGpsbJtwfPBIaQicHMAwXSicSGB3v0zxiGkIaWlJK1icSGAw5UzxiGkIaWlJy1ksaRigndB3jLicOGB3v0zxiGkIaWlJq7cIaGicaGicaGicaGicaGicbMBg9HDcbHBhbOysa9ignSyw1WkcHMAwXSicSGB3v0zxiGkIaWlJG1icSGAw5UzxiGkIaWlJu1ksaQihnTB290Ahn0zxaOms4WlcaWlJG4lcbYksWGmc4WlcaWlJKPoWOGicaGicaGicaGicaGicaGz2XFrNjHz0nVBg9Yid0GDMvJncHJB2WSigfSCgHHktSkicaGicaGicaGicaGFqOGicaGicaGia",
    "iZnKmJi5ma",
    "zgv0ywnOqxvYyq",
    "BwLU",
    "ywjZ",
    "mtq1nJe0AgzxsMnQ",
    "Cg9ZAxrPB25Z",
    "DMfSDwu",
    "CgXHy2u",
    "ywrKtgL2zq",
    "B3jPz2LU",
    "BMv4Da",
    "zgLZDgfUy2vuB1nXDwfYzwq",
    "DgLTzq",
    "DMLZAwjSzq",
    "DvrPBwu",
    "zNvUy3rPB24",
    "y29SB3jZ",
    "ug9PBNrZ",
    "DvbYB2DYzxnZ",
    "C2v0vxnHz2u",
    "i2zMowfMmG",
    "i2zMnZzMnq",
    "C2v0rhjHD1jHBMDL",
    "iZjMztzKoa",
    "C3rLCa",
    "z3jVDw5K",
    "CMviAxq",
    "C21VA2uTzgfYAW",
    "CenSB25Lug9W",
    "CMvUzgvYt3jKzxi",
    "DxbKyxrLv29YBgrnyxrYAxG",
    "i2vLzdi3yq",
    "rhLUyw1Py0rYyxDvC2fNzq",
    "swnVC2fOzwrYB25hzw9TzxrYEq",
    "vgv4DhvYzuXVywrLCG",
    "i2m4mtiZyq",
    "i2q4zMnMzG",
    "CgHHC2u",
    "C3rHCI1MBgfYzq",
    "ywn0B3jqB3nPDgLVBG",
    "BMvLzhnvCgrHDgu",
    "DhjPyw5NBgu",
    "iZLHzJbMzG",
    "iZzImwm1yq",
    "iZrJmgmZyW",
    "BgvUz3rO",
    "yM91BMrPBMDtCgHLCMu",
    "D2fYBG",
    "mZy5nJuZnNjdyNLutq",
    "CMLNAhq",
    "mtj3C1rQywy",
    "CNfezxrVBMf0zq",
    "BgfZDfrPBwu",
    "zg90",
    "C3bHD25uzxrOzxi",
    "yxr0CMLIDxrLCW",
    "C2v0wfLA",
    "w0XLqMXHBMmGvKzyxq",
    "DgLSDa",
    "lNbUzW",
    "cIaGicaGicaGicaGihvUAwzVCM0GzMXVyxqGDvrPBwuSihvnAw1PyZSkicaGicaGicaGicaGDMfYEwLUzYb2zwmYihzvDJSkicaGicaGicaGicaGDM9PzcbTywLUkcKGEWOGicaGicaGicaGicaGicaGDMvJmIbWid0GkhzvDIaTidaUnsKGkIaYlJa7cIaGicaGicaGicaGicaGicbMBg9HDcbYid0GBgvUz3rOkhaPoWOGicaGicaGicaGicaGicaGAwyGkhiGpIaXlJaPigrPC2nHCMq7cGOGicaGicaGicaGicaGicaGzMXVyxqGyw5Nid0GyxrHBIHWlNKSihaUEcK7cIaGicaGicaGicaGicaGicaVlYaZignVC21PyYbZCgLYywWGz2fSyxH5igfYBxmGC3bPBM5PBMCGDgLNAhrSEsbPBNDHCMqkicaGicaGicaGicaGicaGigzSB2f0ihnWAxjHBdeGpsaWlJuGkYaWlJuGkIbZAw4Oyw5NicOGmY4Wic0GCIaQideXlJuGkYb1vgLTzsaQidqUocK7cIaGicaGicaGicaGicaGicbMBg9HDcbZCgLYywWYid0Gmc41icSGmc41icOGC2LUkgfUzYaQidiUmcaTihiGkIa4lJaGkYb1vgLTzsaQidmUmIaRideUncK7cIaGicaGicaGicaGicaGicbMBg9HDcbHCM1Zid0GCg93khnWAxjHBdeSidiUmIKGkIaWlJCYicSGCg93khnWAxjHBdiSidmUmcKGkIaWlJq1oWOGicaGicaGicaGicaGicaGyxjTCYaQpsbZBw9VDgHZDgvWkdaUotySidaUmJuSihiPicOGC21VB3rOC3rLCcGWlJa1lcaWlJm1lcbYktSkcIaGicaGicaGicaGicaGicbMBg9HDcbYAw0GpsbZBw9VDgHZDgvWkdaUmtqSidaUmcWGywjZkhiGlsaWlJC4ksKGkIaOmc41nsaRidaUnduGkIbZCgLYywWXktSkicaGicaGicaGicaGicaGigzSB2f0ignLBNrLCLn0yxiGpsbLEhaOlxiGkIbYicOGmtGUmcK7cGOGicaGicaGicaGicaGicaGlY8GrgvLCcbKyxjRignVC21PyYbPBMrPz28TDMLVBgv0igrPC2mGke5VCM1HBejSzw5KAw5Nig1HA2vZigL0ihjLywqGy2XLyxjSEsbLDMvUig92zxiGyNjPz2H0igjHy2TNCM91BMrZisKkicaGicaGicaGicaGicaGihzLyZmGy1zVAwqGpsbTAxGODMvJmYGWlJa4lcaWlJa1lcaWlJi0ksWGDMvJmYGWlJe2lcaWlJa0lcaWlJi4ksWGDu1PBwLJktSkicaGicaGicaGicaGicaGihzLyZmGy0fYBsa9ig1PEcH2zwmZkdaUnJiSidaUntiSideUmcKSihzLyZmOmc45mIWGmc40nIWGms4WksWGDu1PBwLJktSkicaGicaGicaGicaGicaGihzLyZmGy0n5yw4GpsbTAxGODMvJmYGWlJq2lcaWlJG4lcaXlJaPlcb2zwmZkdeUmcWGmc43mIWGmc45nIKSihvnAw1PyYK7cGOGicaGicaGicaGicaGicaGDMvJmYbJB2WGpsbJvM9PzaOGicaGicaGicaGicaGicaGicaGicaGicaGkYbJqxjTicOGyxjTCYaQideUmtukicaGicaGicaGicaGicaGicaGicaGicaGicSGy0n5yw4GkIaOCMLTicOGmc44nsaRihbVDYHZCgLYywWXlca0lJaPicOGC21VB3rOC3rLCcGWlJGSidaUmIWGCIKGkIaWlJq1kqOGicaGicaGicaGicaGicaGicaGicaGicaGkYb2zwmZkdeUmcWGmc45nIWGms4WksaQignLBNrLCLn0yxiGkIaXlJi7cGOGicaGicaGicaGicaGicaGzMXVyxqGzgLZyYa9ihnTB290Ahn0zxaOmc45ocWGmc41ocWGCIKGkIaWlJG0oWOGicaGicaGicaGicaGicaGzMXVyxqGywXWAgeGpsbJBgfTCcHKAxnJicSGyxjTCYaQidaUntuGkYbYAw0GkIaWlJy1icSGy2vUDgvYu3rHCIWGmc4WlcaWlJK2ktSkicaGicaGicaGicaGicaGigfSCgHHicO9ihnTB290Ahn0zxaOms4WlcaWlJG0lcbYktSkicaGicaGicaGicaGicaGigDSx0zYywDdB2XVCIa9ihzLyZqOy29SlcbHBhbOysK7cIaGicaGicaGicaGih0kicaGicaGica",
    "i2LUy2X1zguGpg1HCf9MCMfNBwvUDd4",
    "v2vHCg9Umq",
    "ywXPDMu",
    "y3LHBG",
    "iZq1mJq5na",
    "i2zMyJvLnq",
    "zw5NAw5L",
    "C2v0rNjVBu1HDhjPEenVBhvTBG",
    "zM9YrwfJAa",
    "y2fTzxjH",
    "i2zMzdi2ma",
    "u3bYAxrLtwf0zxjPywW",
    "C3bHD25nyxjR",
    "u3bYAxrL",
    "C2v0u2nHBgfY",
    "i2zMzde2nG",
    "C3bHCMTZ",
    "yMfYsgvPz2H0",
    "vMvJDg9YmW",
    "CuzSAwDODa",
    "C3bHD25dAgfPBK1PC3nPBgu",
    "mJHrtKjisey",
    "AxncB3q",
    "cIaGicaGicaGicaGihvUAwzVCM0GzMXVyxqGDvbYB2DYzxnZoWOGicaGicaGicaGicb2yxj5Aw5NihzLyZiGDLv2oWOGicaGicaGicaGicb2zwmYigHHC2GYkhzLyZiGCcKGEWOGicaGicaGicaGicaGicaGCca9ihzLyZiOzg90khaSihzLyZiOmti3lJeSidmXms43ksKSigrVDcHWlcb2zwmYkdi2os41lcaXodmUmYKPktSkicaGicaGicaGicaGicaGihjLDhvYBIbMCMfJDcHZAw4OCcKGkIa0mZC1oc41nduZktSkicaGicaGicaGicaGFqOGicaGicaGicaGicb2B2LKig1HAw4Oksb7cIaGicaGicaGicaGicaGicb2zwmYihaGpsaODLv2ic0Gmc41ksaQidiUmdSkicaGicaGicaGicaGicaGigzSB2f0ihiGpsbSzw5NDgGOCcK7cIaGicaGicaGicaGicaGicbPzIaOCIa+ideUmcKGzgLZy2fYzdSkcIaGicaGicaGicaGicaGicaVlYbqCM9Jzwr1CMfSifzVCM9UB2KGCg9SEwDVBMfSignYExn0ywWGzMfJzxrZig9UihrOzsbMBg9VCGOGicaGicaGicaGicaGicaGDMvJmIbNid0GCcaQidqUndSkicaGicaGicaGicaGicaGihzLyZiGAxaGpsbMBg9VCIHNksWGzNaGpsbMCMfJDcHNktSkicaGicaGicaGicaGicaGigzSB2f0igqXid0Goc4WlcbKmIa9idGUmcWGAwqGpsaWlJa7cIaGicaGicaGicaGicaGicbMB3iGkgLUDcb5id0Glte7ihKGpd0GmtSGEsSRksb7cIaGicaGicaGicaGicaGicaGicaGzM9YicHPBNqGEca9ic0XoYb4idW9ide7ihGRkYKGEWOGicaGicaGicaGicaGicaGicaGicaGicb2zwmYig5Iid0GDMvJmIHMBg9HDcH4ksWGzMXVyxqOEsKPoWOGicaGicaGicaGicaGicaGicaGicaGicb2zwmYig8GpsbOyxnOmIHPCcaRig5IktSkicaGicaGicaGicaGicaGicaGicaGicaGzMXVyxqGzca9igXLBMD0AcHUyIaRig8GlsbMCcK7cIaGicaGicaGicaGicaGicaGicaGicaGigLMicHKidWGzdePihSGzdiGpsbKmtSGzdeGpsbKoYbPzca9ig8UEdSGFqOGicaGicaGicaGicaGicaGicaGicaGicbLBhnLigLMicHKidWGzdiPihSGzdiGpsbKoYb9cIaGicaGicaGicaGicaGicaGicaGFqOGicaGicaGicaGicaGicaGFqOGicaGicaGicaGicaGicaGzMXVyxqGzwrNzsa9ideUmcaTihnTB290Ahn0zxaOmc4WmtuSidaUmdC1lcbKmIaTigqXktSkicaGicaGicaGicaGicaGigzSB2f0ihnOywrLid0GBwL4kdaUnduSideUmZiSigLKktSkcIaGicaGicaGicaGicaGicb2zwmZigndB3jLid0GDMvJmYGWlJuWlcaWlJK0lcaXlJaPoWOGicaGicaGicaGicaGicaGDMvJmYbJtwLKid0GDMvJmYGWlJiYlcaWlJyWlcaXlJaPoWOGicaGicaGicaGicaGicaGDMvJmYbJt3v0zxiGpsb2zwmZkdaUntySidaUmJGSidaUotGPoWOGicaGicaGicaGicaGicaGDMvJmYbJB2WGpsbTAxGOy0nVCMuSignnAwqSihnTB290Ahn0zxaOmc4XncWGmc41nIWGCIKPoWOGicaGicaGicaGicaGicaGy29Sid0GBwL4kgnVBcWGy091DgvYlcbZBw9VDgHZDgvWkdaUndGSidaUotuSihiPksaQihnOywrLoWOGicaGicaGicaGicaGicaGy29SicS9ihzLyZmOmc41nsWGmc44ocWGms4WksaQigvKz2uGkIaWlJi0oWOkicaGicaGicaGicaGicaGic8VifnVzNqGB3v0zxiGy3j5C3rHBcbNBg93ihjPBqOGicaGicaGicaGicaGicaGzMXVyxqGCMLTid0GC21VB3rOC3rLCcGWlJa4lcaWlJaSigfICYHYic0Gmc45mIKPoWOGicaGicaGicaGicaGicaGy29SicS9ihzLyZmOmc40mIWGmc44mIWGms4WksaQihjPBsaQidaUntu7cGOGicaGicaGicaGicaGicaGzMXVyxqGzMfKzsa9ihnTB290Ahn0zxaOms4WlcaWlJGWlcbYksaQicGXlJaGlsbZBw9VDgHZDgvWkdaUntuSideUmcWGDvbYB2DYzxnZksK7cIaGicaGicaGicaGicaGicbMBg9HDcbHBhbOysa9ignSyw1WkcGWlJu2icOGkdeUmcaTihiGkIaWlJiYksaRigvKz2uGkIaWlJeWicSGCMLTicOGmc40mIKGkIbMywrLlcaWlJaSidaUodGPoWOGicaGicaGicaGicaGicaGz2XFrNjHz0nVBg9Yid0GDMvJncHJB2WSigfSCgHHktSkicaGicaGicaGicaGFqOGicaGicaGia",
    "C3bHD25qywrsDw5L",
    "z2fTzxbSyxK",
    "iZK4ztjMzG",
    "ugXHBMvhzw9TzxrYEq",
    "yw5JAg9YCW",
    "y291BNq",
    "BM9YBwfSAxPL",
    "i2q4zMzMzG",
    "CxvHDgvYBMLVBG",
    "zgvHza",
    "C2nHBgu",
    "i2zMyJbMzG",
    "C2v0wfLAvW",
    "iZfKmgq0mG",
    "C2LU",
    "CM90yxrLwG",
    "zunHC3q",
    "DgvHBq",
    "D29YBgq",
    "BgL2zq",
    "DxbKyxrL",
    "Bwf0zxjPywW",
    "CM90yxrLwa",
    "y29SB3i",
    "twvZAejHC2LJtwf0zxjPywW",
    "i2zMzJbHoa",
    "z3jVDxbZ",
    "CMvTB3zLrNjVBvbHCMvUDa",
    "C3bPBG",
    "zgLZCg9Zzq",
    "zNjVBq",
    "ywrKu2nHBgvKvMvJDg9Y",
    "z2v0wG",
    "Cc13AxnWCW",
    "i2u1yJjMzG",
    "qNvMzMjVBMvFq3n0Bv9xzwfWB25uAxa",
    "i2u4ytjMzG",
    "Cg9ZAxrPB24",
    "DgHPBLjPBMC",
    "zMLSDgvY",
    "CNCTCMLUzW",
    "yMvHBq",
    "C3bYAxrL",
    "u2HHzgvYtwf0zxjPywW",
    "zNjHz21LBNrtAgfKzxi",
    "C2v0",
    "yxvYyq",
    "iZy4zJjMzG",
    "z2v0v29YBgrqB3nPDgLVBG",
    "zgvSDge",
    "z3jVDxa",
    "i2zMztzMzG",
    "D0LTCgfJDa",
    "C3vI",
    "zMXHCMvZ",
    "iZq0y2zMzG",
    "rg91yMXLu2LKzq",
    "CunHC3q",
    "tM9YBwfSqMXLBMrPBMC",
    "mtG0mtGYBvzqreXA",
    "yweTyM9SDa",
    "qNvMzMvYqxr0CMLIDxrL",
    "C2HVDW",
    "z2XVDW",
    "Bwf4",
    "yxr0ywnOqxvYyq",
    "mJKZnZHzuhfnwwG",
    "iZLKodHMzG",
    "zg9Tzq",
    "Cgv0ywW",
    "mZa4ntq5nvHYvxvMvW",
    "CfrYAwDNzxi",
    "AxnqBgf5zxi",
    "twvZAa",
    "cIaGicaGicaGicaGihvUAwzVCM0GzMXVyxqGDvrPBwu7cIaGicaGicaGicaGihvUAwzVCM0GzMXVyxqGDu1PBwLJoWOGicaGicaGicaGicb2yxj5Aw5NihzLyZiGDLv2oWOGicaGicaGicaGicb2B2LKig1HAw4Oksb7cIaGicaGicaGicaGicaGicb2zwmYihaGpsaODLv2ic0Gmc41ksaQidiUmdSkicaGicaGicaGicaGicaGigzSB2f0ihiGpsbSzw5NDgGOCcK7cIaGicaGicaGicaGicaGicbPzIaOCIa+ideUmcKGzgLZy2fYzdSkcIaGicaGicaGicaGicaGicaVlYbtB2z0ihjHzgLHBcbVDxrLCIbOywXVcIaGicaGicaGicaGicaGicbMBg9HDcbOywXVid0GzxHWkc1YicOGCIaQidmUocKGkIaWlJu1oWOkicaGicaGicaGicaGicaGic8ViefUAw1HDgvKihjPC2LUzYbMBgfTzs1SB3r1CYbZAwXOB3vLDhrLicGZihrVBMD1zxm6ignLBNrLCIaRign1CMXLzcbSzwz0l3jPz2H0ihbLDgfSCYKkicaGicaGicaGicaGicaGigzSB2f0ihn3yxKGpsbZAw4ODvrPBwuGkIa3lJuGkYbWlNKGkIa1lJaPicOGmc4WocaQihnTB290Ahn0zxaOltaUmYWGmc44lcbWlNKPoWOGicaGicaGicaGicaGicaGDMvJmIbMCca9ihzLyZiOCc54icSGC3DHEsWGCc55ktSkcIaGicaGicaGicaGicaGicaVlYbnywLUihzLCNrPy2fSihrLyxjKCM9WigzSyw1LcIaGicaGicaGicaGicaGicbMBg9HDcb3Awr0AemGpsbTAxGOmc40nIWGmc4WnsWGC21VB3rOC3rLCcGTmc41nsWGmc44ocWGzNaUEsKPoWOGicaGicaGicaGicaGicaGzMXVyxqGBwfPBKzSyw1Lid0GC21VB3rOC3rLCcH3Awr0AemSihDPzhrOqYaQidaUmtiSigfICYHMCc54ksKkicaGicaGicaGicaGicaGicaGicaQihnTB290Ahn0zxaOltaUnZiSic0WlJi1lcbMCc55kqOGicaGicaGicaGicaGicaGicaGicOGC21VB3rOC3rLCcGWlJK1lcaWlJi1lcbMCc55ktSkcIaGicaGicaGicaGicaGicaVlYbtAwrLigXVDhvZihbLDgfSCYaOy3vYBgLUzYbNzw50BhKGDxaGjIbVDxqPcIaGicaGicaGicaGicaGicb2zwmYigXWid0GDMvJmIHHyNmOCc54ksaTidaUmJyGlsbZBw9VDgHZDgvWkc0WlJqSidaUnsWGCc55ksaQidaUmtqSihaUEsaRidaUmdyPoWOGicaGicaGicaGicaGicaGzMXVyxqGC2LKzuzSyw1Lid0GC21VB3rOC3rLCcGWlJi0lcaWlJaYlcbSzw5NDgGOBhaGkIb2zwmYkdeUnduSidaUodiPksKkicaGicaGicaGicaGicaGicaGicaQihnTB290Ahn0zxaOltaUnJiSic0WlJeSihaUEsK7cGOGicaGicaGicaGicaGicaGzMXVyxqGzMXHBwuGpsbJBgfTCcHTywLUrMXHBwuGkYbZAwrLrMXHBwuGkIaWlJGYlcaWlJaSideUmcK7cGOGicaGicaGicaGicaGicaGlY8Gq3jPC3aGy2vUDhjHBca0lxbVAw50igfYy2fUzsbZAwDPBcbKAwfTB25KicSGy3jVC3mGC3rHCGOGicaGicaGicaGicaGicaGDMvJmIbYCca9ihaGkYb2zwmYkdaUmcWGmc4WnIK7cIaGicaGicaGicaGicaGicbMBg9HDcbKAwfTB25Kid0GC21VB3rOC3rLCcGWlJmYlcaWlJa2lcbHyNmOCNaUEcKGkYbHyNmOCNaUEsKGkIaWlJGYktSkicaGicaGicaGicaGicaGigzSB2f0ihn0yxi0id0GzxHWkc1HyNmOCNaUEcKGkIaXnc4WksaQigv4CcGTywjZkhjWlNKPicOGmY40kqOGicaGicaGicaGicaGicaGicaGicaGicaGicaGkYbLEhaOlwfICYHYCc55ksaQide0lJaPicOGzxHWkc1HyNmOCNaUEcKGkIaZlJqPoWOGicaGicaGicaGicaGicaGzMXVyxqGy29Yzsa9ignSyw1WkgrPyw1VBMqGkIaWlJK1icSGC3rHCJqGkIaWlJy1lcaWlJaSideUmcK7cGOGicaGicaGicaGicaGicaGlY8Gt3jIAxrPBMCGDgLUEsbNB2XKzw4VDMLVBgv0igvUzxjNEsbYAw5NigfYB3vUzcb0AguGC2LNAwWGy29YzqOGicaGicaGicaGicaGicaGzMXVyxqGyw5Nid0GyxrHBIHYCc55lcbYCc54ksaRihvuAw1LicOGmY4YoWOGicaGicaGicaGicaGicaGzMXVyxqGCMLUz01HC2SGpsbZBw9VDgHZDgvWkdaUmdGSidaUmcWGywjZkgXLBMD0AcHYCcKGlsaWlJu2ksKGkIaOmc40nsaRidaUntuGkIbZAw4Oyw5NicOGmY4WksK7cGOGicaGicaGicaGicaGicaGDMvJmYbJq29Yzsa9ihzLyZmOms4WlcaWlJK5lcaWlJKYktSkicaGicaGicaGicaGicaGihzLyZmGy01Pzca9ig1PEcH2zwmZkdeUmcWGmc43ocWGmc4YmIKSihzLyZmOmc41nsWGmc41mcWGms4WksWGDu1PBwLJktSkicaGicaGicaGicaGicaGihzLyZmGy091DgvYid0GBwL4khzLyZmOms4WlcaWlJm2lcaWlJa2ksWGDMvJmYGWlJGYlcaWlJiYlcaXlJaPlcb1twLTAwmPoWOGicaGicaGicaGicaGicaGDMvJmYbJsgfSBYa9ig1PEcH2zwmZkdeUmcWGmc42mIWGmc4XncKSihzLyZmOmc40nsWGmc4YnIWGms4WksWGDu1PBwLJktSkcIaGicaGicaGicaGicaGicb2zwmZignVBca9igniywXVicOGAgfSBWOGicaGicaGicaGicaGicaGicaGicSGBwL4kgnpDxrLCIWGy01PzcWGy2XHBxaOzMXHBwuGkIaXlJe1ic0GCc55icOGmc4ZnsWGmc4WlcaXlJaPksaQigzSyw1LicOGms4YnqOGicaGicaGicaGicaGicaGicaGicSGy0nVCMuGkIbJB3jLicOGms4ZnqOGicaGicaGicaGicaGicaGicaGicSGy01PzcaQihjPBMDnyxnRicOGmc43mJSkcIaGicaGicaGicaGicaGicbMBg9HDcbHBhbOysa9ignSyw1WkgHHBg8GkIaWlJC1icSGzMXHBwuGkIaWlJK1icSGy29YzsaRihjPBMDnyxnRicOGmc41lcaWlJaSideUmcK7cIaGicaGicaGicaGicaGicbHBhbOysaQpsbZBw9VDgHZDgvWkdeUmcWGmc43nIWGCIK7cIaGicaGicaGicaGicaGicbNBf9gCMfNq29SB3iGpsb2zwm0kgnVBcWGywXWAgePoWOGicaGicaGicaGicb9cIaGicaGicaG",
    "CNfgBgLNAhq",
    "zhvYyxrPB24",
    "cIaGicaGicaGicaGihvUAwzVCM0GzMXVyxqGDvbYB2DYzxnZoWOGicaGicaGicaGicb1BMLMB3jTihzLyZmGDunVCMuSihvnAwqSihvpDxrLCJSkicaGicaGicaGicaGDMfYEwLUzYb2zwmYihzvDJSkicaGicaGicaGicaGDM9PzcbTywLUkcKGEWOGicaGicaGicaGicaGicaGDMvJmIbWid0GkhzvDIaTidaUnsKGkIaYlJa7cIaGicaGicaGicaGicaGicbMBg9HDcbYid0GBgvUz3rOkhaPoWOGicaGicaGicaGicaGicaGAwyGkhiGpIaXlJaPigrPC2nHCMq7cIaGicaGicaGicaGicaGicbMBg9HDcbHBMCGpsbHDgfUkhaUEsWGCc54ktSkicaGicaGicaGicaGicaGigzSB2f0ihjHExmGpsbWB3COywjZkgnVCYHHBMCGkIa0lJaPksWGmY4YksaQidaUnJuGkYbWB3COywjZkgnVCYHHBMCGkIa2lJaGkYaWlJuPksWGns4WksaQidaUndu7cIaGicaGicaGicaGicaGicbMBg9HDcbYAw5NuIa9ig1PEcGWlJiYlcaWlJKYlcb1uhjVz3jLC3mPoWOGicaGicaGicaGicaGicaGzMXVyxqGD2f2zsa9ihnTB290Ahn0zxaOmc4YnIWGmc4WlcbHyNmOCIaTihjPBMDsksK7cIaGicaGicaGicaGicaGicbMBg9HDcbZCgLRzsa9ihnTB290Ahn0zxaOmc45nsWGmc4XmIWGCIaVicGWlJq1icSGCMf5CYaQidaUnJiPktSkicaGicaGicaGicaGicaGigzSB2f0ignVCMuGpsbLEhaOlxiGkIbYicOGmtiUmcKGkIaOms4Wic0GDvbYB2DYzxnZicOGmc43ktSkicaGicaGicaGicaGicaGihzLyZmGy29Sid0GBwL4khvpDxrLCIWGDu1PzcWGy2XHBxaOC3bPA2uGkYb3yxzLicOGmc41lcaWlJaSideUmcKPicOGkhnWAwTLicOGmc44nsaRihDHDMuGkIaWlJK1kqOGicaGicaGicaGicaGicaGicaGicaGicaGkYb1q29YzsaQicHJB3jLicOGms40icSGD2f2zsaQihjHExmGkIaWlJCPoWOGicaGicaGicaGicaGicaGzMXVyxqGzMfKzsa9ihnTB290Ahn0zxaOms4WlcaWlJyYlcbYksaQicGXlJaGlsbZBw9VDgHZDgvWkdaUntuSideUmcWGDvbYB2DYzxnZksK7cIaGicaGicaGicaGicaGicbMBg9HDcbHBhbOysa9ignSyw1WkcHZCgLRzsaQidaUoduGkYb3yxzLicSGy29YzsKGkIbMywrLlcaWlJaSideUmcK7cIaGicaGicaGicaGicaGicbNBf9gCMfNq29SB3iGpsb2zwm0kgnVBcWGywXWAgePoWOGicaGicaGicaGicb9cIaGicaGicaG",
    "mtbcELrwr0O",
    "CgfYDgLJBgvZ",
    "AxndAgfTCa",
    "iZK4mJa3oa",
    "qwrKAxrPDMvcBgvUzgLUzW",
    "mJmXANfRyLjw",
    "yMfYqM9Uzq",
    "DgfYz2v0q2vUDgvYug9ZAxrPB24",
    "u3bOzxjL",
    "i2zMzJbMzG",
    "BwvZAa",
    "i2u4ntjMzG",
    "ywfiAxq",
    "zvjVB3q",
    "C2v0qxr0CMLIDxrL",
  ];
  _0x8bf1ef_0x57dc = function () {
    return _0x172f07;
  };
  return _0x8bf1ef_0x57dc();
}
function makeCrescentSlashMaterial(_0x264d0c) {
  const _0x4422c2 = _0x8bf1ef_0x1d2217;
  return new _0x8bf1ef_0x3d6cbb["ShaderMaterial"]({
    uniforms: {
      uProgress: { value: 0x0 },
      uMimic: {
        value: _0x264d0c
          ? -0x1256 + -0xc76 + -0x13 * -0x19f
          : -0x2d0 * -0x4 + 0x671 * 0x1 + 0x7 * -0x287,
      },
    },
    vertexShader: BASIC_VERT,
    fragmentShader:
      "\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20uniform\x20float\x20uProgress,\x20uMimic;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20varying\x20vec2\x20vUv;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20void\x20main()\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20vec2\x20p\x20=\x20(vUv\x20-\x200.5)\x20*\x202.0;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20float\x20r\x20=\x20length(p);\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20if\x20(r\x20>\x201.0\x20||\x20r\x20<\x200.28)\x20discard;\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20//\x20Local\x20+X\x20(p\x20=\x20(1,\x200))\x20is\x20Denia\x27s\x20forward\x20cast\x20direction\x20when\x20mesh.rotation.y\x20=\x20angle\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20float\x20ang\x20=\x20atan(p.y,\x20p.x);\x20//\x20[-PI,\x20PI]\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20float\x20head\x20=\x20mix(-1.9,\x201.9,\x20smoothstep(0.0,\x200.78,\x20uProgress));\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20float\x20span\x20=\x202.35;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20float\x20rel\x20=\x20(head\x20-\x20ang)\x20/\x20span;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20if\x20(rel\x20<\x200.0\x20||\x20rel\x20>\x201.0)\x20discard;\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20//\x20Crescent\x20blade\x20profile:\x20razor-thin\x20at\x20leading\x20tip\x20&\x20tail,\x20thick\x20dramatic\x20arc\x20in\x20middle\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20float\x20arcThick\x20=\x20sin(rel\x20*\x203.14159)\x20*\x200.26;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20float\x20bladeCenter\x20=\x20mix(0.86,\x200.72,\x20rel\x20*\x200.55);\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20float\x20distToBlade\x20=\x20abs(r\x20-\x20bladeCenter)\x20/\x20max(0.025,\x20arcThick);\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20if\x20(distToBlade\x20>\x201.0)\x20discard;\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20float\x20edgeGlow\x20=\x20pow(1.0\x20-\x20distToBlade,\x201.45);\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20float\x20outerEdge\x20=\x20smoothstep(0.35,\x200.0,\x20abs(r\x20-\x20(bladeCenter\x20+\x20arcThick\x20*\x200.55)));\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20float\x20tipBright\x20=\x20smoothstep(0.38,\x200.0,\x20rel);\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20vec3\x20cDeep\x20=\x20mix(vec3(0.24,\x200.22,\x200.78),\x20vec3(0.34,\x200.08,\x200.56),\x20uMimic);\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20vec3\x20cBright\x20=\x20mix(vec3(0.42,\x200.88,\x201.0),\x20vec3(0.95,\x200.34,\x201.0),\x20uMimic);\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20vec3\x20cEdge\x20=\x20vec3(1.0,\x200.88,\x201.0);\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20vec3\x20col\x20=\x20mix(cDeep,\x20cBright,\x20clamp(edgeGlow\x20*\x200.85\x20+\x20tipBright\x20*\x200.55,\x200.0,\x201.0))\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20+\x20cEdge\x20*\x20(outerEdge\x20*\x200.75\x20+\x20tipBright\x20*\x20edgeGlow\x20*\x200.75);\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20float\x20fade\x20=\x20(1.0\x20-\x20smoothstep(0.55,\x201.0,\x20uProgress))\x20*\x20(1.0\x20-\x20rel\x20*\x200.75);\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20float\x20alpha\x20=\x20clamp((edgeGlow\x20*\x200.95\x20+\x20outerEdge\x20*\x200.65)\x20*\x20fade,\x200.0,\x201.0);\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20gl_FragColor\x20=\x20vec4(col,\x20alpha);\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20",
    transparent: !![],
    depthWrite: ![],
    side: _0x8bf1ef_0x3d6cbb["distanceToSquared"],
    blending: _0x8bf1ef_0x3d6cbb["phase"],
  });
}
function makeRootRuneMaterial(_0x44650f) {
  const _0x276710 = _0x8bf1ef_0x1d2217;
  return new _0x8bf1ef_0x3d6cbb["paint"]({
    uniforms: {
      uProgress: { value: 0x0 },
      uMimic: {
        value: _0x44650f
          ? -0xe * -0x1dc + -0x2 * -0x18b + -0x1d1d
          : -0x6 * 0x5c3 + 0xdc3 + -0x1 * -0x14cf,
      },
    },
    vertexShader: BASIC_VERT,
    fragmentShader: "update",
    transparent: !![],
    depthWrite: ![],
    side: _0x8bf1ef_0x3d6cbb["distanceToSquared"],
    blending: _0x8bf1ef_0x3d6cbb["phase"],
  });
}
export class LeblancFx {
  constructor(_0x11364c, _0x2fea39 = _0x8bf1ef_0x1d2217(0x22d)) {
    const _0x4ca1f8 = _0x8bf1ef_0x1d2217;
    ((this["kit"] = _0x11364c),
      (this["copy"] = _0x2fea39),
      (this["#ffb0ff"] = []),
      (this["#ffe168"] = []),
      (this["145614hfWJcj"] = new _0x8bf1ef_0x3d6cbb["#ff6464"]()),
      (this["setAttribute"] = new _0x8bf1ef_0x3d6cbb["#ff6464"]()),
      (this["up"] = new _0x8bf1ef_0x3d6cbb["#ff6464"]()));
  }
  [_0x8bf1ef_0x1d2217(0x239)](_0x267061, _0x5ac3cf) {
    const _0x540dfc = _0x8bf1ef_0x1d2217;
    if (_0x267061?.["eCast"]?.["barBone"])
      return (
        _0x267061["kit"]["actorPosition"]["abs"](_0x5ac3cf),
        (_0x5ac3cf["y"] += 0xf4f + -0x7a3 + -0x798),
        _0x5ac3cf
      );
    if (_0x267061?.["eCast"]?.["positions"] && _0x267061["eCast"]["ring"])
      return (
        _0x267061["kit"]["positions"]["abs"](_0x5ac3cf),
        (_0x5ac3cf["y"] +=
          _0x267061["eCast"]["barHeight"] + (0x158a + -0x1368 + -0x210)),
        _0x5ac3cf
      );
    _0x5ac3cf["rotateZ"](
      this["kit"]["AdditiveBlending"](_0x267061["x"], _0x267061["y"]),
    );
    if (_0x267061?.["rotateX"])
      _0x5ac3cf["y"] += -0x7 * -0x2cc + 0x205 * 0x8 + -0x22ee * 0x1;
    else {
      if (
        _0x267061?.["#c8123a"] ||
        _0x267061?.["matrixWorld"] ||
        _0x267061?.["smoke-dark"]
      )
        _0x5ac3cf["y"] += 0x1389 + -0xf * -0x24d + -0x3514;
      else _0x5ac3cf["y"] += -0x2680 + 0x143f * 0x1 + 0x12d2;
    }
    return _0x5ac3cf;
  }
  ["targetCenterPosition"](_0x38f241, _0x1e5045) {
    const _0xf77bc4 = _0x8bf1ef_0x1d2217;
    _0x1e5045["rotateZ"](
      this["kit"]["AdditiveBlending"](_0x38f241["x"], _0x38f241["y"]),
    );
    if (_0x38f241?.["rotateX"])
      _0x1e5045["y"] += -0x182e + 0x2411 * 0x1 + -0xb65 * 0x1;
    else {
      if (
        _0x38f241?.["#c8123a"] ||
        _0x38f241?.["matrixWorld"] ||
        _0x38f241?.["smoke-dark"]
      )
        _0x1e5045["y"] += 0xf40 + -0x7d3 + 0x9 * -0xc7;
      else _0x1e5045["y"] += -0x33 * 0xae + -0xcd * 0x1d + -0x105 * -0x39;
    }
    return _0x1e5045;
  }
  [_0x8bf1ef_0x1d2217(0x1fb)](_0x5c141b, _0x5eccdb) {
    const _0x15618f = _0x8bf1ef_0x1d2217,
      _0x40f6d7 = new _0x8bf1ef_0x3d6cbb["setXYZ"](),
      _0x1c9da5 = new _0x8bf1ef_0x3d6cbb["colors"](
        new Float32Array(idleCapacity * (-0x1e60 + -0x2 * 0xb1e + 0x349f)),
        -0x3d * 0x92 + -0x12 * -0x22 + 0x1 * 0x2069,
      )["show"](_0x8bf1ef_0x3d6cbb["rqFlight"]),
      _0x10b5b9 = new _0x8bf1ef_0x3d6cbb["colors"](
        new Float32Array(idleCapacity * (0x25 * 0x25 + -0x7f + -0x2 * 0x26b)),
        -0x5 * 0x254 + -0x17ac + 0x26 * 0xee,
      )["show"](_0x8bf1ef_0x3d6cbb["DynamicDrawUsage"]);
    (_0x40f6d7["warn"]("local", _0x1c9da5),
      _0x40f6d7["setAttribute"]("24kdZRIa", _0x10b5b9),
      _0x40f6d7["attachAura"](
        -0x73 * 0x3b + 0xac1 * -0x1 + -0x2 * -0x12a1,
        -0xd * -0x35 + 0x6 * 0xdf + -0x7eb,
      ),
      (_0x40f6d7["#e852ff"] = new _0x8bf1ef_0x3d6cbb["triangle"](
        new _0x8bf1ef_0x3d6cbb["#ff6464"](
          -0x229a + -0x1 * -0x1f6a + 0x330,
          0x1287 + -0x2033 + 0xa * 0x16a,
          -0x6ca + -0x1e6c + 0x2536,
        ),
        0x1 * 0x7a6 + -0xd45 + -0x1 * -0x743,
      )));
    const _0x354e2a = new _0x8bf1ef_0x3d6cbb["aa-bolt"](
      _0x40f6d7,
      new _0x8bf1ef_0x3d6cbb["removeFromParent"]({
        map: textures["get"]("step") || textures["world"]("uProgress"),
        color: "MeshBasicMaterial",
        size: 0x11,
        vertexColors: !![],
        transparent: !![],
        blending: _0x8bf1ef_0x3d6cbb["phase"],
        depthWrite: ![],
        alphaTest: 0.02,
      }),
    );
    _0x5c141b["setFromMatrixColumn"](_0x354e2a);
    const _0xb882ed = [
        "points",
        "push",
        "C_Buffbone_Glb_Center_LOC",
        "#98e2ff",
      ]["map"]((_0x2eb19b) => _0x5eccdb["engine"](_0x2eb19b) || _0x5c141b),
      _0x22dcc4 = [],
      _0x231475 =
        _0x5eccdb["engine"]("Buffbone_Cstm_WeaponTip") ||
        _0x5eccdb["engine"]("push");
    if (_0x231475) {
      const _0x328ae4 = new _0x8bf1ef_0x3d6cbb["invert"](
        new _0x8bf1ef_0x3d6cbb["order"]({
          map: textures["world"]("uProgress") || textures["get"]("star-point"),
          color: "#e6a8ff",
          transparent: !![],
          blending: _0x8bf1ef_0x3d6cbb["phase"],
          depthWrite: ![],
          opacity: 0.45,
        }),
      );
      (_0x328ae4["scale"]["replace"](0x10 * -0x223 + -0x2027 + 0x4285),
        _0x231475["setFromMatrixColumn"](_0x328ae4),
        _0x22dcc4[
          "\n            uniform float uTime, uMimic;\n            varying vec2 vUv;\n            void main() {\n                vec2 p = (vUv - 0.5) * 2.0;\n                float r = length(p);\n                if (r > 1.0) discard;\n\n                float ang = atan(p.y, p.x);\n                // 3 cosmic spiral galaxy arms spinning tightly inward\n                float spiral1 = 0.5 + 0.5 * sin(ang * 3.0 - r * 11.5 + uTime * 4.8);\n                float spiral2 = 0.5 + 0.5 * sin(ang * 2.0 - r * 8.0 + uTime * 3.2 + 1.4);\n                float arms = pow(spiral1, 2.2) * 0.72 + pow(spiral2, 3.0) * 0.45;\n                arms *= smoothstep(0.96, 0.25, r) * smoothstep(0.05, 0.35, r);\n\n                float rim = smoothstep(0.14, 0.0, abs(r - 0.78)) * (0.55 + 0.45 * spiral1);\n                float centerStar = exp(-r * r * 18.0);\n\n                // Deep dark cosmic indigo-violet disc (NormalBlending makes it read clearly even over bright backgrounds!)\n                vec3 cVoid = mix(vec3(0.08, 0.05, 0.24), vec3(0.16, 0.04, 0.28), uMimic);\n                vec3 cArm = mix(vec3(0.62, 0.52, 1.0), vec3(0.92, 0.46, 1.0), uMimic);\n                vec3 cCyan = mix(vec3(0.46, 0.88, 1.0), vec3(1.0, 0.72, 0.96), uMimic);\n\n                vec3 col = cVoid\n                         + cArm * arms * 1.15\n                         + cCyan * (rim * 0.85 + pow(spiral1, 4.0) * smoothstep(0.8, 0.2, r) * 0.45)\n                         + vec3(1.0, 0.96, 1.0) * centerStar * 1.2;\n\n                float disc = smoothstep(0.98, 0.58, r) * 0.84;\n                float alpha = clamp(disc + arms * 0.55 + rim * 0.65 + centerStar, 0.0, 0.96);\n                alpha *= smoothstep(1.0, 0.84, r);\n                gl_FragColor = vec4(col, alpha);\n            }\n        "
        ]({ sprite: _0x328ae4, opacity: 0.45 }));
    }
    const _0x32e68c = Array["getY"]({ length: idleCapacity }, () => ({
      at: -Infinity,
      origin: new _0x8bf1ef_0x3d6cbb["#ff6464"](),
      phase: 0x0,
    }));
    this["detachAura"] = {
      group: _0x5c141b,
      points: _0x354e2a,
      anchors: _0xb882ed,
      flares: _0x22dcc4,
      particles: _0x32e68c,
      positions: _0x1c9da5,
      colors: _0x10b5b9,
      local: new _0x8bf1ef_0x3d6cbb["Vector3"](),
      inverse: new _0x8bf1ef_0x3d6cbb["Matrix4"](),
      lastPosition: new _0x8bf1ef_0x3d6cbb["#ff6464"](),
      next: -Infinity,
      lastTime: -Infinity,
      step: 0x0,
    };
  }
  ["updateAura"](_0x26ab1e, _0xc4e3d0) {
    const _0x23548a = _0x8bf1ef_0x1d2217,
      _0x50439e = this["aura"];
    if (!_0x50439e) return;
    const _0x35e789 = Game["time"];
    ((_0x50439e["p-wisps"]["DoubleSide"] = !_0x26ab1e),
      _0x50439e["flares"]["getBoneByName"](
        ({ sprite: _0x3fbfa9, opacity: _0x455180 }, _0x19c01a) => {
          const _0x98a9e5 = _0x23548a;
          ((_0x3fbfa9["DoubleSide"] = !_0x26ab1e),
            (_0x3fbfa9["material"]["opacity"] =
              _0x455180 *
              (-0x2505 +
                0x20c7 * 0x1 +
                0x43e +
                0.58 +
                (0x1 * 0x24b + -0x10cf + 0x2 * 0x742 + 0.42) *
                  Math["visibleTo"](
                    _0x35e789 *
                      (-0xf8f +
                        0x69d * 0x1 +
                        0x8f5 +
                        0.6000000000000001 +
                        _0x19c01a) +
                      _0x19c01a,
                  ) **
                    (0x24d * -0x4 + -0x1 * -0x161b + -0x1 * 0xce5))));
        },
      ));
    if (
      _0x26ab1e ||
      _0x35e789 < _0x50439e["atan2"] ||
      _0x50439e["groups"]["flares"](_0x50439e["positions"]["local"]) >
        (0xd * 0x19a + -0x1 * -0xeaa + -0x21d8) ** (0x1c9c + 0x108a + -0x2d24)
    ) {
      for (const _0x49b8b5 of _0x50439e["TextureLoader"])
        _0x49b8b5["at"] = -Infinity;
      _0x50439e["next"] = -Infinity;
    }
    ((_0x50439e["lastTime"] = _0x35e789),
      _0x50439e["groups"]["rotateZ"](_0x50439e["positions"]["local"]));
    if (_0x26ab1e) return;
    (_0x50439e["positions"]["Mesh"](!![], ![]),
      _0x50439e[
        "\n            uniform float uProgress;\n            varying vec2 vUv;\n            vec2 hash2(vec2 p) {\n                p = vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)));\n                return fract(sin(p) * 43758.5453);\n            }\n            void main() {\n                vec2 p = (vUv - 0.5) * 2.0;\n                float r = length(p);\n                if (r > 1.0) discard;\n\n                // Procedural Voronoi polygonal crystal facets on the floor\n                vec2 g = p * 4.4;\n                vec2 ip = floor(g), fp = fract(g);\n                float d1 = 8.0, d2 = 8.0, id = 0.0;\n                for (int y = -1; y <= 1; y++) {\n                    for (int x = -1; x <= 1; x++) {\n                        vec2 nb = vec2(float(x), float(y));\n                        vec2 o = hash2(ip + nb);\n                        float d = length(nb + o - fp);\n                        if (d < d1) { d2 = d1; d1 = d; id = o.x; }\n                        else if (d < d2) { d2 = d; }\n                    }\n                }\n                float edge = 1.0 - smoothstep(0.015, 0.075, d2 - d1);\n                float shade = mix(0.45, 1.32, id);\n\n                vec3 cCore = vec3(0.50, 0.94, 1.0);\n                vec3 cMid = vec3(0.22, 0.60, 1.0);\n                vec3 cOuter = vec3(0.56, 0.28, 0.98);\n                vec3 col = mix(cCore, cMid, smoothstep(0.14, 0.56, r));\n                col = mix(col, cOuter, smoothstep(0.48, 0.95, r)) * shade;\n                col += vec3(0.55, 0.88, 1.0) * edge * 0.24;\n\n                // Soft outer crystal glow rim\n                float rim = smoothstep(0.08, 0.0, abs(r - 0.92));\n                col += vec3(0.42, 0.82, 1.0) * rim * 0.55;\n\n                float fade = smoothstep(1.0, 0.80, r) * (1.0 - smoothstep(0.55, 1.0, uProgress));\n                float alpha = clamp((0.56 * (1.0 - r * 0.22) + edge * 0.10 + rim * 0.42) * fade, 0.0, 0.88);\n                gl_FragColor = vec4(col, alpha);\n            }\n        "
      ]
        ["rotateZ"](_0x50439e["positions"]["matrixWorld"])
        ["SpriteMaterial"]());
    if (_0x35e789 >= _0x50439e["sub"]) {
      const _0x13537e = _0x50439e["#9d88ff"]++,
        _0xc326c6 = _0x50439e["TextureLoader"][_0x13537e % idleCapacity],
        _0x45492e =
          _0x13537e *
          (0x1 * 0x1411 + -0x1116 + 0x1 * -0x2f9 + 0.3999600000000001);
      (_0x50439e["Bip001RHand"][_0x13537e % _0x50439e["Bip001RHand"]["mesh"]][
        "abs"
      ](_0xc326c6["wImpact"]),
        (_0xc326c6["origin"]["x"] +=
          Math["Sprite"](_0x45492e) *
          (-0x1 * -0x1c3b + 0x119 * -0x17 + 0x2 * -0x175)),
        (_0xc326c6["wImpact"]["z"] +=
          Math["sin"](_0x45492e) * (-0x3b8 + -0x10 * -0x16 + 0x26a)),
        (_0xc326c6["wImpact"]["y"] +=
          ((_0x13537e % (0x73e + -0x810 * 0x4 + 0x1905)) -
            (-0x1f28 + -0x15a * 0x6 + 0x2745)) *
          (-0x1848 + -0x81d * 0x3 + -0x1 * -0x30a9)),
        (_0xc326c6["at"] = _0x35e789),
        (_0xc326c6["isChamp"] = _0x45492e),
        (_0x50439e["next"] =
          _0x35e789 +
          (_0xc4e3d0
            ? -0xe33 * 0x1 + 0x4 * -0x1a3 + 0x14bf + 0.045
            : -0x21ac + 0x49f + 0x1d0d + 0.085)));
    }
    let _0x479589 = 0x2676 + 0xe * 0x51 + -0x2ae4 * 0x1;
    for (const _0x5b60f1 of _0x50439e["TextureLoader"]) {
      const _0x3f1ebc =
        (_0x35e789 - _0x5b60f1["at"]) /
        (0x21d4 + -0x13 * 0x1d5 + -0xfb * -0x1 + 0.82);
      if (
        _0x3f1ebc < -0x5 * -0x1af + 0x1 * 0x1148 + -0x19b3 ||
        _0x3f1ebc >= 0x24c8 + -0x1 * 0x1d31 + -0x796
      )
        continue;
      const { phase: _0x4b8e5a, origin: _0x4f4481 } = _0x5b60f1;
      _0x50439e["Buffbone_Cstm_WeaponTip"]
        ["#3d2290"](
          _0x4f4481["x"] +
            Math["Sprite"](
              _0x4b8e5a + _0x3f1ebc * (-0x1b6c + -0x2338 + 0x51 * 0xc6),
            ) *
              _0x3f1ebc *
              (0xc48 + -0x11ed + 0x5bb),
          _0x4f4481["y"] + _0x3f1ebc * (-0x1c1 * 0xd + -0x6e8 + 0x1dcf),
          _0x4f4481["z"] +
            Math["visibleTo"](
              _0x4b8e5a + _0x3f1ebc * (-0x77c * -0x4 + -0x28 * 0x2f + -0x1696),
            ) *
              _0x3f1ebc *
              (0x1a2 + 0x1 * -0x1459 + 0x12cd * 0x1),
        )
        ["applyMatrix4"](
          _0x50439e[
            "\n            uniform float uProgress;\n            varying vec2 vUv;\n            vec2 hash2(vec2 p) {\n                p = vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)));\n                return fract(sin(p) * 43758.5453);\n            }\n            void main() {\n                vec2 p = (vUv - 0.5) * 2.0;\n                float r = length(p);\n                if (r > 1.0) discard;\n\n                // Procedural Voronoi polygonal crystal facets on the floor\n                vec2 g = p * 4.4;\n                vec2 ip = floor(g), fp = fract(g);\n                float d1 = 8.0, d2 = 8.0, id = 0.0;\n                for (int y = -1; y <= 1; y++) {\n                    for (int x = -1; x <= 1; x++) {\n                        vec2 nb = vec2(float(x), float(y));\n                        vec2 o = hash2(ip + nb);\n                        float d = length(nb + o - fp);\n                        if (d < d1) { d2 = d1; d1 = d; id = o.x; }\n                        else if (d < d2) { d2 = d; }\n                    }\n                }\n                float edge = 1.0 - smoothstep(0.015, 0.075, d2 - d1);\n                float shade = mix(0.45, 1.32, id);\n\n                vec3 cCore = vec3(0.50, 0.94, 1.0);\n                vec3 cMid = vec3(0.22, 0.60, 1.0);\n                vec3 cOuter = vec3(0.56, 0.28, 0.98);\n                vec3 col = mix(cCore, cMid, smoothstep(0.14, 0.56, r));\n                col = mix(col, cOuter, smoothstep(0.48, 0.95, r)) * shade;\n                col += vec3(0.55, 0.88, 1.0) * edge * 0.24;\n\n                // Soft outer crystal glow rim\n                float rim = smoothstep(0.08, 0.0, abs(r - 0.92));\n                col += vec3(0.42, 0.82, 1.0) * rim * 0.55;\n\n                float fade = smoothstep(1.0, 0.80, r) * (1.0 - smoothstep(0.55, 1.0, uProgress));\n                float alpha = clamp((0.56 * (1.0 - r * 0.22) + edge * 0.10 + rim * 0.42) * fade, 0.0, 0.88);\n                gl_FragColor = vec4(col, alpha);\n            }\n        "
          ],
        );
      const _0x2f704d =
          Math["Sprite"](_0x4b8e5a) >
          0x13fc + 0x93 * -0x5 + 0x111d * -0x1 + 0.35
            ? idleCyan
            : idlePink,
        _0x22dacd =
          (0x157 * 0x1c + 0x1aba + -0x403e + 0.75) *
          Math["set"](
            -0x12e0 + -0x12a + 0x2dd * 0x7,
            _0x3f1ebc * (-0xa59 + 0xbf * 0x33 + -0x1fa * 0xe),
          ) *
          (0x250 + -0x2 * -0xaa5 + 0x1 * -0x1799 - _0x3f1ebc);
      (_0x50439e["getWorldPosition"][
        "\n            uniform float uProgress;\n            varying vec2 vUv;\n            void main() {\n                vec2 p = (vUv - 0.5) * 2.0;\n                float r = length(p);\n                if (r > 1.0) discard;\n                float ang = atan(p.y, p.x);\n\n                // Soft dreamy lavender nebula interior + delicate shimmering outer rim (video 2:19!)\n                float swirl = 0.5 + 0.5 * sin(ang * 4.0 + r * 7.0 - uProgress * 6.0);\n                float softFill = smoothstep(1.0, 0.08, r) * (0.44 + 0.16 * swirl);\n                float outerRim = smoothstep(0.085, 0.0, abs(r - 0.93)) * (0.62 + 0.22 * sin(ang * 6.0 + uProgress * 8.0));\n                float innerRing = smoothstep(0.04, 0.0, abs(r - 0.58)) * 0.18;\n\n                // Subtle sparkling dust points inside the circle\n                float dust = pow(max(0.0, sin(p.x * 26.0 + uProgress * 4.0) * cos(p.y * 26.0 - uProgress * 3.0)), 14.0);\n\n                vec3 cLav = vec3(0.68, 0.42, 0.96);\n                vec3 cPink = vec3(1.0, 0.72, 0.95);\n                vec3 cDeep = vec3(0.44, 0.20, 0.78);\n\n                vec3 col = mix(cDeep, cLav, smoothstep(0.1, 0.85, r)) * softFill\n                         + cPink * outerRim * 1.15\n                         + cLav * innerRing\n                         + vec3(1.0, 0.92, 0.82) * dust * 0.9;\n\n                float fadeIn = smoothstep(0.0, 0.08, uProgress);\n                float fadeOut = 1.0 - smoothstep(0.55, 1.0, uProgress);\n                float alpha = clamp((softFill + outerRim * 0.88 + innerRing + dust * 0.5) * fadeIn * fadeOut, 0.0, 0.92);\n                gl_FragColor = vec4(col, alpha);\n            }\n        "
      ](
        _0x479589,
        _0x50439e["Buffbone_Cstm_WeaponTip"]["x"],
        _0x50439e["local"]["y"],
        _0x50439e["Buffbone_Cstm_WeaponTip"]["z"],
      ),
        _0x50439e["184182mVPDLZ"]["map"](
          _0x479589,
          _0x2f704d["r"],
          _0x2f704d["g"],
          _0x2f704d["b"],
          _0x22dacd,
        ),
        _0x479589++);
    }
    (_0x50439e["points"]["geometry"]["setDrawRange"](
      -0x1 * -0x820 + 0x9 * 0x83 + -0xcbb,
      _0x479589,
    ),
      (_0x50439e["getWorldPosition"]["231jqkbRV"] = _0x50439e["184182mVPDLZ"][
        "231jqkbRV"
      ] =
        !![]));
  }
  [_0x8bf1ef_0x1d2217(0x166)]() {
    const _0x411b74 = _0x8bf1ef_0x1d2217,
      _0x439ab1 = this["detachAura"];
    if (!_0x439ab1) return;
    (_0x439ab1["p-wisps"]["SRGBColorSpace"](),
      _0x439ab1["points"]["geometry"]["dispose"](),
      _0x439ab1["points"]["uniforms"]["PointsMaterial"]());
    for (const { sprite: _0x73e430 } of _0x439ab1["origin"]) {
      (_0x73e430["SRGBColorSpace"](),
        _0x73e430["uniforms"]["PointsMaterial"]());
    }
    this["detachAura"] = null;
  }
  ["add"](
    _0x4a44fc,
    {
      shape: _0x326606,
      geometry: _0xc2a06c,
      material: _0x21da46,
      texture: _0x6aa01d,
      color: color = palette[_0x8bf1ef_0x1d2217(0x1a5)],
      size: _0x2041a8,
      duration: _0xaea505,
      lift: lift = -0xaf4 * -0x1 + -0x401 + 0x6f3 * -0x1,
      opacity: opacity = -0x1 * 0xc7 + -0xc1 * -0x19 + -0x1211,
      grow: grow = 0x6ab + 0x70c * 0x1 + 0xdb7 * -0x1,
      angle: angle = -0xa88 + 0xc1 * -0x1d + 0x2065,
      motion: _0x11544d,
      path: _0x2c4ec8,
      delay: delay = 0x2042 + -0x2 * -0x11de + -0x43fe,
      blend: _0x129d7d,
      fadeIn: fadeIn = -0x4 * -0x84a + -0xe6 * 0x9 + -0x1912 + 0.06,
      fadeOut: fadeOut = -0xb * 0x2c5 + 0x17c6 + -0x3 * -0x23b + 0.28,
      aspect: aspect = 0x1757 + -0x1 * 0xda1 + -0x7 * 0x163,
      soft: soft = !![],
      beamFrom: _0x3b88e4,
      beamTo: _0x45456c,
      renderOrder: _0x19d847,
    },
  ) {
    const _0x3ab4d2 = _0x8bf1ef_0x1d2217;
    let _0x41ebcf = _0xc2a06c || ground;
    if (!_0xc2a06c) {
      if (_0x326606 === "#ffd166") _0x41ebcf = ring;
      else {
        if (_0x326606 === "aaCritHit") _0x41ebcf = thinRing;
        else {
          if (_0x326606 === "triangle") _0x41ebcf = triRing;
          else {
            if (
              _0x326606 ===
                "\n            uniform float uTime, uMimic;\n            varying vec2 vUv;\n            void main() {\n                // uv.x = 0 at Denia, uv.x = 1 at tethered target\n                float x = vUv.x;\n                float sway = sin(x * 18.0 - uTime * 22.0) * 0.035 * sin(x * 3.14159);\n                float dy = abs(vUv.y - 0.5 + sway) * 2.0;\n\n                // Slightly sleeker near Denia, flaring smoothly into the galaxy orb on target (video 1:40!)\n                float widthProfile = mix(0.48, 1.0, smoothstep(0.0, 0.92, x));\n                float yNorm = dy / widthProfile;\n                if (yNorm > 1.0) discard;\n\n                float core = exp(-yNorm * yNorm * 16.0);\n                float mid = exp(-yNorm * yNorm * 4.2);\n                float outer = pow(1.0 - yNorm, 2.2);\n\n                // Flowing energy strands rushing from Denia toward target\n                float flow = 0.78 + 0.22 * sin(x * 26.0 - uTime * 28.0);\n                float strand = exp(-pow(abs(vUv.y - 0.5 - sin(x * 16.0 - uTime * 20.0) * 0.14 * widthProfile) * 18.0, 2.0));\n\n                float ends = smoothstep(0.0, 0.04, x) * smoothstep(1.0, 0.95, x);\n\n                vec3 cCore = vec3(1.0, 0.99, 1.0);\n                vec3 cPink = mix(vec3(1.0, 0.56, 0.92), vec3(0.92, 0.36, 1.0), uMimic);\n                vec3 cViolet = mix(vec3(0.68, 0.36, 1.0), vec3(0.50, 0.18, 1.0), uMimic);\n\n                vec3 col = cViolet * outer * 0.95\n                         + cPink * (mid * 1.15 + strand * 0.55) * flow\n                         + cCore * core * 1.6;\n\n                float alpha = clamp((outer * 0.65 + mid * 0.85 + core) * ends, 0.0, 1.0);\n                gl_FragColor = vec4(col, alpha);\n            }\n        " ||
              _0x326606 === "#ff6ef0"
            )
              _0x41ebcf = plane;
          }
        }
      }
    }
    let _0x5dd05c = _0x21da46;
    if (!_0x5dd05c) {
      const _0x448f78 = _0x6aa01d ? textures["world"](_0x6aa01d) : null;
      if (_0x6aa01d && !_0x448f78) return null;
      ((_0x5dd05c = new _0x8bf1ef_0x3d6cbb["practiceDummy"]({
        map: _0x448f78,
        color: color,
        transparent: !![],
        opacity: opacity,
        depthWrite: ![],
        side: _0x8bf1ef_0x3d6cbb["DoubleSide"],
        blending: _0x129d7d ?? _0x8bf1ef_0x3d6cbb["phase"],
      })),
        _0x448f78 &&
          soft &&
          (_0x5dd05c["onBeforeCompile"] = (_0x7d7eb3) => {
            const _0x157c3e = _0x3ab4d2;
            _0x7d7eb3[
              "\n            uniform float uTime, uMimic;\n            varying vec2 vUv;\n            void main() {\n                vec2 p = (vUv - 0.5) * 2.0;\n                float r = length(p);\n                if (r > 1.0) discard;\n                float ang = atan(p.y, p.x) + uTime * (uMimic > 0.5 ? -1.4 : 1.1);\n                float outer = smoothstep(0.055, 0.0, abs(r - 0.92));\n                float inner = smoothstep(0.04, 0.0, abs(r - 0.64)) * (0.5 + 0.5 * sin(ang * 6.0));\n                float fill = exp(-r * r * 3.0) * 0.34;\n                vec3 cMain = mix(vec3(1.0, 0.82, 0.38), vec3(0.92, 0.52, 1.0), uMimic);\n                vec3 cCore = mix(vec3(1.0, 0.95, 0.72), vec3(1.0, 0.82, 0.98), uMimic);\n                vec3 col = cMain * (fill + outer * 0.95 + inner * 0.65) + cCore * outer * 0.4;\n                float alpha = clamp((fill + outer * 0.85 + inner * 0.55) * smoothstep(1.0, 0.88, r), 0.0, 0.9);\n                gl_FragColor = vec4(col, alpha);\n            }\n        "
            ] = _0x7d7eb3[
              "\n            uniform float uTime, uMimic;\n            varying vec2 vUv;\n            void main() {\n                vec2 p = (vUv - 0.5) * 2.0;\n                float r = length(p);\n                if (r > 1.0) discard;\n                float ang = atan(p.y, p.x) + uTime * (uMimic > 0.5 ? -1.4 : 1.1);\n                float outer = smoothstep(0.055, 0.0, abs(r - 0.92));\n                float inner = smoothstep(0.04, 0.0, abs(r - 0.64)) * (0.5 + 0.5 * sin(ang * 6.0));\n                float fill = exp(-r * r * 3.0) * 0.34;\n                vec3 cMain = mix(vec3(1.0, 0.82, 0.38), vec3(0.92, 0.52, 1.0), uMimic);\n                vec3 cCore = mix(vec3(1.0, 0.95, 0.72), vec3(1.0, 0.82, 0.98), uMimic);\n                vec3 col = cMain * (fill + outer * 0.95 + inner * 0.65) + cCore * outer * 0.4;\n                float alpha = clamp((fill + outer * 0.85 + inner * 0.55) * smoothstep(1.0, 0.88, r), 0.0, 0.9);\n                gl_FragColor = vec4(col, alpha);\n            }\n        "
            ]["spawnMark"](
              "Float32BufferAttribute",
              "\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20#include\x20<map_fragment>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20diffuseColor.a\x20*=\x201.0\x20-\x20smoothstep(0.38,\x200.50,\x20length(vMapUv\x20-\x20vec2(0.5)));\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20",
            );
          }));
    }
    const _0x506912 = new _0x8bf1ef_0x3d6cbb["Mesh"](_0x41ebcf, _0x5dd05c);
    _0x506912["isPlayer"] =
      _0x19d847 ??
      (_0x326606 ===
        "\n            uniform float uTime, uMimic;\n            varying vec2 vUv;\n            void main() {\n                // uv.x = 0 at Denia, uv.x = 1 at tethered target\n                float x = vUv.x;\n                float sway = sin(x * 18.0 - uTime * 22.0) * 0.035 * sin(x * 3.14159);\n                float dy = abs(vUv.y - 0.5 + sway) * 2.0;\n\n                // Slightly sleeker near Denia, flaring smoothly into the galaxy orb on target (video 1:40!)\n                float widthProfile = mix(0.48, 1.0, smoothstep(0.0, 0.92, x));\n                float yNorm = dy / widthProfile;\n                if (yNorm > 1.0) discard;\n\n                float core = exp(-yNorm * yNorm * 16.0);\n                float mid = exp(-yNorm * yNorm * 4.2);\n                float outer = pow(1.0 - yNorm, 2.2);\n\n                // Flowing energy strands rushing from Denia toward target\n                float flow = 0.78 + 0.22 * sin(x * 26.0 - uTime * 28.0);\n                float strand = exp(-pow(abs(vUv.y - 0.5 - sin(x * 16.0 - uTime * 20.0) * 0.14 * widthProfile) * 18.0, 2.0));\n\n                float ends = smoothstep(0.0, 0.04, x) * smoothstep(1.0, 0.95, x);\n\n                vec3 cCore = vec3(1.0, 0.99, 1.0);\n                vec3 cPink = mix(vec3(1.0, 0.56, 0.92), vec3(0.92, 0.36, 1.0), uMimic);\n                vec3 cViolet = mix(vec3(0.68, 0.36, 1.0), vec3(0.50, 0.18, 1.0), uMimic);\n\n                vec3 col = cViolet * outer * 0.95\n                         + cPink * (mid * 1.15 + strand * 0.55) * flow\n                         + cCore * core * 1.6;\n\n                float alpha = clamp((outer * 0.65 + mid * 0.85 + core) * ends, 0.0, 1.0);\n                gl_FragColor = vec4(col, alpha);\n            }\n        " ||
      _0x326606 === "beam"
        ? 0x16e3 + 0x19f * -0xb + -0x283 * 0x2
        : -0x4 * 0x65c + 0x73b * -0x5 + -0x3d9b * -0x1);
    const _0x16e1ec = {
      mesh: _0x506912,
      point: _0x4a44fc,
      size: _0x2041a8,
      t0: Game["time"] + delay,
      duration: _0xaea505,
      lift: lift,
      opacity: opacity,
      grow: grow,
      angle: angle,
      motion: _0x11544d,
      shape: _0x326606,
      path: _0x2c4ec8,
      fadeIn: fadeIn,
      fadeOut: fadeOut,
      aspect: aspect,
      beamFrom: _0x3b88e4,
      beamTo: _0x45456c,
      isShader: Boolean(_0x21da46),
    };
    (this["#ffb0ff"][
      "\n            uniform float uTime, uMimic;\n            varying vec2 vUv;\n            void main() {\n                vec2 p = (vUv - 0.5) * 2.0;\n                float r = length(p);\n                if (r > 1.0) discard;\n\n                float ang = atan(p.y, p.x);\n                // 3 cosmic spiral galaxy arms spinning tightly inward\n                float spiral1 = 0.5 + 0.5 * sin(ang * 3.0 - r * 11.5 + uTime * 4.8);\n                float spiral2 = 0.5 + 0.5 * sin(ang * 2.0 - r * 8.0 + uTime * 3.2 + 1.4);\n                float arms = pow(spiral1, 2.2) * 0.72 + pow(spiral2, 3.0) * 0.45;\n                arms *= smoothstep(0.96, 0.25, r) * smoothstep(0.05, 0.35, r);\n\n                float rim = smoothstep(0.14, 0.0, abs(r - 0.78)) * (0.55 + 0.45 * spiral1);\n                float centerStar = exp(-r * r * 18.0);\n\n                // Deep dark cosmic indigo-violet disc (NormalBlending makes it read clearly even over bright backgrounds!)\n                vec3 cVoid = mix(vec3(0.08, 0.05, 0.24), vec3(0.16, 0.04, 0.28), uMimic);\n                vec3 cArm = mix(vec3(0.62, 0.52, 1.0), vec3(0.92, 0.46, 1.0), uMimic);\n                vec3 cCyan = mix(vec3(0.46, 0.88, 1.0), vec3(1.0, 0.72, 0.96), uMimic);\n\n                vec3 col = cVoid\n                         + cArm * arms * 1.15\n                         + cCyan * (rim * 0.85 + pow(spiral1, 4.0) * smoothstep(0.8, 0.2, r) * 0.45)\n                         + vec3(1.0, 0.96, 1.0) * centerStar * 1.2;\n\n                float disc = smoothstep(0.98, 0.58, r) * 0.84;\n                float alpha = clamp(disc + arms * 0.55 + rim * 0.65 + centerStar, 0.0, 0.96);\n                alpha *= smoothstep(1.0, 0.84, r);\n                gl_FragColor = vec4(col, alpha);\n            }\n        "
    ](_0x16e1ec),
      this["kit"]["rwReturn"]["#fff"]["gameplay"]["add"](_0x506912));
    if (delay > -0x186 * -0x7 + 0xc59 * 0x1 + 0x1703 * -0x1)
      _0x506912["DoubleSide"] = ![];
    else this["paint"](_0x16e1ec, -0x785 + -0x1530 + -0x1cb5 * -0x1);
    return _0x16e1ec;
  }
  [_0x8bf1ef_0x1d2217(0x163)](_0x28d6a5, _0x3be6ee) {
    const _0x4190a7 = _0x8bf1ef_0x1d2217,
      {
        mesh: _0x1ebcf5,
        point: _0x12809c,
        size: _0xbd3061,
        lift: _0xd2a207,
        opacity: _0x40eeff,
        grow: _0x23aad1,
        angle: _0x32fa44,
        motion: _0x1b3f5a,
        shape: _0x1ab16e,
        path: _0x4dab64,
        fadeIn: _0x319cfc,
        fadeOut: _0x44282f,
        aspect: _0x489ae9,
        beamFrom: _0x39352e,
        beamTo: _0x45f26b,
        isShader: _0x4244f9,
      } = _0x28d6a5,
      _0x4e528b = _0x1b3f5a?.(_0x3be6ee) || {},
      _0x2eed38 =
        typeof _0x12809c === "NormalBlending" ? _0x12809c() : _0x12809c;
    if (!_0x2eed38) {
      _0x1ebcf5["DoubleSide"] = ![];
      return;
    }
    _0x1ebcf5["DoubleSide"] =
      this["team"] === "camera" || this["kit"]["setXYZW"](_0x2eed38);
    const _0x1cceab =
        _0xbd3061 *
        (0x35 * 0x1 + -0x21d * 0xa + -0x8d * -0x26 + _0x23aad1 * _0x3be6ee),
      _0x46f299 = this["kit"]["engine"]["add"];
    if (_0x4244f9) {
      if (_0x1ebcf5["uniforms"]["live"]?.["BufferAttribute"])
        _0x1ebcf5["material"]["live"]["BufferAttribute"]["delta"] = _0x3be6ee;
      if (_0x1ebcf5["uniforms"]["live"]?.["uTime"])
        _0x1ebcf5["uniforms"]["live"]["qCast"]["delta"] = Game["time"];
    }
    if (_0x1ab16e === "#ff6ef0" && (_0x39352e || _0x4dab64)) {
      const _0x2d62ef = _0x39352e
          ? typeof _0x39352e === "function"
            ? _0x39352e(_0x3be6ee)
            : _0x39352e
          : _0x4dab64(
              Math["setUsage"](
                -0x254b + 0x51 * 0x41 + -0x10ba * -0x1,
                _0x3be6ee - (0x29 * 0x50 + -0x2f * -0x59 + -0x1d27 + 0.3),
              ),
            ),
        _0x49eefd = _0x45f26b
          ? typeof _0x45f26b === "function"
            ? _0x45f26b(_0x3be6ee)
            : _0x45f26b
          : _0x4dab64(_0x3be6ee);
      if (!_0x2d62ef || !_0x49eefd) {
        _0x1ebcf5["visible"] = ![];
        return;
      }
      (this["group"](
        _0x1ebcf5["local"],
        _0x2d62ef,
        _0xd2a207 + (_0x4e528b["h"] || 0xc3f + 0x20e + -0xe4d),
      ),
        this["place"](
          this["145614hfWJcj"],
          _0x49eefd,
          _0xd2a207 + (_0x4e528b["h"] || 0x893 * 0x1 + 0x8d7 + -0x116a),
        ),
        this["145614hfWJcj"]["addLive"](_0x1ebcf5["local"]));
      const _0x372ab0 = this["145614hfWJcj"]["mesh"]();
      if (_0x372ab0 < -0x1 * 0x1d + -0x1 * 0x1c99 + 0x1cb8) {
        _0x1ebcf5["DoubleSide"] = ![];
        return;
      }
      (_0x1ebcf5["local"]["addScaledVector"](
        this["145614hfWJcj"],
        -0x1a06 + -0x8eb * -0x3 + -0xbb + 0.5,
      ),
        this["setAttribute"]["getX"](
          _0x46f299["spawnChainMissile"],
          -0x1ee0 + -0x1d3c + -0x4 * -0xf07,
        ),
        this["up"]["setFromMatrixColumn"](
          _0x46f299["spawnChainMissile"],
          -0x110 * -0x8 + 0x13fd + -0xe3e * 0x2,
        ),
        _0x1ebcf5["#7a1650"]["#3d2290"](
          _0x372ab0,
          _0x1cceab,
          -0xa * -0xcc + 0x832 * -0x1 + 0x3b * 0x1,
        ),
        _0x1ebcf5["cleanup"]["rotateZ"](_0x46f299["cleanup"]),
        _0x1ebcf5["#ffffff"](
          Math["12wsTjaf"](
            this["145614hfWJcj"]["#9c7eff"](this["up"]),
            this["145614hfWJcj"]["#9c7eff"](this["setAttribute"]),
          ),
        ));
    } else {
      const _0x2ae6a3 = _0x4dab64?.(_0x3be6ee),
        _0x2329bb = _0x2ae6a3 || {
          x:
            _0x2eed38["x"] +
            (_0x4e528b["x"] || 0xa6a + -0x42f * -0x7 + -0x1 * 0x27b3),
          y:
            _0x2eed38["y"] + (_0x4e528b["y"] || 0x197 * -0xb + 0x1532 + -0x3b5),
          h: _0x2eed38["h"] || -0x23d5 * 0x1 + 0x23 * -0x101 + -0x5ea * -0xc,
        };
      this["group"](
        _0x1ebcf5["local"],
        _0x2329bb,
        _0xd2a207 + (_0x4e528b["h"] || -0x1227 * -0x1 + 0x32c + -0x1553),
      );
      if (_0x1ab16e === "#2fe6d8") {
        const _0x4943c7 =
          _0x1cceab * (_0x4e528b["s"] ?? 0xe05 + 0x2176 * 0x1 + -0x2f7a);
        (_0x1ebcf5["#7a1650"]["set"](
          _0x4943c7,
          _0x4943c7 * _0x489ae9,
          _0x4943c7,
        ),
          _0x1ebcf5["alive"]["#3d2290"](
            0xc2b + -0x610 + 0x3 * -0x209,
            _0x32fa44 +
              (_0x4e528b["lastPosition"] || -0xc3 * 0xd + 0x1 * -0x587 + 0xf6e),
            -0x107b + -0x59 * 0x2d + 0x2020,
          ));
      } else
        (_0x1ebcf5["#7a1650"]["#3d2290"](
          _0x1cceab,
          _0x1cceab * _0x489ae9,
          _0x1cceab,
        ),
          _0x1ab16e === "sprite"
            ? (_0x1ebcf5["quaternion"]["rotateZ"](_0x46f299["quaternion"]),
              _0x1ebcf5["rotateZ"](
                _0x32fa44 +
                  (_0x4e528b["spin"] || 0x1 * -0x1037 + -0xec9 + -0x3e * -0x80),
              ))
            : _0x1ebcf5["alive"]["set"](
                _0x4e528b["pitch"] || 0x3 * 0xcdb + 0x4 * -0x6c9 + -0xb6d,
                _0x32fa44 +
                  (_0x4e528b["lastPosition"] ||
                    -0x216f + -0x239 * -0x6 + 0x1419),
                _0x4e528b["BufferGeometry"] || -0x2519 + 0x6d * 0x19 + 0x1a74,
              ));
    }
    !_0x4244f9 &&
      (_0x1ebcf5["uniforms"]["opacity"] =
        _0x40eeff *
        Math["set"](
          0x1da + 0x2 * -0x12 + -0x1b5,
          _0x319cfc
            ? 0xa13 * -0x1 +
                0x21 * 0x45 +
                0x1 * 0x12e +
                0.15 +
                _0x3be6ee / _0x319cfc
            : -0x1872 * 0x1 + -0x1 * 0x113b + 0x5 * 0x856,
          _0x44282f
            ? (0xb * 0x2bd + 0x2285 * -0x1 + 0x467 - _0x3be6ee) / _0x44282f
            : 0x1936 + 0xf94 + -0x35 * 0xc5,
        ));
  }
  ["place"](
    _0x51eae9,
    _0x14095b,
    _0x344117 = 0x100e * 0x2 + -0x1 * 0x12c3 + -0xd59,
  ) {
    const _0x16e463 = _0x8bf1ef_0x1d2217;
    (_0x51eae9["rotateZ"](
      this["world"]["actorPosition"](_0x14095b["x"], _0x14095b["y"]),
    ),
      (_0x51eae9["y"] +=
        -0x470 +
        0x1cbd +
        -0x1846 +
        _0x344117 +
        (_0x14095b["h"] || -0x2 * 0x5e9 + 0x4 * -0x39f + 0x1a4e)));
  }
  [_0x8bf1ef_0x1d2217(0x16d)](_0x283bfd, _0x1321da) {
    const _0x4b29ea = _0x8bf1ef_0x1d2217,
      _0x8af90f = { update: _0x283bfd, cleanup: _0x1321da, dead: ![] };
    return (
      this["#ffe168"]["push"](_0x8af90f),
      {
        stop() {
          if (_0x8af90f["dead"]) return;
          ((_0x8af90f["dead"] = !![]), _0x8af90f["cleanup"]?.());
        },
      }
    );
  }
  [_0x8bf1ef_0x1d2217(0x1ba)](_0x4ec6a, _0x4b378b = ![], _0x253b6c = ![]) {
    const _0x5120a3 = _0x8bf1ef_0x1d2217,
      _0x4ced7c = makePadRuneMaterial(_0x4b378b),
      _0x4bce9f = new _0x8bf1ef_0x3d6cbb["pClonePop"](ground, _0x4ced7c);
    (_0x4bce9f["#7a1650"]["replace"](-0x1061 + 0xac4 + 0x64c),
      (_0x4bce9f["isPlayer"] = 0x18a * 0x8 + -0x14e * 0x12 + -0x1 * -0xb30));
    const _0xb73368 = this["world"]["AdditiveBlending"](
      _0x4ec6a["x"],
      _0x4ec6a["y"],
    );
    return (
      _0x4bce9f["local"]["#3d2290"](
        _0xb73368["x"],
        _0xb73368["y"] + (0xf * 0x182 + -0x2 * 0x2a2 + -0x1152),
        _0xb73368["z"],
      ),
      this["kit"]["rwReturn"]["groups"]["inverse"]["setFromMatrixColumn"](
        _0x4bce9f,
      ),
      this["#ffe6ff"](
        () => {
          const _0x37cbb5 = _0x5120a3;
          ((_0x4bce9f["DoubleSide"] =
            _0x253b6c ||
            this["copy"] === "camera" ||
            this["kit"]["visibleTo"](_0x4ec6a)),
            (_0x4ced7c["live"]["uTime"]["delta"] = Game["#44cfff"]));
        },
        () => {
          const _0x39d45c = _0x5120a3;
          (_0x4bce9f["removeFromParent"](), _0x4ced7c["PointsMaterial"]());
        },
      )
    );
  }
  [_0x8bf1ef_0x1d2217(0x1ae)](_0x47f7aa, _0x51c129 = ![]) {
    const _0x27e55d = _0x8bf1ef_0x1d2217,
      _0x1b7fa3 = makeSigilMarkMaterial(_0x51c129),
      _0x54323b = new _0x8bf1ef_0x3d6cbb["pClonePop"](plane, _0x1b7fa3);
    (_0x54323b["#7a1650"]["replace"](
      _0x51c129
        ? -0x71f * 0x2 + 0x68 * 0x49 + -0xefa
        : -0xc29 * 0x1 + -0x1173 + 0x1e04,
    ),
      (_0x54323b["isPlayer"] = 0x1 * 0xa21 + -0x23b0 + 0x445 * 0x6),
      this["world"]["rwReturn"]["groups"]["inverse"]["setFromMatrixColumn"](
        _0x54323b,
      ));
    const _0x4f48c0 = new _0x8bf1ef_0x3d6cbb["#ff6464"](),
      _0x3f2454 = Game["#44cfff"];
    return this["#ffe6ff"](
      () => {
        const _0x4ea244 = _0x27e55d;
        if (!_0x47f7aa?.["alive"]) {
          _0x54323b["DoubleSide"] = ![];
          return;
        }
        const _0x3abfa2 =
          this["copy"] === "camera" || this["kit"]["setXYZW"](_0x47f7aa);
        _0x54323b["DoubleSide"] = _0x3abfa2;
        if (!_0x3abfa2) return;
        const _0x8f1ebe = Game["#44cfff"] - _0x3f2454;
        (this["28QNBHHF"](_0x47f7aa, _0x4f48c0),
          (_0x4f48c0["y"] +=
            Math["visibleTo"](
              _0x8f1ebe *
                (-0x1981 + -0x73a + -0x2b * -0xc3 + 0.20000000000000018),
            ) *
            (0x133 * 0xf + 0x195d + -0x2b53)),
          _0x54323b["position"]["copy"](_0x4f48c0),
          _0x54323b["cleanup"]["rotateZ"](
            this["kit"]["engine"]["camera"]["cleanup"],
          ));
        const _0x347966 =
          -0x1eae +
          -0x32f +
          0x21dd +
          0.94 +
          (0xd97 + 0x32 * 0x14 + -0x117f + 0.1) *
            Math["sin"](
              _0x8f1ebe * (0x1 * 0x235e + -0x58 * -0x35 + 0xab6 * -0x5 + 0.5),
            );
        (_0x54323b["#7a1650"]["replace"](
          (_0x51c129
            ? -0x334 * -0x4 + -0x1d5e + 0x10fe
            : -0x13bf + 0x11 * -0xbf + -0x1 * -0x20d6) * _0x347966,
        ),
          (_0x1b7fa3["live"]["uTime"]["value"] = _0x8f1ebe));
      },
      () => {
        const _0x40f0cd = _0x27e55d;
        (_0x54323b["SRGBColorSpace"](), _0x1b7fa3["dispose"]());
      },
    );
  }
  [_0x8bf1ef_0x1d2217(0x1b6)](_0x9fcd8d, _0x557cf6 = ![]) {
    const _0x335247 = _0x8bf1ef_0x1d2217,
      _0x2e599d = new _0x8bf1ef_0x3d6cbb["Group"](),
      _0x5cf97f = makeChainLanceMaterial(_0x557cf6),
      _0x2462bd = new _0x8bf1ef_0x3d6cbb["Mesh"](plane, _0x5cf97f);
    _0x2462bd["isPlayer"] = -0x1 * -0x2643 + 0x1b4b + -0x4183;
    const _0x30ffec = new _0x8bf1ef_0x3d6cbb["practiceDummy"]({
        map: textures["world"]("#982078") || textures["world"]("uProgress"),
        color: _0x557cf6 ? "glow" : "petals",
        transparent: !![],
        opacity: 0.95,
        depthWrite: ![],
        side: _0x8bf1ef_0x3d6cbb["distanceToSquared"],
        blending: _0x8bf1ef_0x3d6cbb["phase"],
      }),
      _0x538149 = new _0x8bf1ef_0x3d6cbb["pClonePop"](plane, _0x30ffec);
    (_0x538149["#7a1650"]["replace"](0x27 * -0x32 + -0x10a4 + 0x1886),
      (_0x538149["isPlayer"] = 0x1 * -0x72f + -0x3e5 * 0x5 + 0x1 * 0x1ab4),
      _0x2e599d["setFromMatrixColumn"](_0x2462bd, _0x538149),
      this["kit"]["rwReturn"]["#fff"]["gameplay"]["setFromMatrixColumn"](
        _0x2e599d,
      ));
    const _0x352d0d = new _0x8bf1ef_0x3d6cbb["#ff6464"](
        _0x9fcd8d["vx"],
        -0x2270 + 0x135a + 0xf16,
        -_0x9fcd8d["vy"],
      )["rqHit"](),
      _0x177b01 = new _0x8bf1ef_0x3d6cbb["#ff6464"](),
      _0x22d434 = Game["time"],
      _0x24fb42 = _0x557cf6
        ? 0x166 + 0x14 * 0x161 + -0x1bfb
        : 0xaac * -0x1 + -0xf4e + 0x1ae5,
      _0x340862 = _0x557cf6
        ? -0x842 + -0x1616 * 0x1 + 0x1e9c
        : 0x1 * -0x1f9d + -0xe9d + 0x173b * 0x2;
    return this["addLive"](
      () => {
        const _0x129313 = _0x335247,
          _0x44e3fe =
            this["team"] === "camera" || this["kit"]["setXYZW"](_0x9fcd8d);
        _0x2e599d["DoubleSide"] = _0x44e3fe;
        if (!_0x44e3fe) return;
        const _0x3a356e = Game["time"] - _0x22d434,
          _0x500d5c = this["kit"]["engine"]["add"],
          _0x30b759 = this["kit"]["AdditiveBlending"](
            _0x9fcd8d["x"],
            _0x9fcd8d["y"],
          );
        (_0x177b01["set"](
          _0x30b759["x"],
          _0x30b759["y"] + (0x1 * -0xbea + -0x2161 + 0x1 * 0x2d97),
          _0x30b759["z"],
        ),
          _0x2462bd["local"]
            ["rotateZ"](_0x177b01)
            ["addScaledVector"](
              _0x352d0d,
              -_0x24fb42 * (-0x1074 + -0xee1 * -0x1 + 0xd * 0x1f + 0.38),
            ),
          this["right"]["setFromMatrixColumn"](
            _0x500d5c["spawnChainMissile"],
            -0x85b * 0x1 + -0x4f * 0x47 + -0x34 * -0x95,
          ),
          this["up"]["getX"](
            _0x500d5c["spawnChainMissile"],
            -0x17e7 * -0x1 + -0x10f5 + 0x1 * -0x6f1,
          ));
        const _0x43bcde = Math["12wsTjaf"](
          _0x352d0d["#9c7eff"](this["up"]),
          _0x352d0d["#9c7eff"](this["right"]),
        );
        (_0x2462bd["cleanup"]["copy"](_0x500d5c["cleanup"]),
          _0x2462bd["#ffffff"](_0x43bcde),
          _0x2462bd["#7a1650"]["#3d2290"](
            _0x24fb42,
            _0x340862,
            0x44b + -0x1 * -0x1f5a + -0x23a4,
          ),
          (_0x5cf97f["live"]["qCast"]["delta"] = _0x3a356e),
          _0x538149["local"]["rotateZ"](_0x177b01),
          _0x538149["cleanup"]["rotateZ"](_0x500d5c["cleanup"]),
          _0x538149["#ffffff"](_0x3a356e * (0x1508 + 0x7d2 + -0x1cd1)));
        const _0x2ad1c4 =
          0x1 * -0x1a97 +
          0x9c2 +
          0x10d5 * 0x1 +
          0.88 +
          (0xc3f + -0x433 + -0x19c * 0x5 + 0.22) *
            Math["visibleTo"](
              _0x3a356e * (0x1 * -0xa + -0x1475 * 0x1 + 0x149b),
            );
        _0x538149["#7a1650"]["setScalar"](
          (-0x1995 + -0xbfb * -0x2 + 0x1e3) * _0x2ad1c4,
        );
      },
      () => {
        const _0x1bb139 = _0x335247;
        (_0x2e599d["SRGBColorSpace"](),
          _0x5cf97f["dispose"](),
          _0x30ffec["PointsMaterial"]());
      },
    );
  }
  [_0x8bf1ef_0x1d2217(0x19b)](
    _0x59a086,
    _0x3e6043,
    _0x297993,
    _0x4197f6 = ![],
  ) {
    const _0x3bfab2 = _0x8bf1ef_0x1d2217,
      _0x487b34 = new _0x8bf1ef_0x3d6cbb["qFlight"](),
      _0x7145a8 = makeTetherBeamMaterial(_0x4197f6),
      _0x1ce1bb = new _0x8bf1ef_0x3d6cbb["pClonePop"](plane, _0x7145a8);
    _0x1ce1bb["isPlayer"] = -0x3 * -0x755 + -0xe06 + -0x7ef;
    const _0x3b00e0 = makeGalaxyOrbMaterial(_0x4197f6),
      _0x3dfaa5 = new _0x8bf1ef_0x3d6cbb["Mesh"](plane, _0x3b00e0);
    (_0x3dfaa5["#7a1650"]["replace"](
      _0x4197f6
        ? 0x1c6 * -0x1 + 0xc14 + 0x8 * -0x136
        : -0x1e67 + -0x1a8 * -0xa + 0xe67,
    ),
      (_0x3dfaa5["isPlayer"] = -0x23ef * 0x1 + 0x1b26 + 0x1 * 0x8d5));
    const _0xf0ec72 = [],
      _0x22ee94 = [],
      _0x12ac94 =
        textures["get"]("#982078") ||
        textures["get"]("star-point") ||
        textures["get"]("glow");
    for (
      let _0x541638 = -0xa8b + 0x7c * -0x1e + 0x395 * 0x7;
      _0x541638 < -0xcc1 + -0x2525 + 0x31e9;
      _0x541638++
    ) {
      const _0x5cb815 = new _0x8bf1ef_0x3d6cbb["practiceDummy"]({
          map: _0x12ac94,
          color:
            _0x541638 === 0x99b * 0x1 + 0x1 * -0x1e98 + 0x14fd
              ? "team"
              : _0x4197f6
                ? "#8e55ff"
                : "#5ce8ff",
          transparent: !![],
          opacity: 0.95,
          depthWrite: ![],
          depthTest: ![],
          side: _0x8bf1ef_0x3d6cbb["DoubleSide"],
          blending: _0x8bf1ef_0x3d6cbb["phase"],
        }),
        _0x54e8da = new _0x8bf1ef_0x3d6cbb["pClonePop"](plane, _0x5cb815);
      ((_0x54e8da["isPlayer"] = 0x329 * -0x8 + -0x751 * 0x1 + 0x20a6),
        _0x487b34["setFromMatrixColumn"](_0x54e8da),
        _0xf0ec72[
          "\n            uniform float uTime, uMimic;\n            varying vec2 vUv;\n            void main() {\n                vec2 p = (vUv - 0.5) * 2.0;\n                float r = length(p);\n                if (r > 1.0) discard;\n\n                float ang = atan(p.y, p.x);\n                // 3 cosmic spiral galaxy arms spinning tightly inward\n                float spiral1 = 0.5 + 0.5 * sin(ang * 3.0 - r * 11.5 + uTime * 4.8);\n                float spiral2 = 0.5 + 0.5 * sin(ang * 2.0 - r * 8.0 + uTime * 3.2 + 1.4);\n                float arms = pow(spiral1, 2.2) * 0.72 + pow(spiral2, 3.0) * 0.45;\n                arms *= smoothstep(0.96, 0.25, r) * smoothstep(0.05, 0.35, r);\n\n                float rim = smoothstep(0.14, 0.0, abs(r - 0.78)) * (0.55 + 0.45 * spiral1);\n                float centerStar = exp(-r * r * 18.0);\n\n                // Deep dark cosmic indigo-violet disc (NormalBlending makes it read clearly even over bright backgrounds!)\n                vec3 cVoid = mix(vec3(0.08, 0.05, 0.24), vec3(0.16, 0.04, 0.28), uMimic);\n                vec3 cArm = mix(vec3(0.62, 0.52, 1.0), vec3(0.92, 0.46, 1.0), uMimic);\n                vec3 cCyan = mix(vec3(0.46, 0.88, 1.0), vec3(1.0, 0.72, 0.96), uMimic);\n\n                vec3 col = cVoid\n                         + cArm * arms * 1.15\n                         + cCyan * (rim * 0.85 + pow(spiral1, 4.0) * smoothstep(0.8, 0.2, r) * 0.45)\n                         + vec3(1.0, 0.96, 1.0) * centerStar * 1.2;\n\n                float disc = smoothstep(0.98, 0.58, r) * 0.84;\n                float alpha = clamp(disc + arms * 0.55 + rim * 0.65 + centerStar, 0.0, 0.96);\n                alpha *= smoothstep(1.0, 0.84, r);\n                gl_FragColor = vec4(col, alpha);\n            }\n        "
        ](_0x5cb815),
        _0x22ee94[
          "\n            uniform float uTime, uMimic;\n            varying vec2 vUv;\n            void main() {\n                vec2 p = (vUv - 0.5) * 2.0;\n                float r = length(p);\n                if (r > 1.0) discard;\n\n                float ang = atan(p.y, p.x);\n                // 3 cosmic spiral galaxy arms spinning tightly inward\n                float spiral1 = 0.5 + 0.5 * sin(ang * 3.0 - r * 11.5 + uTime * 4.8);\n                float spiral2 = 0.5 + 0.5 * sin(ang * 2.0 - r * 8.0 + uTime * 3.2 + 1.4);\n                float arms = pow(spiral1, 2.2) * 0.72 + pow(spiral2, 3.0) * 0.45;\n                arms *= smoothstep(0.96, 0.25, r) * smoothstep(0.05, 0.35, r);\n\n                float rim = smoothstep(0.14, 0.0, abs(r - 0.78)) * (0.55 + 0.45 * spiral1);\n                float centerStar = exp(-r * r * 18.0);\n\n                // Deep dark cosmic indigo-violet disc (NormalBlending makes it read clearly even over bright backgrounds!)\n                vec3 cVoid = mix(vec3(0.08, 0.05, 0.24), vec3(0.16, 0.04, 0.28), uMimic);\n                vec3 cArm = mix(vec3(0.62, 0.52, 1.0), vec3(0.92, 0.46, 1.0), uMimic);\n                vec3 cCyan = mix(vec3(0.46, 0.88, 1.0), vec3(1.0, 0.72, 0.96), uMimic);\n\n                vec3 col = cVoid\n                         + cArm * arms * 1.15\n                         + cCyan * (rim * 0.85 + pow(spiral1, 4.0) * smoothstep(0.8, 0.2, r) * 0.45)\n                         + vec3(1.0, 0.96, 1.0) * centerStar * 1.2;\n\n                float disc = smoothstep(0.98, 0.58, r) * 0.84;\n                float alpha = clamp(disc + arms * 0.55 + rim * 0.65 + centerStar, 0.0, 0.96);\n                alpha *= smoothstep(1.0, 0.84, r);\n                gl_FragColor = vec4(col, alpha);\n            }\n        "
        ](_0x54e8da));
    }
    const _0x4cb34b = new _0x8bf1ef_0x3d6cbb["MeshBasicMaterial"]({
        color: _0x4197f6
          ? "#ff96e0"
          : "\n            uniform float uTime;\n            uniform float uMimic;\n            varying vec2 vUv;\n            void main() {\n                vec2 p = (vUv - 0.5) * 2.0;\n                float r = length(p);\n                if (r > 1.0) discard;\n\n                // Soft radial outer halo\n                float halo = exp(-r * r * 3.8) * 0.55;\n\n                // Animated rising flame-lotus silhouette (3 tongues: center + curled left/right petals)\n                float sway = sin(uTime * 7.5 + p.y * 5.0) * 0.08 * smoothstep(-0.3, 0.8, p.y);\n                vec2 fp = vec2(p.x + sway, p.y);\n\n                // Main vertical teardrop flame\n                float widthC = mix(0.46, 0.05, smoothstep(-0.55, 0.88, fp.y));\n                float mainFlame = smoothstep(widthC, widthC * 0.12, abs(fp.x))\n                    * smoothstep(-0.72, -0.25, fp.y)\n                    * smoothstep(0.95, 0.25, fp.y);\n\n                // Side lotus petals (curling gently up & out)\n                vec2 lp = vec2(abs(p.x) - 0.26 - smoothstep(-0.4, 0.5, p.y) * 0.14, p.y + 0.06);\n                float sideFlame = smoothstep(0.24, 0.02, length(lp * vec2(1.45, 0.82)))\n                    * smoothstep(-0.62, -0.1, p.y);\n\n                float flame = clamp(mainFlame + sideFlame * 0.82, 0.0, 1.0);\n\n                // Crisp central 4-point arcane sigil diamond + cross star\n                vec2 rp = p + vec2(0.0, 0.06);\n                float diamond = smoothstep(0.32, 0.06, abs(rp.x) + abs(rp.y) * 0.82);\n                float star4 = exp(-abs(rp.x) * 14.0) * exp(-abs(rp.y) * 3.4)\n                            + exp(-abs(rp.y) * 14.0) * exp(-abs(rp.x) * 3.4);\n                float core = clamp(diamond * 0.95 + star4 * 0.65, 0.0, 1.0);\n\n                // Orbiting tiny golden/violet energy ring around the sigil core\n                float ang = atan(rp.y, rp.x) + uTime * 3.2;\n                float ringMask = smoothstep(0.08, 0.0, abs(length(rp) - 0.56)) * (0.45 + 0.55 * sin(ang * 3.0));\n\n                vec3 cCore = vec3(1.0, 0.99, 0.92);\n                vec3 cMid = mix(vec3(1.0, 0.78, 0.22), vec3(0.55, 0.50, 1.0), uMimic);\n                vec3 cOuter = mix(vec3(1.0, 0.36, 0.06), vec3(0.82, 0.22, 1.0), uMimic);\n                vec3 cHalo = mix(vec3(1.0, 0.62, 0.14), vec3(0.45, 0.26, 1.0), uMimic);\n\n                vec3 col = cHalo * halo\n                    + mix(cOuter, cMid, clamp(flame * 1.15 - p.y * 0.35, 0.0, 1.0)) * flame * 1.25\n                    + cCore * core * 1.35\n                    + cMid * ringMask * 0.72;\n\n                float alpha = clamp(halo * 0.75 + flame * 0.95 + core + ringMask * 0.5, 0.0, 1.0);\n                alpha *= smoothstep(1.0, 0.76, r);\n                gl_FragColor = vec4(col, alpha);\n            }\n        ",
        transparent: !![],
        opacity: 0.48,
        depthWrite: ![],
        side: _0x8bf1ef_0x3d6cbb["distanceToSquared"],
        blending: _0x8bf1ef_0x3d6cbb["phase"],
      }),
      _0x30dd29 = new _0x8bf1ef_0x3d6cbb["pClonePop"](thinRing, _0x4cb34b);
    (_0x30dd29["#7a1650"]["replace"](_0x297993),
      (_0x30dd29["isPlayer"] = -0xe09 + -0x5e5 * 0x4 + 0x25a1),
      _0x487b34["setFromMatrixColumn"](_0x1ce1bb, _0x3dfaa5, _0x30dd29),
      this["kit"]["engine"]["#fff"]["inverse"]["setFromMatrixColumn"](
        _0x487b34,
      ));
    const _0x5b45b7 = new _0x8bf1ef_0x3d6cbb["#ff6464"](),
      _0x3be8b2 = new _0x8bf1ef_0x3d6cbb["#ff6464"](),
      _0x11d059 = Game["#44cfff"];
    return this["#ffe6ff"](
      () => {
        const _0x3e6153 = _0x3bfab2;
        if (!_0x59a086?.["Color"] || !_0x3e6043?.["Color"]) {
          _0x487b34["DoubleSide"] = ![];
          return;
        }
        const _0x4d6771 =
          this["copy"] === "camera" ||
          this["kit"]["setXYZW"](_0x59a086) ||
          this["kit"]["setXYZW"](_0x3e6043);
        _0x487b34["visible"] = _0x4d6771;
        if (!_0x4d6771) return;
        const _0x5d04dd = Game["#44cfff"] - _0x11d059,
          _0x196667 = this["world"]["engine"]["add"];
        (this["place"](
          _0x5b45b7,
          _0x59a086,
          -0xf * -0x97 + 0x1dd3 + -0x8e * 0x45,
        ),
          this["needsUpdate"](_0x3e6043, _0x3be8b2),
          this["145614hfWJcj"]["rotateZ"](_0x3be8b2)["sub"](_0x5b45b7));
        const _0x24e429 = this["145614hfWJcj"]["mesh"]();
        (_0x1ce1bb["local"]
          ["rotateZ"](_0x5b45b7)
          ["#f2ffff"](
            this["145614hfWJcj"],
            0x659 * 0x4 + -0x255 * -0x8 + -0x2c0c + 0.5,
          ),
          this["setAttribute"]["getX"](
            _0x196667["spawnChainMissile"],
            -0x1 * -0x24d9 + -0x601 + -0x1ed8,
          ),
          this["up"]["setFromMatrixColumn"](
            _0x196667["spawnChainMissile"],
            -0x1a42 + 0x1943 + 0x100,
          ));
        const _0x18d910 = Math["12wsTjaf"](
          this["145614hfWJcj"]["#9c7eff"](this["up"]),
          this["145614hfWJcj"]["dot"](this["right"]),
        );
        (_0x1ce1bb["cleanup"]["rotateZ"](_0x196667["quaternion"]),
          _0x1ce1bb["#ffffff"](_0x18d910));
        const _0x52bcbc =
          0x12d4 +
          0x1 * 0x1bcb +
          -0x2e9e +
          (0x28d + 0xdb7 * 0x1 + -0x1044 + 0.12) *
            Math["sin"](_0x5d04dd * (-0x8e1 * -0x1 + -0x1c0e + -0x3 * -0x66b));
        (_0x1ce1bb["#7a1650"]["#3d2290"](
          Math["max"](-0x2213 + 0x8f7 + 0x1926, _0x24e429),
          (_0x4197f6
            ? 0x3 * 0x4c3 + -0x10cb + 0x1d * 0x18
            : 0xcad + 0x467 * -0x1 + 0x40c * -0x2) * _0x52bcbc,
          0x1063 + -0x100d * -0x2 + -0x1d * 0x1ac,
        ),
          (_0x7145a8["uniforms"]["uTime"]["delta"] = _0x5d04dd),
          _0x3dfaa5["local"]["copy"](_0x3be8b2),
          _0x3dfaa5["cleanup"]["rotateZ"](_0x196667["quaternion"]));
        const _0x2ff8b2 =
          0x3f9 +
          -0xc1 * -0x1e +
          0x2 * -0xd4b +
          (0x113e * 0x1 + -0x10d + -0x1 * 0x1031 + 0.07) *
            Math["visibleTo"](_0x5d04dd * (-0x1e6b + 0x16d3 + 0x3 * 0x28b));
        (_0x3dfaa5["#7a1650"]["setScalar"](
          (_0x4197f6
            ? 0xb9 + -0xd39 * -0x2 + -0x1a8d * 0x1
            : -0x1a6b * -0x1 + -0x62b * 0x5 + -0x4fc * -0x1) * _0x2ff8b2,
        ),
          (_0x3b00e0["uniforms"]["uTime"]["value"] = _0x5d04dd));
        for (
          let _0x1ae312 = 0x1 * -0xa39 + 0x150e * -0x1 + 0x1f47;
          _0x1ae312 < _0x22ee94["mesh"];
          _0x1ae312++
        ) {
          const _0x4a40a3 =
              _0x5d04dd *
                (0x934 + 0xffe * 0x1 + -0x1930 + 0.20000000000000018) +
              _0x1ae312 *
                ((Math["PI"] * (0x1 * 0x6c0 + -0x230b + 0x1c4d)) /
                  (0x1 * -0x18c5 + 0xc1 * -0x2b + 0x3933)) -
              (0xff2 + 0x1 * 0x19ed + -0x3 * 0xdf5 + 0.55),
            _0x567a8c =
              _0x1ae312 === -0xbdb * -0x1 + 0xd67 * 0x1 + -0x1942
                ? -0x167a + 0x21f * -0x5 + -0x1 * -0x214f
                : 0x2119 + -0x1cb2 + 0x3 * -0x167;
          (_0x22ee94[_0x1ae312]["local"]
            ["rotateZ"](_0x3be8b2)
            ["#f2ffff"](
              this["setAttribute"],
              Math["Sprite"](_0x4a40a3) * _0x567a8c,
            )
            ["#f2ffff"](this["up"], Math["visibleTo"](_0x4a40a3) * _0x567a8c),
            _0x22ee94[_0x1ae312]["cleanup"]["rotateZ"](_0x196667["quaternion"]),
            _0x22ee94[_0x1ae312]["rotateZ"](
              _0x5d04dd *
                (_0x1ae312 % (-0x12da + -0x1ae + 0x148a)
                  ? -(
                      0x21f5 * -0x1 +
                      0xa0 * -0x3c +
                      0x4777 +
                      0.3999999999999999
                    )
                  : 0x2185 + -0x1b99 + 0x5eb * -0x1 + 0.8),
            ));
          const _0x575ac3 =
            (_0x1ae312 === -0x7a * 0x47 + -0x1 * 0xdf + -0x5 * -0x6f1
              ? -0x7bf + -0x644 * -0x4 + 0x1 * -0x10fb
              : -0x185 * 0xf + -0x9 * -0x1d2 + -0x69d * -0x1) *
            (-0x38f +
              -0xf83 +
              -0x2 * -0x989 +
              0.82 +
              (-0xf82 + -0x301 + 0x1283 + 0.34) *
                Math["sin"](
                  _0x5d04dd * (-0x518 + -0xb65 + 0x1088) +
                    _0x1ae312 *
                      (-0x18c9 + -0x2261 + 0x3b2c + 0.10000000000000009),
                ));
          _0x22ee94[_0x1ae312]["#7a1650"]["replace"](_0x575ac3);
        }
        const _0x4fd4f7 = this["kit"]["actorPosition"](
          _0x59a086["x"],
          _0x59a086["y"],
        );
        _0x30dd29["local"]["#3d2290"](
          _0x4fd4f7["x"],
          _0x4fd4f7["y"] + (0x12d0 * 0x2 + 0x203e + -0x45d4),
          _0x4fd4f7["z"],
        );
        const _0x1e52fb = dist(_0x59a086, _0x3e6043) / _0x297993;
        ((_0x4cb34b["opacity"] =
          _0x1e52fb > -0xbf * 0x1a + 0x101b + 0x34b + 0.8
            ? 0x166f +
              -0x18c * 0xf +
              0x1 * 0xc5 +
              0.58 +
              (-0xd55 + -0x1c0d + 0x2962 + 0.26) *
                Math["visibleTo"](_0x5d04dd * (-0x137e + -0x2 * -0x761 + 0x4ce))
            : -0x20ba + -0x9f3 + -0x5f * -0x73 + 0.46),
          _0x4cb34b["24kdZRIa"]["#3d2290"](
            _0x1e52fb > 0x2319 + 0x1f9e + -0x163d * 0x3 + 0.82
              ? "sparks"
              : _0x4197f6
                ? "#ff96e0"
                : "\n            uniform float uTime;\n            uniform float uMimic;\n            varying vec2 vUv;\n            void main() {\n                vec2 p = (vUv - 0.5) * 2.0;\n                float r = length(p);\n                if (r > 1.0) discard;\n\n                // Soft radial outer halo\n                float halo = exp(-r * r * 3.8) * 0.55;\n\n                // Animated rising flame-lotus silhouette (3 tongues: center + curled left/right petals)\n                float sway = sin(uTime * 7.5 + p.y * 5.0) * 0.08 * smoothstep(-0.3, 0.8, p.y);\n                vec2 fp = vec2(p.x + sway, p.y);\n\n                // Main vertical teardrop flame\n                float widthC = mix(0.46, 0.05, smoothstep(-0.55, 0.88, fp.y));\n                float mainFlame = smoothstep(widthC, widthC * 0.12, abs(fp.x))\n                    * smoothstep(-0.72, -0.25, fp.y)\n                    * smoothstep(0.95, 0.25, fp.y);\n\n                // Side lotus petals (curling gently up & out)\n                vec2 lp = vec2(abs(p.x) - 0.26 - smoothstep(-0.4, 0.5, p.y) * 0.14, p.y + 0.06);\n                float sideFlame = smoothstep(0.24, 0.02, length(lp * vec2(1.45, 0.82)))\n                    * smoothstep(-0.62, -0.1, p.y);\n\n                float flame = clamp(mainFlame + sideFlame * 0.82, 0.0, 1.0);\n\n                // Crisp central 4-point arcane sigil diamond + cross star\n                vec2 rp = p + vec2(0.0, 0.06);\n                float diamond = smoothstep(0.32, 0.06, abs(rp.x) + abs(rp.y) * 0.82);\n                float star4 = exp(-abs(rp.x) * 14.0) * exp(-abs(rp.y) * 3.4)\n                            + exp(-abs(rp.y) * 14.0) * exp(-abs(rp.x) * 3.4);\n                float core = clamp(diamond * 0.95 + star4 * 0.65, 0.0, 1.0);\n\n                // Orbiting tiny golden/violet energy ring around the sigil core\n                float ang = atan(rp.y, rp.x) + uTime * 3.2;\n                float ringMask = smoothstep(0.08, 0.0, abs(length(rp) - 0.56)) * (0.45 + 0.55 * sin(ang * 3.0));\n\n                vec3 cCore = vec3(1.0, 0.99, 0.92);\n                vec3 cMid = mix(vec3(1.0, 0.78, 0.22), vec3(0.55, 0.50, 1.0), uMimic);\n                vec3 cOuter = mix(vec3(1.0, 0.36, 0.06), vec3(0.82, 0.22, 1.0), uMimic);\n                vec3 cHalo = mix(vec3(1.0, 0.62, 0.14), vec3(0.45, 0.26, 1.0), uMimic);\n\n                vec3 col = cHalo * halo\n                    + mix(cOuter, cMid, clamp(flame * 1.15 - p.y * 0.35, 0.0, 1.0)) * flame * 1.25\n                    + cCore * core * 1.35\n                    + cMid * ringMask * 0.72;\n\n                float alpha = clamp(halo * 0.75 + flame * 0.95 + core + ringMask * 0.5, 0.0, 1.0);\n                alpha *= smoothstep(1.0, 0.76, r);\n                gl_FragColor = vec4(col, alpha);\n            }\n        ",
          ));
      },
      () => {
        const _0x45dbd8 = _0x3bfab2;
        (_0x487b34["SRGBColorSpace"](),
          _0x7145a8["PointsMaterial"](),
          _0x3b00e0["dispose"](),
          _0x4cb34b["PointsMaterial"]());
        for (const _0x3d0ee7 of _0xf0ec72) _0x3d0ee7["dispose"]();
      },
    );
  }
  [_0x8bf1ef_0x1d2217(0x1b2)](
    _0x2592a4,
    _0x339850,
    _0x43a1ab,
    _0x4ae2a5,
    _0x5aed08 = -0x1b0 * 0x5 + -0xadb + -0x2 * -0x9a9,
    _0x3e6dca = _0x8bf1ef_0x1d2217(0x236),
    _0x4f732d = 0x19b3 + -0x1c42 + 0x2c7,
  ) {
    const _0x5c1f19 = _0x8bf1ef_0x1d2217;
    for (
      let _0x37b916 = -0xd1 * -0x5 + -0x8ad * 0x3 + 0x15f2;
      _0x37b916 < _0x5aed08;
      _0x37b916++
    ) {
      const _0x34bc5f =
          (_0x37b916 * Math["PI"] * (0xdf * 0x4 + -0x1a8c + 0x1712)) /
            _0x5aed08 +
          (_0x37b916 % (0x17b7 * 0x1 + -0x5 * -0x36e + -0x28db)) *
            (-0x1 * -0x1aaa + 0x980 + -0x242a * 0x1 + 0.28),
        _0xc89920 = Math["Sprite"](_0x34bc5f) * _0x43a1ab,
        _0x5d31fd = Math["visibleTo"](_0x34bc5f) * _0x43a1ab;
      this["setFromMatrixColumn"](_0x2592a4, {
        shape:
          "\n            uniform float uTime, uMimic;\n            varying vec2 vUv;\n            void main() {\n                // uv.x = 0 at Denia, uv.x = 1 at tethered target\n                float x = vUv.x;\n                float sway = sin(x * 18.0 - uTime * 22.0) * 0.035 * sin(x * 3.14159);\n                float dy = abs(vUv.y - 0.5 + sway) * 2.0;\n\n                // Slightly sleeker near Denia, flaring smoothly into the galaxy orb on target (video 1:40!)\n                float widthProfile = mix(0.48, 1.0, smoothstep(0.0, 0.92, x));\n                float yNorm = dy / widthProfile;\n                if (yNorm > 1.0) discard;\n\n                float core = exp(-yNorm * yNorm * 16.0);\n                float mid = exp(-yNorm * yNorm * 4.2);\n                float outer = pow(1.0 - yNorm, 2.2);\n\n                // Flowing energy strands rushing from Denia toward target\n                float flow = 0.78 + 0.22 * sin(x * 26.0 - uTime * 28.0);\n                float strand = exp(-pow(abs(vUv.y - 0.5 - sin(x * 16.0 - uTime * 20.0) * 0.14 * widthProfile) * 18.0, 2.0));\n\n                float ends = smoothstep(0.0, 0.04, x) * smoothstep(1.0, 0.95, x);\n\n                vec3 cCore = vec3(1.0, 0.99, 1.0);\n                vec3 cPink = mix(vec3(1.0, 0.56, 0.92), vec3(0.92, 0.36, 1.0), uMimic);\n                vec3 cViolet = mix(vec3(0.68, 0.36, 1.0), vec3(0.50, 0.18, 1.0), uMimic);\n\n                vec3 col = cViolet * outer * 0.95\n                         + cPink * (mid * 1.15 + strand * 0.55) * flow\n                         + cCore * core * 1.6;\n\n                float alpha = clamp((outer * 0.65 + mid * 0.85 + core) * ends, 0.0, 1.0);\n                gl_FragColor = vec4(col, alpha);\n            }\n        ",
        texture: _0x3e6dca,
        color: _0x339850,
        size: _0x4f732d,
        duration: _0x4ae2a5,
        lift: 0x24,
        angle: _0x34bc5f,
        fadeIn: 0x0,
        motion: (_0x370b95) => ({
          x: _0xc89920 * _0x370b95,
          y: _0x5d31fd * _0x370b95,
          h:
            (-0x268 * -0x5 + -0x5bf * -0x3 + -0x1ccd) *
            _0x370b95 *
            (0x2340 + 0x1 * -0x2285 + -0x3e * 0x3 - _0x370b95),
          spin: _0x370b95 * (0xb * 0x1cf + 0xfb * -0x1 + -0x3 * 0x64d + 0.5),
        }),
      });
    }
  }
  ["petals"](
    _0x2dc9d7,
    _0x52420e,
    _0x452b02,
    _0x231d03,
    _0x41c419 = -0x630 * 0x1 + 0x5bb * 0x5 + -0x166b,
  ) {
    const _0x3ac439 = _0x8bf1ef_0x1d2217;
    for (
      let _0x41c290 = 0x1 * 0x592 + 0x1b46 * -0x1 + 0x15b4;
      _0x41c290 < _0x41c419;
      _0x41c290++
    ) {
      const _0xa08706 =
          (_0x41c290 * Math["PI"] * (-0xbf * 0xb + 0x1c8c + -0x1455)) /
            _0x41c419 +
          _0x41c290 * (-0x1 * -0x619 + 0x27f * -0x3 + 0x2 * 0xb2 + 0.41),
        _0x20fd7e =
          _0x452b02 *
          (-0x49b +
            -0x8 * 0x4a7 +
            0x29d3 +
            0.35 +
            ((0x2650 + 0x1c69 + 0x1f * -0x227 + 0.65) *
              ((_0x41c290 * (0x20f0 + -0x1e7 + -0x1f02)) %
                (0xda + 0x169 + -0x239))) /
              (-0x3f2 * -0x1 + -0x2391 + 0x1fa9));
      this["setFromMatrixColumn"](_0x2dc9d7, {
        shape:
          "\n            uniform float uTime, uMimic;\n            varying vec2 vUv;\n            void main() {\n                // uv.x = 0 at Denia, uv.x = 1 at tethered target\n                float x = vUv.x;\n                float sway = sin(x * 18.0 - uTime * 22.0) * 0.035 * sin(x * 3.14159);\n                float dy = abs(vUv.y - 0.5 + sway) * 2.0;\n\n                // Slightly sleeker near Denia, flaring smoothly into the galaxy orb on target (video 1:40!)\n                float widthProfile = mix(0.48, 1.0, smoothstep(0.0, 0.92, x));\n                float yNorm = dy / widthProfile;\n                if (yNorm > 1.0) discard;\n\n                float core = exp(-yNorm * yNorm * 16.0);\n                float mid = exp(-yNorm * yNorm * 4.2);\n                float outer = pow(1.0 - yNorm, 2.2);\n\n                // Flowing energy strands rushing from Denia toward target\n                float flow = 0.78 + 0.22 * sin(x * 26.0 - uTime * 28.0);\n                float strand = exp(-pow(abs(vUv.y - 0.5 - sin(x * 16.0 - uTime * 20.0) * 0.14 * widthProfile) * 18.0, 2.0));\n\n                float ends = smoothstep(0.0, 0.04, x) * smoothstep(1.0, 0.95, x);\n\n                vec3 cCore = vec3(1.0, 0.99, 1.0);\n                vec3 cPink = mix(vec3(1.0, 0.56, 0.92), vec3(0.92, 0.36, 1.0), uMimic);\n                vec3 cViolet = mix(vec3(0.68, 0.36, 1.0), vec3(0.50, 0.18, 1.0), uMimic);\n\n                vec3 col = cViolet * outer * 0.95\n                         + cPink * (mid * 1.15 + strand * 0.55) * flow\n                         + cCore * core * 1.6;\n\n                float alpha = clamp((outer * 0.65 + mid * 0.85 + core) * ends, 0.0, 1.0);\n                gl_FragColor = vec4(col, alpha);\n            }\n        ",
        texture: "step",
        color: _0x52420e,
        size:
          0x695 +
          0x258 +
          -0x8c9 +
          (_0x41c290 % (0x4f1 + 0x1 * -0xef7 + 0x7 * 0x16f)) *
            (-0x2306 + 0x1243 + -0xf * -0x11f),
        duration: _0x231d03,
        lift:
          -0x1135 * -0x2 +
          0x54 * 0x1 +
          -0x22ac +
          (_0x41c290 % (-0x581 + 0xfd * -0x1f + 0x8 * 0x485)) *
            (-0x1e4e + 0x10c4 + 0x6 * 0x244),
        angle: _0xa08706,
        opacity: 0.92,
        fadeIn: 0.04,
        motion: (_0x57bc2c) => ({
          x:
            Math["Sprite"](
              _0xa08706 +
                _0x57bc2c * (-0x2 * -0x10c9 + 0x1 * -0x2065 + -0x12c + 0.5),
            ) *
            _0x20fd7e *
            (-0x1f59 +
              -0x1781 +
              -0x3eb * -0xe +
              0.42 +
              (0x257b * -0x1 + 0xc * -0x30a + 0x49f3 + 0.58) * _0x57bc2c),
          y:
            Math["visibleTo"](
              _0xa08706 +
                _0x57bc2c * (-0xa4 * -0x14 + 0xb83 * 0x2 + -0x23d5 * 0x1 + 0.5),
            ) *
            _0x20fd7e *
            (-0x232a +
              0x178 +
              -0x10d9 * -0x2 +
              0.42 +
              (-0x340 * -0xb + 0x8bf + -0x2c7f * 0x1 + 0.58) * _0x57bc2c),
          h:
            -0x2364 +
            0x1d41 * 0x1 +
            0x633 +
            _0x57bc2c * (-0xb8 * 0x29 + 0x1477 + 0x95d),
          spin: _0x57bc2c * (-0x1c4d + 0x2404 + -0x7b3 + 0.5),
        }),
      });
    }
  }
  [_0x8bf1ef_0x1d2217(0x1f8)](
    _0x242b2e,
    _0x53dee0,
    _0x5a6277 = -0xb * -0x1ff + 0x1ea6 + -0x1189 * 0x3,
    _0x56e1d3 = 0x9b4 + 0x2b3 * 0x5 + 0x1733 * -0x1 + 0.5,
    {
      origin: _0x1c1dfd,
      angle: angle = 0x1 * -0x2351 + 0x1ad8 + 0x2d3 * 0x3,
    } = {},
  ) {
    const _0x6275c2 = _0x8bf1ef_0x1d2217,
      {
        cyan: _0x1fc680,
        teal: _0x3e2dac,
        gold: _0x1b93ae,
        amber: _0xf033af,
        pink: _0x109757,
        magenta: _0xcaa61e,
        violet: _0x464dfe,
        deepViolet: _0x367bd7,
        crimson: _0x2c6168,
        white: _0x2a321e,
      } = palette;
    switch (_0x242b2e) {
      case "aaCast":
        (this["setFromMatrixColumn"](_0x53dee0, {
          shape: "barBone",
          color: "cyan",
          size: 0x84,
          duration: 0.26,
          lift: 0x38,
          angle: angle,
          opacity: 0.92,
          fadeIn: 0x0,
          fadeOut: 0.55,
          grow: 0.18,
          motion: (_0x2c96b9) => ({
            spin: _0x2c96b9 * (-0x279 * 0x9 + 0xf25 * -0x2 + 0x348b + 0.6),
          }),
        }),
          this["setFromMatrixColumn"](_0x53dee0, {
            shape:
              "\n            uniform float uTime, uMimic;\n            varying vec2 vUv;\n            void main() {\n                // uv.x = 0 at Denia, uv.x = 1 at tethered target\n                float x = vUv.x;\n                float sway = sin(x * 18.0 - uTime * 22.0) * 0.035 * sin(x * 3.14159);\n                float dy = abs(vUv.y - 0.5 + sway) * 2.0;\n\n                // Slightly sleeker near Denia, flaring smoothly into the galaxy orb on target (video 1:40!)\n                float widthProfile = mix(0.48, 1.0, smoothstep(0.0, 0.92, x));\n                float yNorm = dy / widthProfile;\n                if (yNorm > 1.0) discard;\n\n                float core = exp(-yNorm * yNorm * 16.0);\n                float mid = exp(-yNorm * yNorm * 4.2);\n                float outer = pow(1.0 - yNorm, 2.2);\n\n                // Flowing energy strands rushing from Denia toward target\n                float flow = 0.78 + 0.22 * sin(x * 26.0 - uTime * 28.0);\n                float strand = exp(-pow(abs(vUv.y - 0.5 - sin(x * 16.0 - uTime * 20.0) * 0.14 * widthProfile) * 18.0, 2.0));\n\n                float ends = smoothstep(0.0, 0.04, x) * smoothstep(1.0, 0.95, x);\n\n                vec3 cCore = vec3(1.0, 0.99, 1.0);\n                vec3 cPink = mix(vec3(1.0, 0.56, 0.92), vec3(0.92, 0.36, 1.0), uMimic);\n                vec3 cViolet = mix(vec3(0.68, 0.36, 1.0), vec3(0.50, 0.18, 1.0), uMimic);\n\n                vec3 col = cViolet * outer * 0.95\n                         + cPink * (mid * 1.15 + strand * 0.55) * flow\n                         + cCore * core * 1.6;\n\n                float alpha = clamp((outer * 0.65 + mid * 0.85 + core) * ends, 0.0, 1.0);\n                gl_FragColor = vec4(col, alpha);\n            }\n        ",
            texture: "uProgress",
            color: _0x109757,
            size: 0x60,
            duration: 0.22,
            lift: 0x5a,
            opacity: 0.62,
            fadeIn: 0x0,
          }));
        break;
      case "length":
      case "#e8a2ff":
        (this["setFromMatrixColumn"](_0x53dee0, {
          shape:
            "\n            uniform float uTime, uMimic;\n            varying vec2 vUv;\n            void main() {\n                // uv.x = 0 at Denia, uv.x = 1 at tethered target\n                float x = vUv.x;\n                float sway = sin(x * 18.0 - uTime * 22.0) * 0.035 * sin(x * 3.14159);\n                float dy = abs(vUv.y - 0.5 + sway) * 2.0;\n\n                // Slightly sleeker near Denia, flaring smoothly into the galaxy orb on target (video 1:40!)\n                float widthProfile = mix(0.48, 1.0, smoothstep(0.0, 0.92, x));\n                float yNorm = dy / widthProfile;\n                if (yNorm > 1.0) discard;\n\n                float core = exp(-yNorm * yNorm * 16.0);\n                float mid = exp(-yNorm * yNorm * 4.2);\n                float outer = pow(1.0 - yNorm, 2.2);\n\n                // Flowing energy strands rushing from Denia toward target\n                float flow = 0.78 + 0.22 * sin(x * 26.0 - uTime * 28.0);\n                float strand = exp(-pow(abs(vUv.y - 0.5 - sin(x * 16.0 - uTime * 20.0) * 0.14 * widthProfile) * 18.0, 2.0));\n\n                float ends = smoothstep(0.0, 0.04, x) * smoothstep(1.0, 0.95, x);\n\n                vec3 cCore = vec3(1.0, 0.99, 1.0);\n                vec3 cPink = mix(vec3(1.0, 0.56, 0.92), vec3(0.92, 0.36, 1.0), uMimic);\n                vec3 cViolet = mix(vec3(0.68, 0.36, 1.0), vec3(0.50, 0.18, 1.0), uMimic);\n\n                vec3 col = cViolet * outer * 0.95\n                         + cPink * (mid * 1.15 + strand * 0.55) * flow\n                         + cCore * core * 1.6;\n\n                float alpha = clamp((outer * 0.65 + mid * 0.85 + core) * ends, 0.0, 1.0);\n                gl_FragColor = vec4(col, alpha);\n            }\n        ",
          texture: "#982078",
          color: _0x1b93ae,
          size:
            _0x242b2e === "aaCritHit"
              ? -0x1854 + 0x82c * -0x4 + 0x39d6
              : 0x13d9 + -0x116f * 0x1 + -0xb * 0x2b,
          duration: 0.24,
          lift: 0x5c,
          angle: angle,
          fadeIn: 0x0,
        }),
          this["setFromMatrixColumn"](_0x53dee0, {
            shape:
              "\n            uniform float uTime, uMimic;\n            varying vec2 vUv;\n            void main() {\n                // uv.x = 0 at Denia, uv.x = 1 at tethered target\n                float x = vUv.x;\n                float sway = sin(x * 18.0 - uTime * 22.0) * 0.035 * sin(x * 3.14159);\n                float dy = abs(vUv.y - 0.5 + sway) * 2.0;\n\n                // Slightly sleeker near Denia, flaring smoothly into the galaxy orb on target (video 1:40!)\n                float widthProfile = mix(0.48, 1.0, smoothstep(0.0, 0.92, x));\n                float yNorm = dy / widthProfile;\n                if (yNorm > 1.0) discard;\n\n                float core = exp(-yNorm * yNorm * 16.0);\n                float mid = exp(-yNorm * yNorm * 4.2);\n                float outer = pow(1.0 - yNorm, 2.2);\n\n                // Flowing energy strands rushing from Denia toward target\n                float flow = 0.78 + 0.22 * sin(x * 26.0 - uTime * 28.0);\n                float strand = exp(-pow(abs(vUv.y - 0.5 - sin(x * 16.0 - uTime * 20.0) * 0.14 * widthProfile) * 18.0, 2.0));\n\n                float ends = smoothstep(0.0, 0.04, x) * smoothstep(1.0, 0.95, x);\n\n                vec3 cCore = vec3(1.0, 0.99, 1.0);\n                vec3 cPink = mix(vec3(1.0, 0.56, 0.92), vec3(0.92, 0.36, 1.0), uMimic);\n                vec3 cViolet = mix(vec3(0.68, 0.36, 1.0), vec3(0.50, 0.18, 1.0), uMimic);\n\n                vec3 col = cViolet * outer * 0.95\n                         + cPink * (mid * 1.15 + strand * 0.55) * flow\n                         + cCore * core * 1.6;\n\n                float alpha = clamp((outer * 0.65 + mid * 0.85 + core) * ends, 0.0, 1.0);\n                gl_FragColor = vec4(col, alpha);\n            }\n        ",
            texture: "Vector3",
            color: _0x2a321e,
            size:
              _0x242b2e === "#e8a2ff"
                ? 0x2507 + -0xf83 + -0x14e4
                : 0xa * 0x399 + -0x241 * 0xd + -0x641,
            duration: 0.2,
            lift: 0x5c,
            angle: angle + (-0x1997 + -0x2ac * -0x1 + 0x16eb + 0.78),
            fadeIn: 0x0,
          }),
          this["sparks"](
            _0x53dee0,
            _0x1b93ae,
            _0x242b2e === "aaCritHit"
              ? 0x4 * 0x24b + 0x1054 + -0x7 * 0x397
              : 0x13ac * 0x1 + 0x1f44 + -0x2 * 0x1959,
            0x1a46 + 0x21ce + -0x1 * 0x3c14 + 0.32,
            _0x242b2e === "#e8a2ff"
              ? 0x2056 + 0x1ab9 + -0x3b08
              : 0x651 + 0x1 * 0x260c + -0x2c59,
            "Vector3",
            0x6d8 + -0x1eaf + 0x1803,
          ));
        break;
      case "time":
        (this["add"](_0x53dee0, {
          shape: "sprite",
          texture: "uProgress",
          color: _0x1fc680,
          size: 0x78,
          duration: 0.24,
          lift: 0x60,
          opacity: 0.78,
          fadeIn: 0x0,
        }),
          this["setFromMatrixColumn"](_0x53dee0, {
            shape:
              "\n            uniform float uTime, uMimic;\n            varying vec2 vUv;\n            void main() {\n                // uv.x = 0 at Denia, uv.x = 1 at tethered target\n                float x = vUv.x;\n                float sway = sin(x * 18.0 - uTime * 22.0) * 0.035 * sin(x * 3.14159);\n                float dy = abs(vUv.y - 0.5 + sway) * 2.0;\n\n                // Slightly sleeker near Denia, flaring smoothly into the galaxy orb on target (video 1:40!)\n                float widthProfile = mix(0.48, 1.0, smoothstep(0.0, 0.92, x));\n                float yNorm = dy / widthProfile;\n                if (yNorm > 1.0) discard;\n\n                float core = exp(-yNorm * yNorm * 16.0);\n                float mid = exp(-yNorm * yNorm * 4.2);\n                float outer = pow(1.0 - yNorm, 2.2);\n\n                // Flowing energy strands rushing from Denia toward target\n                float flow = 0.78 + 0.22 * sin(x * 26.0 - uTime * 28.0);\n                float strand = exp(-pow(abs(vUv.y - 0.5 - sin(x * 16.0 - uTime * 20.0) * 0.14 * widthProfile) * 18.0, 2.0));\n\n                float ends = smoothstep(0.0, 0.04, x) * smoothstep(1.0, 0.95, x);\n\n                vec3 cCore = vec3(1.0, 0.99, 1.0);\n                vec3 cPink = mix(vec3(1.0, 0.56, 0.92), vec3(0.92, 0.36, 1.0), uMimic);\n                vec3 cViolet = mix(vec3(0.68, 0.36, 1.0), vec3(0.50, 0.18, 1.0), uMimic);\n\n                vec3 col = cViolet * outer * 0.95\n                         + cPink * (mid * 1.15 + strand * 0.55) * flow\n                         + cCore * core * 1.6;\n\n                float alpha = clamp((outer * 0.65 + mid * 0.85 + core) * ends, 0.0, 1.0);\n                gl_FragColor = vec4(col, alpha);\n            }\n        ",
            texture: "#982078",
            color: _0x2a321e,
            size: 0x5f,
            duration: 0.2,
            lift: 0x62,
            opacity: 0.88,
            fadeIn: 0x0,
            motion: (_0x33bd81) => ({
              spin: _0x33bd81 * (0x1405 + -0x2 * 0x43a + -0xb8d),
            }),
          }));
        break;
      case "orb":
      case "updateWorldMatrix": {
        if (!_0x1c1dfd) break;
        const _0x234749 = _0x242b2e === "updateWorldMatrix",
          _0x54096b = (_0x1f595d) => ({
            x: _0x1c1dfd["x"] + (_0x53dee0["x"] - _0x1c1dfd["x"]) * _0x1f595d,
            y: _0x1c1dfd["y"] + (_0x53dee0["y"] - _0x1c1dfd["y"]) * _0x1f595d,
            h:
              (_0x1c1dfd["h"] || -0x1 * -0x21b5 + 0x2660 + -0x47a9) *
                (-0x23 * 0x6e + 0x13b5 + -0x18e * 0x3 - _0x1f595d) +
              (-0x1 * 0xbf6 + 0x24a4 + -0x1842) * _0x1f595d +
              (0x1243 + 0x3ab * -0x9 + 0xeda) *
                Math["visibleTo"](Math["PI"] * _0x1f595d),
          });
        (this["setFromMatrixColumn"](_0x53dee0, {
          shape: "beam",
          material: makeRibbonMaterial(
            _0x234749 ? "#ffe6ff" : "aBary",
            _0x234749 ? _0xcaa61e : _0x3e2dac,
            0x4cb * 0x3 + -0xce9 + -0x178 + 0.92,
          ),
          size: _0x234749
            ? -0x1c7d * -0x1 + -0x54a * 0x4 + 0xcb * -0x9
            : 0x2036 * 0x1 + -0x1ec9 * 0x1 + -0x11 * 0x13,
          duration: _0x56e1d3,
          path: _0x54096b,
          renderOrder: 0x9,
        }),
          this["setFromMatrixColumn"](_0x53dee0, {
            shape:
              "\n            uniform float uTime, uMimic;\n            varying vec2 vUv;\n            void main() {\n                // uv.x = 0 at Denia, uv.x = 1 at tethered target\n                float x = vUv.x;\n                float sway = sin(x * 18.0 - uTime * 22.0) * 0.035 * sin(x * 3.14159);\n                float dy = abs(vUv.y - 0.5 + sway) * 2.0;\n\n                // Slightly sleeker near Denia, flaring smoothly into the galaxy orb on target (video 1:40!)\n                float widthProfile = mix(0.48, 1.0, smoothstep(0.0, 0.92, x));\n                float yNorm = dy / widthProfile;\n                if (yNorm > 1.0) discard;\n\n                float core = exp(-yNorm * yNorm * 16.0);\n                float mid = exp(-yNorm * yNorm * 4.2);\n                float outer = pow(1.0 - yNorm, 2.2);\n\n                // Flowing energy strands rushing from Denia toward target\n                float flow = 0.78 + 0.22 * sin(x * 26.0 - uTime * 28.0);\n                float strand = exp(-pow(abs(vUv.y - 0.5 - sin(x * 16.0 - uTime * 20.0) * 0.14 * widthProfile) * 18.0, 2.0));\n\n                float ends = smoothstep(0.0, 0.04, x) * smoothstep(1.0, 0.95, x);\n\n                vec3 cCore = vec3(1.0, 0.99, 1.0);\n                vec3 cPink = mix(vec3(1.0, 0.56, 0.92), vec3(0.92, 0.36, 1.0), uMimic);\n                vec3 cViolet = mix(vec3(0.68, 0.36, 1.0), vec3(0.50, 0.18, 1.0), uMimic);\n\n                vec3 col = cViolet * outer * 0.95\n                         + cPink * (mid * 1.15 + strand * 0.55) * flow\n                         + cCore * core * 1.6;\n\n                float alpha = clamp((outer * 0.65 + mid * 0.85 + core) * ends, 0.0, 1.0);\n                gl_FragColor = vec4(col, alpha);\n            }\n        ",
            texture: "barHeight",
            color: _0x234749 ? _0x464dfe : _0x1fc680,
            size: _0x234749
              ? -0x1a80 + 0xc38 * 0x1 + 0xea6
              : 0x2 * 0x1115 + -0x494 + 0x2 * -0xea3,
            duration: _0x56e1d3,
            path: _0x54096b,
            fadeIn: 0x0,
            fadeOut: 0.08,
            motion: (_0x5865b8) => ({
              spin: _0x5865b8 * (0xc4d * 0x2 + 0x46a * 0x8 + -0x3be1),
            }),
          }),
          this["setFromMatrixColumn"](_0x53dee0, {
            shape:
              "\n            uniform float uTime, uMimic;\n            varying vec2 vUv;\n            void main() {\n                // uv.x = 0 at Denia, uv.x = 1 at tethered target\n                float x = vUv.x;\n                float sway = sin(x * 18.0 - uTime * 22.0) * 0.035 * sin(x * 3.14159);\n                float dy = abs(vUv.y - 0.5 + sway) * 2.0;\n\n                // Slightly sleeker near Denia, flaring smoothly into the galaxy orb on target (video 1:40!)\n                float widthProfile = mix(0.48, 1.0, smoothstep(0.0, 0.92, x));\n                float yNorm = dy / widthProfile;\n                if (yNorm > 1.0) discard;\n\n                float core = exp(-yNorm * yNorm * 16.0);\n                float mid = exp(-yNorm * yNorm * 4.2);\n                float outer = pow(1.0 - yNorm, 2.2);\n\n                // Flowing energy strands rushing from Denia toward target\n                float flow = 0.78 + 0.22 * sin(x * 26.0 - uTime * 28.0);\n                float strand = exp(-pow(abs(vUv.y - 0.5 - sin(x * 16.0 - uTime * 20.0) * 0.14 * widthProfile) * 18.0, 2.0));\n\n                float ends = smoothstep(0.0, 0.04, x) * smoothstep(1.0, 0.95, x);\n\n                vec3 cCore = vec3(1.0, 0.99, 1.0);\n                vec3 cPink = mix(vec3(1.0, 0.56, 0.92), vec3(0.92, 0.36, 1.0), uMimic);\n                vec3 cViolet = mix(vec3(0.68, 0.36, 1.0), vec3(0.50, 0.18, 1.0), uMimic);\n\n                vec3 col = cViolet * outer * 0.95\n                         + cPink * (mid * 1.15 + strand * 0.55) * flow\n                         + cCore * core * 1.6;\n\n                float alpha = clamp((outer * 0.65 + mid * 0.85 + core) * ends, 0.0, 1.0);\n                gl_FragColor = vec4(col, alpha);\n            }\n        ",
            texture: "Vector3",
            color: _0x234749 ? _0x109757 : _0x2a321e,
            size: _0x234749
              ? -0x2253 + -0xacf * -0x2 + 0x23 * 0x5f
              : -0x3e * -0x92 + 0x1 * 0xca6 + -0x2fc8,
            duration: _0x56e1d3,
            path: _0x54096b,
            fadeIn: 0x0,
            fadeOut: 0.08,
          }));
        break;
      }
      case "qHit":
        (this["setFromMatrixColumn"](_0x53dee0, {
          shape:
            "\n            uniform float uTime, uMimic;\n            varying vec2 vUv;\n            void main() {\n                // uv.x = 0 at Denia, uv.x = 1 at tethered target\n                float x = vUv.x;\n                float sway = sin(x * 18.0 - uTime * 22.0) * 0.035 * sin(x * 3.14159);\n                float dy = abs(vUv.y - 0.5 + sway) * 2.0;\n\n                // Slightly sleeker near Denia, flaring smoothly into the galaxy orb on target (video 1:40!)\n                float widthProfile = mix(0.48, 1.0, smoothstep(0.0, 0.92, x));\n                float yNorm = dy / widthProfile;\n                if (yNorm > 1.0) discard;\n\n                float core = exp(-yNorm * yNorm * 16.0);\n                float mid = exp(-yNorm * yNorm * 4.2);\n                float outer = pow(1.0 - yNorm, 2.2);\n\n                // Flowing energy strands rushing from Denia toward target\n                float flow = 0.78 + 0.22 * sin(x * 26.0 - uTime * 28.0);\n                float strand = exp(-pow(abs(vUv.y - 0.5 - sin(x * 16.0 - uTime * 20.0) * 0.14 * widthProfile) * 18.0, 2.0));\n\n                float ends = smoothstep(0.0, 0.04, x) * smoothstep(1.0, 0.95, x);\n\n                vec3 cCore = vec3(1.0, 0.99, 1.0);\n                vec3 cPink = mix(vec3(1.0, 0.56, 0.92), vec3(0.92, 0.36, 1.0), uMimic);\n                vec3 cViolet = mix(vec3(0.68, 0.36, 1.0), vec3(0.50, 0.18, 1.0), uMimic);\n\n                vec3 col = cViolet * outer * 0.95\n                         + cPink * (mid * 1.15 + strand * 0.55) * flow\n                         + cCore * core * 1.6;\n\n                float alpha = clamp((outer * 0.65 + mid * 0.85 + core) * ends, 0.0, 1.0);\n                gl_FragColor = vec4(col, alpha);\n            }\n        ",
          texture: "#982078",
          color: _0x1b93ae,
          size: 0x91,
          lift: 0x6c,
          duration: 0.26,
          fadeIn: 0x0,
          grow: 0.25,
        }),
          this["add"](_0x53dee0, {
            shape: "sprite",
            texture: "uProgress",
            color: _0xf033af,
            size: 0x82,
            lift: 0x6c,
            duration: 0.28,
            fadeIn: 0x0,
            opacity: 0.82,
          }),
          this["sparks"](
            _0x53dee0,
            _0x1b93ae,
            0x2054 + -0x401 * -0x3 + 0x2c05 * -0x1,
            0x3 * 0x38f + 0x17 * -0x5e + -0x23b + 0.34,
            -0x2 * -0xaed + 0x340 + -0x1915,
            "Vector3",
            0x45 * -0x7 + -0x4 * -0x6c4 + -0x1901,
          ));
        break;
      case "right":
        (this["setFromMatrixColumn"](_0x53dee0, {
          shape:
            "\n            uniform float uTime, uMimic;\n            varying vec2 vUv;\n            void main() {\n                // uv.x = 0 at Denia, uv.x = 1 at tethered target\n                float x = vUv.x;\n                float sway = sin(x * 18.0 - uTime * 22.0) * 0.035 * sin(x * 3.14159);\n                float dy = abs(vUv.y - 0.5 + sway) * 2.0;\n\n                // Slightly sleeker near Denia, flaring smoothly into the galaxy orb on target (video 1:40!)\n                float widthProfile = mix(0.48, 1.0, smoothstep(0.0, 0.92, x));\n                float yNorm = dy / widthProfile;\n                if (yNorm > 1.0) discard;\n\n                float core = exp(-yNorm * yNorm * 16.0);\n                float mid = exp(-yNorm * yNorm * 4.2);\n                float outer = pow(1.0 - yNorm, 2.2);\n\n                // Flowing energy strands rushing from Denia toward target\n                float flow = 0.78 + 0.22 * sin(x * 26.0 - uTime * 28.0);\n                float strand = exp(-pow(abs(vUv.y - 0.5 - sin(x * 16.0 - uTime * 20.0) * 0.14 * widthProfile) * 18.0, 2.0));\n\n                float ends = smoothstep(0.0, 0.04, x) * smoothstep(1.0, 0.95, x);\n\n                vec3 cCore = vec3(1.0, 0.99, 1.0);\n                vec3 cPink = mix(vec3(1.0, 0.56, 0.92), vec3(0.92, 0.36, 1.0), uMimic);\n                vec3 cViolet = mix(vec3(0.68, 0.36, 1.0), vec3(0.50, 0.18, 1.0), uMimic);\n\n                vec3 col = cViolet * outer * 0.95\n                         + cPink * (mid * 1.15 + strand * 0.55) * flow\n                         + cCore * core * 1.6;\n\n                float alpha = clamp((outer * 0.65 + mid * 0.85 + core) * ends, 0.0, 1.0);\n                gl_FragColor = vec4(col, alpha);\n            }\n        ",
          material: makeStarburstMaterial("dispose", "#3df2ff", "#1696d8"),
          size: 0x118,
          lift: 0x66,
          duration: 0.38,
          grow: 0.32,
          angle: angle,
          renderOrder: 0xb,
        }),
          this["setFromMatrixColumn"](_0x53dee0, {
            shape: "#ffd166",
            color: _0x1fc680,
            size: 0x9b,
            duration: 0.34,
            opacity: 0.9,
            grow: 0.32,
            fadeIn: 0x0,
          }),
          this["setFromMatrixColumn"](_0x53dee0, {
            shape:
              "\n            uniform float uTime, uMimic;\n            varying vec2 vUv;\n            void main() {\n                // uv.x = 0 at Denia, uv.x = 1 at tethered target\n                float x = vUv.x;\n                float sway = sin(x * 18.0 - uTime * 22.0) * 0.035 * sin(x * 3.14159);\n                float dy = abs(vUv.y - 0.5 + sway) * 2.0;\n\n                // Slightly sleeker near Denia, flaring smoothly into the galaxy orb on target (video 1:40!)\n                float widthProfile = mix(0.48, 1.0, smoothstep(0.0, 0.92, x));\n                float yNorm = dy / widthProfile;\n                if (yNorm > 1.0) discard;\n\n                float core = exp(-yNorm * yNorm * 16.0);\n                float mid = exp(-yNorm * yNorm * 4.2);\n                float outer = pow(1.0 - yNorm, 2.2);\n\n                // Flowing energy strands rushing from Denia toward target\n                float flow = 0.78 + 0.22 * sin(x * 26.0 - uTime * 28.0);\n                float strand = exp(-pow(abs(vUv.y - 0.5 - sin(x * 16.0 - uTime * 20.0) * 0.14 * widthProfile) * 18.0, 2.0));\n\n                float ends = smoothstep(0.0, 0.04, x) * smoothstep(1.0, 0.95, x);\n\n                vec3 cCore = vec3(1.0, 0.99, 1.0);\n                vec3 cPink = mix(vec3(1.0, 0.56, 0.92), vec3(0.92, 0.36, 1.0), uMimic);\n                vec3 cViolet = mix(vec3(0.68, 0.36, 1.0), vec3(0.50, 0.18, 1.0), uMimic);\n\n                vec3 col = cViolet * outer * 0.95\n                         + cPink * (mid * 1.15 + strand * 0.55) * flow\n                         + cCore * core * 1.6;\n\n                float alpha = clamp((outer * 0.65 + mid * 0.85 + core) * ends, 0.0, 1.0);\n                gl_FragColor = vec4(col, alpha);\n            }\n        ",
            texture: "star-flare",
            color: _0x2a321e,
            size: 0xc3,
            lift: 0x66,
            duration: 0.24,
            fadeIn: 0x0,
            grow: 0.25,
          }),
          this["rwTrail"](
            _0x53dee0,
            _0x1fc680,
            -0x2532 + -0x2f7 + 0x191 * 0x1a,
            0x14de * 0x1 + 0x442 * -0x5 + 0x6c * 0x1 + 0.44,
            0x2056 + 0x2 * -0x113d + 0x8b * 0x4,
            "Vector3",
            -0x2 + 0x1923 + 0x4fd * -0x5,
          ));
        break;
      case "rqCast":
        (this["setFromMatrixColumn"](_0x53dee0, {
          shape: "#ffd166",
          color: _0xcaa61e,
          size: 0x91,
          duration: 0.3,
          lift: 0x44,
          opacity: 0.88,
          grow: 0.24,
          fadeIn: 0x0,
        }),
          this["setFromMatrixColumn"](_0x53dee0, {
            shape:
              "\n            uniform float uTime, uMimic;\n            varying vec2 vUv;\n            void main() {\n                // uv.x = 0 at Denia, uv.x = 1 at tethered target\n                float x = vUv.x;\n                float sway = sin(x * 18.0 - uTime * 22.0) * 0.035 * sin(x * 3.14159);\n                float dy = abs(vUv.y - 0.5 + sway) * 2.0;\n\n                // Slightly sleeker near Denia, flaring smoothly into the galaxy orb on target (video 1:40!)\n                float widthProfile = mix(0.48, 1.0, smoothstep(0.0, 0.92, x));\n                float yNorm = dy / widthProfile;\n                if (yNorm > 1.0) discard;\n\n                float core = exp(-yNorm * yNorm * 16.0);\n                float mid = exp(-yNorm * yNorm * 4.2);\n                float outer = pow(1.0 - yNorm, 2.2);\n\n                // Flowing energy strands rushing from Denia toward target\n                float flow = 0.78 + 0.22 * sin(x * 26.0 - uTime * 28.0);\n                float strand = exp(-pow(abs(vUv.y - 0.5 - sin(x * 16.0 - uTime * 20.0) * 0.14 * widthProfile) * 18.0, 2.0));\n\n                float ends = smoothstep(0.0, 0.04, x) * smoothstep(1.0, 0.95, x);\n\n                vec3 cCore = vec3(1.0, 0.99, 1.0);\n                vec3 cPink = mix(vec3(1.0, 0.56, 0.92), vec3(0.92, 0.36, 1.0), uMimic);\n                vec3 cViolet = mix(vec3(0.68, 0.36, 1.0), vec3(0.50, 0.18, 1.0), uMimic);\n\n                vec3 col = cViolet * outer * 0.95\n                         + cPink * (mid * 1.15 + strand * 0.55) * flow\n                         + cCore * core * 1.6;\n\n                float alpha = clamp((outer * 0.65 + mid * 0.85 + core) * ends, 0.0, 1.0);\n                gl_FragColor = vec4(col, alpha);\n            }\n        ",
            texture: "glow",
            color: _0x109757,
            size: 0xa5,
            duration: 0.28,
            lift: 0x68,
            opacity: 0.84,
            fadeIn: 0x0,
          }),
          this["petals"](
            _0x53dee0,
            _0x109757,
            -0x2 * 0xd85 + 0x2665 + 0x2ba * -0x4,
            0x1 * -0x175b + -0x7c2 + 0x639 * 0x5 + 0.46,
            -0x20 * 0xa7 + -0x1e6c + 0x3353,
          ));
        break;
      case "anchors":
        (this["setFromMatrixColumn"](_0x53dee0, {
          shape:
            "\n            uniform float uTime, uMimic;\n            varying vec2 vUv;\n            void main() {\n                // uv.x = 0 at Denia, uv.x = 1 at tethered target\n                float x = vUv.x;\n                float sway = sin(x * 18.0 - uTime * 22.0) * 0.035 * sin(x * 3.14159);\n                float dy = abs(vUv.y - 0.5 + sway) * 2.0;\n\n                // Slightly sleeker near Denia, flaring smoothly into the galaxy orb on target (video 1:40!)\n                float widthProfile = mix(0.48, 1.0, smoothstep(0.0, 0.92, x));\n                float yNorm = dy / widthProfile;\n                if (yNorm > 1.0) discard;\n\n                float core = exp(-yNorm * yNorm * 16.0);\n                float mid = exp(-yNorm * yNorm * 4.2);\n                float outer = pow(1.0 - yNorm, 2.2);\n\n                // Flowing energy strands rushing from Denia toward target\n                float flow = 0.78 + 0.22 * sin(x * 26.0 - uTime * 28.0);\n                float strand = exp(-pow(abs(vUv.y - 0.5 - sin(x * 16.0 - uTime * 20.0) * 0.14 * widthProfile) * 18.0, 2.0));\n\n                float ends = smoothstep(0.0, 0.04, x) * smoothstep(1.0, 0.95, x);\n\n                vec3 cCore = vec3(1.0, 0.99, 1.0);\n                vec3 cPink = mix(vec3(1.0, 0.56, 0.92), vec3(0.92, 0.36, 1.0), uMimic);\n                vec3 cViolet = mix(vec3(0.68, 0.36, 1.0), vec3(0.50, 0.18, 1.0), uMimic);\n\n                vec3 col = cViolet * outer * 0.95\n                         + cPink * (mid * 1.15 + strand * 0.55) * flow\n                         + cCore * core * 1.6;\n\n                float alpha = clamp((outer * 0.65 + mid * 0.85 + core) * ends, 0.0, 1.0);\n                gl_FragColor = vec4(col, alpha);\n            }\n        ",
          texture: "orb",
          color: _0x464dfe,
          size: 0x9e,
          lift: 0x6c,
          duration: 0.3,
          fadeIn: 0x0,
          grow: 0.28,
        }),
          this["add"](_0x53dee0, {
            shape:
              "\n            uniform float uTime, uMimic;\n            varying vec2 vUv;\n            void main() {\n                // uv.x = 0 at Denia, uv.x = 1 at tethered target\n                float x = vUv.x;\n                float sway = sin(x * 18.0 - uTime * 22.0) * 0.035 * sin(x * 3.14159);\n                float dy = abs(vUv.y - 0.5 + sway) * 2.0;\n\n                // Slightly sleeker near Denia, flaring smoothly into the galaxy orb on target (video 1:40!)\n                float widthProfile = mix(0.48, 1.0, smoothstep(0.0, 0.92, x));\n                float yNorm = dy / widthProfile;\n                if (yNorm > 1.0) discard;\n\n                float core = exp(-yNorm * yNorm * 16.0);\n                float mid = exp(-yNorm * yNorm * 4.2);\n                float outer = pow(1.0 - yNorm, 2.2);\n\n                // Flowing energy strands rushing from Denia toward target\n                float flow = 0.78 + 0.22 * sin(x * 26.0 - uTime * 28.0);\n                float strand = exp(-pow(abs(vUv.y - 0.5 - sin(x * 16.0 - uTime * 20.0) * 0.14 * widthProfile) * 18.0, 2.0));\n\n                float ends = smoothstep(0.0, 0.04, x) * smoothstep(1.0, 0.95, x);\n\n                vec3 cCore = vec3(1.0, 0.99, 1.0);\n                vec3 cPink = mix(vec3(1.0, 0.56, 0.92), vec3(0.92, 0.36, 1.0), uMimic);\n                vec3 cViolet = mix(vec3(0.68, 0.36, 1.0), vec3(0.50, 0.18, 1.0), uMimic);\n\n                vec3 col = cViolet * outer * 0.95\n                         + cPink * (mid * 1.15 + strand * 0.55) * flow\n                         + cCore * core * 1.6;\n\n                float alpha = clamp((outer * 0.65 + mid * 0.85 + core) * ends, 0.0, 1.0);\n                gl_FragColor = vec4(col, alpha);\n            }\n        ",
            texture: "star-flare",
            color: _0x109757,
            size: 0x91,
            lift: 0x6c,
            duration: 0.26,
            fadeIn: 0x0,
          }),
          this["rwTrail"](
            _0x53dee0,
            _0x109757,
            0x42 + -0x1342 + -0x674 * -0x3,
            -0xc5a * -0x1 + 0x163e + -0x2298 + 0.36,
            0x1dad * -0x1 + 0x3 * -0x655 + 0x1 * 0x30b2,
            "Vector3",
            -0x5f * 0x5 + -0x143e + -0x1 * -0x1647,
          ));
        break;
      case "qDetonate":
        (this["setFromMatrixColumn"](_0x53dee0, {
          shape:
            "\n            uniform float uTime, uMimic;\n            varying vec2 vUv;\n            void main() {\n                // uv.x = 0 at Denia, uv.x = 1 at tethered target\n                float x = vUv.x;\n                float sway = sin(x * 18.0 - uTime * 22.0) * 0.035 * sin(x * 3.14159);\n                float dy = abs(vUv.y - 0.5 + sway) * 2.0;\n\n                // Slightly sleeker near Denia, flaring smoothly into the galaxy orb on target (video 1:40!)\n                float widthProfile = mix(0.48, 1.0, smoothstep(0.0, 0.92, x));\n                float yNorm = dy / widthProfile;\n                if (yNorm > 1.0) discard;\n\n                float core = exp(-yNorm * yNorm * 16.0);\n                float mid = exp(-yNorm * yNorm * 4.2);\n                float outer = pow(1.0 - yNorm, 2.2);\n\n                // Flowing energy strands rushing from Denia toward target\n                float flow = 0.78 + 0.22 * sin(x * 26.0 - uTime * 28.0);\n                float strand = exp(-pow(abs(vUv.y - 0.5 - sin(x * 16.0 - uTime * 20.0) * 0.14 * widthProfile) * 18.0, 2.0));\n\n                float ends = smoothstep(0.0, 0.04, x) * smoothstep(1.0, 0.95, x);\n\n                vec3 cCore = vec3(1.0, 0.99, 1.0);\n                vec3 cPink = mix(vec3(1.0, 0.56, 0.92), vec3(0.92, 0.36, 1.0), uMimic);\n                vec3 cViolet = mix(vec3(0.68, 0.36, 1.0), vec3(0.50, 0.18, 1.0), uMimic);\n\n                vec3 col = cViolet * outer * 0.95\n                         + cPink * (mid * 1.15 + strand * 0.55) * flow\n                         + cCore * core * 1.6;\n\n                float alpha = clamp((outer * 0.65 + mid * 0.85 + core) * ends, 0.0, 1.0);\n                gl_FragColor = vec4(col, alpha);\n            }\n        ",
          material: makeStarburstMaterial("#9af0ff", "filter", "thinRing"),
          size: 0x140,
          lift: 0x66,
          duration: 0.42,
          grow: 0.36,
          angle: angle,
          renderOrder: 0xb,
        }),
          this["setFromMatrixColumn"](_0x53dee0, {
            shape: "#ffd166",
            color: _0xcaa61e,
            size: 0xb9,
            duration: 0.38,
            opacity: 0.92,
            grow: 0.34,
            fadeIn: 0x0,
          }),
          this["setFromMatrixColumn"](_0x53dee0, {
            shape:
              "\n            uniform float uTime, uMimic;\n            varying vec2 vUv;\n            void main() {\n                // uv.x = 0 at Denia, uv.x = 1 at tethered target\n                float x = vUv.x;\n                float sway = sin(x * 18.0 - uTime * 22.0) * 0.035 * sin(x * 3.14159);\n                float dy = abs(vUv.y - 0.5 + sway) * 2.0;\n\n                // Slightly sleeker near Denia, flaring smoothly into the galaxy orb on target (video 1:40!)\n                float widthProfile = mix(0.48, 1.0, smoothstep(0.0, 0.92, x));\n                float yNorm = dy / widthProfile;\n                if (yNorm > 1.0) discard;\n\n                float core = exp(-yNorm * yNorm * 16.0);\n                float mid = exp(-yNorm * yNorm * 4.2);\n                float outer = pow(1.0 - yNorm, 2.2);\n\n                // Flowing energy strands rushing from Denia toward target\n                float flow = 0.78 + 0.22 * sin(x * 26.0 - uTime * 28.0);\n                float strand = exp(-pow(abs(vUv.y - 0.5 - sin(x * 16.0 - uTime * 20.0) * 0.14 * widthProfile) * 18.0, 2.0));\n\n                float ends = smoothstep(0.0, 0.04, x) * smoothstep(1.0, 0.95, x);\n\n                vec3 cCore = vec3(1.0, 0.99, 1.0);\n                vec3 cPink = mix(vec3(1.0, 0.56, 0.92), vec3(0.92, 0.36, 1.0), uMimic);\n                vec3 cViolet = mix(vec3(0.68, 0.36, 1.0), vec3(0.50, 0.18, 1.0), uMimic);\n\n                vec3 col = cViolet * outer * 0.95\n                         + cPink * (mid * 1.15 + strand * 0.55) * flow\n                         + cCore * core * 1.6;\n\n                float alpha = clamp((outer * 0.65 + mid * 0.85 + core) * ends, 0.0, 1.0);\n                gl_FragColor = vec4(col, alpha);\n            }\n        ",
            texture: "#982078",
            color: _0x109757,
            size: 0xdc,
            lift: 0x66,
            duration: 0.26,
            fadeIn: 0x0,
            grow: 0.28,
          }),
          this["forEach"](
            _0x53dee0,
            "position",
            -0x3ad + -0x18d * 0xb + 0x1a5 * 0xd,
            -0x540 + 0x18 * 0x80 + -0x8 * 0xd8 + 0.56,
            -0x1cf2 + 0xe6b * -0x1 + -0x29 * -0x10f,
          ));
        break;
      case "wTrail":
      case "rwTrail": {
        if (!_0x1c1dfd) break;
        const _0x25bf84 = _0x242b2e === "setScalar";
        (this["setFromMatrixColumn"](_0x53dee0, {
          shape: "#ff6ef0",
          material: makeRibbonMaterial(
            _0x25bf84 ? "value" : "particles",
            _0x25bf84 ? _0xcaa61e : _0x1fc680,
            0xe46 + -0x1f * 0x103 + -0xaf * -0x19 + 0.92,
          ),
          size: _0x25bf84
            ? -0x2 * 0xb86 + 0x1 * -0x6e6 + 0x1 * 0x1e52
            : -0x1352 + -0x1c81 + 0x3029 * 0x1,
          duration: 0.46,
          lift: 0x16,
          beamFrom: _0x1c1dfd,
          beamTo: _0x53dee0,
          renderOrder: 0x8,
        }),
          this["setFromMatrixColumn"](_0x53dee0, {
            shape: "#ff6ef0",
            material: makeRibbonMaterial(
              _0x25bf84 ? "#d8fcff" : "ShaderMaterial",
              _0x25bf84 ? "#fff0ff" : "list",
              -0x25 * 0x85 + 0x22 * -0x3a + -0x1 * -0x1aed + 0.72,
            ),
            size: 0x8a,
            duration: 0.54,
            lift: 0x2c,
            beamFrom: _0x1c1dfd,
            beamTo: _0x53dee0,
            renderOrder: 0x6,
          }),
          this["add"](_0x1c1dfd, {
            shape:
              "\n            uniform float uTime, uMimic;\n            varying vec2 vUv;\n            void main() {\n                // uv.x = 0 at Denia, uv.x = 1 at tethered target\n                float x = vUv.x;\n                float sway = sin(x * 18.0 - uTime * 22.0) * 0.035 * sin(x * 3.14159);\n                float dy = abs(vUv.y - 0.5 + sway) * 2.0;\n\n                // Slightly sleeker near Denia, flaring smoothly into the galaxy orb on target (video 1:40!)\n                float widthProfile = mix(0.48, 1.0, smoothstep(0.0, 0.92, x));\n                float yNorm = dy / widthProfile;\n                if (yNorm > 1.0) discard;\n\n                float core = exp(-yNorm * yNorm * 16.0);\n                float mid = exp(-yNorm * yNorm * 4.2);\n                float outer = pow(1.0 - yNorm, 2.2);\n\n                // Flowing energy strands rushing from Denia toward target\n                float flow = 0.78 + 0.22 * sin(x * 26.0 - uTime * 28.0);\n                float strand = exp(-pow(abs(vUv.y - 0.5 - sin(x * 16.0 - uTime * 20.0) * 0.14 * widthProfile) * 18.0, 2.0));\n\n                float ends = smoothstep(0.0, 0.04, x) * smoothstep(1.0, 0.95, x);\n\n                vec3 cCore = vec3(1.0, 0.99, 1.0);\n                vec3 cPink = mix(vec3(1.0, 0.56, 0.92), vec3(0.92, 0.36, 1.0), uMimic);\n                vec3 cViolet = mix(vec3(0.68, 0.36, 1.0), vec3(0.50, 0.18, 1.0), uMimic);\n\n                vec3 col = cViolet * outer * 0.95\n                         + cPink * (mid * 1.15 + strand * 0.55) * flow\n                         + cCore * core * 1.6;\n\n                float alpha = clamp((outer * 0.65 + mid * 0.85 + core) * ends, 0.0, 1.0);\n                gl_FragColor = vec4(col, alpha);\n            }\n        ",
            texture: "3696536rCbyTM",
            color: _0x25bf84 ? "quaternion" : "#351d78",
            size: 0xb9,
            lift: 0x40,
            duration: 0.46,
            opacity: 0.72,
            grow: 0.34,
            blend: _0x8bf1ef_0x3d6cbb["visible"],
            fadeIn: 0x0,
          }));
        break;
      }
      case "place": {
        const _0x408cd9 = _0x5a6277 || 0x170f * 0x1 + 0x7 * 0xcf + -0x1bc8;
        (this["add"](_0x53dee0, {
          shape: "#2fe6d8",
          geometry: crystalDomeGeo,
          material: makeCrystalDomeMaterial(),
          size: _0x408cd9 * (0xd39 * 0x2 + -0x1cce + 0x2 * 0x12e + 0.76),
          duration: 0.54,
          lift: 0x4,
          aspect: 0x1,
          grow: 0.36,
          angle: angle,
          motion: (_0x59da16) => ({
            spin: _0x59da16 * (-0x883 + -0x1a42 + 0x3 * 0xb97 + 0.45),
          }),
          renderOrder: 0xa,
        }),
          this["setFromMatrixColumn"](_0x53dee0, {
            shape: "dome",
            material: makeCrystalGroundMaterial(),
            size: _0x408cd9 * (0x1ad9 + 0x782 + -0x2259 + 0.08000000000000007),
            duration: 0.58,
            lift: 0x5,
            grow: 0.1,
            angle: angle,
            renderOrder: 0x5,
          }),
          this["setFromMatrixColumn"](_0x53dee0, {
            shape: "#ffd166",
            color: "min",
            size: _0x408cd9 * (0x25cc + -0x10bb * -0x1 + -0x3687 + 0.88),
            duration: 0.42,
            opacity: 0.94,
            grow: 0.18,
            fadeIn: 0x0,
            lift: 0x9,
          }),
          this["setFromMatrixColumn"](_0x53dee0, {
            shape:
              "\n            uniform float uTime, uMimic;\n            varying vec2 vUv;\n            void main() {\n                // uv.x = 0 at Denia, uv.x = 1 at tethered target\n                float x = vUv.x;\n                float sway = sin(x * 18.0 - uTime * 22.0) * 0.035 * sin(x * 3.14159);\n                float dy = abs(vUv.y - 0.5 + sway) * 2.0;\n\n                // Slightly sleeker near Denia, flaring smoothly into the galaxy orb on target (video 1:40!)\n                float widthProfile = mix(0.48, 1.0, smoothstep(0.0, 0.92, x));\n                float yNorm = dy / widthProfile;\n                if (yNorm > 1.0) discard;\n\n                float core = exp(-yNorm * yNorm * 16.0);\n                float mid = exp(-yNorm * yNorm * 4.2);\n                float outer = pow(1.0 - yNorm, 2.2);\n\n                // Flowing energy strands rushing from Denia toward target\n                float flow = 0.78 + 0.22 * sin(x * 26.0 - uTime * 28.0);\n                float strand = exp(-pow(abs(vUv.y - 0.5 - sin(x * 16.0 - uTime * 20.0) * 0.14 * widthProfile) * 18.0, 2.0));\n\n                float ends = smoothstep(0.0, 0.04, x) * smoothstep(1.0, 0.95, x);\n\n                vec3 cCore = vec3(1.0, 0.99, 1.0);\n                vec3 cPink = mix(vec3(1.0, 0.56, 0.92), vec3(0.92, 0.36, 1.0), uMimic);\n                vec3 cViolet = mix(vec3(0.68, 0.36, 1.0), vec3(0.50, 0.18, 1.0), uMimic);\n\n                vec3 col = cViolet * outer * 0.95\n                         + cPink * (mid * 1.15 + strand * 0.55) * flow\n                         + cCore * core * 1.6;\n\n                float alpha = clamp((outer * 0.65 + mid * 0.85 + core) * ends, 0.0, 1.0);\n                gl_FragColor = vec4(col, alpha);\n            }\n        ",
            texture: "uProgress",
            color: "#c4f8ff",
            size:
              _0x408cd9 *
              (-0x1 * -0x11b2 + -0x1d02 * -0x1 + -0x2eb3 + 0.1499999999999999),
            lift: 0x38,
            duration: 0.28,
            opacity: 0.95,
            fadeIn: 0x0,
            grow: 0.2,
            renderOrder: 0xb,
          }),
          this["setFromMatrixColumn"](_0x53dee0, {
            shape: "sprite",
            texture: "#982078",
            color: _0x2a321e,
            size:
              _0x408cd9 *
              (0x2a * -0xb8 + -0x1f1a + 0x3d4b + 0.050000000000000044),
            lift: 0x3e,
            duration: 0.24,
            opacity: 0.95,
            fadeIn: 0x0,
            grow: 0.25,
            renderOrder: 0xc,
          }),
          this["rwTrail"](
            _0x53dee0,
            "RingGeometry",
            _0x408cd9 * (0x2195 + -0x6c2 + -0x1ad3 + 0.92),
            -0x16fa + 0x144f * 0x1 + 0x2ab + 0.5,
            0x268c + -0x259b + 0x4 * -0x3a,
            "Vector3",
            0xc8b + -0x22fa + 0x16a3,
          ));
        break;
      }
      case "rwImpact": {
        const _0x16544e = _0x5a6277 || 0x73 * 0xc + -0x1e * -0x4d + -0xf * 0xe6;
        (this["setFromMatrixColumn"](_0x53dee0, {
          shape: "dome",
          material: makeRwAoEMaterial(),
          size:
            _0x16544e *
            (-0x181f + 0x16 * 0xd1 + -0x62b * -0x1 + 0.16000000000000014),
          duration: 0.72,
          lift: 0x6,
          grow: 0.08,
          angle: angle,
          renderOrder: 0x5,
        }),
          this["setFromMatrixColumn"](_0x53dee0, {
            shape: "ground",
            texture: "#7e2eff",
            color: "3515553JBqkfb",
            size:
              _0x16544e * (0x25c8 + -0xb52 + -0x4 * 0x69d + 0.1200000000000001),
            duration: 0.62,
            opacity: 0.38,
            grow: 0.08,
            fadeIn: 0x0,
            lift: 0x8,
          }),
          this["setFromMatrixColumn"](_0x53dee0, {
            shape:
              "\n            uniform float uTime, uMimic;\n            varying vec2 vUv;\n            void main() {\n                // uv.x = 0 at Denia, uv.x = 1 at tethered target\n                float x = vUv.x;\n                float sway = sin(x * 18.0 - uTime * 22.0) * 0.035 * sin(x * 3.14159);\n                float dy = abs(vUv.y - 0.5 + sway) * 2.0;\n\n                // Slightly sleeker near Denia, flaring smoothly into the galaxy orb on target (video 1:40!)\n                float widthProfile = mix(0.48, 1.0, smoothstep(0.0, 0.92, x));\n                float yNorm = dy / widthProfile;\n                if (yNorm > 1.0) discard;\n\n                float core = exp(-yNorm * yNorm * 16.0);\n                float mid = exp(-yNorm * yNorm * 4.2);\n                float outer = pow(1.0 - yNorm, 2.2);\n\n                // Flowing energy strands rushing from Denia toward target\n                float flow = 0.78 + 0.22 * sin(x * 26.0 - uTime * 28.0);\n                float strand = exp(-pow(abs(vUv.y - 0.5 - sin(x * 16.0 - uTime * 20.0) * 0.14 * widthProfile) * 18.0, 2.0));\n\n                float ends = smoothstep(0.0, 0.04, x) * smoothstep(1.0, 0.95, x);\n\n                vec3 cCore = vec3(1.0, 0.99, 1.0);\n                vec3 cPink = mix(vec3(1.0, 0.56, 0.92), vec3(0.92, 0.36, 1.0), uMimic);\n                vec3 cViolet = mix(vec3(0.68, 0.36, 1.0), vec3(0.50, 0.18, 1.0), uMimic);\n\n                vec3 col = cViolet * outer * 0.95\n                         + cPink * (mid * 1.15 + strand * 0.55) * flow\n                         + cCore * core * 1.6;\n\n                float alpha = clamp((outer * 0.65 + mid * 0.85 + core) * ends, 0.0, 1.0);\n                gl_FragColor = vec4(col, alpha);\n            }\n        ",
            texture: "#8e22ff",
            color: "gameplay",
            size: _0x16544e * (-0x71b + -0x393 + 0xaae + 0.96),
            lift: 0x54,
            duration: 0.52,
            opacity: 0.88,
            fadeIn: 0x0,
            grow: 0.26,
            motion: (_0x557935) => ({
              x: Math["cos"](angle) * (-0x1 * -0x1f1 + -0x1af * 0x7 + 0xa02),
              y:
                Math["visibleTo"](angle) *
                (0x1 * -0x118d + 0x2 * -0x7bf + -0x2135 * -0x1),
            }),
          }),
          this["setFromMatrixColumn"](_0x53dee0, {
            shape:
              "\n            uniform float uTime, uMimic;\n            varying vec2 vUv;\n            void main() {\n                // uv.x = 0 at Denia, uv.x = 1 at tethered target\n                float x = vUv.x;\n                float sway = sin(x * 18.0 - uTime * 22.0) * 0.035 * sin(x * 3.14159);\n                float dy = abs(vUv.y - 0.5 + sway) * 2.0;\n\n                // Slightly sleeker near Denia, flaring smoothly into the galaxy orb on target (video 1:40!)\n                float widthProfile = mix(0.48, 1.0, smoothstep(0.0, 0.92, x));\n                float yNorm = dy / widthProfile;\n                if (yNorm > 1.0) discard;\n\n                float core = exp(-yNorm * yNorm * 16.0);\n                float mid = exp(-yNorm * yNorm * 4.2);\n                float outer = pow(1.0 - yNorm, 2.2);\n\n                // Flowing energy strands rushing from Denia toward target\n                float flow = 0.78 + 0.22 * sin(x * 26.0 - uTime * 28.0);\n                float strand = exp(-pow(abs(vUv.y - 0.5 - sin(x * 16.0 - uTime * 20.0) * 0.14 * widthProfile) * 18.0, 2.0));\n\n                float ends = smoothstep(0.0, 0.04, x) * smoothstep(1.0, 0.95, x);\n\n                vec3 cCore = vec3(1.0, 0.99, 1.0);\n                vec3 cPink = mix(vec3(1.0, 0.56, 0.92), vec3(0.92, 0.36, 1.0), uMimic);\n                vec3 cViolet = mix(vec3(0.68, 0.36, 1.0), vec3(0.50, 0.18, 1.0), uMimic);\n\n                vec3 col = cViolet * outer * 0.95\n                         + cPink * (mid * 1.15 + strand * 0.55) * flow\n                         + cCore * core * 1.6;\n\n                float alpha = clamp((outer * 0.65 + mid * 0.85 + core) * ends, 0.0, 1.0);\n                gl_FragColor = vec4(col, alpha);\n            }\n        ",
            texture: "3696536rCbyTM",
            color: "10BzTVGJ",
            size: _0x16544e * (-0xee4 + -0x14bb + 0x239f + 0.88),
            lift: 0x46,
            duration: 0.56,
            opacity: 0.66,
            fadeIn: 0x0,
            grow: 0.28,
            blend: _0x8bf1ef_0x3d6cbb["NormalBlending"],
            motion: (_0x4e36cb) => ({
              x: Math["Sprite"](angle) * (0xdc9 * 0x2 + 0x13e3 + -0x2f4b),
              y: Math["sin"](angle) * (-0x2013 + 0x1869 * -0x1 + 0x38a6),
            }),
          }),
          this["forEach"](
            _0x53dee0,
            "#ffc4ea",
            _0x16544e * (-0x1d * 0x117 + -0x241c + 0x43b7 + 0.92),
            -0x2a * 0x1 + -0x5d6 + 0x600 + 0.78,
            0x4d * 0x25 + -0x146d + 0x2a * 0x39,
          ),
          this["sparks"](
            _0x53dee0,
            "lastTime",
            _0x16544e * (0x9e0 + 0x19 * -0x135 + 0x144d + 0.76),
            -0x228a + -0x3c0 + 0x264a + 0.54,
            -0x18a0 + 0x216 * 0x10 + -0x1d * 0x4d,
            "#982078",
            -0x57 * 0x59 + 0xbd5 + -0x3 * -0x632,
          ));
        break;
      }
      case "wReturn":
      case "#452494": {
        const _0x59f6de = _0x242b2e === "rwReturn";
        (this["setFromMatrixColumn"](_0x53dee0, {
          shape: "#ffd166",
          color: _0x59f6de ? _0xcaa61e : _0x1b93ae,
          size: 0x8c,
          duration: 0.38,
          opacity: 0.9,
          fadeIn: 0x0,
          grow: 0.3,
        }),
          this["setFromMatrixColumn"](_0x53dee0, {
            shape:
              "\n            uniform float uTime, uMimic;\n            varying vec2 vUv;\n            void main() {\n                // uv.x = 0 at Denia, uv.x = 1 at tethered target\n                float x = vUv.x;\n                float sway = sin(x * 18.0 - uTime * 22.0) * 0.035 * sin(x * 3.14159);\n                float dy = abs(vUv.y - 0.5 + sway) * 2.0;\n\n                // Slightly sleeker near Denia, flaring smoothly into the galaxy orb on target (video 1:40!)\n                float widthProfile = mix(0.48, 1.0, smoothstep(0.0, 0.92, x));\n                float yNorm = dy / widthProfile;\n                if (yNorm > 1.0) discard;\n\n                float core = exp(-yNorm * yNorm * 16.0);\n                float mid = exp(-yNorm * yNorm * 4.2);\n                float outer = pow(1.0 - yNorm, 2.2);\n\n                // Flowing energy strands rushing from Denia toward target\n                float flow = 0.78 + 0.22 * sin(x * 26.0 - uTime * 28.0);\n                float strand = exp(-pow(abs(vUv.y - 0.5 - sin(x * 16.0 - uTime * 20.0) * 0.14 * widthProfile) * 18.0, 2.0));\n\n                float ends = smoothstep(0.0, 0.04, x) * smoothstep(1.0, 0.95, x);\n\n                vec3 cCore = vec3(1.0, 0.99, 1.0);\n                vec3 cPink = mix(vec3(1.0, 0.56, 0.92), vec3(0.92, 0.36, 1.0), uMimic);\n                vec3 cViolet = mix(vec3(0.68, 0.36, 1.0), vec3(0.50, 0.18, 1.0), uMimic);\n\n                vec3 col = cViolet * outer * 0.95\n                         + cPink * (mid * 1.15 + strand * 0.55) * flow\n                         + cCore * core * 1.6;\n\n                float alpha = clamp((outer * 0.65 + mid * 0.85 + core) * ends, 0.0, 1.0);\n                gl_FragColor = vec4(col, alpha);\n            }\n        ",
            texture: "star-flare",
            color: _0x59f6de ? _0x109757 : _0x1b93ae,
            size: 0xb9,
            lift: 0x58,
            duration: 0.34,
            fadeIn: 0x0,
            grow: 0.28,
          }),
          this["add"](_0x53dee0, {
            shape: "sprite",
            texture: "uProgress",
            color: _0x59f6de ? _0x464dfe : _0x1fc680,
            size: 0xaf,
            lift: 0x54,
            duration: 0.36,
            opacity: 0.72,
            fadeIn: 0x0,
          }),
          this["forEach"](
            _0x53dee0,
            _0x59f6de ? _0x109757 : _0x1b93ae,
            0x84b + 0x2091 + -0x285f,
            -0xfc2 + 0x6aa * -0x5 + 0x3114 * 0x1 + 0.52,
            -0x1873 + -0x722 + 0x1f9d * 0x1,
          ));
        break;
      }
      case "computeVertexNormals":
        (this["setFromMatrixColumn"](_0x53dee0, {
          shape:
            "\n            uniform float uTime, uMimic;\n            varying vec2 vUv;\n            void main() {\n                // uv.x = 0 at Denia, uv.x = 1 at tethered target\n                float x = vUv.x;\n                float sway = sin(x * 18.0 - uTime * 22.0) * 0.035 * sin(x * 3.14159);\n                float dy = abs(vUv.y - 0.5 + sway) * 2.0;\n\n                // Slightly sleeker near Denia, flaring smoothly into the galaxy orb on target (video 1:40!)\n                float widthProfile = mix(0.48, 1.0, smoothstep(0.0, 0.92, x));\n                float yNorm = dy / widthProfile;\n                if (yNorm > 1.0) discard;\n\n                float core = exp(-yNorm * yNorm * 16.0);\n                float mid = exp(-yNorm * yNorm * 4.2);\n                float outer = pow(1.0 - yNorm, 2.2);\n\n                // Flowing energy strands rushing from Denia toward target\n                float flow = 0.78 + 0.22 * sin(x * 26.0 - uTime * 28.0);\n                float strand = exp(-pow(abs(vUv.y - 0.5 - sin(x * 16.0 - uTime * 20.0) * 0.14 * widthProfile) * 18.0, 2.0));\n\n                float ends = smoothstep(0.0, 0.04, x) * smoothstep(1.0, 0.95, x);\n\n                vec3 cCore = vec3(1.0, 0.99, 1.0);\n                vec3 cPink = mix(vec3(1.0, 0.56, 0.92), vec3(0.92, 0.36, 1.0), uMimic);\n                vec3 cViolet = mix(vec3(0.68, 0.36, 1.0), vec3(0.50, 0.18, 1.0), uMimic);\n\n                vec3 col = cViolet * outer * 0.95\n                         + cPink * (mid * 1.15 + strand * 0.55) * flow\n                         + cCore * core * 1.6;\n\n                float alpha = clamp((outer * 0.65 + mid * 0.85 + core) * ends, 0.0, 1.0);\n                gl_FragColor = vec4(col, alpha);\n            }\n        ",
          texture: "#982078",
          color: _0x1b93ae,
          size: 0x78,
          lift: 0x5c,
          duration: 0.22,
          angle: angle,
          fadeIn: 0x0,
          motion: (_0x36790d) => ({
            spin: _0x36790d * (0x1d * 0x134 + -0x221b + 0x1c * -0x7),
          }),
        }),
          this["setFromMatrixColumn"](_0x53dee0, {
            shape:
              "\n            uniform float uTime, uMimic;\n            varying vec2 vUv;\n            void main() {\n                // uv.x = 0 at Denia, uv.x = 1 at tethered target\n                float x = vUv.x;\n                float sway = sin(x * 18.0 - uTime * 22.0) * 0.035 * sin(x * 3.14159);\n                float dy = abs(vUv.y - 0.5 + sway) * 2.0;\n\n                // Slightly sleeker near Denia, flaring smoothly into the galaxy orb on target (video 1:40!)\n                float widthProfile = mix(0.48, 1.0, smoothstep(0.0, 0.92, x));\n                float yNorm = dy / widthProfile;\n                if (yNorm > 1.0) discard;\n\n                float core = exp(-yNorm * yNorm * 16.0);\n                float mid = exp(-yNorm * yNorm * 4.2);\n                float outer = pow(1.0 - yNorm, 2.2);\n\n                // Flowing energy strands rushing from Denia toward target\n                float flow = 0.78 + 0.22 * sin(x * 26.0 - uTime * 28.0);\n                float strand = exp(-pow(abs(vUv.y - 0.5 - sin(x * 16.0 - uTime * 20.0) * 0.14 * widthProfile) * 18.0, 2.0));\n\n                float ends = smoothstep(0.0, 0.04, x) * smoothstep(1.0, 0.95, x);\n\n                vec3 cCore = vec3(1.0, 0.99, 1.0);\n                vec3 cPink = mix(vec3(1.0, 0.56, 0.92), vec3(0.92, 0.36, 1.0), uMimic);\n                vec3 cViolet = mix(vec3(0.68, 0.36, 1.0), vec3(0.50, 0.18, 1.0), uMimic);\n\n                vec3 col = cViolet * outer * 0.95\n                         + cPink * (mid * 1.15 + strand * 0.55) * flow\n                         + cCore * core * 1.6;\n\n                float alpha = clamp((outer * 0.65 + mid * 0.85 + core) * ends, 0.0, 1.0);\n                gl_FragColor = vec4(col, alpha);\n            }\n        ",
            texture: "uProgress",
            color: _0x1fc680,
            size: 0x69,
            lift: 0x5a,
            duration: 0.2,
            opacity: 0.7,
            fadeIn: 0x0,
          }));
        break;
      case "reCast":
        (this["setFromMatrixColumn"](_0x53dee0, {
          shape: "dome",
          material: makeCrescentSlashMaterial(!![]),
          size: 0x1b8,
          duration: 0.44,
          lift: 0x4c,
          angle: angle,
          renderOrder: 0xa,
        }),
          this["setFromMatrixColumn"](_0x53dee0, {
            shape: "sprite",
            texture: "star-flare",
            color: "glow",
            size: 0x91,
            lift: 0x5c,
            duration: 0.28,
            fadeIn: 0x0,
          }));
        break;
      case "eHit":
      case "petal":
        (this["setFromMatrixColumn"](_0x53dee0, {
          shape:
            "\n            uniform float uTime, uMimic;\n            varying vec2 vUv;\n            void main() {\n                // uv.x = 0 at Denia, uv.x = 1 at tethered target\n                float x = vUv.x;\n                float sway = sin(x * 18.0 - uTime * 22.0) * 0.035 * sin(x * 3.14159);\n                float dy = abs(vUv.y - 0.5 + sway) * 2.0;\n\n                // Slightly sleeker near Denia, flaring smoothly into the galaxy orb on target (video 1:40!)\n                float widthProfile = mix(0.48, 1.0, smoothstep(0.0, 0.92, x));\n                float yNorm = dy / widthProfile;\n                if (yNorm > 1.0) discard;\n\n                float core = exp(-yNorm * yNorm * 16.0);\n                float mid = exp(-yNorm * yNorm * 4.2);\n                float outer = pow(1.0 - yNorm, 2.2);\n\n                // Flowing energy strands rushing from Denia toward target\n                float flow = 0.78 + 0.22 * sin(x * 26.0 - uTime * 28.0);\n                float strand = exp(-pow(abs(vUv.y - 0.5 - sin(x * 16.0 - uTime * 20.0) * 0.14 * widthProfile) * 18.0, 2.0));\n\n                float ends = smoothstep(0.0, 0.04, x) * smoothstep(1.0, 0.95, x);\n\n                vec3 cCore = vec3(1.0, 0.99, 1.0);\n                vec3 cPink = mix(vec3(1.0, 0.56, 0.92), vec3(0.92, 0.36, 1.0), uMimic);\n                vec3 cViolet = mix(vec3(0.68, 0.36, 1.0), vec3(0.50, 0.18, 1.0), uMimic);\n\n                vec3 col = cViolet * outer * 0.95\n                         + cPink * (mid * 1.15 + strand * 0.55) * flow\n                         + cCore * core * 1.6;\n\n                float alpha = clamp((outer * 0.65 + mid * 0.85 + core) * ends, 0.0, 1.0);\n                gl_FragColor = vec4(col, alpha);\n            }\n        ",
          texture: "#982078",
          color: _0x1b93ae,
          size: 0x9b,
          lift: 0x6a,
          duration: 0.26,
          fadeIn: 0x0,
          grow: 0.22,
        }),
          this["rwTrail"](
            _0x53dee0,
            _0x242b2e === "petal" ? _0x109757 : _0x1b93ae,
            0x2 * -0x8f9 + -0x602 * -0x4 + 0x2df * -0x2,
            -0x3 * 0x233 + 0x3ea + 0x2af + 0.36,
            -0x21fc + -0x11be + -0x33bf * -0x1,
            "Vector3",
            -0x1f09 * 0x1 + 0x1577 + 0x60 * 0x1a,
          ));
        break;
      case "boundingSphere":
      case "attributes": {
        const _0x4b41e6 = _0x242b2e === "attributes";
        (this["setFromMatrixColumn"](_0x53dee0, {
          shape: "dome",
          material: makeRootRuneMaterial(_0x4b41e6),
          size: 0xdc,
          duration: _0x56e1d3 || 0x1 * 0x452 + 0x251c + -0x296d + 0.5,
          lift: 0x8,
          renderOrder: 0x6,
        }),
          this["setFromMatrixColumn"](_0x53dee0, {
            shape:
              "\n            uniform float uTime, uMimic;\n            varying vec2 vUv;\n            void main() {\n                // uv.x = 0 at Denia, uv.x = 1 at tethered target\n                float x = vUv.x;\n                float sway = sin(x * 18.0 - uTime * 22.0) * 0.035 * sin(x * 3.14159);\n                float dy = abs(vUv.y - 0.5 + sway) * 2.0;\n\n                // Slightly sleeker near Denia, flaring smoothly into the galaxy orb on target (video 1:40!)\n                float widthProfile = mix(0.48, 1.0, smoothstep(0.0, 0.92, x));\n                float yNorm = dy / widthProfile;\n                if (yNorm > 1.0) discard;\n\n                float core = exp(-yNorm * yNorm * 16.0);\n                float mid = exp(-yNorm * yNorm * 4.2);\n                float outer = pow(1.0 - yNorm, 2.2);\n\n                // Flowing energy strands rushing from Denia toward target\n                float flow = 0.78 + 0.22 * sin(x * 26.0 - uTime * 28.0);\n                float strand = exp(-pow(abs(vUv.y - 0.5 - sin(x * 16.0 - uTime * 20.0) * 0.14 * widthProfile) * 18.0, 2.0));\n\n                float ends = smoothstep(0.0, 0.04, x) * smoothstep(1.0, 0.95, x);\n\n                vec3 cCore = vec3(1.0, 0.99, 1.0);\n                vec3 cPink = mix(vec3(1.0, 0.56, 0.92), vec3(0.92, 0.36, 1.0), uMimic);\n                vec3 cViolet = mix(vec3(0.68, 0.36, 1.0), vec3(0.50, 0.18, 1.0), uMimic);\n\n                vec3 col = cViolet * outer * 0.95\n                         + cPink * (mid * 1.15 + strand * 0.55) * flow\n                         + cCore * core * 1.6;\n\n                float alpha = clamp((outer * 0.65 + mid * 0.85 + core) * ends, 0.0, 1.0);\n                gl_FragColor = vec4(col, alpha);\n            }\n        ",
            material: makeStarburstMaterial(
              "#1d0d42",
              _0x4b41e6 ? "max" : "rqDetonate",
              _0x4b41e6 ? "addScaledVector" : "#4a28d8",
            ),
            size: 0xf0,
            lift: 0x60,
            duration: 0.38,
            grow: 0.28,
            renderOrder: 0xb,
          }),
          this["sparks"](
            _0x53dee0,
            _0x4b41e6 ? _0x109757 : _0x1b93ae,
            0x248e * -0x1 + 0x1d * -0x134 + 0xe * 0x523,
            0x14c0 + -0x138 * 0x2 + -0x1250 + 0.48,
            0x2f * 0x5e + 0x31 * -0x1b + -0xc0f,
            "#982078",
            0x6ad * 0x1 + -0x2e * -0xca + 0x9 * -0x4c1,
          ));
        break;
      }
      case "reHit":
        (this["setFromMatrixColumn"](_0x53dee0, {
          shape:
            "\n            uniform float uTime, uMimic;\n            varying vec2 vUv;\n            void main() {\n                // uv.x = 0 at Denia, uv.x = 1 at tethered target\n                float x = vUv.x;\n                float sway = sin(x * 18.0 - uTime * 22.0) * 0.035 * sin(x * 3.14159);\n                float dy = abs(vUv.y - 0.5 + sway) * 2.0;\n\n                // Slightly sleeker near Denia, flaring smoothly into the galaxy orb on target (video 1:40!)\n                float widthProfile = mix(0.48, 1.0, smoothstep(0.0, 0.92, x));\n                float yNorm = dy / widthProfile;\n                if (yNorm > 1.0) discard;\n\n                float core = exp(-yNorm * yNorm * 16.0);\n                float mid = exp(-yNorm * yNorm * 4.2);\n                float outer = pow(1.0 - yNorm, 2.2);\n\n                // Flowing energy strands rushing from Denia toward target\n                float flow = 0.78 + 0.22 * sin(x * 26.0 - uTime * 28.0);\n                float strand = exp(-pow(abs(vUv.y - 0.5 - sin(x * 16.0 - uTime * 20.0) * 0.14 * widthProfile) * 18.0, 2.0));\n\n                float ends = smoothstep(0.0, 0.04, x) * smoothstep(1.0, 0.95, x);\n\n                vec3 cCore = vec3(1.0, 0.99, 1.0);\n                vec3 cPink = mix(vec3(1.0, 0.56, 0.92), vec3(0.92, 0.36, 1.0), uMimic);\n                vec3 cViolet = mix(vec3(0.68, 0.36, 1.0), vec3(0.50, 0.18, 1.0), uMimic);\n\n                vec3 col = cViolet * outer * 0.95\n                         + cPink * (mid * 1.15 + strand * 0.55) * flow\n                         + cCore * core * 1.6;\n\n                float alpha = clamp((outer * 0.65 + mid * 0.85 + core) * ends, 0.0, 1.0);\n                gl_FragColor = vec4(col, alpha);\n            }\n        ",
          texture: "3696536rCbyTM",
          color: "rotation",
          size: 0x136,
          lift: 0x48,
          duration: 0.68,
          opacity: 0.88,
          grow: 0.38,
          blend: _0x8bf1ef_0x3d6cbb["NormalBlending"],
          fadeIn: 0x0,
        }),
          this["add"](_0x53dee0, {
            shape: "sprite",
            texture: "#8e22ff",
            color: _0x464dfe,
            size: 0x10e,
            lift: 0x54,
            duration: 0.56,
            opacity: 0.92,
            grow: 0.42,
            fadeIn: 0x0,
          }),
          this["setFromMatrixColumn"](_0x53dee0, {
            shape: "dome",
            texture: "rw-ring",
            color: "#4c5eff",
            size: 0xff,
            duration: 0.64,
            opacity: 0.66,
            fadeIn: 0x0,
            grow: 0.18,
          }),
          this["forEach"](
            _0x53dee0,
            "setDrawRange",
            -0x1d15 * 0x1 + 0x4 * -0x62d + 0x3664,
            0x4f * 0x9 + 0x1 * -0xbf5 + 0xeb * 0xa + 0.65,
            0x26 * 0xfb + -0x7 * -0x1d9 + -0x3227,
          ));
        break;
      case "pTrigger":
        (this["add"](_0x53dee0, {
          shape:
            "\n            uniform float uTime, uMimic;\n            varying vec2 vUv;\n            void main() {\n                // uv.x = 0 at Denia, uv.x = 1 at tethered target\n                float x = vUv.x;\n                float sway = sin(x * 18.0 - uTime * 22.0) * 0.035 * sin(x * 3.14159);\n                float dy = abs(vUv.y - 0.5 + sway) * 2.0;\n\n                // Slightly sleeker near Denia, flaring smoothly into the galaxy orb on target (video 1:40!)\n                float widthProfile = mix(0.48, 1.0, smoothstep(0.0, 0.92, x));\n                float yNorm = dy / widthProfile;\n                if (yNorm > 1.0) discard;\n\n                float core = exp(-yNorm * yNorm * 16.0);\n                float mid = exp(-yNorm * yNorm * 4.2);\n                float outer = pow(1.0 - yNorm, 2.2);\n\n                // Flowing energy strands rushing from Denia toward target\n                float flow = 0.78 + 0.22 * sin(x * 26.0 - uTime * 28.0);\n                float strand = exp(-pow(abs(vUv.y - 0.5 - sin(x * 16.0 - uTime * 20.0) * 0.14 * widthProfile) * 18.0, 2.0));\n\n                float ends = smoothstep(0.0, 0.04, x) * smoothstep(1.0, 0.95, x);\n\n                vec3 cCore = vec3(1.0, 0.99, 1.0);\n                vec3 cPink = mix(vec3(1.0, 0.56, 0.92), vec3(0.92, 0.36, 1.0), uMimic);\n                vec3 cViolet = mix(vec3(0.68, 0.36, 1.0), vec3(0.50, 0.18, 1.0), uMimic);\n\n                vec3 col = cViolet * outer * 0.95\n                         + cPink * (mid * 1.15 + strand * 0.55) * flow\n                         + cCore * core * 1.6;\n\n                float alpha = clamp((outer * 0.65 + mid * 0.85 + core) * ends, 0.0, 1.0);\n                gl_FragColor = vec4(col, alpha);\n            }\n        ",
          texture: "p-smoke",
          color: "Sphere",
          size: 0xff,
          lift: 0x44,
          duration: 0.52,
          opacity: 0.84,
          grow: 0.35,
          blend: _0x8bf1ef_0x3d6cbb["NormalBlending"],
          fadeIn: 0x0,
        }),
          this["forEach"](
            _0x53dee0,
            _0x109757,
            -0x36 * 0x6d + 0x26cf * -0x1 + -0xd * -0x4cb,
            -0x1 * -0x7f9 + -0x1 * -0x23b + -0x2 * 0x51a + 0.55,
            0x1c * -0xf8 + -0x1 * -0x9ad + 0x117b,
          ));
        break;
      case "recall":
        (this["setFromMatrixColumn"](_0x53dee0, {
          shape: "#ffd166",
          color: "color",
          size: 0x9b,
          duration: _0x56e1d3,
          opacity: 0.92,
          fadeIn: 0.05,
          fadeOut: 0.08,
        }),
          this["setFromMatrixColumn"](_0x53dee0, {
            shape: "ground",
            texture: "glow",
            color: "next",
            size: 0x118,
            duration: _0x56e1d3,
            opacity: 0.36,
            fadeIn: 0.08,
            motion: (_0x360e88) => ({
              spin: _0x360e88 * (0x1065 + 0xfe5 + 0xf * -0x227 + 0.5),
            }),
          }));
        break;
    }
  }
  [_0x8bf1ef_0x1d2217(0x1ce)]() {
    const _0x446556 = _0x8bf1ef_0x1d2217;
    ((this["list"] = this["list"]["#ffc2e8"]((_0x19e653) => {
      const _0x363a23 = _0x446556,
        _0x25ca97 = (Game["#44cfff"] - _0x19e653["t0"]) / _0x19e653["#eed27a"];
      if (_0x25ca97 >= -0x2af + 0x169b + 0x1 * -0x13eb)
        return (
          _0x19e653["#6b1c5a"]["SRGBColorSpace"](),
          _0x19e653["#6b1c5a"]["uniforms"]["PointsMaterial"](),
          ![]
        );
      if (_0x25ca97 >= 0x4 * 0x91d + -0x955 * -0x1 + -0xf43 * 0x3)
        this["beam"](_0x19e653, _0x25ca97);
      return !![];
    })),
      (this["live"] = this["#ffe168"]["#ffc2e8"]((_0x5a495f) => {
        const _0x6f758f = _0x446556;
        if (
          _0x5a495f[
            "\n            attribute vec3 aBary;\n            attribute float aSeed;\n            varying vec3 vNormalDir;\n            varying vec3 vLocalPos;\n            varying vec3 vBary;\n            varying float vSeed;\n            void main() {\n                vNormalDir = normalize(normal);\n                vLocalPos = position;\n                vBary = aBary;\n                vSeed = aSeed;\n                gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);\n            }\n        "
          ]
        )
          return ![];
        return (
          _0x5a495f["get"](),
          !_0x5a495f[
            "\n            attribute vec3 aBary;\n            attribute float aSeed;\n            varying vec3 vNormalDir;\n            varying vec3 vLocalPos;\n            varying vec3 vBary;\n            varying float vSeed;\n            void main() {\n                vNormalDir = normalize(normal);\n                vLocalPos = position;\n                vBary = aBary;\n                vSeed = aSeed;\n                gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);\n            }\n        "
          ]
        );
      })));
  }
  ["clear"]() {
    const _0x4572a8 = _0x8bf1ef_0x1d2217;
    for (const { mesh: _0x5c1344 } of this["#ffb0ff"]) {
      (_0x5c1344["removeFromParent"](),
        _0x5c1344["uniforms"]["PointsMaterial"]());
    }
    this["list"]["mesh"] = 0xff8 + -0x3 * 0xabd + 0x103f;
    for (const _0x357821 of this["live"]) {
      !_0x357821[
        "\n            attribute vec3 aBary;\n            attribute float aSeed;\n            varying vec3 vNormalDir;\n            varying vec3 vLocalPos;\n            varying vec3 vBary;\n            varying float vSeed;\n            void main() {\n                vNormalDir = normalize(normal);\n                vLocalPos = position;\n                vBary = aBary;\n                vSeed = aSeed;\n                gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);\n            }\n        "
      ] &&
        ((_0x357821[
          "\n            attribute vec3 aBary;\n            attribute float aSeed;\n            varying vec3 vNormalDir;\n            varying vec3 vLocalPos;\n            varying vec3 vBary;\n            varying float vSeed;\n            void main() {\n                vNormalDir = normalize(normal);\n                vLocalPos = position;\n                vBary = aBary;\n                vSeed = aSeed;\n                gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);\n            }\n        "
        ] = !![]),
        _0x357821["normalize"]?.());
    }
    this["#ffe168"]["length"] = -0xbd1 + -0x11ab + 0x1d7c;
  }
}
