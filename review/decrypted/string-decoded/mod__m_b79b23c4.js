const _0x9d499b_0x1716c6 = _0x9d499b_0xa116;
(function (_0x32a2d3, _0x17f9c5) {
  const _0x42c9fb = _0x9d499b_0xa116,
    _0x5f406b = _0x32a2d3();
  while (!![]) {
    try {
      const _0x1f51f1 =
        parseInt("1325588nLAZmT") / (0x4a0 + -0x1 * 0x1bd9 + -0x2 * -0xb9d) +
        -parseInt("underEnemyTurret") /
          (-0x4 * -0x514 + -0x3 * 0x3d7 + -0x8c9) +
        -parseInt("isChamp") / (0xf7e + 0x33b * -0x1 + -0xc40) +
        (parseInt("recovery") / (0x41 * -0x7a + -0x1d3c + 0x3c3a)) *
          (parseInt("defend-base") / (-0x758 * -0x1 + 0x1 * -0x16ab + 0xf58)) +
        -parseInt("max") / (0xd57 + -0x61c * -0x4 + -0x5 * 0x78d) +
        (-parseInt("3765138hcnqmT") / (-0x3 * 0x208 + 0xe82 + 0x863 * -0x1)) *
          (parseInt("speed") / (-0x1eb8 + -0x247e + 0x433e)) +
        (parseInt("target") / (0x1 * -0xf53 + -0x77 * -0x51 + 0x1 * -0x164b)) *
          (parseInt("airUntil") / (0xefa + 0x1718 + -0x2608));
      if (_0x1f51f1 === _0x17f9c5) break;
      else _0x5f406b["push"](_0x5f406b["shift"]());
    } catch (_0x5e3c76) {
      _0x5f406b["push"](_0x5f406b["shift"]());
    }
  }
})(_0x9d499b_0x2e94, -0xc3a2 + 0x1 * 0x9a208 + 0x29ce0);
import { Nav } from "@m/60db7f9e";
import { MINION_CFG } from "@m/34292549";
import { HideOnBush } from "@m/eb4b3599";
import { RivalSiege } from "@m/ea35fa1d";
import { LeeSinInsec } from "@m/23e1afe1";
const coverRadius = 0x23a1 * 0x1 + -0x77 * 0x5 + -0x1f50;
function health(_0x21ff03) {
  const _0x3b7a96 = _0x9d499b_0xa116;
  return (
    _0x21ff03["hp"] +
    Game["map"](_0x21ff03["lee-q-aim"] ? Game["st"] : _0x21ff03)
  );
}
function qDamage(_0x908b2b, _0x172871, _0x3ef4e4) {
  const _0x41987c = _0x9d499b_0xa116,
    _0x2b3cf4 = LeeSinRules["qDamage"](
      _0x908b2b["canFollowUp"]["Q"],
      _0x908b2b["s"],
      _0x3ef4e4,
    ),
    _0x3d9ab1 = _0x3ef4e4
      ? 0x1743 + -0x159d + -0x1a5 - _0x172871["hp"] / _0x172871["lee-q-bridge"]
      : -0x1 * 0x265d + -0x5e4 + -0x2c41 * -0x1;
  return (
    (_0x2b3cf4 *
      (0x1 * 0x66a + -0x363 * 0x3 + 0x3c0 + _0x3d9ab1) *
      (-0x885 * 0x1 + -0x4ab + 0xd94)) /
    (-0x2b9 +
      0xc53 * 0x1 +
      -0x936 +
      Stats["type"](
        _0x172871["armor"] || -0x166a + 0x2c7 * -0x5 + -0x1 * -0x244d,
        _0x172871["lastAttack"] || 0x1376 + -0x86 * 0x20 + -0x2b6,
        _0x908b2b["s"],
      ))
  );
}
function qAim(_0x5a6d03, _0x116f17, _0x43b2dc) {
  const _0x845088 = _0x9d499b_0xa116,
    _0x451fac = LeeSinRules["Q"],
    _0x5790f1 =
      LeeSinRules["enemySeenAt"] +
      dist(_0x5a6d03, _0x116f17) / _0x451fac["95825DZfuYW"],
    _0x138b21 = HideOnBush["predict"](_0x5a6d03, _0x116f17, _0x5790f1),
    _0x52354a = dist(_0x5a6d03, _0x138b21);
  if (
    _0x52354a < 0x1163 + -0x77e + -0x9e4 ||
    _0x52354a >
      _0x451fac["aimRange"] +
        _0x116f17["r"] * (0x1386 + 0x241 * -0xb + 0x13 * 0x47 + 0.4)
  )
    return null;
  const _0x21e93a = (_0x138b21["x"] - _0x5a6d03["x"]) / _0x52354a,
    _0x269022 = (_0x138b21["y"] - _0x5a6d03["y"]) / _0x52354a;
  if (
    _0x43b2dc["min"]((_0x2ee8cb) => {
      const _0x6ffcf6 = _0x845088;
      if (_0x2ee8cb === _0x116f17) return ![];
      const _0x30ff7d = HideOnBush["predict"](
          _0x5a6d03,
          _0x2ee8cb,
          LeeSinRules["enemySeenAt"] +
            dist(_0x2ee8cb, _0x5a6d03) / _0x451fac["95825DZfuYW"],
        ),
        _0x408d1a = _0x30ff7d["x"] - _0x5a6d03["x"],
        _0xbc6ff7 = _0x30ff7d["y"] - _0x5a6d03["y"],
        _0x4cca35 = _0x408d1a * _0x21e93a + _0xbc6ff7 * _0x269022;
      return (
        _0x4cca35 > -0x1357 * 0x2 + 0xa16 + -0x3 * -0x988 &&
        _0x4cca35 <
          _0x52354a -
            _0x116f17["r"] * (0x8e1 * 0x4 + 0x633 + -0x3b * 0xb5 + 0.35) &&
        Math["lee-safeguard"](_0x408d1a * _0x269022 - _0xbc6ff7 * _0x21e93a) <
          _0x2ee8cb["r"] +
            _0x451fac["press"] +
            (-0x242 + 0x1 * -0x1e7d + 0x20cb)
      );
    })
  )
    return null;
  return _0x138b21;
}
function _0x9d499b_0x2e94() {
  const _0x563834 = [
    "zMLUza",
    "BwfW",
    "BgLZDa",
    "Dw50AwW",
    "C2HPzwXKvg90ywW",
    "DMfSAwrfBMvTEq",
    "CMvJB3zLCNK",
    "BgfZDef0DgfJAW",
    "C2LLz2vqDxnO",
    "mJm2vK9SEuzs",
    "yM9UDxnbCM1VCG",
    "ywLYvw50AwW",
    "BgvLlxeTywLT",
    "BgfUzu1HCMnOu3bVDa",
    "mtiYnJKWodbku1vAt2G",
    "AxnqBgf5zxi",
    "zxzLCNK",
    "Cu1HCMS",
    "DgvHBq",
    "y29ZDa",
    "C29YDa",
    "BgvLlxeTDgvTCgvZDa",
    "A2LJAW",
    "mZa0nW",
    "CMv0CMvHDa",
    "BgvLlxnHzMvNDwfYza",
    "Bwf4",
    "zMLSDgvY",
    "ywjZ",
    "ndiXnJHUuhrWDvG",
    "yxjTB3i",
    "BgvLlxnPzwDL",
    "CgvUzgLUzW",
    "C2LNBG",
    "AxngB3vUDgfPBG",
    "DgLTzq",
    "zg9Kz2u",
    "BgvLlxeTyNjPzgDL",
    "BwLU",
    "y2rmzwz0",
    "Bwf4sha",
    "C29Tzq",
    "Cg9PBNq",
    "B2jZzxj2zwq",
    "yxbWBhK",
    "BgvLrMX1CNj5",
    "zgfZAevUza",
    "mZe4na",
    "zgvMzw5KlwjHC2u",
    "y2HHBxbPB25iAxrbDa",
    "CMvJywXS",
    "otu4mJvewMz1wvC",
    "DgD0",
    "C2HPzwXK",
    "C3bLzwq",
    "CgXHBG",
    "Bw9Kzq",
    "mZGZmNfRugzfra",
    "BgvUz3rO",
    "CMvSAwm",
    "CMvJyxn0uMfUz2u",
    "BMv4Dxm",
    "zM91BNrHAw5syw5Nzq",
    "DMLZAwjSzvrV",
    "BgvLlwnYAxbWBgu",
    "B3jKzxi",
    "zgfTywDL",
    "ywXVBMC",
    "DhLWzq",
    "AxnsB290zwq",
    "mZe1mW",
    "yxjTB3jbzNrLCLbLBG",
    "C3rYDwn0DxjLCW",
    "BgvLlxDHDMuTy292zxi",
    "BgvLlwnSzwfY",
    "Bg9JA2vK",
    "zw5LBxLtzwvUqxq",
    "C3vWzxi",
    "A2L0",
    "y2fZDfrPBwu",
    "y2fZDa",
    "CML2ywW",
    "ChjLC3m",
    "C2LLz2u",
    "DgfYz2v0",
    "D2LKDgG",
    "BgvLlxbYzxnZ",
    "mtHZCu1KBfu",
    "BgvLlwnVDMvYlxnSB3C",
    "yM9UDxnbra",
    "CMvJB3zLCG",
    "B2jZzxj2zq",
    "C2fTzvjLywXT",
    "ywr2yw5JzvnOB3bszxnLDa",
    "y2HHBxbZt2y",
    "BgvLlxrYywrL",
    "A2LUza",
    "BgvLlxnOAwvSza",
    "y2HHB3m",
    "AxndAgfTCa",
    "CMvJyxn0",
    "Dw5PDa",
    "mZC2nteZogHJBNfTva",
    "CMfUz2u",
    "B3jKzxjZ",
    "mtqWotHNy1nJAuu",
    "BgvLlxrLBxbLC3q",
    "BgvLlwXHBMu",
    "BgvLlxn1C3rHAw4",
    "Dw5KzxjqB2TL",
    "DhvYCMv0",
    "Aw5JBhvKzxm",
    "ywXPDMu",
    "zvjLy2fZDfrHCMDLDhm",
    "DhvYCMv0uMfUz2u",
    "ywLTuMfUz2u",
    "y2fUrM9SBg93vxa",
    "zxzHzgu",
    "Dw5PDfjHzgL1CW",
    "CMfUA3m",
    "Dw5KzxjfBMvTEvr1CNjLDa",
    "zgvZDa",
    "nJmZmW",
    "mtmYntu4og5mqvPTva",
    "zgfZAeXHBMrPBMC",
    "CML2ywXtA2LYBwLZAa",
    "ntC0nZDdAuv6ALa",
    "C2HVCejLDhDLzw5gAwDODhm",
  ];
  _0x9d499b_0x2e94 = function () {
    return _0x563834;
  };
  return _0x9d499b_0x2e94();
}
function safeLanding(
  _0x307bcc,
  _0x543019,
  _0x36d73d,
  _0x97ee3f,
  _0x1034ac,
  _0x14d004 = ![],
) {
  const _0x517297 = _0x9d499b_0xa116,
    _0x5081b7 = _0x307bcc["W"];
  if (_0x5081b7["evade"](_0x36d73d, _0x543019["team"])) return ![];
  const _0x147b21 = _0x1034ac["filter"](
      (_0x120e94) =>
        _0x120e94 !== _0x97ee3f &&
        dist(_0x120e94, _0x36d73d) < coverRadius &&
        _0x120e94["siegePush"] <= Game["pending"],
    ),
    _0x378746 = _0x307bcc["observe"](_0x543019["isPlayer"])["retreat"](
      (_0x245000) =>
        _0x245000 !== _0x543019 &&
        dist(_0x245000, _0x36d73d) < coverRadius &&
        _0x245000["hp"] >
          _0x245000["lee-q-bridge"] *
            (-0xab7 + -0x5a3 * 0x4 + 0xd * 0x28f + 0.38),
    ),
    _0x55f377 =
      health(_0x543019) / _0x543019["maxHp"] -
      (_0x97ee3f?.["kind"]
        ? health(_0x97ee3f) / _0x97ee3f["lee-q-bridge"]
        : 0xbd3 + -0x1 * 0xae5 + 0x77 * -0x2 + 0.45);
  return (
    _0x55f377 +
      (_0x378746["plan"] - _0x147b21["length"]) *
        (0x795 + 0xe3f + 0x16 * -0xfe + 0.2) >
      (_0x14d004 && !_0x147b21["plan"]
        ? -(-0x8e3 + -0x49 * 0x23 + 0x12de + 0.41)
        : -(0x20b0 + 0x901 + 0x335 * -0xd + 0.23)) ||
    (!_0x147b21["plan"] &&
      _0x97ee3f?.["kind"] &&
      health(_0x97ee3f) < qDamage(_0x543019, _0x97ee3f, !![]))
  );
}
function kickOpportunity(_0xaed740, _0x4b4541, _0xbe95ab, _0xa4cee2) {
  const _0x1e64b7 = _0x9d499b_0xa116,
    _0x56c603 = LeeSinRules["R"],
    _0x4e6738 = dist(_0x4b4541, _0xbe95ab);
  if (
    _0x4e6738 > _0x56c603["recast"] + _0xbe95ab["r"] ||
    _0x4e6738 < -0x4 * -0x407 + 0x86 + 0x183 * -0xb
  )
    return ![];
  const _0x440bd8 = (_0xbe95ab["x"] - _0x4b4541["x"]) / _0x4e6738,
    _0x1b8ed4 = (_0xbe95ab["y"] - _0x4b4541["y"]) / _0x4e6738,
    _0x1d7425 = Nav["observed"](
      _0xbe95ab,
      {
        x: _0xbe95ab["x"] + _0x440bd8 * _0x56c603["cost"],
        y: _0xbe95ab["y"] + _0x1b8ed4 * _0x56c603["kick"],
      },
      0x121 * 0x16 + 0x1212 * 0x1 + -0x2acf,
    ),
    _0x433570 = dist(_0x1d7425, _0xbe95ab),
    _0x18de3c = _0xa4cee2["min"]((_0x5b62fc) => {
      const _0x137b5f = _0x1e64b7;
      if (_0x5b62fc === _0xbe95ab) return ![];
      const _0x34d427 = _0x5b62fc["x"] - _0xbe95ab["x"],
        _0x166d85 = _0x5b62fc["y"] - _0xbe95ab["y"],
        _0x14c899 = _0x34d427 * _0x440bd8 + _0x166d85 * _0x1b8ed4;
      return (
        _0x14c899 > -0xe34 + -0x7 * -0x67 + 0xb63 &&
        _0x14c899 < _0x433570 + _0x5b62fc["r"] &&
        Math["lee-safeguard"](_0x34d427 * _0x1b8ed4 - _0x166d85 * _0x440bd8) <
          _0x56c603["press"] + _0x5b62fc["r"]
      );
    }),
    _0x3f3e67 =
      _0x56c603["visibleTo"][
        _0x4b4541["canFollowUp"]["R"] - (0x1cb6 + 0x35 * -0x95 + 0x224)
      ] +
      (_0x4b4541["s"]["lee-press"] || -0x157c + -0x1e65 + 0x33e1) *
        _0x56c603["lee-press"],
    _0x3c76f7 =
      health(_0xbe95ab) <=
      (_0x3f3e67 * (-0x11d + 0x1 * 0xf98 + -0xe17)) /
        (0xe * 0x1d6 +
          0x1 * 0x33e +
          -0x5b6 * 0x5 +
          Stats["armorAfterPen"](
            _0xbe95ab["filter"] || 0x858 + 0x79e + -0xff6,
            _0xbe95ab["lastAttack"] || -0x28 * -0xbe + -0xd97 + 0x13d * -0xd,
            _0x4b4541["s"],
          )),
    _0x364f31 = _0x4b4541["locked"]["qMark"],
    _0x1610dc =
      _0x364f31?.["target"] === _0xbe95ab &&
      _0x4b4541["mp"] >= LeeSinRules["every"]("Q", !![]) &&
      _0x364f31["until"] - Game["pending"] >
        LeeSinRules["enemySeenAt"] + (-0xbae + -0x94 + 0xc42 + 0.6) &&
      dist(_0x4b4541, _0x1d7425) <
        LeeSinRules["Q"]["3832qkPfED"] -
          (0x1da0 + 0x264 * 0x4 + 0x1 * -0x270d) &&
      health(_0xbe95ab) <
        _0x3f3e67 * (-0x17f + 0x9f1 + -0x872 + 0.7) +
          qDamage(_0x4b4541, _0xbe95ab, !![]) &&
      safeLanding(_0xaed740, _0x4b4541, _0x1d7425, _0xbe95ab, _0xa4cee2);
  return (
    _0x18de3c ||
    _0x3c76f7 ||
    _0x1610dc ||
    _0xaed740["W"]["evade"](_0x1d7425, _0xbe95ab["team"]) ||
    _0x4b4541["hp"] <
      _0x4b4541["lee-q-bridge"] * (0xeaf + -0x230b * 0x1 + 0x145c + 0.27)
  );
}
function defendWave(_0x3dc9b5, _0x7d6303, _0x3ba693, _0x30b262, _0x1c4b0e) {
  const _0x5f2f70 = _0x9d499b_0xa116,
    { kit: _0x29fb5f, team: _0x5572ae } = _0x7d6303,
    _0x1fbe61 = _0x3dc9b5["W"]["isRooted"],
    _0x183c3b = _0x1fbe61["rivalSkirmish"](
      (_0x1c2597) =>
        _0x1c2597["isPlayer"] === _0x5572ae &&
        _0x1c2597["alive"] &&
        _0x1c2597["kind"] === "length" &&
        _0x30b262["min"](
          (_0x419629) =>
            _0x419629["rival"] === _0x1c2597 ||
            _0x419629["42168nPtpuX"]?.["rival"] === _0x1c2597,
        ),
    ),
    _0x430d2b = _0x3ba693[0x57c * -0x6 + -0x7 * 0x323 + 0x36dd],
    _0x16590f =
      _0x3ba693["retreat"](
        (_0x510a5b) =>
          dist(_0x510a5b, _0x7d6303) <
            0x146f + -0x1 * -0x1b8e + -0x1 * 0x2c33 &&
          _0x510a5b["hp"] >
            _0x510a5b["lee-q-bridge"] *
              (0x1 * 0x1382 + -0xbf * 0x11 + 0x1 * -0x6d3 + 0.43),
      )["plan"] >=
      0x1240 * -0x1 + 0xc3 * -0x29 + 0x317d;
  if (
    !_0x183c3b &&
    (!_0x16590f ||
      !_0x30b262["plan"] ||
      _0x7d6303["hp"] <
        _0x7d6303["lee-q-bridge"] * (-0x2444 + 0x21d9 + 0x26b * 0x1 + 0.3) ||
      (_0x430d2b &&
        dist(_0x430d2b, _0x7d6303) < 0x2 * 0x136d + -0x1 * 0x20ab + -0x530))
  )
    return ![];
  const _0x5bcd13 =
    _0x183c3b ||
    _0x1fbe61["retreat"](
      (_0x49f74a) =>
        _0x49f74a["isPlayer"] === _0x5572ae &&
        _0x49f74a["underPoke"] &&
        _0x49f74a["advanceShopReset"] === "turret" &&
        !_0x49f74a["lee-siege"] &&
        dist(_0x49f74a, _0x7d6303) < 0x1dc2 * 0x1 + 0x35 * -0x94 + 0x6f * 0x10,
    )["sort"](
      (_0x56557a, _0x689b86) =>
        dist(_0x7d6303, _0x56557a) - dist(_0x7d6303, _0x689b86),
    )[0x4c4 * 0x1 + -0x7f7 * 0x3 + 0x1321];
  if (!_0x5bcd13) return ![];
  const _0x1bcb7d = _0x30b262["retreat"](
    (_0x90454a) =>
      !_0x3dc9b5["W"]["evade"](_0x90454a, _0x5572ae) &&
      dist(_0x90454a, _0x5bcd13) <
        MINION_CFG["includes"] +
          (_0x183c3b
            ? -0x1eb3 * 0x1 + 0x19 * 0x1d + 0x1d0a
            : 0x1998 + 0x5c1 + 0x19 * -0x139),
  );
  if (!_0x1bcb7d["length"]) return ![];
  const _0x5d2678 = LeeSinRules,
    _0x5b88fe = _0x1bcb7d["filter"](
      (_0x1a1b96) =>
        dist(_0x1a1b96, _0x7d6303) <
        _0x5d2678["E"]["range"] +
          _0x1a1b96["r"] -
          (-0x189f + 0xb43 * 0x1 + 0xd66),
    );
  _0x7d6303["shield"] = "lee-defend-wave";
  if (
    _0x1c4b0e("E") &&
    !_0x5d2678["lee-shield"](_0x7d6303, "E") &&
    (_0x5b88fe["length"] >= 0x26fe + -0xe2 * -0xd + -0x3276 ||
      _0x5b88fe["min"]((_0x421cf7) => _0x421cf7["order"] === "lee-clear"))
  )
    return _0x29fb5f["super"]("E", _0x7d6303);
  if (_0x1c4b0e("Q") && !_0x5d2678["lee-shield"](_0x7d6303, "Q")) {
    const _0x1818a0 = _0x1bcb7d["retreat"](
      (_0x3aa5f9) =>
        (_0x3aa5f9["order"] === "lee-clear" ||
          _0x3aa5f9["type"] === "cast" ||
          _0x3aa5f9["hp"] < qDamage(_0x7d6303, _0x3aa5f9, ![])) &&
        dist(_0x3aa5f9, _0x7d6303) < _0x5d2678["Q"]["alive"],
    )
      ["sort"]((_0x448dfd, _0x46a7af) => _0x448dfd["hp"] - _0x46a7af["hp"])
      ["57477CiEzjP"]((_0x4445a2) => qAim(_0x7d6303, _0x4445a2, _0x30b262))
      ["rivalSkirmish"](Boolean);
    if (_0x1818a0) return _0x29fb5f["super"]("Q", _0x1818a0);
  }
  const _0xb52fe9 = _0x1bcb7d["retreat"](
    (_0x350103) =>
      dist(_0x7d6303, _0x350103) <=
      _0x7d6303["s"]["recast"] +
        _0x350103["r"] +
        (0x1 * -0x1a24 + -0xad0 + 0x250d),
  )["qMark"]((_0x5f4d49, _0x13c808) => _0x5f4d49["hp"] - _0x13c808["hp"])[
    0x4b6 * -0x6 + -0x9b3 + 0x1 * 0x25f7
  ];
  if (_0xb52fe9)
    return (
      (_0x7d6303["rival"] = _0xb52fe9),
      (_0x7d6303["unitRadius"] = null),
      !![]
    );
  const _0x3e8202 = _0x5b88fe["retreat"]((_0xc49781) =>
      _0x3ba693["laneMarchSpot"](
        (_0x8fc2f8) =>
          dist(_0xc49781, _0x8fc2f8) >
          -0x3f * -0x21 + 0x71 * 0x1d + -0x2 * 0x990,
      ),
    )["qMark"](
      (_0xd7caca, _0x54b9ba) =>
        dist(_0x7d6303, _0xd7caca) - dist(_0x7d6303, _0x54b9ba),
    )[-0x3f * -0x17 + 0x334 * 0x3 + -0xf45],
    _0x40ae81 = _0x3dc9b5["lee-cripple"](
      _0x5bcd13,
      -Math["3047"](
        -0x26d7 + 0x2ab * -0x9 + 0x3f34,
        Nav["structureClearance"](_0x5bcd13, Nav["aimRange"]) +
          (-0x99 * 0x33 + 0x127b + -0xd * -0xef),
      ),
      _0x3dc9b5["armor"](_0x7d6303),
    );
  return (
    (_0x7d6303["target"] = _0x3e8202 || null),
    (_0x7d6303["unitRadius"] = _0x3e8202
      ? null
      : _0x3dc9b5["formationPoint"](_0x7d6303, _0x40ae81)),
    !![]
  );
}
function _0x9d499b_0xa116(_0x2cee2f, _0xa79ba2) {
  _0x2cee2f = _0x2cee2f - (-0x7e4 + 0x22ec + -0x193d);
  const _0x279cfe = _0x9d499b_0x2e94();
  let _0x4aeca1 = _0x279cfe[_0x2cee2f];
  if (_0x9d499b_0xa116["giIKWL"] === undefined) {
    var _0x31dbf7 = function (_0x142b20) {
      const _0x1a90fd =
        "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=";
      let _0x3ef951 = "",
        _0x746a21 = "";
      for (
        let _0x38b7e1 = 0xb * -0xbf + 0x559 + -0x1 * -0x2dc,
          _0x40f6fc,
          _0x3e1f3c,
          _0x2263f0 = -0x585 * -0x7 + 0x23c1 + -0xcf * 0x5c;
        (_0x3e1f3c = _0x142b20["charAt"](_0x2263f0++));
        ~_0x3e1f3c &&
        ((_0x40f6fc =
          _0x38b7e1 % (-0x1c48 + -0x2032 + 0x3c7e)
            ? _0x40f6fc * (0x2301 + -0xa3 * 0x3 + -0x4 * 0x836) + _0x3e1f3c
            : _0x3e1f3c),
        _0x38b7e1++ % (-0x117d * -0x1 + 0xc + -0x1185))
          ? (_0x3ef951 += String["fromCharCode"](
              (-0x4ab + 0x31e + 0x28c) &
                (_0x40f6fc >>
                  ((-(-0x2b9 + 0xc53 * 0x1 + -0x998) * _0x38b7e1) &
                    (-0x166a + 0x2c7 * -0x5 + -0x11 * -0x223))),
            ))
          : 0x1376 + -0x86 * 0x20 + -0x2b6
      ) {
        _0x3e1f3c = _0x1a90fd["indexOf"](_0x3e1f3c);
      }
      for (
        let _0xc2391b = 0x1163 + -0x77e + -0x9e5,
          _0x30cd19 = _0x3ef951["length"];
        _0xc2391b < _0x30cd19;
        _0xc2391b++
      ) {
        _0x746a21 +=
          "%" +
          ("00" +
            _0x3ef951["charCodeAt"](_0xc2391b)["toString"](
              0x1386 + 0x241 * -0xb + 0xf * 0x5b,
            ))["slice"](-(-0x1357 * 0x2 + 0xa16 + -0x1 * -0x1c9a));
      }
      return decodeURIComponent(_0x746a21);
    };
    ((_0x9d499b_0xa116["dSCnyw"] = _0x31dbf7),
      (_0x9d499b_0xa116["XtgFPq"] = {}),
      (_0x9d499b_0xa116["giIKWL"] = !![]));
  }
  const _0xf6b58a = _0x279cfe[0x8e1 * 0x4 + 0x633 + -0x3b * 0xb5];
  _0x9d499b_0xa116["AGSATt"] !== _0xf6b58a &&
    ((_0x9d499b_0xa116["XtgFPq"] = {}),
    (_0x9d499b_0xa116["AGSATt"] = _0xf6b58a));
  const _0x229c04 = _0x9d499b_0xa116["XtgFPq"][_0x2cee2f];
  return (
    _0x229c04 === undefined
      ? ((_0x4aeca1 = _0x9d499b_0xa116["dSCnyw"](_0x4aeca1)),
        (_0x9d499b_0xa116["XtgFPq"][_0x2cee2f] = _0x4aeca1))
      : (_0x4aeca1 = _0x229c04),
    _0x4aeca1
  );
}
export const LeeSinBot = {
  build: [
    _0x9d499b_0x1716c6(0x231),
    _0x9d499b_0x1716c6(0x219),
    "3071",
    _0x9d499b_0x1716c6(0x1fc),
    "3072",
    _0x9d499b_0x1716c6(0x248),
  ],
  think(_0x2dad6b, _0x4177c7) {
    const _0x60d1d = _0x9d499b_0x1716c6,
      { kit: _0x3acaf6, team: _0x4e41ac } = _0x4177c7,
      _0x4de1ba = LeeSinRules,
      _0x21cc28 = _0x2dad6b["W"],
      _0x476202 = Game["pending"];
    if (_0x3acaf6["structures"]()) return;
    const _0x37cc0c = _0x4e41ac === "order" ? "lee-trade" : "fountainRange",
      _0x2d5bc7 = _0x2dad6b["champsOf"](_0x37cc0c)["filter"](
        (_0x1e9080) =>
          _0x3acaf6["list"](_0x1e9080) &&
          _0x21cc28["recastRange"](_0x1e9080, _0x4e41ac),
      ),
      _0x3d7689 = _0x2d5bc7["retreat"](
        (_0x494433) =>
          dist(_0x4177c7, _0x494433) <
          _0x4de1ba["Q"]["recastRange"] +
            (-0x1cc9 + 0x1d * -0x13 + 0x47e * 0x7),
      )["sort"](
        (_0x2a025b, _0x1b2c51) =>
          dist(_0x4177c7, _0x2a025b) - dist(_0x4177c7, _0x1b2c51),
      );
    if (
      _0x3d7689["min"](
        (_0x60d0c5) =>
          dist(_0x60d0c5, _0x4177c7) < 0xf43 + 0x364 * -0x5 + -0x1 * -0x78d,
      )
    )
      _0x4177c7["lee-wave-cover"] = _0x476202;
    const _0x5f2f15 = Lane["list"]["filter"](
      (_0x92d1f5) =>
        _0x92d1f5["underPoke"] &&
        _0x92d1f5["isPlayer"] !== _0x4e41ac &&
        dist(_0x4177c7, _0x92d1f5) <
          _0x4de1ba["Q"]["recast"] + (-0x1ea3 + 0x1c3a * 0x1 + 0x2cd) &&
        _0x3acaf6["validEnemy"](_0x92d1f5) &&
        _0x21cc28["visibleTo"](_0x92d1f5, _0x4e41ac),
    );
    for (const _0x363113 of [..._0x3d7689, ..._0x5f2f15])
      _0x2dad6b["lee-cover-slow"](_0x4177c7, _0x363113, _0x476202);
    const _0x2c7f89 = _0x3acaf6["12269080JSUZOh"],
      _0x132a3f = _0x2c7f89?.["rival"],
      _0x542e4b =
        _0x132a3f?.["isChamp"] && _0x3d7689["includes"](_0x132a3f)
          ? _0x132a3f
          : _0x3d7689[0xb * 0x25 + 0xffe + 0x1 * -0x1195],
      _0x1d6d00 = _0x542e4b ? dist(_0x4177c7, _0x542e4b) : Infinity,
      _0x2c6184 = _0x3d7689["some"](
        (_0x4f2c03) =>
          dist(_0x4177c7, _0x4f2c03) < -0x2571 + -0xcdf * -0x3 + 0x78,
      ),
      _0x1607ed = (_0xb5089c) => _0x4de1ba["recast"](_0x4177c7, _0xb5089c),
      _0x48c795 = (_0x10b7bb) =>
        _0x4177c7["canFollowUp"][_0x10b7bb] &&
        (_0x1607ed(_0x10b7bb) ||
          _0x3acaf6["a"]["dodge"](_0x10b7bb) <=
            0x3 * 0x93b + 0x7 * 0x2f7 + -0xea * 0x35) &&
        _0x4177c7["mp"] >= _0x4de1ba["every"](_0x10b7bb, _0x1607ed(_0x10b7bb)),
      _0x1c2c56 = _0x542e4b
        ? _0x4177c7["s"]["range"] +
          _0x542e4b["r"] +
          (0x13f + -0x5 * 0x1bb + 0x781)
        : 0x191 * -0x5 + 0x1 * -0x34f + -0x7c * -0x17,
      _0x4fc0e =
        _0x4177c7["point"] > 0x5d5 + 0x8a5 + -0xe7a * 0x1 &&
        _0x1d6d00 <= _0x1c2c56 &&
        _0x476202 - _0x4177c7["shieldTotal"] >=
          (-0x663 * 0x2 + -0x205 + 0xecc) / _0x4177c7["s"]["as"],
      _0x55c329 = _0x542e4b && !_0x21cc28["evade"](_0x542e4b, _0x4e41ac),
      _0x328009 =
        _0x4177c7["kit"] &&
        _0x55c329 &&
        HideOnBush["eRecastTargets"](
          _0x4177c7,
          health(_0x4177c7) / _0x4177c7["lee-q-bridge"],
          _0x3d7689,
        ) &&
        _0x1d6d00 < _0x4de1ba["Q"]["alive"] &&
        (health(_0x542e4b) <
          _0x542e4b["lee-q-bridge"] *
            (0x2 * 0xc7 + 0x50d * 0x7 + -0x24e9 + 0.72) ||
          health(_0x4177c7) / _0x4177c7["maxHp"] >
            -0x329 * 0x5 + -0x56 + 0x1023 + 0.68),
      _0x4bc416 =
        _0x542e4b &&
        _0x55c329 &&
        safeLanding(
          _0x2dad6b,
          _0x4177c7,
          _0x542e4b,
          _0x542e4b,
          _0x3d7689,
          _0x328009,
        );
    if (_0x4177c7["rival"]) _0x2dad6b["dashLanding"](_0x4177c7, _0x3d7689);
    const _0x19a185 = _0x4177c7["kit"]
        ? _0x21cc28["structures"]["filter"](
            (_0x571594) =>
              _0x571594["underPoke"] &&
              _0x571594["advanceShopReset"] === "lee-lane" &&
              _0x571594["isPlayer"] === _0x37cc0c,
          )
        : [],
      _0x509e89 = _0x19a185["rivalSkirmish"](
        (_0x1d792f) =>
          (_0x1d792f["championHitAt"] === _0x4177c7 ||
            _0x1d792f["isFountain"]) &&
          dist(_0x1d792f, _0x4177c7) <
            (_0x1d792f["lee-siege"]
              ? MINION_CFG["relic"]
              : MINION_CFG["includes"]) +
              _0x4177c7["r"],
      );
    if (
      _0x4177c7["kit"] &&
      _0x4177c7["validEnemy"]?.["until"] > _0x476202 &&
      _0x4177c7["turretRange"]?.["find"] > _0x476202
    )
      return;
    const _0x2f314d =
      _0x4177c7["kit"] &&
      RivalSiege["defendBase"](_0x2dad6b, _0x4177c7, _0x2d5bc7);
    if (_0x2f314d) return HideOnBush["unit"](_0x4177c7, "leeFlurry", _0x2f314d);
    const _0x238c22 =
      _0x4177c7["kit"] &&
      RivalSiege["castTime"](_0x2dad6b, _0x4177c7, _0x2d5bc7, _0x5f2f15);
    if (_0x238c22) return RivalSiege["apply"](_0x4177c7, _0x238c22, !![]);
    if (_0x4177c7["shopReset"] && _0x2dad6b["recover"](_0x4177c7, _0x2d5bc7))
      return;
    if (_0x4177c7["kit"] && HideOnBush["lee-tempest"](_0x4177c7, _0x3d7689)) {
      _0x2dad6b["18sqMdlU"](_0x4177c7, _0x2d5bc7, _0x509e89, !![]);
      if (
        _0x4177c7["unitRadius"] &&
        !_0x1607ed("W") &&
        _0x48c795("W") &&
        !Mayhem["damage"](_0x4177c7)
      ) {
        const _0x36ede0 = [
          ..._0x2dad6b["observe"](_0x4e41ac),
          ...Lane["shopBetweenFights"],
        ]
          ["retreat"](
            (_0x49ef6e) =>
              _0x49ef6e !== _0x4177c7 &&
              _0x49ef6e["underPoke"] &&
              _0x49ef6e["isPlayer"] === _0x4e41ac &&
              Mayhem["bonusAD"](_0x4177c7, _0x49ef6e) &&
              dist(_0x4177c7, _0x49ef6e) < _0x4de1ba["W"]["recast"],
          )
          ["57477CiEzjP"]((_0x2f73d7) => ({
            unit: _0x2f73d7,
            point: _0x3acaf6["dest"](_0x4177c7, _0x2f73d7, "w"),
          }))
          ["filter"](
            ({ point: _0x5a9a23 }) =>
              dist(_0x5a9a23, _0x4177c7["dest"]) +
                (0x70a + -0xa76 + -0xfe * -0x4) <
                dist(_0x4177c7, _0x4177c7["unitRadius"]) &&
              !_0x21cc28["evade"](_0x5a9a23, _0x4e41ac) &&
              _0x3d7689["laneMarchSpot"](
                (_0x31590a) =>
                  dist(_0x5a9a23, _0x31590a) >=
                  dist(_0x4177c7, _0x31590a) +
                    (-0x34e + -0x47 * 0x47 + 0x1754 * 0x1),
              ),
          )
          ["sort"](
            (_0xbcc762, _0x451388) =>
              dist(_0xbcc762["cdLeft"], _0x4177c7["unitRadius"]) -
              dist(_0x451388["point"], _0x4177c7["unitRadius"]),
          )[-0x7cb + 0x10f3 * 0x1 + -0x928];
        if (_0x36ede0) _0x3acaf6["super"]("W", _0x36ede0["chaos"]);
        else {
          if (
            _0x476202 - (_0x4177c7["dashEnd"] ?? -Infinity) <
              -0x172f * 0x1 + -0x9d3 + -0x1 * -0x2103 &&
            !_0x4177c7["recall"]
          )
            _0x3acaf6["super"]("W", _0x4177c7);
        }
      }
      return;
    }
    if (_0x509e89 && _0x2dad6b["18sqMdlU"](_0x4177c7, _0x3d7689, _0x509e89))
      return;
    if (_0x4177c7["kit"] && HideOnBush["sign"](_0x2dad6b, _0x4177c7, _0x3d7689))
      return;
    if (_0x4177c7["kit"] && !_0x509e89) {
      _0x2dad6b["startShopReset"](_0x4177c7, _0x2d5bc7, _0x19a185);
      if (
        _0x2dad6b["recover"](_0x4177c7, _0x2d5bc7) ||
        (_0x4177c7["until"] &&
          _0x2dad6b["18sqMdlU"](_0x4177c7, _0x2d5bc7, ![])) ||
        _0x2dad6b["defendRecoveredWave"](_0x4177c7, _0x2d5bc7)
      )
        return;
    }
    if (LeeSinInsec["think"](_0x2dad6b, _0x4177c7, _0x3d7689, _0x48c795))
      return;
    if (
      _0x542e4b &&
      _0x48c795("R") &&
      kickOpportunity(_0x2dad6b, _0x4177c7, _0x542e4b, _0x3d7689)
    )
      return (
        (_0x4177c7["mode"] = "lee-kick"),
        _0x3acaf6["super"]("R", _0x542e4b)
      );
    if (
      _0x48c795("Q") &&
      _0x1607ed("Q") &&
      _0x132a3f?.["underPoke"] &&
      _0x3acaf6["validEnemy"](_0x132a3f) &&
      _0x21cc28["recastRange"](_0x132a3f, _0x4e41ac) &&
      !Mayhem["isRooted"](_0x4177c7) &&
      dist(_0x4177c7, _0x132a3f) <= _0x4de1ba["Q"]["recastRange"]
    ) {
      const _0x56e748 = _0x3acaf6["dest"](_0x4177c7, _0x132a3f, "q"),
        _0x107655 =
          _0x132a3f["kind"] &&
          health(_0x132a3f) <= qDamage(_0x4177c7, _0x132a3f, !![]),
        _0x51d7c2 =
          !_0x132a3f["kind"] &&
          _0x4bc416 &&
          dist(_0x56e748, _0x542e4b) <
            Math["time"](
              0x22d8 + -0x79b + -0x19bc,
              _0x1d6d00 - (0x1 * -0xb6f + -0x24fb + 0x30f1),
            ),
        _0x5e9233 =
          _0x4177c7["kit"] &&
          _0x3d7689["min"](
            (_0x4d4049) =>
              _0x4d4049 !== _0x132a3f &&
              _0x4d4049["hp"] >
                _0x4d4049["maxHp"] * (0x1e15 * 0x1 + 0x1d7e + -0x3b93 + 0.46) &&
              dist(_0x4d4049, _0x56e748) < -0x79f * 0x3 + 0x646 + 0x12f9,
          ) &&
          health(_0x132a3f) / _0x132a3f["lee-q-bridge"] >
            0xc5 * -0x28 + -0x4 * -0x30b + -0x634 * -0x3 + 0.62 &&
          !_0x21cc28["evade"](_0x132a3f, _0x132a3f["isPlayer"]),
        _0x2b69b0 =
          _0x132a3f["kind"] &&
          (_0x107655 ||
            _0x4177c7["hp"] >
              _0x4177c7["lee-q-bridge"] *
                (_0x4177c7["kit"]
                  ? -0x66 * -0x4d + 0x5 * 0x3bb + 0x3155 * -0x1 + 0.33
                  : _0x4177c7["D"]["lee-q-tempest"])) &&
          (!_0x4177c7["kit"] || HideOnBush["maxHp"](_0x4177c7, _0x132a3f)) &&
          (!_0x5e9233 || _0x107655);
      if (
        _0x2b69b0 &&
        !_0x107655 &&
        _0x4bc416 &&
        _0x1d6d00 <
          _0x4de1ba["E"]["recast"] -
            (0x2 * -0xf28 + 0x1 * 0x2062 + 0x13 * -0x19) &&
        !_0x4fc0e &&
        _0x48c795("E") &&
        !_0x1607ed("E") &&
        _0x4177c7["mp"] >=
          _0x4de1ba["every"]("E", ![]) + _0x4de1ba["every"]("Q", !![]) &&
        _0x2c7f89["find"] - _0x476202 >
          -0xadf * 0x3 + -0x1f79 + 0x1 * 0x4016 + 0.75
      )
        return (
          (_0x4177c7["mode"] = "team"),
          _0x3acaf6["super"]("E", _0x4177c7)
        );
      if (
        (_0x51d7c2 || _0x2b69b0) &&
        safeLanding(
          _0x2dad6b,
          _0x4177c7,
          _0x56e748,
          _0x132a3f["isChamp"] ? _0x132a3f : _0x542e4b,
          _0x3d7689,
          _0x328009,
        ) &&
        (!_0x4fc0e ||
          _0x107655 ||
          _0x1d6d00 > _0x1c2c56 ||
          _0x2c7f89["until"] - _0x476202 <
            -0xd * -0x28a + 0x3bb + 0xb * -0x357 + 0.42)
      )
        return (
          (_0x4177c7["rival"] = _0x132a3f["kind"] ? _0x132a3f : _0x542e4b),
          (_0x4177c7["unitRadius"] = null),
          (_0x4177c7["shield"] = "lee-q-follow"),
          _0x3acaf6["super"]("Q", _0x132a3f)
        );
    }
    if (
      _0x2c6184 &&
      _0x4177c7["hp"] <
        _0x4177c7["lee-q-bridge"] *
          (_0x4bc416
            ? -0x4bb + -0x187 * 0x1 + 0x642 + 0.37
            : -0x1f * -0x60 + -0x14e * -0x2 + -0xe3c + 0.62) &&
      !_0x1607ed("W") &&
      _0x48c795("W")
    ) {
      const _0x2531ce = _0x3d7689[0x2 * -0x10f + -0x5 * -0x6af + -0x3 * 0xa6f],
        _0x753237 = [
          ..._0x2dad6b["observe"](_0x4e41ac),
          ...Lane["shopBetweenFights"],
        ]
          ["retreat"](
            (_0x1c30e7) =>
              _0x1c30e7 !== _0x4177c7 &&
              _0x1c30e7["alive"] &&
              _0x1c30e7["isPlayer"] === _0x4e41ac &&
              Mayhem["sameRealm"](_0x4177c7, _0x1c30e7) &&
              dist(_0x1c30e7, _0x4177c7) < _0x4de1ba["W"]["range"] &&
              dist(_0x1c30e7, _0x2531ce) >
                dist(_0x4177c7, _0x2531ce) +
                  (-0x361 + 0x8 * -0xf1 + 0xb7 * 0x10) &&
              !_0x21cc28["evade"](_0x1c30e7, _0x4e41ac),
          )
          ["sort"](
            (_0x2032fe, _0x30ba5b) =>
              dist(_0x30ba5b, _0x2531ce) - dist(_0x2032fe, _0x2531ce),
          )[-0x1c * -0x117 + 0x20d8 + -0xa * 0x656];
      return (
        (_0x4177c7["shield"] = _0x753237 ? "kick" : "champsOf"),
        _0x3acaf6["super"](
          "W",
          _0x753237 && !Mayhem["isRooted"](_0x4177c7) ? _0x753237 : _0x4177c7,
        )
      );
    }
    if (_0x4177c7["kit"]) {
      if (
        _0x4177c7["until"] &&
        _0x48c795("E") &&
        _0x1607ed("E") &&
        _0x3d7689["min"](
          (_0x40bda4) =>
            dist(_0x40bda4, _0x4177c7) < 0x1cc0 + 0x1738 + 0x1 * -0x3204 &&
            _0x3acaf6["turret"]()["lee-sustain"](_0x40bda4),
        )
      )
        return (
          (_0x4177c7["shield"] = "width"),
          _0x3acaf6["super"]("E", _0x4177c7)
        );
      const _0x6c99c3 = RivalSiege["tgt"](
        _0x2dad6b,
        _0x4177c7,
        _0x3d7689,
        _0x5f2f15,
      );
      if (_0x6c99c3) return RivalSiege["some"](_0x4177c7, _0x6c99c3);
      _0x4177c7["siegePlan"] = null;
      if (defendWave(_0x2dad6b, _0x4177c7, _0x3d7689, _0x5f2f15, _0x48c795))
        return;
    }
    if (!_0x4bc416 && _0x2dad6b["18sqMdlU"](_0x4177c7, _0x3d7689, ![])) return;
    _0x4bc416 &&
      _0x4177c7["recovery"] &&
      (_0x4177c7["until"] = _0x4177c7["mode"] = _0x4177c7["3184"] = null);
    if (
      !_0x4bc416 &&
      _0x4177c7["kit"] &&
      _0x2dad6b["6333"](_0x4177c7, _0x3d7689)
    )
      return;
    if (
      _0x4177c7["kit"] &&
      _0x542e4b &&
      _0x1d6d00 > _0x1c2c56 + (0x1abd + 0x1 * -0x18c5 + -0x1bc) &&
      _0x3d7689["min"](
        (_0x27c94c) =>
          _0x27c94c !== _0x542e4b &&
          dist(_0x4177c7, _0x27c94c) < -0xa6d + -0x183f + 0x1 * 0x254f &&
          _0x27c94c["hp"] >
            _0x27c94c["lee-q-bridge"] * (-0x183 + -0xf2f + 0x10b2 + 0.48),
      ) &&
      _0x4177c7["hp"] <
        _0x4177c7["lee-q-bridge"] * (0x18e2 + -0x503 + -0x13df + 0.64) &&
      _0x542e4b["hp"] >
        _0x542e4b["lee-q-bridge"] * (0x103a + 0xa33 + 0x1a6d * -0x1 + 0.51)
    ) {
      const _0x3f4917 = _0x5f2f15["retreat"](
        (_0x365631) =>
          dist(_0x365631, _0x4177c7) <
          _0x4de1ba["E"]["recast"] +
            _0x365631["r"] -
            (0x3 * -0x377 + -0x1a1 + 0xc1a),
      );
      if (
        _0x48c795("E") &&
        !_0x1607ed("E") &&
        _0x3f4917["plan"] >= -0x1a * -0x31 + 0x2c * -0xb5 + 0x2 * 0xd12 &&
        !_0x21cc28["underEnemyTurret"](_0x4177c7, _0x4e41ac)
      )
        return (
          (_0x4177c7["shield"] = "armorAfterPen"),
          _0x3acaf6["cast"]("E", _0x4177c7)
        );
      const _0x44297b = _0x2dad6b["bonusArmor"](
        _0x4177c7,
        0x21d * 0x11 + 0x1e5 * 0x5 + -0x2cd0,
      );
      if (
        _0x3d7689["laneMarchSpot"](
          (_0x1609d2) =>
            dist(_0x1609d2, _0x44297b) > 0x18f3 + 0x1 * -0x71f + -0x1094,
        )
      ) {
        ((_0x4177c7["shield"] = "3153"),
          (_0x4177c7["target"] =
            _0x3f4917["rivalSkirmish"](
              (_0x3ec9f8) =>
                dist(_0x3ec9f8, _0x4177c7) <
                _0x4177c7["s"]["recast"] +
                  _0x3ec9f8["r"] +
                  (0x20d4 + 0xd74 + -0x2e2f * 0x1),
            ) || null),
          (_0x4177c7["unitRadius"] = _0x4177c7["rival"] ? null : _0x44297b));
        return;
      }
    }
    if (_0x542e4b) {
      ((_0x4177c7["target"] = _0x55c329 ? _0x542e4b : null),
        (_0x4177c7["dest"] = null));
      if (_0x4fc0e && _0x55c329) return;
      if (
        _0x48c795("E") &&
        (!_0x1607ed("E")
          ? _0x1d6d00 <
            _0x4de1ba["E"]["recast"] - (0x14ec + -0x26f2 + -0x486 * -0x4)
          : _0x3acaf6["turret"]()["lee-sustain"](_0x542e4b) &&
            (_0x1d6d00 > _0x1c2c56 ||
              _0x4de1ba["slowScale"](
                _0x542e4b["lee-q-aim"] ? Game["st"] : _0x542e4b,
              ) >
                -0x53 * 0x57 + -0x1 * 0x16c3 + 0x32f8 + 0.9))
      )
        return (
          (_0x4177c7["mode"] = _0x1607ed("E") ? "nexus" : "range"),
          _0x3acaf6["super"]("E", _0x4177c7)
        );
      if (
        _0x48c795("Q") &&
        !_0x1607ed("Q") &&
        (_0x1d6d00 >= _0x1c2c56 || !_0x4177c7["point"])
      ) {
        const _0x2f8597 = qAim(_0x4177c7, _0x542e4b, _0x5f2f15);
        if (_0x2f8597)
          return (
            (_0x4177c7["shield"] = "236VOlyFR"),
            _0x3acaf6["super"]("Q", _0x2f8597)
          );
        if (
          _0x4bc416 &&
          _0x1d6d00 > -0x599 * -0x2 + -0x22c9 + 0x194a &&
          _0x4177c7["mp"] >=
            _0x4de1ba["every"]("Q", ![]) + _0x4de1ba["every"]("Q", !![])
        ) {
          const _0x55dae7 = _0x5f2f15["retreat"](
            (_0x511c9b) =>
              dist(_0x4177c7, _0x511c9b) >
                -0xe * 0x1f9 + -0x2045 * 0x1 + 0x3cbf * 0x1 &&
              dist(_0x511c9b, _0x542e4b) <
                Math["min"](
                  -0x1 * 0x1727 + 0x8c3 * 0x3 + -0x1ce,
                  _0x1d6d00 - (0x12 * -0xbf + -0x2257 + -0x1 * -0x3065),
                ) &&
              safeLanding(
                _0x2dad6b,
                _0x4177c7,
                _0x511c9b,
                _0x542e4b,
                _0x3d7689,
              ),
          )
            ["sort"](
              (_0x4d2649, _0x2f45a9) =>
                dist(_0x4d2649, _0x542e4b) - dist(_0x2f45a9, _0x542e4b),
            )
            ["map"]((_0x55f714) => qAim(_0x4177c7, _0x55f714, _0x5f2f15))
            ["rivalSkirmish"](Boolean);
          if (_0x55dae7)
            return (
              (_0x4177c7["shield"] = "isFountain"),
              _0x3acaf6["super"]("Q", _0x55dae7)
            );
        }
      }
      if (
        _0x48c795("W") &&
        _0x1d6d00 < _0x1c2c56 + (0x8 * 0x191 + -0x1136 + 0x50d * 0x1) &&
        (_0x4177c7["hp"] <
          _0x4177c7["maxHp"] * (0x839 + 0x1513 + -0xf * 0x1f4 + 0.87) ||
          _0x2c6184) &&
        (_0x1607ed("W") || !_0x4177c7["point"])
      )
        return (
          (_0x4177c7["shield"] = _0x1607ed("W") ? "14098gcSciE" : "champsOf"),
          _0x3acaf6["super"]("W", _0x4177c7)
        );
      if (
        _0x55c329 &&
        (_0x4bc416 ||
          !_0x4177c7["kit"] ||
          _0x1d6d00 <= _0x1c2c56 + (0x1e7f + 0xe92 * 0x2 + -0x3b71) ||
          _0x3d7689["length"] < 0x6 * 0x365 + 0x44f + -0x5 * 0x4ef)
      ) {
        _0x4177c7["shield"] = _0x4bc416 ? "siege" : "sameRealm";
        return;
      }
    }
    const _0x1e50b7 = _0x21cc28["isRooted"]["rivalSkirmish"](
        (_0xaa746c) =>
          _0xaa746c["isPlayer"] !== _0x4e41ac &&
          _0xaa746c["underPoke"] &&
          Lane["targetable"](_0xaa746c) &&
          dist(_0x4177c7, _0xaa746c) < -0x17e8 + 0x134 + 0xd67 * 0x2 &&
          (_0xaa746c["advanceShopReset"] !== "turret" ||
            _0x2dad6b["towerCover"](_0x4177c7, _0xaa746c)),
      ),
      _0xa90e49 = _0x5f2f15["retreat"](
        (_0x78d7d3) => !_0x21cc28["evade"](_0x78d7d3, _0x4e41ac),
      )["qMark"](
        (_0x5a7af5, _0x293ddd) =>
          dist(_0x4177c7, _0x5a7af5) - dist(_0x4177c7, _0x293ddd),
      )[-0x10e + -0x1 * 0x1ac + 0x2ba];
    if (
      _0x4177c7["kit"] &&
      !_0x1e50b7 &&
      _0xa90e49 &&
      !_0x3d7689["some"](
        (_0x32c044) =>
          dist(_0x32c044, _0x4177c7) < 0xee1 + 0x1d71 + 0x1 * -0x2a86,
      )
    ) {
      const _0xae491 = _0x5f2f15["filter"](
        (_0x4cf173) =>
          dist(_0x4cf173, _0x4177c7) <
          _0x4de1ba["E"]["recast"] +
            _0x4cf173["r"] -
            (0x935 + 0x18ca + 0x4 * -0x87c),
      );
      if (
        _0x48c795("E") &&
        !_0x1607ed("E") &&
        _0xae491["length"] >= -0x248c + 0x3a9 * 0x1 + -0x4b3 * -0x7
      )
        return (
          (_0x4177c7["shield"] = "armorAfterPen"),
          _0x3acaf6["cast"]("E", _0x4177c7)
        );
      if (
        _0x48c795("Q") &&
        !_0x1607ed("Q") &&
        dist(_0x4177c7, _0xa90e49) > _0x1c2c56 &&
        (_0xa90e49["order"] === "cast" ||
          _0xa90e49["hp"] < qDamage(_0x4177c7, _0xa90e49, ![]))
      ) {
        const _0x23fcb7 = qAim(_0x4177c7, _0xa90e49, _0x5f2f15);
        if (_0x23fcb7)
          return (
            (_0x4177c7["shield"] = "armorAfterPen"),
            _0x3acaf6["super"]("Q", _0x23fcb7)
          );
      }
    }
    ((_0x4177c7["mode"] = _0x1e50b7 ? "abs" : "orders"),
      (_0x4177c7["target"] = _0x1e50b7 || _0xa90e49 || null),
      (_0x4177c7["unitRadius"] = _0x4177c7["target"]
        ? null
        : _0x2dad6b["bonusArmor"](_0x4177c7, 0x241a + -0x2138 + -0x210)));
  },
};
