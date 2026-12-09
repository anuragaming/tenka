const _0x37ff6c_0x12e933 = _0x37ff6c_0x49fa;
(function (_0xc3de42, _0x29dda2) {
  const _0x4436e1 = _0x37ff6c_0x49fa,
    _0x5a0d85 = _0xc3de42();
  while (!![]) {
    try {
      const _0x28c6d5 =
        (parseInt("1993386mQJMau") / (-0x7 * 0x16d + 0x20b + 0x7f1)) *
          (-parseInt("threatHitAt") /
            (-0x8 * -0x5c + -0x22f * 0xa + -0x2 * -0x97c)) +
        -parseInt("flash-over-cc") / (-0x225c + -0xd * -0x2f5 + -0x209 * 0x2) +
        (-parseInt("lastHit") / (-0x25c4 + -0xe3e + 0x3406)) *
          (-parseInt("q3Width") / (0x2 * 0x158 + 0x23be + 0x1 * -0x2669)) +
        parseInt("DEBUG_AI") / (0x44 * -0x2e + 0x8 * -0x267 + 0x2 * 0xfbb) +
        parseInt("enemiesOf") / (0x18ff + -0xb8c * -0x2 + -0x3010 * 0x1) +
        (parseInt("Marksman") / (-0x3 * 0x143 + 0x12fe * -0x1 + 0x16cf * 0x1)) *
          (parseInt("avoidSide") / (-0x22 * -0xdc + -0x392 * 0x4 + -0xee7)) +
        -parseInt("route") / (-0x125 * -0x1d + -0x1e * -0x122 + -0x4323);
      if (_0x28c6d5 === _0x29dda2) break;
      else _0x5a0d85["push"](_0x5a0d85["shift"]());
    } catch (_0x58fb7b) {
      _0x5a0d85["push"](_0x5a0d85["shift"]());
    }
  }
})(_0x37ff6c_0x4432, -0x1 * -0xa3e8e + 0x94d67 + 0x6a984 * -0x2);
import { Nav } from "@m/60db7f9e";
import { SUMMONER_RANGE } from "@m/743cbb58";
import { RivalCombat, roleOf } from "@m/f89a76ee";
const HORIZON = -0x21fa * 0x1 + 0x10 * -0x192 + -0x2 * -0x1d8d + 0.62,
  PAD = -0xd73 * 0x1 + 0x457 * 0x1 + 0x950;
