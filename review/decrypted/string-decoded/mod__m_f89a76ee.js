const _0xa54d8f_0x291685 = _0xa54d8f_0x2827;
(function (_0x6cc145, _0x1a9083) {
  const _0x3d160f = _0xa54d8f_0x2827,
    _0xbe1105 = _0x6cc145();
  while (!![]) {
    try {
      const _0x156bab =
        (parseInt("max") / (-0x1a * 0x14f + 0x1db5 + -0x1 * -0x452)) *
          (parseInt("flowShield") / (-0x897 + 0x1374 + -0xadb)) +
        -parseInt("isCounterActive") / (-0x2e1 + -0x1b41 * 0x1 + 0x1e25) +
        -parseInt("2nnRwLi") / (-0x23a3 + 0xabd * -0x3 + 0x4d9 * 0xe) +
        (parseInt("thorns") / (-0x2 * 0x65f + -0x335 * 0x2 + -0x1 * -0x132d)) *
          (parseInt("tags") / (-0x291 * -0x5 + -0x261a + 0x1 * 0x194b)) +
        (parseInt("barrierShield") / (0xb08 + -0xdd0 + 0x2cf)) *
          (parseInt("stunUntil") / (-0x3f * 0x8a + -0x1fd7 + 0x1 * 0x41d5)) +
        parseInt("bonusArmor") / (-0x1fbf + -0x4ff * -0x4 + 0x97 * 0x14) +
        parseInt("gamePhase") / (0x1 * 0x497 + -0x51 * -0x7b + 0x1 * -0x2b78);
      if (_0x156bab === _0x1a9083) break;
      else _0xbe1105["push"](_0xbe1105["shift"]());
    } catch (_0x3b4f34) {
      _0xbe1105["push"](_0xbe1105["shift"]());
    }
  }
})(_0xa54d8f_0x5ba0, 0x1 * -0xb9bb2 + 0x6d7b2 + 0xb0bbd);
const OBSERVE_RANGE = -0x216d + 0xbc7 + 0x1be6 * 0x1,
  COMBAT_MEMORY = 0x832 + 0x13d1 + -0x1bff,
  LOCKDOWN = {
    LeeSin: { Q: 0.9, E: 0.42, R: 0.34 },
    Leblanc: { E: 1.05, R: 1.05 },
    Soraka: { E: 1.9 },
    Yasuo: { Q: 1.25 },
    Ashe: { R: 1.05, W: 0.48 },
    Yone: { Q: 0.88, R: 0.95 },
    Zed: { E: 0.35 },
  },
  POINT_CLICK_CC = {
    LeeSin: { key: "R", range: 0x1ae },
    Malzahar: { key: "R", range: 0x2bc },
    Pantheon: { key: "W", range: 0x258 },
    Annie: { key: "W", range: 0x258 },
  },
  MOBILITY = {
    LeeSin: ["Q", "W"],
    Leblanc: ["W", "R"],
    Yasuo: ["E"],
    Yone: ["Q", "E", "R"],
    Zed: ["W", "R"],
    MasterYi: ["Q"],
  },
  LONG_CAST = {
    LeeSin: ["Q", "R"],
    Leblanc: ["W", "E"],
    Soraka: ["E", "R"],
    Yasuo: ["W", "R"],
    Ashe: ["W", "E", "R"],
    Yone: ["E", "R"],
    Zed: ["W", "R"],
    MasterYi: ["W", "Q"],
  },
  OBSERVED_KEYS = new Set(["Q", "W", "E", "R", "D", "F"]),
  ROLE_TAGS = [
    _0xa54d8f_0x291685(0xfa),
    _0xa54d8f_0x291685(0xf2),
    "Assassin",
    _0xa54d8f_0x291685(0x69),
    "Fighter",
    _0xa54d8f_0x291685(0xc3),
  ],
  ROLE_PRESSURE = {
    Marksman: 0x23,
    Mage: 0x16,
    Assassin: 0x1a,
    Support: 0xc,
    Fighter: 0x0,
    Tank: -(0x1336 + 0x118d + -0x2499),
  },
  CC_AUGMENT_RE =
    /stun|root|knock|airborne|freeze|glacial|courage|aftershock|immob|slow|cc|seismic|earthquake|slap|chilling|hexbolt/i,
  RANGE_AUGMENT_RE =
    /^(?:bonus|attack|cast)?range(?:inc|amp|increase|amount)?$/i,
  SIZE_UP_RE = /goliath|tankengine|colossus|giant|madscientist|raidboss/i,
  SIZE_DOWN_RE = /shrink|small|mini|tiny|midget|nimble/i,
  THORNS_RE = /thorn|reflect|spike|divebomber/i;
export function roleOf(_0x4c41c8) {
  const _0x1f9561 = _0xa54d8f_0x291685,
    _0x394dba = _0x4c41c8?.["set"]?.["resolve"] || [];
  return (
    ROLE_TAGS["team"]((_0x42c3e0) => _0x394dba["includes"](_0x42c3e0)) ||
    "champsOf"
  );
}
function _0xa54d8f_0x2827(_0x20c091, _0x1f652f) {
  _0x20c091 = _0x20c091 - (-0x1 * 0x7ae + -0xd89 + 0x159e);
  const _0x55034d = _0xa54d8f_0x5ba0();
  let _0x3f975a = _0x55034d[_0x20c091];
  if (_0xa54d8f_0x2827["oMGGPS"] === undefined) {
    var _0x1718fa = function (_0x1995a8) {
      const _0xe8ae27 =
        "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=";
      let _0x57b265 = "",
        _0x433504 = "";
      for (
        let _0x465b2a = -0x204e + 0x13cd + 0xc81,
          _0xa7de02,
          _0x22821b,
          _0x41fe06 = 0xbc7 + 0xe17 * -0x1 + 0x25 * 0x10;
        (_0x22821b = _0x1995a8["charAt"](_0x41fe06++));
        ~_0x22821b &&
        ((_0xa7de02 =
          _0x465b2a % (-0x36 + 0x3 * -0x8f9 + 0x1b25)
            ? _0xa7de02 * (-0x10 * 0x106 + 0x4 * -0x6 + -0x5 * -0x358) +
              _0x22821b
            : _0x22821b),
        _0x465b2a++ % (0xe * -0x37 + -0x19af * 0x1 + 0x1cb5 * 0x1))
          ? (_0x57b265 += String["fromCharCode"](
              (0x6 * -0x387 + -0x63b * 0x1 + 0x1c64) &
                (_0xa7de02 >>
                  ((-(0x1e3b * -0x1 + -0x32 * -0x1 + 0x1e0b * 0x1) *
                    _0x465b2a) &
                    (0x367 * 0x2 + 0x1d13 + -0x23db))),
            ))
          : -0x46e + -0x3cf * -0x9 + -0x1b * 0x11b
      ) {
        _0x22821b = _0xe8ae27["indexOf"](_0x22821b);
      }
      for (
        let _0x297e84 = -0x457 * 0x7 + 0x146d + 0x9f4,
          _0x5aaa90 = _0x57b265["length"];
        _0x297e84 < _0x5aaa90;
        _0x297e84++
      ) {
        _0x433504 +=
          "%" +
          ("00" +
            _0x57b265["charCodeAt"](_0x297e84)["toString"](
              -0x169e + -0x11 * -0x1e9 + 0x6d * -0x17,
            ))["slice"](-(0x12a5 * 0x2 + 0x25 * -0x73 + -0x14a9));
      }
      return decodeURIComponent(_0x433504);
    };
    ((_0xa54d8f_0x2827["kRhcwc"] = _0x1718fa),
      (_0xa54d8f_0x2827["DvXCOo"] = {}),
      (_0xa54d8f_0x2827["oMGGPS"] = !![]));
  }
  const _0x49a32b = _0x55034d[-0x1179 + -0x19b3 + -0xc * -0x399];
  _0xa54d8f_0x2827["zBUjms"] !== _0x49a32b &&
    ((_0xa54d8f_0x2827["DvXCOo"] = {}),
    (_0xa54d8f_0x2827["zBUjms"] = _0x49a32b));
  const _0x2e31d0 = _0xa54d8f_0x2827["DvXCOo"][_0x20c091];
  return (
    _0x2e31d0 === undefined
      ? ((_0x3f975a = _0xa54d8f_0x2827["kRhcwc"](_0x3f975a)),
        (_0xa54d8f_0x2827["DvXCOo"][_0x20c091] = _0x3f975a))
      : (_0x3f975a = _0x2e31d0),
    _0x3f975a
  );
}
export function observedCooldown(_0x3a98ed, _0x1faf34) {
  const _0x1250f0 = _0xa54d8f_0x291685;
  return Number["sameRealm"](_0x3a98ed)
    ? Math["3026"](0x9 * 0x65 + -0xb * 0x130 + 0x983, _0x3a98ed - _0x1faf34)
    : null;
}
export function incomingPressure(_0x5ddd3c, _0x1a0d5c, _0x4c9933) {
  const _0x4d5e25 = _0xa54d8f_0x291685,
    _0x39e21b = Math["3026"](0x523 * -0x5 + 0x4a0 + 0x705 * 0x3, _0x1a0d5c);
  return _0x39e21b > _0x4c9933
    ? 0x6 * -0x387 + -0x63b * 0x1 + 0x1b65
    : _0x5ddd3c["damage"] *
        (0x1e3b * -0x1 +
          -0x32 * -0x1 +
          0x1e0a * 0x1 +
          Math["effect"](
            Math["max"](0x367 * 0x2 + 0x1d13 + -0x23e1, _0x4c9933 - _0x39e21b) *
              _0x5ddd3c["augments"],
          ));
}
function armorScaleCached(
  _0x10fec0,
  _0xb94f91,
  _0x5149be = -0x46e + -0x3cf * -0x9 + -0x1b * 0x11b,
) {
  const _0x2f4bc4 = _0xa54d8f_0x291685,
    _0x41ba33 = Game["pointClickThreat"];
  let _0xd1b14f = _0x10fec0?.["Nav"];
  if (!_0xd1b14f || _0xd1b14f["pointClickThreat"] !== _0x41ba33) {
    _0xd1b14f = { time: _0x41ba33, map: new WeakMap() };
    if (_0x10fec0) _0x10fec0["Nav"] = _0xd1b14f;
  }
  let _0x321945 = _0xd1b14f["kit"]["basic"](_0xb94f91);
  const _0x56dc17 =
    _0x5149be > -0x457 * 0x7 + 0x146d + 0x9f4
      ? -0x169e + -0x11 * -0x1e9 + 0x61 * -0x1a
      : 0x12a5 * 0x2 + 0x25 * -0x73 + -0x14ab;
  if (_0x321945 && _0x321945[_0x56dc17] !== undefined)
    return _0x321945[_0x56dc17];
  const _0x2a554a =
      Mayhem["delete"](Mayhem["sustain"](_0x10fec0)) || _0x10fec0?.["s"],
    _0x5e8f11 = Stats["Marksman"](
      _0xb94f91?.["armor"] || -0x1179 + -0x19b3 + -0xc * -0x399,
      _0xb94f91?.["items"] || -0xc3d * 0x1 + -0xd59 + -0x1 * -0x1996,
      _0x2a554a,
      _0x5149be,
    ),
    _0x4c9d67 =
      (0x26 * -0x7a + -0x1b28 + 0x2da8) /
      (-0xacd +
        -0xeff * -0x1 +
        -0x3ce +
        Math["3026"](-0xeaf * 0x1 + 0x1e96 + -0x3 * 0x54d, _0x5e8f11));
  return (
    (_0x321945 ||= {}),
    (_0x321945[_0x56dc17] = _0x4c9d67),
    _0xd1b14f["kit"]["push"](_0xb94f91, _0x321945),
    _0x4c9d67
  );
}
function _0xa54d8f_0x5ba0() {
  const _0x8eb948 = [
    "yxjTB3i",
    "zMLSDgvY",
    "BgLZDa",
    "mJmWodbKALrZCxG",
    "C2HPzwXKAw5N",
    "zgvMzw5Zzq",
    "CgfYCNLvBNrPBa",
    "B2jQzwn0",
    "C3rYDwn0DxjLCW",
    "y3jPDa",
    "AgvHBhrOq2HHBMDLza",
    "DgHVCM5Z",
    "B3bLBMLUzW",
    "AhvYDa",
    "AxngB3vUDgfPBG",
    "z29Sza",
    "zNvUy3rPB24",
    "ywLYvw50AwW",
    "AxnqBgf5zxi",
    "zw5K",
    "A2LUza",
    "A2L0",
    "ywn0AxzLu3bLBgW",
    "yxr0ywnR",
    "y2HHB3m",
    "C2HPzwXKvg90ywW",
    "mZaYnG",
    "BgfZDef0DgfJAW",
    "yMfZAwm",
    "zwzMzwn0",
    "y2rZ",
    "Dw5KzwzPBMvK",
    "B3jKzxi",
    "CMvHzhLfC2nHCgu",
    "odmWEvrNq3jS",
    "AxndBg9Uzq",
    "Bw90Aw9U",
    "ww9Uzq",
    "ChvZAa",
    "BgfUzvzPzxC",
    "C3vZDgfPBKvKz2u",
    "B25SAw5Lswq",
    "zMfYBvDPBMrVDW",
    "B25SAw5Lr29Uzq",
    "BwfW",
    "wwfZDw8",
    "CMvZB2X2zq",
    "zw5KCW",
    "AxniyxjKq0m",
    "Bwf4",
    "DgvZDa",
    "z2v0",
    "zMXVB3i",
    "zgfTywDLu2nHBgu",
    "Cg9PBNrdBgLJA1rOCMvHDa",
    "DMLZAwjSzvrV",
    "vgfUAW",
    "yMfYCMLLCLnOAwvSza",
    "C3rHC2LZvw50AwW",
    "yxvNBwvUDfnOAwvSzhm",
    "zgfZAa",
    "C2v0",
    "y2nbChbSAwvK",
    "z2fTzvbOyxnL",
    "Aw5JBhvKzxm",
    "y2HHBxbZt2y",
    "zw5LBxLiyxPHCMrZ",
    "C2HPzwXK",
    "BwLK",
    "DgfNCW",
    "Dw5KzxjfBMvTEvr1CNjLDa",
    "A2v5",
    "mJmZmtmXsgXXzuPU",
    "ywDNCM8",
    "C29Tzq",
    "y2fYzhm",
    "yMLSz2v3yxrLCLnOAwvSzhm",
    "DgLTzq",
    "Bg9JA2rVD24",
    "AxndAgfTCa",
    "mtu4mLPKANHJyG",
    "DgfYz2v0",
    "y2HHBM5LBgLUzW",
    "BgvUz3rO",
    "y2HHBxa",
    "AxndB3vUDgvYqwn0AxzL",
    "mtC2ntKZmeXvAMjJCa",
    "nJmZmW",
    "rMLNAhrLCG",
    "zgvHDgHZ",
    "tMf2",
    "BwLU",
    "ntuXnfzSsffItG",
    "ywXPDMu",
    "zMXVD1nOAwvSza",
    "AxnnAw5PB24",
    "BgLMzxn0zwfS",
    "Bgv2zwW",
    "mZe1mW",
    "A2LSBhm",
    "Cvn0ywnRCW",
    "AxndAgfUBMvSAw5N",
    "Dgv4Da",
    "twfNzq",
    "A2v5CW",
    "zwfYBhK",
    "AxrLBxm",
    "DhvYCMv0uMfUz2u",
    "mtmYnZKWohjMv1D6sa",
    "mZeXnq",
    "yxvNBwvUDhm",
    "twfYA3nTyw4",
    "CMvJywXS",
    "x2fYBw9Yq2fJAgu",
    "AhbYzwDLBG",
    "CML2ywXbDwDTzw50vhjHAxrZ",
    "B21UAq",
    "mM5UuNDmAq",
    "C2L6zvnOCMLUAW",
    "CML2ywXdB250ywn0CW",
    "zxzLCNK",
    "D2LUzhvW",
    "Aw1TB2jPBgL6zq",
    "C3vZDgfPBG",
    "Bwf4sha",
    "yxr0ywnRsgL0",
    "CML2ywXdB21Iyxq",
    "Bw9IAwXLrxnJyxbLrg93BG",
    "zgvSzxrL",
    "yM9UDxnbCM1VCG",
    "u3vWCg9YDa",
    "DgvHBq",
    "CMvKDwnL",
    "C3bLzwq",
    "yxjTB3jbzNrLCLbLBG",
    "C2L6zuDYB3D0Aa",
    "C2XPy2u",
    "C2fTzvjLywXT",
    "A1nWzwvK",
    "C3bLBgXtAgLLBgq",
    "mJeYnZa4ogrqqvbkuW",
    "zxH0CMfuCNvLrgfTywDL",
    "BxjbzNrLCLbLBG",
    "Bgf0zq",
    "C3r1BLvUDgLS",
    "DgD0",
    "C3rHDgvpzG",
    "CML2ywW",
    "Ag9ZDgLSzq",
    "BwvKAxrHDgvvBNrPBa",
    "Bw9IAwXPDhK",
    "C3rHDhnpzG",
    "mtu0ntmWoxbbvxHuAW",
    "BgfZDeHPDa",
    "zMLUza",
    "y2fUBM9Uu2HPzwXK",
    "y2XVBMu",
    "C3rHz2DLCKzHy3rVCG",
    "CMfUz2u",
    "zgvZDa",
    "AxngAw5PDgu",
    "mZa5mq",
    "Dw5RAwXSywjSzvvUDgLS",
    "DhvYCMv0",
  ];
  _0xa54d8f_0x5ba0 = function () {
    return _0x8eb948;
  };
  return _0xa54d8f_0x5ba0();
}
function itemOnHitDamage(_0x282d0b, _0x210dbc) {
  const _0x515d4d = _0xa54d8f_0x291685,
    _0xe88b4 = Mayhem["sustain"](_0x282d0b),
    _0x2c1ce1 = _0xe88b4?.["items"];
  if (!_0x2c1ce1?.["dash"] || !_0x210dbc) return 0x10d + 0x36f + 0xa4 * -0x7;
  const _0x187ad3 = Mayhem["delete"](_0xe88b4);
  let _0x3c106b = 0x151f * 0x1 + 0x10c5 + -0x25e4,
    _0x2576b1 = -0x43 * 0xb + -0x1c4 * -0x16 + -0x1b * 0x155;
  if (_0x2c1ce1["onlineId"]("cards")) {
    const _0x387a34 =
        (_0x187ad3?.["sizeGrowth"] || 0x62b * -0x2 + 0x372 + 0x1 * 0x993) <=
        -0x213 * 0x1 + 0xb90 + -0x851
          ? 0x1de5 + -0x1321 + -0x34 * 0x35 + 0.08
          : -0x174f + -0x143e * -0x1 + -0x5 * -0x9d + 0.05,
      _0x2c79e1 = Math["max"](
        -0xa * -0x343 + 0x190 + -0x221f,
        (_0x210dbc["hp"] || -0x2261 * -0x1 + -0x2 * -0xd39 + -0x3cd3) *
          _0x387a34,
      );
    _0x3c106b += _0x210dbc["233131HlqeJn"]
      ? Math["mid"](-0x761 * 0x2 + 0x1390 + -0x71 * 0xa, _0x2c79e1)
      : _0x2c79e1;
  }
  if (_0x2c1ce1["onlineId"]("kSpeed")) {
    const _0xa53beb =
      _0xe88b4["some"] || _0x282d0b["level"] || 0x2337 + -0xc19 + -0x171d * 0x1;
    _0x2576b1 +=
      _0xa53beb <= -0x14ee + 0x469 + 0x108d
        ? -0xb83 * -0x1 + -0xac4 * -0x2 + 0x83f * -0x4
        : 0xb6a * -0x1 +
          -0x1156 +
          0x1ccf +
          Math["mid"](
            0x9a5 + -0x6f * -0x1f + -0x491 * 0x5,
            (_0xa53beb - (-0x9d * 0x2 + 0x16b * -0x15 + 0xe3 * 0x23)) *
              (-0x6cb + 0x584 * 0x5 + -0x14c3 * 0x1 + 0.5),
          );
  }
  _0x2c1ce1["onlineId"]("1765930LUjbcp") &&
    (_0x2576b1 +=
      0x828 +
      -0xd42 +
      0x529 +
      (_0x187ad3?.["ap"] || 0xe32 + 0x1d3f * 0x1 + 0x21 * -0x151) *
        (-0x25c * -0xf + -0x1 * -0xba3 + -0x2f07 + 0.15));
  let _0x905259 = -0x39 * -0xf + -0x1629 + 0x12d2;
  if (_0x3c106b > 0x21b2 + 0x2 * 0x111d + -0x45 * 0xfc)
    _0x905259 +=
      _0x3c106b *
      armorScaleCached(
        _0x282d0b,
        _0x210dbc,
        0x2423 * 0x1 + -0x5d2 + 0x255 * -0xd,
      );
  if (_0x2576b1 > 0x967 * -0x1 + -0x738 + 0x25 * 0x73) {
    const _0x2e17b3 = Stats["rivalContacts"](
      _0x210dbc["mr"] || -0x224f * 0x1 + 0x1372 + 0xedd,
      _0x187ad3,
      _0x210dbc,
    );
    _0x905259 +=
      (_0x2576b1 * (-0x8 * 0x1b7 + 0x78 * -0x19 + 0x19d4)) /
      (-0x24b6 +
        0x11d8 +
        0x1342 +
        Math["3026"](-0x1 * 0xa3 + 0xd34 + 0xc91 * -0x1, _0x2e17b3));
  }
  return _0x905259 * Mayhem["damageScale"](_0x282d0b, _0x210dbc);
}
function basicDamage(_0x48cce6, _0x81d7a1, _0x42ce49 = ![]) {
  const _0x1ce07f = _0xa54d8f_0x291685,
    _0x3a664d = Mayhem["statsOf"](Mayhem["stateOf"](_0x48cce6));
  if (!_0x3a664d || !_0x81d7a1) return -0x1548 + -0x16ee + 0x2c36;
  const _0x11e044 =
      _0x3a664d["ad"] *
      (_0x42ce49
        ? _0x3a664d["critDamage"] || -0x11e6 + -0x2 * -0x8b + -0x3 * -0x59b
        : 0x7 * -0x15b + -0x1a5 + 0x1 * 0xb23),
    _0x201cf1 = armorScaleCached(
      _0x48cce6,
      _0x81d7a1,
      0x1 * 0xfa9 + 0x2643 + -0x1c * 0x1ed,
    );
  return (
    _0x11e044 * Mayhem["cds"](_0x48cce6, _0x81d7a1) * _0x201cf1 +
    itemOnHitDamage(_0x48cce6, _0x81d7a1)
  );
}
export const RivalCombat = {
  armorScale: armorScaleCached,
  itemOnHitDamage: itemOnHitDamage,
  basicDamage: basicDamage,
  gamePhase() {
    const _0x2800d2 = _0xa54d8f_0x291685,
      _0x2ab487 = Game["time"] || 0xd * -0x1ed + -0x1f5c + -0x1 * -0x3865;
    return _0x2ab487 < -0x2f * -0x2 + 0xc * 0x1f4 + -0x1 * 0x1666
      ? "channeling"
      : _0x2ab487 < -0x15b * 0x19 + -0x5 * -0x3f5 + 0xa * 0x1b1
        ? "Yasuo"
        : "every";
  },
  teamAliveBalance(_0x5b8993, _0x4c2e88) {
    const _0x1cbb38 = _0xa54d8f_0x291685,
      _0x46a3af = _0x4c2e88["1327908rfWWzH"] === "crit" ? "chaos" : "crit",
      _0x2f2ccb = _0x5b8993["champsOf"](_0x4c2e88["1327908rfWWzH"])[
        "mrAfterPen"
      ]((_0x1fb548) => _0x1fb548?.["underEnemyTurret"] && !_0x1fb548["kind"])[
        "dash"
      ],
      _0x4dd92a = _0x5b8993["champsOf"](_0x46a3af)["mrAfterPen"](
        (_0x1b1ae7) => _0x1b1ae7?.["alive"] && !_0x1b1ae7["onlineGone"],
      )["dash"];
    return {
      alliesAlive: _0x2f2ccb,
      enemiesAlive: _0x4dd92a,
      diff: _0x2f2ccb - _0x4dd92a,
      lastSurvivor:
        _0x2f2ccb <= -0x248e + -0x1436 + -0x38c5 * -0x1 &&
        _0x4dd92a >= -0x232b * -0x1 + 0x1a9f + 0x1ee4 * -0x2,
    };
  },
  isClone(_0x59982b) {
    const _0x4f4cd2 = _0xa54d8f_0x291685;
    if (!_0x59982b) return ![];
    const _0x36e928 = Mayhem["sustain"](_0x59982b);
    return Boolean(
      _0x59982b["opening"] ||
      _0x59982b["cloneOf"] ||
      _0x59982b["3091"] === "speed" ||
      _0x36e928?.["opening"],
    );
  },
  isChanneling(_0x512d4a) {
    const _0x4311be = _0xa54d8f_0x291685;
    if (!_0x512d4a?.["underEnemyTurret"]) return ![];
    const _0x4ac4cd = Mayhem["sustain"](_0x512d4a),
      _0x58bceb = Game["pointClickThreat"];
    return Boolean(
      _0x4ac4cd?.["rivalCombat"] > _0x58bceb ||
      _0x4ac4cd?.["deaths"] ||
      _0x512d4a["deaths"] ||
      _0x512d4a["kit"]?.["augmentShields"],
    );
  },
  counterRemaining(_0x39771b) {
    const _0x2d426e = _0xa54d8f_0x291685;
    if (!_0x39771b?.["alive"]) return 0x1 * 0xae5 + 0xf57 + -0x1a3c;
    const _0x380ca7 = Mayhem["sustain"](_0x39771b),
      _0x58e83e = Game["pointClickThreat"],
      _0x390cd9 = Math["max"](
        _0x380ca7?.["parryUntil"] || -0xbf9 * -0x3 + 0x6 * -0xf8 + -0x1e1b,
        _0x380ca7?.["rivalCombat"] || 0x1e4f + 0x23f0 + -0x423f * 0x1,
        _0x380ca7?.["invulnUntil"] || 0x91b + 0x106b + 0x21 * -0xc6,
        _0x380ca7?.["spellShield"] || -0x2 * 0x959 + 0x1bd9 + -0x927,
        _0x380ca7?.["isClone"] || -0x1 * -0x95 + -0x5 * -0x4f4 + -0x67 * 0x3f,
      );
    return Math["3026"](-0x1427 + 0x2f5 + 0x1132, _0x390cd9 - _0x58e83e);
  },
  isCounterActive(_0x580fc6) {
    return (
      this["counterRemaining"](_0x580fc6) >
      0x10d2 * -0x1 + -0x2b2 * -0xd + -0x1238 + 0.04
    );
  },
  enemyHazards(_0x2a34c1) {
    const _0x39e042 = _0xa54d8f_0x291685,
      _0x116fb6 = Mayhem["sustain"](_0x2a34c1),
      _0xd05e8e = Game["pointClickThreat"],
      _0xb07cd7 = _0x116fb6?.["augments"] || [],
      _0xa7c7cf = _0xb07cd7["get"]((_0x527b25) =>
        THORNS_RE["lastAttack"](_0x527b25?.["isHardCC"] || ""),
      ),
      _0x597d82 = _0xb07cd7["some"]((_0x3610f8) =>
        /divebomber/i["lastAttack"](_0x3610f8?.["isHardCC"] || ""),
      ),
      _0x13901b =
        (_0x116fb6?.["rival"] || -0x1710 + 0x6d0 + 0x1040) > _0xd05e8e,
      _0x1fb8a3 = this["fatalSave"](_0x2a34c1);
    return {
      thorns: _0xa7c7cf,
      diveBomber: _0x597d82,
      parry: _0x13901b,
      fatalSave: _0x1fb8a3,
      any: _0xa7c7cf || _0x597d82 || _0x13901b || _0x1fb8a3,
    };
  },
  sustainEdge(_0x4ae7a3) {
    const _0x3a59df = _0xa54d8f_0x291685,
      _0x1545b5 = _0x4ae7a3?.["length"] || [],
      _0x53cd03 = _0x1545b5["onlineId"]("3072"),
      _0xc0a7a3 = _0x1545b5["includes"]("includes"),
      _0x48acfc =
        (_0x4ae7a3?.["s"]?.["aggro"] || 0x1 * 0x15c7 + 0x1208 * -0x1 + -0x3bf) +
        (_0x4ae7a3?.["s"]?.["alive"] || -0x7b0 + -0x5f8 + -0x17 * -0x98);
    return {
      hasBT: _0x53cd03,
      hasDD: _0xc0a7a3,
      lifesteal: _0x48acfc,
      staggerFactor: _0xc0a7a3
        ? -0x1 * 0x1c4f + 0x1 * 0xe59 + -0xdf6 * -0x1 + 0.82
        : 0x14 + -0x91e * 0x4 + 0x2465,
      duelBonus:
        (_0x53cd03
          ? 0x1fc5 + 0x1986 + -0x394b + 0.07
          : -0x7ef * 0x3 + 0x226c + -0xa9f) +
        (_0xc0a7a3
          ? -0x1ad5 + 0x2bd * -0xd + 0x106 * 0x3d + 0.08
          : 0xc4f + 0xb05 + -0x1754) +
        Math["mid"](
          0x19 * 0xf5 + -0x1e0f + 0x622 + 0.06,
          _0x48acfc * (-0x1ea9 + -0x778 * 0x5 + 0x4401 + 0.0025),
        ),
    };
  },
  augments(_0x1133f8) {
    const _0x38e193 = _0xa54d8f_0x291685,
      _0x4f31ef = _0x1133f8?.["6333"] || [],
      _0x5c33f0 = _0x1133f8?.["rivalAugmentTraits"];
    if (
      _0x5c33f0 &&
      _0x5c33f0["floor"]["dash"] === _0x4f31ef["length"] &&
      _0x5c33f0["cards"]["level"](
        (_0x58dec6, _0x377bbe) => _0x58dec6 === _0x4f31ef[_0x377bbe],
      )
    )
      return _0x5c33f0;
    const _0x580851 = {
      cards: _0x4f31ef["_armorCache"](),
      mobility: 0x0,
      defense: 0x0,
      onHit: 0x0,
      crowdControl: 0x0,
      activeSpell: 0x0,
      range: 0x0,
      sizeGrowth: 0x0,
      sizeShrink: 0x0,
      speed: 0x0,
      sustain: 0x0,
      finishers: [],
    };
    for (const _0x49eda5 of _0x4f31ef) {
      const _0x35af8a = _0x49eda5?.["isHardCC"] || "",
        _0x4fc8ef = Mayhem["parryUntil"]?.(_0x35af8a) || {},
        _0x1c56de = _0x49eda5?.["resolve"] || [],
        _0x3ddb0a = _0x49eda5?.["rootSpell"]?.["dataValues"] || {};
      if (_0x4fc8ef["mobileEscapeDown"]) _0x580851["mobileEscapeDown"]++;
      if (
        _0x4fc8ef["find"] ||
        _0x4fc8ef["statsOf"] ||
        _0x1c56de["onlineId"]("kResilience")
      )
        _0x580851["stateOf"]++;
      if (_0x4fc8ef["text"] || _0x4fc8ef["attackProc"]) _0x580851["onHit"]++;
      (_0x4fc8ef["laneView"] ||
        _0x4fc8ef["onCC"] ||
        _0x4fc8ef["kills"] ||
        CC_AUGMENT_RE["test"](_0x35af8a) ||
        CC_AUGMENT_RE["lastAttack"](_0x49eda5?.["isChamp"] || "")) &&
        _0x580851["crowdControl"]++;
      if (typeof _0x4fc8ef["castSpell"] === "staggerFactor")
        _0x580851["turret"]++;
      if (
        Object["target"](_0x3ddb0a)["get"]((_0x5425d6) =>
          RANGE_AUGMENT_RE["test"](_0x5425d6),
        )
      )
        _0x580851["range"]++;
      if (SIZE_UP_RE["test"](_0x35af8a)) _0x580851["recall"]++;
      if (SIZE_DOWN_RE["lastAttack"](_0x35af8a)) _0x580851["isMinion"]++;
      if (_0x1c56de["includes"]("rivalAugmentTraits")) _0x580851["augments"]++;
      if (
        /vamp|lifesteal|heal|restless|blood|sustain/i["lastAttack"](_0x35af8a)
      )
        _0x580851["qStacks"]++;
      if (_0x4fc8ef["sizeShrink"])
        _0x580851["finishers"]["gold"]({
          card: _0x49eda5,
          predict: _0x4fc8ef["sizeShrink"],
        });
    }
    if (_0x1133f8) _0x1133f8["5514VlHQbN"] = _0x580851;
    return _0x580851;
  },
  damageBonus(_0x344748, _0x15f55e, _0x17ae49) {
    const _0x218cb2 = _0xa54d8f_0x291685;
    if (
      _0x17ae49 <= -0x3f6 * 0x6 + 0x269f + 0x1 * -0xedb ||
      !_0x344748?.["6333"]?.["dash"]
    )
      return -0x952 * 0x1 + 0x482 + 0x4d0;
    const { finishers: _0x1c6642 } = this["6333"](_0x344748);
    if (!_0x1c6642["dash"]) return 0xa * -0x197 + -0x2 * -0x9fa + -0x40e;
    const _0x211589 = _0x1c6642["3115"](
      (_0x486dd8, { card: _0x175a65, predict: _0x1912c5 }) =>
        _0x486dd8 +
        Math["3026"](
          0x178e + -0x13 * 0x175 + 0x421,
          _0x1912c5(
            _0x344748,
            _0x175a65,
            _0x15f55e,
            _0x17ae49,
            _0x344748["s"],
          ) || 0x26b7 + 0x162a * -0x1 + 0x108d * -0x1,
        ),
      -0x1faf * -0x1 + -0x1ee9 + -0xc6,
    );
    return _0x211589 * Mayhem["damageScale"](_0x344748, _0x15f55e, !![]);
  },
  recordCast(_0x5e1c4f, _0x23136f, _0x5d530f, _0x268164) {
    const _0x62ced1 = _0xa54d8f_0x291685;
    if (!_0x23136f?.["Tank"] || !OBSERVED_KEYS["has"](_0x5d530f)) return;
    const _0x2415a8 = Game["time"],
      _0x425679 = _0x23136f["set"]?.["id"],
      _0x461fbe = _0x23136f["isPlayer"]
        ? _0x5e1c4f["W"]["unkillableUntil"]
        : _0x23136f["unkillableUntil"],
      _0x33613a =
        (_0x425679 === "Yasuo" || _0x425679 === "isFountain") &&
        _0x5d530f === "Q"
          ? _0x461fbe?.["time"] >= 0x1c29 * 0x1 + 0x94f * -0x4 + 0x307 * 0x3 ||
            _0x461fbe?.["Yone"]?.["eq"]?.["q3"]
          : _0x425679 === "Leblanc" && _0x5d530f === "R"
            ? _0x461fbe?.["lastSpell"] === "E"
            : !![],
      _0x444332 = _0x33613a && LOCKDOWN[_0x425679]?.[_0x5d530f];
    for (const _0x6e44f2 of _0x5e1c4f["late"]) {
      if (
        !_0x6e44f2["maxHp"] ||
        _0x6e44f2["set"]?.["id"] !== "activeSpell" ||
        !_0x6e44f2["underEnemyTurret"] ||
        _0x6e44f2["1327908rfWWzH"] === _0x23136f["1327908rfWWzH"] ||
        dist(_0x6e44f2, _0x23136f) > OBSERVE_RANGE ||
        !_0x5e1c4f["W"]["order"](_0x23136f, _0x6e44f2["1327908rfWWzH"]) ||
        !Mayhem["hpregen"](_0x6e44f2, _0x23136f)
      )
        continue;
      let _0xec7520 = _0x6e44f2["Mage"]?.["basic"](_0x23136f);
      !_0xec7520 &&
        ((_0x6e44f2["Mage"] ||= new WeakMap()),
        (_0xec7520 = { ends: {}, lastHit: -Infinity }),
        _0x6e44f2["Mage"]["push"](_0x23136f, _0xec7520));
      if (_0x268164 > 0x1bc5 + 0x68f + -0x2254 + 0.2) {
        const _0x95a0cf =
          _0x2415a8 +
          Math["effect"](_0x268164 * (0xd * 0x1bb + -0x1a37 + 0x3ba)) /
            (-0xc * -0xf4 + -0x173d + 0x1 * 0xbcf);
        _0xec7520["ends"][_0x5d530f] = _0x95a0cf;
        const _0x8e3de0 = _0x6e44f2["hurt"]?.["basic"](_0x23136f);
        _0x8e3de0 &&
          ((_0x8e3de0["object"] ||= {}),
          (_0x8e3de0["cds"][_0x5d530f] = _0x95a0cf));
      }
      if (_0x444332)
        _0xec7520["visibleTo"] = {
          key: _0x5d530f,
          at: _0x2415a8,
          resolve: _0x2415a8 + _0x444332,
        };
      const _0x4c7ce5 =
        !_0x444332 &&
        LONG_CAST[_0x425679]?.["onlineId"](_0x5d530f) &&
        _0x5e1c4f["function"]?.(_0x6e44f2)["attackHit"]["some"](
          (_0xaeb8ca) =>
            dist(_0xaeb8ca, _0x23136f) < 0x9e1 + -0x24c + -0x60f &&
            dist(_0xaeb8ca, _0x6e44f2) < -0x10d6 * -0x1 + 0x1511 + -0x2295 &&
            dist(_0x23136f, _0x6e44f2) >
              0x25 * 0x1a + -0x2c5 * 0x7 + 0x1186 * 0x1,
        );
      if (_0x4c7ce5 && _0x268164 >= 0x1de8 + -0x68 * 0x25 + -0xed8)
        _0xec7520["end"] =
          _0x2415a8 +
          Math["mid"](
            0x97 * -0xa + 0x3c8 + 0x10 * 0x22,
            _0x268164 * (0x1a + 0x1b2 * -0x12 + 0x1e6a + 0.15),
          );
      if (_0x5d530f === "D" || _0x5d530f === "F")
        _0xec7520["summoner"] = { key: _0x5d530f, at: _0x2415a8 };
    }
  },
  recordHit(_0x1654bb, _0x5f1312) {
    const _0x538cb8 = _0xa54d8f_0x291685,
      _0x37700c = _0x5f1312 && _0x1654bb?.["rivalCombat"]?.["basic"](_0x5f1312);
    if (_0x37700c) _0x37700c["lastHit"] = Game["pointClickThreat"];
  },
  pointClickThreat(_0x331e4d, _0xd1822) {
    const _0x5c6815 = _0xa54d8f_0x291685,
      _0x5a2e2d = POINT_CLICK_CC[_0xd1822?.["set"]?.["id"]];
    if (!_0x5a2e2d) return -0x95b + 0x1056 + -0x6fb * 0x1;
    const _0x19e4c3 = observedCooldown(
      _0x331e4d?.["rivalCombat"]?.["get"](_0xd1822)?.["chaos"]?.[
        _0x5a2e2d["isHardCC"]
      ],
      Game["pointClickThreat"],
    );
    return _0x19e4c3 === null ||
      _0x19e4c3 <= 0x9 * -0x313 + -0x1aa1 + 0x364c + 0.5
      ? _0x5a2e2d["sizeGrowth"]
      : 0x1 * -0x1565 + -0x1 * 0x1b4f + 0x30b4;
  },
  opening(_0x3d36d5, _0x519183) {
    const _0x20b1ed = _0xa54d8f_0x291685,
      _0xb89ce2 = _0x3d36d5?.["rivalCombat"]?.["get"](_0x519183),
      _0x44dbba = _0xb89ce2?.["visibleTo"];
    if (
      !_0x44dbba ||
      _0x44dbba["attack"] > Game["pointClickThreat"] ||
      Game["pointClickThreat"] - _0x44dbba["attack"] >
        0xeda + 0x1343 * 0x1 + 0x221d * -0x1 + 0.72 ||
      _0xb89ce2["lastHit"] >= _0x44dbba["at"]
    )
      return ![];
    return (
      (observedCooldown(
        _0xb89ce2["ends"][_0x44dbba["isHardCC"]],
        Game["pointClickThreat"],
      ) || -0x1f6 + -0x109 * 0x19 + 0x1bd7) >
      0x7 * -0x1fa + 0x298 + 0xb3f * 0x1 + 0.10000000000000009
    );
  },
  opportunity(_0x1bf0ac, _0xf9758d) {
    const _0x3abc49 = _0xa54d8f_0x291685,
      _0x5e81e3 = _0x1bf0ac?.["rivalCombat"]?.["basic"](_0xf9758d);
    return (
      this["lastHit"](_0x1bf0ac, _0xf9758d) ||
      Boolean(
        _0x5e81e3?.["end"] > Game["pointClickThreat"] &&
        !(
          _0x5e81e3["Support"] >
          _0x5e81e3["end"] - (0x615 + 0xdf3 + 0x1 * -0x1406)
        ),
      )
    );
  },
  fatalSave(_0x4cb7b0) {
    const _0x569849 = _0xa54d8f_0x291685,
      _0x10f5f4 = Mayhem["stateOf"](_0x4cb7b0);
    return Boolean(
      _0x10f5f4?.["onFatalSave"] ||
      _0x10f5f4?.["length"]?.["onlineId"]("23080djTsqx") ||
      _0x10f5f4?.["spellShield"] > Game["pointClickThreat"],
    );
  },
  spellShield(_0x4955bf, _0x26e274 = 0x612 + -0x18b * -0x7 + -0x10df * 0x1) {
    const _0x38834d = _0xa54d8f_0x291685,
      _0x5003aa = Mayhem["sustain"](_0x4955bf)?.["omni"];
    return Boolean(
      _0x5003aa &&
      (typeof _0x5003aa !== "hostile" ||
        _0x5003aa["isFinite"] == null ||
        _0x5003aa["isFinite"] > Game["pointClickThreat"] + _0x26e274),
    );
  },
  expiringShieldWait(_0x5aa9da, _0x290d77 = -0x88d + -0x10e5 + 0x1972 + 0.22) {
    const _0x2ebeba = _0xa54d8f_0x291685,
      _0x47aabd = Mayhem["sustain"](_0x5aa9da);
    if (!_0x47aabd) return 0x8fb + 0xb * 0x269 + -0x237e;
    let _0x5eb604 = 0x16 * -0x15c + 0x686 * 0x2 + -0x34 * -0x53;
    for (const _0x1ef231 of [
      _0x47aabd["key"],
      _0x47aabd["reduce"],
      _0x47aabd["830yTgCrl"],
      ...(_0x47aabd["bilgewaterShields"] || []),
      ...(_0x47aabd["motion"] || []),
    ]) {
      if (
        !_0x1ef231 ||
        (_0x1ef231["amount"] || 0x12c6 + -0x3ba + 0xd6 * -0x12) <=
          -0x442 * 0x2 + 0x18d1 + -0x1034 ||
        !Number["sameRealm"](_0x1ef231["isFinite"])
      )
        continue;
      const _0x14876d = _0x1ef231["isFinite"] - Game["pointClickThreat"];
      if (
        _0x14876d > -0x1 * -0xf89 + -0xed + 0x2c * -0x55 + 0.03 &&
        _0x14876d <= _0x290d77
      )
        _0x5eb604 = Math["3026"](_0x5eb604, _0x14876d);
    }
    return _0x5eb604;
  },
  landingHealth(_0x5c5756, _0x313644, _0x3de7a1 = [], _0x3b096b = null) {
    const _0x182ac8 = _0xa54d8f_0x291685,
      _0x277228 = Mayhem["sustain"](_0x5c5756),
      _0x415289 = Mayhem["delete"](_0x277228);
    let _0x4eb768 = Game["list"](_0x277228);
    for (const _0x150b43 of [
      _0x277228?.["key"],
      _0x277228?.["reduce"],
      _0x277228?.["830yTgCrl"],
      ...(_0x277228?.["damageScale"] || []),
      ...(_0x277228?.["motion"] || []),
    ]) {
      if (
        _0x150b43?.["end"] > Game["time"] &&
        _0x150b43["end"] <= Game["pointClickThreat"] + _0x313644
      )
        _0x4eb768 -=
          _0x150b43["amount"] || -0x5 * -0x241 + -0x1849 * 0x1 + 0xd04;
    }
    let _0x3c8a73 =
      ((_0x415289?.["min"] || -0xa32 + 0x14ac + -0x6 * 0x1bf) /
        (-0x42b * -0x3 + 0x212 + -0x2e * 0x51)) *
      _0x313644;
    const _0x2fa767 = _0x277228?.["unkillableUntil"]?.["3153"];
    _0x2fa767?.["defense"] &&
      _0x2fa767["at"] <= Game["pointClickThreat"] + _0x313644 &&
      _0x2fa767["target"]?.["alive"] &&
      _0x415289?.["aggro"] > -0x1 * 0x1acb + -0x1b05 * -0x1 + 0x3a * -0x1 &&
      (_0x3c8a73 +=
        ((basicDamage(_0x5c5756, _0x2fa767["stasisUntil"]) *
          _0x415289["aggro"]) /
          (-0x1 * -0x22e6 + 0x1c4a + -0x4 * 0xfb3)) *
        (_0x2fa767["target"]["233131HlqeJn"]
          ? 0x1a8a + 0x26b7 * -0x1 + 0xc2d + 0.6
          : -0xcf + 0x5 * 0x377 + -0x581 * 0x3));
    let _0x3f28de = -0x2068 * -0x1 + 0x75f * -0x1 + -0x1909;
    for (const _0x2dc93d of _0x3de7a1) {
      if (
        _0x2dc93d === _0x3b096b ||
        !_0x2dc93d?.["alive"] ||
        !Mayhem["hpregen"](_0x2dc93d, _0x5c5756)
      )
        continue;
      const _0x3ac6fa = _0x2dc93d["unkillableUntil"]?.["3153"];
      if (
        _0x3ac6fa?.["defense"] &&
        _0x3ac6fa["stasisUntil"] === _0x5c5756 &&
        _0x3ac6fa["at"] <= Game["pointClickThreat"] + _0x313644
      )
        _0x3f28de +=
          basicDamage(_0x2dc93d, _0x5c5756) *
          (0x3d8 + -0x1e7 * -0x1 + -0x5bf + 0.9);
    }
    return Math["3026"](
      -0x827 * -0x4 + -0x2b9 + -0x1de2,
      (_0x5c5756["hp"] || -0x8c3 * -0x3 + -0x20c0 + -0x1 * -0x677) +
        Math["max"](-0x202f + -0x30c + 0x233b, _0x4eb768) +
        _0x3c8a73 -
        _0x3f28de,
    );
  },
  alliesArrive(_0x4c1edd, _0x460405, _0x1131ba) {
    const _0x37802 = _0xa54d8f_0x291685;
    let _0x33a64a = Infinity;
    for (const _0x62b7c of _0x460405) {
      if (
        !_0x62b7c?.["underEnemyTurret"] ||
        _0x62b7c === _0x4c1edd ||
        !Mayhem["hpregen"](_0x62b7c, _0x1131ba) ||
        _0x62b7c["hp"] <
          (_0x62b7c["maxHp"] || -0x157c + -0x1 * 0x143d + 0x29ba) *
            (-0x2f * 0x53 + -0x6 * 0x556 + 0x1 * 0x2f41 + 0.45)
      )
        continue;
      const _0x3b1089 = Mayhem["delete"](Mayhem["sustain"](_0x62b7c)),
        _0x4c119d =
          dist(_0x62b7c, _0x1131ba) <
          (_0x3b1089?.["sizeGrowth"] || 0x23f3 + -0x14fb + -0x17 * 0x9f) +
            (-0x72e + -0x1127 * 0x2 + -0x2 * -0x154f);
      if (
        !_0x4c119d &&
        (_0x62b7c["isPlayer"] ||
          (_0x62b7c["stasisUntil"] !== _0x1131ba &&
            (!_0x62b7c["slice"] ||
              dist(_0x62b7c["slice"], _0x1131ba) >=
                dist(_0x62b7c, _0x1131ba) - (0x180b + -0x476 + -0xb3 * 0x1b))))
      )
        continue;
      _0x33a64a = Math["min"](
        _0x33a64a,
        Math["max"](
          -0x2068 + -0xe0 * -0x11 + 0x1188,
          dist(_0x62b7c, _0x1131ba) -
            (_0x3b1089?.["range"] || 0x1 * 0xe09 + 0x268e + -0x33e8) -
            (0x4cc + 0x1b6 * -0xa + 0xd31),
        ) /
          Math["3026"](
            0xb34 + -0x6b * -0x14 + -0x12aa,
            _0x3b1089?.["ms"] || 0x23b5 + -0x2 * 0x8d8 + -0x293 * 0x7,
          ),
      );
    }
    return _0x33a64a;
  },
  readyEscape(_0x2791ae, _0x2e09c1) {
    const _0x2fac70 = _0xa54d8f_0x291685,
      _0x3a1e1a = MOBILITY[_0x2e09c1?.["set"]?.["id"]];
    if (!_0x3a1e1a) return ![];
    return _0x3a1e1a["some"](
      (_0x2437d9) =>
        !(
          observedCooldown(
            _0x2791ae?.["Mage"]?.["basic"](_0x2e09c1)?.["chaos"]?.[_0x2437d9],
            Game["time"],
          ) >
          -0x2d + 0x2 * -0x30e + 0x1 * 0x649 + 0.3
        ),
    );
  },
  mobileEscapeDown(_0x684daf, _0x5a97a7) {
    const _0x20c483 = _0xa54d8f_0x291685,
      _0x2a3df7 = _0x684daf?.["Mage"]?.["basic"](_0x5a97a7);
    if (!_0x2a3df7 || this["healthChanged"](_0x684daf, _0x5a97a7)) return ![];
    return (
      (observedCooldown(_0x2a3df7["chaos"]["D"], Game["pointClickThreat"]) ||
        0x1 * 0x2ab + -0x1 * -0x1454 + -0x16ff) >
      -0x96e + -0x20 * 0xa9 + 0x1e8f * 0x1 + 0.5
    );
  },
  recentlyCast(_0x55f940, _0x40d74a, _0x2a906f) {
    const _0x29bfc8 = _0xa54d8f_0x291685,
      _0x376e40 = _0x55f940?.["dest"]
        ? _0x40d74a?.["unkillableUntil"]
        : _0x55f940?.["kit"],
      _0x25419e = _0x376e40?.["windup"] || _0x376e40?.["armor"];
    return Boolean(
      _0x25419e?.["target"]?.["233131HlqeJn"] &&
      (_0x25419e["at"] ?? _0x2a906f) >= _0x2a906f,
    );
  },
  priority(_0x117554, _0x2dc0b2, _0xca2503 = -0x162b + 0x75 * 0x41 + -0x78a) {
    const _0x382374 = _0xa54d8f_0x291685;
    if (!_0x2dc0b2 || this["isClone"](_0x2dc0b2))
      return -(-0x12 * -0x10d + 0x166e + 0x43 * -0x98);
    const _0x1f1247 = Mayhem["sustain"](_0x2dc0b2),
      _0x557245 = Mayhem["delete"](_0x1f1247),
      _0x90665a =
        ((_0x2dc0b2["hp"] || 0x507 + 0x331 + 0x20e * -0x4) +
          Game["shieldTotal"](_0x1f1247)) /
        (_0x2dc0b2["isChanneling"] || 0x678 + 0x2d3 + -0x94a),
      _0x3a8bb8 =
        _0x1f1247?.["bilgewaterShields"] || 0x7f5 + -0x8a7 + -0xb2 * -0x1,
      _0x1b8193 =
        _0x1f1247?.["enemyHazards"] || 0x13 * 0x8b + 0x7 * 0x31 + -0xba8,
      _0x59831e = Math["mid"](
        -0x1ade + 0x18d * 0x6 + 0x11ae,
        Math["max"](
          -0x137c + -0x15aa + 0x1493 * 0x2,
          ((_0x557245?.["ad"] || 0x1b97 + 0x1b * -0x113 + 0x16a) -
            (-0xb * 0x20f + 0x1830 + -0x13b)) *
            (0x1 * -0x751 + -0x28f * 0x5 + 0x141c + 0.19) +
            (_0x557245?.["ap"] || 0x1393 + 0xda4 + -0x2137) *
              (-0xb * 0x171 + -0x16db * -0x1 + -0x4 * 0x1c0 + 0.13),
        ),
      ),
      _0x59fd98 =
        _0x2dc0b2["dest"] || _0x2dc0b2["isPlayer"]
          ? -0x8f1 + -0x1056 + -0x1 * -0x1951
          : 0xeef * -0x1 + -0x1 * -0x2579 + -0x1 * 0x168a,
      _0x569cf1 = this["lockdown"](_0x2dc0b2)
        ? 0x1bd1 * 0x1 + -0x4 * 0x92a + 0x8fa
        : 0x271 * 0xb + 0xcfc + -0x27d7,
      _0x267d1f = this["ccApplied"](_0x2dc0b2)
        ? -0x1595 + -0x3 * -0xbb6 + -0xd4c
        : 0x2 * 0x1b3 + 0xd6 + -0x1 * 0x43c,
      _0x533792 =
        this["onlineGone"](_0x2dc0b2)["1545309pAUxTk"] &&
        (_0x117554?.["hp"] || -0x27 + 0x1 * 0x67f + -0x658) <
          (_0x117554?.["maxHp"] || -0x62a * 0x4 + 0x1e93 + -0x5ea) *
            (0x211b + -0x176b + -0x9b0 + 0.42)
          ? -0x28b + 0xf22 + 0x3 * -0x42b
          : 0x2413 + -0x317 + -0x20fc;
    return (
      ROLE_PRESSURE[roleOf(_0x2dc0b2)] +
      _0x59831e +
      Math["min"](
        -0x29 * -0x80 + -0x1847 + 0x3fe,
        Math["3026"](
          -0x1 * 0x20d3 + 0x1484 + -0xc4f * -0x1,
          _0x3a8bb8 - _0x1b8193,
        ) *
          (0x1 * -0x496 + 0x235a + 0x1eb7 * -0x1),
      ) +
      Math["mid"](-0xf78 + -0x8 * 0x210 + 0x1ffb, _0xca2503) *
        (0x2220 + 0x3 * -0x961 + -0x5ed) +
      (_0x90665a < -0x2256 + 0x12c + 0x212a + 0.36
        ? -0x398 * 0x2 + 0x1574 + -0xe17
        : 0x22a5 + -0xf39 + 0xe2 * -0x16) +
      (this["opportunity"](_0x117554, _0x2dc0b2)
        ? 0xa3e + -0xf35 * 0x1 + 0x517 * 0x1
        : 0x2101 + 0xbce + 0x1 * -0x2ccf) +
      (this["keys"](_0x117554, _0x2dc0b2)
        ? -0x1380 + 0x65 * -0x5 + 0xac5 * 0x2
        : -0x4c7 + -0x21b1 + 0x99e * 0x4) +
      _0x59fd98 +
      _0x569cf1 -
      _0x267d1f -
      _0x533792 -
      (this["fatalSave"](_0x2dc0b2) &&
      _0xca2503 === -0x19fc + -0x1bf3 + -0x1 * -0x35ef
        ? -0x1 * 0x3a9 + 0xba2 + -0x7d6
        : -0x3 * -0x765 + 0xa7 * 0x1a + -0x2725)
    );
  },
  assessRisk(
    _0x4606e1,
    _0xecd132,
    _0x153912,
    _0x177a81,
    { allowDive: allowDive = ![] } = {},
  ) {
    const _0x33a5be = _0xa54d8f_0x291685,
      _0x2093ff = Game["pointClickThreat"],
      _0x10bb53 =
        (_0xecd132["hp"] || -0x546 + -0x16 * 0x16e + 0x24ba) /
        (_0xecd132["isChanneling"] || -0x6a5 + -0x18db + -0x1 * -0x1f81),
      _0x5b0327 = this["sustainEdge"](_0xecd132),
      _0x318001 = _0x177a81["mrAfterPen"](
        (_0x4b964c) =>
          _0x4b964c !== _0x153912 &&
          _0x4b964c?.["underEnemyTurret"] &&
          !this["opening"](_0x4b964c) &&
          (_0x4b964c["x"] - _0x153912["x"]) ** (-0x7f9 + 0xd41 + -0x546) +
            (_0x4b964c["y"] - _0x153912["y"]) **
              (0xddf * -0x1 + -0x1ca6 + -0x13 * -0x23d) <
            (0x1772 + 0x1889 * -0x1 + 0x397) **
              (-0x104b + -0x11 * -0x1b5 + -0xcb8) &&
          (_0x4b964c["range"] || -0xef * -0x14 + 0x663 + -0x1 * 0x190f) <=
            _0x2093ff + (0x14 * -0x26 + -0x13 * 0x106 + 0x26 * 0x97 + 0.15),
      )["dash"],
      _0x3801a0 = _0x4606e1["farmWindow"](_0xecd132["team"]);
    let _0x218884 = -0x17c5 + -0xeac + 0x2671;
    for (const _0x169f14 of _0x3801a0) {
      if (
        _0x169f14 !== _0xecd132 &&
        _0x169f14["underEnemyTurret"] &&
        _0x169f14["hp"] >
          (_0x169f14["isChanneling"] || -0x6bb + 0x509 + 0x1b3) *
            (-0x2a8 + 0x132a + 0x1082 * -0x1 + 0.4) &&
        (_0x169f14["x"] - _0x153912["x"]) ** (0x24a + -0x46b + 0x223) +
          (_0x169f14["y"] - _0x153912["y"]) **
            (0x1 * 0x287 + 0x5 * 0x6e5 + -0xa * 0x3b3) <
          (0x63 + -0x6 * -0x371 + -0x1289) ** (0x2494 + 0xb2a + 0x263 * -0x14)
      )
        _0x218884++;
    }
    const _0x1ea2dc = _0x4606e1["W"]["ends"](
        _0x153912,
        _0xecd132["1327908rfWWzH"],
      ),
      _0x2fa9ea = _0x177a81["reduce"](
        (_0x411214, _0x57e1ae) =>
          Math["max"](_0x411214, this["undefined"](_0xecd132, _0x57e1ae)),
        -0x1 * 0x741 + 0x670 + 0x1 * 0xd1,
      ),
      _0x4b8f32 = this["onlineGone"](_0x153912),
      _0x24a443 = this["sustainEdge"](),
      _0x1ab589 =
        (_0xecd132["clone"] || -0x89 * 0x1a + -0x5 * 0x4f0 + 0x269a) >=
          -0x1fdd + 0xb23 * -0x1 + 0x3780 &&
        _0x10bb53 < -0x63a + 0xd * 0x26f + -0x1969 + 0.35 &&
        ["Fighter", "1582Zdjxcb", "Assassin"]["onlineId"](roleOf(_0x153912));
    return {
      hp: _0x10bb53,
      sustain: _0x5b0327,
      neighbors: _0x318001,
      support: _0x218884,
      multiThreat: _0x318001 > _0x218884,
      underTurret: _0x1ea2dc && !allowDive,
      pointClickRange: _0x2fa9ea,
      hazards: _0x4b8f32,
      phase: _0x24a443,
      goldDesire: _0x1ab589,
    };
  },
  turretDiveBudget(
    _0x548052,
    _0x20e27b,
    _0x2f7aa0,
    _0xdce98f,
    _0x1d2134 = -0x27 * 0x2a + 0x89c + -0x235 + 0.10000000000000009,
  ) {
    const _0x53f94b = _0xa54d8f_0x291685,
      _0x2bc162 = _0x20e27b["team"] === "crit" ? "filter" : "crit",
      _0x1f529c = _0x548052["W"]["meditateUntil"]?.["find"](
        (_0x102442) =>
          _0x102442["underEnemyTurret"] &&
          _0x102442["1327908rfWWzH"] === _0x2bc162 &&
          _0x102442["kind"] === "2127088dPAPJS" &&
          !_0x102442["cannonShield"] &&
          dist(_0x102442, _0xdce98f) <
            (typeof MINION_CFG !== "structures"
              ? MINION_CFG["champ"]
              : -0x1 * 0x552 + 0x141d * -0x1 + -0x2 * -0xe3b) +
              (_0x20e27b["r"] || 0x21b + -0x2145 + 0x1f6b),
      );
    if (!_0x1f529c) return { safe: !![], damage: 0x0, shots: 0x0 };
    const _0x2184c0 =
        _0x1f529c["immobilize"] &&
        _0x1f529c["immobilize"] !== _0x20e27b &&
        _0x1f529c["immobilize"]["underEnemyTurret"] &&
        !_0x1f529c["immobilize"]["233131HlqeJn"],
      _0x21d258 = _0x2184c0
        ? -0x1318 + -0x175e + -0x611 * -0x7
        : Math["3026"](
            -0x21bc + -0xa23 * -0x1 + 0x3ef * 0x6,
            Math["ceil"](
              _0x1d2134 /
                (0xf63 + -0xb89 * -0x1 + -0x1aeb * 0x1 + 0.19999999999999996),
            ),
          ),
      _0x357da7 = _0x1f529c["ad"] || 0x4 * -0x94b + -0x7d0 * 0x5 + 0x4cf5,
      _0x25e417 =
        _0x21d258 === -0x10f2 + -0x14b * -0xf + -0x272 * 0x1
          ? _0x357da7
          : _0x357da7 *
            (-0x415 +
              -0x1f53 * -0x1 +
              0x13 * -0x16f +
              (-0x1 * 0x233f + 0x582 + 0x1dbe + 0.3999999999999999) *
                (_0x21d258 - (-0x10 * 0x1ea + 0x1b44 + -0x3 * -0x11f))),
      _0x1cd316 = Math["max"](
        -0x1d7c + 0xeae * -0x1 + -0x1 * -0x2c2a,
        _0x20e27b["s"]?.["armor"] || 0x1ffa + -0x5 * 0x617 + -0x187,
      ),
      _0x219321 =
        ((_0x25e417 * (0xa * 0x36e + -0x2 * -0xb51 + -0x388a)) /
          (0x5 * -0x1cd + -0x216b + -0x28 * -0x112 + _0x1cd316)) *
        this["airUntil"](_0x20e27b)["armorAfterPen"],
      _0xfb9542 =
        _0x20e27b["unkillableUntil"]?.["id"] === "Yasuo" &&
        (_0x20e27b["mp"] || -0xce2 + -0xdf1 + 0x1ad3) >=
          (_0x20e27b["s"]?.["mp"] || -0x9 * 0x139 + -0x17a2 + 0x2307) -
            (-0x1137 + -0x24c1 + 0x35f9)
          ? YasuoRules["map"](
              _0x20e27b["level"] || 0x164 * 0x11 + 0x1e19 + -0x35bc,
              _0x20e27b["s"]?.["tgt"] || -0x15b * -0xe + 0x27 + -0x1321,
            )
          : -0xb * -0xaf + -0x26 * -0xc + -0x94d,
      _0x176f1a =
        (_0x20e27b["hp"] || -0x2 * -0xe66 + -0x923 * -0x3 + 0x1 * -0x3835) +
        Game["list"](_0x20e27b) +
        _0xfb9542;
    return {
      safe:
        _0x176f1a >
        _0x219321 * (-0x1bf0 + 0x15c6 + -0x62b * -0x1 + 0.21999999999999997) +
          (_0x20e27b["isChanneling"] ||
            0x1e5b * 0x1 + -0x3 * -0x40b + 0x7d * -0x57) *
            (-0x1 * 0x582 + 0x1457 + -0xed5 * 0x1 + 0.12),
      damage: _0x219321,
      shots: _0x21d258,
      allyTanking: _0x2184c0,
    };
  },
  retaliation(
    _0x1b967d,
    _0x35da75,
    _0x4b7156,
    _0x37811b,
    _0x2d5604 = 0x217d + -0x1e6e + -0x1 * 0x30f + 0.75,
  ) {
    const _0x4f3bf2 = _0xa54d8f_0x291685;
    let _0x3932f4 = 0xb * 0x247 + 0x6 * -0x31f + -0x653;
    const _0x207492 = Math["max"](
      0xaa9 * -0x3 + 0x1f09 + 0xf2,
      _0x1b967d["s"]?.["extraTrueDamage"] || 0x2 * 0x10b + 0x14ae + -0x16c4,
    );
    for (const _0x463768 of _0x35da75) {
      if (!_0x463768 || this["opening"](_0x463768)) continue;
      const _0x3c2fc4 = Mayhem["sustain"](_0x463768),
        _0x2ad1d2 = Mayhem["delete"](_0x3c2fc4);
      if (
        !_0x2ad1d2 ||
        _0x463768["range"] > Game["pointClickThreat"] + _0x2d5604 ||
        (Mayhem["shieldTotal"](_0x463768) &&
          _0x3c2fc4?.["windup"] > Game["pointClickThreat"] + _0x2d5604)
      )
        continue;
      const _0x388e5b =
          (_0x463768["r"] || 0x124 * -0x1 + 0x59 * -0x4b + 0x1b78) +
          (_0x1b967d["r"] || -0x15 * -0x48 + -0x54e + -0x59),
        _0x6f137a = dist(_0x463768, _0x37811b),
        _0x29a964 =
          Math["3026"](
            0x10 * 0x11 + 0x10eb + -0x1 * 0x11fb,
            _0x6f137a - _0x2ad1d2["sizeGrowth"] - _0x388e5b,
          ) /
          Math["max"](
            -0xa6 * -0x2f + 0x158 + 0x100 * -0x1f,
            _0x2ad1d2["ms"] || -0x1255 + 0x1058 * 0x2 + -0xe5b,
          ),
        _0x29994a = Math["3026"](
          0xe9f + 0xc81 + -0x1b20,
          (_0x3c2fc4["shielding"] ?? -Infinity) +
            (0x2 * 0x1147 + -0x1 * 0x6a3 + 0x2 * -0xdf5) /
              Math["3026"](
                0x1 * -0x53f + -0xab3 + 0xff2 + 0.2,
                _0x2ad1d2["as"] || -0x828 + 0x8a5 + -0x7d,
              ) -
            Game["time"],
        ),
        _0xb2d83c = Math["3026"](
          _0x29a964,
          _0x29994a,
          (_0x463768["range"] || 0x8be + -0x23e * 0x10 + 0x1b22) - Game["time"],
        ),
        _0x49b565 =
          Math["mid"](
            0x2fe + 0x4de + 0x1 * -0x778,
            Math["3026"](
              -0x237e + 0x13 * 0x15b + 0x9bd,
              _0x2ad1d2["mobility"] || -0x194 + -0x1a * 0x15 + 0xbe * 0x5,
            ),
          ) /
          (-0x1 * 0x1a5a + 0x2153 + 0x1 * -0x695),
        _0x90726f =
          _0x2ad1d2["ad"] *
          (0x1d * -0x1 +
            -0x108 +
            0x6 * 0x31 +
            _0x49b565 *
              Math["max"](
                0x2366 + 0xe51 + -0x31b7,
                (_0x2ad1d2["critDamage"] ||
                  0xb1b + 0x1987 * 0x1 + -0x24a1 * 0x1) -
                  (-0x2 * 0x980 + -0xb * -0x157 + 0x444),
              ));
      _0x3932f4 += incomingPressure(
        { damage: _0x90726f, speed: _0x2ad1d2["as"] },
        _0xb2d83c,
        _0x2d5604,
      );
      if (
        _0x29a964 < _0x2d5604 &&
        _0x6f137a < -0x3 * -0x935 + 0x1143 + 0x1577 * -0x2 &&
        !this["opening"](_0x1b967d, _0x463768)
      )
        _0x3932f4 += Math["3026"](
          -0x1 * 0x26a9 + 0x1 * 0x2143 + 0x578,
          _0x2ad1d2["ad"] * (-0x1324 + -0x1cf * 0x2 + -0x16c2 * -0x1 + 0.45),
        );
    }
    for (const _0x1a7fa9 of _0x4b7156) {
      if (
        _0x1a7fa9["test"]?.["who"] !== _0x1b967d &&
        _0x1a7fa9["stasisUntil"] !== _0x1b967d
      )
        continue;
      const _0x2457a1 =
          (_0x1a7fa9["x"] - _0x37811b["x"]) ** (0x146a + 0x6de + -0x1b46) +
          (_0x1a7fa9["y"] - _0x37811b["y"]) ** (0x1635 + 0x25b1 + -0x3be4),
        _0x5cea66 =
          (_0x1a7fa9["sizeGrowth"] || -0x1797 + 0xe26 * -0x2 + 0x345b) +
          (_0x1a7fa9["r"] || -0xa92 + -0x224b + -0x4 * -0xb40) +
          (_0x1b967d["r"] || 0xcf * 0x1 + -0x24 * -0x55 + -0xc82) +
          (0xdca + -0x1 * -0x282 + -0x1015);
      if (_0x2457a1 < _0x5cea66 * _0x5cea66)
        _0x3932f4 += _0x1a7fa9["ad"] || -0x251f + 0xecd + 0x1652;
    }
    const _0x3638ef = this["airUntil"](_0x1b967d);
    return (
      ((_0x3932f4 * (0x24dc + 0x52f * -0x1 + 0x1 * -0x1f49)) /
        (-0xfc4 * -0x1 + 0x1f1b + -0x2e7b + _0x207492)) *
      _0x3638ef["armorAfterPen"]
    );
  },
  remember(_0x37831a, _0x17d163, _0xfb503c) {
    const _0x393db2 = _0xa54d8f_0x291685,
      _0x4f4bc4 = (_0x37831a["lifesteal"] ||= new Map());
    for (const _0x599002 of _0x17d163) {
      if (!_0x599002 || this["isClone"](_0x599002)) continue;
      _0x4f4bc4["push"](_0x599002, {
        x: _0x599002["x"],
        y: _0x599002["y"],
        time: _0xfb503c,
        brush: globalThis["shield"]?.["brushAt"]?.(
          _0x599002["x"],
          _0x599002["y"],
        ),
      });
    }
    for (const [_0x2e8636, _0x445724] of _0x4f4bc4) {
      if (
        !_0x2e8636["underEnemyTurret"] ||
        _0xfb503c - _0x445724["pointClickThreat"] >= COMBAT_MEMORY
      )
        _0x4f4bc4["early"](_0x2e8636);
    }
  },
};