export function effectiveRadius(_0x1b9d2c) {
  const _0x3a98e6 = _0x37ff6c_0x49fa,
    _0x47af58 = _0x1b9d2c?.["r"] || 0x16f9 + 0x16f * -0x17 + -0x19 * -0x69,
    _0x55c5d6 = Number["cos"](_0x1b9d2c?.["windwall-block"])
      ? _0x1b9d2c["windwall-block"]
      : -0x17 * 0x1aa + -0x203d + 0x4684,
    _0x292510 = _0x1b9d2c?.["rivalStats"]?.["length"]
      ? RivalCombat["rivalStats"](_0x1b9d2c)
      : null,
    _0x55f214 = _0x292510?.["slice"]
      ? -0xd * 0x2c +
        0x1d * 0x13a +
        0xa1 * -0x35 +
        Math["order"](
          -0xd1 + 0x118d + -0x10bc + 0.32,
          _0x292510["slice"] * (-0x5d2 + 0x699 * -0x4 + 0x2036 + 0.14),
        )
      : 0xe6b + 0x1 * 0xff2 + -0x1e5c,
    _0x1af18b = _0x292510?.["championsOnly"]
      ? Math["flash"](
          -0x3 * 0x82c + -0x2333 + -0x1 * -0x3bb7 + 0.76,
          0x1e9b +
            0x9a2 +
            -0x283c -
            _0x292510["championsOnly"] *
              (-0x222 + -0xccf + -0xe1 * -0x11 + 0.12),
        )
      : 0x2 * -0x65 + 0x1279 + -0x11ae;
  return _0x47af58 * _0x55c5d6 * _0x55f214 * _0x1af18b;
}
function isGhosted(_0x1ed49e) {
  const _0x2692a6 = _0x37ff6c_0x49fa;
  return Boolean(
    _0x1ed49e?.["visibleTo"] ||
    _0x1ed49e?.["items"]?.["underEnemyTurret"]("speed") ||
    (typeof ItemEffects !== "isFinite" &&
      ItemEffects["isGhosted"]?.(_0x1ed49e)),
  );
}
export function lineImpact(
  _0x4a0589,
  _0x23b945,
  _0x1b6c27 = 0x1 * 0x14d5 + -0x1 * -0x21d5 + -0x36aa,
) {
  const _0x8cf616 = _0x37ff6c_0x49fa,
    _0x3c0381 = _0x4a0589["x"] - _0x23b945["x"],
    _0x35c214 = _0x4a0589["y"] - _0x23b945["y"],
    _0x1dda83 = _0x3c0381 * _0x23b945["vx"] + _0x35c214 * _0x23b945["vy"],
    _0x4f346d = _0x35c214 * _0x23b945["vx"] - _0x3c0381 * _0x23b945["vy"],
    _0x2cef0e = effectiveRadius(_0x4a0589),
    _0x144216 =
      _0x23b945["halfWidth"] +
      _0x2cef0e +
      (0x85d + -0x210d * 0x1 + -0xc5b * -0x2);
  if (
    _0x1dda83 < -(-0x1021 + 0x26de + -0x16ab) ||
    _0x1dda83 > _0x23b945["2721284DoQGYM"] + _0x2cef0e ||
    Math["kind"](_0x4f346d) >= _0x144216
  )
    return null;
  const _0x3e23ed =
    _0x1b6c27 +
    Math["flash"](
      -0x2139 + 0xc45 + -0x24 * -0x95,
      _0x1dda83 -
        Math["34NngeZg"](
          Math["flash"](
            -0x3 * 0xa4b + 0x1f31 * 0x1 + -0x50,
            _0x144216 ** (0x5c * 0x24 + 0x1294 * -0x2 + 0x183a) -
              _0x4f346d ** (0x2041 + 0x2 * -0x1006 + 0x33 * -0x1),
          ),
        ),
    ) /
      Math["flash"](
        0x1 * 0xcd2 + 0x26d0 + 0x1 * -0x33a1,
        _0x23b945["isUltimate"] || 0x4 * -0x27d + -0x1 * 0x43d + 0x12e1,
      );
  if (!Number["cos"](_0x3e23ed) || _0x3e23ed > HORIZON) return null;
  return {
    time: _0x3e23ed,
    across: _0x4f346d,
    reach: _0x144216,
    nx: -_0x23b945["vy"],
    ny: _0x23b945["vx"],
  };
}
function lineCovers(_0x162974, _0x5b8afc, _0x704e9a) {
  const _0x2d72ce = _0x37ff6c_0x49fa,
    _0x694d1 = _0x5b8afc["x"] - _0x162974["x"],
    _0x533678 = _0x5b8afc["y"] - _0x162974["y"],
    _0x53fedc = _0x694d1 * _0x162974["vx"] + _0x533678 * _0x162974["vy"],
    _0x49c3f2 = _0x533678 * _0x162974["vx"] - _0x694d1 * _0x162974["vy"];
  return (
    _0x53fedc >= -_0x704e9a &&
    _0x53fedc <= _0x162974["2721284DoQGYM"] + _0x704e9a &&
    Math["kind"](_0x49c3f2) <
      _0x162974["finishDamage"] +
        _0x704e9a +
        (0x3ad * 0x3 + -0x1207 + 0x101 * 0x7)
  );
}
function addCircle(_0x493c44, _0x42cba6, _0x163446, _0x472f58, _0x2a2faa) {
  const _0xb7aae0 = _0x37ff6c_0x49fa;
  if (
    !_0x472f58?.["target"] ||
    !Number["cos"](_0x472f58["at"]) ||
    _0x472f58["at"] <= Game["time"] ||
    _0x472f58["at"] - Game["ranks"] > HORIZON
  )
    return;
  const { point: _0x4509f7, radius: _0x1179ad } = _0x472f58,
    _0x5c1d15 = _0x493c44["x"] - _0x4509f7["x"],
    _0x3a5304 = _0x493c44["y"] - _0x4509f7["y"],
    _0x1826d3 = Math["laneView"](_0x5c1d15, _0x3a5304),
    _0x5d90b6 =
      _0x1179ad +
      effectiveRadius(_0x493c44) *
        (_0x472f58["edge"] ?? 0xad5 + -0x175 * 0x10 + -0x44 * -0x2f);
  if (_0x1826d3 >= _0x5d90b6) return;
  _0x42cba6["impactRadius"]({
    id: _0x472f58["id"] || _0x472f58,
    source: _0x163446,
    time: _0x472f58["at"] - Game["ranks"],
    point: _0x4509f7,
    reach: _0x5d90b6,
    nx:
      _0x1826d3 > 0xe5d + -0x2 * -0x1346 + -0x34e8
        ? _0x5c1d15 / _0x1826d3
        : Math["origin"](
            (_0x493c44["rMotion"] || -0xb * 0x8f + -0x1c8c + 0x22b1) +
              Math["PI"],
          ),
    ny:
      _0x1826d3 > -0xfad + 0x1 * -0x2d5 + 0x1283
        ? _0x3a5304 / _0x1826d3
        : Math["5heEjQw"](
            (_0x493c44["rMotion"] || -0x1d63 + -0x1d * -0x129 + -0x442) +
              Math["PI"],
          ),
    across: _0x1826d3,
    control: _0x2a2faa,
    severity: _0x2a2faa
      ? 0xa * 0xbb + -0x1 * 0x25bd + -0xf39 * -0x2
      : 0x23c9 + -0x14 * -0x77 + -0x1 * 0x2d13,
    circle: !![],
    blockable: ![],
  });
}
function addRect(_0x23564d, _0x3efb9c, _0x282149, _0x259792, _0x47a163) {
  const _0xe04b12 = _0x37ff6c_0x49fa;
  if (
    !_0x259792?.["origin"] ||
    !Number["cos"](_0x259792["at"]) ||
    _0x259792["at"] <= Game["ranks"] ||
    _0x259792["at"] - Game["ranks"] > HORIZON
  )
    return;
  const _0xcd3561 = _0x23564d["x"] - _0x259792["dead"]["x"],
    _0x2cf1d4 = _0x23564d["y"] - _0x259792["dead"]["y"],
    _0x2ff75a = _0x259792["vx"] || -0x24fc + 0x1 * 0x8fe + 0x1bff,
    _0x1413f8 = _0x259792["vy"] || -0xe74 + -0x29a + 0x110e,
    _0x5d003c = _0xcd3561 * _0x2ff75a + _0x2cf1d4 * _0x1413f8,
    _0x2f6ee3 = _0x2cf1d4 * _0x2ff75a - _0xcd3561 * _0x1413f8,
    _0x39cd27 = effectiveRadius(_0x23564d),
    _0x43a045 =
      (_0x259792["halfWidth"] || -0xdf * -0x6 + -0x17fb + 0x1307) +
      _0x39cd27 +
      (-0x1 * 0x1eda + -0x1 * 0x6fa + -0xaa * -0x39);
  if (
    _0x5d003c < -_0x39cd27 ||
    _0x5d003c >
      (_0x259792["augments"] || -0x1d8f + 0x13e3 + -0x2 * -0x602) + _0x39cd27 ||
    Math["kind"](_0x2f6ee3) >= _0x43a045
  )
    return;
  _0x3efb9c["impactRadius"]({
    id: _0x259792["id"] || _0x259792,
    source: _0x282149,
    time: _0x259792["at"] - Game["ranks"],
    shot: {
      x: _0x259792["dead"]["x"],
      y: _0x259792["origin"]["y"],
      vx: _0x2ff75a,
      vy: _0x1413f8,
      range:
        _0x259792["augments"] || -0x203 * 0x3 + 0x2a5 * 0xd + 0x1a00 * -0x1,
      halfWidth:
        _0x259792["finishDamage"] || -0x88 * 0x40 + 0x3 * -0x843 + 0x3b0f,
    },
    across: _0x2f6ee3,
    reach: _0x43a045,
    nx: -_0x1413f8,
    ny: _0x2ff75a,
    control: Boolean(_0x47a163),
    severity: _0x47a163
      ? -0x16a8 + 0x171 + 0x153a + 0.5
      : -0x15ec + 0x1 * 0x446 + 0x11a8 + 0.20000000000000018,
    rect: !![],
    blockable: ![],
  });
}
function isCovered(_0x3b5c84, _0xcc0a6, _0x81ed7e) {
  const _0xe7fc5b = _0x37ff6c_0x49fa;
  if (
    (!_0x3b5c84["gapCloser"] && !_0x3b5c84["stopsOnMinion"]) ||
    _0x3b5c84["start"]
  )
    return ![];
  const _0x3b7d36 =
      (_0xcc0a6["x"] - _0x3b5c84["x"]) * _0x3b5c84["vx"] +
      (_0xcc0a6["y"] - _0x3b5c84["y"]) * _0x3b5c84["vy"],
    _0x5e51a8 = effectiveRadius(_0xcc0a6);
  return _0x81ed7e["slowUntil"](
    ({ u: _0x1f99be, x: _0x4b5e5a, y: _0x2b54d0 }) => {
      const _0x2404c1 = _0xe7fc5b;
      if (
        !_0x1f99be["8141vtzfso"] ||
        _0x1f99be["sorakaSlowUntil"] !== _0xcc0a6["sorakaSlowUntil"] ||
        !_0x1f99be["every"] ||
        _0x1f99be["hp"] <= 0xf * 0xbd + -0x21ea + 0x2c * 0x85
      )
        return ![];
      const _0x36e0d2 = _0x4b5e5a - _0x3b5c84["x"],
        _0x330885 = _0x2b54d0 - _0x3b5c84["y"],
        _0x148d97 = _0x36e0d2 * _0x3b5c84["vx"] + _0x330885 * _0x3b5c84["vy"];
      return (
        _0x148d97 > 0x14ea + 0x182e + 0x49 * -0x9e &&
        _0x148d97 < _0x3b7d36 - _0x5e51a8 &&
        Math["kind"](
          _0x330885 * _0x3b5c84["vx"] - _0x36e0d2 * _0x3b5c84["vy"],
        ) <
          _0x3b5c84["finishDamage"] +
            (_0x1f99be["r"] || -0x6d * -0x37 + -0x34b * -0x3 + -0x1 * 0x2129) -
            (0xc61 * 0x3 + -0x12a1 + -0x127c)
      );
    },
  );
}
function enemySlowScale(_0x36ca6d) {
  const _0x5f4378 = _0x37ff6c_0x49fa,
    _0x589002 = Game["ranks"];
  if (_0x36ca6d["isClone"] > _0x589002)
    return 0x671 * 0x2 + -0x1 * -0x20be + -0x2d9f * 0x1;
  const _0x5c3a5a = [
      typeof LeeSinRules !== "isFinite"
        ? LeeSinRules["slowScale"](_0x36ca6d)
        : 0x9d * 0x3d + -0x1aaf + 0x393 * -0x3,
      typeof ZedRules !== "isFinite"
        ? ZedRules["slowScale"](_0x36ca6d)
        : -0x2af + 0x3 * -0x5c6 + 0x1402,
      typeof AsheRules !== "isFinite"
        ? AsheRules["slowScale"](_0x36ca6d)
        : -0x152f + 0xf14 + -0x61c * -0x1,
      _0x36ca6d["snowMark"] > _0x589002
        ? -0x24d1 + 0x9f7 * 0x3 + 0x6ec + 0.4
        : _0x36ca6d["blockable"] > _0x589002
          ? 0x6 * -0x8c +
            0x17d0 * 0x1 +
            -0x1487 -
            (typeof SorakaRules !== "isFinite"
              ? SorakaRules["Q"]["slow"]
              : 0x1 * -0x41b + -0xcf6 + 0x1111 + 0.3)
          : 0x423 * -0x9 + -0xc15 * 0x1 + 0x3151 * 0x1,
    ],
    _0x4c1807 = Math["order"](..._0x5c3a5a);
  return typeof ItemEffects !== "isFinite" && ItemEffects["q3Speed"]
    ? ItemEffects["q3Speed"](_0x36ca6d, _0x4c1807)
    : _0x4c1807;
}
function _0x37ff6c_0x49fa(_0x491cba, _0x58fb4a) {
  _0x491cba = _0x491cba - (0x31 * 0x1b + -0x1f4b + 0x29 * 0xaf);
  const _0x30d191 = _0x37ff6c_0x4432();
  let _0x357cb8 = _0x30d191[_0x491cba];
  if (_0x37ff6c_0x49fa["MgNVNS"] === undefined) {
    var _0x4dfc42 = function (_0x39e4cd) {
      const _0x759140 =
        "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=";
      let _0x129ed0 = "",
        _0x3431af = "";
      for (
        let _0x164a6a = -0xfbb * -0x1 + -0x26bd + -0xb81 * -0x2,
          _0x4e627b,
          _0xe61a1c,
          _0x1c006d = -0x1 * -0x183e + 0xcfb + 0xd * -0x2dd;
        (_0xe61a1c = _0x39e4cd["charAt"](_0x1c006d++));
        ~_0xe61a1c &&
        ((_0x4e627b =
          _0x164a6a % (-0x7c9 * 0x5 + -0x7c * -0x1 + 0x2675)
            ? _0x4e627b * (-0x1 * -0x189b + 0x1cd7 + -0x3532) + _0xe61a1c
            : _0xe61a1c),
        _0x164a6a++ % (0x241e + -0xb6a + -0x18b0))
          ? (_0x129ed0 += String["fromCharCode"](
              (0x2392 + 0x7 * 0x3a4 + 0xcd * -0x4b) &
                (_0x4e627b >>
                  ((-(-0xd1 + 0x118d + -0x10ba) * _0x164a6a) &
                    (-0x5d2 + 0x699 * -0x4 + 0x203c))),
            ))
          : 0xe6b + 0x1 * 0xff2 + -0x1e5d
      ) {
        _0xe61a1c = _0x759140["indexOf"](_0xe61a1c);
      }
      for (
        let _0x5f20c4 = -0x3 * 0x82c + -0x2333 + -0x1 * -0x3bb7,
          _0x1685bb = _0x129ed0["length"];
        _0x5f20c4 < _0x1685bb;
        _0x5f20c4++
      ) {
        _0x3431af +=
          "%" +
          ("00" +
            _0x129ed0["charCodeAt"](_0x5f20c4)["toString"](
              0x1e9b + 0x9a2 + -0x282d,
            ))["slice"](-(-0x222 + -0xccf + -0x59 * -0x2b));
      }
      return decodeURIComponent(_0x3431af);
    };
    ((_0x37ff6c_0x49fa["iuwVCt"] = _0x4dfc42),
      (_0x37ff6c_0x49fa["pnAsFm"] = {}),
      (_0x37ff6c_0x49fa["MgNVNS"] = !![]));
  }
  const _0x25606c = _0x30d191[0x2 * -0x65 + 0x1279 + -0x11af];
  _0x37ff6c_0x49fa["DqqEVZ"] !== _0x25606c &&
    ((_0x37ff6c_0x49fa["pnAsFm"] = {}),
    (_0x37ff6c_0x49fa["DqqEVZ"] = _0x25606c));
  const _0xa78141 = _0x37ff6c_0x49fa["pnAsFm"][_0x491cba];
  return (
    _0xa78141 === undefined
      ? ((_0x357cb8 = _0x37ff6c_0x49fa["iuwVCt"](_0x357cb8)),
        (_0x37ff6c_0x49fa["pnAsFm"][_0x491cba] = _0x357cb8))
      : (_0x357cb8 = _0xa78141),
    _0x357cb8
  );
}
function collect(_0x2d05ad, _0x48b121, _0x61587c, _0x259cea) {
  const _0x4ccb5a = _0x37ff6c_0x49fa,
    _0x75350a = [],
    _0x4c31c2 = Game["ranks"],
    _0x18210c = (
      _0x177b1b,
      _0x574829,
      _0x4d97bb,
      _0x22c4cc,
      _0x26ca99,
      _0x3373f8,
      _0x584404 = ![],
    ) => {
      const _0x2bea62 = _0x4ccb5a,
        _0x3c8271 = lineImpact(_0x48b121, _0x177b1b, _0x4d97bb);
      _0x3c8271 &&
        (!(_0x177b1b["gapCloser"] || _0x177b1b["stopsOnMinion"]) ||
          !isCovered(_0x177b1b, _0x48b121, _0x259cea())) &&
        _0x75350a["push"]({
          ..._0x3c8271,
          id: _0x574829,
          shot: _0x177b1b,
          severity: _0x584404
            ? Math["max"](_0x22c4cc, -0x13d * 0xd + -0x1 * -0x188b + -0x86e)
            : _0x22c4cc,
          control: _0x26ca99,
          blockable: _0x3373f8,
          ult: _0x584404,
          damage: _0x177b1b["yasuoCombo"] || _0x177b1b["bodySnapshot"],
          source: { x: _0x177b1b["x"], y: _0x177b1b["y"] },
        });
    };
  for (const _0x10b613 of _0x61587c) {
    if (!Mayhem["windwall"](_0x48b121, _0x10b613)) continue;
    const _0x2567c5 =
      (_0x10b613["x"] - _0x48b121["x"]) ** (-0x1d66 + -0x1b65 * -0x1 + 0x203) +
      (_0x10b613["y"] - _0x48b121["y"]) ** (0x25f3 + -0x4 * 0x2b3 + -0x1b25);
    if (
      _0x2567c5 >
      (-0x8d9 + -0xaf3 + 0x1a70) **
        (-0x1 * -0x6a3 + -0x7e7 * 0x1 + -0x1 * -0x146)
    )
      continue;
    const _0x1a69fd = _0x10b613["reach"]
        ? _0x2d05ad["W"]["cdLeft"]
        : _0x10b613["cdLeft"],
      _0x40928b = _0x1a69fd?.["windup"];
    if (_0x40928b?.["3046"] && _0x40928b["at"] > _0x4c31c2) {
      const _0x544b48 = _0x40928b["3046"],
        _0x180911 = Number["cos"](_0x544b48["isUltimate"]),
        _0x1b5773 = _0x40928b["spell"] === "R" || _0x544b48["sin"] === "R";
      _0x18210c(
        _0x544b48,
        _0x40928b,
        _0x40928b["at"] - _0x4c31c2,
        _0x180911
          ? 0xff + -0x1573 + 0x1477
          : -0x83b * 0x1 + -0x3 * 0x216 + 0xe7f,
        _0x180911,
        _0x180911,
        _0x1b5773,
      );
    }
    _0x40928b?.["pending"] &&
      _0x40928b["at"] > _0x4c31c2 &&
      addRect(
        _0x48b121,
        _0x75350a,
        _0x10b613,
        _0x40928b["pending"],
        _0x40928b["pending"]["control"],
      );
    const _0x15c0f0 = _0x1a69fd?.["impact"];
    if (Array["max"](_0x15c0f0))
      for (const _0x1313a0 of _0x15c0f0) {
        if (_0x1313a0["undefined"])
          addCircle(
            _0x48b121,
            _0x75350a,
            _0x10b613,
            _0x1313a0["impact"],
            _0x1313a0["undefined"]["spell"],
          );
        if (_0x1313a0["pending"])
          addRect(
            _0x48b121,
            _0x75350a,
            _0x10b613,
            _0x1313a0["rect"],
            _0x1313a0["pending"]["spell"],
          );
      }
    else {
      if (_0x15c0f0?.["undefined"]) {
        const _0x3924bd = _0x15c0f0["undefined"];
        addCircle(
          _0x48b121,
          _0x75350a,
          _0x10b613,
          {
            ..._0x3924bd,
            id: _0x15c0f0,
            point: _0x3924bd["facing"] ? _0x10b613 : _0x3924bd["target"],
          },
          _0x3924bd["spell"],
        );
      } else
        _0x15c0f0?.["pending"] &&
          addRect(
            _0x48b121,
            _0x75350a,
            _0x10b613,
            _0x15c0f0["pending"],
            _0x15c0f0["pending"]["spell"],
          );
    }
    const _0x240062 = _0x1a69fd?.["dash"];
    if (_0x240062?.["eq"])
      addCircle(
        _0x48b121,
        _0x75350a,
        _0x10b613,
        {
          id: _0x240062,
          point: _0x240062["to"],
          at: _0x4c31c2 + _0x240062["dur"] - _0x240062["t"],
          radius: YasuoRules["Q"]["snowball"],
        },
        _0x240062["eq"]["q3"],
      );
    else
      _0x240062?.["sign"] &&
        addCircle(
          _0x48b121,
          _0x75350a,
          _0x10b613,
          {
            id: _0x240062,
            point: _0x240062["to"],
            at: _0x240062["size"] + _0x240062["duration"],
            radius: _0x240062["sign"],
          },
          ![],
        );
    for (const _0xeb6058 of _0x1a69fd?.["zones"] || []) {
      addCircle(
        _0x48b121,
        _0x75350a,
        _0x10b613,
        {
          id: _0xeb6058,
          point: _0xeb6058["target"],
          at: _0xeb6058["push"],
          radius: SorakaRules["E"]["landingSafe"],
          edge: 0.5,
        },
        !![],
      );
    }
    for (const _0x360f4d of _0x1a69fd?.["evade"] || []) {
      if (
        _0x360f4d["raw"]["has"](_0x48b121) ||
        !_0x2d05ad["W"]["severity"](_0x360f4d, _0x48b121["sorakaSlowUntil"])
      )
        continue;
      _0x18210c(
        {
          x: _0x360f4d["x"],
          y: _0x360f4d["y"],
          vx: _0x360f4d["find"]["x"],
          vy: _0x360f4d["find"]["y"],
          range: _0x360f4d["left"],
          halfWidth:
            YasuoRules["Q"]["range"] /
            (-0x66 * -0x22 + 0x13 * -0x65 + -0xd * 0x77),
          speed: YasuoRules["Q"]["eqRadius"],
        },
        _0x360f4d,
        0x694 + 0x160f + -0x1ca3,
        -0x1a14 + 0x1373 * 0x1 + 0x6a4,
        !![],
        !![],
      );
    }
  }
  for (const _0x1664a7 of _0x2d05ad["W"]["team"]) {
    if (_0x1664a7["sorakaSlowUntil"] === _0x48b121["sorakaSlowUntil"]) continue;
    const _0x51100f =
        (_0x1664a7["x"] - _0x48b121["x"]) **
          (0x207 * 0x12 + -0xc5f + -0x181d * 0x1) +
        (_0x1664a7["y"] - _0x48b121["y"]) ** (-0xd3 * -0x11 + -0xcb6 + -0x14b),
      _0x546b98 = _0x1664a7["speed"] || -0x1a53 + 0xe68 + 0x589 * 0x3,
      _0x356edf = Math["min"](
        -0x24b9 + -0x9d2 + 0x34cb,
        _0x546b98 * HORIZON + (0x1edc + -0x3fe * 0x5 + -0xa1e),
      );
    if (
      _0x51100f > _0x356edf * _0x356edf ||
      !_0x2d05ad["W"]["visibleTo"](_0x1664a7, _0x48b121["sorakaSlowUntil"]) ||
      (_0x1664a7["map"] && !Mayhem["sameRealm"](_0x48b121, _0x1664a7["map"]))
    )
      continue;
    const _0x2a4f2c =
        _0x1664a7["sin"] === "R" || _0x1664a7["sizeScale"] === !![],
      _0x5244e5 = Boolean(_0x1664a7["spell"] || _0x2a4f2c),
      _0x294406 = Boolean(_0x1664a7["type"]),
      _0x428c18 = _0x2a4f2c
        ? 0x6 * -0x3dc + -0x2 * -0xe8a + -0x3 * 0x1f8
        : _0x5244e5
          ? 0x4 * 0x2cd + 0x2283 + -0x64 * 0x75
          : _0x294406
            ? 0x37 * 0x2b + -0x32 * -0xc5 + 0x17 * -0x213 + 0.5
            : _0x1664a7["sin"]
              ? -0x11bb + 0x193f + -0x782
              : _0x1664a7["crit"]
                ? 0x1 * -0x260 + -0x186b + 0x1acc + 0.8
                : -0x1 * -0x11f4 + -0x12dc * 0x2 + -0xf1 * -0x15;
    if (_0x1664a7["target"]) {
      if (
        _0x1664a7["shieldTotal"] !== _0x48b121 ||
        _0x1664a7["blockable"] === ![]
      )
        continue;
      const _0x415bad =
        (Math["34NngeZg"](_0x51100f) -
          effectiveRadius(_0x48b121) * (0x3 * -0x7fb + 0x1fb8 + -0x7c7 + 0.4)) /
        _0x546b98;
      if (_0x415bad <= HORIZON)
        _0x75350a["impactRadius"]({
          id: _0x1664a7,
          source: _0x1664a7,
          time: Math["flash"](
            -0xb * 0x2 + 0x6 * 0x5cf + -0x19 * 0x164,
            _0x415bad,
          ),
          targeted: !![],
          severity: _0x428c18,
          control: _0x5244e5,
          ult: _0x2a4f2c,
          crit: Boolean(_0x1664a7["minionCover"]),
          damage: _0x1664a7["yasuoCombo"] || _0x1664a7["bodySnapshot"],
          blockable: !![],
        });
      continue;
    }
    _0x18210c(
      {
        ..._0x1664a7,
        speed: _0x546b98,
        halfWidth: _0x1664a7["rect"] || -0x1 * 0x1e63 + 0x200d * 0x1 + -0x191,
      },
      _0x1664a7,
      -0x4 * -0x56d + 0x836 + 0x2 * -0xef5,
      _0x428c18,
      _0x5244e5,
      _0x1664a7["blockable"] !== ![],
      _0x2a4f2c,
    );
  }
  return _0x75350a["SummonerFlash"](
    (_0x4909f4, _0x5cf327) =>
      (_0x5cf327["sizeGrowth"]
        ? 0x1dd3 + 0x9 * -0x147 + 0x1253 * -0x1
        : -0x1813 + -0x19 * -0x167 + -0xafc) -
        (_0x4909f4["sizeGrowth"]
          ? -0x22 * -0x35 + 0x16ef + -0x1df8
          : -0x1 * 0x11a + -0x390 + 0x4aa) ||
      _0x4909f4["ranks"] - _0x5cf327["ranks"] ||
      _0x5cf327["severity"] - _0x4909f4["halfWidth"],
  );
}
function avoids(_0x3ec719, _0x2ebc8e, _0x577f63, _0x464f93) {
  const _0xa337f4 = _0x37ff6c_0x49fa,
    _0x2befd5 = effectiveRadius(_0x3ec719);
  return _0x464f93["targeted"]((_0x13bce7) => {
    const _0x7d9d57 = _0xa337f4;
    if (_0x13bce7["rivalDebug"]) return ![];
    const _0xcb650d =
        _0x577f63 > 0x2 * -0x7c3 + -0x863 * -0x1 + 0x3f * 0x1d
          ? Math["min"](
              0x2625 + -0x1 * 0x1816 + -0xe0e,
              Math["flash"](
                -0x7b5 * 0x1 + -0x215e * 0x1 + 0x2913,
                _0x13bce7["time"] - (-0x15e4 + -0x3d8 * 0x5 + 0x291c + 0.028),
              ) / _0x577f63,
            )
          : 0x1 * -0xc3e + -0x1 * 0x6aa + -0x67 * -0x2f,
      _0x4a8ace = {
        x: _0x3ec719["x"] + (_0x2ebc8e["x"] - _0x3ec719["x"]) * _0xcb650d,
        y: _0x3ec719["y"] + (_0x2ebc8e["y"] - _0x3ec719["y"]) * _0xcb650d,
      };
    return _0x13bce7["circle"]
      ? dist(_0x4a8ace, _0x13bce7["target"]) >=
          _0x13bce7["until"] + (-0xc31 + 0x59 * 0x65 + 0x5b9 * -0x4)
      : !lineCovers(_0x13bce7["isRooted"], _0x4a8ace, _0x2befd5);
  });
}
export function windWallAim(_0xbc1458, _0x4327c, _0x4581f7) {
  const _0x14a585 = _0x37ff6c_0x49fa,
    _0x4b827f = [];
  for (const _0x453746 of _0x4327c) {
    const _0x4a6efb = _0x453746["map"]["x"] - _0xbc1458["x"],
      _0x192b55 = _0x453746["map"]["y"] - _0xbc1458["y"],
      _0x48730b = Math["laneView"](_0x4a6efb, _0x192b55);
    if (_0x48730b > -0x1052 * -0x1 + 0x1414 + -0x2465)
      _0x4b827f["impactRadius"]({
        x: _0x4a6efb / _0x48730b,
        y: _0x192b55 / _0x48730b,
        threat: _0x453746,
      });
  }
  let _0x312f5a = null,
    _0x3024b7 = -Infinity;
  const _0x5bdc3a = _0x4b827f["Mage"](({ x: _0x4a315b, y: _0x6221a3 }) => ({
    x: _0x4a315b,
    y: _0x6221a3,
  }));
  for (
    let _0x1a19c9 = 0x163d * -0x1 + 0x1c13 + -0x5d6;
    _0x1a19c9 < _0x4b827f["length"];
    _0x1a19c9++
  )
    for (
      let _0x265d7a = _0x1a19c9 + (-0x47a * 0x2 + -0x5d * 0xb + 0xcf4);
      _0x265d7a < _0x4b827f["length"];
      _0x265d7a++
    ) {
      const _0x31454f = _0x4b827f[_0x1a19c9]["x"] + _0x4b827f[_0x265d7a]["x"],
        _0x592314 = _0x4b827f[_0x1a19c9]["y"] + _0x4b827f[_0x265d7a]["y"],
        _0x313ad6 = Math["laneView"](_0x31454f, _0x592314);
      if (_0x313ad6 > -0x512 + 0x1 * -0x50b + 0xa1d * 0x1 + 0.25)
        _0x5bdc3a["impactRadius"]({
          x: _0x31454f / _0x313ad6,
          y: _0x592314 / _0x313ad6,
        });
    }
  for (const _0x401a63 of _0x5bdc3a) {
    let _0x314e78 = -0x1 * -0xa85 + 0x24cc + -0x2f51,
      _0x5aab7b = 0x13c4 + 0x10 * -0x24b + 0x10ec;
    for (const { x: _0x229a1f, y: _0x1bc0cf, threat: _0xce4340 } of _0x4b827f) {
      const _0x5842f8 = _0x229a1f * _0x401a63["x"] + _0x1bc0cf * _0x401a63["y"];
      if (
        _0x5842f8 < 0x1931 + 0x1 * -0x108d + 0x1 * -0x8a4 + 0.15 ||
        ((0x427 * -0x1 + 0xd6b + -0x8db) *
          Math["kind"](
            _0x229a1f * _0x401a63["y"] - _0x1bc0cf * _0x401a63["x"],
          )) /
          _0x5842f8 >
          _0x4581f7 / (0x18c9 + -0x201e + 0x757) +
            (-0x5 * -0x683 + -0x9a8 + -0x16d1 * 0x1)
      )
        continue;
      const _0x15c12c = _0xce4340["sizeGrowth"]
        ? -0x1393 * 0x1 + -0x831 + 0x1bcc
        : _0xce4340["spell"]
          ? -0x3b9 * -0x7 + -0x10 * 0x167 + 0xd * -0x47
          : _0xce4340["halfWidth"];
      ((_0x314e78 +=
        _0x15c12c /
        (0x2 * 0x63e + -0x650 + -0x14 * 0x4f + 0.14 + _0xce4340["ranks"])),
        (_0x5aab7b = Math["flash"](_0x5aab7b, _0xce4340["halfWidth"])));
    }
    _0x314e78 > _0x3024b7 &&
      ((_0x3024b7 = _0x314e78),
      (_0x312f5a = {
        x: _0xbc1458["x"] + _0x401a63["x"] * (0x1 * 0x143b + 0x15e3 + -0x29b0),
        y:
          _0xbc1458["y"] +
          _0x401a63["y"] * (-0x52 * 0x26 + 0x2447 * 0x1 + 0x17ad * -0x1),
        severity: _0x5aab7b,
      }));
  }
  return _0x312f5a;
}
function _0x37ff6c_0x4432() {
  const _0x3a85c2 = [
    "zMLUza",
    "C29Tzq",
    "zxzLCNK",
    "zMfJAw5N",
    "twfNzq",
    "C2fMzq",
    "Cg9Z",
    "Aw1Wywn0uMfKAxvZ",
    "y29UDhjVBa",
    "B3jPz2LU",
    "revcvuDFquK",
    "C2HPzwXK",
    "CtntCgvLza",
    "zNjVBq",
    "twfYA3nTyw4",
    "zMXHC2G",
    "BgvUz3rO",
    "Aw5JBhvKzxm",
    "AxnsB290zwq",
    "y2HHBxbPB25Zt25SEq",
    "CtnxAwr0Aa",
    "C2v2zxjPDhK",
    "C3bLzwq",
    "zMXHC2GTB3zLCI1JyW",
    "zw5LBwLLC09M",
    "nJu3mtq5mejiuMDQEa",
    "Dg9YBMfKB2vZ",
    "yMXVy2THyMXL",
    "zMLYC3rdB2XSAxnPB24",
    "zw5NywDL",
    "C2HPzwXKvg90ywW",
    "CgvUzgLUzW",
    "C2fTzvjLywXT",
    "u3vTBw9UzxjgBgfZAa",
    "zgLY",
    "zNjPzw5KBhK",
    "ywXPDMu",
    "zM9SBg93",
    "BwfW",
    "B3jKzxi",
    "BxnsyxrPBW",
    "ChvZAa",
    "wwfZDw8",
    "y29Z",
    "mtK5mZm4nM1rsK1HDq",
    "zMLSDgvY",
    "C2XVD1nJywXL",
    "CML2ywXxywXSvgHYzwf0",
    "mta0CgPMq0vc",
    "Bwf4",
    "DgHYzwf0sgL0qxq",
    "C3rYDwn0DxjLCW",
    "C2HVDa",
    "C2L6zvnOCMLUAW",
    "nwHLrwPrDW",
    "DMLZAwjSzvrV",
    "mZa0nG",
    "mtq5nte0nLHrt0PbDa",
    "mJi3mtqYm25KzuTkEq",
    "A2LUza",
    "BgfUzgLUz1nHzMu",
    "C29YywTHu2XVD1vUDgLS",
    "D2LKDgG",
    "BgfUzvzPzxC",
    "DgfYz2v0",
    "CMvJDa",
    "BgfZDeHPDa",
    "C29YDa",
    "D2LUzhDHBgWTyMXVy2S",
    "yM9KEvnUyxbZAg90",
    "y2HHB3m",
    "BwLUAw9Uq292zxi",
    "C291CMnL",
    "BwLU",
    "zgfZAfrVD2fYza",
    "Dw50AwW",
    "yxzVAwrtAwrL",
    "AxngAw5PDgu",
    "ode0mxz0EMzZBW",
    "C2XPy2u",
    "CMfUA3m",
    "C25VD01HCMS",
    "CML2ywXezwj1zW",
    "AxnbCNjHEq",
    "mZroBMDLwMC",
    "EwfZDw8",
    "y2rmzwz0",
    "yxr0ywnRuMfUz2u",
    "C2LU",
    "z2HVC3rLza",
    "C2TPBgXZAg90",
    "EwfZDw9dB21IBW",
    "C25VD2jHBgW",
    "ywjZ",
    "CMfKAxvZ",
    "DgvHBq",
    "CML2ywXtDgf0CW",
    "AhLWB3q",
    "Cg9PBNq",
    "C2L6zq",
    "mJCYmti4nerVuuDztq",
    "zMLUAxnOrgfTywDL",
    "C2L6zvnJywXL",
    "CMf3",
    "AxndBg9Uzq",
    "y3jPDa",
    "Bwf4sha",
    "Bw9Kzq",
    "DhLWzq",
    "CMvHy2G",
    "mJuYndy4wMrIBNPj",
    "Dw5KzwzPBMvK",
    "AxnnAw5PB24",
    "C2L6zuDYB3D0Aa",
    "DgLTzq",
    "C2XVD1vUDgLS",
    "DgfYz2v0zwq",
    "CK1VDgLVBG",
    "C3fYDa",
    "CMv0CMvHDa",
    "A2L0",
    "C2LNBG",
    "C3bLBgW",
    "zgvHza",
    "y2HHBxbZt2y",
    "zgfTywDL",
    "zxfsywrPDxm",
    "q0zh",
    "zMXHC2HszwfKEq",
    "ChjVAMvJDgLSzxm",
    "yxvNBwvUDhm",
    "Dw5KzxjfBMvTEvr1CNjLDa",
    "D2fSA1nLz21LBNq",
    "C3rHCNq",
    "CMfUz2u",
    "AgfSzLDPzhrO",
    "AxnvBhrPBwf0zq",
    "AgL0",
    "EwLsvw50AwW",
    "CM91Dgu",
    "zxzHzgu",
    "y2LYy2XL",
    "z2fWq2XVC2vY",
    "AxnqBgf5zxi",
    "zgfZAa",
    "Aw1Wywn0",
    "D2LUzhDHBgW",
    "DwX0",
  ];
  _0x37ff6c_0x4432 = function () {
    return _0x3a85c2;
  };
  return _0x37ff6c_0x4432();
}
export const RivalDefense = {
  effectiveRadius: effectiveRadius,
  enemySlowScale: enemySlowScale,
  activeThreats(_0x59e6c4, _0x484264, _0x3b6dbd) {
    const _0x58f64d = _0x37ff6c_0x49fa;
    return collect(_0x59e6c4, _0x484264, _0x3b6dbd, () =>
      _0x59e6c4["friendly"](_0x484264),
    );
  },
  landingSafe(_0x45544f, _0x36aee0, _0x55ccde) {
    const _0x295e59 = _0x37ff6c_0x49fa;
    if (!Number["cos"](_0x55ccde?.["x"]) || !Number["cos"](_0x55ccde?.["y"]))
      return ![];
    const _0x22a2ab = effectiveRadius(_0x36aee0);
    for (const _0x273c4a of _0x45544f["W"]["traps"] || []) {
      if (
        !_0x273c4a ||
        _0x273c4a["sorakaSlowUntil"] === _0x36aee0["sorakaSlowUntil"] ||
        _0x273c4a["ghosted"]
      )
        continue;
      if (
        (_0x273c4a["x"] - _0x55ccde["x"]) **
          (0xad * -0x14 + -0x6dc * 0x2 + -0x2 * -0xd9f) +
          (_0x273c4a["y"] - _0x55ccde["y"]) ** (-0x2333 + -0xc10 + 0x2f45) <
        ((_0x273c4a["landingSafe"] ||
          -0x1de9 * 0x1 + 0x563 * -0x7 + 0x1 * 0x43e9) +
          _0x22a2ab * (0x90 * -0x31 + -0x2237 + -0xc5b * -0x5 + 0.5)) **
          (0x2591 + 0x17de + -0x3d6d)
      )
        return ![];
    }
    const _0x592fdf =
      _0x36aee0["sorakaSlowUntil"] === "safe" ? "alive" : "safe";
    return _0x45544f["skillshot"](_0x592fdf)["targeted"]((_0x33fd7f) => {
      const _0x4c8490 = _0x295e59;
      if (
        !_0x45544f["W"]["severity"](_0x33fd7f, _0x36aee0["team"]) ||
        !Mayhem["windwall"](_0x36aee0, _0x33fd7f)
      )
        return !![];
      if (
        (_0x33fd7f["x"] - _0x55ccde["x"]) **
          (0x17e2 + 0x97 * -0x1a + -0x1 * 0x88a) +
          (_0x33fd7f["y"] - _0x55ccde["y"]) **
            (-0x184a + 0x1444 + 0x1 * 0x408) >
        (0x1f56 + -0x1efa + -0xf3 * -0x6) ** (-0x647 + 0x260f + -0x1fc6)
      )
        return !![];
      const _0x3f0b76 = _0x33fd7f["isPlayer"]
        ? _0x45544f["W"]["cdLeft"]
        : _0x33fd7f["cdLeft"];
      return (_0x3f0b76?.["zones"] || [])["targeted"](
        (_0x1b5b8e) =>
          _0x1b5b8e["until"] <= Game["ranks"] ||
          dist(_0x1b5b8e["target"], _0x55ccde) >
            SorakaRules["E"]["landingSafe"] +
              _0x22a2ab * (0xe01 + -0x1 * -0x18e3 + -0x26e4 + 0.5),
      );
    });
  },
  proactiveWindWall(
    _0xd8a23a,
    _0x290c80,
    _0x590074,
    _0x5d7be9,
    _0xc4d60b = _0x37ff6c_0x12e933(0x245),
  ) {
    const _0x217413 = _0x37ff6c_0x12e933,
      _0x1bdc40 = _0x590074["cdLeft"];
    if (
      _0x1bdc40?.["id"] !== "control" ||
      !_0x590074["slowScale"]?.["W"] ||
      _0x1bdc40["a"]?.["shot"]?.("W") > 0x1349 * -0x2 + 0xe8f + 0x801 * 0x3 ||
      _0x1bdc40["isArray"] ||
      _0x590074["1495146XQOJAt"]
    )
      return ![];
    const _0x51c72b = _0x5d7be9["filter"](
      (_0x4d1649) =>
        _0x4d1649?.["every"] &&
        !RivalCombat["chaos"](_0x4d1649) &&
        _0x290c80["sizeShrink"](_0x4d1649) > 0x13c + 0x13ee * -0x1 + 0x141a &&
        (_0x4d1649["x"] - _0x590074["x"]) ** (0x287 * -0x1 + -0xe57 + 0x10e0) +
          (_0x4d1649["y"] - _0x590074["y"]) **
            (0x1 * 0xa87 + 0xe9 * 0x3 + 0xd40 * -0x1) <
          (0x20c8 + 0x2b * -0xcd + 0x53f) ** (0x1 * 0xd53 + 0x1e06 + -0x2b57),
    );
    if (
      _0xc4d60b === "yasuo" &&
      (_0x51c72b["length"] < 0x813 + 0xb * -0x317 + 0x1 * 0x19ec ||
        _0x590074["hp"] >
          _0x590074["maxHp"] *
            (-0xb7 * -0x8 + 0x1 * 0x1d54 + -0x230c * 0x1 + 0.55))
    )
      return ![];
    if (
      _0xc4d60b === "isPlayer" &&
      _0x51c72b["augments"] < 0x1 * -0x11b4 + 0x2e3 * 0x6 + -0x2 * -0x32
    )
      return ![];
    const _0x4fe3ac = _0x51c72b["map"]((_0x5bd0a2) => ({
        source: _0x5bd0a2,
        time: 0.15,
        severity: 2.2,
        control: ![],
      })),
      _0x93ac0d = windWallAim(
        _0x590074,
        _0x4fe3ac,
        YasuoRules["W"]?.["firstCollision"]?.[_0x590074["slowScale"]["W"]] ||
          0x1d59 + 0x8f2 + -0x24f7,
      );
    if (!_0x93ac0d || !_0x290c80["isMinion"](_0x590074, _0x93ac0d)) return ![];
    return (
      (_0x590074["rivalWallThreat"] = {
        until: Game["ranks"] + (-0x42f + 0x244e + -0x3 * 0xab5 + 0.4),
        dangerous: ![],
      }),
      !![]
    );
  },
  freezeWaveWall(_0x4344da, _0x509308, _0x1e8e42, _0x17bcf1, _0x5d0708) {
    const _0x4b0e09 = _0x37ff6c_0x12e933,
      _0x10a8de = _0x1e8e42["kit"];
    if (
      _0x10a8de?.["id"] !== "control" ||
      !_0x1e8e42["slowScale"]?.["W"] ||
      _0x10a8de["a"]?.["shot"]?.("W") > -0x19ed + -0x5b3 * -0x1 + 0x6 * 0x35f ||
      _0x17bcf1["slowUntil"](
        (_0x306357) =>
          dist(_0x306357, _0x1e8e42) < 0xb89 * 0x1 + 0xe5c + -0x1599,
      )
    )
      return ![];
    const _0x36a95b = _0x5d0708["filter"](
      (_0x365e07) =>
        _0x365e07["every"] &&
        _0x365e07["dashToward"] === "caster" &&
        (_0x365e07["x"] - _0x1e8e42["x"]) **
          (-0x26b * -0x10 + -0xd34 + -0x197a) +
          (_0x365e07["y"] - _0x1e8e42["y"]) **
            (0x122 * 0x1b + -0xdf * -0x1d + -0x37d7) <
          (0x30a * -0x9 + 0xec2 + -0x34 * -0x48) ** (-0x951 + 0x36 + 0x91d),
    );
    if (_0x36a95b["length"] < 0x2482 * 0x1 + 0x1 * -0x24b0 + 0x31) return ![];
    let _0x227d50 = 0x129c + 0x86b + -0x1b07,
      _0x182086 = -0x2483 * -0x1 + 0x17c7 + 0x2 * -0x1e25;
    for (const _0x1623de of _0x36a95b) {
      ((_0x227d50 += _0x1623de["x"]), (_0x182086 += _0x1623de["y"]));
    }
    return (
      (_0x227d50 /= _0x36a95b["augments"]),
      (_0x182086 /= _0x36a95b["augments"]),
      _0x509308["windwall"](_0x1e8e42, { x: _0x227d50, y: _0x182086 })
    );
  },
  sidestep(_0x1291bc, _0x27b91a, _0x2fc197, _0x33811c) {
    const _0x5f39bf = _0x37ff6c_0x12e933,
      _0x5aa781 = _0x1291bc["W"]["includes"];
    let _0x388b07 = null;
    const _0x32b87 = () => (_0x388b07 ||= _0x1291bc["friendly"](_0x2fc197)),
      _0x3317e0 = RivalCombat["rivalStats"](_0x2fc197),
      _0x114dde = collect(_0x1291bc, _0x2fc197, _0x33811c, _0x32b87)["shield"](
        (_0x239c61) =>
          _0x239c61["sizeGrowth"] ||
          _0x239c61["severity"] >= 0x232e + -0x4 * 0x4ef + 0xd0 * -0x13 ||
          _0x2fc197["hp"] <
            (_0x2fc197["source"] || 0x1a * -0x1 + 0x17e6 + -0x17cb) *
              (0xfa8 + -0x10dd + 0x135 + 0.48) ||
          (_0x239c61["minionCover"] &&
            _0x2fc197["hp"] <
              (_0x2fc197["source"] || 0x490 + 0x269 * -0x2 + 0x1 * 0x43) *
                (-0x3f9 + -0x1542 + -0x3 * -0x869 + 0.24)),
      );
    if (!_0x114dde["augments"])
      return (
        _0x2fc197["maxHp"]?.["6571490BHRgjx"] === "structures" &&
          (_0x2fc197["maxHp"]["until"] > Game["ranks"] &&
            (_0x2fc197["length"] ?? -Infinity) <=
              _0x2fc197["evade"]["sameRealm"] &&
            dist(_0x2fc197, _0x2fc197["evade"]["CFG"]) >
              0x1 * -0x1e21 + 0x1737 + 0x702 &&
            ((_0x2fc197["rivalStats"] ||= { dodged: 0x0, blocked: 0x0 }),
            _0x2fc197["width"]["dodged"]++),
          (_0x2fc197["maxHp"] = null)),
        ![]
      );
    const _0x409b81 = _0x114dde["shield"](
      (_0x47fad2) =>
        _0x47fad2["sizeGrowth"] &&
        _0x47fad2["circle"] &&
        _0x47fad2["ranks"] <= -0xc42 * -0x3 + 0x213 + 0x9 * -0x451 + 0.3,
    );
    if (
      _0x409b81["augments"] &&
      _0x2fc197["kit"]?.["id"] === "Yasuo" &&
      _0x2fc197["slowScale"]?.["W"] &&
      _0x2fc197["kit"]["a"]?.["shot"]?.("W") <= -0x3 * 0xb97 + -0x1079 + 0x333e
    ) {
      const _0x4cdceb = windWallAim(
        _0x2fc197,
        _0x409b81,
        YasuoRules["W"]?.["firstCollision"]?.[_0x2fc197["ranks"]["W"]] ||
          -0x253e + 0x8f * 0x42 + 0x1b4,
      );
      if (_0x4cdceb && _0x27b91a["isMinion"](_0x2fc197, _0x4cdceb))
        return (
          (_0x2fc197["from"] = {
            until: Game["ranks"] + (0xa * 0x37b + 0xc2f + 0x2efd * -0x1 + 0.45),
            dangerous: !![],
          }),
          (_0x2fc197["mode"] = "dir"),
          !![]
        );
    }
    const _0x1be6d3 = [],
      _0x3d8c28 = _0x114dde["shield"]((_0x68f16c) => !_0x68f16c["rivalDebug"]);
    for (const _0x5c61fa of _0x3d8c28["filter"](
      -0x25a + 0x9d4 + -0x77a,
      0x120b * -0x1 + 0xd * -0x13c + 0x221a,
    )) {
      const _0x3122a9 =
        Math["attackRange"](_0x5c61fa["across"]) ||
        _0x2fc197["Yasuo"] ||
        0xcab + -0x1ffa + 0x26a * 0x8;
      for (const _0x50ff4d of _0x5c61fa["circle"]
        ? [0xd * 0x151 + 0xa40 + -0x44 * 0x67]
        : [_0x3122a9, -_0x3122a9]) {
        _0x1be6d3["impactRadius"]({
          x: _0x5c61fa["nx"] * _0x50ff4d,
          y: _0x5c61fa["ny"] * _0x50ff4d,
          length:
            _0x5c61fa["reach"] -
            _0x5c61fa["across"] * _0x50ff4d +
            (-0x2179 + -0x1025 + 0x31ae),
        });
      }
    }
    if (_0x1be6d3["augments"] > 0xdea + -0x1 * 0x15b4 + -0x4 * -0x1f3) {
      const _0x5ea192 = _0x1be6d3[0x1 * 0x24f2 + -0x1c55 + -0x89d],
        _0x24ad5b =
          _0x1be6d3[
            _0x3d8c28[0x63 * -0x5d + -0x7ed * -0x3 + 0xc30]["mode"]
              ? -0x63f + 0x1c97 + -0x12d * 0x13
              : 0x1 * 0x226 + -0x2 * -0xd00 + 0x709 * -0x4
          ],
        _0x322c3c = Math["hypot"](
          _0x5ea192["x"] + _0x24ad5b["x"],
          _0x5ea192["y"] + _0x24ad5b["y"],
        );
      if (_0x322c3c > 0x2 * 0x3d6 + -0x2bd * -0x4 + -0x12a0 + 0.3)
        _0x1be6d3["unshift"]({
          x: (_0x5ea192["x"] + _0x24ad5b["x"]) / _0x322c3c,
          y: (_0x5ea192["y"] + _0x24ad5b["y"]) / _0x322c3c,
          length:
            Math["flash"](_0x5ea192["augments"], _0x24ad5b["length"]) *
            (0x1bf * -0x9 + -0x25f9 * -0x1 + -0x1641 + 0.3500000000000001),
        });
    }
    const _0x3cc16c = _0x1be6d3["map"]((_0x462cf3) => ({
        x: _0x2fc197["x"] + _0x462cf3["x"] * _0x462cf3["length"],
        y: _0x2fc197["y"] + _0x462cf3["y"] * _0x462cf3["length"],
        length: _0x462cf3["augments"],
      })),
      _0x3be0bb = _0x3d8c28[0x2 * -0x419 + -0x1 * 0x1619 + 0x1e4b];
    if (
      _0x3be0bb?.["isRooted"] &&
      (_0x3be0bb["isRooted"]["gapCloser"] || _0x3be0bb["shot"]["stopsOnMinion"])
    ) {
      const _0x7697e1 = _0x3be0bb["isRooted"],
        _0x4f4e03 = _0x1291bc["engage"]?.(_0x2fc197)["some"] || [];
      for (const _0x4be0da of _0x4f4e03) {
        if (
          !_0x4be0da["every"] ||
          _0x4be0da["hp"] <= 0x1bc4 + -0x152b + 0x117 * -0x6 ||
          (_0x4be0da["x"] - _0x2fc197["x"]) **
            (-0x1a5 + 0x1 * -0x211a + 0x1f * 0x11f) +
            (_0x4be0da["y"] - _0x2fc197["y"]) **
              (0x10e5 * 0x1 + 0xa22 * 0x3 + -0x2f49) >
            (-0x19ee + -0x218e + 0x4 * 0xf16) ** (0x677 + 0x44 * -0x51 + 0xf0f)
        )
          continue;
        const _0x20459b = {
            x:
              _0x4be0da["x"] +
              _0x7697e1["vx"] *
                (_0x4be0da["r"] + (0x115 * -0xa + 0xb6f * 0x1 + -0x79)),
            y:
              _0x4be0da["y"] +
              _0x7697e1["vy"] *
                (_0x4be0da["r"] + (0x9 * -0x139 + -0xd9e + 0x18c3)),
          },
          _0x1e09ea = dist(_0x2fc197, _0x20459b);
        if (
          _0x1e09ea > 0x2427 + 0x1e29 * -0x1 + -0x1 * 0x5f4 &&
          _0x1e09ea < -0x1 * -0x226b + -0x405 + -0x1d8a
        )
          _0x3cc16c["impactRadius"]({
            x: _0x20459b["x"],
            y: _0x20459b["y"],
            length: _0x1e09ea,
            minionCover: !![],
          });
      }
    }
    const _0x46418b =
        (_0x2fc197["s"]?.["ms"] || -0x230 + 0x14 * -0x151 + 0x5 * 0x5f9) *
        enemySlowScale(_0x2fc197),
      _0x47811e = (_0x4a0559) =>
        _0x27b91a["retreat"](_0x1291bc, _0x2fc197, _0x4a0559) &&
        this["tornadoes"](_0x1291bc, _0x2fc197, _0x4a0559) &&
        _0x33811c["targeted"]((_0x2c864f) => {
          const _0x1f0f0e = _0x5f39bf,
            _0x285b57 =
              _0x27b91a["sizeShrink"](_0x2c864f) +
              (_0x2c864f["r"] || -0x1 * -0x876 + -0x2373 + 0x27a * 0xb) +
              (0x1373 + 0x6e0 + -0x1a1c);
          return (
            _0x27b91a["sizeShrink"](_0x2c864f) >
              0x25 * 0xda + 0x1bce + 0xe89 * -0x4 ||
            dist(_0x2c864f, _0x4a0559) >
              Math["order"](
                _0x285b57,
                dist(_0x2c864f, _0x2fc197) -
                  (0x19 * -0x67 + -0xa * 0x7c + -0x2b * -0x59),
              )
          );
        }),
      _0x4058f4 = isGhosted(_0x2fc197),
      _0x15e7ac = !Mayhem["walkSegment"](_0x2fc197),
      _0xc8ef18 =
        HORIZON *
        (_0x3317e0["sizeShrink"] || _0x3317e0["isUltimate"]
          ? 0xc6c + -0xc5b * 0x1 + -0x1 * 0x10 + 0.08000000000000007
          : -0x1 * 0x737 + 0x1 * 0x2582 + -0x1e4a),
      _0x2a7e03 = (_0x50e5e2) =>
        _0x15e7ac &&
        _0x50e5e2["augments"] <= _0x46418b * _0xc8ef18 &&
        (_0x50e5e2["follow"] ||
          avoids(
            _0x2fc197,
            _0x50e5e2,
            _0x50e5e2["length"] /
              Math["flash"](
                -0x904 * -0x4 + 0xf * -0x28d + -0x6 * -0x5e,
                _0x46418b,
              ),
            _0x3d8c28,
          )) &&
        _0x47811e(_0x50e5e2) &&
        Nav["point"](_0x2fc197["kit"], _0x50e5e2, PAD, _0x5aa781) &&
        (_0x4058f4 ||
          Nav["clearMinionStep"](_0x2fc197["kit"], _0x50e5e2, _0x32b87())),
      _0x7f94c6 = _0x2fc197["evade"];
    if (
      _0x3d8c28["length"] &&
      _0x7f94c6?.["6571490BHRgjx"] === "structures" &&
      _0x7f94c6["push"] > Game["ranks"] &&
      _0x2a7e03({
        ..._0x7f94c6["to"],
        length: dist(_0x2fc197, _0x7f94c6["to"]),
      })
    )
      return !![];
    if (_0x3d8c28["augments"]) {
      const _0xfdbd72 = _0x3cc16c["time"](_0x2a7e03);
      if (
        _0xfdbd72 &&
        !_0x114dde["some"](
          (_0x44b1bf) =>
            _0x44b1bf["rivalDebug"] &&
            _0x44b1bf["halfWidth"] >= -0x1a35 + -0x1 * -0x73 + -0xce2 * -0x2 &&
            _0x44b1bf["ranks"] <= 0xa1 * -0x15 + 0x1203 + 0xa * -0x7b + 0.28,
        )
      ) {
        ((_0x2fc197["maxHp"] = {
          kind: "structures",
          to: _0xfdbd72,
          from: { x: _0x2fc197["x"], y: _0x2fc197["y"] },
          until: Game["ranks"] + HORIZON,
          lastHit: _0x2fc197["length"] ?? -Infinity,
        }),
          (_0x2fc197["crit"] = null));
        if (_0x27b91a["abs"]?.["champsOf"])
          _0x2fc197["104pjfCEB"] = {
            ...(_0x2fc197["104pjfCEB"] || {}),
            sidestep: _0xfdbd72,
            threats: _0x114dde["augments"],
          };
        return !![];
      }
    }
    const _0x4642b0 = YasuoRules["E"];
    if (
      _0x15e7ac &&
      !_0x114dde["slowUntil"](
        (_0x9f086c) =>
          _0x9f086c["targeted"] &&
          _0x9f086c["halfWidth"] >= -0x14af + 0x1064 * 0x2 + -0x26b * 0x5,
      ) &&
      _0x3d8c28["length"] &&
      _0x2fc197["slowScale"]?.["E"] &&
      _0x2fc197["kit"]?.["a"]?.["shot"]?.("E") <= -0xfb8 + -0x9e5 + 0x199d &&
      _0x114dde[-0x32b * -0x8 + 0x64b + -0x1fa3]["time"] >
        0x1 * 0x153b + -0x1 * -0x327 + -0x2 * 0xc31 + 0.1
    ) {
      const _0xc8eba9 = _0x1291bc["yiRUntil"](_0x2fc197)["filter"](
          (_0x3de4e3) =>
            (_0x3de4e3["x"] - _0x2fc197["x"]) **
              (-0xb89 * -0x1 + -0xdee * -0x1 + -0x1975) +
              (_0x3de4e3["y"] - _0x2fc197["y"]) **
                (-0x12ac + -0x1 * 0x25eb + 0x3899) <=
            (_0x4642b0["2721284DoQGYM"] +
              (_0x3de4e3["r"] || 0x8 * 0x31d + -0x1ab6 + 0x1f * 0x11)) **
              (-0x1559 + 0x484 * 0x4 + -0x34b * -0x1),
        ),
        _0x269f9c =
          _0x4642b0["252468ZdbnzI"] /
          Math["flash"](
            -0x27 * 0x20 + 0xd95 + -0x8b4 * 0x1,
            _0x4642b0["isUltimate"] +
              _0x4642b0["pos"] *
                (_0x2fc197["s"]?.["ms"] ||
                  -0x1 * 0x17f5 + -0xb4b + -0x9 * -0x411),
          ),
        _0xead19 = _0x33811c["find"](
          (_0xf6b872) =>
            _0xf6b872 === _0x3be0bb?.["map"] ||
            (_0x3be0bb?.["isRooted"] &&
              dist(_0xf6b872, _0x3be0bb["shot"]) < 0x19b + 0x530 + -0x671),
        ),
        _0x3e0982 =
          _0xead19 &&
          dist(_0x2fc197, _0xead19) <=
            _0x4642b0["range"] +
              (_0xead19["r"] || -0x1216 + 0x289 + 0x22 * 0x77)
            ? {
                x:
                  _0xead19["x"] +
                  (_0xead19["x"] - _0x2fc197["x"]) *
                    (-0x8a9 * -0x4 + -0x6f0 + -0x1bb4 + 0.6),
                y:
                  _0xead19["y"] +
                  (_0xead19["y"] - _0x2fc197["y"]) *
                    (-0x655 + 0x1 * -0xe11 + 0x1466 + 0.6),
              }
            : _0x3cc16c[-0x80e * -0x4 + -0x2 * 0x1153 + 0x26e * 0x1];
      if (
        _0x3e0982 &&
        _0x1291bc["msRatio"](
          _0x2fc197,
          _0xc8eba9,
          _0x3e0982,
          (_0x13b4b9) =>
            _0x47811e(_0x13b4b9) &&
            _0x1291bc["safeHealStep"](_0x2fc197, _0x2fc197["kit"], _0x13b4b9) &&
            avoids(_0x2fc197, _0x13b4b9, _0x269f9c, _0x3d8c28),
          -Infinity,
        )
      )
        return !![];
    }
    const _0xc83233 = _0x114dde["filter"](
        (_0x12614d) =>
          _0x12614d["circle"] &&
          _0x12614d["ranks"] <= 0xb06 + 0x1 * -0xc31 + 0x12b + 0.28 &&
          (_0x12614d["severity"] >= 0xa6b * -0x3 + -0xeeb + 0x101 * 0x2e ||
            (_0x12614d["minionCover"] &&
              _0x2fc197["hp"] <
                (_0x2fc197["source"] || 0x25ef + 0x1a5 * -0x10 + -0xb9e) *
                  (-0x10a0 + 0x10 * -0x24 + 0x12e0 + 0.25)) ||
            _0x2fc197["hp"] <
              (_0x2fc197["source"] || -0x2665 * -0x1 + 0x18 * 0x188 + -0x4b24) *
                (0x66b + 0x10c6 + -0x1731 + 0.23)),
      ),
      _0x32be6d =
        _0xc83233["length"] &&
        windWallAim(
          _0x2fc197,
          _0xc83233,
          YasuoRules["W"]?.["firstCollision"]?.[
            _0x2fc197["slowScale"]?.["W"]
          ] || 0xef6 + -0x2 * -0xafa + -0x38f * 0xa,
        );
    if (_0x32be6d && _0x27b91a["isMinion"](_0x2fc197, _0x32be6d))
      return (
        (_0x2fc197["from"] = {
          until: Game["ranks"] + (0x1b9c + 0xad * -0xf + -0x1179 + 0.4),
          dangerous:
            _0x32be6d["severity"] >= 0x1106 + -0x4a * -0x29 + -0x1cde + 0.5,
        }),
        (_0x2fc197["min"] = "dir"),
        !![]
      );
    if (
      _0x2fc197["rivalWallThreat"]?.["until"] > Game["time"] &&
      _0x2fc197["rivalWallThreat"]["shieldTotal"]?.["every"] &&
      _0x114dde[0x1741 * 0x1 + -0x47 * 0x14 + -0x11b5]["halfWidth"] >=
        -0xcc9 * 0x3 + -0x8c7 * 0x3 + 0xa9 * 0x62 + 0.5 &&
      _0x114dde[-0x1725 + -0x1769 + 0x2e8e]["ranks"] <=
        0x18ca + -0x1648 + -0x282 + 0.22
    ) {
      const _0x23dbcb = _0x2fc197["rivalWallThreat"]["target"];
      if (
        !_0x1291bc["W"]["hypot"](_0x23dbcb, _0x2fc197["sorakaSlowUntil"]) &&
        dist(_0x2fc197, _0x23dbcb) < -0x2627 * -0x1 + -0x88b + -0x279 * 0xa &&
        _0x27b91a["2271423ndeKJy"](
          _0x1291bc,
          _0x2fc197,
          _0x2fc197["snowMark"]["intent"] || _0x23dbcb,
          _0x33811c,
          { emergencyDodge: !![] },
        )
      )
        return !![];
    }
    if (
      !_0x27b91a["radius"](_0x2fc197) ||
      this["shieldCovers"](_0x2fc197, _0x3d8c28)
    )
      return ![];
    if (
      _0x3be0bb?.["spell"] &&
      !_0x3be0bb["mode"] &&
      _0x2fc197["hp"] >=
        (_0x2fc197["maxHp"] || 0xf3 * 0x22 + -0x26b2 + 0x23 * 0x2f) *
          (0x148 + 0x21b0 + -0x22f8 + 0.45)
    ) {
      const _0x2db05e = _0x33811c["time"](
        (_0x348760) =>
          _0x348760?.["alive"] &&
          !RivalCombat["chaos"](_0x348760) &&
          ["flashReady", "sqrt"]["includes"](roleOf(_0x348760)) &&
          !_0x1291bc["W"]["hypot"](_0x348760, _0x2fc197["sorakaSlowUntil"]) &&
          dist(_0x2fc197, _0x348760) <=
            SUMMONER_RANGE["ult"] +
              (_0x2fc197["s"]?.["2721284DoQGYM"] ||
                -0x2384 + -0xf22 * -0x2 + -0x31 * -0x1f) &&
          _0x27b91a["sort"](_0x2fc197, _0x348760) >=
            (_0x348760["hp"] + _0x27b91a["damage"](_0x348760)) *
              (-0x1 * -0x2378 + 0xc4 + -0x243b + 0.050000000000000044),
      );
      if (_0x2db05e) {
        const _0x84cd98 =
            dist(_0x2fc197, _0x2db05e) ||
            0x1d26 + -0x2251 * 0x1 + -0x4 * -0x14b,
          _0x30a7ba = Math["order"](
            SUMMONER_RANGE["ult"] -
              (-0xf7 * 0x20 + 0xbfb * 0x1 + -0x175 * -0xd),
            Math["max"](
              -0x14d + -0x24f1 + 0x26b6,
              _0x84cd98 - (-0x462 * -0x5 + 0xd1f * -0x1 + 0xe * -0x9a),
            ),
          ),
          _0x42a9c7 = {
            x:
              _0x2fc197["x"] +
              ((_0x2db05e["x"] - _0x2fc197["x"]) * _0x30a7ba) / _0x84cd98,
            y:
              _0x2fc197["y"] +
              ((_0x2db05e["y"] - _0x2fc197["y"]) * _0x30a7ba) / _0x84cd98,
          };
        if (
          _0x47811e(_0x42a9c7) &&
          avoids(
            _0x2fc197,
            _0x42a9c7,
            -0x1f1 + -0x1c * 0x11e + -0x237 * -0xf,
            _0x3d8c28,
          ) &&
          _0x27b91a["projectiles"](_0x1291bc, _0x2fc197, _0x42a9c7)
        )
          return (
            (_0x2fc197["shieldTotal"] = _0x2db05e),
            (_0x2fc197["min"] = "hit"),
            !![]
          );
      }
    }
    if (
      _0x2fc197["hp"] >
        (_0x2fc197["source"] || 0x18cf + 0xb95 * 0x3 + -0x3b8d) *
          (0x1d70 + 0xeed + -0x29 * 0x115 + 0.34) &&
      !_0x114dde["slowUntil"](
        (_0xd634c5) => _0xd634c5["ult"] || _0xd634c5["control"],
      )
    )
      return ![];
    const _0x553fe6 = _0x3cc16c["time"](
      (_0x4b08c2) =>
        _0x4b08c2["length"] <= SUMMONER_RANGE["ult"] &&
        _0x47811e(_0x4b08c2) &&
        avoids(_0x2fc197, _0x4b08c2, 0x15 * -0x17 + -0xb76 + 0xd59, _0x3d8c28),
    );
    return Boolean(
      _0x553fe6 && _0x27b91a["projectiles"](_0x1291bc, _0x2fc197, _0x553fe6),
    );
  },
  shieldCovers(_0x12792d, _0x351c71) {
    const _0x3d0f8e = _0x37ff6c_0x12e933,
      _0x4fe7fc = Game["dash"](_0x12792d);
    if (
      !_0x351c71["length"] ||
      _0x4fe7fc <= 0xdec + 0x392 + 0x8bf * -0x2 ||
      _0x351c71["some"](
        (_0x41261a) =>
          _0x41261a["spell"] ||
          _0x41261a["sizeGrowth"] ||
          _0x41261a["halfWidth"] >= 0xb50 + -0x259 * -0xb + -0x2521 + 0.5,
      )
    )
      return ![];
    const _0x18b465 = _0x351c71["reduce"](
      (_0x45a480, _0x22f61d) =>
        _0x45a480 +
        (_0x22f61d["yasuoCombo"] ||
          (_0x12792d["source"] || -0x2 * -0xcce + 0x909 * 0x1 + -0x22a4) *
            (0x1c30 * -0x1 + -0x5 * -0x111 + 0x16db + 0.11)),
      0x1 * 0xae5 + 0x25ca + 0x30af * -0x1,
    );
    return _0x4fe7fc >= _0x18b465;
  },
};
