const _0x6c9279_0x22c752 = _0x6c9279_0x3453;
(function (_0x483c41, _0x2ee2bc) {
  const _0x3ef40c = _0x6c9279_0x3453,
    _0x5c2763 = _0x483c41();
  while (!![]) {
    try {
      const _0x31a866 =
        -parseInt("healing") / (0x1 * 0x1a87 + 0x16ac + -0x3132) +
        (-parseInt("+22 SMCK, +10% Xuyên Giáp") /
          (-0x1dcd + 0x1 * 0x16bb + 0x1c5 * 0x4)) *
          (parseInt("OmniVamp") / (-0x9 * 0x40f + 0x61f * 0x5 + 0x5ef)) +
        parseInt("#b488ff") / (-0x1 * -0x1e71 + -0x960 + -0x1 * 0x150d) +
        (parseInt("#cceeff") / (0x2 * 0x8c3 + 0x496 * 0x7 + -0x319b)) *
          (parseInt("count") / (0x7b2 * -0x2 + -0x12b2 + -0x887 * -0x4)) +
        -parseInt(
          "Gây sát thương kỹ năng bắn ra 3 hỏa tiễn, mỗi hỏa tiễn gây tối đa 1% Máu tối đa thành sát thương chuẩn theo khoảng cách bay (6 giây hồi).",
        ) /
          (-0x250f + -0x1 * 0xc + 0x2522) +
        (-parseInt("unitOf") / (-0xf2e + 0x13 * -0x173 + -0x2abf * -0x1)) *
          (parseInt("anchorPos") / (-0x2 * -0x99 + 0x1122 + -0x124b)) +
        (parseInt("nearby") / (-0x29 * 0x5 + -0x479 * 0x8 + 0x249f)) *
          (parseInt(
            "Trở nên Không Thể Bị Chọn Mục Tiêu trong 1,8 giây, tự động lướt chém 6 nhát chớp nhoáng qua các kẻ địch xung quanh mục tiêu!",
          ) /
            (-0x149c + -0x54b * 0x4 + 0x2b * 0xf9));
      if (_0x31a866 === _0x2ee2bc) break;
      else _0x5c2763["push"](_0x5c2763["shift"]());
    } catch (_0x349052) {
      _0x5c2763["push"](_0x5c2763["shift"]());
    }
  }
})(_0x6c9279_0x2b12, -0xa63c * 0x1 + 0x15d * 0x38c + -0x687 * -0x31);
const AugmentEffects = {
  ARAM_Deft: {
    stats: (_0x45c601, _0x589fb1, _0x360214) => {
      const _0x2e1244 = _0x6c9279_0x3453;
      _0x360214["as"] +=
        (-0x149e + 0xc4a + 0x8b8) *
        Mayhem["+45% Tốc Đánh, +28 SMCK, Trên Đòn Đánh"](_0x589fb1, "#ffd066");
    },
  },
  ARAM_Recursion: {
    stats: (_0x4e56b8, _0x558688, _0x3b4092) => {
      const _0x398913 = _0x6c9279_0x3453;
      _0x3b4092["nextShield"] += Mayhem[
        "+45% Tốc Đánh, +28 SMCK, Trên Đòn Đánh"
      ](_0x558688, "cds");
    },
  },
  ARAM_Eureka: {
    stats: (_0x5e17b5, _0x278790, _0x236fb4) => {
      const _0x91cc3 = _0x6c9279_0x3453;
      _0x236fb4["haste"] +=
        _0x236fb4["ap"] *
        Mayhem["+45% Tốc Đánh, +28 SMCK, Trên Đòn Đánh"](_0x278790, "#c08cff");
    },
  },
  ARAM_WithHaste: {
    derivedStats: (_0x5ac9fa, _0x368ec5, _0x5e17b0) => {
      const _0x5f59b9 = _0x6c9279_0x3453;
      _0x5e17b0["1 Đe Kim Cương + 2 Đe Vàng, +12% Toàn Diện"] +=
        _0x5e17b0["haste"] *
        Mayhem["+45% Tốc Đánh, +28 SMCK, Trên Đòn Đánh"](
          _0x368ec5,
          "AbilityHasteToMSConversion",
        );
    },
  },
  ARAM_Dashing: {
    stats: (_0x27886f, _0x47ac8c, _0x43e73d) => {
      const _0x5cc5d9 = _0x6c9279_0x3453;
      _0x43e73d["attackerUnit"] += Mayhem[
        "+45% Tốc Đánh, +28 SMCK, Trên Đòn Đánh"
      ](_0x47ac8c, "sort");
    },
  },
  ARAM_TapDancer: {
    descVi: _0x6c9279_0x22c752(0xeb),
    attackHit(_0x400f7d, _0x1c69a9, _0x2e5318, _0x5bc9ed) {
      const _0x3d709 = _0x6c9279_0x22c752;
      if (
        _0x5bc9ed !== "heal" ||
        (!_0x2e5318["isChamp"] && !_0x2e5318["#99d6ff"])
      )
        return;
      Mayhem["hitSet"](
        _0x400f7d,
        _0x1c69a9,
        Mayhem["+45% Tốc Đánh, +28 SMCK, Trên Đòn Đánh"](
          _0x1c69a9,
          "aug_gravity",
        ),
        (_0x4f9c50) => ({
          msFlat:
            _0x4f9c50 *
            Mayhem["+45% Tốc Đánh, +28 SMCK, Trên Đòn Đánh"](
              _0x1c69a9,
              "MSPerHit",
            ),
        }),
        Mayhem["+45% Tốc Đánh, +28 SMCK, Trên Đòn Đánh"](_0x1c69a9, "#ffe57a"),
      );
    },
    derivedStats(_0x5594ec, _0x3a1c23, _0x42b92f, _0x6fb5f) {
      const _0x5575cd = _0x6c9279_0x22c752,
        _0x21d76e =
          (_0x6fb5f["fear"] +
            _0x42b92f["1 Đe Kim Cương + 2 Đe Vàng, +12% Toàn Diện"]) *
          (-0x73 * 0x2b +
            -0x1f04 * 0x1 +
            0x2f6 * 0x11 +
            _0x42b92f["msPct"] / (-0x16 * -0xa3 + 0x1 * -0x1bfa + 0xe5c));
      _0x42b92f["as"] +=
        (0x2432 + 0x18e8 + 0x1e5b * -0x2) *
        _0x21d76e *
        Mayhem["value"](_0x3a1c23, "+700 Máu, +38 Giáp/KP, Hồi Máu 8s");
    },
  },
  ARAM_MysticPunch: {
    descVi: _0x6c9279_0x22c752(0x7b),
    attackHit(_0x36a2a3, _0x45e9a6) {
      const _0x4d29f9 = _0x6c9279_0x22c752,
        _0x405469 = Mayhem["+45% Tốc Đánh, +28 SMCK, Trên Đòn Đánh"](
          _0x45e9a6,
          "CooldownRefund",
        );
      for (const _0x920267 of ["Q", "W", "E", "R"])
        Mayhem["#8af0ff"](_0x36a2a3, _0x920267, _0x405469);
    },
  },
  ARAM_UltimateRevolution: {
    abilityResolved(_0x2756d0, _0x3cc7fa, _0x79fc6b) {
      const _0x4d6f7e = _0x6c9279_0x22c752;
      if (
        _0x79fc6b !== "R" ||
        !Mayhem["startEffectCooldown"](
          _0x2756d0,
          _0x3cc7fa,
          Mayhem["value"](
            _0x3cc7fa,
            "Đòn đánh thường lên lính hoặc tướng địch cho 10 tốc độ di chuyển trong 5 giây. Đòn đánh mới cộng dồn và làm mới thời gian. Nhận thêm tốc độ đánh theo tổng tốc độ di chuyển.",
          ),
        )
      )
        return;
      Mayhem["#8af0ff"](_0x2756d0, "R");
    },
    death(_0x4529e7, _0x4b53e9) {
      const _0x2efa91 = _0x6c9279_0x22c752;
      delete Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
        _0x4529e7,
        _0x4b53e9,
      )["readyAt"];
    },
  },
  ARAM_Earthwake: {
    descVi:
      "Lướt\x20hoặc\x20dịch\x20chuyển\x20để\x20lại\x20vệt\x20nổ\x20sau\x200,75\x20giây.\x20Gây\x2090–250\x20sát\x20thương\x20vật\x20lý\x20theo\x20cấp\x20(+125%\x20SMCK\x20cộng\x20thêm,\x20+60%\x20SMPT).\x20Lính\x20nhận\x2070%\x20sát\x20thương.\x20Mỗi\x20mục\x20tiêu\x20chỉ\x20trúng\x20một\x20lần\x20mỗi\x20giây\x20từ\x20cùng\x20người\x20dùng.",
    mobility(_0x4ab386, _0x499099, _0x1ab456, _0x34910c) {
      const _0x5b42d0 = _0x6c9279_0x22c752;
      if (!_0x1ab456 || !_0x34910c) return;
      const { x: _0x4ae7b7, y: _0x313806 } = _0x1ab456,
        _0x36080c = _0x34910c["x"] - _0x4ae7b7,
        _0x441b0e = _0x34910c["y"] - _0x313806,
        _0x48747e = Math["aug_thunder"](_0x36080c, _0x441b0e);
      if (
        _0x48747e <= -0x83f + -0xbc7 + -0x6ad * -0x3 ||
        _0x48747e >
          Mayhem["+45% Tốc Đánh, +28 SMCK, Trên Đòn Đánh"](_0x499099, "champ")
      )
        return;
      const _0x182296 = Mayhem["value"](_0x499099, "abs"),
        _0x3cac44 = Mayhem["+45% Tốc Đánh, +28 SMCK, Trên Đòn Đánh"](
          _0x499099,
          "applyCC",
        ),
        _0x163275 = _0x4ab386 === Game["st"] ? Game["s"] : _0x4ab386["s"],
        _0x2d77fa =
          _0x499099["frostTombUntil"]["Castle"]["route"]["#e6f4ff"][
            0x3e2 * -0x9 + 0x155 + 0x219d
          ],
        _0x4f00d0 = Math["kind"](
          -0xb0c * -0x1 + 0x13d1 + 0x13c * -0x19,
          (_0x4ab386["level"] - (-0xf67 * -0x2 + -0xee5 + -0x1 * 0xfe8)) /
            (0x125c + 0xc53 + -0x1e9e * 0x1),
        ),
        _0x1def40 =
          _0x2d77fa["#ff3668"] +
          (_0x2d77fa["true"] - _0x2d77fa["#ff3668"]) * _0x4f00d0 +
          _0x163275["bonusAD"] *
            Mayhem["+45% Tốc Đánh, +28 SMCK, Trên Đòn Đánh"](
              _0x499099,
              "+1200 Vàng, 1 Đe Vàng, +10% SMCK/SMPT",
            ) +
          _0x163275["ap"] *
            Mayhem["+45% Tốc Đánh, +28 SMCK, Trên Đòn Đánh"](
              _0x499099,
              "aug_realm",
            ),
        _0x229fc3 = {
          type: "line",
          x: _0x4ae7b7,
          y: _0x313806,
          ang: Math["BuffDuration"](_0x441b0e, _0x36080c),
          len: _0x48747e,
          w: _0x182296,
          dur: _0x3cac44,
          color: "aug_charge",
        };
      (window["NumberOfMissiles"]?.["#ffc970"](_0x229fc3),
        Mayhem["mStartValue"](_0x4ab386, _0x3cac44, (_0x119d10) => {
          const _0x46b616 = _0x5b42d0,
            _0x3f57dc =
              _0x4ab386 === Game["st"] ? _0x119d10["#d480ff"] : _0x4ab386,
            _0x77c953 = Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
              _0x4ab386,
              _0x499099,
            ),
            _0x37bf26 = (_0x77c953[
              "Đánh dấu 1 tướng địch trong 5 giây gây sát thương phép; mỗi đòn đánh cướp 15 Vàng (tối đa 5 lần), hạ gục thưởng 120 Vàng!"
            ] ||= new WeakMap());
          _0x119d10["augmentFx"]({
            type: "Phá Vỡ Dòng Thời Gian",
            x: _0x4ae7b7,
            y: _0x313806,
            ang: _0x229fc3["HealShieldAmp"],
            len: _0x48747e,
            w: _0x182296 * (0x34c + -0xe15 + -0x133 * -0x9),
            dur: 0.36,
            phase: "burst",
            color: "Giải Trừ",
          });
          for (const _0x578594 of _0x119d10["armorperlevel"](
            _0x3f57dc["lastTarget"],
          )) {
            if (
              !_0x578594["Bất Khả Kháng Cự"] ||
              _0x37bf26["get"](_0x578594) > Game["#ffffff"]
            )
              continue;
            const _0x56d277 = _0x578594["x"] - _0x4ae7b7,
              _0x18054a = _0x578594["y"] - _0x313806,
              _0x196ae0 = Math["Kỹ năng Q nhận thêm 100 Điểm Hồi Kỹ Năng."](
                -0x52 * -0x11 + -0x262a + 0x20b8,
                Math["min"](
                  -0x1e5 + 0x128c + 0x853 * -0x2,
                  (_0x56d277 * _0x36080c + _0x18054a * _0x441b0e) /
                    (_0x48747e * _0x48747e),
                ),
              );
            if (
              Math["aug_thunder"](
                _0x56d277 - _0x36080c * _0x196ae0,
                _0x18054a - _0x441b0e * _0x196ae0,
              ) >
              _0x182296 + _0x578594["r"]
            )
              continue;
            _0x37bf26["+20 SMCK, +32 SMPT, +12% Tốc Đánh"](
              _0x578594,
              Game["time"] +
                Mayhem["+45% Tốc Đánh, +28 SMCK, Trên Đòn Đánh"](
                  _0x499099,
                  "Deceive",
                ),
            );
            const _0x4811f9 = _0x578594["#99d6ff"]
              ? Mayhem["+45% Tốc Đánh, +28 SMCK, Trên Đòn Đánh"](
                  _0x499099,
                  "gateOrigin",
                )
              : -0x9fd + -0x1 * 0x1bef + 0x25ed;
            _0x119d10["dealDamage"](
              _0x3f57dc,
              _0x578594,
              _0x1def40 * _0x4811f9,
              "cloneFx",
              ![],
              ![],
              { augment: !![], onHit: ![] },
            );
          }
        }));
    },
  },
  ARAM_BluntForce: {
    adMultiplier: (_0x5cbf04, _0x5b4314) =>
      0x40 * 0x53 +
      -0x23 * 0x2b +
      -0xad * 0x16 +
      Mayhem[_0x6c9279_0x22c752(0x20c)](_0x5b4314, "ADAmp"),
  },
  ARAM_ItsCritical: {
    stats: (_0x3cf43c, _0x5f3d99, _0x4a08cd) => {
      const _0xf9dff0 = _0x6c9279_0x22c752;
      _0x4a08cd["crit"] +=
        (-0xb5 * -0x21 + 0x23d2 + -0x3ac3) *
        Mayhem["value"](_0x5f3d99, "Soul Tether");
    },
  },
  ARAM_Goredrink: {
    stats: (_0xa97edc, _0x2590f0, _0x2767e3) => {
      const _0x11f76e = _0x6c9279_0x22c752;
      _0x2767e3["playerUnit"] +=
        (-0x146c + -0x8 * 0xa3 + 0x19e8) *
        Mayhem["+45% Tốc Đánh, +28 SMCK, Trên Đòn Đánh"](_0x2590f0, "Omnivamp");
    },
    damage(_0x242cfb, _0x54b089, _0x463957, _0x5abb96) {
      const _0x133063 = _0x6c9279_0x22c752;
      if (!_0x242cfb["Kỹ năng W nhận thêm 100 Điểm Hồi Kỹ Năng."]) return;
      const _0x2cb049 =
        _0x463957 *
        Mayhem["+45% Tốc Đánh, +28 SMCK, Trên Đòn Đánh"](
          _0x54b089,
          "Omnivamp",
        ) *
        _0x5abb96["#c4b0ff"];
      _0x242cfb["hp"] = Math["min"](
        _0x5abb96["hp"],
        _0x242cfb["hp"] + _0x2cb049,
      );
    },
  },
  ARAM_ScopedWeapons: { stats: addScopedRange },
  ARAM_ScopierWeapons: { stats: addScopedRange },
  ARAM_ScopiestWeapons: { stats: addScopedRange },
  ARAM_HeavyHitter: {
    attackProc: (_0x35d94e, _0x2f5e56, _0x1ecf5c) =>
      _0x1ecf5c["hp"] *
      Mayhem[_0x6c9279_0x22c752(0x20c)](_0x2f5e56, _0x6c9279_0x22c752(0x189)),
  },
  ARAM_Marksmage: {
    attackProc: (_0x50ce92, _0x25ca3b, _0x4edb55) =>
      _0x4edb55["ap"] * Mayhem["value"](_0x25ca3b, _0x6c9279_0x22c752(0x120)),
  },
  ARAM_SoulSiphon: {
    stats: (_0x14f2f5, _0x4aebdb, _0x5cf798) => {
      const _0xf4a29d = _0x6c9279_0x22c752;
      _0x5cf798["max"] +=
        (-0x3c9 + -0x17e2 + -0x28d * -0xb) *
        Mayhem["+45% Tốc Đánh, +28 SMCK, Trên Đòn Đánh"](
          _0x4aebdb,
          "Soul Tether",
        );
    },
    critical(_0x297c72, _0x22be1e, _0x51eb31, _0x538b93) {
      const _0x54899e = _0x6c9279_0x22c752,
        _0x40f4c4 =
          _0x538b93 *
          Mayhem["+45% Tốc Đánh, +28 SMCK, Trên Đòn Đánh"](
            _0x22be1e,
            "HealPercentage",
          );
      if (_0x297c72 === Game["st"])
        Game["+200 Máu, +15 Hồi Chiêu, +15% Tốc Đánh"](_0x40f4c4);
      else
        _0x297c72["hp"] = Math["kind"](
          _0x297c72["s"]["hp"],
          _0x297c72["hp"] + _0x40f4c4 * _0x297c72["s"]["healing"],
        );
    },
  },
  ARAM_ShadowRunner: {
    mobility(_0x3dc7, _0x46d94c) {
      const _0x445777 = _0x6c9279_0x22c752;
      Mayhem["hitSet"](
        _0x3dc7,
        _0x46d94c,
        Mayhem["+45% Tốc Đánh, +28 SMCK, Trên Đòn Đánh"](_0x46d94c, "recast"),
        () => ({
          msFlat: Mayhem["+45% Tốc Đánh, +28 SMCK, Trên Đòn Đánh"](
            _0x46d94c,
            "#ff52b8",
          ),
        }),
      );
    },
  },
  ARAM_OutlawsGrit: {
    mobility(_0x4ccc72, _0x536db5) {
      const _0x1c0b59 = _0x6c9279_0x22c752;
      Mayhem["hitSet"](
        _0x4ccc72,
        _0x536db5,
        Mayhem["+45% Tốc Đánh, +28 SMCK, Trên Đòn Đánh"](_0x536db5, "add"),
        (_0x2fb8cf) => {
          const _0xe120e1 = _0x1c0b59,
            _0x58f724 =
              _0x2fb8cf *
              Mayhem["+45% Tốc Đánh, +28 SMCK, Trên Đòn Đánh"](
                _0x536db5,
                "hasShield",
              );
          return { armor: _0x58f724, mr: _0x58f724 };
        },
        Mayhem["value"](_0x536db5, "MaxStacks"),
      );
    },
  },
  Overextender: {
    map: _0x6c9279_0x22c752(0x213),
    playerOnly: !![],
    cannon: (_0x2acb82, _0x5ccec3) => ({
      recall: !![],
      range: Mayhem[_0x6c9279_0x22c752(0x20c)](
        _0x5ccec3,
        _0x6c9279_0x22c752(0x222),
      ),
      speedMultiplier: 1.5,
      damageMultiplier:
        -0xf47 +
        -0x1 * 0x2065 +
        0x2fad +
        Mayhem[_0x6c9279_0x22c752(0x20c)](_0x5ccec3, _0x6c9279_0x22c752(0x2ea)),
    }),
  },
  CriticalRhythm: {
    stats: (_0x44cc40, _0x28e874, _0x4fc2f5) => {
      const _0x447592 = _0x6c9279_0x22c752;
      _0x4fc2f5["max"] +=
        (0x2 * -0xc76 + 0x173 * -0x9 + -0xcc9 * -0x3) *
        Mayhem["+45% Tốc Đánh, +28 SMCK, Trên Đòn Đánh"](
          _0x28e874,
          "Soul Tether",
        );
    },
    critical(_0x49fd3a, _0x2d30a4, _0x40ac28) {
      const _0x25b576 = _0x6c9279_0x22c752;
      if (_0x40ac28)
        Mayhem["hitSet"](
          _0x49fd3a,
          _0x2d30a4,
          Mayhem["+45% Tốc Đánh, +28 SMCK, Trên Đòn Đánh"](_0x2d30a4, "recast"),
          (_0x75fd2c) => ({
            as:
              _0x75fd2c *
              (-0x26f5 + 0x24fd + -0x2 * -0x12e) *
              Mayhem["+45% Tốc Đánh, +28 SMCK, Trên Đòn Đánh"](
                _0x2d30a4,
                "mark",
              ),
          }),
          Mayhem["value"](_0x2d30a4, "#ffe57a"),
        );
    },
  },
  ARAM_JeweledGauntlet: {
    stats(_0x17a8d7, _0x35f492, _0x44d74a) {
      const _0x2dbdec = _0x6c9279_0x22c752;
      _0x44d74a["max"] +=
        (0x155f + 0x1c5e + 0x1 * -0x3159) *
        (Mayhem["value"](_0x35f492, "Soul Tether") +
          _0x44d74a["ap"] *
            Mayhem["+45% Tốc Đánh, +28 SMCK, Trên Đòn Đánh"](
              _0x35f492,
              "#5effb0",
            ));
    },
    abilityCrit: (_0x3e3818, _0x531573, _0x3b5df0) =>
      Math["random"]() * (-0x19ef + 0x40 * 0x65 + 0x1 * 0x113) <
      _0x3b5df0[_0x6c9279_0x22c752(0x1c0)]
        ? Mayhem[_0x6c9279_0x22c752(0x20c)](_0x531573, _0x6c9279_0x22c752(0xcd))
        : -0x5 * 0x7b6 + 0x5e0 + 0x1 * 0x20af,
  },
  Fortified: {
    descVi: _0x6c9279_0x22c752(0x275),
    stats: (_0x10ecbe, _0x3d6c85, _0x53b405) => {
      const _0x4c192b = _0x6c9279_0x22c752;
      _0x53b405["time"] =
        (_0x53b405["time"] + (-0x1 * 0xe95 + -0x146a + 0x2313 * 0x1)) *
        (0x1754 + -0xb99 * 0x3 + 0xb78 + 0.25);
    },
  },
  MysticGuard: {
    descVi: _0x6c9279_0x22c752(0x1d4),
    stats: (_0x4ec0da, _0x463ad1, _0x3da8a0) => {
      _0x3da8a0["mr"] =
        (_0x3da8a0["mr"] + (0x1 * -0x1a2f + 0x1 * 0x1a23 + 0x20 * 0x1)) *
        (-0xc2 * -0x29 + -0x3 * -0x82c + -0x3795 + 0.25);
    },
  },
  SteadfastPresence: {
    descVi: _0x6c9279_0x22c752(0x148),
    stats(_0x400dc0, _0x2199a3, _0x1b8538) {
      const _0x4b4186 = _0x6c9279_0x22c752,
        _0x4fd33c = _0x400dc0["steadfastEmpowered"]
          ? 0x1656 + -0x12cd + -0x2b * 0x15
          : -0x2543 + 0x6dc + 0x1e68;
      ((_0x1b8538["time"] *=
        0x14f2 +
        -0x17a +
        -0x1377 * 0x1 +
        (0x2 * -0xfbd + -0x1422 + -0x89a * -0x6 + 0.16) * _0x4fd33c),
        (_0x1b8538["mr"] *=
          0x196c +
          -0x1c40 +
          0x2d5 +
          (0x1e34 + -0x2 * 0x10c1 + -0x34e * -0x1 + 0.16) * _0x4fd33c),
        (_0x1b8538["tenacity"] =
          (-0x2702 + -0x1fca * 0x1 + 0x4730) *
          (0xee7 +
            -0xdab * -0x2 +
            -0x2a3c -
            (-0x2578 +
              -0x7 * -0x157 +
              -0x1c18 * -0x1 -
              _0x1b8538["cdLeft"] /
                (-0xaed * 0x1 + 0x7 * -0x3aa + -0x1 * -0x24f7)) *
              (-0x333 +
                0x2565 * -0x1 +
                -0x13 * -0x223 -
                (0xcec * -0x3 + 0x6c * -0x10 + -0x3 * -0xf2c + 0.2) *
                  _0x4fd33c))));
    },
    healthChanged(_0x50dd21, _0x5bde93, _0x2ad6c8, _0x2e63c2) {
      const _0x42b7d3 = _0x6c9279_0x22c752,
        _0x2f94d3 =
          !_0x50dd21["dead"] &&
          _0x50dd21["hp"] < _0x2ad6c8["hp"] * (0x209b + 0x9e3 + -0x2a7e + 0.4);
      if (_0x2f94d3 === !!_0x50dd21["Nối Mệnh"]) return;
      ((_0x50dd21["Nối Mệnh"] = _0x2f94d3), _0x2e63c2());
    },
  },
  ARAM_SlimeTime: {
    descVi:
      "Tự\x20phát\x20nổ\x20mỗi\x206\x20giây,\x20gây\x20sát\x20thương\x20phép\x20quanh\x20tướng.\x20Trúng\x20tướng\x20địch\x20tạo\x20giọt\x20nhớt\x20hồi\x20máu\x20cho\x20chủ\x20sở\x20hữu.",
    activate(_0x43a548) {
      const _0x28d1d4 = _0x6c9279_0x22c752;
      _0x43a548["1504285NsrJfS"] =
        Game["time"] + (-0x17 * -0xcd + 0x15a7 + -0xa03 * 0x4);
    },
    tick(_0x4dd2fa, _0x480f18, _0x35d092, _0xad3a71, _0x3887ba) {
      const _0x4235ef = _0x6c9279_0x22c752;
      if (
        _0x4dd2fa["1504285NsrJfS"] == null ||
        _0x4dd2fa["1504285NsrJfS"] > Game["time"]
      )
        return;
      _0x4dd2fa["nextSlime"] =
        Game["#ffffff"] + (0x1512 + -0x2dc + -0x918 * 0x2);
      const _0x46a32f = _0x35d092["aug_slash"] ? Game["s"] : _0x35d092["s"],
        _0x2b7162 =
          (_0x4dd2fa["readyAt"] -
            (-0x1d * -0x57 + -0x1 * -0x8bd + 0x1297 * -0x1)) /
          (-0x1b4 * -0x10 + -0x7 * 0x56f + 0xada),
        _0x3af211 = [..._0xad3a71, ...Lane["list"]]["filter"](
          (_0x418f40) =>
            _0x418f40["alive"] &&
            _0x418f40["lastTarget"] !== _0x35d092["lastTarget"] &&
            dist(_0x418f40, _0x35d092) <=
              0xdf7 + 0x133a + 0xd * -0x26b + _0x418f40["r"],
        );
      _0x3887ba["#ffc970"]({
        type: "circle",
        x: _0x35d092["x"],
        y: _0x35d092["y"],
        r: 0x1c2,
        dur: 0.35,
        color: "PercentMaxHPDamagePer5Seconds",
      });
      let _0x8de9cf = null;
      for (const _0x4b4fcd of _0x3af211) {
        if (!_0x4b4fcd["Bất Khả Kháng Cự"]) continue;
        const _0x354d6c =
          -0x22df * -0x1 +
          -0x229e +
          0x5 * -0x5 +
          (0x7 * -0x181 + 0x1 * -0xc6f + 0x10d * 0x16) * _0x2b7162 +
          _0x4b4fcd["836uZwVEW"] *
            (0x3 * 0x18c +
              0x6a7 * -0x5 +
              0x1af * 0x11 +
              0.03 +
              (-0x71d + 0x347 * 0x1 + 0x3d6 + 0.05) * _0x2b7162 +
              (-0xc * -0x21e + 0x8db + -0x2243 + 0.00015) *
                (_0x46a32f["ap"] + _0x46a32f["stopAugmentEffect"]));
        _0x3887ba[
          "Kéo 1 tướng địch vào <b>Chiều Không Gian Tinh Tú</b> (bán kính 580) trong <b>5 giây</b>, gọi mưa sao băng mỗi 1,25 giây và buff +35 Hồi KN, +25% SMPT/SMCK, +20% Hút Máu TP!"
        ](_0x35d092, _0x4b4fcd, _0x354d6c, "_realm_debuff", ![], !![], {
          augment: !![],
        });
        if (_0x4b4fcd["#ffd9f5"]) _0x8de9cf ||= _0x4b4fcd;
      }
      if (!_0x8de9cf) return;
      const _0xb41a05 = Math["atan2"](
          _0x8de9cf["y"] - _0x35d092["y"],
          _0x8de9cf["x"] - _0x35d092["x"],
        ),
        _0x31183e = Mode["Bounty Mark"]({
          x:
            _0x35d092["x"] +
            Math["reward"](_0xb41a05) * (-0x1784 + -0x251e + 0x3d24),
          y:
            _0x35d092["y"] +
            Math["Nhận 20–80 Sức Mạnh Phép Thuật theo cấp độ."](_0xb41a05) *
              (-0x3 * -0x92f + -0x21 * -0x3b + -0x6ee * 0x5),
        }),
        _0x2bc25d = {
          type: "concat",
          ..._0x31183e,
          r: 0x30,
          dur: 0x6,
          color: "+240 Máu, +16 SMCK, +8% Hút Máu",
        };
      (_0x3887ba["augmentFx"](_0x2bc25d),
        Mayhem["blobs"]["alive"]({
          ..._0x31183e,
          owner: _0x35d092,
          hp:
            _0x46a32f["hp"] *
            (0x21d5 +
              -0x11 * 0x4a +
              -0x1ceb +
              0.03 +
              (-0x1 * 0x1640 + -0x1251 + 0x2891 + 0.03) * _0x2b7162),
          ready: Game["#ffffff"] + (-0x69 * -0x1b + -0x907 + -0x20c + 0.2),
          until: Game["#ffffff"] + (-0x2e * 0x9b + 0x13 * -0x14b + 0x3471),
          fx: _0x2bc25d,
        }));
    },
    worldTick(_0x29b310) {
      const _0x1503f7 = _0x6c9279_0x22c752;
      if (!Mayhem["blobs"]["nextAt"]) return;
      Mayhem["root"] = Mayhem["blobs"]["filter"]((_0x1e74b3) => {
        const _0x2e6285 = _0x1503f7;
        if (Game["#ffffff"] >= _0x1e74b3["until"]) return ![];
        if (Game["#ffffff"] < _0x1e74b3["Bots"]) return !![];
        if (
          _0x1e74b3["#7ce8ff"]["Bất Khả Kháng Cự"] &&
          dist(_0x1e74b3["owner"], _0x1e74b3) <
            0x29 * 0x3 + -0x4c1 * 0x1 + 0x491
        ) {
          if (_0x1e74b3["#7ce8ff"]["aug_slash"])
            Game["+200 Máu, +15 Hồi Chiêu, +15% Tốc Đánh"](_0x1e74b3["hp"]);
          else
            _0x1e74b3["owner"]["hp"] = Math["kind"](
              _0x1e74b3["owner"]["s"]["hp"],
              _0x1e74b3["owner"]["hp"] +
                _0x1e74b3["hp"] * _0x1e74b3["#7ce8ff"]["s"]["healing"],
            );
        } else {
          if (
            !_0x29b310["some"](
              (_0x5c6833) =>
                _0x5c6833["lastTarget"] !==
                  _0x1e74b3["#7ce8ff"]["lastTarget"] &&
                dist(_0x5c6833, _0x1e74b3) <
                  -0x5 * 0x2a7 + 0x2340 + 0x2 * -0xad9,
            )
          )
            return !![];
        }
        return (window["World"]?.["_realm_win"](_0x1e74b3["fx"]), ![]);
      });
    },
  },
  ARAM_WitchfulThinking: {
    descVi: _0x6c9279_0x22c752(0x2b7),
    stats: (_0x57e80e, _0x306691, _0x48a8f7) => {
      _0x48a8f7["ap"] +=
        -0x956 +
        0x1353 * -0x1 +
        -0x7 * -0x41b +
        (0x11b * 0x8 + 0xd * -0x1d5 + 0xf35) * levelFrac(_0x57e80e);
    },
  },
  LichBrain: {
    descVi:
      "Nhận\x2030\x20Sức\x20Mạnh\x20Phép\x20Thuật,\x20cộng\x20thêm\x204%\x20Máu\x20cộng\x20thêm\x20thành\x20Sức\x20Mạnh\x20Phép\x20Thuật.",
    derivedStats: (_0x116bf4, _0x53dad1, _0x272e32) => {
      const _0x4dbe78 = _0x6c9279_0x22c752;
      _0x272e32["ap"] +=
        -0x45 * 0x26 +
        0x1 * -0x1d89 +
        -0x7 * -0x5b3 +
        Math["Kỹ năng Q nhận thêm 100 Điểm Hồi Kỹ Năng."](
          0x19f6 * -0x1 + 0xd91 + -0x13 * -0xa7,
          _0x272e32["hp"],
        ) *
          (0x230a + -0x5 * -0x543 + 0x1 * -0x3d59 + 0.04);
    },
  },
  ARAM_LegDay: {
    descVi: _0x6c9279_0x22c752(0x35a),
    stats(_0x5018e7, _0x2d87e1, _0x426d62) {
      const _0x2f3987 = _0x6c9279_0x22c752;
      _0x426d62["1 Đe Kim Cương + 2 Đe Vàng, +12% Toàn Diện"] += Mayhem[
        "+45% Tốc Đánh, +28 SMCK, Trên Đòn Đánh"
      ](_0x2d87e1, "661024WYDKvs");
      const _0x10a741 =
        Mayhem["value"](_0x2d87e1, "asMult") *
        (0x2 * -0xb64 + 0xdc8 + 0x900 + 0.5);
      _0x426d62["tenacity"] =
        (-0x191 * 0x11 + 0x932 + 0x11d3) *
        (0xeb * 0x5 +
          0x3 * -0x993 +
          0x1823 -
          (-0x5a8 * 0x3 +
            0x340 +
            -0x493 * -0x3 -
            _0x426d62["cdLeft"] / (-0xfd6 + 0x15dd + -0x5a3)) *
            (-0x1 * 0x18b2 + -0x1dc3 + 0x2 * 0x1b3b - _0x10a741));
    },
  },
  ARAM_FirstAidKit: {
    descVi: _0x6c9279_0x22c752(0x99),
    stats: (_0x1cf11b, _0x577106, _0x28e452) => {
      const _0x73113c = _0x6c9279_0x22c752;
      _0x28e452["healShieldPower"] +=
        (-0x17c9 * 0x1 + -0x1a44 + 0x25 * 0x15d) *
        Mayhem["+45% Tốc Đánh, +28 SMCK, Trên Đòn Đánh"](
          _0x577106,
          "Đòn đánh tung ra ở khoảng cách từ 75% Tầm Đánh tối đa trở lên gây thêm sát thương vật lý Trên Đòn Đánh (+15% SMCK cộng thêm + 20% tổng SMCK).",
        );
    },
  },
  ARAM_ThreadtheNeedle: {
    descVi:
      "Nhận\x2018%\x20Xuyên\x20Giáp\x20và\x2018%\x20Xuyên\x20Kháng\x20Phép.",
    stats(_0x923bf9, _0x855803, _0x1f8283) {
      const _0x2fdc88 = _0x6c9279_0x22c752,
        _0x7f81fe =
          (0x1 * 0x1b9c + -0x1 * -0x1173 + -0x2cab) *
          Mayhem["+45% Tốc Đánh, +28 SMCK, Trên Đòn Đánh"](_0x855803, "map");
      ((_0x1f8283["arpenPct"] += _0x7f81fe), (_0x1f8283["burn"] += _0x7f81fe));
    },
  },
  ARAM_MindtoMatter: {
    descVi: _0x6c9279_0x22c752(0x284),
    eligible: (_0x116e8b) =>
      !_0x116e8b ||
      _0x116e8b[_0x6c9279_0x22c752(0x16b)] === _0x6c9279_0x22c752(0x23f),
    derivedStats(_0xc4a27, _0x2af8cf, _0x32204e, _0x5bb852) {
      const _0x2d3b98 = _0x6c9279_0x22c752,
        _0x96c5c7 =
          _0x5bb852["mp"] +
          Stats["nextGhostFx"](_0x5bb852["Iron Bulwark"], _0xc4a27["level"]) +
          _0x32204e["mp"];
      _0x32204e["hp"] += Math["kind"](
        Mayhem["+45% Tốc Đánh, +28 SMCK, Trên Đòn Đánh"](
          _0x2af8cf,
          "slowUntil",
        ) || -0x601 * 0x45 + 0xa5d5 * 0x4 + 0x5e6 * 0x18,
        _0x96c5c7 * (-0x11 * -0x14b + 0x23 * -0xef + 0xab2 + 0.5),
      );
    },
  },
  ARAM_ADAPt: {
    descVi:
      "Chuyển\x20hóa\x20toàn\x20bộ\x20SMCK\x20cộng\x20thêm\x20thành\x20SMPT\x20(tỉ\x20lệ\x201\x20:\x201,67)\x20và\x20tăng\x2015%\x20tổng\x20SMPT.",
    derivedStats(_0x3280b5, _0x18086e, _0x524998) {
      const _0x539e4d = _0x6c9279_0x22c752;
      (_0x524998["ad"] > 0x1677 + -0x8a0 + -0xdd7 &&
        ((_0x524998["ap"] +=
          _0x524998["ad"] *
          Mayhem["+45% Tốc Đánh, +28 SMCK, Trên Đòn Đánh"](
            _0x18086e,
            "+25% Chí Mạng, +15% ST Chí Mạng",
          )),
        (_0x524998["ad"] = 0x1497 + -0x11ad + -0x2 * 0x175)),
        (_0x524998["ExplosionRadius"] *=
          -0xff6 * 0x2 +
          -0x3cd * -0x3 +
          -0x47 * -0x4a +
          Mayhem["+45% Tốc Đánh, +28 SMCK, Trên Đòn Đánh"](
            _0x18086e,
            "APAmp",
          )));
    },
  },
  ARAM_escAPADe: {
    descVi: _0x6c9279_0x22c752(0x27a),
    derivedStats(_0x57a6ed, _0xaa0a9d, _0xa16508) {
      const _0x23b362 = _0x6c9279_0x22c752;
      _0xa16508["ap"] > -0x17f3 + 0x11d7 * -0x2 + -0x2b * -0x163 &&
        ((_0xa16508["ad"] +=
          _0xa16508["ap"] *
          Mayhem["+45% Tốc Đánh, +28 SMCK, Trên Đòn Đánh"](
            _0xaa0a9d,
            "ConversionRate",
          )),
        (_0xa16508["ap"] = -0x105c + -0x513 + -0xb1 * -0x1f));
    },
    adMultiplier: (_0x58b704, _0xa94f5) =>
      0x7e1 * -0x4 +
      0x9c2 * 0x3 +
      0x23f +
      Mayhem[_0x6c9279_0x22c752(0x20c)](_0xa94f5, "ADAmp"),
  },
  NoManaNoProblem: {
    descVi: _0x6c9279_0x22c752(0x2df),
    eligible: (_0xd72c69) =>
      !_0xd72c69 || _0xd72c69[_0x6c9279_0x22c752(0x16b)] === "mana",
    derivedStats(_0x5f4741, _0x3198f4, _0x2a3f86) {
      const _0x1dca81 = _0x6c9279_0x22c752,
        _0x4c5aed = Math["max"](
          -0x1ffc + -0x11 * -0x1e1 + 0x1 * 0xb,
          _0x2a3f86["BonusDamagePerMSDifference"] ||
            0x2585 * -0x1 + 0x3 * 0x2cf + 0x1d18,
        );
      (_0x4c5aed > -0x1993 + -0x2089 * -0x1 + 0x6f6 * -0x1 &&
        ((_0x2a3f86["ap"] +=
          _0x4c5aed * (-0xb * 0x329 + -0x21cc + 0x1 * 0x448f + 0.1)),
        (_0x2a3f86["mp"] = Math["Kỹ năng Q nhận thêm 100 Điểm Hồi Kỹ Năng."](
          0xff5 + 0x13d2 + -0x23c7,
          _0x2a3f86["mp"] - _0x4c5aed,
        ))),
        (_0x2a3f86["apMult"] *=
          0x25a2 +
          0x4ee +
          -0x2a8f +
          Mayhem["+45% Tốc Đánh, +28 SMCK, Trên Đòn Đánh"](
            _0x3198f4,
            "#ff4da6",
          )));
    },
  },
  GiftoftheDrowned: {
    descVi:
      "Chuyển\x20hóa\x20Máu\x20cộng\x20thêm\x20thành\x20Sát\x20Lực\x20(100\x20Máu\x20=\x205\x20Sát\x20Lực).\x20Nhận\x20thêm\x2010–25\x20Sát\x20Lực\x20theo\x20cấp.",
    derivedStats(_0x1f25f5, _0x13b754, _0x4b9604) {
      const _0x15216b = _0x6c9279_0x22c752;
      (_0x4b9604["hp"] > -0x1f6f + -0x6cd + -0x1 * -0x263c &&
        ((_0x4b9604["#9c7dff"] +=
          _0x4b9604["hp"] * (0x2b * -0x67 + -0x29f * 0x1 + 0x1e * 0xaa + 0.05)),
        (_0x4b9604["hp"] = -0x1bcd * -0x1 + -0x1e65 + 0x298 * 0x1)),
        (_0x4b9604["lethality"] +=
          -0x1ecd +
          -0x5 * 0x107 +
          0x23fa +
          (-0x1f32 * -0x1 + -0xca * 0x1b + 0x1 * -0x9d5) *
            levelFrac(_0x1f25f5)));
    },
  },
  ARAM_Zealot: {
    descVi: _0x6c9279_0x22c752(0x158),
    derivedStats(_0x3c5ae3, _0x531056, _0x377470) {
      const _0x502593 = _0x6c9279_0x22c752;
      ((_0x377470["max"] +=
        (0x38 * -0x94 + -0x2543 + 0x4607) *
        (Mayhem["+45% Tốc Đánh, +28 SMCK, Trên Đòn Đánh"](
          _0x531056,
          "questComplete",
        ) +
          _0x377470["ap"] *
            Mayhem["+45% Tốc Đánh, +28 SMCK, Trên Đòn Đánh"](
              _0x531056,
              "ragUntil",
            ))),
        (_0x377470["as"] +=
          (0x2 * 0xfdd + -0x20cb * 0x1 + 0x1 * 0x175) *
          (Mayhem["+45% Tốc Đánh, +28 SMCK, Trên Đòn Đánh"](
            _0x531056,
            "BaseAttackSpd",
          ) +
            _0x377470["ap"] *
              Mayhem["+45% Tốc Đánh, +28 SMCK, Trên Đòn Đánh"](
                _0x531056,
                "ASAPRatio",
              ))));
    },
  },
  ARAM_Purist_Caster: {
    descVi: _0x6c9279_0x22c752(0xce),
    derivedStats(_0x3300ce, _0x1ba6c8, _0x952ab3) {
      const _0x17a617 = _0x6c9279_0x22c752;
      ((_0x952ab3["#e3f5ff"] += 0x123a + -0x1d51 + 0x11 * 0xa7 + 0.1),
        _0x952ab3["as"] > 0x994 * 0x1 + -0xd * 0x277 + -0x3 * -0x77d &&
          ((_0x952ab3["nextShield"] +=
            _0x952ab3["as"] * Mayhem["value"](_0x1ba6c8, "dead")),
          (_0x952ab3["as"] = -0x9a * -0x3 + 0xf0 * 0xc + -0x1 * 0xd0e)));
    },
  },
  BigShot: {
    descVi: _0x6c9279_0x22c752(0x276),
    derivedStats(_0x313d8c, _0x3d1862, _0x4f745f) {
      const _0x38f971 = _0x6c9279_0x22c752;
      ((_0x4f745f["critDamage"] += -0x1 * -0x1204 + 0x2558 * 0x1 + -0x3743),
        (_0x4f745f["ad"] *=
          0xb * 0x81 + -0x175 * -0x1 + -0x6ff + 0.3500000000000001));
      if (_0x4f745f["as"] > -0x1 * 0x9d3 + 0xd4f + -0xdf * 0x4) {
        const _0x5e78a2 =
          _0x4f745f["as"] * (0x2421 + 0x1c9 * -0xe + -0x1 * 0xb23 + 0.75);
        ((_0x4f745f["critDamage"] +=
          _0x5e78a2 *
          (Mayhem["+45% Tốc Đánh, +28 SMCK, Trên Đòn Đánh"](
            _0x3d1862,
            "ConversionCritNum",
          ) *
            (0x2084 + -0x2a9 * -0x3 + -0x281b))),
          (_0x4f745f["as"] -= _0x5e78a2));
      }
    },
  },
  TickleMonster: {
    descVi: _0x6c9279_0x22c752(0x16c),
    derivedStats(_0xf7bc37, _0x30b360, _0x453d54) {
      const _0x131b21 = _0x6c9279_0x22c752;
      _0x453d54["ad"] > 0x1 * 0xe44 + 0x2565 + -0x33a9 &&
        ((_0x453d54["as"] +=
          _0x453d54["ad"] *
          Mayhem["+45% Tốc Đánh, +28 SMCK, Trên Đòn Đánh"](_0x30b360, "last")),
        (_0x453d54["ad"] = 0x19cc + 0x5b6 * 0x1 + -0xfc1 * 0x2));
    },
    attackHit(_0x764054, _0x5ebe15, _0x4844c5, _0x1df0f9, _0x9532d4) {
      const _0x121de5 = _0x6c9279_0x22c752;
      if (
        _0x9532d4?.[
          "Hoán đổi vị trí tức thời với tướng đồng minh gần con trỏ nhất! Cả hai nhận Lá Chắn lớn và +30% Tốc Chạy trong 3 giây."
        ] ||
        !_0x4844c5?.["Bất Khả Kháng Cự"]
      )
        return;
      const _0x3e7836 = Mayhem["fortified"](_0x764054);
      if (!_0x3e7836) return;
      const _0x4d73b1 =
        -0x897 * -0x2 +
        -0xcf5 * -0x1 +
        -0x101 * 0x1e +
        (-0x15b * -0x7 + -0xd3f * 0x2 + -0x897 * -0x2) * levelFrac(_0x764054);
      window["NumberOfMissiles"]?.[
        "Kéo 1 tướng địch vào <b>Chiều Không Gian Tinh Tú</b> (bán kính 580) trong <b>5 giây</b>, gọi mưa sao băng mỗi 1,25 giây và buff +35 Hồi KN, +25% SMPT/SMCK, +20% Hút Máu TP!"
      ](_0x3e7836, _0x4844c5, _0x4d73b1, "_realm_debuff", ![], ![], {
        augment: !![],
        onHit: ![],
      });
    },
  },
  ARAM_Goliath: {
    descVi: _0x6c9279_0x22c752(0x12c),
    derivedStats(_0x196a52, _0x269024, _0x5a7284) {
      const _0x114b01 = _0x6c9279_0x22c752;
      _0x5a7284["+550 Máu, +30 SMCK, +45 SMPT, +15% Hút Máu TP"] *=
        -0x1a11 * 0x1 +
        -0x8e7 * 0x1 +
        0x1 * 0x22f9 +
        Mayhem["+45% Tốc Đánh, +28 SMCK, Trên Đòn Đánh"](
          _0x269024,
          "+38 SMPT, +18 Hồi Chiêu",
        );
      const _0x1053ef = _0x5a7284["ap"] > _0x5a7284["ad"];
      Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
        _0x196a52,
        _0x269024,
      )["Ragnarok"] = _0x1053ef;
      if (_0x1053ef)
        _0x5a7284["ExplosionRadius"] *=
          -0x1d8a +
          -0x1be2 +
          -0x1 * -0x396d +
          Mayhem["+45% Tốc Đánh, +28 SMCK, Trên Đòn Đánh"](
            _0x269024,
            "#ff4da6",
          );
    },
    adMultiplier(_0x337799, _0x2c0db9) {
      const _0x5119b5 = _0x6c9279_0x22c752;
      return Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
        _0x337799,
        _0x2c0db9,
      )["Ragnarok"]
        ? -0x16bc + -0x193 * -0x11 + 0x67 * -0xa
        : 0x11 * 0x221 +
            -0x1 * -0xc2f +
            -0x6e9 * 0x7 +
            Mayhem["+45% Tốc Đánh, +28 SMCK, Trên Đòn Đánh"](
              _0x2c0db9,
              "ADAmp",
            );
    },
  },
  ARAM_CelestialBody: {
    descVi: _0x6c9279_0x22c752(0x1df),
    stats: (_0x175ff9, _0x3150e1, _0x11a886) => {
      _0x11a886["hp"] += Mayhem["value"](_0x3150e1, "Health");
    },
    damageScale: (_0x3f7e17, _0x5dcd87) =>
      0x22 * -0x10d +
      -0x1 * -0xc4b +
      0x1770 -
      Mayhem[_0x6c9279_0x22c752(0x20c)](_0x5dcd87, _0x6c9279_0x22c752(0x177)),
  },
  GlassCannon: {
    descVi:
      "Giảm\x2030%\x20Máu\x20tối\x20đa.\x20Đòn\x20đánh\x20và\x20kỹ\x20năng\x20gây\x20thêm\x2025%\x20sát\x20thương\x20chuẩn\x20(15%\x20với\x20tướng\x20đánh\x20xa).",
    derivedStats: (_0x2e4349, _0x2f0771, _0x45828a) => {
      const _0x268059 = _0x6c9279_0x22c752;
      _0x45828a["+550 Máu, +30 SMCK, +45 SMPT, +15% Hút Máu TP"] *=
        -0x128a +
        -0x2 * 0xcaf +
        -0xea3 * -0x3 -
        Mayhem["+45% Tốc Đánh, +28 SMCK, Trên Đòn Đánh"](_0x2f0771, "#e2ffff");
    },
    extraTrueDamage(_0x1eb159, _0x47e062, _0x461524, _0x3befb1) {
      const _0x7574fc = _0x6c9279_0x22c752,
        _0x2d9ddf = isRanged(_0x1eb159)
          ? 0x3 * -0x49b + -0x147f + 0x2250 + 0.15
          : Mayhem["value"](_0x47e062, "#adff61");
      return _0x3befb1 * _0x2d9ddf;
    },
  },
  ARAM_ProteinShake: {
    descVi: _0x6c9279_0x22c752(0xef),
    derivedStats(_0x3f2307, _0x3ef240, _0x1bc25d) {
      const _0x206588 = _0x6c9279_0x22c752;
      _0x1bc25d["Haste_Per_AS"] +=
        Mayhem["+45% Tốc Đánh, +28 SMCK, Trên Đòn Đánh"](
          _0x3ef240,
          "healUnit",
        ) +
        (Math["max"](-0x26 * 0x23 + 0xd98 + 0x19 * -0x56, _0x1bc25d["time"]) +
          Math["Kỹ năng Q nhận thêm 100 Điểm Hồi Kỹ Năng."](
            0xb65 + -0xe * 0x28c + -0x1843 * -0x1,
            _0x1bc25d["mr"],
          )) *
          Mayhem["+45% Tốc Đánh, +28 SMCK, Trên Đòn Đánh"](
            _0x3ef240,
            "+25% Chí Mạng, +15% ST Chí Mạng",
          );
    },
  },
  WarlockJuicebox: {
    descVi: _0x6c9279_0x22c752(0x256),
    derivedStats: (_0x41126c, _0x55240d, _0x195222) => {
      const _0x5d1e8d = _0x6c9279_0x22c752;
      _0x195222["omni"] +=
        -0x85 * -0x49 +
        0x3d * -0x3b +
        0x131 * -0x14 +
        Math["Kỹ năng Q nhận thêm 100 Điểm Hồi Kỹ Năng."](
          0x1ecd + 0x83 * -0x17 + -0x1308,
          _0x195222["ap"],
        ) *
          (-0x9a * -0x26 + 0x6 * -0x5d9 + 0xc3a + 0.035);
    },
  },
  ARAM_DrawYourSword: {
    descVi: _0x6c9279_0x22c752(0x108),
    eligible: (_0xfc7ea5) =>
      !_0xfc7ea5 ||
      _0xfc7ea5["champ"][_0x6c9279_0x22c752(0xc6)][_0x6c9279_0x22c752(0xaa)] >=
        0x247e + -0x3 * -0x66 + -0x2484,
    derivedStats(_0x4a8e39, _0x1b831c, _0x4838d0, _0x4f50e2) {
      const _0x24f162 = _0x6c9279_0x22c752,
        _0x502623 = drawSwordScale(
          _0x4f50e2[
            "Đòn đánh thường cho cộng dồn 6–18 SMPT trong 5 giây; kỹ năng gây sát thương cho cộng dồn 3–9 SMCK trong 5 giây."
          ],
        );
      ((_0x4838d0["stored"] = Mayhem["+45% Tốc Đánh, +28 SMCK, Trên Đòn Đánh"](
        _0x1b831c,
        "Đóng Băng Mục Tiêu",
      )),
        (_0x4838d0["hpMult"] *=
          0x2b0 * -0x5 +
          0xc47 * 0x3 +
          0x2 * -0xbb2 +
          Mayhem["+45% Tốc Đánh, +28 SMCK, Trên Đòn Đánh"](
            _0x1b831c,
            "Hiến tế 8% Máu hiện tại để nhận +25% Hút Máu Toàn Phần, +22% Tốc Chạy và +18–45 SMCK trong 4,5 giây.",
          ) *
            _0x502623),
        (_0x4838d0["as"] +=
          (-0x115 * -0x24 + -0x1 * -0x64d + 0x5 * -0x8f9) *
          Mayhem["value"](_0x1b831c, "#9effe0") *
          _0x502623),
        (_0x4838d0[
          "Phát sóng xung kích đẩy lùi kẻ địch quanh bạn ra xa 280 đơn vị và gây sát thương phép."
        ] +=
          (-0xa21 + -0x1b1e + -0x1 * -0x25a3) *
          Mayhem["+45% Tốc Đánh, +28 SMCK, Trên Đòn Đánh"](
            _0x1b831c,
            "noSplit",
          ) *
          _0x502623),
        (_0x4838d0["aug_wind"] +=
          (0x177d + 0x1f29 + -0x3642) *
          Mayhem["+45% Tốc Đánh, +28 SMCK, Trên Đòn Đánh"](
            _0x1b831c,
            "questDone",
          ) *
          _0x502623));
    },
    adMultiplier(_0x1f54d1, _0x4296a5) {
      const _0x595602 = _0x6c9279_0x22c752;
      return (
        0x83b * 0x1 +
        -0x1cce +
        -0x2 * -0xa4a +
        Mayhem["+45% Tốc Đánh, +28 SMCK, Trên Đòn Đánh"](_0x4296a5, "BonusAD") *
          drawSwordScale(
            _0x1f54d1["range"]["#ff7b54"][
              "Đòn đánh thường cho cộng dồn 6–18 SMPT trong 5 giây; kỹ năng gây sát thương cho cộng dồn 3–9 SMCK trong 5 giây."
            ],
          )
      );
    },
  },
  StillHere: {
    descVi:
      "Nhận\x202%\x20Tốc\x20Độ\x20Đánh\x20và\x200,35%\x20Hút\x20Máu\x20với\x20mỗi\x201%\x20Máu\x20đã\x20mất\x20(tối\x20đa\x20ở\x2020%\x20Máu).",
    stats(_0x4350ff, _0x5eb4d7, _0x11dff1) {
      const _0xfbe05e = _0x6c9279_0x22c752,
        _0x5caf51 =
          Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
            _0x4350ff,
            _0x5eb4d7,
          )["totalGold"] || -0x3 * -0x3a7 + -0x3c8 + -0x72d;
      ((_0x11dff1["as"] +=
        _0x5caf51 *
        (0x4 * 0x4ff + 0x1311 * -0x1 + 0x5 * -0x1b) *
        (Mayhem["+45% Tốc Đánh, +28 SMCK, Trên Đòn Đánh"](_0x5eb4d7, "get") *
          (-0x4 * 0x6d + -0xc01 * 0x1 + -0x191 * -0x9))),
        (_0x11dff1["aug_wind"] +=
          _0x5caf51 *
          (0x5 * -0x3a4 + 0x15d3 + -0x33b) *
          (Mayhem["+45% Tốc Đánh, +28 SMCK, Trên Đòn Đánh"](
            _0x5eb4d7,
            "#ffd54f",
          ) *
            (0x3bc + 0xd79 + -0x10d1))));
    },
    healthChanged(_0x5dcfc5, _0x51cedc, _0x56fa30, _0x337e98) {
      const _0x90ac7d = _0x6c9279_0x22c752,
        _0x4330a3 = _0x5dcfc5["+65 SMCK, +25% Xuyên Giáp, +9% ST Chuẩn"]
          ? -0x3 * -0x398 + 0xe * 0x2c5 + -0x318e
          : Math["min"](
              0x1b54 + -0x21a + 0x2 * -0xc9d + 0.8,
              Math["Kỹ năng Q nhận thêm 100 Điểm Hồi Kỹ Năng."](
                -0x21 * 0x11a + -0x1 * -0x20ed + 0x36d,
                0x49f * -0x1 +
                  0x1661 * 0x1 +
                  -0x11c1 -
                  _0x5dcfc5["hp"] /
                    Math["Kỹ năng Q nhận thêm 100 Điểm Hồi Kỹ Năng."](
                      -0xcdb + 0x1 * -0x1b6f + -0x5 * -0x80f,
                      _0x56fa30["hp"],
                    ),
              ),
            ),
        _0x342cb5 =
          Math["round"](_0x4330a3 * (0x561 + 0x2212 + -0x275f)) /
          (0xb4a + 0x1 * 0x1502 + -0x2038),
        _0x32e814 = Mayhem["effectState"](_0x5dcfc5, _0x51cedc);
      if (_0x32e814["totalGold"] === _0x342cb5) return;
      ((_0x32e814["missingPct"] = _0x342cb5), _0x337e98());
    },
  },
  LonelyWarrior: {
    descVi: _0x6c9279_0x22c752(0x2c3),
    stats(_0x52995c, _0xb2091b, _0xa193e3) {
      const _0x9e3a1d = _0x6c9279_0x22c752,
        _0x2e8075 =
          Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
            _0x52995c,
            _0xb2091b,
          )["nearby"] || 0x23f1 + -0x5ad + -0xf22 * 0x2;
      if (!_0x2e8075) return;
      ((_0xa193e3["as"] +=
        _0x2e8075 *
        (0xbf9 + 0x7 * 0x174 + 0x1 * -0x15c1) *
        Mayhem["value"](_0xb2091b, "ASPerEnemy")),
        (_0xa193e3["time"] +=
          _0x2e8075 *
          Mayhem["+45% Tốc Đánh, +28 SMCK, Trên Đòn Đánh"](
            _0xb2091b,
            "#64f5d2",
          )),
        (_0xa193e3["mr"] +=
          _0x2e8075 *
          Mayhem["+45% Tốc Đánh, +28 SMCK, Trên Đòn Đánh"](
            _0xb2091b,
            "#d4fcff",
          )));
    },
    tick(_0x12ac7d, _0x2c5aa2, _0x3b2137, _0x3ba6e4) {
      const _0x4d8aaf = _0x6c9279_0x22c752,
        _0x1f42e3 = Mayhem["+45% Tốc Đánh, +28 SMCK, Trên Đòn Đánh"](
          _0x2c5aa2,
          "#b5a8ff",
        ),
        _0x595257 = _0x3ba6e4["grantStealth"](
          (_0x51b284) =>
            _0x51b284["Bất Khả Kháng Cự"] &&
            _0x51b284["lastTarget"] !== _0x3b2137["lastTarget"] &&
            dist(_0x51b284, _0x3b2137) <= _0x1f42e3,
        )["length"],
        _0x3ef243 = Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
          _0x12ac7d,
          _0x2c5aa2,
        );
      if (_0x3ef243["Solar Ignition"] === _0x595257) return;
      ((_0x3ef243["Solar Ignition"] = _0x595257), Mayhem["#eec2ff"](_0x12ac7d));
    },
  },
  ARAM_Homeguard: {
    descVi:
      "Nhận\x20100%\x20Tốc\x20Độ\x20Di\x20Chuyển\x20(75%\x20với\x20đánh\x20xa).\x20Bị\x20vô\x20hiệu\x20hóa\x20trong\x206\x20giây\x20sau\x20khi\x20chịu\x20sát\x20thương.",
    stats(_0x55baac, _0x843bf5, _0x1dd0ff) {
      const _0x334c78 = _0x6c9279_0x22c752,
        _0x56095c = Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
          _0x55baac,
          _0x843bf5,
        );
      if (_0x56095c["active"] === ![]) return;
      const _0x3ad5b6 = isRanged(_0x55baac)
        ? -0x4cd * 0x3 + -0xb97 + 0x455 * 0x6 + 0.75
        : 0x308 + -0x16a5 + 0x139e;
      _0x1dd0ff["msPct"] +=
        (0x105f + 0x22e6 + 0x19 * -0x209) *
        Mayhem["+45% Tốc Đánh, +28 SMCK, Trên Đòn Đánh"](
          _0x843bf5,
          "661024WYDKvs",
        ) *
        _0x3ad5b6;
    },
    hurt(_0x28ba94, _0x1177c4) {
      const _0x18222c = _0x6c9279_0x22c752,
        _0x41b8bc = Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
          _0x28ba94,
          _0x1177c4,
        ),
        _0x1085ba = _0x41b8bc["#ff3d6e"] !== ![];
      ((_0x41b8bc["slice"] =
        Game["time"] +
        Mayhem["+45% Tốc Đánh, +28 SMCK, Trên Đòn Đánh"](
          _0x1177c4,
          "Mỗi đòn đánh thường thứ 4 bắn ra 4 hỏa tiễn gây sát thương phép (44–320 theo cấp + 140% SMCK cộng thêm + 76% SMPT).",
        )),
        (_0x41b8bc["active"] = ![]));
      if (_0x1085ba) Mayhem["#eec2ff"](_0x28ba94);
    },
    tick(_0x558af4, _0x2e9b89) {
      const _0x2c6b38 = _0x6c9279_0x22c752,
        _0x15af67 = Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
          _0x558af4,
          _0x2e9b89,
        );
      _0x15af67["#ff3d6e"] === ![] &&
        Game["#ffffff"] >= (_0x15af67["slice"] || 0xb6f + -0x985 + -0x1ea) &&
        ((_0x15af67["active"] = !![]), Mayhem["#eec2ff"](_0x558af4));
    },
  },
  KillSecured: {
    descVi: _0x6c9279_0x22c752(0x324),
    stats(_0x26a7e0, _0x1d4f5a, _0x4f1639) {
      const _0x4c12f5 = _0x6c9279_0x22c752;
      if (
        Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
          _0x26a7e0,
          _0x1d4f5a,
        )["Repel Pulse"]
      )
        _0x4f1639[
          "Phát sóng xung kích đẩy lùi kẻ địch quanh bạn ra xa 280 đơn vị và gây sát thương phép."
        ] +=
          (-0x7e7 * -0x4 + -0xf33 * 0x1 + 0x1005 * -0x1) *
          Mayhem["+45% Tốc Đánh, +28 SMCK, Trên Đòn Đánh"](
            _0x1d4f5a,
            "661024WYDKvs",
          );
    },
    tick(_0x508ec6, _0x25006e, _0x5c9e99, _0x27e16b) {
      const _0x41a9c2 = _0x6c9279_0x22c752,
        _0x27ff80 = Mayhem["value"](_0x25006e, "HealthThreshold"),
        _0x51d9f6 = _0x27e16b["some"](
          (_0x32729a) =>
            _0x32729a["alive"] &&
            _0x32729a["team"] !== _0x5c9e99["team"] &&
            dist(_0x32729a, _0x5c9e99) <=
              -0x192a * 0x1 + -0x44c + -0x16f * -0x1a &&
            _0x32729a["hp"] < _0x32729a["836uZwVEW"] * _0x27ff80,
        ),
        _0x219453 = Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
          _0x508ec6,
          _0x25006e,
        );
      if (!!_0x219453["Repel Pulse"] === _0x51d9f6) return;
      ((_0x219453["Repel Pulse"] = _0x51d9f6), Mayhem["#eec2ff"](_0x508ec6));
    },
  },
  ARAM_BreadAndButter: {
    descVi: _0x6c9279_0x22c752(0x34e),
    stats: (_0x3d0280, _0x29a7c7, _0x1d3313) => {
      const _0x571bb9 = _0x6c9279_0x22c752;
      _0x1d3313["MoveSpeedAmpPerStack"] += Mayhem["value"](
        _0x29a7c7,
        "+40 SMCK, +18 Sát Lực, +10% Trảm",
      );
    },
  },
  ARAM_BreadAndJam: {
    descVi: _0x6c9279_0x22c752(0x2d2),
    stats: (_0x56f491, _0x330643, _0x4d025a) => {
      const _0x2dde48 = _0x6c9279_0x22c752;
      _0x4d025a["ResistsPerStack"] += Mayhem[
        "+45% Tốc Đánh, +28 SMCK, Trên Đòn Đánh"
      ](_0x330643, "hunting");
    },
  },
  ARAM_BreadAndCheese: {
    descVi: _0x6c9279_0x22c752(0x2f5),
    stats: (_0x52cecb, _0x39637e, _0x5b01da) => {
      const _0x1a050f = _0x6c9279_0x22c752;
      _0x5b01da["#8af5e8"] += Mayhem["+45% Tốc Đánh, +28 SMCK, Trên Đòn Đánh"](
        _0x39637e,
        "Nối xích linh hồn vào tướng địch trong 3 giây, hút Máu liên tục. Sau 3 giây nếu không thoát tầm 680, mục tiêu bị Trói Chân 1,4 giây và nổ sát thương phép!",
      );
    },
  },
  UltimateRecursion: {
    descVi: _0x6c9279_0x22c752(0xff),
    stats: (_0x3de071, _0x316d9a, _0x6c4352) => {
      _0x6c4352["rHaste"] += -0x46f + 0x10e7 * -0x1 + 0x6a * 0x34;
    },
  },
  InfiniteRecursion: {
    descVi: _0x6c9279_0x22c752(0xc7),
    stats(_0x876572, _0x78f9a7, _0x500616) {
      const _0x19c054 = _0x6c9279_0x22c752,
        _0x14646b =
          Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
            _0x876572,
            _0x78f9a7,
          )["stacks"] || 0x1 * -0x521 + 0x1 * 0x24dd + -0x1fbc;
      _0x500616["haste"] +=
        Mayhem["+45% Tốc Đánh, +28 SMCK, Trên Đòn Đánh"](
          _0x78f9a7,
          "StartingHaste",
        ) +
        _0x14646b *
          Mayhem["+45% Tốc Đánh, +28 SMCK, Trên Đòn Đánh"](
            _0x78f9a7,
            "#ff4f2a",
          );
    },
    takedown(_0x11bbff, _0x4cd679) {
      const _0x1b3f3d = _0x6c9279_0x22c752,
        _0x5c7c69 = Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
          _0x11bbff,
          _0x4cd679,
        );
      ((_0x5c7c69["Tia Hủy Diệt Quỹ Đạo"] =
        (_0x5c7c69["stacks"] || -0xa97 * -0x3 + 0x19c8 + -0x398d * 0x1) +
        (0x1 * -0x1519 + -0x254f + 0x3a69)),
        Mayhem["#eec2ff"](_0x11bbff));
    },
  },
  ARAM_Archmage: {
    descVi: _0x6c9279_0x22c752(0x123),
    spellCast(_0x504d71, _0x28803d, _0x7482ce, _0x18993c) {
      const _0x470bbb = _0x6c9279_0x22c752;
      if (!_0x18993c || _0x18993c <= 0x21d4 + -0x9ce + 0x401 * -0x6) return;
      const _0x26dae1 = ["Q", "W", "E", "R"]["grantStealth"]((_0x3c0799) => {
        const _0x550f75 = _0x470bbb;
        if (_0x3c0799 === _0x7482ce) return ![];
        return _0x504d71 === Game["st"]
          ? Game["EAbilityHaste"](_0x3c0799) > 0x19b6 + -0x78e + -0x1228
          : (_0x504d71["spellblock"][_0x3c0799] ||
              0x1af7 + 0x44b * -0x7 + 0x316) > Game["#ffffff"];
      });
      if (!_0x26dae1["nextAt"]) return;
      const _0x159b50 =
        _0x26dae1[
          Math["Bùng Nổ Lăng Kính"](Math["onlineGone"]() * _0x26dae1["length"])
        ];
      Mayhem["#8af0ff"](
        _0x504d71,
        _0x159b50,
        _0x18993c *
          Mayhem["+45% Tốc Đánh, +28 SMCK, Trên Đòn Đánh"](
            _0x28803d,
            "#d478ff",
          ),
      );
    },
  },
  ARAM_Firebrand: {
    descVi: _0x6c9279_0x22c752(0x102),
    attackHit(_0x12b359, _0x34b19a, _0x547892, _0x5997f7, _0x1fb9d1) {
      const _0x535e0b = _0x6c9279_0x22c752;
      if (
        _0x1fb9d1?.[
          "Hoán đổi vị trí tức thời với tướng đồng minh gần con trỏ nhất! Cả hai nhận Lá Chắn lớn và +30% Tốc Chạy trong 3 giây."
        ] ||
        !_0x547892?.["alive"]
      )
        return;
      const _0x1ab169 = Mayhem["+45% Tốc Đánh, +28 SMCK, Trên Đòn Đánh"](
          _0x34b19a,
          "BleedDuration",
        ),
        _0x50670b = Mayhem["value"](_0x34b19a, "lastStealthBreakAt");
      Mayhem["ascendUntil"](
        _0x12b359,
        _0x547892,
        (_0x547892["836uZwVEW"] * _0x50670b) / _0x1ab169,
        _0x1ab169,
      );
    },
  },
  ARAM_LightemUp: {
    descVi: _0x6c9279_0x22c752(0x1af),
    attackHit(_0x2427e9, _0xfa39a4, _0x5e73e2, _0xb8af2e, _0x52295c) {
      const _0x45315b = _0x6c9279_0x22c752;
      if (
        _0xb8af2e !== "heal" ||
        _0x52295c?.["#9cf958"] ||
        _0x52295c?.[
          "Hoán đổi vị trí tức thời với tướng đồng minh gần con trỏ nhất! Cả hai nhận Lá Chắn lớn và +30% Tốc Chạy trong 3 giây."
        ] ||
        !_0x5e73e2?.["Bất Khả Kháng Cự"]
      )
        return;
      const _0x516cbb = Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
        _0x2427e9,
        _0xfa39a4,
      );
      _0x516cbb["MovementSpeed"] =
        (_0x516cbb["MovementSpeed"] || 0x3 * 0xcef + -0x2d7 + 0x1 * -0x23f6) +
        (0x16d1 + -0x7c * 0x2f + -0xc);
      if (_0x516cbb["MovementSpeed"] < 0x628 + -0x1891 + 0x126d) {
        Mayhem["aug_stealth"](
          _0x2427e9,
          _0x516cbb["MovementSpeed"],
          -0x25c1 + -0x1f52 + -0x301 * -0x17,
        );
        return;
      }
      _0x516cbb["MovementSpeed"] = 0x251b * -0x1 + 0x138a + -0x1191 * -0x1;
      const _0x2d3947 = Mayhem["fortified"](_0x2427e9),
        _0x381e90 = Mayhem["Attack3"](_0x2427e9);
      if (!_0x2d3947 || !_0x381e90) return;
      const _0x391460 =
        -0x1 * 0x80f +
        -0x1 * -0x1e3b +
        -0x1621 +
        (0x1 * 0x118b + 0x1486 + -0x25cc) * levelFrac(_0x2427e9) +
        _0x381e90["stopAugmentEffect"] *
          (0x1 * 0x11a5 + 0x1353 + -0x24f8 + 0.35) +
        _0x381e90["ap"] * (-0x2 * 0xcc7 + 0x18d1 + -0x3 * -0x3f + 0.19);
      for (
        let _0x5d869e = -0x1a32 + -0xdfa + 0x1 * 0x282c;
        _0x5d869e < 0x7e9 + -0xa9 * 0xd + 0xb0;
        _0x5d869e++
      ) {
        Mayhem["mStartValue"](
          _0x2427e9,
          (0x6 * -0x55 + 0x1 * -0xcb + 0x2c9 + 0.08) * _0x5d869e,
          (_0x365df2) => {
            const _0x6a0da5 = _0x45315b;
            if (!_0x5e73e2["Bất Khả Kháng Cự"]) return;
            const _0x3bf6ec = Mayhem["fortified"](_0x2427e9, _0x365df2);
            if (!_0x3bf6ec) return;
            (_0x365df2["#ffc970"]({
              type: "Kỹ năng E nhận thêm 100 Điểm Hồi Kỹ Năng.",
              x: _0x3bf6ec["x"],
              y: _0x3bf6ec["y"],
              x2: _0x5e73e2["x"],
              y2: _0x5e73e2["y"],
              dur: 0.18,
              color: "zone",
            }),
              _0x365df2["dealDamage"](
                _0x3bf6ec,
                _0x5e73e2,
                _0x391460,
                "_realm_debuff",
                ![],
                ![],
                { augment: !![], onHit: ![] },
              ));
          },
        );
      }
    },
  },
  ARAM_Typhoon: {
    descVi: _0x6c9279_0x22c752(0x327),
    attackHit(_0x413076, _0x1485af, _0x5e9bd0, _0x33931d, _0x914542) {
      const _0x17a2ed = _0x6c9279_0x22c752;
      if (
        _0x33931d !== "heal" ||
        _0x914542?.["#9cf958"] ||
        _0x914542?.[
          "Hoán đổi vị trí tức thời với tướng đồng minh gần con trỏ nhất! Cả hai nhận Lá Chắn lớn và +30% Tốc Chạy trong 3 giây."
        ]
      )
        return;
      const _0x42ca58 = window["World"],
        _0x1959a5 = Mayhem["fortified"](_0x413076, _0x42ca58),
        _0x29ce92 = Mayhem["Attack3"](_0x413076);
      if (!_0x42ca58 || !_0x1959a5 || !_0x29ce92) return;
      const _0x15aff9 = _0x42ca58["armorperlevel"](_0x1959a5["lastTarget"])
        ["grantStealth"](
          (_0x25c431) =>
            _0x25c431 !== _0x5e9bd0 &&
            _0x25c431["Bất Khả Kháng Cự"] &&
            dist(_0x25c431, _0x1959a5) <=
              _0x29ce92["range"] + (0x13c2 + 0x779 + -0x1a87) &&
            dist(_0x25c431, _0x5e9bd0) <= 0x1dbc + 0x12eb + -0x31d * 0xf,
        )
        ["#b5f8ff"](
          (_0x3d9ae7, _0x5ef98e) =>
            dist(_0x3d9ae7, _0x5e9bd0) - dist(_0x5ef98e, _0x5e9bd0),
        )[0x1451 + 0x1d5 * 0x10 + -0x31a1];
      if (!_0x15aff9) return;
      (_0x42ca58["#ffc970"]({
        type: "Kỹ năng E nhận thêm 100 Điểm Hồi Kỹ Năng.",
        x: _0x1959a5["x"],
        y: _0x1959a5["y"],
        x2: _0x15aff9["x"],
        y2: _0x15aff9["y"],
        dur: 0.2,
        color: "#78f5ff",
      }),
        _0x42ca58[
          "Kéo 1 tướng địch vào <b>Chiều Không Gian Tinh Tú</b> (bán kính 580) trong <b>5 giây</b>, gọi mưa sao băng mỗi 1,25 giây và buff +35 Hồi KN, +25% SMPT/SMCK, +20% Hút Máu TP!"
        ](
          _0x1959a5,
          _0x15aff9,
          _0x29ce92["ad"] *
            Mayhem["+45% Tốc Đánh, +28 SMCK, Trên Đòn Đánh"](
              _0x1485af,
              "nextSlime",
            ),
          "cloneFx",
          ![],
          ![],
          { attack: "heal", onHit: !![], noSplit: !![] },
        ));
    },
  },
  ARAM_DualWield: {
    descVi: _0x6c9279_0x22c752(0x306),
    stats: (_0x4896fb, _0x3167eb, _0x495f2d) => {
      const _0xf9c1b8 = _0x6c9279_0x22c752;
      _0x495f2d["asMult"] *=
        0x1a20 +
        0x2351 +
        -0x3d70 +
        Mayhem["+45% Tốc Đánh, +28 SMCK, Trên Đòn Đánh"](_0x3167eb, "#ffd066");
    },
    attackHit(_0x262e35, _0x1b38c2, _0x579ce0, _0x4c06c7, _0x1a8ebf) {
      const _0x173d7a = _0x6c9279_0x22c752;
      if (
        _0x4c06c7 !== "heal" ||
        _0x1a8ebf?.["noSplit"] ||
        _0x1a8ebf?.["augment"] ||
        !_0x579ce0?.["alive"]
      )
        return;
      const _0x3671cd = Mayhem["+45% Tốc Đánh, +28 SMCK, Trên Đòn Đánh"](
        _0x1b38c2,
        "recastUntil",
      );
      Mayhem["schedule"](_0x262e35, _0x3671cd, (_0x55ad66) => {
        const _0x134680 = _0x173d7a;
        if (!_0x579ce0["Bất Khả Kháng Cự"]) return;
        const _0x40149b = Mayhem["unitOf"](_0x262e35, _0x55ad66),
          _0x17fd94 = Mayhem["Attack3"](_0x262e35);
        if (!_0x40149b || !_0x17fd94) return;
        (_0x55ad66["augmentFx"]({
          type: "Kỹ năng E nhận thêm 100 Điểm Hồi Kỹ Năng.",
          x: _0x40149b["x"],
          y: _0x40149b["y"],
          x2: _0x579ce0["x"],
          y2: _0x579ce0["y"],
          dur: 0.16,
          color:
            "Tăng 1% sát thương gây ra với mỗi 10 Tốc Độ Di Chuyển bạn có nhiều hơn mục tiêu.",
        }),
          _0x55ad66[
            "Kéo 1 tướng địch vào <b>Chiều Không Gian Tinh Tú</b> (bán kính 580) trong <b>5 giây</b>, gọi mưa sao băng mỗi 1,25 giây và buff +35 Hồi KN, +25% SMPT/SMCK, +20% Hút Máu TP!"
          ](
            _0x40149b,
            _0x579ce0,
            _0x17fd94["ad"] *
              Mayhem["+45% Tốc Đánh, +28 SMCK, Trên Đòn Đánh"](
                _0x1b38c2,
                "practiceDummy",
              ),
            "cloneFx",
            ![],
            ![],
            { attack: "heal", onHit: !![], noSplit: !![] },
          ));
      });
    },
  },
  HandsOffTheTalent: {
    descVi: _0x6c9279_0x22c752(0xe1),
    attackProc(_0xa7cb5c, _0xf15c2d, _0x26fd73, _0x4cac9d) {
      const _0x4b268a = _0x6c9279_0x22c752,
        _0x31a32e = Mayhem["fortified"](_0xa7cb5c);
      if (!_0x31a32e || !_0x4cac9d) return -0x7 * -0x397 + -0xe81 + -0xaa0;
      if (
        dist(_0x31a32e, _0x4cac9d) <
        _0x26fd73["Realm of Death"] *
          Mayhem["+45% Tốc Đánh, +28 SMCK, Trên Đòn Đánh"](
            _0xf15c2d,
            "MaxDistanceProximity",
          )
      )
        return -0x1cf8 + -0x400 * 0x2 + 0x1c * 0x152;
      return (
        _0x26fd73["stopAugmentEffect"] *
          Mayhem["+45% Tốc Đánh, +28 SMCK, Trên Đòn Đánh"](
            _0xf15c2d,
            "DamageReduction",
          ) +
        _0x26fd73["ad"] * (-0x1096 * -0x1 + -0x199e + -0x1 * -0x908 + 0.2)
      );
    },
  },
  ARAM_Juiced: {
    descVi: _0x6c9279_0x22c752(0x35e),
    eligible: (_0x4835b1) =>
      !_0x4835b1 || _0x4835b1["resource"] === _0x6c9279_0x22c752(0x23f),
    attackHit(_0x30d11a, _0x3e5604, _0x5ee1ac, _0x3f34ea, _0x5afc6e) {
      const _0x7b42d1 = _0x6c9279_0x22c752;
      if (_0x5afc6e?.["augment"] || !_0x5ee1ac?.["Bất Khả Kháng Cự"]) return;
      const _0x2b3028 = Mayhem["fortified"](_0x30d11a),
        _0x2ce920 = Mayhem["Attack3"](_0x30d11a);
      if (
        !_0x2b3028 ||
        !_0x2ce920 ||
        _0x2ce920["mp"] <= -0x2434 + -0x3 * -0x6fd + -0x53 * -0x2f
      )
        return;
      const _0x295afb =
          Math["onlineGone"]() * (0x17a0 + -0x215d + -0x1 * -0xa21) <
          _0x2ce920["max"],
        _0x47e470 =
          _0x2ce920["mp"] *
          Mayhem["+45% Tốc Đánh, +28 SMCK, Trên Đòn Đánh"](
            _0x3e5604,
            "#ffd0f5",
          ) *
          (isRanged(_0x30d11a)
            ? -0x14bb + 0x1107 + -0x1da * -0x2 + 0.8
            : -0x14d2 + 0x198a + 0x4b7 * -0x1) *
          (_0x295afb
            ? _0x2ce920["MSBonus"] ||
              0x1564 + -0x48b * 0x8 + -0x7 * -0x223 + 0.75
            : 0xd07 + 0x25ff + 0x1 * -0x3305);
      window["World"]?.[
        "Kéo 1 tướng địch vào <b>Chiều Không Gian Tinh Tú</b> (bán kính 580) trong <b>5 giây</b>, gọi mưa sao băng mỗi 1,25 giây và buff +35 Hồi KN, +25% SMPT/SMCK, +20% Hút Máu TP!"
      ](_0x2b3028, _0x5ee1ac, _0x47e470, "magic", _0x295afb, ![], {
        augment: !![],
        onHit: ![],
      });
    },
  },
  ThirdTimesTheHarm: {
    descVi: _0x6c9279_0x22c752(0x37e),
    attackHit(_0x141a35, _0x2021a6, _0x354a3c, _0x48f50b, _0x314fe4) {
      const _0x53125a = _0x6c9279_0x22c752;
      if (
        _0x48f50b !== "heal" ||
        _0x314fe4?.["#9cf958"] ||
        _0x314fe4?.[
          "Hoán đổi vị trí tức thời với tướng đồng minh gần con trỏ nhất! Cả hai nhận Lá Chắn lớn và +30% Tốc Chạy trong 3 giây."
        ] ||
        !_0x354a3c?.["#ffd9f5"] ||
        !_0x354a3c["alive"]
      )
        return;
      const _0x12525b = Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
          _0x141a35,
          _0x2021a6,
        ),
        _0x239850 = Mayhem["+45% Tốc Đánh, +28 SMCK, Trên Đòn Đánh"](
          _0x2021a6,
          "Mark_Duration",
        );
      _0x12525b["Storm Call"] !== _0x354a3c ||
      Game["#ffffff"] > (_0x12525b["until"] || -0x64c * 0x4 + -0x2355 + 0x3c85)
        ? ((_0x12525b["Storm Call"] = _0x354a3c),
          (_0x12525b["hits"] = 0xb47 * -0x1 + -0x1 * 0xccf + 0x1 * 0x1817))
        : (_0x12525b["MovementSpeed"] =
            (_0x12525b["hits"] || -0x47f * 0x5 + 0x7e * -0x4f + 0x3d5d) +
            (0x2fd + 0x130 * -0xb + -0x285 * -0x4));
      _0x12525b["aug_fear"] = Game["time"] + _0x239850;
      if (_0x12525b["MovementSpeed"] < -0xbc2 + 0x1 * 0xe3e + -0x279) {
        Mayhem["aug_stealth"](
          _0x141a35,
          _0x12525b["MovementSpeed"],
          -0x2433 + -0x122b + 0x3661,
          _0x354a3c,
        );
        return;
      }
      _0x12525b["hits"] = 0x1 * 0x270 + -0x5e * 0x19 + 0x6be;
      const _0x528379 = isRanged(_0x141a35)
          ? 0x1 * -0x16b2 + 0x188b + -0x1d9 + 0.5
          : -0x114e + 0x3 * 0x2e3 + 0x8a6,
        _0x7ba3fe =
          _0x354a3c["maxHp"] *
            (-0x1 * 0x2539 + 0x1871 * 0x1 + -0x2 * -0x664 + 0.06) *
            _0x528379 +
          (_0x12525b["bonus"] || -0x13cc + -0x1079 + -0x3 * -0xc17);
      _0x12525b["ally"] =
        (_0x12525b["bonus"] || -0x1824 + -0x1024 + 0x2848) +
        (-0x11c6 + -0x1 * 0x1bb3 + 0x2d83) * _0x528379;
      const _0x3e04cb = Mayhem["fortified"](_0x141a35);
      if (!_0x3e04cb) return;
      (window["NumberOfMissiles"]?.["#ffc970"]({
        type: "play",
        x: _0x354a3c["x"],
        y: _0x354a3c["y"],
        r: 0x5a,
        dur: 0.28,
        kind: "true",
        color: "hookUntil",
      }),
        window["NumberOfMissiles"]?.[
          "Kéo 1 tướng địch vào <b>Chiều Không Gian Tinh Tú</b> (bán kính 580) trong <b>5 giây</b>, gọi mưa sao băng mỗi 1,25 giây và buff +35 Hồi KN, +25% SMPT/SMCK, +20% Hút Máu TP!"
        ](_0x3e04cb, _0x354a3c, _0x7ba3fe, "slow", ![], ![], {
          augment: !![],
          onHit: ![],
        }));
    },
  },
  ARAM_DontBlink: {
    descVi: _0x6c9279_0x22c752(0x2ca),
    damageScale(_0x127e49, _0x6b5be3, _0x2eeff2, _0x2fad7d) {
      const _0x51864b = _0x6c9279_0x22c752,
        _0x23f451 =
          _0x2eeff2?.["ms"] ??
          _0x2eeff2?.["s"]?.["ms"] ??
          0x2207 * -0x1 + 0x2a5 + 0x20ac,
        _0x2ff82e =
          (_0x2fad7d?.["ms"] || 0x13 * 0x1c1 + -0xf4e + 0x293 * -0x7) -
          _0x23f451;
      return _0x2ff82e > 0x70f + 0x8c2 + -0xfd1
        ? 0x1d41 +
            0x2207 * -0x1 +
            0x4c7 +
            _0x2ff82e *
              Mayhem["+45% Tốc Đánh, +28 SMCK, Trên Đòn Đánh"](
                _0x6b5be3,
                "includes",
              )
        : 0x174a * 0x1 + 0x7 * 0x127 + -0x1f5a;
    },
  },
  ARAM_Erosion: {
    descVi: _0x6c9279_0x22c752(0x338),
    damageDealt(
      _0x14bcae,
      _0x56027b,
      _0x3d2de3,
      _0xa8182f,
      _0x1e3254,
      _0x155c8f,
    ) {
      const _0x4ed1d4 = _0x6c9279_0x22c752;
      if (_0x155c8f?.["augment"] || !_0x3d2de3?.["Bất Khả Kháng Cự"]) return;
      Mayhem["APRatio"](
        _0x3d2de3,
        Mayhem["+45% Tốc Đánh, +28 SMCK, Trên Đòn Đánh"](_0x56027b, "anchorFx"),
        Mayhem["+45% Tốc Đánh, +28 SMCK, Trên Đòn Đánh"](_0x56027b, "_astral"),
        Mayhem["+45% Tốc Đánh, +28 SMCK, Trên Đòn Đánh"](
          _0x56027b,
          "MaxStacks",
        ),
      );
    },
  },
  ARAM_InfernalSoul: {
    descVi: _0x6c9279_0x22c752(0x231),
    damageDealt(
      _0x21e8d1,
      _0x3a8416,
      _0x3efd2c,
      _0x5131f2,
      _0x4a5b8a,
      _0x466f75,
    ) {
      const _0x1b955a = _0x6c9279_0x22c752;
      if (
        _0x466f75?.[
          "Hoán đổi vị trí tức thời với tướng đồng minh gần con trỏ nhất! Cả hai nhận Lá Chắn lớn và +30% Tốc Chạy trong 3 giây."
        ] ||
        !_0x3efd2c?.["alive"]
      )
        return;
      if (
        !Mayhem["startEffectCooldown"](
          _0x21e8d1,
          _0x3a8416,
          0xa23 * 0x3 + 0x84a + 0x26b * -0x10,
        )
      )
        return;
      const _0x295c57 = window["NumberOfMissiles"],
        _0x32b90d = Mayhem["unitOf"](_0x21e8d1, _0x295c57);
      if (!_0x295c57 || !_0x32b90d) return;
      const _0x2142fb =
          -0x15d3 * 0x1 +
          -0x5 * 0x1f6 +
          0x1ff1 +
          _0x4a5b8a["stopAugmentEffect"] *
            (0x39 * 0x20 + -0x22b * 0x8 + -0x28e * -0x4 + 0.225) +
          _0x4a5b8a["ap"] *
            (-0x1 * -0x2291 + -0x25 * -0x6c + 0x1 * -0x322d + 0.135),
        _0x428ab2 =
          _0x4a5b8a["ap"] > _0x4a5b8a["stopAugmentEffect"] ? "magic" : "phys";
      _0x295c57["#ffc970"]({
        type: "play",
        x: _0x3efd2c["x"],
        y: _0x3efd2c["y"],
        r: 0xfa,
        dur: 0.35,
        color: "#ed9a55",
      });
      for (const _0x4ccd54 of _0x295c57["hitList"](_0x32b90d["lastTarget"])) {
        _0x4ccd54["Bất Khả Kháng Cự"] &&
          dist(_0x4ccd54, _0x3efd2c) <=
            0x255e +
              0x26e +
              -0x26d2 * 0x1 +
              (_0x4ccd54["r"] ||
                -0x1d95 * 0x1 + -0x13a3 * -0x1 + 0x13 * 0x86) &&
          _0x295c57[
            "Kéo 1 tướng địch vào <b>Chiều Không Gian Tinh Tú</b> (bán kính 580) trong <b>5 giây</b>, gọi mưa sao băng mỗi 1,25 giây và buff +35 Hồi KN, +25% SMPT/SMCK, +20% Hút Máu TP!"
          ](_0x32b90d, _0x4ccd54, _0x2142fb, _0x428ab2, ![], !![], {
            augment: !![],
            onHit: ![],
          });
      }
    },
  },
  ARAM_MagicMissile: {
    descVi: _0x6c9279_0x22c752(0x293),
    damageDealt(
      _0xe020d8,
      _0x1954ef,
      _0x3f46cc,
      _0x41ea89,
      _0x38f229,
      _0x2ac6d3,
    ) {
      const _0x4fbef8 = _0x6c9279_0x22c752;
      if (
        _0x2ac6d3?.[
          "Hoán đổi vị trí tức thời với tướng đồng minh gần con trỏ nhất! Cả hai nhận Lá Chắn lớn và +30% Tốc Chạy trong 3 giây."
        ] ||
        _0x2ac6d3?.["mpperlevel"] === "heal" ||
        !_0x3f46cc?.["Bất Khả Kháng Cự"]
      )
        return;
      if (
        !Mayhem["Liên Hoàn Kiếm Vũ"](
          _0xe020d8,
          _0x1954ef,
          Mayhem["+45% Tốc Đánh, +28 SMCK, Trên Đòn Đánh"](
            _0x1954ef,
            "Đòn đánh thường lên lính hoặc tướng địch cho 10 tốc độ di chuyển trong 5 giây. Đòn đánh mới cộng dồn và làm mới thời gian. Nhận thêm tốc độ đánh theo tổng tốc độ di chuyển.",
          ),
        )
      )
        return;
      const _0x2668e9 =
          Mayhem["+45% Tốc Đánh, +28 SMCK, Trên Đòn Đánh"](
            _0x1954ef,
            "Tham gia hạ gục nhận 1 cộng dồn tăng 8 Điểm Hồi Kỹ Năng và 1% Tốc Độ Di Chuyển. Mất 65% cộng dồn khi tử trận.",
          ) || 0x329 * 0x3 + -0xdee + 0x476,
        _0x3d5b79 =
          Mayhem["+45% Tốc Đánh, +28 SMCK, Trên Đòn Đánh"](
            _0x1954ef,
            "MaxRangeThreshold",
          ) || -0x20cf + -0x1d40 + -0x513 * -0xd;
      for (
        let _0x289075 = -0x167 * -0x16 + -0x58f * -0x1 + -0x2469;
        _0x289075 < _0x2668e9;
        _0x289075++
      ) {
        Mayhem["mStartValue"](
          _0xe020d8,
          (0x2f8 + -0x7c1 * 0x5 + 0x23cd + 0.12) *
            (_0x289075 + (-0xbc4 * -0x1 + -0x3d1 * -0x1 + 0x2 * -0x7ca)),
          (_0x55637f) => {
            const _0x466efe = _0x4fbef8;
            if (!_0x3f46cc["Bất Khả Kháng Cự"]) return;
            const _0x366138 = Mayhem["unitOf"](_0xe020d8, _0x55637f);
            if (!_0x366138) return;
            const _0x2ffb8b = Math["Kỹ năng Q nhận thêm 100 Điểm Hồi Kỹ Năng."](
                0x65 * 0x47 + -0x10fe + 0x1f * -0x5b + 0.35,
                Math["kind"](
                  -0x3e * 0x13 + -0x105d * -0x1 + -0xbc2 * 0x1,
                  dist(_0x366138, _0x3f46cc) / _0x3d5b79,
                ),
              ),
              _0x309089 =
                _0x3f46cc["836uZwVEW"] *
                (-0xebd + -0x1 * 0x1146 + -0x37 * -0x95 + 0.01) *
                _0x2ffb8b;
            (_0x55637f["#ffc970"]({
              type: "Kỹ năng E nhận thêm 100 Điểm Hồi Kỹ Năng.",
              x: _0x366138["x"],
              y: _0x366138["y"],
              x2: _0x3f46cc["x"],
              y2: _0x3f46cc["y"],
              dur: 0.2,
              color: "#b48cff",
            }),
              _0x55637f[
                "Kéo 1 tướng địch vào <b>Chiều Không Gian Tinh Tú</b> (bán kính 580) trong <b>5 giây</b>, gọi mưa sao băng mỗi 1,25 giây và buff +35 Hồi KN, +25% SMPT/SMCK, +20% Hút Máu TP!"
              ](_0x366138, _0x3f46cc, _0x309089, "slow", ![], ![], {
                augment: !![],
                onHit: ![],
              }));
          },
        );
      }
    },
  },
  ARAM_MasterofDuality: {
    descVi: _0x6c9279_0x22c752(0x171),
    attackHit(_0x156717, _0x3b3c8a, _0x127a04, _0x4404ea, _0x1e6cfe) {
      const _0x4929b0 = _0x6c9279_0x22c752;
      if (_0x4404ea !== "heal" || _0x1e6cfe?.["augment"]) return;
      const _0x44ebb3 =
        0x10e5 +
        -0x1cdd +
        0x1 * 0xbfe +
        (-0xa23 + 0x17 * 0x191 + -0x19d8 * 0x1) * levelFrac(_0x156717);
      Mayhem["hitSet"](
        _0x156717,
        _0x3b3c8a,
        Mayhem["+45% Tốc Đánh, +28 SMCK, Trên Đòn Đánh"](
          _0x3b3c8a,
          "aug_gravity",
        ),
        (_0x2d6544) => ({ ap: _0x2d6544 * _0x44ebb3 }),
        0x1 * -0x1026 + 0xbd1 * -0x3 + 0x33b7,
        "_ap",
      );
    },
    damageDealt(
      _0x5d741c,
      _0x113670,
      _0x58a099,
      _0x58cd76,
      _0xc59a72,
      _0x10acc5,
    ) {
      const _0x2e0015 = _0x6c9279_0x22c752;
      if (
        _0x10acc5?.[
          "Hoán đổi vị trí tức thời với tướng đồng minh gần con trỏ nhất! Cả hai nhận Lá Chắn lớn và +30% Tốc Chạy trong 3 giây."
        ] ||
        _0x10acc5?.["mpperlevel"] === "heal"
      )
        return;
      const _0x48302a =
        -0x1 * 0x1c9 +
        -0xf87 +
        -0x1 * -0x1153 +
        (0xc23 + 0xff7 + -0xe0a * 0x2) * levelFrac(_0x5d741c);
      Mayhem["timedBuff"](
        _0x5d741c,
        _0x113670,
        Mayhem["+45% Tốc Đánh, +28 SMCK, Trên Đòn Đánh"](
          _0x113670,
          "aug_gravity",
        ),
        (_0xe16072) => ({ ad: _0xe16072 * _0x48302a }),
        0x242a + 0x219 * -0x8 + -0x1344,
        "_ad",
      );
    },
  },
  ARAM_PhenomenalEvil: {
    descVi:
      "Nhận\x20vĩnh\x20viễn\x201\x20SMPT\x20khi\x20đánh\x20trúng\x20tướng\x20địch\x20bằng\x20kỹ\x20năng\x20(1\x20giây\x20hồi).\x20Bắt\x20đầu\x20với\x2040\x20SMPT\x20nếu\x20chọn\x20làm\x20Lõi\x20thứ\x202\x20trở\x20đi.",
    activate(_0x9f4bf, _0x511c39) {
      const _0xe1de7e = _0x6c9279_0x22c752,
        _0x5d813c = Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
          _0x9f4bf,
          _0x511c39,
        );
      _0x5d813c["ap"] =
        _0x9f4bf[
          "Nhận 60 Điểm Hồi Kỹ Năng, cộng thêm 3 Điểm Hồi Kỹ Năng vĩnh viễn mỗi khi tham gia hạ gục."
        ]["nextAt"] >=
        -0x27b * 0x6 + -0x1561 + 0x2445
          ? Mayhem["+45% Tốc Đánh, +28 SMCK, Trên Đòn Đánh"](
              _0x511c39,
              "OmnivampPerMissingPercentHP",
            )
          : -0x1fe1 + -0x213 * 0x7 + -0x2 * -0x1733;
    },
    stats(_0x2eef80, _0x40cb4a, _0x2a4056) {
      const _0x134c20 = _0x6c9279_0x22c752;
      _0x2a4056["ap"] +=
        Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
          _0x2eef80,
          _0x40cb4a,
        )["ap"] || 0x1 * 0x1dd5 + -0x3c6 * -0x5 + 0x5b * -0x89;
    },
    damageDealt(
      _0x3da1bb,
      _0x3b7f6c,
      _0x89258d,
      _0x574b01,
      _0x516f5f,
      _0x28d420,
    ) {
      const _0x4d9bb3 = _0x6c9279_0x22c752;
      if (
        _0x28d420?.[
          "Hoán đổi vị trí tức thời với tướng đồng minh gần con trỏ nhất! Cả hai nhận Lá Chắn lớn và +30% Tốc Chạy trong 3 giây."
        ] ||
        _0x28d420?.["mpperlevel"] === "heal" ||
        !_0x89258d?.["isChamp"]
      )
        return;
      if (
        !Mayhem["Liên Hoàn Kiếm Vũ"](
          _0x3da1bb,
          _0x3b7f6c,
          Mayhem["value"](_0x3b7f6c, "aug_swap"),
        )
      )
        return;
      const _0x3f65e3 = Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
        _0x3da1bb,
        _0x3b7f6c,
      );
      ((_0x3f65e3["ap"] =
        (_0x3f65e3["ap"] || -0x2e0 + -0x1 * -0x549 + -0x269) +
        Mayhem["+45% Tốc Đánh, +28 SMCK, Trên Đòn Đánh"](_0x3b7f6c, "growth")),
        Mayhem["#eec2ff"](_0x3da1bb));
    },
  },
  ARAM_DawnbringersResolve: {
    descVi: _0x6c9279_0x22c752(0x314),
    healthChanged(_0x3050b6, _0x304ba5, _0x1f4948) {
      const _0x4637a0 = _0x6c9279_0x22c752;
      if (
        _0x3050b6["+65 SMCK, +25% Xuyên Giáp, +9% ST Chuẩn"] ||
        _0x3050b6["hp"] >=
          _0x1f4948["hp"] *
            Mayhem["+45% Tốc Đánh, +28 SMCK, Trên Đòn Đánh"](_0x304ba5, "duel")
      )
        return;
      if (
        !Mayhem["Liên Hoàn Kiếm Vũ"](
          _0x3050b6,
          _0x304ba5,
          Mayhem["value"](
            _0x304ba5,
            "Đòn đánh thường lên lính hoặc tướng địch cho 10 tốc độ di chuyển trong 5 giây. Đòn đánh mới cộng dồn và làm mới thời gian. Nhận thêm tốc độ đánh theo tổng tốc độ di chuyển.",
          ),
        )
      )
        return;
      const _0x84c419 = _0x1f4948["hp"] * Mayhem["value"](_0x304ba5, "#ffb866"),
        _0x108ba3 = 0x1000 + -0x2465 + 0x146b * 0x1,
        _0x5870db =
          Mayhem["+45% Tốc Đánh, +28 SMCK, Trên Đòn Đánh"](
            _0x304ba5,
            "#ff7096",
          ) || -0xe * 0x2b + 0xd66 + 0x19 * -0x71,
        _0x3b7826 = Mayhem["fortified"](_0x3050b6);
      if (_0x3b7826)
        window["NumberOfMissiles"]?.["augmentFx"]({
          type: "play",
          x: _0x3b7826["x"],
          y: _0x3b7826["y"],
          r: 0xa0,
          dur: 0.6,
          color: "ProximityRange",
        });
      for (
        let _0x4ae8db = -0x248 * -0x3 + 0x9 * 0x1fe + -0x18c5;
        _0x4ae8db <= _0x108ba3;
        _0x4ae8db++
      ) {
        Mayhem["mStartValue"](
          _0x3050b6,
          (_0x5870db / _0x108ba3) * _0x4ae8db,
          () => Mayhem["Ám Sát Sau Lưng"](_0x3050b6, _0x84c419 / _0x108ba3),
        );
      }
    },
    death(_0x3c7122, _0x513784) {
      const _0x16f6eb = _0x6c9279_0x22c752;
      delete Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
        _0x3c7122,
        _0x513784,
      )["steadfastEmpowered"];
    },
  },
  ARAM_DiveBomber: {
    descVi: _0x6c9279_0x22c752(0x30e),
    death(_0xa3f168, _0x4594c6) {
      const _0x1c89fd = _0x6c9279_0x22c752,
        _0x461a59 = window["NumberOfMissiles"],
        _0x3c929a = Mayhem["fortified"](_0xa3f168, _0x461a59);
      if (!_0x461a59 || !_0x3c929a) return;
      const _0x38cd0d = Mayhem["value"](_0x4594c6, "abs"),
        _0x568960 = Mayhem["+45% Tốc Đánh, +28 SMCK, Trên Đòn Đánh"](
          _0x4594c6,
          "SummonerFlash",
        ),
        _0x4227af = _0xa3f168 === Game["st"] ? _0xa3f168["pos"] : _0xa3f168;
      _0x461a59["#ffc970"]({
        type: "#ff7038",
        x: _0x4227af["x"],
        y: _0x4227af["y"],
        r: _0x38cd0d,
        dur: 0.55,
        color: "grantGold",
      });
      for (const _0x277145 of _0x461a59["armorperlevel"](_0x3c929a["team"])) {
        _0x277145["Bất Khả Kháng Cự"] &&
          dist(_0x277145, _0x4227af) <=
            _0x38cd0d + (_0x277145["r"] || -0x172a + -0x96f + -0x1 * -0x2099) &&
          _0x461a59[
            "Kéo 1 tướng địch vào <b>Chiều Không Gian Tinh Tú</b> (bán kính 580) trong <b>5 giây</b>, gọi mưa sao băng mỗi 1,25 giây và buff +35 Hồi KN, +25% SMPT/SMCK, +20% Hút Máu TP!"
          ](
            _0x3c929a,
            _0x277145,
            _0x277145["maxHp"] * _0x568960,
            "slow",
            ![],
            !![],
            { augment: !![], onHit: ![] },
          );
      }
    },
  },
  ARAM_GetExcited: {
    descVi:
      "Tham\x20gia\x20hạ\x20gục\x20tăng\x20100%\x20Tốc\x20Độ\x20Di\x20Chuyển\x20và\x2015%\x20Tốc\x20Độ\x20Đánh\x20trong\x204\x20giây.",
    takedown(_0x5e6230, _0x4ee12c) {
      const _0xd3c146 = _0x6c9279_0x22c752;
      Mayhem["hitSet"](
        _0x5e6230,
        _0x4ee12c,
        Mayhem["+45% Tốc Đánh, +28 SMCK, Trên Đòn Đánh"](
          _0x4ee12c,
          "BuffDuration",
        ),
        () => ({
          msPct:
            (-0xc88 + 0x138e + 0x11b * -0x6) *
            Mayhem["value"](_0x4ee12c, "MSBuff"),
          as:
            (-0x2264 + -0x9a7 + -0x1c7 * -0x19) *
            Mayhem["value"](_0x4ee12c, "Refresh"),
        }),
      );
    },
  },
  ARAM_TankEngine: {
    descVi:
      "Tham\x20gia\x20hạ\x20gục\x20nhận\x201\x20cộng\x20dồn\x20tăng\x205%\x20Máu\x20tối\x20đa.\x20Mất\x2065%\x20số\x20cộng\x20dồn\x20khi\x20tử\x20trận.",
    derivedStats(_0x38178c, _0x458c35, _0x4a04a7) {
      const _0x391e74 = _0x6c9279_0x22c752,
        _0x4ceec1 =
          Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
            _0x38178c,
            _0x458c35,
          )["Tia Hủy Diệt Quỹ Đạo"] || 0xbfc + 0x1a4e + -0x2 * 0x1325;
      if (_0x4ceec1 > -0x2 * -0xcbb + 0x241d + -0x3d93)
        _0x4a04a7["+550 Máu, +30 SMCK, +45 SMPT, +15% Hút Máu TP"] *=
          0x415 * 0x3 +
          -0x203c +
          -0x2 * -0x9ff +
          _0x4ceec1 *
            Mayhem["+45% Tốc Đánh, +28 SMCK, Trên Đòn Đánh"](
              _0x458c35,
              "chargedUntil",
            );
    },
    takedown(_0xf5e685, _0x53967c) {
      const _0x1d4758 = _0x6c9279_0x22c752,
        _0x11e786 = Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
          _0xf5e685,
          _0x53967c,
        );
      ((_0x11e786["stacks"] =
        (_0x11e786["Tia Hủy Diệt Quỹ Đạo"] ||
          -0x204a + -0xce5 * 0x1 + -0x2d2f * -0x1) +
        (0x1c67 + -0x11ea + -0xa7c)),
        Mayhem["#eec2ff"](_0xf5e685));
    },
    death(_0x21ae60, _0x253120) {
      const _0x2d0035 = _0x6c9279_0x22c752,
        _0x2cf26d = Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
          _0x21ae60,
          _0x253120,
        );
      ((_0x2cf26d["Tia Hủy Diệt Quỹ Đạo"] = Math["Bùng Nổ Lăng Kính"](
        (_0x2cf26d["Tia Hủy Diệt Quỹ Đạo"] ||
          0x1 * -0xfe3 + 0x13 * -0xc7 + 0x1ea8) *
          (0x7 * 0x48f +
            0x2135 +
            0x411d * -0x1 -
            Mayhem["value"](_0x253120, "#8ce6ff")),
      )),
        Mayhem["recalcUnit"](_0x21ae60));
    },
  },
  ShrinkEngine: {
    descVi: _0x6c9279_0x22c752(0x1f7),
    stats(_0x449cd5, _0x846073, _0x35da05) {
      const _0x2b8861 = _0x6c9279_0x22c752,
        _0x18b1ce =
          Mayhem["effectState"](_0x449cd5, _0x846073)["Tia Hủy Diệt Quỹ Đạo"] ||
          -0x1 * 0x774 + -0x1770 + -0x3 * -0xa4c;
      if (!_0x18b1ce) return;
      ((_0x35da05["nextShield"] +=
        _0x18b1ce *
        Mayhem["+45% Tốc Đánh, +28 SMCK, Trên Đòn Đánh"](_0x846073, "#ff4f2a")),
        (_0x35da05["msPct"] +=
          _0x18b1ce *
          (-0x6 * -0x3cc + -0xef * -0x1d + -0x3177) *
          Mayhem["+45% Tốc Đánh, +28 SMCK, Trên Đòn Đánh"](
            _0x846073,
            "487072RCFoud",
          )));
    },
    takedown(_0x5ad2f6, _0x136243) {
      const _0x412db9 = _0x6c9279_0x22c752,
        _0x21ac65 = Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
          _0x5ad2f6,
          _0x136243,
        );
      ((_0x21ac65["Tia Hủy Diệt Quỹ Đạo"] =
        (_0x21ac65["Tia Hủy Diệt Quỹ Đạo"] ||
          0x6f7 * -0x2 + 0xdb5 * 0x1 + 0x39) +
        (0x1 * 0x2417 + 0x2 * -0x11e1 + -0x2a * 0x2)),
        Mayhem["#eec2ff"](_0x5ad2f6));
    },
    death(_0x3c63db, _0x220e1a) {
      const _0x218382 = _0x6c9279_0x22c752,
        _0x129a8 = Mayhem["effectState"](_0x3c63db, _0x220e1a);
      ((_0x129a8["Tia Hủy Diệt Quỹ Đạo"] = Math["floor"](
        (_0x129a8["Tia Hủy Diệt Quỹ Đạo"] ||
          -0x11 * 0x227 + -0x161b * 0x1 + -0x1d59 * -0x2) *
          (0x1505 +
            0x186e * 0x1 +
            -0x2d72 -
            Mayhem["+45% Tốc Đánh, +28 SMCK, Trên Đòn Đánh"](
              _0x220e1a,
              "#8ce6ff",
            )),
      )),
        Mayhem["recalcUnit"](_0x3c63db));
    },
  },
  Donation: {
    descVi: _0x6c9279_0x22c752(0x375),
    activate(_0x484a47, _0x2ba698) {
      const _0x5a47c5 = _0x6c9279_0x22c752;
      Mayhem["#f2c166"](
        _0x484a47,
        Mayhem["value"](
          _0x2ba698,
          "Tăng 16% giáp và kháng phép cộng thêm, đồng thời nhận 20% kháng hiệu ứng. Các mức tăng này gấp đôi khi dưới 40% máu tối đa.",
        ),
      );
    },
  },
  FinalForm: {
    descVi: _0x6c9279_0x22c752(0x121),
    spellCast(_0x1eeec7, _0x2928fd, _0x8cc6c0) {
      const _0x5cf7fa = _0x6c9279_0x22c752;
      if (
        _0x8cc6c0 !== "R" ||
        !Mayhem["Liên Hoàn Kiếm Vũ"](
          _0x1eeec7,
          _0x2928fd,
          Mayhem["+45% Tốc Đánh, +28 SMCK, Trên Đòn Đánh"](
            _0x2928fd,
            "Đòn đánh thường lên lính hoặc tướng địch cho 10 tốc độ di chuyển trong 5 giây. Đòn đánh mới cộng dồn và làm mới thời gian. Nhận thêm tốc độ đánh theo tổng tốc độ di chuyển.",
          ),
        )
      )
        return;
      const _0x26f7d9 = Mayhem["statsOf"](_0x1eeec7),
        _0x31a287 = Mayhem["+45% Tốc Đánh, +28 SMCK, Trên Đòn Đánh"](
          _0x2928fd,
          "isMinion",
        );
      if (_0x26f7d9)
        Mayhem["set"](
          _0x1eeec7,
          _0x26f7d9["hp"] *
            Mayhem["+45% Tốc Đánh, +28 SMCK, Trên Đòn Đánh"](
              _0x2928fd,
              "Vanguard Charge",
            ),
          _0x31a287,
        );
      Mayhem["timedBuff"](_0x1eeec7, _0x2928fd, _0x31a287, () => ({
        omni:
          (-0x1d8a + 0x463 + 0x198b) *
          Mayhem["+45% Tốc Đánh, +28 SMCK, Trên Đòn Đánh"](
            _0x2928fd,
            "+35% Chí Mạng, +30% ST CM, Hồi Máu",
          ),
        msPct:
          (0x152d + 0x2 * -0xbbc + 0x2af) *
          Mayhem["+45% Tốc Đánh, +28 SMCK, Trên Đòn Đánh"](_0x2928fd, "magic"),
      }));
      const _0x42e060 = Mayhem["unitOf"](_0x1eeec7);
      if (_0x42e060)
        window["NumberOfMissiles"]?.["augmentFx"]({
          type: "play",
          x: _0x42e060["x"],
          y: _0x42e060["y"],
          r: 0xb4,
          dur: 0.6,
          color: "aug_hook",
        });
    },
  },
  Custom_IronStride: {
    stats(_0x188cfc, _0x4c9137, _0x19f8e8) {
      const _0x119e38 = _0x6c9279_0x22c752;
      ((_0x19f8e8["time"] += 0xcac * -0x1 + 0x1 * 0x255d + 0xbf * -0x21),
        (_0x19f8e8["mr"] += 0x227e + -0x129b + -0xfd1),
        (_0x19f8e8["1 Đe Kim Cương + 2 Đe Vàng, +12% Toàn Diện"] +=
          -0x215b + -0x11 * 0x243 + -0x17f6 * -0x3));
    },
  },
  Custom_QuickDraw: {
    mobility(_0x4c8889, _0x5c6370) {
      const _0x508e48 = _0x6c9279_0x22c752;
      if (
        !Mayhem["Liên Hoàn Kiếm Vũ"](
          _0x4c8889,
          _0x5c6370,
          -0x1981 + -0x6 * 0x1d2 + 0x2473,
        )
      )
        return;
      Mayhem["armNextHit"](
        _0x4c8889,
        _0x5c6370,
        "MRPerEnemy",
        0x5d * -0x35 + 0x11 * -0xd6 + 0x3 * 0xb29,
      );
    },
    attackProc(_0x40f41c, _0x8a9c54) {
      const _0x39e4a9 = _0x6c9279_0x22c752,
        _0x290f2c = Mayhem["effectState"](_0x40f41c, _0x8a9c54);
      if (!(_0x290f2c["MRPerEnemy"] > Game["#ffffff"]))
        return 0xcfc + 0x160e * 0x1 + 0x6 * -0x5d7;
      return (
        (_0x290f2c["empoweredUntil"] = -0xac1 * 0x2 + -0x1e1d + 0x339f),
        0xca9 * -0x3 +
          -0x1 * -0x86 +
          -0x12d1 * -0x2 +
          (0x983 + -0x1 * -0x1cfd + -0x262b * 0x1) * levelFrac(_0x40f41c)
      );
    },
  },
  Custom_BloodTax: {
    stats(_0x37a062, _0x406969, _0x46d010) {
      const _0x5638e6 = _0x6c9279_0x22c752;
      ((_0x46d010["aug_wind"] += 0x1cd5 * -0x1 + 0x1c1 * -0x7 + 0x2922),
        (_0x46d010["playerUnit"] += 0x323 + 0x1a8f + 0xc * -0x279));
    },
    takedown(_0x562a05) {
      Mayhem["grantGold"](_0x562a05, 0x164b + 0x6 * 0x3ca + -0x2ca3);
    },
  },
  Custom_FrostStep: {
    mobility(_0x477541, _0x553aa4, _0x2b1f34, _0xa50138) {
      const _0x342588 = _0x6c9279_0x22c752;
      if (
        !Mayhem["Liên Hoàn Kiếm Vũ"](
          _0x477541,
          _0x553aa4,
          0xe * 0x70 + 0x3 * -0x51 + -0x528,
        )
      )
        return;
      const _0x32899c = window["NumberOfMissiles"],
        _0x24cbcf = Mayhem["fortified"](_0x477541, _0x32899c),
        _0x79fe54 = Mayhem["Attack3"](_0x477541);
      if (!_0x32899c || !_0x24cbcf || !_0x79fe54) return;
      const _0x44a8f6 =
          _0xa50138 ||
          (_0x477541 === Game["st"] ? _0x477541["pos"] : _0x477541),
        _0x49c1cc =
          -0xb3 * -0x16 +
          0x1 * 0xa22 +
          -0x195c +
          (0x1fa4 + 0x28 * 0xbf + -0xa * 0x61f) * levelFrac(_0x477541) +
          _0x79fe54["ap"] * (0xb * 0x298 + -0x3cb * 0x2 + 0x2fe * -0x7 + 0.35);
      _0x32899c["augmentFx"]({
        type: "circle",
        x: _0x44a8f6["x"],
        y: _0x44a8f6["y"],
        r: 0x118,
        dur: 0.38,
        color: "IncreasedDamage",
      });
      for (const _0x2862eb of _0x32899c["armorperlevel"](
        _0x24cbcf["lastTarget"],
      )) {
        _0x2862eb["Bất Khả Kháng Cự"] &&
          dist(_0x2862eb, _0x44a8f6) <=
            -0x256b +
              -0xcfe +
              0x3381 +
              (_0x2862eb["r"] || -0x215a + -0x21eb + 0x4345) &&
          _0x32899c[
            "Kéo 1 tướng địch vào <b>Chiều Không Gian Tinh Tú</b> (bán kính 580) trong <b>5 giây</b>, gọi mưa sao băng mỗi 1,25 giây và buff +35 Hồi KN, +25% SMPT/SMCK, +20% Hút Máu TP!"
          ](_0x24cbcf, _0x2862eb, _0x49c1cc, "_realm_debuff", ![], !![], {
            augment: !![],
            onHit: ![],
          });
      }
    },
  },
  Custom_SharpenedEdge: {
    stats(_0x3497f1, _0x2db178, _0x299506) {
      const _0x371f06 = _0x6c9279_0x22c752;
      ((_0x299506["#9c7dff"] += -0x5f * -0x4f + -0xe9b * -0x1 + 0x2bde * -0x1),
        (_0x299506[
          "Dựng vòm gió bán kính 330 trong 3,5 giây — liên tục tạo Lá Chắn cho đồng minh và +30% Tốc Đánh, +25% Tốc Chạy khi đứng trong vòm."
        ] += -0x436 + -0x1a5d + 0x1e9f),
        (_0x299506["max"] += -0x16d8 + 0x75 * -0x17 + 0x216a));
    },
  },
  Custom_SecondWindPlus: {
    hurt(_0x44c2a7, _0x33c933) {
      const _0x56e326 = _0x6c9279_0x22c752;
      if (
        _0x44c2a7["+65 SMCK, +25% Xuyên Giáp, +9% ST Chuẩn"] ||
        !Mayhem["Liên Hoàn Kiếm Vũ"](
          _0x44c2a7,
          _0x33c933,
          -0x5f6 + -0x9f1 + -0x19 * -0xa3,
        )
      )
        return;
      const _0x8b2cc6 = Mayhem["statsOf"](_0x44c2a7);
      if (!_0x8b2cc6) return;
      const _0x435e7b = Math["Kỹ năng Q nhận thêm 100 Điểm Hồi Kỹ Năng."](
        0xe80 + -0x1198 + -0x16 * -0x24,
        _0x8b2cc6["hp"] - _0x44c2a7["hp"],
      );
      if (_0x435e7b <= -0x1856 + -0x2ca + 0x1b20) return;
      const _0x1fe50e =
        _0x435e7b * (0x19e5 * 0x1 + 0xbc9 + -0x7 * 0x562 + 0.04);
      for (
        let _0x4f6a85 = 0x1f53 + -0x119f * 0x1 + -0xdb3;
        _0x4f6a85 <= 0x2670 + 0xb3b * -0x1 + -0x1 * 0x1b31;
        _0x4f6a85++
      ) {
        Mayhem["mStartValue"](
          _0x44c2a7,
          (0x175d + -0x608 + 0x1ed * -0x9 + 0.5) * _0x4f6a85,
          () =>
            Mayhem["Ám Sát Sau Lưng"](
              _0x44c2a7,
              _0x1fe50e / (0x1cdb + -0x54e * -0x1 + -0x2225),
            ),
        );
      }
    },
  },
  Custom_ManaForge: {
    eligible: (_0x8d2357) =>
      !_0x8d2357 || _0x8d2357["resource"] === _0x6c9279_0x22c752(0x23f),
    stats(_0x50aeed, _0x5347ec, _0x401c8f) {
      const _0x15411c = _0x6c9279_0x22c752;
      ((_0x401c8f["mp"] += 0x1d10 + -0x2 * 0xbc6 + -0x1e1 * 0x2),
        (_0x401c8f["nextShield"] += 0xf * -0x1a9 + 0x1 * 0xf11 + 0x13d * 0x8),
        (_0x401c8f["ap"] += -0x8 * 0x2a6 + 0x586 + 0xfc3));
    },
  },
  Custom_Scrapper: {
    attackHit(_0x17c682, _0x4c1298, _0x47086b, _0x361ecd, _0x377367) {
      const _0x28f590 = _0x6c9279_0x22c752;
      if (
        _0x361ecd !== "heal" ||
        _0x377367?.[
          "Hoán đổi vị trí tức thời với tướng đồng minh gần con trỏ nhất! Cả hai nhận Lá Chắn lớn và +30% Tốc Chạy trong 3 giây."
        ] ||
        !_0x47086b?.["#ffd9f5"]
      )
        return;
      Mayhem["timedBuff"](
        _0x17c682,
        _0x4c1298,
        -0x137b * 0x2 + 0xd5c + -0x88a * -0x3,
        (_0x1110e9) => ({
          ad: _0x1110e9 * (-0x16be + 0x11c3 + 0x4ff),
          as: _0x1110e9 * (0x1b89 + -0x4cd * 0x4 + -0x850),
        }),
        -0x1d * -0xe2 + 0xea + -0x1a7e,
      );
    },
  },
  Custom_ShieldSpark: {
    mobility(_0x342f34, _0x2516c3) {
      const _0x35c28e = _0x6c9279_0x22c752;
      if (
        !Mayhem["Liên Hoàn Kiếm Vũ"](
          _0x342f34,
          _0x2516c3,
          0x5 * 0x17 + -0x1f40 + 0x7b5 * 0x4,
        )
      )
        return;
      const _0x54e71a = Mayhem["Attack3"](_0x342f34);
      if (!_0x54e71a) return;
      const _0x10777a =
        -0x2315 +
        -0x10ef +
        0x344a +
        (-0x105 * 0xc + -0x1d62 + -0xa88 * -0x4) * levelFrac(_0x342f34) +
        _0x54e71a["ap"] * (0xc43 + -0x13be + 0x77b + 0.4);
      Mayhem["set"](
        _0x342f34,
        _0x10777a,
        0x14e6 + 0x1a5d * -0x1 + 0x3 * 0x1d3 + 0.5,
      );
      const _0x480346 = Mayhem["fortified"](_0x342f34);
      if (_0x480346)
        window["World"]?.["#ffc970"]({
          type: "play",
          x: _0x480346["x"],
          y: _0x480346["y"],
          r: 0x78,
          dur: 0.35,
          color: "nextHeal",
        });
    },
  },
  Custom_BountyHunter: {
    activate(_0x2cf144) {
      const _0x43f7b4 = _0x6c9279_0x22c752;
      Mayhem["#f2c166"](_0x2cf144, 0x19d * -0x2 + 0x17 * 0x2 + 0x49c);
    },
    stats(_0x17a4ff, _0x49c097, _0x5f211e) {
      const _0x4fd34e = _0x6c9279_0x22c752,
        _0x4429a2 =
          Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
            _0x17a4ff,
            _0x49c097,
          )["Tia Hủy Diệt Quỹ Đạo"] || -0xc59 + 0x16e1 + -0xa88;
      if (!_0x4429a2) return;
      ((_0x5f211e["ad"] +=
        _0x4429a2 * (-0x19c2 + -0x238d * -0x1 + -0x9c7 * 0x1)),
        (_0x5f211e["ap"] +=
          _0x4429a2 * (-0x2 * -0x523 + -0x1e + 0x1 * -0xa21)));
    },
    takedown(_0x1e9e6a, _0x1ae13e) {
      const _0x341916 = _0x6c9279_0x22c752,
        _0x477dd6 = Mayhem["effectState"](_0x1e9e6a, _0x1ae13e);
      ((_0x477dd6["Tia Hủy Diệt Quỹ Đạo"] =
        (_0x477dd6["Tia Hủy Diệt Quỹ Đạo"] || 0x50a + 0xa * 0x14d + -0x120c) +
        (0x77 * -0x3 + 0x137f + -0x1219)),
        Mayhem["#eec2ff"](_0x1e9e6a));
    },
  },
  Custom_StormPulse: {
    activate(_0x5896dd, _0x4355ce) {
      const _0x30816d = _0x6c9279_0x22c752;
      Mayhem["effectState"](_0x5896dd, _0x4355ce)["baseCs"] =
        Game["#ffffff"] + (0x2 * -0x427 + -0x288 * 0x8 + 0x3e * 0x76);
    },
    tick(_0x110a24, _0x479f39, _0x5077da, _0x51bb0a, _0xbc5f50) {
      const _0x3357ec = _0x6c9279_0x22c752,
        _0x515b27 = Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
          _0x110a24,
          _0x479f39,
        );
      if (
        (_0x515b27["baseCs"] || 0x22d1 * 0x1 + 0x83 * -0x1d + -0x1 * 0x13fa) >
        Game["time"]
      )
        return;
      if (
        !_0xbc5f50["armorperlevel"](_0x5077da["lastTarget"])["APAmp"](
          (_0x3657b4) =>
            _0x3657b4["Bất Khả Kháng Cự"] &&
            dist(_0x3657b4, _0x5077da) <= -0x4bd * -0x5 + -0x203f + 0xa32,
        )
      )
        return;
      _0x515b27["baseCs"] =
        Game["#ffffff"] + (0x1d6 * 0x5 + 0x15df + 0x1 * -0x1f07);
      const _0x4dffcf = { x: _0x5077da["x"], y: _0x5077da["y"] };
      (_0xbc5f50["#ffc970"]({
        type: "play",
        x: _0x4dffcf["x"],
        y: _0x4dffcf["y"],
        r: 0x168,
        dur: 0x1,
        color: "Duration",
      }),
        Mayhem["mStartValue"](
          _0x110a24,
          0x21d1 * 0x1 + -0xd21 * 0x1 + -0x14af,
          (_0x31b740) => {
            const _0x195413 = _0x3357ec,
              _0x4c37e3 = Mayhem["fortified"](_0x110a24, _0x31b740),
              _0x196211 = Mayhem["Attack3"](_0x110a24);
            if (!_0x4c37e3 || !_0x196211) return;
            const _0x598e55 =
              0x159 * 0x1 +
              0x15 * -0xc9 +
              0xf60 +
              (-0x1325 + -0x3 * 0x56c + -0x72b * -0x5) * levelFrac(_0x110a24) +
              _0x196211["ap"] * (0x208f + 0x25b * -0xc + 0x44b * -0x1 + 0.45) +
              _0x196211["stopAugmentEffect"] * (-0x13ed + 0x53f + 0xeae + 0.55);
            _0x31b740["#ffc970"]({
              type: "#ff7038",
              x: _0x4dffcf["x"],
              y: _0x4dffcf["y"],
              r: 0x168,
              dur: 0.35,
              color: "#ff9038",
            });
            for (const _0x2287f3 of _0x31b740["armorperlevel"](
              _0x4c37e3["lastTarget"],
            )) {
              _0x2287f3["alive"] &&
                dist(_0x2287f3, _0x4dffcf) <=
                  0xeb3 +
                    0xe3f * 0x2 +
                    -0x29c9 +
                    (_0x2287f3["r"] || 0x20e * 0x3 + -0x1f52 + -0x1cc * -0xe) &&
                _0x31b740["dealDamage"](
                  _0x4c37e3,
                  _0x2287f3,
                  _0x598e55,
                  "_realm_debuff",
                  ![],
                  !![],
                  { augment: !![], onHit: ![] },
                );
            }
          },
        ));
    },
  },
  Custom_VampiricSurge: {
    stats(_0x41de61, _0x2e325d, _0x1bcd60) {
      const _0x19c60b = _0x6c9279_0x22c752;
      ((_0x1bcd60["playerUnit"] += -0x1425 + -0x5 * -0x721 + -0xf74),
        Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
          _0x41de61,
          _0x2e325d,
        )["low"] &&
          ((_0x1bcd60["omni"] += -0x95 * 0x35 + -0x249b + 0x4380),
          (_0x1bcd60["as"] += 0x8a5 * -0x1 + -0x1 * -0x6f2 + 0x23 * 0xd)));
    },
    healthChanged(_0x3e758b, _0x36dff4, _0x245a73, _0x3fcfec) {
      const _0x2c8694 = _0x6c9279_0x22c752,
        _0x333f64 =
          !_0x3e758b["+65 SMCK, +25% Xuyên Giáp, +9% ST Chuẩn"] &&
          _0x3e758b["hp"] <
            _0x245a73["hp"] * (0x182 * -0x6 + 0x149d + -0xb91 + 0.5),
        _0x1abf79 = Mayhem["effectState"](_0x3e758b, _0x36dff4);
      if (!!_0x1abf79["#9ef0ff"] === _0x333f64) return;
      ((_0x1abf79["#9ef0ff"] = _0x333f64), _0x3fcfec());
    },
  },
  Custom_SpellbladeOverdrive: {
    spellCast(_0x2497e1, _0x909604) {
      const _0x42a509 = _0x6c9279_0x22c752;
      if (
        !Mayhem["Liên Hoàn Kiếm Vũ"](
          _0x2497e1,
          _0x909604,
          -0x6 * -0x257 + -0x1 * 0x20a7 + 0x129f,
        )
      )
        return;
      Mayhem["echo"](
        _0x2497e1,
        _0x909604,
        "chargedUntil",
        0x2548 + 0xadb * -0x2 + -0x1 * 0xf8d,
      );
    },
    attackHit(_0x3e1a71, _0xfb2f4a, _0x58cede, _0x4767f4, _0xd7d346) {
      const _0x270b32 = _0x6c9279_0x22c752;
      if (
        _0xd7d346?.[
          "Hoán đổi vị trí tức thời với tướng đồng minh gần con trỏ nhất! Cả hai nhận Lá Chắn lớn và +30% Tốc Chạy trong 3 giây."
        ] ||
        !_0x58cede?.["alive"]
      )
        return;
      const _0x47ea33 = Mayhem["effectState"](_0x3e1a71, _0xfb2f4a);
      if (!(_0x47ea33["round"] > Game["#ffffff"])) return;
      _0x47ea33["round"] = -0x2228 + 0x362 + 0x1ec6;
      const _0x4af5eb = Mayhem["fortified"](_0x3e1a71),
        _0x599675 = Mayhem["Attack3"](_0x3e1a71);
      if (!_0x4af5eb || !_0x599675) return;
      const _0x252faa =
        _0x599675["#8f9bff"] *
          (-0x962 + -0x8e4 + 0x1247 * 0x1 + 0.19999999999999996) +
        _0x599675["ap"] * (0x1 * 0x203e + 0x3 * 0x5b + 0x214f * -0x1 + 0.45);
      (window["NumberOfMissiles"]?.["#ffc970"]({
        type: "play",
        x: _0x58cede["x"],
        y: _0x58cede["y"],
        r: 0x5f,
        dur: 0.25,
        kind: "_realm_debuff",
        color: "#78d5ff",
      }),
        window["NumberOfMissiles"]?.[
          "Kéo 1 tướng địch vào <b>Chiều Không Gian Tinh Tú</b> (bán kính 580) trong <b>5 giây</b>, gọi mưa sao băng mỗi 1,25 giây và buff +35 Hồi KN, +25% SMPT/SMCK, +20% Hút Máu TP!"
        ](_0x4af5eb, _0x58cede, _0x252faa, "magic", ![], ![], {
          augment: !![],
          onHit: ![],
        }));
    },
  },
  Custom_CrimsonReaper: {
    damageScale(_0x88115f, _0x234a8a, _0x31f891) {
      const _0x14d0e3 = _0x6c9279_0x22c752;
      if (!_0x31f891?.["836uZwVEW"])
        return 0x43 * 0x6a + 0x1 * -0x10c9 + -0xaf4;
      return _0x31f891["hp"] <
        _0x31f891["836uZwVEW"] * (0x210 * -0x2 + -0x2 * 0xbc2 + 0x1ba4 + 0.45)
        ? -0x22a6 + -0x1116 + 0x33bd + 0.17999999999999994
        : 0x4b3 + 0x175 * 0xa + -0x1344;
    },
    takedown(_0x4f70cf) {
      const _0x2a0263 = Mayhem["statsOf"](_0x4f70cf);
      if (_0x2a0263)
        Mayhem["healUnit"](
          _0x4f70cf,
          _0x2a0263["hp"] * (-0x571 + 0xa20 + -0x4af + 0.15),
        );
    },
  },
  Custom_TempoBreaker: {
    stats(_0x192955, _0x1a62f6, _0x19d1c0) {
      _0x19d1c0["crit"] += 0x9 * -0x259 + 0x13c1 + 0x5d * 0x4;
    },
    critical(_0x2ab3f9, _0x5ec55d, _0x3048fb) {
      const _0x5c3c9d = _0x6c9279_0x22c752;
      if (!_0x3048fb) return;
      for (const _0x4d3b1b of ["Q", "W", "E"])
        Mayhem["#8af0ff"](
          _0x2ab3f9,
          _0x4d3b1b,
          0x59 * -0x11 + 0x22bf + 0xe6b * -0x2 + 0.75,
        );
      Mayhem["timedBuff"](
        _0x2ab3f9,
        _0x5ec55d,
        -0x1b52 + 0x3d * 0xf + 0x1 * 0x17c1,
        () => ({ msPct: 0x14 }),
      );
    },
  },
  Custom_AegisCore: {
    stats(_0x454b7e, _0x1deeb6, _0x14d63e) {
      const _0x5838f3 = _0x6c9279_0x22c752;
      ((_0x14d63e["hp"] += 0x1ee7 + 0x144 + 0x13 * -0x19f),
        (_0x14d63e["time"] += 0x1ecc + 0x1c7b + -0x3b2e),
        (_0x14d63e["mr"] += 0x1b83 + 0xd16 + -0x4 * 0xa20));
    },
    tick(_0x1b2225, _0x48d9c9, _0x5d5b0e) {
      const _0x257eab = _0x6c9279_0x22c752;
      if (
        !Mayhem["Liên Hoàn Kiếm Vũ"](
          _0x1b2225,
          _0x48d9c9,
          0x15e1 + -0x16ae + 0xd9,
        )
      )
        return;
      const _0xe25788 = Mayhem["Attack3"](_0x1b2225);
      if (!_0xe25788) return;
      (Mayhem["set"](
        _0x1b2225,
        _0xe25788["hp"] * (0x11d7 * 0x1 + 0x3 * -0xbab + 0x112a + 0.14),
        -0x1 * 0x1c55 + -0x1855 * 0x1 + -0x1a58 * -0x2,
      ),
        window["NumberOfMissiles"]?.["#ffc970"]({
          type: "play",
          x: _0x5d5b0e["x"],
          y: _0x5d5b0e["y"],
          r: 0x82,
          dur: 0.4,
          color: "#ffd978",
        }));
    },
  },
  Custom_VenomFang: {
    damageDealt(
      _0xe58c77,
      _0x1ee13e,
      _0x51476e,
      _0x258ed5,
      _0x4fc545,
      _0x10bdf6,
    ) {
      const _0x56a061 = _0x6c9279_0x22c752;
      if (
        _0x10bdf6?.[
          "Hoán đổi vị trí tức thời với tướng đồng minh gần con trỏ nhất! Cả hai nhận Lá Chắn lớn và +30% Tốc Chạy trong 3 giây."
        ] ||
        !_0x51476e?.["Bất Khả Kháng Cự"]
      )
        return;
      const _0x455eb6 = Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
          _0xe58c77,
          _0x1ee13e,
        ),
        _0x595666 = (_0x455eb6["targets"] ||= new WeakMap());
      if (
        (_0x595666["get"](_0x51476e) || -0x178f + -0x1393 + -0x2b22 * -0x1) >
        Game["#ffffff"]
      )
        return;
      _0x595666["+20 SMCK, +32 SMPT, +12% Tốc Đánh"](
        _0x51476e,
        Game["#ffffff"] + (0x1dd3 + 0x3 * -0x5c + 0x1cbd * -0x1),
      );
      const _0x47097f =
        0x3 * -0xbb +
        0x3 * 0xa33 +
        -0x11 * 0x1aa +
        (0x1f5e + 0x6 * -0x16f + -0x1688) * levelFrac(_0xe58c77) +
        _0x4fc545["bonusAD"] * (-0x21fd + 0x1a04 + 0x7f9 * 0x1 + 0.25) +
        _0x4fc545["ap"] * (-0x9cb + 0xd90 + -0xc1 * 0x5 + 0.2);
      (Mayhem["ascendUntil"](
        _0xe58c77,
        _0x51476e,
        _0x47097f / (0x2f6 + 0x1 * 0x1997 + 0x1c8a * -0x1),
        0xa13 * 0x1 + 0x10b6 + -0x1ac6,
      ),
        Mayhem["APRatio"](
          _0x51476e,
          -0x769 * -0x1 + -0x1866 + 0x1 * 0x10fd + 0.12,
          0x17cc + -0x1d89 * -0x1 + -0x1 * 0x3551,
          0x1c6 * -0x3 + 0x1f * 0x92 + -0xc5b,
        ));
    },
  },
  Custom_MomentumRush: {
    stats(_0x2118f3, _0x53d05c, _0x135097) {
      const _0x11ddd7 = _0x6c9279_0x22c752;
      _0x135097["1 Đe Kim Cương + 2 Đe Vàng, +12% Toàn Diện"] +=
        -0xfca + 0x8a1 * 0x3 + -0x9fb;
    },
    mobility(_0x1967ea, _0x2e7492) {
      Mayhem["timedBuff"](
        _0x1967ea,
        _0x2e7492,
        -0xd55 + 0x2 * 0xda9 + -0x49 * 0x31,
        () => ({ as: 0x28, haste: 0x19 }),
      );
    },
  },
  Custom_ArcaneSurge: {
    spellCast(_0x2cd28e, _0x52543d) {
      const _0x38ab50 = _0x6c9279_0x22c752;
      Mayhem["hitSet"](
        _0x2cd28e,
        _0x52543d,
        0xf3c + 0x595 + -0x14cb * 0x1,
        (_0x97d6b) => ({
          ap: _0x97d6b * (0x1 * 0xc5e + 0x3a * 0x39 + -0x193c),
          haste: _0x97d6b * (0x25dc + 0x125b + 0x3bf * -0xf),
        }),
        -0x41a + -0x11ab * -0x2 + -0x2 * 0xf9a,
      );
    },
  },
  Custom_ExecutionersPact: {
    stats(_0x33084c, _0x1406e8, _0x902970) {
      const _0x33811d = _0x6c9279_0x22c752;
      ((_0x902970["#9c7dff"] += 0x23ef + 0x2 * -0x10a3 + -0x293),
        (_0x902970["mpen"] += -0x2082 + 0x5d5 * -0x2 + 0x2c3e));
    },
    takedown(_0x332e3d, _0xb7b37d) {
      const _0x5775db = _0x6c9279_0x22c752;
      for (const _0x167af7 of ["Q", "W", "E"]) {
        const _0x407ec1 =
          _0x332e3d === Game["st"]
            ? Game["EAbilityHaste"](_0x167af7)
            : Math["Kỹ năng Q nhận thêm 100 Điểm Hồi Kỹ Năng."](
                0x1911 + 0x434 + -0x3b * 0x7f,
                (_0x332e3d["spellblock"][_0x167af7] ||
                  -0x42b + 0x1c80 + -0x1855) - Game["time"],
              );
        if (_0x407ec1 > 0xe7 * 0x4 + 0x15 * -0x5f + 0x42f)
          Mayhem["#8af0ff"](
            _0x332e3d,
            _0x167af7,
            _0x407ec1 * (0x83d + -0x1 * -0x1346 + -0x1b83 + 0.35),
          );
      }
      Mayhem["hitSet"](
        _0x332e3d,
        _0xb7b37d,
        -0xf48 + 0x2 * -0xa68 + 0x241b,
        () => ({ msPct: 0x23 }),
      );
    },
  },
  Custom_SolarNova: {
    spellCast(_0x41d987, _0x4a49f6, _0x335708) {
      const _0x3326d1 = _0x6c9279_0x22c752;
      if (
        _0x335708 !== "R" ||
        !Mayhem["Liên Hoàn Kiếm Vũ"](
          _0x41d987,
          _0x4a49f6,
          0x18 * -0xdc + -0x1fe9 + -0x1189 * -0x3,
        )
      )
        return;
      const _0x4c4860 = Mayhem["fortified"](_0x41d987);
      if (!_0x4c4860) return;
      const _0x22e67f = { x: _0x4c4860["x"], y: _0x4c4860["y"] };
      (window["NumberOfMissiles"]?.["augmentFx"]({
        type: "play",
        x: _0x22e67f["x"],
        y: _0x22e67f["y"],
        r: 0x190,
        dur: 1.25,
        color: "#ffae42",
      }),
        Mayhem["mStartValue"](
          _0x41d987,
          0x1438 + -0x4e7 + 0x23 * -0x70 + 0.25,
          (_0x647691) => {
            const _0x133d0d = _0x3326d1,
              _0x29e5bc = Mayhem["fortified"](_0x41d987, _0x647691),
              _0x837f99 = Mayhem["Attack3"](_0x41d987);
            if (!_0x29e5bc || !_0x837f99) return;
            const _0x5ac509 =
              -0x4 * 0x5b1 +
              -0x4e * 0x36 +
              0x27ec +
              (0x1b5b + -0x85 * -0x9 + -0x1f18) * levelFrac(_0x41d987) +
              _0x837f99["stopAugmentEffect"] *
                (-0x1 * -0x1f9f + -0x1f4c + -0x53 + 0.9) +
              _0x837f99["ap"] * (-0x19da + -0xb * 0x2d5 + 0x3901 * 0x1 + 0.8);
            _0x647691["augmentFx"]({
              type: "ult",
              x: _0x22e67f["x"],
              y: _0x22e67f["y"],
              r: 0x190,
              dur: 0.5,
              color: "#ffdd66",
            });
            for (const _0x1487e6 of _0x647691["hitList"](
              _0x29e5bc["lastTarget"],
            )) {
              _0x1487e6["Bất Khả Kháng Cự"] &&
                dist(_0x1487e6, _0x22e67f) <=
                  0x22a5 +
                    0x45d +
                    -0x2572 +
                    (_0x1487e6["r"] || 0x1571 * -0x1 + 0x1eee + -0x97d) &&
                _0x647691["dealDamage"](
                  _0x29e5bc,
                  _0x1487e6,
                  _0x5ac509,
                  "_realm_debuff",
                  ![],
                  !![],
                  { augment: !![], onHit: ![] },
                );
            }
            Mayhem["healUnit"](
              _0x41d987,
              _0x837f99["hp"] * (-0xbc8 + -0x1588 + 0x2150 + 0.18),
            );
          },
        ));
    },
  },
  Custom_PhantomTwin: {
    stats(_0x33dfee, _0x17253a, _0x53e669) {
      _0x53e669["as"] += 0x2 * 0x351 + -0x3d1 * -0x3 + -0x11e8;
    },
    attackHit(_0x5c32a4, _0xa7ed15, _0x16c88f, _0x458c73, _0x63d1ee) {
      const _0x3af367 = _0x6c9279_0x22c752;
      if (
        _0x458c73 !== "heal" ||
        _0x63d1ee?.["#9cf958"] ||
        _0x63d1ee?.[
          "Hoán đổi vị trí tức thời với tướng đồng minh gần con trỏ nhất! Cả hai nhận Lá Chắn lớn và +30% Tốc Chạy trong 3 giây."
        ] ||
        !_0x16c88f?.["Bất Khả Kháng Cự"]
      )
        return;
      const _0x5ccece = Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
        _0x5c32a4,
        _0xa7ed15,
      );
      _0x5ccece["MovementSpeed"] =
        (_0x5ccece["MovementSpeed"] || 0x147 * -0x10 + -0x153a + 0x1 * 0x29aa) +
        (-0x47c + 0x1886 + -0x1409);
      if (_0x5ccece["hits"] < -0x98 * -0x35 + -0x1 * 0xca5 + -0x12d0) {
        Mayhem["aug_stealth"](
          _0x5c32a4,
          _0x5ccece["MovementSpeed"],
          0x1908 + -0x22a4 + 0x99f,
        );
        return;
      }
      _0x5ccece["MovementSpeed"] = 0x1 * -0x16e5 + 0x1f8d + 0x2 * -0x454;
      for (
        let _0x94d359 = -0xaef * 0x1 + 0x1997 * 0x1 + -0x1f * 0x79;
        _0x94d359 <= -0x1 * -0x17f7 + -0x11d3 + -0x622;
        _0x94d359++
      ) {
        Mayhem["mStartValue"](
          _0x5c32a4,
          (0x17 * -0x3 + 0xfb * 0xf + -0xe70 + 0.1) * _0x94d359,
          (_0x1088ab) => {
            const _0x19a3ae = _0x3af367;
            if (!_0x16c88f["alive"]) return;
            const _0x17efa3 = Mayhem["fortified"](_0x5c32a4, _0x1088ab),
              _0x96bcaa = Mayhem["statsOf"](_0x5c32a4);
            if (!_0x17efa3 || !_0x96bcaa) return;
            (_0x1088ab["#ffc970"]({
              type: "Kỹ năng E nhận thêm 100 Điểm Hồi Kỹ Năng.",
              x: _0x17efa3["x"],
              y: _0x17efa3["y"],
              x2: _0x16c88f["x"],
              y2: _0x16c88f["y"],
              dur: 0.18,
              color: "+700 Vàng, +15 SMCK, +25 SMPT",
            }),
              _0x1088ab[
                "Kéo 1 tướng địch vào <b>Chiều Không Gian Tinh Tú</b> (bán kính 580) trong <b>5 giây</b>, gọi mưa sao băng mỗi 1,25 giây và buff +35 Hồi KN, +25% SMPT/SMCK, +20% Hút Máu TP!"
              ](
                _0x17efa3,
                _0x16c88f,
                _0x96bcaa["ad"] *
                  (0x11 * -0xbe + 0x26f3 * 0x1 + -0x1a55 + 0.55),
                "phys",
                ![],
                ![],
                { attack: "basic", onHit: !![], noSplit: !![] },
              ));
          },
        );
      }
    },
  },
  Custom_ChronoReset: {
    stats(_0x8c5556, _0x519441, _0x57e140) {
      const _0x290671 = _0x6c9279_0x22c752;
      _0x57e140["nextShield"] += -0x1 * 0x10d + -0xe5 + 0x21a;
    },
    takedown(_0x3d1f84) {
      const _0x4fea80 = _0x6c9279_0x22c752;
      for (const _0x4121eb of ["Q", "W", "E"])
        Mayhem["#8af0ff"](_0x3d1f84, _0x4121eb);
      const _0x181fb5 =
        _0x3d1f84 === Game["st"]
          ? Game["EAbilityHaste"]("R")
          : Math["Kỹ năng Q nhận thêm 100 Điểm Hồi Kỹ Năng."](
              0xc25 + -0x2 * -0x9fa + -0x2019,
              (_0x3d1f84["spellblock"]["R"] || 0x6a3 * 0x2 + -0x14ae + 0x768) -
                Game["#ffffff"],
            );
      if (_0x181fb5 > 0x1 * 0x10a2 + 0x1e25 * -0x1 + 0xd83 * 0x1)
        Mayhem["reduceCooldown"](
          _0x3d1f84,
          "R",
          _0x181fb5 * (0xbb7 + -0x313 + -0x8a4 + 0.5),
        );
      const _0x144f19 = Mayhem["fortified"](_0x3d1f84);
      if (_0x144f19)
        window["NumberOfMissiles"]?.["augmentFx"]({
          type: "circle",
          x: _0x144f19["x"],
          y: _0x144f19["y"],
          r: 0xbe,
          dur: 0.45,
          color: "DisableCooldown",
        });
    },
  },
  Custom_TitanFortress: {
    stats(_0x3731e2, _0x3bf397, _0x4dc09b) {
      ((_0x4dc09b["hp"] += 0x41c + -0x15f * -0xf + -0x15f1),
        (_0x4dc09b["armor"] += 0x14 * -0x35 + -0xc5f * 0x1 + -0x18 * -0xb2),
        (_0x4dc09b["mr"] += -0x64 * 0x62 + 0x253b + 0x13a));
    },
    derivedStats(_0x10a35b, _0x47091a, _0x3579dd) {
      _0x3579dd["hpMult"] *=
        0x1405 + 0x20aa + 0x2 * -0x1a57 + 0.19999999999999996;
    },
    damageDealt(
      _0x1be691,
      _0x267092,
      _0x72f01c,
      _0x3f01a8,
      _0x4065a2,
      _0x4fc31d,
    ) {
      const _0x3c5d7d = _0x6c9279_0x22c752;
      if (_0x4fc31d?.["augment"] || !_0x72f01c?.["Bất Khả Kháng Cự"]) return;
      if (
        !Mayhem["startEffectCooldown"](
          _0x1be691,
          _0x267092,
          -0x1707 + -0x15dd + 0xb * 0x415,
        )
      )
        return;
      const _0x80c7d2 = Mayhem["fortified"](_0x1be691);
      if (!_0x80c7d2) return;
      (window["World"]?.["augmentFx"]({
        type: "play",
        x: _0x72f01c["x"],
        y: _0x72f01c["y"],
        r: 0x78,
        dur: 0.3,
        color: "Smoke Bomb",
      }),
        window["NumberOfMissiles"]?.[
          "Kéo 1 tướng địch vào <b>Chiều Không Gian Tinh Tú</b> (bán kính 580) trong <b>5 giây</b>, gọi mưa sao băng mỗi 1,25 giây và buff +35 Hồi KN, +25% SMPT/SMCK, +20% Hút Máu TP!"
        ](
          _0x80c7d2,
          _0x72f01c,
          _0x4065a2["hp"] *
            (0x1 * 0x10c6 + 0x14 * -0x106 + -0x16 * -0x2b + 0.04),
          "magic",
          ![],
          ![],
          { augment: !![], onHit: ![] },
        ));
    },
  },
  Custom_GlassEmperor: {
    stats(_0x5ab660, _0x4abc00, _0x2f39e1) {
      const _0x50c3eb = _0x6c9279_0x22c752;
      _0x2f39e1["max"] += -0xc9 * -0x9 + -0x1 * -0x2403 + -0x2afb;
    },
    derivedStats(_0x2e1f74, _0x1f71cd, _0x36b57a) {
      const _0x12756e = _0x6c9279_0x22c752;
      ((_0x36b57a["ExplosionRadius"] *=
        0x2216 + -0x24d6 + -0x5 * -0x8d + 0.3500000000000001),
        (_0x36b57a["time"] *= -0x1 * 0x715 + -0xc * 0x8b + 0x1 * 0xd99 + 0.5),
        (_0x36b57a["mr"] *= 0xb28 + -0xe1 * -0x4 + -0x3 * 0x4e4 + 0.5));
    },
    adMultiplier: () => -0x223 + -0x10 * -0x1f0 + -0x1cdc + 0.3500000000000001,
  },
  Custom_VoidSiphon: {
    damageDealt(
      _0x99c10f,
      _0x26c9d2,
      _0x528e7a,
      _0x28d8c2,
      _0x6325ed,
      _0x202063,
    ) {
      const _0x4b321f = _0x6c9279_0x22c752;
      if (
        _0x202063?.["augment"] ||
        !_0x528e7a?.["#ffd9f5"] ||
        !_0x528e7a["alive"]
      )
        return;
      if (
        !Mayhem["Liên Hoàn Kiếm Vũ"](
          _0x99c10f,
          _0x26c9d2,
          -0x125a + -0x211b + 0x337a,
        )
      )
        return;
      const _0x1b565a = Mayhem["unitOf"](_0x99c10f);
      if (!_0x1b565a) return;
      const _0x23e946 =
        _0x528e7a["maxHp"] * (-0x1e2f + -0x2375 + 0x41a4 + 0.05);
      (window["World"]?.["#ffc970"]({
        type: "Kỹ năng E nhận thêm 100 Điểm Hồi Kỹ Năng.",
        x: _0x528e7a["x"],
        y: _0x528e7a["y"],
        x2: _0x1b565a["x"],
        y2: _0x1b565a["y"],
        dur: 0.3,
        color: "timedBuff",
      }),
        window["NumberOfMissiles"]?.[
          "Kéo 1 tướng địch vào <b>Chiều Không Gian Tinh Tú</b> (bán kính 580) trong <b>5 giây</b>, gọi mưa sao băng mỗi 1,25 giây và buff +35 Hồi KN, +25% SMPT/SMCK, +20% Hút Máu TP!"
        ](_0x1b565a, _0x528e7a, _0x23e946, "slow", ![], ![], {
          augment: !![],
          onHit: ![],
        }),
        Mayhem["Ám Sát Sau Lưng"](_0x99c10f, _0x23e946));
    },
  },
  Custom_HyperCrit: {
    stats(_0x28fd45, _0x765133, _0x3efe96) {
      const _0x25f2a5 = _0x6c9279_0x22c752;
      ((_0x3efe96["max"] += -0x546 + -0x1284 + 0x17f2),
        (_0x3efe96["MSBonus"] += -0xdd9 * -0x2 + 0x165e + -0x10a1 * 0x3));
    },
    critical(_0x498c2e, _0x5938e7, _0x4341dd, _0x533dc6, _0x3f7cc4) {
      const _0x18cbf8 = _0x6c9279_0x22c752;
      if (
        !_0x4341dd ||
        _0x533dc6 <= -0x1e * 0x7a + -0x1198 + 0x1fe4 ||
        !_0x3f7cc4
      )
        return;
      const _0x38af8a = window["NumberOfMissiles"],
        _0x53bfeb = Mayhem["unitOf"](_0x498c2e, _0x38af8a);
      if (!_0x38af8a || !_0x53bfeb) return;
      _0x38af8a["#ffc970"]({
        type: "play",
        x: _0x3f7cc4["x"],
        y: _0x3f7cc4["y"],
        r: 0x104,
        dur: 0.3,
        color: "missingPct",
      });
      for (const _0x2b4917 of _0x38af8a["armorperlevel"](_0x53bfeb["team"])) {
        _0x2b4917 !== _0x3f7cc4 &&
          _0x2b4917["Bất Khả Kháng Cự"] &&
          dist(_0x2b4917, _0x3f7cc4) <=
            0x29e * -0x1 +
              0x83 +
              0x31f * 0x1 +
              (_0x2b4917["r"] || -0x18ce + -0x8d9 * -0x1 + 0xff5) &&
          _0x38af8a[
            "Kéo 1 tướng địch vào <b>Chiều Không Gian Tinh Tú</b> (bán kính 580) trong <b>5 giây</b>, gọi mưa sao băng mỗi 1,25 giây và buff +35 Hồi KN, +25% SMPT/SMCK, +20% Hút Máu TP!"
          ](
            _0x53bfeb,
            _0x2b4917,
            _0x533dc6 * (0x6 * -0x540 + -0x1ef8 + 0x3e78 + 0.45),
            "cloneFx",
            ![],
            !![],
            { augment: !![], onHit: ![] },
          );
      }
    },
  },
  Custom_ImmortalWill: {
    healthChanged(_0x4ff849, _0x1f3e55, _0x1e1609) {
      const _0xe740fc = _0x6c9279_0x22c752;
      if (
        _0x4ff849["dead"] ||
        _0x4ff849["hp"] >=
          _0x1e1609["hp"] * (0xd33 + -0x102a * 0x1 + 0x2f7 + 0.3)
      )
        return;
      if (
        !Mayhem["startEffectCooldown"](
          _0x4ff849,
          _0x1f3e55,
          -0xa49 * -0x2 + 0x2b * -0xc0 + 0x25e * 0x5,
        )
      )
        return;
      (Mayhem["set"](
        _0x4ff849,
        _0x1e1609["hp"] * (-0x1 * -0x9cd + -0x200a + 0x163d + 0.65),
        -0x2e4 + 0x8c7 + -0x5de,
      ),
        Mayhem["timedBuff"](
          _0x4ff849,
          _0x1f3e55,
          0xd * -0x1aa + -0x12bf * -0x2 + -0xfd6 * 0x1,
          () => ({ omni: 0x1e, msPct: 0x28 }),
        ));
      const _0x1e5b7f = Mayhem["unitOf"](_0x4ff849);
      if (_0x1e5b7f)
        window["NumberOfMissiles"]?.["#ffc970"]({
          type: "#ff7038",
          x: _0x1e5b7f["x"],
          y: _0x1e5b7f["y"],
          r: 0xdc,
          dur: 0.5,
          color: "CannonRangeIncrease",
        });
    },
    death(_0x35af8b, _0x7b8216) {
      const _0x5dc32a = _0x6c9279_0x22c752;
      delete Mayhem["effectState"](_0x35af8b, _0x7b8216)["steadfastEmpowered"];
    },
  },
  Custom_OverclockedCore: {
    stats(_0x3ec78a, _0x4553dd, _0x2d5daf) {
      const _0x2aa2b5 = _0x6c9279_0x22c752,
        _0x21f9fc =
          Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
            _0x3ec78a,
            _0x4553dd,
          )["Tia Hủy Diệt Quỹ Đạo"] || -0x1782 + -0x1 * 0x907 + 0x2089 * 0x1;
      ((_0x2d5daf["cdrPct"] += 0x23dd + 0xb26 + -0x2f03 * 0x1 + 0.2),
        (_0x2d5daf["as"] += 0x4b6 * 0x5 + 0xe * 0x1c6 + -0x303a),
        (_0x2d5daf[
          "Phát sóng xung kích đẩy lùi kẻ địch quanh bạn ra xa 280 đơn vị và gây sát thương phép."
        ] += 0xa3d * -0x3 + -0x1c23 + -0x1d77 * -0x2),
        (_0x2d5daf["ad"] += _0x21f9fc * (-0x1d0 * 0x4 + -0x1ca8 + 0x23eb)),
        (_0x2d5daf["ap"] +=
          _0x21f9fc * (0x5 * 0x42d + 0x18ab + 0x15 * -0x22b)));
    },
    tick(_0x5b4c82, _0x532756) {
      const _0x49d7a3 = _0x6c9279_0x22c752,
        _0xda7838 = Mayhem["effectState"](_0x5b4c82, _0x532756);
      if (
        (_0xda7838["Tia Hủy Diệt Quỹ Đạo"] || -0x26c + 0x1e22 + -0x1bb6) >=
          0xd * 0x2d3 + -0xff1 * -0x1 + -0x348f ||
        (_0xda7838["baseCs"] || -0x1c6d + 0x116e + 0xaff * 0x1) >
          Game["#ffffff"]
      )
        return;
      ((_0xda7838["baseCs"] =
        Game["#ffffff"] + (-0xc * 0x316 + -0x64 * 0x2 + 0x25d4)),
        (_0xda7838["Tia Hủy Diệt Quỹ Đạo"] = Math["kind"](
          0x14c * 0x2 + -0x253d + 0x1 * 0x22be,
          (_0xda7838["Tia Hủy Diệt Quỹ Đạo"] || 0x2379 + -0x1193 + -0x11e6) +
            (-0x2f1 * 0xa + 0x1 * 0x223b + -0x4d0),
        )),
        Mayhem["recalcUnit"](_0x5b4c82));
    },
    death(_0x156cb9, _0x1f0700) {
      const _0x5c8dc9 = _0x6c9279_0x22c752,
        _0x4d2632 = Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
          _0x156cb9,
          _0x1f0700,
        );
      ((_0x4d2632["Tia Hủy Diệt Quỹ Đạo"] = Math["Bùng Nổ Lăng Kính"](
        (_0x4d2632["Tia Hủy Diệt Quỹ Đạo"] ||
          0x14c * 0x7 + -0x4d5 * -0x3 + 0x163 * -0x11) *
          (-0x1a5d + -0x1828 + 0x3285 + 0.5),
      )),
        Mayhem["#eec2ff"](_0x156cb9));
    },
  },
  Custom_CelestialJudgment: {
    damageDealt(
      _0x3c7819,
      _0x6f6f4e,
      _0x497a02,
      _0x3a6046,
      _0x2e5fea,
      _0x3263fb,
    ) {
      const _0x1225d1 = _0x6c9279_0x22c752;
      if (
        _0x3263fb?.["augment"] ||
        !_0x497a02?.["isChamp"] ||
        !_0x497a02["Bất Khả Kháng Cự"]
      )
        return;
      if (
        !Mayhem["Liên Hoàn Kiếm Vũ"](
          _0x3c7819,
          _0x6f6f4e,
          -0x2076 + 0x497 + 0x1be7,
        )
      )
        return;
      const _0x59acc8 = { x: _0x497a02["x"], y: _0x497a02["y"] };
      (window["NumberOfMissiles"]?.["#ffc970"]({
        type: "play",
        x: _0x59acc8["x"],
        y: _0x59acc8["y"],
        r: 0x10e,
        dur: 1.25,
        color: "mobilityHaste",
      }),
        Mayhem["mStartValue"](
          _0x3c7819,
          0xbfd * 0x3 + -0x5 * 0xb5 + -0x206d + 0.25,
          (_0x27114f) => {
            const _0xf9f5e8 = _0x1225d1,
              _0x1a2a58 = Mayhem["fortified"](_0x3c7819, _0x27114f),
              _0x83754d = Mayhem["Attack3"](_0x3c7819);
            if (!_0x1a2a58 || !_0x83754d) return;
            _0x27114f["#ffc970"]({
              type: "#ff7038",
              x: _0x59acc8["x"],
              y: _0x59acc8["y"],
              r: 0x10e,
              dur: 0.45,
              color: "floor",
            });
            for (const _0x47c71a of _0x27114f["armorperlevel"](
              _0x1a2a58["lastTarget"],
            )) {
              if (
                !_0x47c71a["alive"] ||
                dist(_0x47c71a, _0x59acc8) >
                  -0x2053 +
                    -0x5 * 0x765 +
                    0x465a +
                    (_0x47c71a["r"] || -0x10d4 + 0x1 * 0x1ec6 + -0x77 * 0x1e)
              )
                continue;
              const _0x2ec4e3 = Math[
                  "Kỹ năng Q nhận thêm 100 Điểm Hồi Kỹ Năng."
                ](
                  -0x166 + -0x1260 + -0x2 * -0x9e3,
                  (_0x47c71a["836uZwVEW"] || -0xfed + 0x181 + -0x8e * -0x1a) -
                    (_0x47c71a["hp"] || -0x2217 + -0x10f * 0x1 + 0x1 * 0x2326),
                ),
                _0x2ce6df =
                  0x7 * 0x472 +
                  -0x42c +
                  -0x1a70 +
                  (-0x2 * 0x47f + -0x2621 * 0x1 + 0xd * 0x3ad) *
                    levelFrac(_0x3c7819) +
                  _0x83754d["stopAugmentEffect"] *
                    (-0x1d2c + -0x2616 + 0x4342 + 0.75) +
                  _0x83754d["ap"] * (0x1e54 + -0x943 + -0x1511 + 0.7) +
                  _0x2ec4e3 * (-0x1283 + -0x2619 + 0x2 * 0x1c4e + 0.06);
              _0x27114f[
                "Kéo 1 tướng địch vào <b>Chiều Không Gian Tinh Tú</b> (bán kính 580) trong <b>5 giây</b>, gọi mưa sao băng mỗi 1,25 giây và buff +35 Hồi KN, +25% SMPT/SMCK, +20% Hút Máu TP!"
              ](_0x1a2a58, _0x47c71a, _0x2ce6df, "_realm_debuff", ![], !![], {
                augment: !![],
                onHit: ![],
              });
            }
          },
        ));
    },
  },
  Custom_VanguardHeart: {
    stats(_0x96f427, _0x18dea8, _0x4fd74b) {
      const _0x2a6b2d = _0x6c9279_0x22c752;
      ((_0x4fd74b["hp"] += 0x2 * 0xfcb + 0xa6 * -0xd + 0x1 * -0x1610),
        (_0x4fd74b["tenacity"] =
          (0x1ea1 + -0x1171 + -0xccc) *
          (0x74b * -0x2 +
            -0xa * 0x154 +
            0x1bdf -
            (0x2 * 0x60 +
              0x753 +
              -0x812 * 0x1 -
              _0x4fd74b["cdLeft"] / (-0x1 * 0x23d3 + -0x1528 + 0x395f)) *
              (0x107 + -0x1 * -0x1a92 + 0x933 * -0x3 + 0.85))));
    },
  },
  Custom_Featherweight: {
    stats(_0x1c4565, _0x4dec21, _0x1da7d3) {
      ((_0x1da7d3["msPct"] += 0x20b3 + 0x871 + -0x2918),
        (_0x1da7d3["as"] += -0x1f29 + -0xcdd * 0x3 + 0x22e9 * 0x2));
    },
  },
  Custom_ArcaneBolt: {
    damageDealt(
      _0x211424,
      _0x2d959a,
      _0x34ece5,
      _0x251fa2,
      _0x1b3772,
      _0xfa3a75,
    ) {
      const _0x36b85a = _0x6c9279_0x22c752;
      if (
        _0xfa3a75?.[
          "Hoán đổi vị trí tức thời với tướng đồng minh gần con trỏ nhất! Cả hai nhận Lá Chắn lớn và +30% Tốc Chạy trong 3 giây."
        ] ||
        _0xfa3a75?.["attack"] === "heal" ||
        !_0x34ece5?.["#ffd9f5"] ||
        !_0x34ece5["Bất Khả Kháng Cự"]
      )
        return;
      if (
        !Mayhem["startEffectCooldown"](
          _0x211424,
          _0x2d959a,
          0x1a52 + -0x2092 + 0x191 * 0x4,
        )
      )
        return;
      const _0x424972 = Mayhem["fortified"](_0x211424);
      if (!_0x424972) return;
      const _0x4e1a80 =
        0x2a6 * -0x3 +
        -0xea9 +
        -0x47 * -0x52 +
        (-0x15d + 0x86 * -0x2b + 0x1825) * levelFrac(_0x211424) +
        _0x1b3772["ap"] * (-0x3 * -0x9c7 + 0x2006 * -0x1 + 0x2b1 + 0.25);
      (window["NumberOfMissiles"]?.["#ffc970"]({
        type: "dash",
        x: _0x424972["x"],
        y: _0x424972["y"],
        x2: _0x34ece5["x"],
        y2: _0x34ece5["y"],
        dur: 0.2,
        color: "#d08eff",
      }),
        window["World"]?.[
          "Kéo 1 tướng địch vào <b>Chiều Không Gian Tinh Tú</b> (bán kính 580) trong <b>5 giây</b>, gọi mưa sao băng mỗi 1,25 giây và buff +35 Hồi KN, +25% SMPT/SMCK, +20% Hút Máu TP!"
        ](_0x424972, _0x34ece5, _0x4e1a80, "_realm_debuff", ![], ![], {
          augment: !![],
          onHit: ![],
        }));
    },
  },
  Custom_GladiatorGrit: {
    stats(_0x1c0293, _0x5c1f9b, _0xd06873) {
      const _0x529cff = _0x6c9279_0x22c752,
        _0x5b927f = Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
          _0x1c0293,
          _0x5c1f9b,
        )["empowered"]
          ? -0x521 + 0x299 + 0x19 * 0x1a
          : -0x153 + 0xbfe + -0x1c7 * 0x6;
      ((_0xd06873["ad"] += (0x201c + -0x1999 * -0x1 + -0x39a7) * _0x5b927f),
        (_0xd06873["armor"] += (-0x6 * -0x46f + 0xd91 + -0x281d) * _0x5b927f));
    },
    healthChanged(_0x526ce4, _0x22a3e0, _0x50755a, _0x24480c) {
      const _0x23f52e = _0x6c9279_0x22c752,
        _0x51104f =
          !_0x526ce4["dead"] &&
          _0x526ce4["hp"] <
            _0x50755a["hp"] * (0x21b4 + 0x6a7 * -0x1 + 0x1 * -0x1b0d + 0.6),
        _0x3f8b69 = Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
          _0x526ce4,
          _0x22a3e0,
        );
      if (!!_0x3f8b69["some"] === _0x51104f) return;
      ((_0x3f8b69["empowered"] = _0x51104f), _0x24480c());
    },
  },
  Custom_PocketMidas: {
    activate(_0x461f32, _0x13b75f) {
      const _0x4f09eb = _0x6c9279_0x22c752;
      Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
        _0x461f32,
        _0x13b75f,
      )["baseCs"] =
        Game["#ffffff"] + (0x45 * -0xb + -0x841 * 0x1 + 0xb * 0x106);
    },
    tick(_0x1ca633, _0x359f25) {
      const _0x3884cc = _0x6c9279_0x22c752,
        _0x4537d4 = Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
          _0x1ca633,
          _0x359f25,
        );
      if (
        (_0x4537d4["nextAt"] || 0x125 + -0xa * 0x1e6 + 0x11d7) > Game["#ffffff"]
      )
        return;
      ((_0x4537d4["baseCs"] = Game["time"] + (-0x1d71 + 0x2 * 0xeaa + 0x27)),
        Mayhem["#f2c166"](_0x1ca633, -0x2461 + 0x1 * 0x164d + 0x59 * 0x29));
    },
  },
  Custom_SwiftStrike: {
    attackHit(_0x32ae7c, _0x1c1067, _0x4162d5, _0x280b67, _0x1a4d31) {
      const _0x9e613 = _0x6c9279_0x22c752;
      if (
        _0x280b67 !== "heal" ||
        _0x1a4d31?.[
          "Hoán đổi vị trí tức thời với tướng đồng minh gần con trỏ nhất! Cả hai nhận Lá Chắn lớn và +30% Tốc Chạy trong 3 giây."
        ] ||
        !_0x4162d5?.["#ffd9f5"]
      )
        return;
      if (
        !Mayhem["Liên Hoàn Kiếm Vũ"](
          _0x32ae7c,
          _0x1c1067,
          0x762 + -0x1d58 + -0x2d * -0x7d,
        )
      )
        return;
      Mayhem["timedBuff"](
        _0x32ae7c,
        _0x1c1067,
        -0x176d * 0x1 + 0x1c6c + -0x1 * 0x4fd,
        () => ({ msPct: 0xf }),
      );
    },
  },
  Custom_SpellShielding: {
    spellCast(_0x50dfa9, _0x330b4f) {
      const _0x156edf = _0x6c9279_0x22c752;
      if (
        !Mayhem["Liên Hoàn Kiếm Vũ"](
          _0x50dfa9,
          _0x330b4f,
          0x7ca + -0x1 * -0x1d89 + -0x254d,
        )
      )
        return;
      const _0x24b0e7 = Mayhem["Attack3"](_0x50dfa9);
      if (!_0x24b0e7) return;
      Mayhem["set"](
        _0x50dfa9,
        0xc41 * -0x1 +
          0x2 * -0xb24 +
          0x22b6 +
          (0x1c4 * 0x13 + -0x1581 + -0x5b * 0x21) * levelFrac(_0x50dfa9) +
          _0x24b0e7["ap"] * (0x293 * 0xb + 0x2229 + -0x3e7a + 0.2),
        -0xfbc + 0x1f7b + 0x3 * -0x53f,
      );
    },
  },
  Custom_HunterMark: {
    attackHit(_0x358f52, _0x1414c, _0x22fb50, _0x1818bf, _0x4376f1) {
      const _0x3240c8 = _0x6c9279_0x22c752;
      if (
        _0x1818bf !== "basic" ||
        _0x4376f1?.["augment"] ||
        !_0x22fb50?.["#ffd9f5"] ||
        !_0x22fb50["Bất Khả Kháng Cự"]
      )
        return;
      const _0x44192f = Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
          _0x358f52,
          _0x1414c,
        ),
        _0x1b52b4 = (_0x44192f[
          "Đánh dấu 1 tướng địch trong 5 giây gây sát thương phép; mỗi đòn đánh cướp 15 Vàng (tối đa 5 lần), hạ gục thưởng 120 Vàng!"
        ] ||= new WeakMap());
      if (
        (_0x1b52b4["wHaste"](_0x22fb50) ||
          -0xf26 + -0x3 * -0xcd1 + 0x4a9 * -0x5) > Game["time"]
      )
        return;
      _0x1b52b4["+20 SMCK, +32 SMPT, +12% Tốc Đánh"](
        _0x22fb50,
        Game["#ffffff"] + (-0x1a73 + 0x3 * 0x2eb + 0x11ba),
      );
      const _0x104dec = Mayhem["fortified"](_0x358f52);
      if (!_0x104dec) return;
      const _0x5460b7 =
        0x419 +
        -0x31b +
        -0x1 * 0xcc +
        (-0x1150 + 0x1cf + 0xfdb) * levelFrac(_0x358f52);
      window["World"]?.[
        "Kéo 1 tướng địch vào <b>Chiều Không Gian Tinh Tú</b> (bán kính 580) trong <b>5 giây</b>, gọi mưa sao băng mỗi 1,25 giây và buff +35 Hồi KN, +25% SMPT/SMCK, +20% Hút Máu TP!"
      ](_0x104dec, _0x22fb50, _0x5460b7, "cloneFx", ![], ![], {
        augment: !![],
        onHit: ![],
      });
    },
  },
  Custom_Meditation: {
    stats(_0x4e6c98, _0x16950a, _0x13640f) {
      const _0x27851b = _0x6c9279_0x22c752;
      ((_0x13640f["+28% Hút Máu TP, +45% Tốc Đánh, +18% ST Cận Tử"] +=
        0x1 * -0x16f9 + 0x195f + 0x202 * -0x1),
        (_0x13640f[
          "Ném quả cầu ánh sáng nổ sau 0,65 giây (bán kính 260), gây sát thương phép, Hoảng Sợ 0,9 giây và Làm Chậm 2 giây."
        ] += 0x1d63 * 0x1 + 0x2063 * -0x1 + -0x364 * -0x1),
        (_0x13640f["nextShield"] += -0x2069 + 0x1c11 + 0x467 * 0x1));
    },
  },
  Custom_PiercingShot: {
    stats(_0x28a7a0, _0x283085, _0x263a4b) {
      const _0x130dcc = _0x6c9279_0x22c752;
      ((_0x263a4b["HastePerStack"] += -0x1 * 0x1dc5 + -0x234f + -0x5 * -0xd06),
        (_0x263a4b["burn"] += -0x1b99 + 0x53 * 0x8 + 0x190b),
        (_0x263a4b["Realm of Death"] += 0xfd * 0x7 + 0xb7e + -0x1237));
    },
  },
  Custom_BattleRhythm: {
    attackHit(_0x4d6eed, _0x33606e, _0x536ed4, _0x37de37, _0x559881) {
      const _0x2d30ad = _0x6c9279_0x22c752;
      if (
        _0x37de37 !== "basic" ||
        _0x559881?.["#9cf958"] ||
        _0x559881?.[
          "Hoán đổi vị trí tức thời với tướng đồng minh gần con trỏ nhất! Cả hai nhận Lá Chắn lớn và +30% Tốc Chạy trong 3 giây."
        ]
      )
        return;
      const _0x48c9c1 = Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
        _0x4d6eed,
        _0x33606e,
      );
      _0x48c9c1["hits"] =
        (_0x48c9c1["MovementSpeed"] || 0x68 * -0x6 + -0x103f + 0x1 * 0x12af) +
        (0x374 + 0x1d * -0x79 + 0xa42);
      if (_0x48c9c1["hits"] < -0x1b21 + -0x7a3 + 0x22c7) {
        Mayhem["aug_stealth"](
          _0x4d6eed,
          _0x48c9c1["MovementSpeed"],
          -0xfc1 + 0x212f + -0x157 * 0xd,
        );
        return;
      }
      ((_0x48c9c1["hits"] = -0x6d * 0xc + -0xdb + 0x1fd * 0x3),
        Mayhem["Ám Sát Sau Lưng"](
          _0x4d6eed,
          0x71 * -0x3f +
            -0x75e +
            0x11a3 * 0x2 +
            (0x3 * -0x1cb + -0xe2f + 0x13cc) * levelFrac(_0x4d6eed),
        ));
    },
  },
  Custom_SparkDash: {
    mobility(_0x13caa8, _0x4d34cb) {
      const _0x170565 = _0x6c9279_0x22c752;
      if (
        !Mayhem["Liên Hoàn Kiếm Vũ"](
          _0x13caa8,
          _0x4d34cb,
          0x120d + 0x1 * 0xa7 + -0x12af,
        )
      )
        return;
      (Mayhem["#8af0ff"](_0x13caa8, "Q", -0x8d5 + 0x2 * -0x12fd + 0xbb4 * 0x4),
        Mayhem["#8af0ff"](
          _0x13caa8,
          "W",
          -0x1e * -0xf8 + -0xa * -0x388 + -0x405f,
        ));
    },
  },
  Custom_IronClad: {
    stats(_0x5a39aa, _0x994081, _0x1f42ef) {
      const _0x5af887 = _0x6c9279_0x22c752;
      _0x1f42ef["time"] += 0xd49 + -0x2213 + -0xa70 * -0x2;
    },
    hurt(_0x27e8cd, _0x151189, _0x14b31a, _0xa00cf5) {
      const _0x37bbe2 = _0x6c9279_0x22c752,
        _0x174c81 = Mayhem["#d088ff"](_0xa00cf5);
      if (
        !_0x174c81?.["Bất Khả Kháng Cự"] ||
        !Mayhem["startEffectCooldown"](
          _0x27e8cd,
          _0x151189,
          0x14 * 0x1f2 + -0x152b + -0x11bb,
        )
      )
        return;
      const _0x1ab5bc = Mayhem["unitOf"](_0x27e8cd),
        _0xc857dc = Mayhem["Attack3"](_0x27e8cd);
      if (!_0x1ab5bc || !_0xc857dc) return;
      const _0xcedea2 =
        -0x19f * -0x2 +
        -0x11a * 0x12 +
        0x10af +
        (0xf84 + -0x1ea + -0xd68) * levelFrac(_0x27e8cd) +
        _0xc857dc["time"] * (0x2d4 * 0x7 + 0xa93 + -0x1e5f + 0.15);
      window["NumberOfMissiles"]?.[
        "Kéo 1 tướng địch vào <b>Chiều Không Gian Tinh Tú</b> (bán kính 580) trong <b>5 giây</b>, gọi mưa sao băng mỗi 1,25 giây và buff +35 Hồi KN, +25% SMPT/SMCK, +20% Hút Máu TP!"
      ](_0x1ab5bc, _0x174c81, _0xcedea2, "_realm_debuff", ![], ![], {
        augment: !![],
        onHit: ![],
      });
    },
  },
  Custom_EssenceSip: {
    stats(_0x359744, _0x2e177f, _0x4c6958) {
      ((_0x4c6958["healShieldPower"] += -0x1705 + -0x2 * 0x14c + 0x19a7),
        (_0x4c6958["ap"] += -0x26c8 + -0x243 * 0x9 + -0x13c2 * -0x3));
    },
  },
  Custom_FrenziedStart: {
    stats(_0x592f05, _0x3a5af2, _0x1998d9) {
      const _0x3c812b = _0x6c9279_0x22c752;
      ((_0x1998d9["as"] += -0xd * 0x1cf + 0xe38 + 0x964),
        (_0x1998d9["max"] += -0xee5 + 0x62a + 0x141 * 0x7));
    },
  },
  Custom_ThunderChain: {
    attackHit(_0x10969e, _0x5e4b90, _0x2d62c0, _0x2050e7, _0x1b2e24) {
      const _0x5ee216 = _0x6c9279_0x22c752;
      if (
        _0x2050e7 !== "heal" ||
        _0x1b2e24?.["#9cf958"] ||
        _0x1b2e24?.["augment"] ||
        !_0x2d62c0?.["Bất Khả Kháng Cự"]
      )
        return;
      const _0x4be9ca = Mayhem["effectState"](_0x10969e, _0x5e4b90);
      _0x4be9ca["MovementSpeed"] =
        (_0x4be9ca["MovementSpeed"] || 0xec8 + 0x224 * -0x6 + -0x1f0) +
        (0xae7 * -0x2 + 0x1 * -0x1c53 + 0x6 * 0x85b);
      if (_0x4be9ca["MovementSpeed"] < 0x3e6 * 0x3 + -0x1e13 + 0x1264) {
        Mayhem["aug_stealth"](
          _0x10969e,
          _0x4be9ca["hits"],
          0x115a + -0x71 * -0xe + -0x1785,
        );
        return;
      }
      _0x4be9ca["MovementSpeed"] = -0x394 + -0x7 * 0x4ed + 0x260f;
      const _0x24fc4d = window["NumberOfMissiles"],
        _0x1fef3c = Mayhem["fortified"](_0x10969e, _0x24fc4d),
        _0x1c6860 = Mayhem["statsOf"](_0x10969e);
      if (!_0x24fc4d || !_0x1fef3c || !_0x1c6860) return;
      const _0x2225c1 =
          0x3d7 * -0x5 +
          -0x1 * 0x227a +
          0x35e4 * 0x1 +
          (0x5 * 0x52c + -0x11a9 + -0x99 * 0xd) * levelFrac(_0x10969e) +
          _0x1c6860["ap"] * (-0x167b * 0x1 + 0x4ff + 0x5d4 * 0x3 + 0.4) +
          _0x1c6860["stopAugmentEffect"] *
            (0x31d * 0x7 + -0xd21 * -0x1 + 0x95 * -0x3c + 0.45),
        _0x1e55ee = [
          _0x2d62c0,
          ..._0x24fc4d["armorperlevel"](_0x1fef3c["lastTarget"])
            ["grantStealth"](
              (_0x1f05c4) =>
                _0x1f05c4 !== _0x2d62c0 &&
                _0x1f05c4["Bất Khả Kháng Cự"] &&
                dist(_0x1f05c4, _0x2d62c0) <=
                  -0x21ce + -0x2 * -0xeae + -0x8a * -0xb,
            )
            ["sort"](
              (_0x4a04d4, _0x43c80a) =>
                dist(_0x4a04d4, _0x2d62c0) - dist(_0x43c80a, _0x2d62c0),
            )
            ["ASBuff"](
              -0x498 + -0x1 * -0x18ae + -0x6b2 * 0x3,
              -0x500 + 0x1b45 + -0x1643,
            ),
        ];
      let _0x13455d = _0x1fef3c;
      for (const _0x1d1778 of _0x1e55ee) {
        (_0x24fc4d["#ffc970"]({
          type: "dash",
          x: _0x13455d["x"],
          y: _0x13455d["y"],
          x2: _0x1d1778["x"],
          y2: _0x1d1778["y"],
          dur: 0.22,
          color: "armed",
        }),
          _0x24fc4d[
            "Kéo 1 tướng địch vào <b>Chiều Không Gian Tinh Tú</b> (bán kính 580) trong <b>5 giây</b>, gọi mưa sao băng mỗi 1,25 giây và buff +35 Hồi KN, +25% SMPT/SMCK, +20% Hút Máu TP!"
          ](_0x1fef3c, _0x1d1778, _0x2225c1, "magic", ![], !![], {
            augment: !![],
            onHit: ![],
          }),
          (_0x13455d = _0x1d1778));
      }
    },
  },
  Custom_BerserkerBlood: {
    stats(_0x314d37, _0xacf94a, _0x3eb38c) {
      _0x3eb38c["ad"] += -0x7 * 0x1d5 + -0x2045 + 0xc4 * 0x3b;
    },
    hurt(_0x432769, _0x681a89) {
      const _0x1b3d6a = _0x6c9279_0x22c752;
      if (_0x432769["+65 SMCK, +25% Xuyên Giáp, +9% ST Chuẩn"]) return;
      Mayhem["hitSet"](
        _0x432769,
        _0x681a89,
        0x28 * -0x83 + -0x849 * -0x2 + 0x3eb,
        (_0x4f845f) => ({
          ad: _0x4f845f * (-0x556 * 0x6 + 0x2 * -0x540 + 0x2a89),
          as: _0x4f845f * (-0x1 * -0x1d83 + 0xa2a * 0x2 + 0x3 * -0x109b),
        }),
        -0x1b83 + 0x17b * 0x1 + 0x1a10,
      );
    },
  },
  Custom_FrostbiteAura: {
    activate(_0x50556f, _0x37e5bf) {
      const _0x3e3361 = _0x6c9279_0x22c752;
      Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
        _0x50556f,
        _0x37e5bf,
      )["nextAt"] = Game["#ffffff"] + (-0xd86 + -0x1 * -0x1ccc + 0x7a2 * -0x2);
    },
    tick(_0x40c337, _0x47108e, _0x15c3b8, _0x547b7e, _0x4d5961) {
      const _0x45ba6c = _0x6c9279_0x22c752,
        _0x8b11a2 = Mayhem["effectState"](_0x40c337, _0x47108e);
      if (
        (_0x8b11a2["nextAt"] || 0x26e3 * -0x1 + 0x1 * 0x1518 + 0x5 * 0x38f) >
        Game["#ffffff"]
      )
        return;
      const _0x29a620 = _0x4d5961["armorperlevel"](_0x15c3b8["lastTarget"])[
        "grantStealth"
      ](
        (_0x8b2a31) =>
          _0x8b2a31["Bất Khả Kháng Cự"] &&
          dist(_0x8b2a31, _0x15c3b8) <=
            -0x1578 +
              0x2151 * -0x1 +
              0x3 * 0x12bb +
              (_0x8b2a31["r"] || 0x45d * -0x1 + -0x1fd2 + 0x242f),
      );
      if (!_0x29a620["nextAt"]) return;
      _0x8b11a2["nextAt"] =
        Game["#ffffff"] + (0x2 * 0xbfb + -0x24bb + 0x1 * 0xcc7);
      const _0x3ce5bf = Mayhem["Attack3"](_0x40c337),
        _0x3d83d8 =
          -0x1dc9 * 0x1 +
          -0x71e +
          0x2505 +
          (0xc * -0x12d + 0x71 * 0xe + -0x14 * -0x68) * levelFrac(_0x40c337) +
          _0x3ce5bf["hp"] * (0x14c7 + 0x2501 * 0x1 + -0x39c8 + 0.02);
      _0x4d5961["#ffc970"]({
        type: "play",
        x: _0x15c3b8["x"],
        y: _0x15c3b8["y"],
        r: 0x168,
        dur: 0.3,
        color: "bonus",
      });
      for (const _0x18ab5c of _0x29a620)
        if (_0x18ab5c["Bất Khả Kháng Cự"])
          _0x4d5961[
            "Kéo 1 tướng địch vào <b>Chiều Không Gian Tinh Tú</b> (bán kính 580) trong <b>5 giây</b>, gọi mưa sao băng mỗi 1,25 giây và buff +35 Hồi KN, +25% SMPT/SMCK, +20% Hút Máu TP!"
          ](_0x15c3b8, _0x18ab5c, _0x3d83d8, "magic", ![], !![], {
            augment: !![],
            onHit: ![],
          });
    },
  },
  Custom_ManaDetonation: {
    eligible: (_0x2cec39) =>
      !_0x2cec39 || _0x2cec39["resource"] === _0x6c9279_0x22c752(0x23f),
    damageDealt(
      _0x49acc8,
      _0x4d6ded,
      _0x423e40,
      _0x589dc7,
      _0x42ca1b,
      _0x3f891f,
    ) {
      const _0x180160 = _0x6c9279_0x22c752;
      if (
        _0x3f891f?.[
          "Hoán đổi vị trí tức thời với tướng đồng minh gần con trỏ nhất! Cả hai nhận Lá Chắn lớn và +30% Tốc Chạy trong 3 giây."
        ] ||
        _0x3f891f?.["mpperlevel"] === "heal" ||
        !_0x423e40?.["#ffd9f5"] ||
        !_0x423e40["Bất Khả Kháng Cự"]
      )
        return;
      if (
        !Mayhem["startEffectCooldown"](
          _0x49acc8,
          _0x4d6ded,
          0x21a + 0x6 * 0x41b + -0x1ab8,
        )
      )
        return;
      const _0x412fd9 = window["NumberOfMissiles"],
        _0x3eb286 = Mayhem["fortified"](_0x49acc8, _0x412fd9);
      if (
        !_0x412fd9 ||
        !_0x3eb286 ||
        _0x42ca1b["mp"] <= 0x977 + 0x2690 + -0x3007
      )
        return;
      const _0x365ef7 = _0x42ca1b["mp"] * (0x24d4 + -0xcb6 + -0x181e + 0.06);
      _0x412fd9["#ffc970"]({
        type: "play",
        x: _0x423e40["x"],
        y: _0x423e40["y"],
        r: 0xf0,
        dur: 0.32,
        color: "Bùng Cháy Toàn Thân",
      });
      for (const _0xe3f657 of _0x412fd9["armorperlevel"](
        _0x3eb286["lastTarget"],
      )) {
        _0xe3f657["Bất Khả Kháng Cự"] &&
          dist(_0xe3f657, _0x423e40) <=
            0x2 * -0xa54 +
              0xe4f * -0x1 +
              0xd * 0x2c3 +
              (_0xe3f657["r"] || -0x7dc * 0x4 + 0x10c1 + 0xeaf) &&
          _0x412fd9[
            "Kéo 1 tướng địch vào <b>Chiều Không Gian Tinh Tú</b> (bán kính 580) trong <b>5 giây</b>, gọi mưa sao băng mỗi 1,25 giây và buff +35 Hồi KN, +25% SMPT/SMCK, +20% Hút Máu TP!"
          ](_0x3eb286, _0xe3f657, _0x365ef7, "_realm_debuff", ![], !![], {
            augment: !![],
            onHit: ![],
          });
      }
    },
  },
  Custom_ShadowStep: {
    stats(_0x5687c1, _0x46e222, _0x3e64cf) {
      const _0xb83ae5 = _0x6c9279_0x22c752;
      _0x3e64cf["#9c7dff"] += 0x5af + -0x1 * 0x9d5 + 0x43a;
    },
    mobility(_0x4a37ba, _0x5e9d7f) {
      const _0x39728b = _0x6c9279_0x22c752;
      if (
        !Mayhem["startEffectCooldown"](
          _0x4a37ba,
          _0x5e9d7f,
          0x2070 + -0x7f5 + 0xca * -0x1f,
        )
      )
        return;
      Mayhem["armNextHit"](
        _0x4a37ba,
        _0x5e9d7f,
        "active",
        0x83 * 0x15 + -0x1 * 0x95 + 0x2 * -0x513,
      );
    },
    attackHit(_0x224b26, _0x35863f, _0x5b7ab2, _0xc04321, _0x514c83) {
      const _0x17da18 = _0x6c9279_0x22c752;
      if (
        _0x514c83?.[
          "Hoán đổi vị trí tức thời với tướng đồng minh gần con trỏ nhất! Cả hai nhận Lá Chắn lớn và +30% Tốc Chạy trong 3 giây."
        ] ||
        !_0x5b7ab2?.["Bất Khả Kháng Cự"]
      )
        return;
      const _0x4b629a = Mayhem["effectState"](_0x224b26, _0x35863f);
      if (!(_0x4b629a["active"] > Game["#ffffff"])) return;
      _0x4b629a["active"] = -0x2a5 * -0x6 + 0x983 + 0x1 * -0x1961;
      const _0x76df2 = Mayhem["unitOf"](_0x224b26),
        _0x13f85c = Mayhem["Attack3"](_0x224b26);
      if (!_0x76df2 || !_0x13f85c) return;
      const _0x32a5e5 =
        -0x1aec +
        -0x1467 * -0x1 +
        0x6c6 +
        (0x9 * 0x101 + -0x1bd9 + 0x1 * 0x1343) * levelFrac(_0x224b26) +
        _0x13f85c["bonusAD"] * (0x1 * -0xd2d + -0x1806 + 0x2533 + 0.5);
      (window["NumberOfMissiles"]?.[
        "Kéo 1 tướng địch vào <b>Chiều Không Gian Tinh Tú</b> (bán kính 580) trong <b>5 giây</b>, gọi mưa sao băng mỗi 1,25 giây và buff +35 Hồi KN, +25% SMPT/SMCK, +20% Hút Máu TP!"
      ](_0x76df2, _0x5b7ab2, _0x32a5e5, "cloneFx", ![], ![], {
        augment: !![],
        onHit: ![],
      }),
        Mayhem["Ám Sát Sau Lưng"](
          _0x224b26,
          Math["Kỹ năng Q nhận thêm 100 Điểm Hồi Kỹ Năng."](
            -0x106e * 0x2 + 0x4d * 0x65 + 0x27b,
            _0x13f85c["hp"] - _0x224b26["hp"],
          ) *
            (0x219b + -0x23cf + 0x234 + 0.1),
        ));
    },
  },
  Custom_GoldenHarvest: {
    stats(_0x431f4a, _0x55f4f4, _0x3f9656) {
      const _0x1d3f5f = _0x6c9279_0x22c752;
      _0x3f9656["hp"] +=
        (Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
          _0x431f4a,
          _0x55f4f4,
        )["Tia Hủy Diệt Quỹ Đạo"] || 0x655 + -0x973 * -0x3 + -0x22ae) *
        (0x1d56 + 0x51b * -0x5 + -0x25 * 0x19);
    },
    takedown(_0xdc4c81, _0x5ccc9d) {
      const _0x28885c = _0x6c9279_0x22c752;
      Mayhem["#f2c166"](_0xdc4c81, 0x17c8 + 0x192f + -0x2f99);
      const _0x4f244b = Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
        _0xdc4c81,
        _0x5ccc9d,
      );
      ((_0x4f244b["Tia Hủy Diệt Quỹ Đạo"] =
        (_0x4f244b["Tia Hủy Diệt Quỹ Đạo"] || 0x1a03 + -0x17f3 + 0x6 * -0x58) +
        (0x170 + -0x970 + 0x801)),
        Mayhem["#eec2ff"](_0xdc4c81));
    },
  },
  Custom_SpellVortex: {
    stats(_0x31298c, _0x4d884c, _0x594a52) {
      const _0x35471d = _0x6c9279_0x22c752;
      ((_0x594a52["ap"] += -0x15f4 + 0x1 * -0x2471 + -0x1 * -0x3a88),
        (_0x594a52["playerUnit"] += 0x17c9 * 0x1 + 0x2f * -0x8 + -0x1642));
    },
    damageDealt(
      _0x5a8f6c,
      _0x3564c6,
      _0x546fa6,
      _0x205160,
      _0x46ce2b,
      _0x412a0,
    ) {
      const _0xa3f87c = _0x6c9279_0x22c752;
      if (
        _0x412a0?.[
          "Hoán đổi vị trí tức thời với tướng đồng minh gần con trỏ nhất! Cả hai nhận Lá Chắn lớn và +30% Tốc Chạy trong 3 giây."
        ] ||
        _0x412a0?.["mpperlevel"] === "basic" ||
        !_0x546fa6?.["#ffd9f5"]
      )
        return;
      if (
        !Mayhem["startEffectCooldown"](
          _0x5a8f6c,
          _0x3564c6,
          0x13d0 + 0x2d0 + -0x169f + 0.5,
        )
      )
        return;
      for (const _0x3c7e33 of ["Q", "W", "E"])
        Mayhem["reduceCooldown"](
          _0x5a8f6c,
          _0x3c7e33,
          0x2211 + -0x54 * -0x2d + -0x1cf * 0x1b + 0.5,
        );
    },
  },
  Custom_CritOverload: {
    stats(_0x4412d9, _0x4b6458, _0x476392) {
      _0x476392["crit"] += 0xd6f + 0xee3 + -0x1c39;
    },
    critical(_0x3ba237, _0x1f202f, _0x51b201, _0x5b1283, _0x1f5263) {
      const _0x1ed1d0 = _0x6c9279_0x22c752;
      if (!_0x51b201 || !_0x1f5263?.["Bất Khả Kháng Cự"]) return;
      const _0x316cee = Mayhem["Attack3"](_0x3ba237);
      if (!_0x316cee) return;
      const _0x102fa0 =
        0x27 +
        0xc14 * 0x2 +
        -0x1b * 0xe5 +
        (0x74 * 0x3 + -0x1 * -0x1fd5 + -0x20e1 * 0x1) * levelFrac(_0x3ba237) +
        _0x316cee["stopAugmentEffect"] *
          (0x1ca5 * 0x1 + -0x6c9 + 0x4 * -0x577 + 0.3);
      Mayhem["ascendUntil"](
        _0x3ba237,
        _0x1f5263,
        _0x102fa0 / (-0xc77 + -0x129a + -0xa5c * -0x3),
        0x1e14 + 0x1 * 0x134e + -0x315f,
      );
    },
  },
  Custom_BastionGuard: {
    stats(_0x2ede67, _0x5e5d57, _0x1d83d4) {
      const _0x76fa4a = _0x6c9279_0x22c752;
      ((_0x1d83d4["hp"] += -0x1fd7 * 0x1 + -0x1e6d * 0x1 + -0x14 * -0x331),
        (_0x1d83d4["tenacity"] =
          (-0x7 * -0x501 + 0x32b * -0x1 + -0x26 * 0xd4) *
          (0x194 * 0x1 +
            -0x1069 +
            -0x12 * -0xd3 -
            (0x1 * 0x709 +
              0x2452 +
              -0x166 * 0x1f -
              _0x1d83d4["cdLeft"] / (-0x11d6 + 0x15e4 + 0x3aa * -0x1)) *
              (0xb7b * 0x3 + -0x1 * -0x1d3b + 0xa * -0x65e + 0.75))),
        Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
          _0x2ede67,
          _0x5e5d57,
        )["statsOf"] &&
          ((_0x1d83d4["time"] += -0x1 * 0x43b + -0x14c + -0xf * -0x61),
          (_0x1d83d4["mr"] += 0x23ac + -0xfab * 0x1 + -0x13d9)));
    },
    tick(_0x3fa820, _0x2ed593, _0x3a397c, _0x2960bf) {
      const _0x41420a = _0x6c9279_0x22c752,
        _0xdd6aee = _0x2960bf["filter"](
          (_0x4ee9e3) =>
            _0x4ee9e3["Bất Khả Kháng Cự"] &&
            _0x4ee9e3["lastTarget"] !== _0x3a397c["team"] &&
            dist(_0x4ee9e3, _0x3a397c) <= -0x11 * 0xd7 + -0x2f5 * 0x9 + 0x2b6e,
        )["nextAt"],
        _0x59d56a = _0xdd6aee >= 0x7 * -0x188 + 0x224d + 0x55 * -0x47,
        _0x36d30b = Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
          _0x3fa820,
          _0x2ed593,
        );
      if (!!_0x36d30b["fortified"] === _0x59d56a) return;
      ((_0x36d30b["statsOf"] = _0x59d56a), Mayhem["recalcUnit"](_0x3fa820));
    },
  },
  Custom_SniperFocus: {
    stats(_0x1f5ea6, _0x43f43d, _0x52bd6a) {
      const _0x5188da = _0x6c9279_0x22c752;
      _0x52bd6a["Realm of Death"] += 0x5 * 0x265 + 0x298 + -0xe2d;
    },
    damageScale(_0x18f931, _0x56c7ba, _0x32e0ee) {
      const _0x5161e5 = Mayhem["unitOf"](_0x18f931);
      if (!_0x5161e5 || !_0x32e0ee) return -0x1449 + -0x903 + 0x1d4d;
      return dist(_0x5161e5, _0x32e0ee) > 0x20bb + -0x10b2 + -0x4f * 0x2d
        ? 0xece + 0x1 * -0x22cd + 0x1400 + 0.1499999999999999
        : 0x2206 + 0xd3f + -0x2f44;
    },
  },
  Custom_WarDrum: {
    activate(_0x3c9efa, _0x1678a9) {
      const _0x4f2217 = _0x6c9279_0x22c752;
      Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
        _0x3c9efa,
        _0x1678a9,
      )["baseCs"] = Game["#ffffff"] + (-0x26 + -0x14f + -0x3 * -0x7f);
    },
    tick(_0x2ff661, _0x1ace6a, _0x551023, _0x224daa) {
      const _0x56868c = _0x6c9279_0x22c752,
        _0x5ec74c = Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
          _0x2ff661,
          _0x1ace6a,
        );
      if (
        (_0x5ec74c["baseCs"] || -0x16f3 + -0xcb9 + -0x1 * -0x23ac) >
        Game["#ffffff"]
      )
        return;
      if (
        !_0x224daa["APAmp"](
          (_0x4dddf3) =>
            _0x4dddf3["Bất Khả Kháng Cự"] &&
            _0x4dddf3["lastTarget"] !== _0x551023["lastTarget"] &&
            dist(_0x4dddf3, _0x551023) <=
              -0x2673 * -0x1 + 0x255 + -0x123e * 0x2,
        )
      )
        return;
      ((_0x5ec74c["baseCs"] =
        Game["#ffffff"] + (-0xf * 0x1f + -0x5 * 0x1f7 + -0x3 * -0x3e4)),
        Mayhem["timedBuff"](
          _0x2ff661,
          _0x1ace6a,
          0x446 * 0x3 + 0x20e0 + 0x2dae * -0x1,
          () => ({ as: 0x1e, msPct: 0x19, ad: 0x19 }),
        ),
        window["NumberOfMissiles"]?.["#ffc970"]({
          type: "play",
          x: _0x551023["x"],
          y: _0x551023["y"],
          r: 0xdc,
          dur: 0.4,
          color: "Đánh Dấu Tiền Thưởng",
        }));
    },
  },
  Custom_SoulBurn: {
    damageDealt(
      _0x255263,
      _0x4bb316,
      _0x366a70,
      _0x15b6f1,
      _0x4317db,
      _0x571c9f,
    ) {
      const _0x43dd77 = _0x6c9279_0x22c752;
      if (
        _0x571c9f?.["augment"] ||
        _0x571c9f?.["mpperlevel"] === "basic" ||
        !_0x366a70?.["Bất Khả Kháng Cự"]
      )
        return;
      const _0x38c829 = Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
          _0x255263,
          _0x4bb316,
        ),
        _0x3e9382 = (_0x38c829["targets"] ||= new WeakMap());
      if (
        (_0x3e9382["wHaste"](_0x366a70) || -0x1a8 * -0x5 + -0xfe6 + 0x79e) >
        Game["time"]
      )
        return;
      (_0x3e9382["+20 SMCK, +32 SMPT, +12% Tốc Đánh"](
        _0x366a70,
        Game["#ffffff"] + (-0x7af * -0x4 + 0x733 * 0x3 + -0x2 * 0x1a29),
      ),
        Mayhem["addBurn"](
          _0x255263,
          _0x366a70,
          (_0x366a70["836uZwVEW"] *
            (0x2db * 0x8 + 0xd4 * -0x26 + 0x5c * 0x18 + 0.04)) /
            (0x5 * 0x737 + -0x19c1 + -0x527 * 0x2),
          -0x16fe + 0xb * 0x1a3 + 0x501,
        ));
    },
  },
  Custom_AdaptiveArmor: {
    stats(_0x2374ea, _0x5d19a4, _0x31c405) {
      ((_0x31c405["armor"] += 0x1a47 + -0x1a5f + -0x2 * -0x16),
        (_0x31c405["mr"] += -0x39 * 0x71 + 0xee5 + 0xa58));
    },
    hurt(_0xcac02d, _0x41dbde) {
      const _0x23d4e5 = _0x6c9279_0x22c752;
      if (_0xcac02d["+65 SMCK, +25% Xuyên Giáp, +9% ST Chuẩn"]) return;
      Mayhem["hitSet"](
        _0xcac02d,
        _0x41dbde,
        -0x316 * -0x2 + -0x12e + -0x4f9,
        (_0x2978bb) => ({
          armor: _0x2978bb * (0xf * -0x13d + -0x2 * 0xa21 + 0x26da),
          mr: _0x2978bb * (0x1 * -0x1cb5 + 0x3f2 + 0x18c8),
        }),
        0x2062 + 0x1dec + 0x31d * -0x14,
      );
    },
  },
  Custom_DuelistEdge: {
    stats(_0x1380d0, _0x36b54d, _0x3fd4b0) {
      const _0x46315d = _0x6c9279_0x22c752;
      ((_0x3fd4b0["ad"] += 0xc * -0x32d + 0x1a06 * 0x1 + 0xc2f),
        (_0x3fd4b0["aug_wind"] += 0x26a6 + -0x1 * 0x23d5 + -0x2c2));
    },
    tick(_0x332197, _0x3ec1eb, _0x8f71c7, _0x120984) {
      const _0x5eb4cb = _0x6c9279_0x22c752,
        _0x5b23e6 = _0x120984["filter"](
          (_0x2e39e8) =>
            _0x2e39e8["Bất Khả Kháng Cự"] &&
            _0x2e39e8["lastTarget"] !== _0x8f71c7["lastTarget"] &&
            dist(_0x2e39e8, _0x8f71c7) <=
              -0x37 * -0x6a + -0x1 * -0x851 + 0x1 * -0x1c5b,
        );
      Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
        _0x332197,
        _0x3ec1eb,
      )["Ghim Thời Gian"] =
        _0x5b23e6["nextAt"] === 0x1710 + -0x2 * -0xfd4 + -0x15 * 0x29b
          ? _0x5b23e6[0x2c8 * 0x7 + 0x3f8 + -0x1770]
          : null;
    },
    damageScale(_0x3d58a8, _0x31434c, _0x116968) {
      const _0x3b9cfb = _0x6c9279_0x22c752;
      return Mayhem["effectState"](_0x3d58a8, _0x31434c)["Ghim Thời Gian"] ===
        _0x116968
        ? 0x1f0b + -0x26ae * -0x1 + -0x4 * 0x116e + 0.15999999999999992
        : -0x6cf + -0x11 * -0x13d + -0xe3d;
    },
  },
  Custom_RuneEcho: {
    spellCast(_0xc192a9, _0x37a9fd) {
      const _0x309ba1 = _0x6c9279_0x22c752,
        _0x3af7ab = Mayhem["effectState"](_0xc192a9, _0x37a9fd);
      _0x3af7ab["casts"] =
        (_0x3af7ab["Gọi Đại Thiên Thạch"] ||
          0x4 * 0x27a + 0x1537 + -0x1f1f * 0x1) +
        (-0x1b83 + 0x2088 + 0x282 * -0x2);
      if (_0x3af7ab["casts"] < 0x2b * 0xbb + -0x202d + 0xc7 * 0x1) return;
      _0x3af7ab["Gọi Đại Thiên Thạch"] = -0x1ed3 + -0x229d + 0x417 * 0x10;
      const _0x168a95 = Mayhem["fortified"](_0xc192a9);
      if (!_0x168a95) return;
      const _0x2db9af = { x: _0x168a95["x"], y: _0x168a95["y"] };
      (window["NumberOfMissiles"]?.["#ffc970"]({
        type: "play",
        x: _0x2db9af["x"],
        y: _0x2db9af["y"],
        r: 0x154,
        dur: 0x1,
        color: "Yasuo",
      }),
        Mayhem["schedule"](
          _0xc192a9,
          0x16 * 0x10b + -0x14 * -0x59 + 0x1de5 * -0x1,
          (_0x1547df) => {
            const _0x5ede98 = _0x309ba1,
              _0x51bc69 = Mayhem["fortified"](_0xc192a9, _0x1547df),
              _0x2b1d1d = Mayhem["statsOf"](_0xc192a9);
            if (!_0x51bc69 || !_0x2b1d1d) return;
            const _0x2eacd4 =
              -0x15fb * -0x1 +
              0x1578 +
              -0x2 * 0x1594 +
              (0x1 * -0xad + -0xd * 0x22c + 0x8 * 0x3ae) *
                levelFrac(_0xc192a9) +
              _0x2b1d1d["ap"] * (-0xe26 + 0x1df7 + 0x1 * -0xfd1 + 0.6);
            _0x1547df["#ffc970"]({
              type: "ult",
              x: _0x2db9af["x"],
              y: _0x2db9af["y"],
              r: 0x154,
              dur: 0.35,
              color: "SummonerBarrier",
            });
            for (const _0x58679b of _0x1547df["armorperlevel"](
              _0x51bc69["lastTarget"],
            )) {
              _0x58679b["Bất Khả Kháng Cự"] &&
                dist(_0x58679b, _0x2db9af) <=
                  -0x111a +
                    0x1f * -0x97 +
                    -0xc3d * -0x3 +
                    (_0x58679b["r"] || 0x6da + -0x13b8 + 0xcde) &&
                _0x1547df[
                  "Kéo 1 tướng địch vào <b>Chiều Không Gian Tinh Tú</b> (bán kính 580) trong <b>5 giây</b>, gọi mưa sao băng mỗi 1,25 giây và buff +35 Hồi KN, +25% SMPT/SMCK, +20% Hút Máu TP!"
                ](_0x51bc69, _0x58679b, _0x2eacd4, "_realm_debuff", ![], !![], {
                  augment: !![],
                  onHit: ![],
                });
            }
          },
        ));
    },
  },
  Custom_Godslayer: {
    stats(_0x328b7d, _0x1d3996, _0x327c7f) {
      const _0xa92e84 = _0x6c9279_0x22c752;
      ((_0x327c7f["HastePerStack"] += -0xef9 + 0x279 * 0x1 + 0xc9e),
        (_0x327c7f["burn"] += 0x1142 + 0x32f + -0x1453));
    },
    damageScale(_0x484c0c, _0x219210, _0x1cfd7f, _0x83fd2b) {
      const _0x3243e8 = _0x6c9279_0x22c752;
      if (
        !_0x1cfd7f?.["#ffd9f5"] ||
        !_0x1cfd7f["836uZwVEW"] ||
        !_0x83fd2b?.["hp"]
      )
        return 0x14d9 + 0x1946 + -0x2e1e;
      return _0x1cfd7f["836uZwVEW"] > _0x83fd2b["hp"]
        ? 0x1 * 0x60 + 0x19fa + 0x5f * -0x47 + 0.19999999999999996
        : 0xda6 + -0xd5a * -0x2 + -0x2859 * 0x1;
    },
  },
  Custom_SupernovaCore: {
    activate(_0xcf09ba, _0x59772f) {
      const _0x1b1e59 = _0x6c9279_0x22c752;
      Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
        _0xcf09ba,
        _0x59772f,
      )["nextAt"] = Game["time"] + (-0x1d89 + 0x1 * 0x1bf1 + 0x1a0);
    },
    tick(_0x2fa051, _0x3245fb, _0x2a812e, _0x191dc1, _0x1390a1) {
      const _0x1485b8 = _0x6c9279_0x22c752,
        _0x404681 = Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
          _0x2fa051,
          _0x3245fb,
        );
      if (
        (_0x404681["baseCs"] || -0x2117 + -0x1 * 0xda9 + 0x10 * 0x2ec) >
        Game["#ffffff"]
      )
        return;
      if (
        !_0x1390a1["armorperlevel"](_0x2a812e["team"])["APAmp"](
          (_0x8c29ca) =>
            _0x8c29ca["Bất Khả Kháng Cự"] &&
            dist(_0x8c29ca, _0x2a812e) <= 0xbe9 * 0x3 + 0x12 + -0x2215,
        )
      )
        return;
      _0x404681["baseCs"] =
        Game["#ffffff"] + (-0x70f + -0x1 * -0x932 + 0x7 * -0x4d);
      const _0x365844 = { x: _0x2a812e["x"], y: _0x2a812e["y"] };
      (_0x1390a1["augmentFx"]({
        type: "play",
        x: _0x365844["x"],
        y: _0x365844["y"],
        r: 0x168,
        dur: 1.2,
        color: "apMult",
      }),
        Mayhem["mStartValue"](
          _0x2fa051,
          -0x125 * -0x17 + 0x25e2 + -0x4034 + 0.19999999999999996,
          (_0x326299) => {
            const _0x265db5 = _0x1485b8,
              _0x466940 = Mayhem["fortified"](_0x2fa051, _0x326299),
              _0x50b157 = Mayhem["Attack3"](_0x2fa051);
            if (!_0x466940 || !_0x50b157) return;
            const _0x2d8276 =
              -0x25c3 +
              0x1d2c +
              0x919 +
              (0x1699 + -0xc34 * 0x1 + -0x35 * 0x2f) * levelFrac(_0x2fa051) +
              _0x50b157["ap"] * (0x1a5a + 0x1273 * 0x2 + -0x3f40 + 0.65) +
              _0x50b157["bonusAD"] *
                (0x9 * -0x1b7 + -0xb4a * 0x3 + 0x3 * 0x106f + 0.7) +
              _0x50b157["hp"] *
                (0x3 * -0x6ab + 0x985 * 0x1 + 0x29f * 0x4 + 0.045);
            _0x326299["augmentFx"]({
              type: "#ff7038",
              x: _0x365844["x"],
              y: _0x365844["y"],
              r: 0x168,
              dur: 0.45,
              color: "SummonerHeal",
            });
            for (const _0xdcfbe6 of _0x326299["armorperlevel"](
              _0x466940["lastTarget"],
            )) {
              _0xdcfbe6["Bất Khả Kháng Cự"] &&
                dist(_0xdcfbe6, _0x365844) <=
                  0x45 * 0x66 +
                    -0x4be * -0x3 +
                    -0x1ae * 0x18 +
                    (_0xdcfbe6["r"] || 0x623 * 0x5 + 0x23d2 + -0x4281) &&
                _0x326299[
                  "Kéo 1 tướng địch vào <b>Chiều Không Gian Tinh Tú</b> (bán kính 580) trong <b>5 giây</b>, gọi mưa sao băng mỗi 1,25 giây và buff +35 Hồi KN, +25% SMPT/SMCK, +20% Hút Máu TP!"
                ](_0x466940, _0xdcfbe6, _0x2d8276, "_realm_debuff", ![], !![], {
                  augment: !![],
                  onHit: ![],
                });
            }
          },
        ));
    },
  },
  Custom_InfinityBlade: {
    stats(_0x379568, _0x1a4fb1, _0x5cb755) {
      const _0xd563ee = _0x6c9279_0x22c752;
      ((_0x5cb755["ad"] += 0x79 * -0x37 + -0x6 * 0x150 + 0x1 * 0x2207),
        (_0x5cb755["max"] += 0x8c3 * -0x1 + 0x1bc8 + -0x1 * 0x12e7),
        (_0x5cb755["MSBonus"] += 0x2 * 0xe7e + 0xdfd * -0x1 + -0x1 * 0xed7));
    },
  },
  Custom_ArchangelAscent: {
    stats(_0x236f61, _0x58881f, _0x157a42) {
      const _0x514707 = _0x6c9279_0x22c752;
      ((_0x157a42["ap"] += -0x4 * 0x25c + -0x1524 + 0x2 * 0xf77),
        (_0x157a42["nextShield"] += -0x26bb + -0x2a9 * -0x1 + 0x2435));
    },
    derivedStats(_0x5cee80, _0x2af470, _0x17e2e8) {
      const _0x11a214 = _0x6c9279_0x22c752;
      if (
        (Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
          _0x5cee80,
          _0x2af470,
        )["HealthPercent"] || 0x1b0c + -0x43 * -0x67 + -0x3601) >
        Game["#ffffff"]
      )
        _0x17e2e8["apMult"] *=
          -0x1 * 0x1b0a + 0x1 * -0x1ba7 + 0x36b2 * 0x1 + 0.30000000000000004;
    },
    spellCast(_0x1d5158, _0x289c30, _0x1dad87) {
      const _0x2ddfd0 = _0x6c9279_0x22c752;
      if (
        _0x1dad87 !== "R" ||
        !Mayhem["startEffectCooldown"](
          _0x1d5158,
          _0x289c30,
          -0x1f8e + 0x1 * 0xaa2 + 0x14fe,
        )
      )
        return;
      ((Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
        _0x1d5158,
        _0x289c30,
      )["ascendUntil"] = Game["#ffffff"] + (0x2237 + 0xaac + -0x2cd9)),
        Mayhem["hitSet"](
          _0x1d5158,
          _0x289c30,
          -0x159c + -0x2587 + -0x1 * -0x3b2d,
          () => ({ msPct: 0x1e }),
        ));
      const _0x64d9 = Mayhem["Attack3"](_0x1d5158);
      if (_0x64d9)
        Mayhem["Ám Sát Sau Lưng"](
          _0x1d5158,
          _0x64d9["hp"] * (0x18e5 + 0x242b * 0x1 + 0x4 * -0xf44 + 0.25),
        );
    },
    tick(_0x3c7896, _0x5b9753) {
      const _0x5a10da = _0x6c9279_0x22c752,
        _0x452169 = Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
          _0x3c7896,
          _0x5b9753,
        );
      _0x452169["ascendUntil"] &&
        Game["#ffffff"] >= _0x452169["HealthPercent"] &&
        ((_0x452169["ascendUntil"] = 0x190e + -0x72c + -0x1 * 0x11e2),
        Mayhem["#eec2ff"](_0x3c7896));
    },
  },
  Custom_JuggernautWrath: {
    stats(_0x443cb2, _0x1fafee, _0x21905a) {
      const _0x1fc771 = _0x6c9279_0x22c752;
      ((_0x21905a["hp"] += -0x120e + -0xf * 0x118 + 0x265e),
        (_0x21905a["cdLeft"] =
          (0x18eb + -0x134a + -0x1 * 0x53d) *
          (0x79f * 0x1 +
            -0x17 * -0xd3 +
            0x1a93 * -0x1 -
            (-0x45 * 0x28 +
              -0x7 * -0x18d +
              -0x12 * 0x1 -
              _0x21905a["cdLeft"] /
                (-0x1 * -0x1342 + 0x4 * 0x425 + -0x1a * 0x15d)) *
              (0x1608 + -0x1b1 * -0x9 + -0x2541 + 0.75))));
    },
    derivedStats(_0x292b6f, _0x4ea186, _0x1d2cfc, _0x1bacd3) {
      const _0x1a7801 = _0x6c9279_0x22c752,
        _0x125cac =
          (_0x1bacd3["hp"] +
            Stats["nextGhostFx"](
              _0x1bacd3["+18% Hút Máu TP, +35 SMCK, +35% Tốc Đánh"],
              _0x292b6f["level"],
            ) +
            _0x1d2cfc["hp"]) *
          _0x1d2cfc["hpMult"];
      _0x1d2cfc["ad"] += _0x125cac * (-0x1d4a + -0x2175 + 0x3ebf + 0.04);
    },
  },
  Custom_BloodMoonFrenzy: {
    stats(_0x59a345, _0x3fd928, _0x129f42) {
      const _0x546540 = _0x6c9279_0x22c752;
      ((_0x129f42["playerUnit"] += -0xef5 + -0x1 * -0xb42 + 0x3d1),
        (_0x129f42["as"] += -0x83 * 0x37 + 0x156e + 0x9f * 0xb));
    },
    takedown(_0x2e251a, _0x2eb6cd) {
      const _0x3f6897 = _0x6c9279_0x22c752;
      Mayhem["hitSet"](
        _0x2e251a,
        _0x2eb6cd,
        -0x16fb + 0x2370 + 0xc6f * -0x1,
        () => ({ as: 0x32, msPct: 0x2d }),
      );
      const _0x135c81 = Mayhem["statsOf"](_0x2e251a);
      if (_0x135c81)
        Mayhem["Ám Sát Sau Lưng"](
          _0x2e251a,
          _0x135c81["hp"] * (0x1904 + 0x11 * -0x1f6 + 0x852 + 0.25),
        );
    },
  },
  Custom_LightningGod: {
    stats(_0x4ad014, _0x571fb4, _0x18664e) {
      _0x18664e["as"] += -0x6e6 * 0x3 + -0xb97 + 0x207b;
    },
    attackHit(_0x6d7639, _0x57dddb, _0x36d7b2, _0x53da91, _0x35c1cb) {
      const _0x5155c3 = _0x6c9279_0x22c752;
      if (
        _0x53da91 !== "heal" ||
        _0x35c1cb?.["#9cf958"] ||
        _0x35c1cb?.[
          "Hoán đổi vị trí tức thời với tướng đồng minh gần con trỏ nhất! Cả hai nhận Lá Chắn lớn và +30% Tốc Chạy trong 3 giây."
        ] ||
        !_0x36d7b2?.["alive"]
      )
        return;
      const _0x355fb0 = Mayhem["effectState"](_0x6d7639, _0x57dddb);
      _0x355fb0["MovementSpeed"] =
        (_0x355fb0["MovementSpeed"] || 0x132d + 0x1c3b + -0x128 * 0x29) +
        (-0x1df8 + -0xa37 * 0x1 + 0x10 * 0x283);
      if (_0x355fb0["MovementSpeed"] < 0x2261 + -0x13d * -0x1d + -0x4648) {
        Mayhem["aug_stealth"](
          _0x6d7639,
          _0x355fb0["MovementSpeed"],
          0xb5c + 0x1020 + -0x1b7a,
        );
        return;
      }
      _0x355fb0["MovementSpeed"] = 0xb0d + -0x1813 + 0xd06;
      const _0x59dcdc = window["World"],
        _0x49c163 = Mayhem["fortified"](_0x6d7639, _0x59dcdc),
        _0x28ff24 = Mayhem["Attack3"](_0x6d7639);
      if (!_0x59dcdc || !_0x49c163 || !_0x28ff24) return;
      const _0x584ea1 =
        0x1cf6 +
        0xf1d +
        0x1 * -0x2bcd +
        (0x25d5 + -0x49a + -0x20c3 * 0x1) * levelFrac(_0x6d7639) +
        _0x28ff24["bonusAD"] * (0x1d46 + -0x1 * 0xd9a + -0xfac + 0.45) +
        _0x28ff24["ap"] * (0xe67 + -0x2373 + -0x1 * -0x150c + 0.45);
      _0x59dcdc["#ffc970"]({
        type: "circle",
        x: _0x36d7b2["x"],
        y: _0x36d7b2["y"],
        r: 0xdc,
        dur: 0.26,
        color: "questProgress",
      });
      for (const _0x54246e of _0x59dcdc["armorperlevel"](
        _0x49c163["lastTarget"],
      )) {
        _0x54246e["Bất Khả Kháng Cự"] &&
          dist(_0x54246e, _0x36d7b2) <=
            -0x25cd +
              0x2187 +
              0x522 +
              (_0x54246e["r"] || 0x2540 + 0x4fe + -0x2a3e) &&
          _0x59dcdc[
            "Kéo 1 tướng địch vào <b>Chiều Không Gian Tinh Tú</b> (bán kính 580) trong <b>5 giây</b>, gọi mưa sao băng mỗi 1,25 giây và buff +35 Hồi KN, +25% SMPT/SMCK, +20% Hút Máu TP!"
          ](_0x49c163, _0x54246e, _0x584ea1, "_realm_debuff", ![], !![], {
            augment: !![],
            onHit: ![],
          });
      }
    },
  },
  Custom_DiamondAegis: {
    stats(_0x9d7699, _0x409cd0, _0x44bd20) {
      ((_0x44bd20["armor"] += 0x1fd4 + -0x2690 + 0x8 * 0xdf),
        (_0x44bd20["mr"] += -0x1dcb + 0x5d1 + 0x1836),
        (_0x44bd20["healShieldPower"] +=
          -0x2 * -0x9b0 + -0xa0b * 0x1 + -0xd6 * 0xb));
    },
    tick(_0x59f350, _0x329231, _0x998d71) {
      const _0x137adb = _0x6c9279_0x22c752;
      if (
        !Mayhem["Liên Hoàn Kiếm Vũ"](
          _0x59f350,
          _0x329231,
          0x6 * 0x19c + 0x49f * -0x7 + 0x16bb,
        )
      )
        return;
      const _0x593d01 = Mayhem["Attack3"](_0x59f350);
      if (!_0x593d01) return;
      (Mayhem["set"](
        _0x59f350,
        _0x593d01["hp"] * (0x2406 + -0x19fc + 0x5 * -0x202 + 0.22),
        0x67 * -0x46 + -0x1229 + -0x172c * -0x2,
      ),
        window["NumberOfMissiles"]?.["#ffc970"]({
          type: "play",
          x: _0x998d71["x"],
          y: _0x998d71["y"],
          r: 0x96,
          dur: 0.45,
          color: "#fff1b8",
        }));
    },
  },
  Custom_TimeLord: {
    stats(_0x4ebdcb, _0x54c86f, _0x3fd982) {
      const _0x348a90 = _0x6c9279_0x22c752;
      ((_0x3fd982["haste"] += -0x2a9 * -0x3 + -0x19e4 + -0x2 * -0x91a),
        (_0x3fd982["#e3f5ff"] +=
          -0x1cf * -0x12 + -0x1509 + 0x3d7 * -0x3 + 0.15));
    },
    spellCast(_0x3737d9, _0x44526f, _0x167e37) {
      const _0x320f6f = _0x6c9279_0x22c752;
      if (
        !Mayhem["Liên Hoàn Kiếm Vũ"](
          _0x3737d9,
          _0x44526f,
          -0x981 + 0x476 * -0x1 + -0x31 * -0x49,
        )
      )
        return;
      for (const _0x367ad6 of ["Q", "W", "E", "R"]) {
        if (_0x367ad6 !== _0x167e37)
          Mayhem["reduceCooldown"](
            _0x3737d9,
            _0x367ad6,
            0x17 * 0x10d + 0x1 * 0x13cf + -0x2bf9 * 0x1,
          );
      }
    },
  },
  Custom_ChaosCatalyst: {
    stats(_0x263dc4, _0x136d5c, _0x4b117e) {
      const _0x31b53a = _0x6c9279_0x22c752;
      ((_0x4b117e["ad"] += 0x1bb5 + -0x1 * 0x13d9 + -0x7b9),
        (_0x4b117e["ap"] += 0xdeb + -0xee + 0x1e * -0x6d),
        (_0x4b117e["as"] += 0xf14 + -0x24ba + 0x3 * 0x743),
        (_0x4b117e["nextShield"] += 0x1dc6 + -0x2d7 * 0x7 + 0x2 * -0x4e1),
        (_0x4b117e["hp"] += -0x8 * 0x397 + 0x1e2f + -0x19),
        (_0x4b117e[
          "Phát sóng xung kích đẩy lùi kẻ địch quanh bạn ra xa 280 đơn vị và gây sát thương phép."
        ] += 0x393 * 0x3 + 0x9d3 * 0x2 + 0xeb * -0x21));
    },
  },
  Custom_SoulHarvester: {
    activate(_0x4051e5, _0x32a08b) {
      const _0x9b8c1f = _0x6c9279_0x22c752;
      Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
        _0x4051e5,
        _0x32a08b,
      )["Tia Hủy Diệt Quỹ Đạo"] = 0x961 + -0x15e + -0x801;
    },
    stats(_0x1d558c, _0x55ace6, _0x310516) {
      const _0x25db0c = _0x6c9279_0x22c752,
        _0x3afa98 =
          Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
            _0x1d558c,
            _0x55ace6,
          )["Tia Hủy Diệt Quỹ Đạo"] ?? -0x26 * -0xb9 + -0xadc + -0x1098;
      ((_0x310516["ad"] +=
        _0x3afa98 * (-0x1 * 0x2196 + -0x1d * -0xbe + -0x64 * -0x1f)),
        (_0x310516["ap"] += _0x3afa98 * (0x5 * 0x5b6 + 0x1 * -0x778 + -0x1502)),
        (_0x310516["hp"] += _0x3afa98 * (0x2 * 0xc97 + 0x503 * -0x4 + -0x4aa)));
    },
    takedown(_0x3be1b9, _0x1f7ccb) {
      const _0x31d40e = _0x6c9279_0x22c752,
        _0xcb45c7 = Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
          _0x3be1b9,
          _0x1f7ccb,
        );
      ((_0xcb45c7["Tia Hủy Diệt Quỹ Đạo"] =
        (_0xcb45c7["Tia Hủy Diệt Quỹ Đạo"] ?? 0x191 * 0x3 + -0x10a9 + 0xbf8) +
        (0x1 * -0xfc3 + 0x2 * 0x727 + 0x176)),
        Mayhem["#eec2ff"](_0x3be1b9));
      if (!_0x3be1b9["+65 SMCK, +25% Xuyên Giáp, +9% ST Chuẩn"])
        Mayhem["RangedRangeIncrease"](
          _0x3be1b9,
          _0x1f7ccb,
          "invulnUntil",
          _0x3be1b9[
            "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
          ],
          -0x1e55 + -0x429 + 0x22f1,
        );
    },
  },
  Custom_StarfallBarrage: {
    spellCast(_0x4cd29b, _0x3e2b0a, _0x39ec4b) {
      const _0x3c8c8c = _0x6c9279_0x22c752;
      if (
        _0x39ec4b !== "R" ||
        !Mayhem["Liên Hoàn Kiếm Vũ"](
          _0x4cd29b,
          _0x3e2b0a,
          0x1e55 + -0x1726 * -0x1 + -0x3569,
        )
      )
        return;
      for (
        let _0x1fb2ac = 0x24d1 + 0x10bf + 0x4 * -0xd64;
        _0x1fb2ac < 0x181f + -0x256e + 0x3 * 0x471;
        _0x1fb2ac++
      ) {
        Mayhem["mStartValue"](
          _0x4cd29b,
          (0xefe + 0x75e * 0x1 + 0x6 * -0x3ba + 0.45) * _0x1fb2ac,
          (_0x2ad5bb) => {
            const _0x4360b2 = _0x3c8c8c,
              _0x5486ef = Mayhem["fortified"](_0x4cd29b, _0x2ad5bb);
            if (!_0x5486ef) return;
            const _0x30f821 = _0x2ad5bb["armorperlevel"](
                _0x5486ef["lastTarget"],
              )
                ["filter"](
                  (_0x50e338) =>
                    _0x50e338["alive"] &&
                    _0x50e338["#ffd9f5"] &&
                    dist(_0x50e338, _0x5486ef) <=
                      -0x147e + 0x3 * 0x6b9 + 0x1 * 0x2dd,
                )
                ["#b5f8ff"](
                  (_0x4d80b4, _0x33098b) =>
                    dist(_0x4d80b4, _0x5486ef) - dist(_0x33098b, _0x5486ef),
                )[0x1da6 + -0x1b62 + -0x244],
              _0x47c7b8 = _0x30f821
                ? { x: _0x30f821["x"], y: _0x30f821["y"] }
                : { x: _0x5486ef["x"], y: _0x5486ef["y"] };
            (_0x2ad5bb["#ffc970"]({
              type: "circle",
              x: _0x47c7b8["x"],
              y: _0x47c7b8["y"],
              r: 0x104,
              dur: 1.15,
              color: "Shred",
            }),
              Mayhem["mStartValue"](
                _0x4cd29b,
                -0x2 * -0xaad +
                  0x2 * 0x6bb +
                  0x13 * -0x1d5 +
                  0.1499999999999999,
                (_0x27793e) => {
                  const _0x3fe92 = _0x4360b2,
                    _0xf70626 = Mayhem["fortified"](_0x4cd29b, _0x27793e),
                    _0x25be90 = Mayhem["statsOf"](_0x4cd29b);
                  if (!_0xf70626 || !_0x25be90) return;
                  const _0x296c8d =
                    -0x1ceb +
                    0x43e * -0x4 +
                    0x2e38 +
                    (-0xb * 0x48 + 0xa * -0x1e7 + -0x4f * -0x49) *
                      levelFrac(_0x4cd29b) +
                    _0x25be90["ap"] *
                      (0x1c43 + 0x3c7 * 0x3 + -0x1c * 0x16a + 0.45) +
                    _0x25be90["stopAugmentEffect"] *
                      (0x20d1 + -0x6 * 0x2cd + -0x1003 + 0.5);
                  _0x27793e["augmentFx"]({
                    type: "#ff7038",
                    x: _0x47c7b8["x"],
                    y: _0x47c7b8["y"],
                    r: 0x104,
                    dur: 0.35,
                    color: "#99e66b",
                  });
                  for (const _0x3d99d2 of _0x27793e["hitList"](
                    _0xf70626["team"],
                  )) {
                    _0x3d99d2["alive"] &&
                      dist(_0x3d99d2, _0x47c7b8) <=
                        -0x20 +
                          -0x162c +
                          0x8 * 0x2ea +
                          (_0x3d99d2["r"] || 0x1fe0 + 0x17fd + 0x1 * -0x37dd) &&
                      _0x27793e["dealDamage"](
                        _0xf70626,
                        _0x3d99d2,
                        _0x296c8d,
                        "magic",
                        ![],
                        !![],
                        { augment: !![], onHit: ![] },
                      );
                  }
                },
              ));
          },
        );
      }
    },
  },
  Custom_ApexPredator: {
    stats(_0x5eab68, _0x4e2fd0, _0x5a88b4) {
      const _0x2adef9 = _0x6c9279_0x22c752;
      ((_0x5a88b4["lethality"] += 0x1 * -0x28f + 0x3d4 + -0x5 * 0x3a),
        (_0x5a88b4[
          "Dựng vòm gió bán kính 330 trong 3,5 giây — liên tục tạo Lá Chắn cho đồng minh và +30% Tốc Đánh, +25% Tốc Chạy khi đứng trong vòm."
        ] += 0x746 + 0x13 * 0xa3 + -0x35 * 0x5d),
        (_0x5a88b4[
          "Phát sóng xung kích đẩy lùi kẻ địch quanh bạn ra xa 280 đơn vị và gây sát thương phép."
        ] += 0x4db + 0x1b35 + -0xa7 * 0x31));
    },
    extraTrueDamage(_0x2bf88d, _0x1e282f, _0x5f2d03, _0x452103) {
      const _0x102279 = _0x6c9279_0x22c752;
      if (!_0x5f2d03?.["836uZwVEW"]) return 0x6fa + -0x121f * 0x1 + 0xb25;
      return _0x5f2d03["hp"] <
        _0x5f2d03["836uZwVEW"] * (-0xaa5 + -0x1 * -0x1c4c + -0x11a7 + 0.5)
        ? _0x452103 * (0x1e7a * 0x1 + 0x212d + -0x3fa7 + 0.25)
        : -0xf3 * -0x17 + 0x49 * 0x1b + 0xd8 * -0x23;
    },
  },
  Custom_PhoenixRebirth: {
    healthChanged(_0x4e3e67, _0x10af97, _0x13e2ab) {
      const _0x10ba8f = _0x6c9279_0x22c752;
      if (
        _0x4e3e67["dead"] ||
        _0x4e3e67["hp"] >= _0x13e2ab["hp"] * (0x1e98 + 0x18b0 + -0x3748 + 0.2)
      )
        return;
      if (
        !Mayhem["startEffectCooldown"](
          _0x4e3e67,
          _0x10af97,
          -0x2 * 0xbfb + 0xdf3 * 0x2 + 0x1 * -0x3b9,
        )
      )
        return;
      const _0x44dd28 = Mayhem["unitOf"](_0x4e3e67);
      (Mayhem["Ám Sát Sau Lưng"](
        _0x4e3e67,
        _0x13e2ab["hp"] * (0x190e + 0x1657 + 0x2f65 * -0x1 + 0.35),
      ),
        Mayhem["set"](
          _0x4e3e67,
          _0x13e2ab["hp"] * (-0x2 * -0x73a + 0x22a7 + -0xd * 0x3c7 + 0.25),
          0x6cc + -0x2e1 + -0x3e7,
        ));
      if (!_0x44dd28) return;
      const _0x132a59 = { x: _0x44dd28["x"], y: _0x44dd28["y"] };
      (window["NumberOfMissiles"]?.["#ffc970"]({
        type: "play",
        x: _0x132a59["x"],
        y: _0x132a59["y"],
        r: 0x168,
        dur: 1.1,
        color: "#a8ff9e",
      }),
        Mayhem["mStartValue"](
          _0x4e3e67,
          0x2d * 0xdb + -0x313 * 0x2 + -0x3 * 0xac8 + 0.10000000000000009,
          (_0x258aa3) => {
            const _0x2e7ed5 = _0x10ba8f,
              _0xc63b6 = Mayhem["fortified"](_0x4e3e67, _0x258aa3),
              _0x493915 = Mayhem["statsOf"](_0x4e3e67);
            if (!_0xc63b6 || !_0x493915) return;
            const _0x2eb07f =
              0x1 * -0x1767 +
              0x56d +
              0x129a +
              (0x4e9 * -0x3 + -0x5 * 0x766 + 0x3481) * levelFrac(_0x4e3e67) +
              _0x493915["ap"] * (0x39 * 0x7 + -0x1e20 + -0x47 * -0x67 + 0.8) +
              _0x493915["stopAugmentEffect"] *
                (0xb5 * -0x1 + -0x36d * -0x1 + -0x2b8 + 0.8);
            _0x258aa3["#ffc970"]({
              type: "ult",
              x: _0x132a59["x"],
              y: _0x132a59["y"],
              r: 0x168,
              dur: 0.5,
              color: "21900CJuzpY",
            });
            for (const _0x254b4b of _0x258aa3["armorperlevel"](
              _0xc63b6["lastTarget"],
            )) {
              _0x254b4b["Bất Khả Kháng Cự"] &&
                dist(_0x254b4b, _0x132a59) <=
                  0x5c3 +
                    0x2668 +
                    -0x2ac3 +
                    (_0x254b4b["r"] ||
                      -0x29d * -0x3 + -0xe00 + -0x1 * -0x629) &&
                _0x258aa3["dealDamage"](
                  _0xc63b6,
                  _0x254b4b,
                  _0x2eb07f,
                  "_realm_debuff",
                  ![],
                  !![],
                  { augment: !![], onHit: ![] },
                );
            }
          },
        ));
    },
    death(_0x4fe97f, _0x325ce9) {
      const _0x530bc0 = _0x6c9279_0x22c752;
      delete Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
        _0x4fe97f,
        _0x325ce9,
      )["readyAt"];
    },
  },
  Custom_QuantumStrike: {
    extraTrueDamage: (_0x192eb1, _0x42889e, _0x4e8aa3, _0x5dd12a) =>
      _0x5dd12a * (0x438 + 0x2 * -0xf1a + 0x19fc + 0.08),
    attackHit(_0x46116e, _0x14aaa6, _0xc9abce, _0x5db7be, _0x1de04f) {
      const _0xf66944 = _0x6c9279_0x22c752;
      if (
        _0x5db7be !== "basic" ||
        _0x1de04f?.["#9cf958"] ||
        _0x1de04f?.[
          "Hoán đổi vị trí tức thời với tướng đồng minh gần con trỏ nhất! Cả hai nhận Lá Chắn lớn và +30% Tốc Chạy trong 3 giây."
        ] ||
        !_0xc9abce?.["Bất Khả Kháng Cự"]
      )
        return;
      const _0x57424a = Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
        _0x46116e,
        _0x14aaa6,
      );
      _0x57424a["MovementSpeed"] =
        (_0x57424a["MovementSpeed"] || -0x1 * 0x1f7b + 0xda1 * -0x2 + 0x3abd) +
        (-0xce * -0x6 + -0x2508 + 0x2035);
      if (_0x57424a["MovementSpeed"] < 0xedd + 0x18a3 + -0x277c) {
        Mayhem["showAttackStacks"](
          _0x46116e,
          _0x57424a["MovementSpeed"],
          -0x4be * -0x5 + -0x16 * 0x140 + -0x1e7 * -0x2,
        );
        return;
      }
      _0x57424a["MovementSpeed"] = 0x1c9d * -0x1 + -0x758 + 0x23f5;
      const _0x19bf55 = { x: _0xc9abce["x"], y: _0xc9abce["y"] };
      (window["NumberOfMissiles"]?.["#ffc970"]({
        type: "circle",
        x: _0x19bf55["x"],
        y: _0x19bf55["y"],
        r: 0xf0,
        dur: 0x1,
        color: "shieldTotal",
      }),
        Mayhem["schedule"](
          _0x46116e,
          0x91f + 0x1ac * -0x9 + 0x5ee,
          (_0x5eecdb) => {
            const _0x51a786 = _0xf66944,
              _0x7636a = Mayhem["fortified"](_0x46116e, _0x5eecdb),
              _0x3f3649 = Mayhem["statsOf"](_0x46116e);
            if (!_0x7636a || !_0x3f3649) return;
            const _0x5c87c4 =
              0x13 * -0x3f +
              0xeeb +
              -0x9e4 +
              (-0xe2f + 0x4 * 0x2ab + 0x405 * 0x1) * levelFrac(_0x46116e) +
              _0x3f3649["stopAugmentEffect"] *
                (0x21ad + -0xc47 + -0x1566 + 0.55) +
              _0x3f3649["ap"] * (0x1015 * -0x1 + -0x3 * 0x59f + 0x20f2 + 0.45);
            _0x5eecdb["#ffc970"]({
              type: "#ff7038",
              x: _0x19bf55["x"],
              y: _0x19bf55["y"],
              r: 0xf0,
              dur: 0.35,
              color: "mpenPct",
            });
            for (const _0x495b88 of _0x5eecdb["armorperlevel"](
              _0x7636a["lastTarget"],
            )) {
              _0x495b88["Bất Khả Kháng Cự"] &&
                dist(_0x495b88, _0x19bf55) <=
                  -0x53b +
                    -0x1a78 +
                    0x20a3 +
                    (_0x495b88["r"] || -0x1 * 0x69d + -0x882 + 0xf1f) &&
                _0x5eecdb[
                  "Kéo 1 tướng địch vào <b>Chiều Không Gian Tinh Tú</b> (bán kính 580) trong <b>5 giây</b>, gọi mưa sao băng mỗi 1,25 giây và buff +35 Hồi KN, +25% SMPT/SMCK, +20% Hút Máu TP!"
                ](_0x7636a, _0x495b88, _0x5c87c4, "true", ![], !![], {
                  augment: !![],
                  onHit: ![],
                });
            }
          },
        ));
    },
  },
  Custom_SteelPlating: {
    stats(_0x9d534c, _0xd69a9d, _0x4dbff9) {
      const _0x49d974 = _0x6c9279_0x22c752;
      ((_0x4dbff9["time"] += 0x2394 + -0x1 * 0x1e3d + -0x1 * 0x53f),
        (_0x4dbff9["hp"] += 0x1aa + -0x1f06 + 0x1df2));
    },
  },
  Custom_NullMantle: {
    stats(_0x14a08d, _0xf97be1, _0x82df8) {
      ((_0x82df8["mr"] += -0x1ba6 + -0xa * -0x161 + 0xdf4),
        (_0x82df8["hp"] += -0x991 + 0x22c3 + 0xd2 * -0x1e));
    },
  },
  Custom_NimbleFeet: {
    stats(_0x503a2d, _0x7a8577, _0x55e1d9) {
      const _0x4cb3b1 = _0x6c9279_0x22c752;
      ((_0x55e1d9["1 Đe Kim Cương + 2 Đe Vàng, +12% Toàn Diện"] +=
        0xe58 + -0x118c + 0x9 * 0x5f),
        (_0x55e1d9["tenacity"] =
          (0x1 * -0x157a + 0x9e9 + 0xbf5 * 0x1) *
          (0x7b5 * -0x5 +
            0x5 * 0x5ce +
            0x74 * 0x15 -
            (0x1ea6 +
              0x22f2 +
              -0x3 * 0x15dd -
              _0x55e1d9["tenacity"] /
                (0x45 * -0x3b + -0x16f * -0x13 + -0x2 * 0x579)) *
              (-0x125 * -0x11 + -0x24d + 0x48 * -0x3d + 0.85))));
    },
  },
  Custom_SparkBlade: {
    attackHit(_0x3552b7, _0x118912, _0x5c405d, _0x1e9f69, _0x49621e) {
      const _0x57058f = _0x6c9279_0x22c752;
      if (
        _0x49621e?.[
          "Hoán đổi vị trí tức thời với tướng đồng minh gần con trỏ nhất! Cả hai nhận Lá Chắn lớn và +30% Tốc Chạy trong 3 giây."
        ] ||
        !_0x5c405d?.["alive"]
      )
        return;
      const _0x41c615 = Mayhem["fortified"](_0x3552b7);
      if (!_0x41c615) return;
      window["NumberOfMissiles"]?.[
        "Kéo 1 tướng địch vào <b>Chiều Không Gian Tinh Tú</b> (bán kính 580) trong <b>5 giây</b>, gọi mưa sao băng mỗi 1,25 giây và buff +35 Hồi KN, +25% SMPT/SMCK, +20% Hút Máu TP!"
      ](
        _0x41c615,
        _0x5c405d,
        -0x1e * 0x47 +
          0x2 * 0x801 +
          -0x7a1 +
          (0xed * -0x4 + 0x2d1 + -0x1 * -0x101) * levelFrac(_0x3552b7),
        "_realm_debuff",
        ![],
        ![],
        { augment: !![], onHit: ![] },
      );
    },
  },
  Custom_QuickMend: {
    spellCast(_0x548e2b, _0x1935d5, _0x1b3fac) {
      const _0x2c4e2d = _0x6c9279_0x22c752;
      if (
        _0x1b3fac !== "R" ||
        !Mayhem["startEffectCooldown"](
          _0x548e2b,
          _0x1935d5,
          0x1 * 0xc67 + -0x6 * 0x3c1 + -0x517 * -0x2,
        )
      )
        return;
      const _0x4ccf66 = Mayhem["statsOf"](_0x548e2b);
      if (!_0x4ccf66) return;
      Mayhem["Ám Sát Sau Lưng"](
        _0x548e2b,
        Math["max"](
          -0x1142 + -0x449 * -0x9 + -0x1 * 0x154f,
          _0x4ccf66["hp"] - _0x548e2b["hp"],
        ) *
          (0x1e70 + -0x18c2 * 0x1 + -0x5ae + 0.12),
      );
    },
  },
  Custom_LuckyCoin: {
    stats(_0x3ea397, _0x1f8235, _0xb8e082) {
      const _0x2afb62 = _0x6c9279_0x22c752;
      _0xb8e082["max"] += 0xa49 * -0x1 + -0x3 * -0xc59 + -0x1ab8;
    },
    critical(_0x1dc640, _0x13c4bb, _0x20c7ad) {
      const _0x4f33ae = _0x6c9279_0x22c752;
      if (
        !_0x20c7ad ||
        !Mayhem["Liên Hoàn Kiếm Vũ"](
          _0x1dc640,
          _0x13c4bb,
          0x275 + 0x9 * 0x61 + -0x12c * 0x5,
        )
      )
        return;
      Mayhem["#f2c166"](_0x1dc640, -0x1bb * 0x9 + 0x5 * 0x279 + 0x9 * 0x5d);
    },
  },
  Custom_GaleForce: {
    mobility(_0x359a46, _0x2f9a25) {
      const _0x3cc7e0 = _0x6c9279_0x22c752;
      if (
        !Mayhem["Liên Hoàn Kiếm Vũ"](
          _0x359a46,
          _0x2f9a25,
          0x5b3 + -0x1985 + 0x13d6 * 0x1,
        )
      )
        return;
      Mayhem["hitSet"](
        _0x359a46,
        _0x2f9a25,
        -0x1 * -0x1b0a + 0x1e09 + -0x3911,
        () => ({ msPct: 0x19 }),
      );
    },
  },
  Custom_BrutalForce: {
    stats(_0x2b4f3d, _0x47f52e, _0xb3df2b) {
      const _0x48b19e = _0x6c9279_0x22c752;
      ((_0xb3df2b["ad"] += 0xd5 * -0x15 + 0xe01 + 0x38e),
        (_0xb3df2b["#9c7dff"] += 0xa58 + 0x1fb * 0x10 + -0x29fe));
    },
  },
  Custom_MysticFocus: {
    stats(_0x379a22, _0xf3cb44, _0x115fd8) {
      const _0x530e66 = _0x6c9279_0x22c752;
      ((_0x115fd8["ap"] += -0x2231 * -0x1 + 0x272 + -0x1 * 0x247b),
        (_0x115fd8[
          "Dựng vòm gió bán kính 330 trong 3,5 giây — liên tục tạo Lá Chắn cho đồng minh và +30% Tốc Đánh, +25% Tốc Chạy khi đứng trong vòm."
        ] += 0x1b43 * -0x1 + -0xa21 * -0x3 + -0x314));
    },
  },
  Custom_RelentlessTempo: {
    attackHit(_0x1901bc, _0x558779, _0x1a7cea, _0x41c818, _0x25546a) {
      const _0x1f4dee = _0x6c9279_0x22c752;
      if (
        _0x41c818 !== "heal" ||
        _0x25546a?.[
          "Hoán đổi vị trí tức thời với tướng đồng minh gần con trỏ nhất! Cả hai nhận Lá Chắn lớn và +30% Tốc Chạy trong 3 giây."
        ] ||
        !_0x1a7cea?.["#ffd9f5"]
      )
        return;
      Mayhem["hitSet"](
        _0x1901bc,
        _0x558779,
        0x13e9 + 0x15bd + -0x29a3,
        (_0x32a266) => ({ as: _0x32a266 * (-0x827 + 0x1a5d + -0x1230) }),
        -0x1d2 * 0xd + 0x1ad7 + 0x194 * -0x2,
      );
    },
  },
  Custom_GuardianPulse: {
    tick(_0x37cc48, _0x37e38e) {
      const _0x479250 = _0x6c9279_0x22c752;
      if (
        !Mayhem["Liên Hoàn Kiếm Vũ"](
          _0x37cc48,
          _0x37e38e,
          -0xaf7 + 0x129 + 0x14 * 0x7e,
        )
      )
        return;
      Mayhem["set"](
        _0x37cc48,
        0x11fa +
          0x8 * -0x452 +
          -0x2 * -0x869 +
          (-0x5 * -0x1df + -0x1b3e + 0x1 * 0x1251) * levelFrac(_0x37cc48),
        -0x2 * -0x1c7 + 0x475 * -0x2 + 0x560,
      );
    },
  },
  Custom_SpellHasteMini: {
    stats(_0x1165ee, _0x1c4da3, _0x2e8095) {
      ((_0x2e8095["haste"] += -0xf34 + -0x2 * 0x68e + 0x1c66),
        (_0x2e8095["msFlat"] += 0x10 * -0x3d + -0x623 * -0x2 + -0x867));
    },
  },
  Custom_SerratedFang: {
    damageDealt(
      _0x4765c2,
      _0x2ae947,
      _0x5c779c,
      _0x15d926,
      _0x59c9e3,
      _0x4274e4,
    ) {
      const _0x1ce4c4 = _0x6c9279_0x22c752;
      if (
        _0x4274e4?.[
          "Hoán đổi vị trí tức thời với tướng đồng minh gần con trỏ nhất! Cả hai nhận Lá Chắn lớn và +30% Tốc Chạy trong 3 giây."
        ] ||
        _0x4274e4?.["mpperlevel"] === "heal" ||
        !_0x5c779c?.["#ffd9f5"] ||
        !_0x5c779c["Bất Khả Kháng Cự"]
      )
        return;
      Mayhem["APRatio"](
        _0x5c779c,
        -0x1 * 0xac9 + -0x2 * -0x407 + 0x1 * 0x2bb + 0.06,
        0xd32 + -0x2 * -0x1258 + -0x2ef * 0x11,
        -0xe5 * -0x22 + 0x137 + -0x1 * 0x1f9f,
      );
    },
  },
  Custom_LeechTouch: {
    stats(_0x29f8e6, _0x5f36c2, _0x597e29) {
      const _0x348a0a = _0x6c9279_0x22c752;
      ((_0x597e29["aug_wind"] += -0x1b1b + -0x23ec + 0x3f11 * 0x1),
        (_0x597e29["hp"] += -0x3 * -0x4f + 0x223e + 0x2277 * -0x1));
    },
  },
  Custom_CinderSpark: {
    damageDealt(
      _0x54ead2,
      _0x1293b0,
      _0x1d4ed5,
      _0x389986,
      _0x32978b,
      _0xad6aa1,
    ) {
      const _0x1b71c1 = _0x6c9279_0x22c752;
      if (
        _0xad6aa1?.[
          "Hoán đổi vị trí tức thời với tướng đồng minh gần con trỏ nhất! Cả hai nhận Lá Chắn lớn và +30% Tốc Chạy trong 3 giây."
        ] ||
        _0xad6aa1?.["mpperlevel"] === "heal" ||
        !_0x1d4ed5?.["#ffd9f5"] ||
        !_0x1d4ed5["Bất Khả Kháng Cự"]
      )
        return;
      const _0x54f74f = Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
          _0x54ead2,
          _0x1293b0,
        ),
        _0x1d8fb1 = (_0x54f74f[
          "Đánh dấu 1 tướng địch trong 5 giây gây sát thương phép; mỗi đòn đánh cướp 15 Vàng (tối đa 5 lần), hạ gục thưởng 120 Vàng!"
        ] ||= new WeakMap());
      if (
        (_0x1d8fb1["wHaste"](_0x1d4ed5) || 0xb3 * 0x1 + 0x2468 + -0x251b) >
        Game["#ffffff"]
      )
        return;
      (_0x1d8fb1["+20 SMCK, +32 SMPT, +12% Tốc Đánh"](
        _0x1d4ed5,
        Game["#ffffff"] + (0x2280 + 0x8 * 0x471 + -0x2cd * 0x19),
      ),
        Mayhem["addBurn"](
          _0x54ead2,
          _0x1d4ed5,
          (-0x2403 +
            -0x1 * 0x1aa9 +
            -0x1 * -0x3ec5 +
            (-0x1e15 + -0x1 * -0x168d + 0x7ba) * levelFrac(_0x54ead2)) /
            (0x5e * 0x47 + 0x8 * -0x37c + 0x5 * 0x5d),
          -0x12d1 * -0x1 + 0x1 * 0xe7d + -0x214b,
        ));
    },
  },
  Custom_TempestStrike: {
    stats(_0x39a046, _0x568204, _0x40b08d) {
      _0x40b08d["as"] += 0x8d7 + -0x38 * 0xa6 + 0x1b97;
    },
    attackHit(_0x17827e, _0x453c83, _0x1733be, _0x214af4, _0x46a43a) {
      const _0x104822 = _0x6c9279_0x22c752;
      if (
        _0x214af4 !== "heal" ||
        _0x46a43a?.["#9cf958"] ||
        _0x46a43a?.[
          "Hoán đổi vị trí tức thời với tướng đồng minh gần con trỏ nhất! Cả hai nhận Lá Chắn lớn và +30% Tốc Chạy trong 3 giây."
        ] ||
        !_0x1733be?.["Bất Khả Kháng Cự"]
      )
        return;
      const _0x101a6f = Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
        _0x17827e,
        _0x453c83,
      );
      _0x101a6f["MovementSpeed"] =
        (_0x101a6f["hits"] || -0x9 * -0x76 + 0xaf7 + -0x35 * 0x49) +
        (0x1 * 0x2660 + -0x4 * 0x36c + 0x1 * -0x18af);
      if (
        _0x101a6f["MovementSpeed"] <
        0x38 * 0x61 + 0x1 * -0x485 + 0x1 * -0x10af
      ) {
        Mayhem["aug_stealth"](
          _0x17827e,
          _0x101a6f["MovementSpeed"],
          -0x1 * 0x11be + -0x3 + 0x11c5,
        );
        return;
      }
      _0x101a6f["MovementSpeed"] = -0x17d0 + 0x5 * 0x645 + -0x789;
      const _0x37f692 = window["NumberOfMissiles"],
        _0x1ac64f = Mayhem["fortified"](_0x17827e, _0x37f692),
        _0x2b5eda = Mayhem["statsOf"](_0x17827e);
      if (!_0x37f692 || !_0x1ac64f || !_0x2b5eda) return;
      const _0x3dd563 =
        0x1247 +
        0x1a5e +
        -0x1632 * 0x2 +
        (-0x21 * 0x6 + -0xec7 + 0x1005) * levelFrac(_0x17827e) +
        _0x2b5eda["stopAugmentEffect"] *
          (0x11 * 0x1a3 + -0x189b * -0x1 + -0x1 * 0x346e + 0.5);
      _0x37f692["#ffc970"]({
        type: "circle",
        x: _0x1733be["x"],
        y: _0x1733be["y"],
        r: 0xfa,
        dur: 0.34,
        color: "Lừa Gạt",
      });
      for (const _0x1fc583 of _0x37f692["armorperlevel"](
        _0x1ac64f["lastTarget"],
      )) {
        _0x1fc583["Bất Khả Kháng Cự"] &&
          dist(_0x1fc583, _0x1733be) <=
            0x1268 +
              0x1 * -0x501 +
              0xc6d * -0x1 +
              (_0x1fc583["r"] || -0x4e * 0x29 + -0x2b * 0x83 + 0x227f) &&
          _0x37f692[
            "Kéo 1 tướng địch vào <b>Chiều Không Gian Tinh Tú</b> (bán kính 580) trong <b>5 giây</b>, gọi mưa sao băng mỗi 1,25 giây và buff +35 Hồi KN, +25% SMPT/SMCK, +20% Hút Máu TP!"
          ](_0x1ac64f, _0x1fc583, _0x3dd563, "cloneFx", ![], !![], {
            augment: !![],
            onHit: ![],
          });
      }
    },
  },
  Custom_RunicBarrier: {
    stats(_0x39c632, _0x2a9a61, _0x2eab3a) {
      _0x2eab3a["ap"] += -0x2f1 + -0xf3a * -0x1 + 0x26d * -0x5;
    },
    spellCast(_0x4886b9, _0x5b57ce) {
      const _0x35bc8e = _0x6c9279_0x22c752;
      if (
        !Mayhem["Liên Hoàn Kiếm Vũ"](
          _0x4886b9,
          _0x5b57ce,
          -0x15ca + -0x6f1 * 0x1 + 0x1cc3,
        )
      )
        return;
      const _0xcdd91c = Mayhem["Attack3"](_0x4886b9);
      if (!_0xcdd91c) return;
      Mayhem["set"](
        _0x4886b9,
        -0x1 * -0x1abb +
          -0x16fc +
          0x125 * -0x3 +
          (-0x22ef + 0x2443 + -0x6e * 0x2) * levelFrac(_0x4886b9) +
          _0xcdd91c["ap"] * (0x1 * -0x18ef + 0x1e0b + -0x51c + 0.35),
        -0x2f9 * -0x3 + 0x17a3 + 0x208b * -0x1,
      );
    },
  },
  Custom_Bloodlust: {
    stats(_0x27f0bc, _0x5a7e0d, _0xe6a47) {
      const _0x54c8bb = _0x6c9279_0x22c752,
        _0xaecc89 =
          Mayhem["effectState"](_0x27f0bc, _0x5a7e0d)["Tia Hủy Diệt Quỹ Đạo"] ||
          -0x18ef + -0x58 * -0x6a + 0xb81 * -0x1;
      if (!_0xaecc89) return;
      ((_0xe6a47["omni"] +=
        _0xaecc89 * (-0x1 * -0x2372 + 0x37 * -0x8b + -0x2e * 0x1f)),
        (_0xe6a47["ad"] +=
          _0xaecc89 * (0x2163 + -0x15 * -0x39 + -0x43a * 0x9)));
    },
    takedown(_0x96a9e1, _0x300835) {
      const _0x518f82 = _0x6c9279_0x22c752,
        _0x56cc0b = Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
          _0x96a9e1,
          _0x300835,
        );
      if (
        (_0x56cc0b["stacks"] || 0x1 * -0xc1b + 0x1bb6 + -0xf9b) >=
        0x1126 + 0xf4 + -0x1212
      )
        return;
      ((_0x56cc0b["Tia Hủy Diệt Quỹ Đạo"] =
        (_0x56cc0b["stacks"] || -0x1 * 0x1ccd + -0x1cba + 0x3 * 0x132d) +
        (-0xfd6 * -0x1 + -0x1ca8 + 0x31 * 0x43)),
        Mayhem["recalcUnit"](_0x96a9e1));
    },
  },
  Custom_ArcaneBarrage: {
    damageDealt(
      _0x24019d,
      _0x1cf722,
      _0x64c810,
      _0x1a9446,
      _0x241fe7,
      _0x3e988c,
    ) {
      const _0x22c0e5 = _0x6c9279_0x22c752;
      if (
        _0x3e988c?.[
          "Hoán đổi vị trí tức thời với tướng đồng minh gần con trỏ nhất! Cả hai nhận Lá Chắn lớn và +30% Tốc Chạy trong 3 giây."
        ] ||
        _0x3e988c?.["mpperlevel"] === "heal" ||
        !_0x64c810?.["#ffd9f5"] ||
        !_0x64c810["Bất Khả Kháng Cự"]
      )
        return;
      if (
        !Mayhem["Liên Hoàn Kiếm Vũ"](
          _0x24019d,
          _0x1cf722,
          0x40a * -0x5 + -0x833 + 0x61 * 0x4b,
        )
      )
        return;
      const _0x21e468 =
        -0x1 * -0x1a6f +
        0x4 * 0x2f +
        0x19 * -0x115 +
        (-0x3da + 0x20c6 + -0x1cba) * levelFrac(_0x24019d) +
        _0x241fe7["ap"] * (-0x5b3 * -0x1 + -0x1054 + 0xaa1 + 0.2);
      for (
        let _0x19e7fd = 0x2425 + -0xc8e + -0x1796;
        _0x19e7fd <= -0xa11 * 0x3 + 0x246b * -0x1 + 0x1cd * 0x25;
        _0x19e7fd++
      ) {
        Mayhem["schedule"](
          _0x24019d,
          (-0x1d * -0xf1 + -0x14 * 0x133 + 0x351 * -0x1 + 0.1) * _0x19e7fd,
          (_0xc0d703) => {
            const _0x49fd4a = _0x22c0e5;
            if (!_0x64c810["Bất Khả Kháng Cự"]) return;
            const _0x5185fa = Mayhem["fortified"](_0x24019d, _0xc0d703);
            if (!_0x5185fa) return;
            (_0xc0d703["augmentFx"]({
              type: "Kỹ năng E nhận thêm 100 Điểm Hồi Kỹ Năng.",
              x: _0x5185fa["x"],
              y: _0x5185fa["y"],
              x2: _0x64c810["x"],
              y2: _0x64c810["y"],
              dur: 0.18,
              color: "#9ed0ff",
            }),
              _0xc0d703[
                "Kéo 1 tướng địch vào <b>Chiều Không Gian Tinh Tú</b> (bán kính 580) trong <b>5 giây</b>, gọi mưa sao băng mỗi 1,25 giây và buff +35 Hồi KN, +25% SMPT/SMCK, +20% Hút Máu TP!"
              ](_0x5185fa, _0x64c810, _0x21e468, "_realm_debuff", ![], ![], {
                augment: !![],
                onHit: ![],
              }));
          },
        );
      }
    },
  },
  Custom_IronWill: {
    stats(_0xf7870b, _0x1a19af, _0xd76a51) {
      ((_0xd76a51["armor"] += -0x86 * 0x2c + 0x73 * -0x20 + 0x258b),
        (_0xd76a51["mr"] += -0x22e6 + -0x5f5 + 0x28fe));
    },
    tick(_0x4527e0, _0x529057) {
      const _0x133b41 = _0x6c9279_0x22c752,
        _0x32c9f2 = Mayhem["Attack3"](_0x4527e0);
      if (
        !_0x32c9f2 ||
        _0x4527e0["hp"] >= _0x32c9f2["hp"] * (-0xae2 + 0x1121 + -0x63f + 0.4)
      )
        return;
      if (
        !Mayhem["startEffectCooldown"](
          _0x4527e0,
          _0x529057,
          0x895 * -0x1 + 0x4c9 + 0x3d4,
        )
      )
        return;
      Mayhem["set"](
        _0x4527e0,
        _0x32c9f2["hp"] * (-0x8 * 0x26 + 0x3 * -0x893 + 0x53 * 0x53 + 0.1),
        -0xb6a + -0x7a3 * -0x3 + -0xb7b,
      );
    },
  },
  Custom_PhantomDash: {
    stats(_0x4c521d, _0x35eb50, _0x91b333) {
      const _0x1997ff = _0x6c9279_0x22c752;
      _0x91b333["attackerUnit"] += -0x3a3 + -0x3 * -0x902 + -0x1740;
    },
    mobility(_0x9ad3a6, _0x559f7f) {
      const _0x16b2ac = _0x6c9279_0x22c752;
      Mayhem["hitSet"](
        _0x9ad3a6,
        _0x559f7f,
        0x1 * -0x11ab + 0x1391 * 0x1 + -0x1e3,
        () => ({ crit: 0x19, msPct: 0x1e }),
      );
    },
  },
  Custom_RiftShatter: {
    stats(_0x7b2f3f, _0x1c3034, _0x12b086) {
      const _0x2b6912 = _0x6c9279_0x22c752;
      ((_0x12b086["arpenPct"] += 0xc5 + 0x8d5 + -0x986),
        (_0x12b086["burn"] += -0x1e44 + -0x1e7f + 0x3cd7));
    },
    damageDealt(
      _0x183e65,
      _0x454bf6,
      _0x3b1910,
      _0x3e0b1f,
      _0x4a0ad6,
      _0x5776ac,
    ) {
      const _0x176c71 = _0x6c9279_0x22c752;
      if (
        _0x5776ac?.[
          "Hoán đổi vị trí tức thời với tướng đồng minh gần con trỏ nhất! Cả hai nhận Lá Chắn lớn và +30% Tốc Chạy trong 3 giây."
        ] ||
        _0x5776ac?.["mpperlevel"] === "heal" ||
        !_0x3b1910?.["#ffd9f5"] ||
        !_0x3b1910["Bất Khả Kháng Cự"]
      )
        return;
      if (
        !Mayhem["Liên Hoàn Kiếm Vũ"](
          _0x183e65,
          _0x454bf6,
          0x7 * 0x4c1 + -0x7b4 + -0x198f,
        )
      )
        return;
      const _0x91c188 = Mayhem["fortified"](_0x183e65);
      if (!_0x91c188) return;
      const _0x2a01d9 = Math["Kỹ năng Q nhận thêm 100 Điểm Hồi Kỹ Năng."](
        -0x1 * 0xa5d + 0x1a * 0x33 + 0x52f,
        (_0x3b1910["836uZwVEW"] || 0x5db + -0x1 * -0x121e + -0x17f9) -
          (_0x3b1910["hp"] || -0x3 * 0x14b + -0xcb * -0x2 + -0x24b * -0x1),
      );
      if (_0x2a01d9 > -0x87a + 0x421 + 0x35 * 0x15)
        window["NumberOfMissiles"]?.[
          "Kéo 1 tướng địch vào <b>Chiều Không Gian Tinh Tú</b> (bán kính 580) trong <b>5 giây</b>, gọi mưa sao băng mỗi 1,25 giây và buff +35 Hồi KN, +25% SMPT/SMCK, +20% Hút Máu TP!"
        ](
          _0x91c188,
          _0x3b1910,
          _0x2a01d9 * (0x319 * 0x2 + 0xa * 0x3c7 + -0x2bf8 + 0.04),
          "magic",
          ![],
          ![],
          { augment: !![], onHit: ![] },
        );
    },
  },
  Custom_OverdriveHaste: {
    stats(_0x41bd25, _0x13c3ae, _0x15d7f4) {
      const _0x4d72c6 = _0x6c9279_0x22c752;
      _0x15d7f4["nextShield"] += -0x1343 + 0x6 * -0x345 + 0x270e;
    },
    spellCast(_0x1b2199, _0x2f50bf, _0x4ccbfb) {
      const _0x557695 = _0x6c9279_0x22c752;
      if (_0x4ccbfb !== "R") return;
      for (const _0x20fc8b of ["Q", "W", "E"])
        Mayhem["#8af0ff"](_0x1b2199, _0x20fc8b, 0x95e + 0x1617 + -0x19 * 0x142);
    },
  },
  Custom_VampiricBlade: {
    stats(_0x5e1740, _0x3e36a3, _0x41d130) {
      ((_0x41d130["ad"] += -0xa3 * -0x18 + 0xaf * 0x1f + -0x6 * 0x610),
        (_0x41d130["lifesteal"] += 0xcba + 0x925 * 0x1 + 0x15cd * -0x1));
    },
    attackHit(_0x467d50, _0x10889d, _0x109570, _0x5f38e7, _0x3b73a7) {
      const _0x5c53ad = _0x6c9279_0x22c752;
      if (
        _0x5f38e7 !== "heal" ||
        _0x3b73a7?.[
          "Hoán đổi vị trí tức thời với tướng đồng minh gần con trỏ nhất! Cả hai nhận Lá Chắn lớn và +30% Tốc Chạy trong 3 giây."
        ] ||
        !_0x109570?.["#ffd9f5"]
      )
        return;
      if (
        !Mayhem["Liên Hoàn Kiếm Vũ"](
          _0x467d50,
          _0x10889d,
          0xe2c + -0xc8e * -0x3 + 0x33d3 * -0x1,
        )
      )
        return;
      const _0x571916 = Mayhem["Attack3"](_0x467d50);
      if (_0x571916)
        Mayhem["healUnit"](
          _0x467d50,
          _0x571916["hp"] * (-0x2f9 * -0x5 + -0x1c6b + -0x6c7 * -0x2 + 0.02),
        );
    },
  },
  Custom_Stormcaller: {
    stats(_0x22d4d0, _0x5446a6, _0x44a605) {
      _0x44a605["ap"] += 0x1 * 0xb35 + 0x59b + -0x10a3;
    },
    damageDealt(
      _0x4bbc09,
      _0xe1f300,
      _0x4bb344,
      _0x442ae1,
      _0x172251,
      _0x422d68,
    ) {
      const _0x883025 = _0x6c9279_0x22c752;
      if (
        _0x422d68?.[
          "Hoán đổi vị trí tức thời với tướng đồng minh gần con trỏ nhất! Cả hai nhận Lá Chắn lớn và +30% Tốc Chạy trong 3 giây."
        ] ||
        !_0x4bb344?.["isChamp"] ||
        !_0x4bb344["Bất Khả Kháng Cự"]
      )
        return;
      if (
        !Mayhem["Liên Hoàn Kiếm Vũ"](
          _0x4bbc09,
          _0xe1f300,
          -0xd17 * -0x1 + 0x72a * -0x4 + 0x133 * 0xd,
        )
      )
        return;
      const _0x29098c = Mayhem["unitOf"](_0x4bbc09);
      if (!_0x29098c) return;
      const _0x129920 =
        0x1b * -0xbb +
        0x15 * 0x8b +
        0x8a7 * 0x1 +
        (-0x1c5e + 0x2555 + 0xd8 * -0xa) * levelFrac(_0x4bbc09) +
        _0x172251["ap"] * (-0x18e7 + -0x1 * -0xb7d + 0xd6a + 0.55);
      (window["NumberOfMissiles"]?.["#ffc970"]({
        type: "play",
        x: _0x4bb344["x"],
        y: _0x4bb344["y"],
        r: 0x78,
        dur: 0.28,
        color: "isPlayer",
      }),
        window["NumberOfMissiles"]?.[
          "Kéo 1 tướng địch vào <b>Chiều Không Gian Tinh Tú</b> (bán kính 580) trong <b>5 giây</b>, gọi mưa sao băng mỗi 1,25 giây và buff +35 Hồi KN, +25% SMPT/SMCK, +20% Hút Máu TP!"
        ](_0x29098c, _0x4bb344, _0x129920, "magic", ![], ![], {
          augment: !![],
          onHit: ![],
        }));
    },
  },
  Custom_HeavyArmor: {
    stats(_0x463371, _0x137e40, _0x313925) {
      _0x313925["hp"] += -0x26b7 + 0xac * 0x18 + -0x188b * -0x1;
    },
    derivedStats(_0x4796d7, _0x217857, _0x4ee125) {
      const _0x185530 = _0x6c9279_0x22c752,
        _0x1c11cb =
          Math["Kỹ năng Q nhận thêm 100 Điểm Hồi Kỹ Năng."](
            -0x247a + 0x254e * 0x1 + -0xd4,
            _0x4ee125["time"],
          ) +
          Math["Kỹ năng Q nhận thêm 100 Điểm Hồi Kỹ Năng."](
            0x2487 + 0x1fb9 * 0x1 + -0x4440,
            _0x4ee125["mr"],
          );
      ((_0x4ee125["ad"] +=
        _0x1c11cb * (-0x8a * 0x44 + -0xa * 0x2c8 + -0x101e * -0x4 + 0.1)),
        (_0x4ee125["ap"] +=
          _0x1c11cb * (0x428 + -0x1987 + -0x155f * -0x1 + 0.1)));
    },
  },
  Custom_CritSurge: {
    stats(_0x716257, _0x3a6d31, _0x877a18) {
      const _0x2b7221 = _0x6c9279_0x22c752;
      ((_0x877a18["max"] += -0x1a53 + 0xacc * -0x1 + 0xc * 0x31a),
        (_0x877a18["critDamage"] += 0x8c1 + 0x1 * 0x1229 + -0x1ad6));
    },
    critical(_0xbad69c, _0x2c5b92, _0x322c78) {
      const _0x444c46 = _0x6c9279_0x22c752;
      if (!_0x322c78) return;
      Mayhem["hitSet"](
        _0xbad69c,
        _0x2c5b92,
        -0x43 * 0x6b + 0x1 * 0x2647 + -0x47 * 0x25,
        (_0x25a845) => ({
          as: _0x25a845 * (0xbb7 * 0x1 + -0x4 * 0x1d7 + -0x19 * 0x2c),
        }),
        -0x224 * 0x12 + -0xf16 + 0x35a2,
      );
    },
  },
  Custom_GoldRush: {
    activate(_0x1b6656) {
      const _0x35f95c = _0x6c9279_0x22c752;
      Mayhem["#f2c166"](_0x1b6656, -0x1158 + 0x3 * 0x73b + -0x139);
    },
    damageDealt(
      _0x40455f,
      _0x55e516,
      _0x59883a,
      _0x2b4a8a,
      _0xac5ac0,
      _0x4ee618,
    ) {
      const _0x19d652 = _0x6c9279_0x22c752;
      if (
        _0x4ee618?.[
          "Hoán đổi vị trí tức thời với tướng đồng minh gần con trỏ nhất! Cả hai nhận Lá Chắn lớn và +30% Tốc Chạy trong 3 giây."
        ] ||
        !_0x59883a?.["#ffd9f5"]
      )
        return;
      if (
        !Mayhem["startEffectCooldown"](
          _0x40455f,
          _0x55e516,
          0x51c * 0x2 + -0x5 * -0x23d + -0x1565,
        )
      )
        return;
      Mayhem["#f2c166"](_0x40455f, -0x10ab + 0x20ed + -0x3 * 0x563);
    },
  },
  Custom_FrostNova: {
    hurt(_0x34f6d4, _0x27c380) {
      const _0x44a55c = _0x6c9279_0x22c752,
        _0x4cd379 = Mayhem["Attack3"](_0x34f6d4);
      if (
        _0x34f6d4["dead"] ||
        !_0x4cd379 ||
        _0x34f6d4["hp"] >=
          _0x4cd379["hp"] * (-0x21b7 + -0x16b * -0x3 + -0x9d2 * -0x3 + 0.65)
      )
        return;
      if (
        !Mayhem["Liên Hoàn Kiếm Vũ"](
          _0x34f6d4,
          _0x27c380,
          0x8f5 * 0x2 + 0x19a7 + -0x2b83,
        )
      )
        return;
      Mayhem["addShield"](
        _0x34f6d4,
        _0x4cd379["hp"] * (0xeea + -0x2 * 0xebb + 0xe8c + 0.12),
        -0x2 * 0x1b + 0x1374 + 0x3 * -0x669,
      );
      const _0x285786 = Mayhem["fortified"](_0x34f6d4);
      if (!_0x285786) return;
      const _0x1c2625 = { x: _0x285786["x"], y: _0x285786["y"] };
      (window["NumberOfMissiles"]?.["#ffc970"]({
        type: "circle",
        x: _0x1c2625["x"],
        y: _0x1c2625["y"],
        r: 0x154,
        dur: 0.9,
        color: "aug_laser",
      }),
        Mayhem["mStartValue"](
          _0x34f6d4,
          -0x16e2 + 0x23 * -0x8e + 0x1526 * 0x2 + 0.9,
          (_0x15d0a5) => {
            const _0x328bea = _0x44a55c,
              _0x26af81 = Mayhem["fortified"](_0x34f6d4, _0x15d0a5),
              _0x2b4c37 = Mayhem["Attack3"](_0x34f6d4);
            if (!_0x26af81 || !_0x2b4c37) return;
            const _0xbcbfe4 =
              0xa57 +
              0x7c +
              -0xa88 * 0x1 +
              (0x6a2 + -0x493 + -0x19c) * levelFrac(_0x34f6d4) +
              _0x2b4c37["hp"] * (-0x161 * 0x7 + 0xebe + -0x517 + 0.035);
            _0x15d0a5["augmentFx"]({
              type: "#ff7038",
              x: _0x1c2625["x"],
              y: _0x1c2625["y"],
              r: 0x154,
              dur: 0.35,
              color: "#d0f8ff",
            });
            for (const _0x353bb5 of _0x15d0a5["hitList"](
              _0x26af81["lastTarget"],
            )) {
              _0x353bb5["alive"] &&
                dist(_0x353bb5, _0x1c2625) <=
                  0x1a7e +
                    -0x18fd +
                    -0x2d +
                    (_0x353bb5["r"] || 0x1a19 + -0x3 * 0x6c2 + 0x3 * -0x1f1) &&
                _0x15d0a5[
                  "Kéo 1 tướng địch vào <b>Chiều Không Gian Tinh Tú</b> (bán kính 580) trong <b>5 giây</b>, gọi mưa sao băng mỗi 1,25 giây và buff +35 Hồi KN, +25% SMPT/SMCK, +20% Hút Máu TP!"
                ](_0x26af81, _0x353bb5, _0xbcbfe4, "magic", ![], !![], {
                  augment: !![],
                  onHit: ![],
                });
            }
          },
        ));
    },
  },
  Custom_Spellweave: {
    spellCast(_0x29d13a, _0x1e9f15) {
      const _0x333842 = _0x6c9279_0x22c752;
      Mayhem["echo"](
        _0x29d13a,
        _0x1e9f15,
        "active",
        -0x66e * 0x1 + -0x17b1 + 0x1e23,
      );
    },
    attackHit(_0x30634b, _0x45d6d9, _0x5c3c68, _0x5ac9f2, _0x50d453) {
      const _0x279557 = _0x6c9279_0x22c752;
      if (
        _0x5ac9f2 !== "heal" ||
        _0x50d453?.[
          "Hoán đổi vị trí tức thời với tướng đồng minh gần con trỏ nhất! Cả hai nhận Lá Chắn lớn và +30% Tốc Chạy trong 3 giây."
        ]
      )
        return;
      const _0x543f2c = Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
        _0x30634b,
        _0x45d6d9,
      );
      if (
        !(_0x543f2c["active"] > Game["#ffffff"]) ||
        !Mayhem["Liên Hoàn Kiếm Vũ"](
          _0x30634b,
          _0x45d6d9,
          -0x1769 + 0x2 * -0x89 + -0x1 * -0x187d + 0.5,
        )
      )
        return;
      _0x543f2c["active"] = 0x903 * -0x2 + -0x58 + 0x125e;
      for (const _0x16207b of ["Q", "W", "E"])
        Mayhem["#8af0ff"](
          _0x30634b,
          _0x16207b,
          0x5 * -0x539 + -0x270d + -0x15b9 * -0x3 + 0.19999999999999996,
        );
    },
  },
  Custom_DragonHeart: {
    stats(_0x2d89a6, _0x6600d7, _0x23ae3e) {
      ((_0x23ae3e["hp"] += -0x1b1 * -0x13 + 0xdf * -0x26 + 0x34f),
        (_0x23ae3e["ad"] += 0x1a3 * 0xe + -0x1e8a + 0x7c3),
        (_0x23ae3e["ap"] += -0x3 * -0x994 + -0x12a6 + -0x85 * 0x13));
    },
    damageDealt(
      _0x4a5903,
      _0x5ea56f,
      _0x2017d4,
      _0x2c957b,
      _0x39ae72,
      _0x33001d,
    ) {
      const _0x40064b = _0x6c9279_0x22c752;
      if (
        _0x33001d?.[
          "Hoán đổi vị trí tức thời với tướng đồng minh gần con trỏ nhất! Cả hai nhận Lá Chắn lớn và +30% Tốc Chạy trong 3 giây."
        ] ||
        !_0x2017d4?.["Bất Khả Kháng Cự"]
      )
        return;
      const _0x455e4c = Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
          _0x4a5903,
          _0x5ea56f,
        ),
        _0x3aebc4 = (_0x455e4c["targets"] ||= new WeakMap());
      if (
        (_0x3aebc4["get"](_0x2017d4) || 0x24b3 + -0x1 * 0x1cba + -0x7f9) >
        Game["#ffffff"]
      )
        return;
      _0x3aebc4["+20 SMCK, +32 SMPT, +12% Tốc Đánh"](
        _0x2017d4,
        Game["#ffffff"] + (-0x58e + -0x1 * 0x122b + 0x17bd),
      );
      const _0x4d3faf =
        0x3e1 * 0x5 +
        -0x216e +
        -0x13 * -0xc5 +
        (0xc5 * 0x32 + -0x780 + -0x1e32) * levelFrac(_0x4a5903);
      for (
        let _0x59b27f = 0x1 * 0x128c + -0x6 * -0x10 + 0xa7 * -0x1d;
        _0x59b27f <= -0x565 * 0x3 + -0x3ce * -0x8 + 0x1 * -0xe3e;
        _0x59b27f++
      ) {
        Mayhem["mStartValue"](_0x4a5903, _0x59b27f, (_0x79ac33) => {
          const _0x4d83e7 = _0x40064b;
          if (!_0x2017d4["Bất Khả Kháng Cự"]) return;
          const _0x10fe87 = Mayhem["fortified"](_0x4a5903, _0x79ac33);
          if (_0x10fe87)
            _0x79ac33["dealDamage"](
              _0x10fe87,
              _0x2017d4,
              _0x4d3faf / (-0xe6a + 0x1ef6 + 0x53 * -0x33),
              "slow",
              ![],
              ![],
              { augment: !![], onHit: ![] },
            );
        });
      }
    },
  },
  Custom_EclipseLord: {
    stats(_0x4510cb, _0x14f4cc, _0x464b5b) {
      ((_0x464b5b["ad"] += 0x232a + -0x1893 + -0xa6a),
        (_0x464b5b["lethality"] +=
          -0x1 * -0x205d + -0xb2 * 0x19 + -0xf * 0xfe));
    },
    damageDealt(
      _0x1d6563,
      _0x4669f5,
      _0x2d98b1,
      _0x533124,
      _0x46de88,
      _0x1bbd69,
    ) {
      const _0x58f32e = _0x6c9279_0x22c752;
      if (
        _0x1bbd69?.[
          "Hoán đổi vị trí tức thời với tướng đồng minh gần con trỏ nhất! Cả hai nhận Lá Chắn lớn và +30% Tốc Chạy trong 3 giây."
        ] ||
        !_0x2d98b1?.["#ffd9f5"] ||
        !_0x2d98b1["Bất Khả Kháng Cự"]
      )
        return;
      if (
        !Mayhem["Liên Hoàn Kiếm Vũ"](
          _0x1d6563,
          _0x4669f5,
          -0xb0a + -0x155 + 0x2 * 0x632,
        )
      )
        return;
      Mayhem["addShield"](
        _0x1d6563,
        _0x46de88["hp"] * (0x25e9 + 0x1d9 * 0xa + -0x3863 * 0x1 + 0.18),
        -0x22ca + 0x1dc1 + 0x50c,
      );
      const _0x3b4516 = Mayhem["fortified"](_0x1d6563);
      if (!_0x3b4516) return;
      (window["NumberOfMissiles"]?.["#ffc970"]({
        type: "circle",
        x: _0x2d98b1["x"],
        y: _0x2d98b1["y"],
        r: 0x8c,
        dur: 0.3,
        color: "target",
      }),
        window["NumberOfMissiles"]?.[
          "Kéo 1 tướng địch vào <b>Chiều Không Gian Tinh Tú</b> (bán kính 580) trong <b>5 giây</b>, gọi mưa sao băng mỗi 1,25 giây và buff +35 Hồi KN, +25% SMPT/SMCK, +20% Hút Máu TP!"
        ](
          _0x3b4516,
          _0x2d98b1,
          _0x2d98b1["836uZwVEW"] *
            (-0xd8b + -0x29 * 0xb3 + -0xe12 * -0x3 + 0.07),
          "cloneFx",
          ![],
          ![],
          { augment: !![], onHit: ![] },
        ));
    },
  },
  Custom_AstralStorm: {
    stats(_0xcb7770, _0x3a1be6, _0x3882ee) {
      _0x3882ee["ap"] += -0x1968 + 0x26 * 0xbf + -0x2b1;
    },
    activate(_0x13c637, _0x141646) {
      const _0x534524 = _0x6c9279_0x22c752;
      Mayhem["effectState"](_0x13c637, _0x141646)["baseCs"] =
        Game["#ffffff"] + (-0xb * -0x89 + 0x1649 + -0x1c27);
    },
    tick(_0x5ff07c, _0x53e455, _0x87a017, _0x1c3190, _0x58e726) {
      const _0xbe944b = _0x6c9279_0x22c752,
        _0x1d5885 = Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
          _0x5ff07c,
          _0x53e455,
        );
      if ((_0x1d5885["baseCs"] || 0x24b8 + 0x75e + -0x2c16) > Game["#ffffff"])
        return;
      const _0xc84756 = _0x1c3190["grantStealth"](
        (_0x1e12bb) =>
          _0x1e12bb["alive"] &&
          _0x1e12bb["team"] !== _0x87a017["lastTarget"] &&
          dist(_0x1e12bb, _0x87a017) <= -0x1919 + -0x1cf7 + -0x9 * -0x64a,
      );
      if (!_0xc84756["nextAt"]) return;
      _0x1d5885["baseCs"] =
        Game["#ffffff"] + (0x1c31 + 0xe5 * -0x23 + 0x1 * 0x323);
      for (
        let _0x1ba28d = 0x1dc1 + -0x26c0 + 0x8ff;
        _0x1ba28d < -0x24ed + 0x1 * 0x10ff + 0x1 * 0x13f1;
        _0x1ba28d++
      ) {
        const _0x2a1c99 =
            _0xc84756[
              Math["Bùng Nổ Lăng Kính"](
                Math["onlineGone"]() * _0xc84756["nextAt"],
              )
            ],
          _0xfb0830 = {
            x:
              _0x2a1c99["x"] +
              (Math["random"]() - (0x3 * -0x1b + 0x112 + -0xc1 + 0.5)) *
                (-0x1681 + 0x1719 * 0x1 + 0x1 * -0x3e),
            y:
              _0x2a1c99["y"] +
              (Math["onlineGone"]() -
                (-0x76 * -0x52 + -0x859 * 0x1 + -0x1d73 + 0.5)) *
                (0x477 + 0x750 + -0x145 * 0x9),
          };
        Mayhem["mStartValue"](
          _0x5ff07c,
          (-0x1531 + -0x6a * 0x1 + 0x159b + 0.25) * _0x1ba28d,
          (_0x5e88a6) => {
            const _0x30f9d9 = _0xbe944b;
            (_0x5e88a6["#ffc970"]({
              type: "play",
              x: _0xfb0830["x"],
              y: _0xfb0830["y"],
              r: 0xa0,
              dur: 1.1,
              color: "#fff1b8",
            }),
              Mayhem["schedule"](
                _0x5ff07c,
                0xa08 + -0x2318 * 0x1 + -0x5d * -0x45 + 0.10000000000000009,
                (_0x20de77) => {
                  const _0x2ad741 = _0x30f9d9,
                    _0x629f1e = Mayhem["fortified"](_0x5ff07c, _0x20de77),
                    _0x5c4877 = Mayhem["Attack3"](_0x5ff07c);
                  if (!_0x629f1e || !_0x5c4877) return;
                  const _0x2eb421 =
                    0xbe * 0x19 +
                    0x56 * -0x40 +
                    -0xd * -0x3f +
                    (-0x17b * -0x1 + 0x1 * 0x132b + -0xb3 * 0x1d) *
                      levelFrac(_0x5ff07c) +
                    _0x5c4877["ap"] * (0x389 * 0x3 + -0x39a + -0x701 + 0.4);
                  _0x20de77["#ffc970"]({
                    type: "#ff7038",
                    x: _0xfb0830["x"],
                    y: _0xfb0830["y"],
                    r: 0xa0,
                    dur: 0.3,
                    color: "tetherEnd",
                  });
                  for (const _0x255459 of _0x20de77["armorperlevel"](
                    _0x629f1e["team"],
                  )) {
                    _0x255459["Bất Khả Kháng Cự"] &&
                      dist(_0x255459, _0xfb0830) <=
                        -0x19aa +
                          0x8 * -0x2e1 +
                          0x6b * 0x76 +
                          (_0x255459["r"] ||
                            0x1a2f * -0x1 + -0x175d + 0x318c) &&
                      _0x20de77["dealDamage"](
                        _0x629f1e,
                        _0x255459,
                        _0x2eb421,
                        "_realm_debuff",
                        ![],
                        !![],
                        { augment: !![], onHit: ![] },
                      );
                  }
                },
              ));
          },
        );
      }
    },
  },
  Custom_BerserkGod: {
    stats(_0x57b095, _0x3e2250, _0x533b76) {
      const _0x2a2b66 = _0x6c9279_0x22c752;
      ((_0x533b76["as"] += -0x2127 + -0xdf + 0x2233),
        (_0x533b76["aug_wind"] += 0x1653 + -0x1841 * -0x1 + -0x2e7b));
      const _0x28c1d4 =
        Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
          _0x57b095,
          _0x3e2250,
        )["totalGold"] || -0x72e + -0x1265 + 0x1993 * 0x1;
      ((_0x533b76["ad"] +=
        _0x28c1d4 *
        (-0x14d8 + 0x1 * 0x260e + 0x2 * -0x869) *
        (-0x1e76 + 0xb7 * 0x1c + 0xa73 + 0.5)),
        (_0x533b76["playerUnit"] +=
          _0x28c1d4 *
          (0x9 * -0x3 + 0x147b + 0x4 * -0x4ff) *
          (-0x7ea + -0x2 * 0x2a5 + 0xd34 + 0.6)));
    },
    healthChanged(_0x54dbc5, _0x197568, _0x4d7451, _0x545ced) {
      const _0x52ee0b = _0x6c9279_0x22c752,
        _0x19e5f6 = _0x54dbc5["+65 SMCK, +25% Xuyên Giáp, +9% ST Chuẩn"]
          ? -0xfb * -0x1e + -0x6 * -0x1b3 + -0x279c
          : Math["kind"](
              0x91 * 0x35 + -0x8 * 0x2e2 + 0x89 * -0xd + 0.8,
              Math["Kỹ năng Q nhận thêm 100 Điểm Hồi Kỹ Năng."](
                0x272 + 0x181d + -0x1a8f * 0x1,
                0x11dc +
                  -0x3b * -0x6b +
                  0x1 * -0x2a84 -
                  _0x54dbc5["hp"] /
                    Math["max"](-0x174a + -0x1e98 + 0x35e3, _0x4d7451["hp"]),
              ),
            ),
        _0x17fb54 =
          Math[
            "Hóa thân Huyết Nguyệt 6 giây: +25% SMCK, +25% Hút Máu Toàn Phần, +35% Tốc Chạy và tỏa sóng máu Hoảng Sợ kẻ địch xung quanh! Hạ gục kéo dài thêm 3 giây & hồi 20% Máu."
          ](_0x19e5f6 * (0x1 * -0xda3 + 0x110 + -0x1 * -0xca7)) /
          (-0x2 * -0x9f3 + 0x223a + -0x902 * 0x6),
        _0x48a8ec = Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
          _0x54dbc5,
          _0x197568,
        );
      if (_0x48a8ec["totalGold"] === _0x17fb54) return;
      ((_0x48a8ec["totalGold"] = _0x17fb54), _0x545ced());
    },
  },
  Custom_RealityRift: {
    mobility(_0xfbd53f, _0x8595f9, _0x467015, _0x5487bc) {
      const _0x40081f = _0x6c9279_0x22c752;
      if (
        !Mayhem["Liên Hoàn Kiếm Vũ"](
          _0xfbd53f,
          _0x8595f9,
          -0x1920 + 0x1ed3 + -0x5ac,
        )
      )
        return;
      const _0x37b750 =
          _0x5487bc ||
          (_0xfbd53f === Game["st"] ? _0xfbd53f["pos"] : _0xfbd53f),
        _0x30d528 = { x: _0x37b750["x"], y: _0x37b750["y"] };
      (window["NumberOfMissiles"]?.["#ffc970"]({
        type: "play",
        x: _0x30d528["x"],
        y: _0x30d528["y"],
        r: 0x118,
        dur: 1.1,
        color:
          "Chuyển hóa toàn bộ SMCK cộng thêm thành Tốc Độ Đánh (1 SMCK = 1,75% Tốc Độ Đánh). Đòn đánh gây thêm 5–50 sát thương phép Trên Đòn Đánh.",
      }),
        Mayhem["mStartValue"](
          _0xfbd53f,
          -0x21e9 + -0x1 * -0x2569 + 0xb3 * -0x5 + 0.10000000000000009,
          (_0x34d4fa) => {
            const _0x384ac0 = _0x40081f,
              _0x3d9199 = Mayhem["fortified"](_0xfbd53f, _0x34d4fa),
              _0xf09721 = Mayhem["Attack3"](_0xfbd53f);
            if (!_0x3d9199 || !_0xf09721) return;
            const _0x38e056 =
              0x22 * -0x53 +
              -0x22 * -0xe +
              0x998 +
              (0x2b3 * -0x7 + 0x70 + 0x1301) * levelFrac(_0xfbd53f) +
              _0xf09721["stopAugmentEffect"] *
                (0x181 * 0x11 + -0xae0 * 0x1 + -0xeb1 + 0.7) +
              _0xf09721["ap"] *
                (0x1f * 0x1 + -0xc05 * -0x3 + -0x2 * 0x1217 + 0.7);
            _0x34d4fa["#ffc970"]({
              type: "ult",
              x: _0x30d528["x"],
              y: _0x30d528["y"],
              r: 0x118,
              dur: 0.4,
              color: "#e8b8ff",
            });
            for (const _0x416807 of _0x34d4fa["armorperlevel"](
              _0x3d9199["lastTarget"],
            )) {
              _0x416807["alive"] &&
                dist(_0x416807, _0x30d528) <=
                  0x1a83 * 0x1 +
                    -0x16cb +
                    -0x60 * 0x7 +
                    (_0x416807["r"] || 0x7f0 + -0x4 * -0x523 + -0x1c7c) &&
                _0x34d4fa[
                  "Kéo 1 tướng địch vào <b>Chiều Không Gian Tinh Tú</b> (bán kính 580) trong <b>5 giây</b>, gọi mưa sao băng mỗi 1,25 giây và buff +35 Hồi KN, +25% SMPT/SMCK, +20% Hút Máu TP!"
                ](_0x3d9199, _0x416807, _0x38e056, "_realm_debuff", ![], !![], {
                  augment: !![],
                  onHit: ![],
                });
            }
          },
        ));
    },
  },
  Custom_AetherCrown: {
    stats(_0x14de6d, _0x1a8979, _0x47effe) {
      ((_0x47effe["haste"] += 0xa71 + 0x18c0 + 0x20f * -0x11),
        (_0x47effe["mpenPct"] += -0xd1f * -0x2 + 0x19d7 + -0x33fc));
    },
    derivedStats(_0x4a3b36, _0x2cb4c6, _0x5853a8) {
      _0x5853a8["apMult"] *= -0x7 * 0x419 + 0x17ba * 0x1 + 0x1 * 0x4f6 + 0.25;
    },
  },
  Custom_ColossusSlam: {
    stats(_0x3fadbf, _0x1807a2, _0x1eb1ac) {
      _0x1eb1ac["hp"] += -0x78 * 0x6 + -0xd6 * 0x1 + 0x72a * 0x1;
    },
    derivedStats(_0x2c9776, _0x2adb7f, _0x16e600) {
      const _0x5bae9d = _0x6c9279_0x22c752;
      _0x16e600["+550 Máu, +30 SMCK, +45 SMPT, +15% Hút Máu TP"] *=
        -0x6d8 + 0x1f7a + -0x18a1 + 0.1499999999999999;
    },
    attackHit(_0x4b4b03, _0x2fc542, _0x5176f1, _0x180b1c, _0x49c642) {
      const _0x414935 = _0x6c9279_0x22c752;
      if (
        _0x180b1c !== "heal" ||
        _0x49c642?.["noSplit"] ||
        _0x49c642?.[
          "Hoán đổi vị trí tức thời với tướng đồng minh gần con trỏ nhất! Cả hai nhận Lá Chắn lớn và +30% Tốc Chạy trong 3 giây."
        ] ||
        !_0x5176f1?.["Bất Khả Kháng Cự"]
      )
        return;
      const _0x4b0282 = Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
        _0x4b4b03,
        _0x2fc542,
      );
      _0x4b0282["MovementSpeed"] =
        (_0x4b0282["MovementSpeed"] || 0xd * 0x1af + 0x890 + -0x1e73) +
        (0x132a + -0x17 * 0x12 + -0x1f3 * 0x9);
      if (_0x4b0282["MovementSpeed"] < -0x7 * -0x211 + -0x1796 + -0xe * -0xa7) {
        Mayhem["aug_stealth"](
          _0x4b4b03,
          _0x4b0282["MovementSpeed"],
          0x3 * 0x3e2 + -0x1895 + -0x2 * -0x679,
        );
        return;
      }
      _0x4b0282["MovementSpeed"] = 0x2 * 0xf56 + 0x2c1 * -0xb + -0x61;
      const _0x488587 = window["NumberOfMissiles"],
        _0x505e7b = Mayhem["fortified"](_0x4b4b03, _0x488587),
        _0x8f15f7 = Mayhem["Attack3"](_0x4b4b03);
      if (!_0x488587 || !_0x505e7b || !_0x8f15f7) return;
      const _0x1592dd =
        _0x8f15f7["hp"] * (-0x2ff * 0xb + -0x2 * -0x1210 + -0x32b + 0.06);
      _0x488587["#ffc970"]({
        type: "play",
        x: _0x5176f1["x"],
        y: _0x5176f1["y"],
        r: 0x140,
        dur: 0.36,
        color: "line",
      });
      for (const _0xdec62c of _0x488587["armorperlevel"](
        _0x505e7b["lastTarget"],
      )) {
        _0xdec62c["Bất Khả Kháng Cự"] &&
          dist(_0xdec62c, _0x5176f1) <=
            -0x792 +
              -0xf6 +
              0x139 * 0x8 +
              (_0xdec62c["r"] || 0x11f5 * -0x1 + -0x132f + 0x4 * 0x949) &&
          _0x488587["dealDamage"](
            _0x505e7b,
            _0xdec62c,
            _0x1592dd,
            "cloneFx",
            ![],
            !![],
            { augment: !![], onHit: ![] },
          );
      }
    },
  },
  Custom_HyperVelocity: {
    stats(_0x3e41d3, _0x4181a9, _0x3d1779) {
      const _0x255b5f = _0x6c9279_0x22c752;
      ((_0x3d1779[
        "Phát sóng xung kích đẩy lùi kẻ địch quanh bạn ra xa 280 đơn vị và gây sát thương phép."
      ] += 0x4e + -0x2 * -0x5b9 + -0xba7),
        (_0x3d1779["1 Đe Kim Cương + 2 Đe Vàng, +12% Toàn Diện"] +=
          -0x16f * -0x18 + -0x17d0 + 0x1 * -0xa70));
    },
    derivedStats(_0x54c631, _0x3cb3c6, _0x4bf25c, _0x506361) {
      const _0x5e7de4 = _0x6c9279_0x22c752,
        _0x4b300d =
          (_0x506361["fear"] + _0x4bf25c["msFlat"]) *
          (-0x2 * -0x1169 +
            -0x5 * 0x3f7 +
            -0xefe +
            _0x4bf25c[
              "Phát sóng xung kích đẩy lùi kẻ địch quanh bạn ra xa 280 đơn vị và gây sát thương phép."
            ] /
              (0x19ae + -0xa57 + 0x2b * -0x59));
      ((_0x4bf25c["ad"] +=
        _0x4b300d * (0x590 * -0x1 + 0xf7 * -0xb + 0x102d + 0.1)),
        (_0x4bf25c["ap"] +=
          _0x4b300d * (0x1492 + 0xb7b * 0x3 + -0x1 * 0x3703 + 0.15)));
    },
  },
  Custom_OmegaCrit: {
    stats(_0x3aac79, _0x2841e4, _0x4f6089) {
      const _0x3c3d52 = _0x6c9279_0x22c752;
      ((_0x4f6089["max"] += -0x659 + 0x976 + 0x1 * -0x2fa),
        (_0x4f6089["critDamage"] += -0x17c + -0x1c5d + 0x1df2));
    },
    critical(_0x4a1dde, _0x347780, _0x2c0894, _0x4375da, _0x14df0e) {
      const _0x13db9f = _0x6c9279_0x22c752;
      if (
        !_0x2c0894 ||
        _0x4375da <= -0x1d8 * 0x2 + -0x2 * -0x4eb + 0x313 * -0x2 ||
        !_0x14df0e?.["Bất Khả Kháng Cự"]
      )
        return;
      const _0x4e57d1 = window["World"],
        _0x5affeb = Mayhem["unitOf"](_0x4a1dde, _0x4e57d1);
      if (!_0x4e57d1 || !_0x5affeb) return;
      _0x4e57d1[
        "Kéo 1 tướng địch vào <b>Chiều Không Gian Tinh Tú</b> (bán kính 580) trong <b>5 giây</b>, gọi mưa sao băng mỗi 1,25 giây và buff +35 Hồi KN, +25% SMPT/SMCK, +20% Hút Máu TP!"
      ](
        _0x5affeb,
        _0x14df0e,
        _0x4375da * (-0x1500 + -0x5f * 0x27 + 0x2379 + 0.12),
        "slow",
        ![],
        ![],
        { augment: !![], onHit: ![] },
      );
    },
  },
  Custom_AbyssalDrain: {
    activate(_0x596676, _0x354e06) {
      const _0x4285e2 = _0x6c9279_0x22c752;
      Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
        _0x596676,
        _0x354e06,
      )["baseCs"] = Game["#ffffff"] + (0x11bb + -0x28e + 0x1 * -0xf29);
    },
    tick(_0x194121, _0x107201, _0x140445, _0x5093be, _0x93c7a1) {
      const _0x2e9854 = _0x6c9279_0x22c752,
        _0x2be85f = Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
          _0x194121,
          _0x107201,
        );
      if (
        (_0x2be85f["baseCs"] || -0x1390 + -0x23db * -0x1 + -0x104b) >
        Game["time"]
      )
        return;
      const _0x50863d = _0x93c7a1["armorperlevel"](_0x140445["team"])["filter"](
        (_0x1c48c6) =>
          _0x1c48c6["Bất Khả Kháng Cự"] &&
          dist(_0x1c48c6, _0x140445) <=
            -0xd08 +
              0x24a +
              -0xa * -0x137 +
              (_0x1c48c6["r"] || -0x3b * 0x95 + -0xe53 + 0x30aa),
      );
      if (!_0x50863d["nextAt"]) return;
      ((_0x2be85f["baseCs"] =
        Game["#ffffff"] + (-0x1b * 0x155 + 0x1b8b + 0x870)),
        _0x93c7a1["#ffc970"]({
          type: "play",
          x: _0x140445["x"],
          y: _0x140445["y"],
          r: 0x168,
          dur: 0.4,
          color: "#b466ff",
        }));
      let _0x1e30d7 = 0x1228 + 0x8b9 * 0x1 + -0x1ae1;
      for (const _0x3351c8 of _0x50863d) {
        if (!_0x3351c8["Bất Khả Kháng Cự"]) continue;
        const _0x59f85 =
          0x113c +
          -0x3c7 * -0x1 +
          -0x1 * 0x14bd +
          (-0x267 * -0xb + 0x133 * 0xa + -0x2607) * levelFrac(_0x194121) +
          (_0x3351c8["maxHp"] || -0x740 + -0x12b9 * 0x1 + 0x19f9) *
            (0x1f13 * 0x1 + 0x41 * -0x7 + -0x1d4c + 0.035);
        _0x1e30d7 +=
          _0x93c7a1["dealDamage"](
            _0x140445,
            _0x3351c8,
            _0x59f85,
            "magic",
            ![],
            !![],
            { augment: !![], onHit: ![] },
          ) || -0x22f3 + 0x18a1 * 0x1 + 0xa52;
      }
      if (_0x1e30d7 > 0x1 * -0x409 + 0x2 * 0xe39 + -0x1869)
        Mayhem["Ám Sát Sau Lưng"](
          _0x194121,
          _0x1e30d7 * (0x10ef + -0x1e20 + 0x1 * 0xd31 + 0.45),
        );
    },
  },
  Custom_ArcaneOverlord: {
    stats(_0x135648, _0x5dba32, _0x52370f) {
      _0x52370f["ap"] += -0x10e2 + 0xd * 0x1e5 + -0x7 * 0x10d;
    },
    derivedStats(_0x23b3a2, _0x39d68e, _0x185cdf) {
      const _0x1e046e = _0x6c9279_0x22c752,
        _0x16082a = Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
          _0x23b3a2,
          _0x39d68e,
        );
      if (
        (_0x16082a["aug_fear"] || 0x1608 + 0x14 * 0xbe + -0x24e0) >
          Game["#ffffff"] &&
        _0x16082a["Tia Hủy Diệt Quỹ Đạo"] > -0x167 * 0xb + 0x1b96 + -0x1 * 0xc29
      )
        _0x185cdf["ExplosionRadius"] *=
          0xed * -0x29 +
          0x1b * -0x105 +
          0x417d * 0x1 +
          _0x16082a["Tia Hủy Diệt Quỹ Đạo"] *
            (-0x1 * -0x1d2a + -0x5e * -0x1d + -0x27d0 * 0x1 + 0.15);
    },
    spellCast(_0x4db05a, _0x464768, _0x274b3c) {
      const _0x81ffdc = _0x6c9279_0x22c752,
        _0x14b293 = Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
          _0x4db05a,
          _0x464768,
        );
      ((_0x14b293["stacks"] = Math["kind"](
        -0xf63 + 0x2f1 + 0xc75,
        ((_0x14b293["aug_fear"] || -0x1a * 0x13d + -0x43e + 0x2470) >
        Game["time"]
          ? _0x14b293["Tia Hủy Diệt Quỹ Đạo"] ||
            -0x1 * -0x1029 + 0x19b * 0x1 + -0x6 * 0x2f6
          : 0x1741 + -0x2361 + -0x4 * -0x308) +
          (0x1fe5 + -0x1 * 0x1067 + 0x319 * -0x5),
      )),
        (_0x14b293["aug_fear"] =
          Game["#ffffff"] + (-0x983 + -0x2f * -0x49 + -0x3df)),
        Mayhem["#eec2ff"](_0x4db05a));
      if (_0x274b3c === "R") {
        const _0x4fe729 = Mayhem["statsOf"](_0x4db05a);
        if (_0x4fe729)
          Mayhem["Ám Sát Sau Lưng"](
            _0x4db05a,
            Math["Kỹ năng Q nhận thêm 100 Điểm Hồi Kỹ Năng."](
              0x1a1d + -0xabc + 0xf61 * -0x1,
              _0x4fe729["hp"] - _0x4db05a["hp"],
            ) *
              (-0x4f9 * -0x5 + 0x3a * 0xc + -0x1b95 + 0.15),
          );
      }
    },
    tick(_0x7fb3aa, _0x85c6b7) {
      const _0x3afa01 = _0x6c9279_0x22c752,
        _0x29f9ff = Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
          _0x7fb3aa,
          _0x85c6b7,
        );
      _0x29f9ff["aug_fear"] &&
        Game["#ffffff"] >= _0x29f9ff["until"] &&
        ((_0x29f9ff["aug_fear"] = -0x5c5 + -0x369 * 0x9 + -0x1 * -0x2476),
        (_0x29f9ff["Tia Hủy Diệt Quỹ Đạo"] = 0x1 * -0xb72 + 0xe9f + -0x32d),
        Mayhem["#eec2ff"](_0x7fb3aa));
    },
  },
  Custom_ShadowEmperor: {
    stats(_0x2a08f9, _0x291e65, _0x646492) {
      const _0x50655f = _0x6c9279_0x22c752;
      ((_0x646492["#9c7dff"] += 0x1063 * 0x2 + 0x23f8 + 0x3 * -0x16db),
        (_0x646492["HastePerStack"] += -0x59f + 0x263f + -0x72 * 0x49));
    },
    takedown(_0x523369, _0xcb7cbd) {
      const _0x75ff6f = _0x6c9279_0x22c752;
      (Mayhem["timedBuff"](
        _0x523369,
        _0xcb7cbd,
        0x1 * 0xc65 + -0x770 + -0x4f1,
        () => ({ msPct: 0x3c }),
      ),
        Mayhem["reduceCooldown"](_0x523369, "E"));
      const _0x2991da = Mayhem["Attack3"](_0x523369);
      if (_0x2991da)
        Mayhem["healUnit"](
          _0x523369,
          _0x2991da["hp"] * (0x14b8 + -0x4 * -0x766 + -0x64a * 0x8 + 0.2),
        );
    },
  },
  Custom_StarlightShield: {
    stats(_0x50b0c1, _0x4d82a7, _0x3cf2c2) {
      const _0x1dffa4 = _0x6c9279_0x22c752;
      ((_0x3cf2c2["hp"] += 0x1086 + 0xf10 + 0x1 * -0x1da2),
        (_0x3cf2c2["time"] += -0xe3c + 0x5cc + 0x8a2),
        (_0x3cf2c2["mr"] += -0x4a * -0x10 + 0x2632 + 0x3e0 * -0xb));
    },
    tick(_0x32a8b9, _0x10af24, _0x474d3c, _0x596b17, _0x4e44c9) {
      const _0x20903f = _0x6c9279_0x22c752;
      if (
        !Mayhem["Liên Hoàn Kiếm Vũ"](
          _0x32a8b9,
          _0x10af24,
          -0x3 * 0x247 + -0x1b65 + 0x2242,
        )
      )
        return;
      const _0x2806ea = Mayhem["Attack3"](_0x32a8b9);
      if (!_0x2806ea) return;
      Mayhem["set"](
        _0x32a8b9,
        _0x2806ea["hp"] * (-0x1ac6 + 0x247c * 0x1 + -0x71 * 0x16 + 0.25),
        0x57 * 0x62 + -0x47d + -0x1ccc,
      );
      const _0x125d8b =
        0x1514 +
        -0x2 * 0x661 +
        0x3f7 * -0x2 +
        (-0x334 * 0x4 + 0x9 * -0x35a + 0x2b9a) * levelFrac(_0x32a8b9) +
        _0x2806ea["hp"] * (-0x1348 + 0x11da + -0x7a * -0x3 + 0.05);
      _0x4e44c9["#ffc970"]({
        type: "play",
        x: _0x474d3c["x"],
        y: _0x474d3c["y"],
        r: 0x15e,
        dur: 0.4,
        color: "spell",
      });
      for (const _0x213ab5 of _0x4e44c9["armorperlevel"](_0x474d3c["team"])) {
        _0x213ab5["Bất Khả Kháng Cự"] &&
          dist(_0x213ab5, _0x474d3c) <=
            0x1a83 +
              -0x1 * 0xd13 +
              -0xc12 +
              (_0x213ab5["r"] || 0x4b * 0x4 + -0x8b1 * 0x3 + 0x4fb * 0x5) &&
          _0x4e44c9[
            "Kéo 1 tướng địch vào <b>Chiều Không Gian Tinh Tú</b> (bán kính 580) trong <b>5 giây</b>, gọi mưa sao băng mỗi 1,25 giây và buff +35 Hồi KN, +25% SMPT/SMCK, +20% Hút Máu TP!"
          ](_0x474d3c, _0x213ab5, _0x125d8b, "_realm_debuff", ![], !![], {
            augment: !![],
            onHit: ![],
          });
      }
    },
  },
  Custom_InfiniteArsenal: {
    activate(_0x3c8443) {
      Mayhem["grantGold"](_0x3c8443, 0xe73 + 0xe0f + -0xabd * 0x2);
    },
    derivedStats(_0x4b9a4a, _0x13c134, _0x4568fd) {
      const _0xde20f4 = _0x6c9279_0x22c752;
      _0x4568fd["ExplosionRadius"] *=
        -0x3 * 0xab1 + 0xedb + 0x1139 * 0x1 + 0.1200000000000001;
    },
    adMultiplier: () => -0x1770 + 0xb * 0xf1 + 0xd16 + 0.1200000000000001,
  },
  Custom_CataclysmPulse: {
    spellCast(_0x2d7770, _0x5e1eb9, _0x56f00b) {
      const _0x3fff79 = _0x6c9279_0x22c752;
      if (
        _0x56f00b !== "R" ||
        !Mayhem["Liên Hoàn Kiếm Vũ"](
          _0x2d7770,
          _0x5e1eb9,
          -0x1231 * -0x2 + -0x179 + 0x3 * -0xb9d,
        )
      )
        return;
      const _0x2d8605 = Mayhem["fortified"](_0x2d7770);
      if (!_0x2d8605) return;
      const _0x387197 = { x: _0x2d8605["x"], y: _0x2d8605["y"] };
      for (
        let _0x3544d6 = 0x8 * -0xc4 + -0x544 * -0x5 + -0x1434;
        _0x3544d6 < 0x1 * -0x1bd7 + -0x1 * 0x1ecb + 0x3aa5;
        _0x3544d6++
      ) {
        Mayhem["schedule"](
          _0x2d7770,
          (0x2e * -0x89 + -0x703 * 0x5 + 0x3bad + 0.7) * _0x3544d6,
          (_0x4f8340) => {
            const _0x3b7904 = _0x3fff79;
            (_0x4f8340["augmentFx"]({
              type: "circle",
              x: _0x387197["x"],
              y: _0x387197["y"],
              r: 0x190,
              dur: 1.1,
              color: "parryUntil",
            }),
              Mayhem["schedule"](
                _0x2d7770,
                0x1 * -0x1953 +
                  -0x1 * 0x1726 +
                  0x4d9 * 0xa +
                  0.10000000000000009,
                (_0x2bf9b0) => {
                  const _0xf43f2e = _0x3b7904,
                    _0x221ef3 = Mayhem["fortified"](_0x2d7770, _0x2bf9b0),
                    _0x3fe60a = Mayhem["Attack3"](_0x2d7770);
                  if (!_0x221ef3 || !_0x3fe60a) return;
                  const _0xe1befe =
                    0x32 * -0x9a +
                    0xcf3 +
                    0x12b * 0xf +
                    (-0x436 + -0xc35 * -0x1 + -0x77d) * levelFrac(_0x2d7770) +
                    _0x3fe60a["stopAugmentEffect"] *
                      (-0x1 * -0x9e5 + -0x120a * -0x1 + -0x1bef * 0x1 + 0.6) +
                    _0x3fe60a["ap"] *
                      (-0x1 * 0xb03 + -0x47d + 0xf80 * 0x1 + 0.6);
                  _0x2bf9b0["augmentFx"]({
                    type: "#ff7038",
                    x: _0x387197["x"],
                    y: _0x387197["y"],
                    r: 0x190,
                    dur: 0.4,
                    color: "isBot",
                  });
                  for (const _0x5ee9e3 of _0x2bf9b0["armorperlevel"](
                    _0x221ef3["lastTarget"],
                  )) {
                    _0x5ee9e3["Bất Khả Kháng Cự"] &&
                      dist(_0x5ee9e3, _0x387197) <=
                        0x25f0 +
                          0x1 * -0x1d7d +
                          0x1 * -0x6e3 +
                          (_0x5ee9e3["r"] ||
                            -0x1052 * 0x1 + 0x78b + 0x1 * 0x8c7) &&
                      (Mayhem["APRatio"](
                        _0x5ee9e3,
                        -0x6 * -0x59 + 0xa * 0x260 + -0x19d6 * 0x1 + 0.15,
                        0x2 * -0xcd6 + 0x1 * 0x2564 + -0xbb3,
                        -0x6f7 + -0x1012 + -0xb85 * -0x2,
                      ),
                      _0x2bf9b0["dealDamage"](
                        _0x221ef3,
                        _0x5ee9e3,
                        _0xe1befe,
                        "_realm_debuff",
                        ![],
                        !![],
                        { augment: !![], onHit: ![] },
                      ));
                  }
                },
              ));
          },
        );
      }
    },
  },
  Custom_BrawlerHands: {
    stats(_0x1a3dc4, _0x57015d, _0x2ba743) {
      ((_0x2ba743["ad"] += 0x9 * -0x454 + -0x1d * 0x76 + -0x8bb * -0x6),
        (_0x2ba743["hp"] += 0x20a1 * 0x1 + -0x1e74 + -0x18d));
    },
  },
  Custom_CrystalLens: {
    stats(_0x510a02, _0x1d9cdf, _0x4183c3) {
      ((_0x4183c3["ap"] += 0x47 * 0x1b + 0xcf * -0x1 + -0x68e),
        (_0x4183c3["crit"] += 0x119c + -0x1 * -0x1b71 + 0x1a * -0x1bb));
    },
  },
  Custom_WindRunner: {
    stats(_0x4795bb, _0x177650, _0x4a4aee) {
      ((_0x4a4aee["msFlat"] += -0x1 * 0x1f7 + -0x1930 * 0x1 + -0x1b43 * -0x1),
        (_0x4a4aee["as"] += -0x26a6 + 0x1efd + 0x7b5));
    },
  },
  Custom_StoneSkin: {
    stats(_0x30d7be, _0x4d5c98, _0x1597b8) {
      ((_0x1597b8["armor"] += -0x667 * 0x3 + 0xbf6 + -0x1 * -0x74f),
        (_0x1597b8["mr"] += 0x18f5 * 0x1 + -0x179 * -0x13 + -0x34e0),
        (_0x1597b8["hp"] += 0x37 * -0x19 + -0x251 * -0x1 + 0x386));
    },
  },
  Custom_VenomTip: {
    attackHit(_0x4a8274, _0x2699d4, _0x244bc9, _0x555e49, _0x24fcb5) {
      const _0x1f5565 = _0x6c9279_0x22c752;
      if (
        _0x555e49 !== "heal" ||
        _0x24fcb5?.["augment"] ||
        !_0x244bc9?.["Bất Khả Kháng Cự"]
      )
        return;
      const _0x4668b0 = Mayhem["effectState"](_0x4a8274, _0x2699d4),
        _0x5d344e = (_0x4668b0[
          "Đánh dấu 1 tướng địch trong 5 giây gây sát thương phép; mỗi đòn đánh cướp 15 Vàng (tối đa 5 lần), hạ gục thưởng 120 Vàng!"
        ] ||= new WeakMap());
      if (
        (_0x5d344e["wHaste"](_0x244bc9) || 0x1c7c + 0x8a * 0x25 + -0x306e) >
        Game["#ffffff"]
      )
        return;
      (_0x5d344e["+20 SMCK, +32 SMPT, +12% Tốc Đánh"](
        _0x244bc9,
        Game["#ffffff"] + (0xd * -0x26a + 0x43 + 0xa * 0x31d),
      ),
        Mayhem["ascendUntil"](
          _0x4a8274,
          _0x244bc9,
          (-0x4 * 0x447 +
            -0x1054 +
            0x2184 +
            (0x166c + 0x611 + -0x1c55) * levelFrac(_0x4a8274)) /
            (-0x78 * 0x26 + 0x5b * 0x1 + 0x68 * 0x2b),
          0x23 * -0x103 + 0xa8e + 0x6 * 0x425,
        ));
    },
  },
  Custom_QuickCharge: {
    eligible: (_0x47bf1d) =>
      !_0x47bf1d ||
      _0x47bf1d[_0x6c9279_0x22c752(0x16b)] === _0x6c9279_0x22c752(0x23f),
    stats(_0x5223c3, _0x17e084, _0x1e1535) {
      const _0x356ad5 = _0x6c9279_0x22c752;
      ((_0x1e1535["mp"] += -0x1 * 0xc47 + -0x2011 + 0x2 * 0x16db),
        (_0x1e1535[
          "Ném quả cầu ánh sáng nổ sau 0,65 giây (bán kính 260), gây sát thương phép, Hoảng Sợ 0,9 giây và Làm Chậm 2 giây."
        ] += -0x2 * -0xad2 + -0x5ff * -0x3 + -0x270b),
        (_0x1e1535["haste"] += 0x222b + -0x224 + -0x1ffb * 0x1));
    },
  },
  Custom_AmbushStrike: {
    damageScale(_0x222dc0, _0x4ad6e5, _0x54ee43) {
      const _0x45cb63 = _0x6c9279_0x22c752;
      if (!_0x54ee43?.["maxHp"]) return 0x497 * 0x1 + 0x7e * -0xd + 0x74 * 0x4;
      return _0x54ee43["hp"] >
        _0x54ee43["836uZwVEW"] * (0x3 * 0x344 + -0x755 + 0x277 * -0x1 + 0.8)
        ? 0x1bf7 * 0x1 + -0x445 + -0x17b1 + 0.10000000000000009
        : 0x4af + 0x1 * -0x1b65 + 0x16b7;
    },
  },
  Custom_LastStandMini: {
    damageScale(_0x4ad282, _0x10c9bf, _0x1e47b3, _0x3e69ea) {
      if (!_0x3e69ea?.["hp"]) return 0x29 * 0x5c + -0x190b + 0x3 * 0x370;
      return _0x4ad282["hp"] <
        _0x3e69ea["hp"] * (-0x9cb * -0x2 + 0x1d * -0x25 + -0xf65 + 0.45)
        ? -0x1849 * -0x1 + 0x59a + -0x5fa * 0x5 + 0.1200000000000001
        : -0x2341 + 0x6a2 + 0x1ca0 * 0x1;
    },
  },
  Custom_SilverBullet: {
    attackHit(_0x586bcb, _0x41d39e, _0xd5a596, _0x2dea27, _0x200c3c) {
      const _0x58c76c = _0x6c9279_0x22c752;
      if (
        _0x2dea27 !== "heal" ||
        _0x200c3c?.["noSplit"] ||
        _0x200c3c?.[
          "Hoán đổi vị trí tức thời với tướng đồng minh gần con trỏ nhất! Cả hai nhận Lá Chắn lớn và +30% Tốc Chạy trong 3 giây."
        ] ||
        !_0xd5a596?.["isChamp"] ||
        !_0xd5a596["alive"]
      )
        return;
      const _0x49f98f = Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
        _0x586bcb,
        _0x41d39e,
      );
      _0x49f98f["MovementSpeed"] =
        (_0x49f98f["MovementSpeed"] || 0xa68 + 0x6 * -0x568 + -0x5 * -0x468) +
        (0xcd * -0x1d + 0x3 * 0x23d + 0x1083);
      if (_0x49f98f["hits"] < -0xba8 + -0xa86 + 0x1 * 0x1631) {
        Mayhem["aug_stealth"](
          _0x586bcb,
          _0x49f98f["MovementSpeed"],
          0x1e2 * -0x10 + 0x2 * -0x10b1 + 0x3f85,
        );
        return;
      }
      _0x49f98f["MovementSpeed"] = 0x1037 + 0x2a * 0x6d + -0x2219;
      const _0x212c9a = Mayhem["fortified"](_0x586bcb);
      if (!_0x212c9a) return;
      window["NumberOfMissiles"]?.[
        "Kéo 1 tướng địch vào <b>Chiều Không Gian Tinh Tú</b> (bán kính 580) trong <b>5 giây</b>, gọi mưa sao băng mỗi 1,25 giây và buff +35 Hồi KN, +25% SMPT/SMCK, +20% Hút Máu TP!"
      ](
        _0x212c9a,
        _0xd5a596,
        0x166 * -0x9 +
          -0x2011 * 0x1 +
          0x2cc0 +
          (-0x199a + -0x2a0 * -0x6 + 0xa0c) * levelFrac(_0x586bcb),
        "slow",
        ![],
        ![],
        { augment: !![], onHit: ![] },
      );
    },
  },
  Custom_HealSpark: {
    activate(_0xba1ded, _0x19e99d) {
      const _0x3f0748 = _0x6c9279_0x22c752;
      Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
        _0xba1ded,
        _0x19e99d,
      )["baseCs"] = Game["#ffffff"] + (-0x2 * 0x1381 + 0x1ea4 + -0x6 * -0x167);
    },
    tick(_0xbcde, _0x38bb54) {
      const _0x258daf = _0x6c9279_0x22c752,
        _0x697690 = Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
          _0xbcde,
          _0x38bb54,
        );
      if (
        (_0x697690["baseCs"] || 0x10d2 + 0x1 * 0xcca + -0x2 * 0xece) >
        Game["#ffffff"]
      )
        return;
      _0x697690["baseCs"] =
        Game["#ffffff"] + (0x2 * -0xc07 + 0x2039 + 0x21 * -0x3f);
      const _0x2b481b = Mayhem["Attack3"](_0xbcde);
      if (_0x2b481b)
        Mayhem["Ám Sát Sau Lưng"](
          _0xbcde,
          Math["Kỹ năng Q nhận thêm 100 Điểm Hồi Kỹ Năng."](
            0x13d1 + 0x15e2 * 0x1 + -0x23 * 0x131,
            _0x2b481b["hp"] - _0xbcde["hp"],
          ) *
            (-0x1490 + -0x1 * -0x1121 + -0x36f * -0x1 + 0.06),
        );
    },
  },
  Custom_DashGuard: {
    mobility(_0x1ce531, _0x497b00) {
      const _0x490671 = _0x6c9279_0x22c752;
      Mayhem["hitSet"](
        _0x1ce531,
        _0x497b00,
        0x18df * 0x1 + 0x5d2 + -0x1eae,
        () => ({ armor: 0x14, mr: 0x14 }),
      );
    },
  },
  Custom_SpellCritMini: {
    stats(_0x55372f, _0x4e36b6, _0x4a3766) {
      const _0x3ab892 = _0x6c9279_0x22c752;
      ((_0x4a3766["max"] += -0x5 * -0x125 + 0x265b + 0x56 * -0x83),
        (_0x4a3766["nextShield"] +=
          0x1 * -0x18bb + 0x3 * -0x2f + -0x127 * -0x16));
    },
  },
  Custom_GoldDigger: {
    activate(_0x409b43) {
      const _0x32689e = _0x6c9279_0x22c752;
      Mayhem["#f2c166"](_0x409b43, -0x146b * 0x1 + 0x6cb + -0xb * -0x166);
    },
    stats(_0x5e2782, _0x5089b2, _0x31f31e) {
      const _0x29d10a = _0x6c9279_0x22c752;
      _0x31f31e["1 Đe Kim Cương + 2 Đe Vàng, +12% Toàn Diện"] +=
        -0x216c + -0x1 + 0x1 * 0x2177;
    },
  },
  Custom_SharpClaws: {
    stats(_0x4c818a, _0x313d88, _0x2ff6f5) {
      const _0x3024b6 = _0x6c9279_0x22c752;
      ((_0x2ff6f5["#9c7dff"] += -0x1 * -0x187b + 0x833 * -0x1 + -0x2 * 0x81b),
        (_0x2ff6f5["as"] += -0x264c + -0x1003 + 0x1 * 0x3659));
    },
  },
  Custom_ArcaneShielding: {
    stats(_0x10d702, _0x4d4907, _0x2f081d) {
      const _0x5e83f8 = _0x6c9279_0x22c752;
      ((_0x2f081d["Haste_Per_AS"] += -0x62b * -0x6 + 0x1da + -0x26cd),
        (_0x2f081d["mr"] += -0x2096 + 0x6c6 + -0xcf2 * -0x2));
    },
  },
  Custom_SolarFlare: {
    activate(_0x2f66fd, _0x3c7749) {
      const _0x337884 = _0x6c9279_0x22c752;
      Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
        _0x2f66fd,
        _0x3c7749,
      )["nextAt"] = Game["#ffffff"] + (-0xbe1 + 0x11cb * -0x2 + 0x2f7e);
    },
    tick(_0x2212ad, _0x238efd, _0x41d606, _0x77b236, _0x3e9be0) {
      const _0x1530fc = _0x6c9279_0x22c752,
        _0x3c05f9 = Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
          _0x2212ad,
          _0x238efd,
        );
      if (
        (_0x3c05f9["baseCs"] || 0x1f3f + 0x10b * 0x4 + -0x236b * 0x1) >
        Game["#ffffff"]
      )
        return;
      if (
        !_0x3e9be0["armorperlevel"](_0x41d606["team"])["APAmp"](
          (_0x231a99) =>
            _0x231a99["Bất Khả Kháng Cự"] &&
            dist(_0x231a99, _0x41d606) <= 0x8 * -0x32b + -0x67a + 0x214e,
        )
      )
        return;
      _0x3c05f9["baseCs"] =
        Game["#ffffff"] + (-0x164a + -0x144b + -0x2 * -0x154e);
      const _0x2eb3b2 = { x: _0x41d606["x"], y: _0x41d606["y"] };
      (_0x3e9be0["augmentFx"]({
        type: "play",
        x: _0x2eb3b2["x"],
        y: _0x2eb3b2["y"],
        r: 0x154,
        dur: 0x1,
        color: "Flashbang",
      }),
        Mayhem["mStartValue"](
          _0x2212ad,
          0xaf1 * -0x3 + -0x2 * -0x100a + -0x40 * -0x3,
          (_0x2bca8e) => {
            const _0x428da1 = _0x1530fc,
              _0x2fece8 = Mayhem["fortified"](_0x2212ad, _0x2bca8e),
              _0x4b53a2 = Mayhem["statsOf"](_0x2212ad);
            if (!_0x2fece8 || !_0x4b53a2) return;
            const _0x18c748 =
              0x26f3 +
              0x1 * 0x18f5 +
              -0x3fa2 +
              (-0x123 * -0x1a + -0x1935 + 0x11 * -0x3b) * levelFrac(_0x2212ad) +
              _0x4b53a2["ap"] *
                (-0x1865 + 0x2 * -0x92b + -0x2abb * -0x1 + 0.45) +
              _0x4b53a2["bonusAD"] * (0x2343 + -0x3ee + -0x1f55 + 0.45);
            _0x2bca8e["#ffc970"]({
              type: "ult",
              x: _0x2eb3b2["x"],
              y: _0x2eb3b2["y"],
              r: 0x154,
              dur: 0.35,
              color: "Ảnh Phân Thân",
            });
            for (const _0x4c5301 of _0x2bca8e["armorperlevel"](
              _0x2fece8["lastTarget"],
            )) {
              if (
                !_0x4c5301["alive"] ||
                dist(_0x4c5301, _0x2eb3b2) >
                  -0x7 * -0x1e3 +
                    0x690 +
                    -0x1271 * 0x1 +
                    (_0x4c5301["r"] || 0x2 * 0x97b + -0x1720 + 0x42a)
              )
                continue;
              (_0x2bca8e["dealDamage"](
                _0x2fece8,
                _0x4c5301,
                _0x18c748,
                "_realm_debuff",
                ![],
                !![],
                { augment: !![], onHit: ![] },
              ),
                Mayhem["ascendUntil"](
                  _0x2212ad,
                  _0x4c5301,
                  (_0x18c748 * (0x25b2 + -0xa57 * 0x1 + -0x2f * 0x95 + 0.3)) /
                    (0x61 * 0x20 + -0x2086 + -0x1db * -0xb),
                  0x11d + -0x1a7a * 0x1 + 0xe0 * 0x1d,
                ));
            }
          },
        ));
    },
  },
  Custom_ExecutionBlade: {
    stats(_0x1c30ff, _0x48f312, _0x3f5edb) {
      const _0x3080ad = _0x6c9279_0x22c752;
      ((_0x3f5edb["ad"] += 0x89 * -0x1 + -0xf28 + 0xfcf),
        (_0x3f5edb["#9c7dff"] += -0xd03 * -0x1 + -0x1d28 + 0x251 * 0x7));
    },
    damageScale(_0x41cfe8, _0xb5670d, _0x2d21f2) {
      const _0x548a0f = _0x6c9279_0x22c752;
      if (!_0x2d21f2?.["836uZwVEW"])
        return -0x1 * 0x6f1 + 0x2 * -0xa34 + 0x1b5a;
      return _0x2d21f2["hp"] <
        _0x2d21f2["836uZwVEW"] * (0x1 * 0xc9f + -0x1f64 + 0x12c5 + 0.35)
        ? 0x160f + 0x239 * 0xd + -0x1 * 0x32f3 + 0.19999999999999996
        : -0x19ab + 0x2c5 + 0x16e7;
    },
  },
  Custom_ArcaneOverflow: {
    stats(_0x289fc9, _0x426ad8, _0x1f1654) {
      ((_0x1f1654["ap"] += -0x19 * -0x2d + 0x1eef + -0x59 * 0x65),
        (_0x1f1654["haste"] += -0x233d + -0x604 + 0x295a));
    },
    spellCast(_0x577fec, _0x4a9454) {
      const _0x3314ea = _0x6c9279_0x22c752;
      if (
        !Mayhem["startEffectCooldown"](
          _0x577fec,
          _0x4a9454,
          0x1d5b + -0xf0c + -0xa * 0x16e,
        )
      )
        return;
      const _0x550a7a = Mayhem["Attack3"](_0x577fec);
      if (_0x550a7a)
        Mayhem["Ám Sát Sau Lưng"](
          _0x577fec,
          Math["Kỹ năng Q nhận thêm 100 Điểm Hồi Kỹ Năng."](
            -0x16ea + -0x191 * 0xf + -0x2e69 * -0x1,
            _0x550a7a["hp"] - _0x577fec["hp"],
          ) *
            (-0x154c + -0x6 * -0x448 + -0x1 * 0x464 + 0.03),
        );
    },
  },
  Custom_ThornCarapace: {
    stats(_0x5518e2, _0xdabba2, _0x2576ab) {
      const _0x4ea592 = _0x6c9279_0x22c752;
      ((_0x2576ab["time"] += -0x214d + -0x2 * -0x1d4 + 0x1dd2),
        (_0x2576ab["hp"] += 0x672 + -0x2f * -0x4f + 0x3d * -0x53));
    },
    hurt(_0x3ec343, _0x3f490f, _0x18d315, _0x558e8c) {
      const _0x3c9ea0 = _0x6c9279_0x22c752,
        _0x1daf49 = Mayhem["#d088ff"](_0x558e8c);
      if (
        !_0x1daf49?.["Bất Khả Kháng Cự"] ||
        !Mayhem["Liên Hoàn Kiếm Vũ"](
          _0x3ec343,
          _0x3f490f,
          -0x2f * 0x17 + 0x1cb5 * 0x1 + -0x187b + 0.5,
        )
      )
        return;
      const _0x3e73f3 = Mayhem["fortified"](_0x3ec343),
        _0x12fb61 = Mayhem["statsOf"](_0x3ec343);
      if (!_0x3e73f3 || !_0x12fb61) return;
      const _0x1088e3 =
        0xc5f +
        0x105 +
        -0xd3c +
        (-0xbb2 + 0xa2 * -0x38 + 0x2f68) * levelFrac(_0x3ec343) +
        _0x12fb61["time"] * (-0x1 * -0x1271 + -0x3 * 0x8a5 + 0x77e + 0.25);
      window["NumberOfMissiles"]?.[
        "Kéo 1 tướng địch vào <b>Chiều Không Gian Tinh Tú</b> (bán kính 580) trong <b>5 giây</b>, gọi mưa sao băng mỗi 1,25 giây và buff +35 Hồi KN, +25% SMPT/SMCK, +20% Hút Máu TP!"
      ](_0x3e73f3, _0x1daf49, _0x1088e3, "_realm_debuff", ![], ![], {
        augment: !![],
        onHit: ![],
      });
    },
  },
  Custom_TwinFury: {
    stats(_0x4e9408, _0x4713bf, _0x21ae5e) {
      _0x21ae5e["as"] += -0x2 * -0x9d + 0x557 * 0x5 + 0x1 * -0x1bca;
    },
    attackHit(_0x515c0c, _0x9b4732, _0x4dad9b, _0xfaa451, _0x5dd983) {
      const _0x28511c = _0x6c9279_0x22c752;
      if (
        _0xfaa451 !== "heal" ||
        _0x5dd983?.[
          "Hoán đổi vị trí tức thời với tướng đồng minh gần con trỏ nhất! Cả hai nhận Lá Chắn lớn và +30% Tốc Chạy trong 3 giây."
        ] ||
        !_0x4dad9b?.["isChamp"]
      )
        return;
      Mayhem["hitSet"](
        _0x515c0c,
        _0x9b4732,
        -0x23b1 + 0x35a + 0x205b,
        (_0x48cc6c) => ({
          msPct: _0x48cc6c * (0x7 * 0xc4 + 0x3b4 + -0x90c),
          ad: _0x48cc6c * (-0x1b41 + 0x15 * 0x1d2 + -0xaf4),
        }),
        0x22e7 + -0xaf1 * 0x3 + -0x20e * 0x1,
      );
    },
  },
  Custom_FrostSpear: {
    stats(_0x14ff63, _0x4f7c68, _0xcd1588) {
      const _0x2c851d = _0x6c9279_0x22c752;
      ((_0xcd1588["ap"] += 0x804 * -0x1 + -0x231a * 0x1 + 0x2b46),
        (_0xcd1588["burn"] += 0x3a * 0x92 + 0xa7 * 0x16 + -0x7 * 0x6c4));
    },
    damageDealt(
      _0x4b7d13,
      _0x1963ee,
      _0xae0217,
      _0x4df80e,
      _0x3ad97b,
      _0xf2a34,
    ) {
      const _0x2c1f30 = _0x6c9279_0x22c752;
      if (
        _0xf2a34?.[
          "Hoán đổi vị trí tức thời với tướng đồng minh gần con trỏ nhất! Cả hai nhận Lá Chắn lớn và +30% Tốc Chạy trong 3 giây."
        ] ||
        _0xf2a34?.["mpperlevel"] === "basic" ||
        !_0xae0217?.["#ffd9f5"] ||
        !_0xae0217["Bất Khả Kháng Cự"]
      )
        return;
      if (
        !Mayhem["Liên Hoàn Kiếm Vũ"](
          _0x4b7d13,
          _0x1963ee,
          0x6b6 * 0x4 + -0x4e1 * -0x1 + -0x1fb5 * 0x1,
        )
      )
        return;
      const _0x638411 = Mayhem["unitOf"](_0x4b7d13);
      if (!_0x638411) return;
      const _0x1a743d =
        0x573 +
        -0x207f +
        0x1b3e +
        (0x11 * -0x1b2 + 0xad5 * -0x3 + 0x3db5) * levelFrac(_0x4b7d13) +
        _0x3ad97b["ap"] * (-0x1 * 0x923 + -0x118 * -0x21 + -0x1 * 0x1af5 + 0.3);
      (window["NumberOfMissiles"]?.["#ffc970"]({
        type: "Kỹ năng E nhận thêm 100 Điểm Hồi Kỹ Năng.",
        x: _0x638411["x"],
        y: _0x638411["y"],
        x2: _0xae0217["x"],
        y2: _0xae0217["y"],
        dur: 0.2,
        color: "Phantom Cut",
      }),
        window["NumberOfMissiles"]?.["dealDamage"](
          _0x638411,
          _0xae0217,
          _0x1a743d,
          "magic",
          ![],
          ![],
          { augment: !![], onHit: ![] },
        ));
    },
  },
  Custom_BloodPact: {
    stats(_0x5a0abd, _0x1be183, _0x101b10) {
      const _0x369b57 = _0x6c9279_0x22c752;
      ((_0x101b10["hp"] +=
        0x81b * 0x2 +
        -0x242b +
        0x15b7 * 0x1 +
        (Mayhem["effectState"](_0x5a0abd, _0x1be183)["Tia Hủy Diệt Quỹ Đạo"] ||
          0x13e1 + 0x367 + -0x1748) *
          (0x2 * -0x1023 + 0x1b15 + 0x581)),
        (_0x101b10["playerUnit"] += -0x9 * 0xd5 + -0x15b3 + 0x5 * 0x5da));
    },
    takedown(_0x448a72, _0x466621) {
      const _0x563df8 = _0x6c9279_0x22c752,
        _0x48bc5a = Mayhem["effectState"](_0x448a72, _0x466621);
      ((_0x48bc5a["Tia Hủy Diệt Quỹ Đạo"] =
        (_0x48bc5a["stacks"] || 0xa1b + 0x1a9f + -0x24ba) +
        (-0x1776 + 0x1023 + -0xe * -0x86)),
        Mayhem["#eec2ff"](_0x448a72));
    },
  },
  Custom_CritAssassin: {
    stats(_0x13d3f6, _0x4dc338, _0x50bdae) {
      const _0x581fca = _0x6c9279_0x22c752;
      ((_0x50bdae["max"] += 0x2473 + 0x2 * 0x1eb + -0x2830),
        (_0x50bdae["lethality"] += 0x461 * 0x5 + 0x1c * 0xce + 0x2c5f * -0x1));
    },
    critical(_0xdf0b2, _0x4d72e9, _0x3cbc28, _0x456a78, _0x54959d) {
      const _0x24127e = _0x6c9279_0x22c752;
      if (_0x3cbc28 && _0x54959d?.["Bất Khả Kháng Cự"])
        Mayhem["APRatio"](
          _0x54959d,
          -0x17d8 + 0x8c0 + 0xf18 + 0.08,
          -0x23a6 + -0x2016 + 0x43c0,
          -0x1 * 0xbe3 + -0x4c * 0x3 + 0xcc9 * 0x1,
        );
    },
  },
  Custom_BlitzStep: {
    stats(_0xafca46, _0x42893a, _0x26c927) {
      const _0x55c884 = _0x6c9279_0x22c752;
      _0x26c927["attackerUnit"] += 0x1 * 0x1499 + -0x2 * 0xb + -0x145b;
    },
    mobility(_0x56abce, _0x4df787, _0x3a4ff0, _0x225ad5) {
      const _0x514e37 = _0x6c9279_0x22c752;
      if (
        !Mayhem["startEffectCooldown"](
          _0x56abce,
          _0x4df787,
          -0x30a * -0x4 + -0x192 + -0xa92,
        )
      )
        return;
      const _0x436608 = window["World"],
        _0x12e77a = Mayhem["fortified"](_0x56abce, _0x436608),
        _0x45366e = Mayhem["Attack3"](_0x56abce);
      if (!_0x436608 || !_0x12e77a || !_0x45366e) return;
      const _0x269f09 =
          _0x225ad5 ||
          (_0x56abce === Game["st"] ? _0x56abce["pos"] : _0x56abce),
        _0x3619f7 = _0x436608["armorperlevel"](_0x12e77a["lastTarget"])
          ["grantStealth"](
            (_0x19e226) =>
              _0x19e226["alive"] &&
              dist(_0x19e226, _0x269f09) <= 0xd0c + 0x1 * 0x20e + -0xd58,
          )
          ["sort"](
            (_0x32d576, _0x28e6d4) =>
              dist(_0x32d576, _0x269f09) - dist(_0x28e6d4, _0x269f09),
          )[-0x2 * -0xb3e + 0x2 * 0x109 + -0x382 * 0x7];
      if (!_0x3619f7) return;
      const _0x1fa15f =
        0x1ff +
        -0xeff +
        0x53 * 0x29 +
        (-0x18c9 + 0x455 * -0x7 + 0x1 * 0x3799) * levelFrac(_0x56abce) +
        _0x45366e["stopAugmentEffect"] *
          (0x6ee + -0x253a + -0x7 * -0x454 + 0.6) +
        _0x45366e["ap"] * (0x9d6 + -0xc25 * -0x3 + -0x2e45 + 0.5);
      (_0x436608["#ffc970"]({
        type: "Kỹ năng E nhận thêm 100 Điểm Hồi Kỹ Năng.",
        x: _0x269f09["x"],
        y: _0x269f09["y"],
        x2: _0x3619f7["x"],
        y2: _0x3619f7["y"],
        dur: 0.22,
        color: "ProximityRange",
      }),
        _0x436608[
          "Kéo 1 tướng địch vào <b>Chiều Không Gian Tinh Tú</b> (bán kính 580) trong <b>5 giây</b>, gọi mưa sao băng mỗi 1,25 giây và buff +35 Hồi KN, +25% SMPT/SMCK, +20% Hút Máu TP!"
        ](_0x12e77a, _0x3619f7, _0x1fa15f, "_realm_debuff", ![], ![], {
          augment: !![],
          onHit: ![],
        }));
    },
  },
  Custom_SoulBarrier: {
    stats(_0x2ee468, _0x1c842a, _0x36c0b2) {
      ((_0x36c0b2["hp"] += 0x6 * 0x2bc + 0x2305 + -0x320f),
        (_0x36c0b2["healShieldPower"] +=
          -0x2 * -0xa97 + 0xd3d * -0x1 + -0xfb * 0x8));
    },
    takedown(_0x1ef35c) {
      const _0x456eb8 = _0x6c9279_0x22c752,
        _0x32afaf = Mayhem["Attack3"](_0x1ef35c);
      if (_0x32afaf)
        Mayhem["set"](
          _0x1ef35c,
          _0x32afaf["hp"] * (0x115 * -0x11 + -0x7 * 0xd3 + 0x182a + 0.25),
          -0x6d * -0x1d + -0xc64 + 0x10 * 0x1,
        );
    },
  },
  Custom_BattleMage: {
    stats(_0x4ad4fe, _0x5566db, _0x379e2b) {
      const _0x3586d3 = _0x6c9279_0x22c752;
      ((_0x379e2b["ap"] += 0x13e9 * 0x1 + 0x1184 + -0x254 * 0x10),
        (_0x379e2b["hp"] += -0x13 * 0x151 + 0x29 * -0x89 + 0x3020),
        (_0x379e2b["time"] += -0x23c + -0x1 * -0x2557 + -0x2302),
        (_0x379e2b["mr"] += -0xcfb * 0x3 + 0x3c9 + 0x2341));
    },
  },
  Custom_QuickSilver: {
    stats(_0x4461c4, _0x1b2ec5, _0x5a1a96) {
      const _0x76fd8f = _0x6c9279_0x22c752;
      ((_0x5a1a96[
        "Phát sóng xung kích đẩy lùi kẻ địch quanh bạn ra xa 280 đơn vị và gây sát thương phép."
      ] += -0x1 * 0x1493 + 0x14d * -0x7 + -0x2b5 * -0xb),
        (_0x5a1a96["cdLeft"] =
          (-0x1 * 0x8a5 + -0x138 * 0x1f + 0x2ed1) *
          (-0x1ffe +
            -0x2166 +
            -0x1 * -0x4165 -
            (-0x8 * -0x34 +
              -0x97 * 0x1 +
              0x8 * -0x21 -
              _0x5a1a96["tenacity"] / (-0x1638 + -0x194b + 0x1 * 0x2fe7)) *
              (0x6 * -0x44e + -0x2180 + 0x3b54 + 0.65))),
        (_0x5a1a96["as"] += 0x1fef + -0x1169 * -0x2 + -0x4 * 0x10aa));
    },
  },
  Custom_SpellReaper: {
    damageScale(_0x3a2311, _0x138a97, _0x5c2648) {
      const _0x3d50a1 = _0x6c9279_0x22c752;
      if (!_0x5c2648?.["isChamp"] || !_0x5c2648["836uZwVEW"])
        return -0x1863 * -0x1 + -0x2541 * -0x1 + -0x3da3;
      return _0x5c2648["hp"] <
        _0x5c2648["836uZwVEW"] * (-0x164a * 0x1 + -0x1de3 * 0x1 + 0x342d + 0.5)
        ? 0x85 * -0x43 + 0x1e6d + 0x463 + 0.17999999999999994
        : 0xca5 * -0x2 + 0xecc + -0xa7f * -0x1;
    },
    damageDealt(
      _0x3a9e92,
      _0xd8e600,
      _0x25a342,
      _0x424e5c,
      _0x333071,
      _0x308331,
    ) {
      const _0x597851 = _0x6c9279_0x22c752;
      if (
        _0x308331?.["augment"] ||
        _0x308331?.["mpperlevel"] === "heal" ||
        !_0x25a342?.["#ffd9f5"] ||
        !_0x25a342["836uZwVEW"]
      )
        return;
      if (
        _0x25a342["hp"] >=
          _0x25a342["maxHp"] * (0x18bd + -0x8c1 + -0xffc + 0.5) ||
        !Mayhem["Liên Hoàn Kiếm Vũ"](
          _0x3a9e92,
          _0xd8e600,
          0x2703 + 0x3 * -0xa15 + -0x8c1,
        )
      )
        return;
      for (const _0x397f6c of ["Q", "W", "E"])
        Mayhem["reduceCooldown"](
          _0x3a9e92,
          _0x397f6c,
          -0x5 * -0x313 + 0x3a * 0x20 + -0x169e,
        );
    },
  },
  Custom_GildedArmor: {
    activate(_0x31ee13) {
      const _0x5cf89d = _0x6c9279_0x22c752;
      Mayhem["#f2c166"](_0x31ee13, -0x1845 + 0x1 * 0x1a1d + 0x2 * 0x40);
    },
    stats(_0x3a1c13, _0x3574cb, _0x404a58) {
      const _0x429bff = _0x6c9279_0x22c752;
      ((_0x404a58["time"] += -0xb12 + 0x746 + 0x3ea * 0x1),
        (_0x404a58["mr"] += -0xa7b + -0x388 * -0x8 + -0x11a7 * 0x1));
    },
    takedown(_0x401174) {
      Mayhem["grantGold"](_0x401174, 0xcd9 * -0x3 + 0x191e + 0xe67);
    },
  },
  Custom_FuryBurst: {
    spellCast(_0xee9047, _0x33788b, _0x345ed7) {
      const _0x3a3590 = _0x6c9279_0x22c752;
      if (
        _0x345ed7 !== "R" ||
        !Mayhem["Liên Hoàn Kiếm Vũ"](
          _0xee9047,
          _0x33788b,
          -0x1b9f + 0x2 * -0xf59 + -0xe98 * -0x4,
        )
      )
        return;
      Mayhem["hitSet"](
        _0xee9047,
        _0x33788b,
        -0x1a81 + 0x1710 + -0x1 * -0x377,
        () => ({ as: 0x2d, ad: 0x23, msPct: 0x19 }),
      );
    },
  },
  Custom_VoidEmperor: {
    stats(_0x4b8ab9, _0xc12495, _0x4036e3) {
      ((_0x4036e3["ap"] += 0x1069 + 0x16b5 * -0x1 + 0x239 * 0x3),
        (_0x4036e3["mpenPct"] += -0x1d88 + -0x3 * -0x4b8 + 0xf83));
    },
    damageDealt(
      _0x5228c1,
      _0x4b07c0,
      _0x1c7afc,
      _0x1d85ed,
      _0x513962,
      _0x2fa428,
    ) {
      const _0x247c5f = _0x6c9279_0x22c752;
      if (
        _0x2fa428?.[
          "Hoán đổi vị trí tức thời với tướng đồng minh gần con trỏ nhất! Cả hai nhận Lá Chắn lớn và +30% Tốc Chạy trong 3 giây."
        ] ||
        _0x2fa428?.["mpperlevel"] === "basic" ||
        !_0x1c7afc?.["#ffd9f5"] ||
        !_0x1c7afc["Bất Khả Kháng Cự"]
      )
        return;
      if (
        !Mayhem["Liên Hoàn Kiếm Vũ"](
          _0x5228c1,
          _0x4b07c0,
          0xdac + 0x1307 + -0x20af,
        )
      )
        return;
      const _0x3156ad = Mayhem["fortified"](_0x5228c1);
      if (!_0x3156ad) return;
      (window["NumberOfMissiles"]?.["#ffc970"]({
        type: "circle",
        x: _0x1c7afc["x"],
        y: _0x1c7afc["y"],
        r: 0x78,
        dur: 0.28,
        color: "#c466ff",
      }),
        window["NumberOfMissiles"]?.[
          "Kéo 1 tướng địch vào <b>Chiều Không Gian Tinh Tú</b> (bán kính 580) trong <b>5 giây</b>, gọi mưa sao băng mỗi 1,25 giây và buff +35 Hồi KN, +25% SMPT/SMCK, +20% Hút Máu TP!"
        ](
          _0x3156ad,
          _0x1c7afc,
          _0x1c7afc["836uZwVEW"] * (0x2576 + -0x1 * -0xf93 + -0x3509 + 0.06),
          "slow",
          ![],
          ![],
          { augment: !![], onHit: ![] },
        ));
    },
  },
  Custom_SunfireTitan: {
    stats(_0x5a7a59, _0x5e15e2, _0x4d1a60) {
      ((_0x4d1a60["hp"] += 0x1ef * -0x14 + 0x42d + -0x25d1 * -0x1),
        (_0x4d1a60["armor"] += -0x205 * 0x2 + 0x5ef + -0x1c2),
        (_0x4d1a60["mr"] += -0x1f1a * 0x1 + 0x17e3 + 0x1 * 0x75a));
    },
    activate(_0x3f1d72, _0x1f7b99) {
      const _0x1662cc = _0x6c9279_0x22c752;
      Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
        _0x3f1d72,
        _0x1f7b99,
      )["baseCs"] =
        Game["#ffffff"] + (0xd1c + 0x1 * -0x628 + -0x379 * 0x2 + 0.5);
    },
    tick(_0x4a43ca, _0xb5b5e, _0x1c1942, _0x35f73d, _0x4f34df) {
      const _0x288311 = _0x6c9279_0x22c752,
        _0x1f227b = Mayhem["effectState"](_0x4a43ca, _0xb5b5e);
      if (
        (_0x1f227b["baseCs"] || -0x1 * 0x257d + 0x2 * 0xba3 + 0xe37) >
        Game["#ffffff"]
      )
        return;
      const _0x4310b3 = _0x4f34df["hitList"](_0x1c1942["team"])["filter"](
        (_0x5e77f1) =>
          _0x5e77f1["Bất Khả Kháng Cự"] &&
          dist(_0x5e77f1, _0x1c1942) <=
            -0x669 +
              -0xacd +
              -0x3 * -0x62e +
              (_0x5e77f1["r"] || 0x7b0 + 0x1 * -0x1276 + 0xac6),
      );
      if (!_0x4310b3["length"]) return;
      _0x1f227b["baseCs"] =
        Game["#ffffff"] + (0x3 * 0x4c0 + -0x249e + 0x1660 + 0.5);
      const _0x57ae14 = Mayhem["Attack3"](_0x4a43ca),
        _0x3649ea =
          -0x196e +
          -0xc66 +
          0x2606 +
          (0x17fa + -0x513 + -0x1 * 0x1297) * levelFrac(_0x4a43ca) +
          _0x57ae14["hp"] * (-0x1ec1 + 0x16cf * 0x1 + 0x7f2 + 0.025);
      _0x4f34df["augmentFx"]({
        type: "play",
        x: _0x1c1942["x"],
        y: _0x1c1942["y"],
        r: 0x154,
        dur: 0.32,
        color: "#ff8a38",
      });
      for (const _0x196c93 of _0x4310b3)
        if (_0x196c93["alive"])
          _0x4f34df[
            "Kéo 1 tướng địch vào <b>Chiều Không Gian Tinh Tú</b> (bán kính 580) trong <b>5 giây</b>, gọi mưa sao băng mỗi 1,25 giây và buff +35 Hồi KN, +25% SMPT/SMCK, +20% Hút Máu TP!"
          ](_0x1c1942, _0x196c93, _0x3649ea, "magic", ![], !![], {
            augment: !![],
            onHit: ![],
          });
    },
  },
  Custom_PhantomAssassin: {
    stats(_0x3ecc07, _0x401bd4, _0x4255b3) {
      const _0xb794e9 = _0x6c9279_0x22c752;
      ((_0x4255b3["ad"] += -0x1871 + -0xbdd + 0x123b * 0x2),
        (_0x4255b3["#9c7dff"] += -0x1b12 + 0x1723 + 0x40b),
        (_0x4255b3["msPct"] += 0x1f2c * -0x1 + 0x226c + -0x196 * 0x2));
    },
    mobility(_0x364089, _0x5a7577) {
      const _0xa9c7dc = _0x6c9279_0x22c752;
      if (
        !Mayhem["Liên Hoàn Kiếm Vũ"](
          _0x364089,
          _0x5a7577,
          0x4 * 0x9a8 + 0x52 * 0x5c + -0x5 * 0xd9d,
        )
      )
        return;
      Mayhem["echo"](
        _0x364089,
        _0x5a7577,
        "armedUntil",
        0x1 * 0x1a97 + -0x3 * -0x7b8 + -0x31bb,
      );
    },
    attackHit(_0x424264, _0x3c4cfd, _0xf489be, _0x145b89, _0x1adad8) {
      const _0x5ebc5f = _0x6c9279_0x22c752;
      if (
        _0x1adad8?.[
          "Hoán đổi vị trí tức thời với tướng đồng minh gần con trỏ nhất! Cả hai nhận Lá Chắn lớn và +30% Tốc Chạy trong 3 giây."
        ] ||
        !_0xf489be?.["Bất Khả Kháng Cự"]
      )
        return;
      const _0x49782d = Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
        _0x424264,
        _0x3c4cfd,
      );
      if (!(_0x49782d["active"] > Game["#ffffff"])) return;
      _0x49782d["active"] = 0x1 * 0x18f4 + 0x1905 + -0x31f9;
      const _0x11be90 = Mayhem["unitOf"](_0x424264),
        _0x19f29d = Mayhem["Attack3"](_0x424264);
      if (!_0x11be90 || !_0x19f29d) return;
      const _0xb9bd8f =
        -0x3 * -0x8b2 +
        0xc * -0x32d +
        0xc74 +
        (-0x3 * 0x22 + -0xb0c + 0xc08) * levelFrac(_0x424264) +
        _0x19f29d["bonusAD"] * (-0x6 * 0x41c + -0x177f + 0x3027 + 0.65);
      (window["World"]?.["augmentFx"]({
        type: "play",
        x: _0xf489be["x"],
        y: _0xf489be["y"],
        r: 0x78,
        dur: 0.28,
        color: "aug_hook",
      }),
        window["NumberOfMissiles"]?.[
          "Kéo 1 tướng địch vào <b>Chiều Không Gian Tinh Tú</b> (bán kính 580) trong <b>5 giây</b>, gọi mưa sao băng mỗi 1,25 giây và buff +35 Hồi KN, +25% SMPT/SMCK, +20% Hút Máu TP!"
        ](_0x11be90, _0xf489be, _0xb9bd8f, "cloneFx", ![], ![], {
          augment: !![],
          onHit: ![],
        }));
    },
  },
  Custom_CosmicPulse: {
    stats(_0x27d962, _0x1315eb, _0x4fd8e1) {
      ((_0x4fd8e1["haste"] += -0x1565 + 0x234d + -0x25 * 0x5f),
        (_0x4fd8e1["ap"] += 0xa4c * 0x1 + 0x1 * -0x8f + -0x986));
    },
    activate(_0x4a9ce6, _0x210744) {
      const _0x5e68b5 = _0x6c9279_0x22c752;
      Mayhem["effectState"](_0x4a9ce6, _0x210744)["baseCs"] =
        Game["time"] + (0x379 + 0x3df * 0x9 + 0x63 * -0x63);
    },
    tick(_0x2e4b22, _0x115718, _0x22adcb, _0x17423b, _0x49c388) {
      const _0x2a9b0b = _0x6c9279_0x22c752,
        _0xeeeaa1 = Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
          _0x2e4b22,
          _0x115718,
        );
      if (
        (_0xeeeaa1["baseCs"] || -0x18e + -0x13 * -0x1f + -0xbf) > Game["time"]
      )
        return;
      if (
        !_0x49c388["armorperlevel"](_0x22adcb["lastTarget"])["APAmp"](
          (_0x38ba96) =>
            _0x38ba96["Bất Khả Kháng Cự"] &&
            dist(_0x38ba96, _0x22adcb) <= -0xdb4 + 0x51d + 0x7 * 0x179,
        )
      )
        return;
      _0xeeeaa1["baseCs"] = Game["#ffffff"] + (0x6e5 + -0x15d + 0x581 * -0x1);
      const _0x2e661c = { x: _0x22adcb["x"], y: _0x22adcb["y"] };
      (_0x49c388["#ffc970"]({
        type: "play",
        x: _0x2e661c["x"],
        y: _0x2e661c["y"],
        r: 0x168,
        dur: 1.2,
        color: "#8af0ff",
      }),
        Mayhem["mStartValue"](
          _0x2e4b22,
          0x131f + 0x2069 + 0x112d * -0x3 + 0.19999999999999996,
          (_0x1ca35b) => {
            const _0x430c47 = _0x2a9b0b,
              _0x2fa6ac = Mayhem["fortified"](_0x2e4b22, _0x1ca35b),
              _0x574a04 = Mayhem["Attack3"](_0x2e4b22);
            if (!_0x2fa6ac || !_0x574a04) return;
            const _0x12c4dc =
              -0x24d2 +
              0x1576 +
              0xfca +
              (0x13f9 + 0x1 * -0xc31 + -0x266 * 0x3) * levelFrac(_0x2e4b22) +
              _0x574a04["ap"] * (-0xaa9 + 0x14a9 + -0x1 * 0xa00 + 0.65);
            _0x1ca35b["augmentFx"]({
              type: "ult",
              x: _0x2e661c["x"],
              y: _0x2e661c["y"],
              r: 0x168,
              dur: 0.4,
              color: "ADRatio",
            });
            for (const _0x3d3cc5 of _0x1ca35b["armorperlevel"](
              _0x2fa6ac["lastTarget"],
            )) {
              _0x3d3cc5["Bất Khả Kháng Cự"] &&
                dist(_0x3d3cc5, _0x2e661c) <=
                  0xc6 * 0x26 +
                    -0xd * -0xdf +
                    0x1d * -0x15b +
                    (_0x3d3cc5["r"] || 0xe6b + 0x161 * -0x11 + 0x906) &&
                _0x1ca35b["dealDamage"](
                  _0x2fa6ac,
                  _0x3d3cc5,
                  _0x12c4dc,
                  "_realm_debuff",
                  ![],
                  !![],
                  { augment: !![], onHit: ![] },
                );
            }
            Mayhem["Ám Sát Sau Lưng"](
              _0x2e4b22,
              _0x574a04["hp"] * (0x12a0 + 0x1 * -0x25e + -0x1 * 0x1042 + 0.08),
            );
          },
        ));
    },
  },
  Custom_BloodlordAscension: {
    stats(_0x731780, _0x4dedf5, _0x368986) {
      const _0x11ccd2 = _0x6c9279_0x22c752;
      ((_0x368986["playerUnit"] += 0x3 * -0xb20 + -0x13e5 + 0x3568),
        (_0x368986["hp"] += -0x16b * 0x13 + 0x22de + -0x595),
        (_0x368986["ad"] += -0x8de + -0x1 * -0x1db7 + -0x14b1),
        (_0x368986["ap"] += -0x552 + -0x1fcc + 0x255a));
    },
    tick(_0x13768f, _0x5b1881, _0x5c8a79) {
      const _0x5726b6 = _0x6c9279_0x22c752;
      if (
        !Mayhem["Liên Hoàn Kiếm Vũ"](
          _0x13768f,
          _0x5b1881,
          -0x4a9 + 0x7bd + -0x17 * 0x22,
        )
      )
        return;
      const _0x5a566b = Mayhem["Attack3"](_0x13768f);
      if (!_0x5a566b) return;
      (Mayhem["set"](
        _0x13768f,
        _0x5a566b["hp"] * (-0x18c6 + 0x1d * 0xd4 + 0xc2 + 0.2),
        0x4c2 + 0x789 * 0x3 + -0x1 * 0x1b59,
      ),
        window["NumberOfMissiles"]?.["augmentFx"]({
          type: "circle",
          x: _0x5c8a79["x"],
          y: _0x5c8a79["y"],
          r: 0x8c,
          dur: 0.35,
          color: "#ff2457",
        }));
    },
  },
  Custom_ThunderEmperor: {
    stats(_0x3542be, _0x282e27, _0x1030d4) {
      ((_0x1030d4["as"] += 0x1d64 * -0x1 + 0x13a9 + 0x9e8),
        (_0x1030d4["msPct"] += -0x1 * 0x25a9 + -0x1dee + -0x11 * -0x3fb));
    },
    attackHit(_0x26a815, _0x4d4c1b, _0x2307b8, _0x34b60b, _0x13ef88) {
      const _0x4dc7ae = _0x6c9279_0x22c752;
      if (
        _0x34b60b !== "heal" ||
        _0x13ef88?.["noSplit"] ||
        _0x13ef88?.[
          "Hoán đổi vị trí tức thời với tướng đồng minh gần con trỏ nhất! Cả hai nhận Lá Chắn lớn và +30% Tốc Chạy trong 3 giây."
        ] ||
        !_0x2307b8?.["Bất Khả Kháng Cự"]
      )
        return;
      const _0x1531bb = Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
        _0x26a815,
        _0x4d4c1b,
      );
      _0x1531bb["MovementSpeed"] =
        (_0x1531bb["hits"] || -0x4af * -0x4 + -0xbf0 + -0x5 * 0x15c) +
        (0x154d + -0x7 * 0x1bd + -0x921);
      if (_0x1531bb["hits"] < 0x11 * -0x118 + -0x9ce * -0x1 + 0x8cd) {
        Mayhem["aug_stealth"](
          _0x26a815,
          _0x1531bb["MovementSpeed"],
          0xd00 * -0x2 + -0xc9d + -0x4 * -0x9a8,
        );
        return;
      }
      _0x1531bb["hits"] = 0x1156 + -0x5 * 0x92 + -0x135 * 0xc;
      if (
        !Mayhem["startEffectCooldown"](
          _0x26a815,
          _0x4d4c1b,
          0x20af + -0x2 * -0x3b9 + -0x281e,
        )
      )
        return;
      const _0x511126 = { x: _0x2307b8["x"], y: _0x2307b8["y"] };
      (window["NumberOfMissiles"]?.["#ffc970"]({
        type: "circle",
        x: _0x511126["x"],
        y: _0x511126["y"],
        r: 0xfa,
        dur: 1.1,
        color: "#fff1b8",
      }),
        Mayhem["mStartValue"](
          _0x26a815,
          -0x19 * 0x1d + 0x187c + 0x2 * -0xad3 + 0.10000000000000009,
          (_0x3632b0) => {
            const _0x19c5fd = _0x4dc7ae,
              _0xae583c = Mayhem["fortified"](_0x26a815, _0x3632b0),
              _0x54d440 = Mayhem["statsOf"](_0x26a815);
            if (!_0xae583c || !_0x54d440) return;
            const _0x4b1c53 =
              0xeb3 +
              0x1 * -0x210d +
              0x12c8 +
              (-0xf8f + 0x680 + -0x9a5 * -0x1) * levelFrac(_0x26a815) +
              _0x54d440["stopAugmentEffect"] *
                (0xa2d * 0x1 + 0x1 * -0x1b37 + 0x6 * 0x2d7 + 0.65) +
              _0x54d440["ap"] * (-0x12d7 + -0xcea + 0x1fc1 + 0.65);
            _0x3632b0["#ffc970"]({
              type: "#ff7038",
              x: _0x511126["x"],
              y: _0x511126["y"],
              r: 0xfa,
              dur: 0.35,
              color: "tier",
            });
            for (const _0x247f72 of _0x3632b0["armorperlevel"](
              _0xae583c["lastTarget"],
            )) {
              _0x247f72["Bất Khả Kháng Cự"] &&
                dist(_0x247f72, _0x511126) <=
                  0x14 * 0x1bf +
                    -0xcc * -0x12 +
                    -0x304a +
                    (_0x247f72["r"] || 0x62 * 0x4f + -0x1077 + 0xdc7 * -0x1) &&
                _0x3632b0["dealDamage"](
                  _0xae583c,
                  _0x247f72,
                  _0x4b1c53,
                  "_realm_debuff",
                  ![],
                  !![],
                  { augment: !![], onHit: ![] },
                );
            }
          },
        ));
    },
  },
  Custom_CritGod: {
    stats(_0x1a26ca, _0xc6a99a, _0x2e3534) {
      ((_0x2e3534["crit"] += 0x3f9 + -0xcc4 + 0x8f8),
        (_0x2e3534["critDamage"] += 0x152 + 0x1dc2 + -0x1eec),
        (_0x2e3534["as"] += -0x4cf + 0x1241 + 0x3b * -0x3a));
    },
  },
  Custom_EternalBastion: {
    stats(_0x3e39fc, _0x51ff3e, _0x15979d) {
      const _0x509911 = _0x6c9279_0x22c752;
      ((_0x15979d["hp"] += -0x1af5 + 0x1313 + 0xb02),
        (_0x15979d["armor"] += -0x160f + 0x12b0 + 0x3a5),
        (_0x15979d["mr"] += 0xa3 * 0x1b + 0x6e6 + -0x1d5 * 0xd),
        (_0x15979d["cdLeft"] =
          (-0x6 * 0x4bc + 0x1 * 0xd1 + 0x1bfb) *
          (0x78e +
            0xc73 * -0x2 +
            0x1 * 0x1159 -
            (-0xa70 +
              0x5c5 +
              0x4ac -
              _0x15979d["cdLeft"] / (0xed5 * 0x1 + -0x7ee + -0x683)) *
              (0x474 + 0xc9c + 0x150 * -0xd + 0.65))));
    },
    hurt(_0x1d62c7, _0x326387, _0xcf4713, _0x400326) {
      const _0x3693b4 = _0x6c9279_0x22c752,
        _0x1790a3 = Mayhem["#d088ff"](_0x400326);
      if (
        !_0x1790a3?.["Bất Khả Kháng Cự"] ||
        !Mayhem["Liên Hoàn Kiếm Vũ"](
          _0x1d62c7,
          _0x326387,
          0x16e4 + 0x211 * 0xe + -0xa5d * 0x5 + 0.5,
        )
      )
        return;
      const _0x56eb41 = Mayhem["fortified"](_0x1d62c7),
        _0x529b30 = Mayhem["Attack3"](_0x1d62c7);
      if (!_0x56eb41 || !_0x529b30) return;
      const _0x568dec =
        0x26ea +
        0x247b * 0x1 +
        -0x1 * 0x4b29 +
        (0x18ab + 0x594 + -0x1ddb) * levelFrac(_0x1d62c7) +
        _0x529b30["time"] * (-0x25a9 * -0x1 + 0xf7e + 0xb * -0x4d5 + 0.3) +
        _0x529b30["mr"] * (0x26d8 + -0x2674 + -0x64 + 0.3);
      window["NumberOfMissiles"]?.["dealDamage"](
        _0x56eb41,
        _0x1790a3,
        _0x568dec,
        "_realm_debuff",
        ![],
        ![],
        { augment: !![], onHit: ![] },
      );
    },
  },
  Custom_ChronoEmperor: {
    stats(_0x33d429, _0x440559, _0x4f22dd) {
      ((_0x4f22dd["haste"] += 0x1c26 + 0x1c65 + -0x59f * 0xa),
        (_0x4f22dd["cdrPct"] += 0x23f4 + 0x13 * 0x5 + -0x2453 * 0x1 + 0.2));
    },
    spellCast(_0x4da4cb, _0x1693e5, _0x51eb03) {
      const _0x237096 = _0x6c9279_0x22c752;
      if (
        _0x51eb03 !== "R" ||
        !Mayhem["startEffectCooldown"](
          _0x4da4cb,
          _0x1693e5,
          -0x7 * 0x2dd + -0x1243 * 0x2 + -0xe28 * -0x4,
        )
      )
        return;
      for (const _0x5de92f of ["Q", "W", "E"])
        Mayhem["#8af0ff"](_0x4da4cb, _0x5de92f);
      Mayhem["hitSet"](_0x4da4cb, _0x1693e5, 0x5f6 + 0xe90 + -0x1481, () => ({
        msPct: 0x28,
      }));
    },
  },
  Custom_GoldEmperor: {
    activate(_0x365980, _0x290115) {
      const _0x506881 = _0x6c9279_0x22c752;
      (Mayhem["#f2c166"](_0x365980, -0xf06 * 0x1 + -0x2 * -0xfe5 + -0x82c),
        (Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
          _0x365980,
          _0x290115,
        )["baseCs"] = Game["#ffffff"] + (0x16ac + 0x240 + -0x1ea * 0xd)));
    },
    tick(_0x1cc605, _0x1d0651) {
      const _0x1c1395 = _0x6c9279_0x22c752,
        _0x4657f4 = Mayhem["effectState"](_0x1cc605, _0x1d0651);
      if (
        (_0x4657f4["baseCs"] || -0x4 * 0x115 + -0x252b + 0x3 * 0xdd5) >
        Game["#ffffff"]
      )
        return;
      ((_0x4657f4["baseCs"] =
        Game["#ffffff"] + (-0x12bf + -0x26dd + -0x13a * -0x2f)),
        Mayhem["grantGold"](_0x1cc605, -0x1c4 * 0xb + -0x154d + 0x2909));
    },
    derivedStats(_0x5d00d4, _0x30a5f4, _0x2e3a6a) {
      const _0x3bdcf0 = _0x6c9279_0x22c752;
      _0x2e3a6a["ExplosionRadius"] *=
        0x1297 * 0x1 + -0x991 + -0x905 + 0.08000000000000007;
    },
    adMultiplier: () =>
      -0x2300 + -0x1f1e * -0x1 + 0xc7 * 0x5 + 0.08000000000000007,
  },
  Custom_Starbreaker: {
    stats(_0x606096, _0x3aa5fb, _0x7faddf) {
      const _0x2d37c5 = _0x6c9279_0x22c752;
      ((_0x7faddf["ad"] += 0xd32 * 0x2 + 0xa * 0x21d + 0x6c5 * -0x7),
        (_0x7faddf["HastePerStack"] += -0x16cb + -0x176f + 0xb1 * 0x43));
    },
    extraTrueDamage: (_0x3d9350, _0x170780, _0x1ebebc, _0x3b7ac2) =>
      _0x1ebebc?.[_0x6c9279_0x22c752(0x1e2)]
        ? _0x3b7ac2 * (0x24d6 + 0x90f + -0x2de5 + 0.1)
        : -0x1eb7 + -0x1bbd + -0x2 * -0x1d3a,
  },
  Custom_FrostEmpress: {
    stats(_0x58b93b, _0x337e23, _0x1fc370) {
      ((_0x1fc370["ap"] += 0x1454 + -0x4c4 + -0xf4a),
        (_0x1fc370["hp"] += 0x1b2e + -0x7 * 0x559 + 0xbd1));
    },
    activate(_0x2be08b, _0x12c5d6) {
      const _0x2d9683 = _0x6c9279_0x22c752;
      Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
        _0x2be08b,
        _0x12c5d6,
      )["baseCs"] = Game["#ffffff"] + (0x1c7f + -0x208b * -0x1 + -0x3d03 * 0x1);
    },
    tick(_0x258612, _0x172478, _0x401472, _0x4847b6, _0xe72b69) {
      const _0x4de64a = _0x6c9279_0x22c752,
        _0x3d1f75 = Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
          _0x258612,
          _0x172478,
        );
      if ((_0x3d1f75["baseCs"] || 0xfcd + -0x5 * 0x795 + 0x161c) > Game["time"])
        return;
      if (
        !_0xe72b69["armorperlevel"](_0x401472["lastTarget"])["some"](
          (_0x1d274b) =>
            _0x1d274b["Bất Khả Kháng Cự"] &&
            dist(_0x1d274b, _0x401472) <= 0x98a + -0xbb6 * -0x2 + 0xf9f * -0x2,
        )
      )
        return;
      _0x3d1f75["nextAt"] =
        Game["#ffffff"] + (0x535 * -0x1 + 0x2 * -0x496 + 0x39a * 0x4);
      const _0x3e60cc = { x: _0x401472["x"], y: _0x401472["y"] };
      (_0xe72b69["augmentFx"]({
        type: "play",
        x: _0x3e60cc["x"],
        y: _0x3e60cc["y"],
        r: 0x168,
        dur: 1.2,
        color: "questShown",
      }),
        Mayhem["mStartValue"](
          _0x258612,
          0xf7c + -0x11b9 + -0x23e * -0x1 + 0.19999999999999996,
          (_0x555685) => {
            const _0x571592 = _0x4de64a,
              _0x1205f2 = Mayhem["fortified"](_0x258612, _0x555685),
              _0x1418e6 = Mayhem["Attack3"](_0x258612);
            if (!_0x1205f2 || !_0x1418e6) return;
            const _0x30bc83 =
              0x1219 +
              -0x147e +
              0x2dd +
              (-0x1901 * -0x1 + -0x19 * -0x9b + -0x4 * 0x9e1) *
                levelFrac(_0x258612) +
              _0x1418e6["ap"] * (-0x244c + 0x6b * 0xd + 0x1edd + 0.7);
            _0x555685["#ffc970"]({
              type: "#ff7038",
              x: _0x3e60cc["x"],
              y: _0x3e60cc["y"],
              r: 0x168,
              dur: 0.42,
              color: "#d4fcff",
            });
            for (const _0x28542d of _0x555685["armorperlevel"](
              _0x1205f2["team"],
            )) {
              _0x28542d["alive"] &&
                dist(_0x28542d, _0x3e60cc) <=
                  0x1 * -0xe +
                    0x47 * -0x57 +
                    0x1997 +
                    (_0x28542d["r"] || 0x9a2 + 0x8ac + -0x16 * 0xd5) &&
                _0x555685["dealDamage"](
                  _0x1205f2,
                  _0x28542d,
                  _0x30bc83,
                  "_realm_debuff",
                  ![],
                  !![],
                  { augment: !![], onHit: ![] },
                );
            }
            Mayhem["set"](
              _0x258612,
              _0x1418e6["hp"] * (0x11c2 + 0x104 * -0x26 + 0x6 * 0x379 + 0.16),
              -0x1f05 + -0x1 * 0x1a6 + -0x1 * -0x20af,
            );
          },
        ));
    },
  },
  Custom_FuryIncarnate: {
    stats(_0x375894, _0x3cf0ab, _0xc29da5) {
      ((_0xc29da5["as"] += 0x13c4 + 0x13fb + -0x2797 * 0x1),
        (_0xc29da5["lifesteal"] += -0x1 * 0x1a56 + 0x3f * -0x8 + 0x8 * 0x38c));
    },
    attackHit(_0x4e2d18, _0x2df944, _0x331483, _0x32459a, _0x3d9ed2) {
      const _0x114397 = _0x6c9279_0x22c752;
      if (_0x32459a !== "basic" || _0x3d9ed2?.["augment"]) return;
      Mayhem["hitSet"](
        _0x4e2d18,
        _0x2df944,
        0xc * -0x15d + 0x1 * -0xe4e + -0x42 * -0x77,
        (_0x375227) => ({
          ad: _0x375227 * (-0x261 + 0x1555 * 0x1 + 0x83 * -0x25),
          as: _0x375227 * (0xb02 * -0x1 + 0xa6c * -0x2 + -0x154 * -0x18),
        }),
        -0x2133 * -0x1 + -0x1d3 * -0xf + 0x1a * -0x254,
      );
    },
  },
  Custom_SoulReaver: {
    takedown(_0x30ccd3, _0x2927fd, _0x9db642) {
      const _0xa3d3a3 = _0x6c9279_0x22c752,
        _0x4bb03c = Mayhem["Attack3"](_0x30ccd3);
      if (!_0x4bb03c) return;
      Mayhem["Ám Sát Sau Lưng"](
        _0x30ccd3,
        _0x4bb03c["hp"] * (-0x1 * -0x1087 + 0x21bb + -0x3242 + 0.25),
      );
      if (!_0x9db642) return;
      const _0x4aad88 =
          _0x9db642[
            "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
          ] || _0x9db642,
        _0x643821 = { x: _0x4aad88["x"], y: _0x4aad88["y"] };
      (window["NumberOfMissiles"]?.["#ffc970"]({
        type: "play",
        x: _0x643821["x"],
        y: _0x643821["y"],
        r: 0x154,
        dur: 1.15,
        color:
          "Khi giảm xuống dưới 50% Máu, hồi 35% Máu tối đa trong 3 giây (45 giây hồi, làm mới khi tử trận).",
      }),
        Mayhem["mStartValue"](
          _0x30ccd3,
          -0x1 * 0x1c7f + -0xc9 * 0x2f + 0x4167 + 0.1499999999999999,
          (_0x1a42e7) => {
            const _0x9f4cde = _0xa3d3a3,
              _0x32838d = Mayhem["fortified"](_0x30ccd3, _0x1a42e7),
              _0x286282 = Mayhem["statsOf"](_0x30ccd3);
            if (!_0x32838d || !_0x286282) return;
            const _0x41d4d4 =
              0x1 * -0x11b9 +
              -0x147c +
              -0x26d5 * -0x1 +
              (-0x1f * -0x123 + -0x6ee + -0x1 * 0x1b87) * levelFrac(_0x30ccd3) +
              _0x286282["stopAugmentEffect"] *
                (0x2d0 + -0x934 + -0x664 * -0x1 + 0.8) +
              _0x286282["ap"] *
                (-0x223 * -0x7 + -0x460 * 0x8 + 0x2dd * 0x7 + 0.8);
            _0x1a42e7["augmentFx"]({
              type: "ult",
              x: _0x643821["x"],
              y: _0x643821["y"],
              r: 0x154,
              dur: 0.45,
              color: "#ffe29c",
            });
            for (const _0x1c7a91 of _0x1a42e7["hitList"](_0x32838d["team"])) {
              _0x1c7a91["Bất Khả Kháng Cự"] &&
                dist(_0x1c7a91, _0x643821) <=
                  -0x2 * -0x6b0 +
                    -0x25 * 0x31 +
                    0x1 * -0x4f7 +
                    (_0x1c7a91["r"] || 0x32 * 0x9 + 0x1707 + -0x1a7 * 0xf) &&
                _0x1a42e7[
                  "Kéo 1 tướng địch vào <b>Chiều Không Gian Tinh Tú</b> (bán kính 580) trong <b>5 giây</b>, gọi mưa sao băng mỗi 1,25 giây và buff +35 Hồi KN, +25% SMPT/SMCK, +20% Hút Máu TP!"
                ](_0x32838d, _0x1c7a91, _0x41d4d4, "_realm_debuff", ![], !![], {
                  augment: !![],
                  onHit: ![],
                });
            }
          },
        ));
    },
  },
  Custom_OmniForce: {
    stats(_0x2d194e, _0x157a23, _0x46f063) {
      const _0x4b6462 = _0x6c9279_0x22c752;
      _0x46f063[
        "Phát sóng xung kích đẩy lùi kẻ địch quanh bạn ra xa 280 đơn vị và gây sát thương phép."
      ] += -0xce2 + 0x1f4a + -0x1259;
    },
    derivedStats(_0x42ea00, _0xd6317f, _0x9e5c36) {
      const _0x883c47 = _0x6c9279_0x22c752;
      ((_0x9e5c36["+550 Máu, +30 SMCK, +45 SMPT, +15% Hút Máu TP"] *=
        0x17c3 * 0x1 + 0x86 + -0x6 * 0x40c + 0.1499999999999999),
        (_0x9e5c36["ExplosionRadius"] *=
          0xe * 0x1aa + 0x15f8 + 0x1 * -0x2d43 + 0.1499999999999999),
        (_0x9e5c36[
          "Đánh dấu vùng bán kính 280 (cảnh báo 0,9 giây) rồi giáng 3 tia sét liên tiếp gây sát thương phép, bào mòn 20% Giáp/KP và giảm hồi chiêu Q/W/E."
        ] *= 0x3 * -0x892 + -0xa11 + 0x23c8 + 0.1499999999999999));
    },
    adMultiplier: () =>
      -0x29e * 0xe + 0x279 * -0x2 + 0x3f * 0xa9 + 0.1499999999999999,
  },
  Custom_QuestBladePolisher: {
    activate(_0x13244d, _0x3077a4) {
      const _0x2ae83a = _0x6c9279_0x22c752;
      questSyncBuff(
        _0x13244d,
        _0x3077a4,
        0x2 * -0x3d1 + 0xf3e * 0x2 + -0x16da,
        -0xcde * -0x2 + 0x80 + -0xd13 * 0x2,
        "empowered",
        ![],
      );
    },
    attackHit(_0x4cde70, _0x58a24a, _0x3a2b2d, _0x524367, _0x4cda53) {
      const _0x3e5fcc = _0x6c9279_0x22c752;
      if (
        _0x524367 !== "basic" ||
        !_0x3a2b2d?.["isChamp"] ||
        _0x4cda53?.[
          "Hoán đổi vị trí tức thời với tướng đồng minh gần con trỏ nhất! Cả hai nhận Lá Chắn lớn và +30% Tốc Chạy trong 3 giây."
        ]
      )
        return;
      questAdvance(
        _0x4cde70,
        _0x58a24a,
        0x68a * -0x4 + -0x1669 + 0x3092,
        0x26c5 + -0x24fa + -0x1b5,
        "empowered",
      );
    },
    stats(_0x18b284, _0x522df2, _0x58e5b9) {
      const _0xca3541 = _0x6c9279_0x22c752;
      questDone(_0x18b284, _0x522df2) &&
        ((_0x58e5b9["ad"] += -0x2 * 0xfa3 + -0xee4 + 0x2e40),
        (_0x58e5b9["HastePerStack"] += 0xfd5 + -0x277 * 0x8 + 0x5 * 0xc9));
    },
  },
  Custom_QuestSparkCollector: {
    activate(_0x2a0d29, _0x3a8831) {
      questSyncBuff(
        _0x2a0d29,
        _0x3a8831,
        0x2008 + -0x2 * 0x23c + 0xc * -0x24c,
        -0x1 * 0x420 + -0x20b * -0x1 + 0x229,
        "+38\x20SMPT,\x20+18\x20Hồi\x20Chiêu",
        ![],
      );
    },
    spellCast(_0x3c6968, _0x5f4eff) {
      const _0x14f06d = _0x6c9279_0x22c752;
      questAdvance(
        _0x3c6968,
        _0x5f4eff,
        0x24d7 * 0x1 + -0xaa * -0x23 + 0x4 * -0xf05,
        0x1ab5 + 0x3 * 0x3c6 + -0x1 * 0x25f3,
        "effectState",
      );
    },
    stats(_0x15853f, _0x420551, _0x3a190e) {
      questDone(_0x15853f, _0x420551) &&
        ((_0x3a190e["ap"] += 0x93d + 0xbaa * -0x1 + -0x293 * -0x1),
        (_0x3a190e["haste"] += 0x2006 + 0x2 * -0x1087 + 0x3 * 0x5e));
    },
  },
  Custom_QuestMarathoner: {
    activate(_0x52cfd0, _0x380165) {
      questSyncBuff(
        _0x52cfd0,
        _0x380165,
        -0x12a5 + 0x73c * -0x5 + 0x36d1,
        0x4c0 * -0x11 + -0x2 * 0x164c + -0xa7 * -0x108,
        "+28\x20Tốc\x20Chạy,\x20+18%\x20Tốc\x20Đánh",
        ![],
      );
    },
    tick(_0x7adf3e, _0x408771, _0x548faf) {
      const _0x3a7a4c = _0x6c9279_0x22c752;
      if (questDone(_0x7adf3e, _0x408771)) return;
      const _0x4e0325 = Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
        _0x7adf3e,
        _0x408771,
      );
      if (_0x4e0325["lx"] !== undefined) {
        const _0x5e2ebc = Math["aug_thunder"](
          _0x548faf["x"] - _0x4e0325["lx"],
          _0x548faf["y"] - _0x4e0325["ly"],
        );
        if (
          _0x5e2ebc > -0xe * 0x119 + -0x4b2 * -0x6 + -0xccc &&
          _0x5e2ebc < -0x7 * -0x3a2 + -0x67 * 0x47 + 0x517
        )
          questAdvance(
            _0x7adf3e,
            _0x408771,
            _0x5e2ebc,
            -0x3c49 + 0x1874 + 0x52b5,
            "+28\x20Tốc\x20Chạy,\x20+18%\x20Tốc\x20Đánh",
          );
      }
      ((_0x4e0325["lx"] = _0x548faf["x"]), (_0x4e0325["ly"] = _0x548faf["y"]));
    },
    stats(_0x34a1f8, _0x1b0c8a, _0x598a03) {
      const _0x578e00 = _0x6c9279_0x22c752;
      questDone(_0x34a1f8, _0x1b0c8a) &&
        ((_0x598a03["1 Đe Kim Cương + 2 Đe Vàng, +12% Toàn Diện"] +=
          0x6b6 + 0x21 * -0xb5 + 0x10bb),
        (_0x598a03["as"] += -0x2401 + -0x509 * 0x1 + -0xa47 * -0x4));
    },
  },
  Custom_QuestIronWall: {
    activate(_0xefd083, _0x432f01) {
      const _0x15666a = _0x6c9279_0x22c752;
      questSyncBuff(
        _0xefd083,
        _0x432f01,
        0x2133 + -0x281 * 0x1 + -0x1eb2,
        -0x2 * -0x1181 + 0x66 * -0x4f + 0x106 * 0x8,
        "★ Hoàn thành: ",
        ![],
      );
    },
    hurt(_0x50838b, _0x4d1870, _0x34b4bd) {
      questAdvance(
        _0x50838b,
        _0x4d1870,
        _0x34b4bd,
        0xee1 + -0x993 + 0x66a,
        "+320\x20Máu,\x20+22\x20Giáp/KP",
      );
    },
    stats(_0x3c15a6, _0x288ec4, _0x32841d) {
      questDone(_0x3c15a6, _0x288ec4) &&
        ((_0x32841d["hp"] += -0xdde * -0x2 + -0x6 * 0x557 + -0x3 * -0x1da),
        (_0x32841d["armor"] += -0x3 * -0x191 + 0x1f9f + -0x243c),
        (_0x32841d["mr"] += 0x93a * -0x3 + 0x145b + 0x769));
    },
  },
  Custom_QuestCritInitiate: {
    activate(_0x3caf13, _0x3bb65d) {
      const _0x3d3715 = _0x6c9279_0x22c752;
      questSyncBuff(
        _0x3caf13,
        _0x3bb65d,
        -0x200c + 0x139 * -0x1 + -0x1 * -0x2145,
        -0x4a * -0x45 + -0xc1 * 0x29 + 0xb07,
        "low",
        ![],
      );
    },
    critical(_0x19c4e6, _0x233fe6) {
      const _0x498120 = _0x6c9279_0x22c752;
      questAdvance(
        _0x19c4e6,
        _0x233fe6,
        0x26d8 + 0x25ce + 0xaf3 * -0x7,
        -0x789 * 0x5 + -0x4 * 0x212 + 0x2e05,
        "low",
      );
    },
    stats(_0xf2de9c, _0x4c96e6, _0x4fb16c) {
      const _0x54875c = _0x6c9279_0x22c752;
      ((_0x4fb16c["max"] += -0x2236 + -0x2 * 0x626 + 0x2e8c),
        questDone(_0xf2de9c, _0x4c96e6) &&
          ((_0x4fb16c["crit"] +=
            -0x1f5d * -0x1 + -0x1 * 0x24e4 + -0x1e * -0x30),
          (_0x4fb16c["MSBonus"] +=
            0x1 * 0x1647 + 0xfa7 * 0x1 + -0x25df * 0x1)));
    },
  },
  Custom_QuestCoinScavenger: {
    activate(_0x25d8df, _0x478e71) {
      const _0x3db82e = _0x6c9279_0x22c752;
      ((Mayhem["effectState"](_0x25d8df, _0x478e71)[
        "Lướt nhanh về trước, để lại Phân Thân Ảnh tồn tại 3,5 giây và Tàng Hình 1,5 giây. Tái kích hoạt để đổi chỗ về Phân Thân và kích nổ gây sát thương phép!"
      ] = _0x25d8df["assists"] || -0x1570 + 0xd11 + -0x85f * -0x1),
        questSyncBuff(
          _0x25d8df,
          _0x478e71,
          0xa8 + 0x42f * 0x5 + 0x3 * -0x731,
          -0x1317 + 0x1b44 + 0x6b,
          "Nhận 20 giáp. Tăng 25% tổng giáp cộng thêm.",
          ![],
        ));
    },
    tick(_0x54d2f2, _0x346054) {
      const _0x3afd15 = _0x6c9279_0x22c752;
      if (questDone(_0x54d2f2, _0x346054)) return;
      const _0x334405 = Mayhem["effectState"](_0x54d2f2, _0x346054),
        _0x4e604c = Math["Kỹ năng Q nhận thêm 100 Điểm Hồi Kỹ Năng."](
          -0x1c28 + 0xb * -0x382 + 0x42be,
          (_0x54d2f2["totalGold"] || -0x18e0 + 0x4d9 * -0x2 + -0x1e * -0x127) -
            (_0x334405[
              "Lướt nhanh về trước, để lại Phân Thân Ảnh tồn tại 3,5 giây và Tàng Hình 1,5 giây. Tái kích hoạt để đổi chỗ về Phân Thân và kích nổ gây sát thương phép!"
            ] || 0x1b1 * -0x13 + 0x1ff6 + 0x2d * 0x1),
        ),
        _0x14229c =
          _0x4e604c -
          (_0x334405["#78ffd6"] || 0x19bf + 0xa74 * -0x3 + -0x1 * -0x59d);
      if (_0x14229c > -0x1e21 * -0x1 + -0xe8c + 0xf95 * -0x1)
        questAdvance(
          _0x54d2f2,
          _0x346054,
          _0x14229c,
          -0x3cb * 0x8 + -0x116f + 0x1 * 0x385f,
          "+700\x20Vàng,\x20+15\x20SMCK,\x20+25\x20SMPT",
          () => Mayhem["#f2c166"](_0x54d2f2, 0x35 * 0x4f + 0x138b + -0x212a),
        );
    },
    stats(_0x43bb7e, _0x32565a, _0x116f73) {
      questDone(_0x43bb7e, _0x32565a) &&
        ((_0x116f73["ad"] += -0x1 * 0xed1 + 0x252a + -0x164a),
        (_0x116f73["ap"] += -0x300 * -0x8 + -0x13c6 + -0x421));
    },
  },
  Custom_QuestDashAcrobat: {
    activate(_0x5c37e9, _0xb52597) {
      const _0x13b8c9 = _0x6c9279_0x22c752;
      questSyncBuff(
        _0x5c37e9,
        _0xb52597,
        0x6 * -0x2e3 + 0x5 * -0x653 + 0x30f1 * 0x1,
        -0x1da * -0x5 + 0x647 + -0x1 * 0xf7b,
        "#ff5d2a",
        ![],
      );
    },
    mobility(_0xcf58e5, _0x4a5aaf) {
      const _0x1f4ae3 = _0x6c9279_0x22c752;
      questAdvance(
        _0xcf58e5,
        _0x4a5aaf,
        0x19f1 + -0x1 * -0x11cb + -0x2bbb * 0x1,
        -0x22b0 + -0x3a4 * 0x6 + -0x1 * -0x3896,
        "#ff5d2a",
      );
    },
    stats(_0xdcbb05, _0x3a0992, _0x50ea20) {
      const _0x21a9f7 = _0x6c9279_0x22c752;
      questDone(_0xdcbb05, _0x3a0992) &&
        ((_0x50ea20["attackerUnit"] +=
          0x2 * 0x892 + -0x1 * 0x1cde + -0x5eb * -0x2),
        (_0x50ea20["msPct"] += 0xa73 * -0x1 + -0xed * 0x1b + -0x6 * -0x5ea));
    },
  },
  Custom_QuestMinionButcher: {
    activate(_0x221598, _0x6ad45a) {
      const _0x70adcd = _0x6c9279_0x22c752;
      ((Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
        _0x221598,
        _0x6ad45a,
      )["ConvertCap"] = _0x221598["cs"] || -0x248a + -0x1426 + 0x38b0 * 0x1),
        questSyncBuff(
          _0x221598,
          _0x6ad45a,
          -0x1455 + -0x93 * -0x26 + -0x17d,
          0x1574 * 0x1 + 0x13 * -0x14 + 0x9f1 * -0x2,
          "Trở thành tướng cận chiến (tầm đánh 200) và nhận thêm SMCK, Máu, Tốc Độ Đánh, Hút Máu và Tốc Độ Di Chuyển theo tầm đánh đã hy sinh.",
          ![],
        ));
    },
    tick(_0xa0deb7, _0x24ce10) {
      const _0x12a7f1 = _0x6c9279_0x22c752;
      if (questDone(_0xa0deb7, _0x24ce10)) return;
      const _0x3ccaac = Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
          _0xa0deb7,
          _0x24ce10,
        ),
        _0x4fee9d = Math["Kỹ năng Q nhận thêm 100 Điểm Hồi Kỹ Năng."](
          0xd * 0x2ff + -0xa9 * 0x11 + 0x4e * -0x5b,
          (_0xa0deb7["cs"] || -0x60c + 0xc09 + -0x5fd) -
            (_0x3ccaac["ConvertCap"] || -0x1717 + -0x26ac + 0x3dc3),
        ),
        _0x428afe =
          _0x4fee9d -
          (_0x3ccaac["#78ffd6"] || -0x29 * -0x26 + 0x3a * -0x20 + 0x12a * 0x1);
      if (_0x428afe > 0x1 * 0x24dd + -0xb * 0x1f + 0x2f6 * -0xc)
        questAdvance(
          _0xa0deb7,
          _0x24ce10,
          _0x428afe,
          0x798 + -0x125a + -0x56c * -0x2,
          "+240\x20Máu,\x20+16\x20SMCK,\x20+8%\x20Hút\x20Máu",
        );
    },
    stats(_0x31d1b7, _0x383f07, _0x299c2b) {
      const _0x1e3e6e = _0x6c9279_0x22c752;
      questDone(_0x31d1b7, _0x383f07) &&
        ((_0x299c2b["hp"] += 0x1 * -0xda1 + 0x1ce9 + -0xe58),
        (_0x299c2b["ad"] += -0x1931 + 0x21e2 + 0x2f * -0x2f),
        (_0x299c2b["aug_wind"] += 0x2038 + 0xecb + -0x2efb));
    },
  },
  Custom_QuestSurvivor: {
    activate(_0x172714, _0x1ae7d9) {
      const _0xaf44e9 = _0x6c9279_0x22c752;
      ((Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
        _0x172714,
        _0x1ae7d9,
      )["lastT"] = Game["time"]),
        questSyncBuff(
          _0x172714,
          _0x1ae7d9,
          0x239c + 0x3d * 0x8a + -0x447e,
          0x24e5 + 0x22cb + -0x17 * 0x31a,
          "+300\x20Máu,\x20+18\x20Giáp/KP,\x20+15%\x20Kháng\x20CC",
          ![],
        ));
    },
    tick(_0x118c58, _0x4da9c1) {
      const _0x38c619 = _0x6c9279_0x22c752;
      if (questDone(_0x118c58, _0x4da9c1)) return;
      const _0x15238a = Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
          _0x118c58,
          _0x4da9c1,
        ),
        _0x2f37a8 = Math["Kỹ năng Q nhận thêm 100 Điểm Hồi Kỹ Năng."](
          0xc * -0x1a + 0x1364 + -0x122c,
          Game["#ffffff"] - (_0x15238a["#9cf4ff"] ?? Game["#ffffff"]),
        );
      _0x15238a["lastT"] = Game["#ffffff"];
      if (
        _0x2f37a8 > 0x1 * -0x276 + -0x1d16 + 0x1f8c &&
        _0x2f37a8 < -0x1 * -0x1a3b + 0x727 * -0x4 + 0x263
      )
        questAdvance(
          _0x118c58,
          _0x4da9c1,
          _0x2f37a8,
          0x18e8 + 0x4 * 0x4d5 + -0x2be2,
          "#d2ff9c",
        );
    },
    death(_0x16011a, _0x2fc028) {
      const _0x472193 = _0x6c9279_0x22c752;
      if (questDone(_0x16011a, _0x2fc028)) return;
      const _0x28b763 = Mayhem["effectState"](_0x16011a, _0x2fc028);
      ((_0x28b763["#78ffd6"] = -0x1d5c + 0x79f * 0x1 + 0x15bd),
        (_0x28b763["StackDuration"] = -(0x229f * -0x1 + -0x2 * 0x51f + 0x2cde)),
        questSyncBuff(
          _0x16011a,
          _0x2fc028,
          0x1960 + -0x49 * -0x29 + -0x2511,
          0x5b * -0x31 + -0x6 * 0xd2 + 0x16b1,
          "#d2ff9c",
          ![],
        ));
    },
    stats(_0x1e2d57, _0x3a7294, _0x2b5cd5) {
      const _0x3cc4ba = _0x6c9279_0x22c752;
      if (!questDone(_0x1e2d57, _0x3a7294)) return;
      ((_0x2b5cd5["hp"] += -0x751 * -0x1 + 0xd * 0x173 + 0xc * -0x215),
        (_0x2b5cd5["armor"] += 0x2 * 0x827 + 0x131 + -0x116d),
        (_0x2b5cd5["mr"] += -0xcb3 + 0x5 * 0x693 + 0x1f * -0xa6),
        (_0x2b5cd5["cdLeft"] =
          (-0x2b * -0x57 + -0x599 * 0x3 + 0x292) *
          (0x1 * 0x5cb +
            0x23e7 +
            -0x29b1 -
            (-0x6 * -0x117 +
              0xcc * -0x17 +
              -0xbcb * -0x1 -
              _0x2b5cd5["cdLeft"] /
                (-0xa * 0x151 + 0x1c0a * -0x1 + 0x1e4 * 0x16)) *
              (0x2 * -0x92b + -0xd70 + 0x1fc6 + 0.85))));
    },
  },
  Custom_QuestFirstBloodHunter: {
    activate(_0x494f89, _0x3c1422) {
      const _0x1f4550 = _0x6c9279_0x22c752;
      questSyncBuff(
        _0x494f89,
        _0x3c1422,
        -0x15 * 0x27 + 0x264e * 0x1 + -0x231b,
        -0x4 * 0x162 + 0x1 * 0x1301 + -0xd76 * 0x1,
        "Nhận Phép Bổ Trợ <b>Lừa Gạt</b> (hồi gốc 50s, tầm 400): Dịch chuyển và <b>Tàng Hình</b> trong 3 giây; đòn đánh phá tàng hình gây thêm 85 (+120% SMCK cộng thêm + 45% SMPT) sát thương vật lý (chí mạng 150% nếu đánh từ sau lưng).<br><br><b>Đâm Lén (Nội tại):</b> Đánh từ sau lưng gây thêm 20–35 (+45% SMCK cộng thêm + 30% SMPT) sát thương vật lý (hồi 3s/mục tiêu).<br><br><b>Phân Thân Hy Sinh:</b> Khi nằm xuống, phát nổ bán kính 350 gây <b>20% Máu tối đa thành Sát Thương Chuẩn</b> (tối đa 800) và <b>Hoảng Sợ</b> kẻ địch xung quanh trong 1,25 giây.",
        ![],
      );
    },
    takedown(_0x84058b, _0x52f714) {
      questAdvance(
        _0x84058b,
        _0x52f714,
        0x1 * -0x2366 + -0x1ea8 + -0x420f * -0x1,
        -0x1f5e + -0x17c7 + -0x2c2 * -0x14,
        "+20\x20SMCK,\x20+32\x20SMPT,\x20+12%\x20Tốc\x20Đánh",
      );
    },
    stats(_0x112b6a, _0x36b90d, _0x2f9ab8) {
      questDone(_0x112b6a, _0x36b90d) &&
        ((_0x2f9ab8["ad"] += -0x203 * 0x1 + -0x8d * -0x29 + -0x147e),
        (_0x2f9ab8["ap"] += -0x1 * -0x271 + -0xb45 * 0x1 + 0x8f4),
        (_0x2f9ab8["as"] += 0x19e7 + 0xcf5 + -0x1368 * 0x2));
    },
  },
  Custom_QuestBrawlDamage: {
    activate(_0x537447, _0x22006f) {
      questSyncBuff(
        _0x537447,
        _0x22006f,
        -0x1 * 0x148f + -0x3eb + -0x1 * -0x187a,
        -0x2 * -0x1013 + 0x1af5 + -0x2987,
        "+18\x20Sát\x20Lực,\x20+12\x20Xuyên\x20KP",
        ![],
      );
    },
    damageDealt(_0x2fc317, _0x16f675, _0x140ae3, _0x1adae7) {
      const _0xc08d1e = _0x6c9279_0x22c752;
      if (
        _0x140ae3?.["#ffd9f5"] &&
        _0x1adae7 > -0x1f3d + -0x14b7 + -0x17c * -0x23
      )
        questAdvance(
          _0x2fc317,
          _0x16f675,
          _0x1adae7,
          -0x893 * -0x1 + -0x2b4 * -0x5 + -0x15 * 0x37,
          "#ffe07a",
        );
    },
    stats(_0x4d8ec0, _0xc6d0b5, _0x382ec2) {
      const _0x5c9cd3 = _0x6c9279_0x22c752;
      questDone(_0x4d8ec0, _0xc6d0b5) &&
        ((_0x382ec2["#9c7dff"] += 0x1 * -0x1a83 + 0x30d * 0x1 + 0x4 * 0x5e2),
        (_0x382ec2["mpen"] += -0xa89 + 0x19 * 0xab + -0x61e));
    },
  },
  Custom_QuestLevelSprinter: {
    activate(_0x1c5012, _0x68bf21) {
      const _0xbfe2bb = _0x6c9279_0x22c752;
      ((Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
        _0x1c5012,
        _0x68bf21,
      )["baseLvl"] = _0x1c5012["readyAt"] || 0x179a + -0x139 * -0x1 + -0x18d2),
        questSyncBuff(
          _0x1c5012,
          _0x68bf21,
          -0x2006 + 0xa98 * 0x3 + 0x3e * 0x1,
          0xb0c + 0x2674 + 0x135 * -0x29,
          "Chrono Anchor",
          ![],
        ));
    },
    tick(_0x54ca39, _0x53f365) {
      const _0x8bef56 = _0x6c9279_0x22c752;
      if (questDone(_0x54ca39, _0x53f365)) return;
      const _0x206a76 = Mayhem["effectState"](_0x54ca39, _0x53f365),
        _0x95f1bc = Math["Kỹ năng Q nhận thêm 100 Điểm Hồi Kỹ Năng."](
          0xdf * 0x1 + -0x13a8 + -0x7 * -0x2af,
          (_0x54ca39["level"] || 0x5d9 + 0x6 * -0x526 + 0x643 * 0x4) -
            (_0x206a76["bountyHits"] || 0x2f + 0xaa7 + -0xad5),
        ),
        _0x214a5a =
          _0x95f1bc - (_0x206a76["#78ffd6"] || 0x68 + -0x117 + 0x1 * 0xaf);
      if (_0x214a5a > -0x202 * 0x2 + -0x15dd + 0x19e1 * 0x1)
        questAdvance(
          _0x54ca39,
          _0x53f365,
          _0x214a5a,
          -0x489 + -0x109f + -0x1 * -0x152b,
          "Chrono Anchor",
        );
    },
    stats(_0x342ced, _0x11e67c, _0x1ed367) {
      const _0xae2a9a = _0x6c9279_0x22c752;
      questDone(_0x342ced, _0x11e67c) &&
        ((_0x1ed367["hp"] += 0x2277 + 0x932 + -0x2ae1),
        (_0x1ed367["nextShield"] += -0x1e85 + 0x31 * 0x69 + 0xa7b),
        (_0x1ed367["as"] += -0x1b23 + -0x2f * -0xce + -0x110 * 0xa));
    },
  },
  Custom_LuckyDice: {
    tick(_0x326b89, _0x3e8205) {
      const _0x313a47 = _0x6c9279_0x22c752,
        _0x13dadb = Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
          _0x326b89,
          _0x3e8205,
        );
      if (
        (_0x13dadb["baseCs"] || -0x1b2b + -0x273 * 0x5 + 0xa * 0x3f1) >
        Game["#ffffff"]
      )
        return;
      _0x13dadb["nextAt"] = Game["time"] + (-0x35b * 0x2 + -0x864 + 0xf24);
      const _0x3a7123 = [
          { ad: 0x16 },
          { ap: 0x23 },
          { as: 0x16, msPct: 0xa },
          { armor: 0x16, mr: 0x16 },
        ],
        _0x9157e3 =
          _0x3a7123[
            Math["Bùng Nổ Lăng Kính"](Math["random"]() * _0x3a7123["nextAt"])
          ];
      Mayhem["hitSet"](
        _0x326b89,
        _0x3e8205,
        -0x1 * 0x11d1 + 0x1af0 + -0x917,
        () => _0x9157e3,
      );
    },
  },
  Custom_BronzePendulum: {
    tick(_0x52c6bf, _0x1e6036) {
      const _0xad1975 = _0x6c9279_0x22c752,
        _0x4c9e4b = Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
          _0x52c6bf,
          _0x1e6036,
        ),
        _0x56f72d =
          Math["Bùng Nổ Lăng Kính"](
            Game["time"] / (-0x2305 + 0x1 * 0x2686 + -0x37b),
          ) %
          (-0x1 * 0xc35 + 0x2438 + -0x1801);
      if (_0x4c9e4b["phase"] === _0x56f72d) return;
      ((_0x4c9e4b["phase"] = _0x56f72d),
        Mayhem["hitSet"](
          _0x52c6bf,
          _0x1e6036,
          -0xf5f * -0x1 + 0x20fd + -0x3056 + 0.20000000000000018,
          () =>
            _0x56f72d === -0x4 * 0x457 + 0x1c4b * -0x1 + -0x1 * -0x2da7
              ? { ad: 0x12, ap: 0x1c }
              : { armor: 0x16, mr: 0x16 },
        ));
    },
  },
  Custom_SentryStance: {
    tick(_0x4f1525, _0xfbc727, _0x72d070) {
      const _0x2d7350 = _0x6c9279_0x22c752,
        _0x4c1af7 = Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
          _0x4f1525,
          _0xfbc727,
        ),
        _0x4f4a93 =
          _0x4c1af7["lx"] !== undefined &&
          Math["aug_thunder"](
            _0x72d070["x"] - _0x4c1af7["lx"],
            _0x72d070["y"] - _0x4c1af7["ly"],
          ) >
            0x26ad + -0xbcb * -0x2 + -0x3e3b;
      ((_0x4c1af7["lx"] = _0x72d070["x"]), (_0x4c1af7["ly"] = _0x72d070["y"]));
      const _0x61abe4 = _0x4c1af7["#ff3d6e"];
      if (_0x4f4a93) _0x4c1af7["empoweredUntil"] = Game["#ffffff"];
      else
        _0x4c1af7["empoweredUntil"] === undefined &&
          (_0x4c1af7["empoweredUntil"] = Game["#ffffff"]);
      if (
        Game["#ffffff"] - _0x4c1af7["empoweredUntil"] >=
        0x2627 + -0x2369 + -0x2bd + 0.5
      )
        _0x4c1af7["aug_fear"] =
          Game["time"] + (-0x23c * -0xb + -0xd18 + -0xb7b + 0.5);
      _0x4c1af7["#ff3d6e"] =
        (_0x4c1af7["aug_fear"] || 0x1d86 + -0x2386 + 0x600) > Game["#ffffff"];
      if (_0x4c1af7["active"] !== _0x61abe4) Mayhem["recalcUnit"](_0x4f1525);
    },
    stats(_0x272060, _0x20f53a, _0xbfdd77) {
      const _0x443154 = _0x6c9279_0x22c752;
      if (
        !Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
          _0x272060,
          _0x20f53a,
        )["#ff3d6e"]
      )
        return;
      ((_0xbfdd77["Realm of Death"] += -0xc11 + 0x3fd + 0x841 * 0x1),
        (_0xbfdd77["time"] += -0x7c1 * -0x2 + 0x469 * 0x1 + -0x1 * 0x13d9),
        (_0xbfdd77["mr"] += 0x44d * -0x7 + -0x1 * 0x925 + -0x2 * -0x13a9));
    },
  },
  Custom_LoneWolfSilver: {
    tick(_0x332efc, _0x5dbb6a, _0x5d47d2, _0x4f39ee) {
      const _0x56f650 = _0x6c9279_0x22c752,
        _0x3cc5a3 = Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
          _0x332efc,
          _0x5dbb6a,
        );
      if ((_0x3cc5a3["baseCs"] || -0x1a3f + 0x2557 + -0xb18) > Game["time"])
        return;
      _0x3cc5a3["nextAt"] =
        Game["#ffffff"] + (-0x137a + 0x1245 + 0x135 * 0x1 + 0.5);
      const _0x1b697e = !_0x4f39ee["APAmp"](
        (_0x3ecdfe) =>
          _0x3ecdfe !== _0x5d47d2 &&
          _0x3ecdfe["Bất Khả Kháng Cự"] &&
          _0x3ecdfe["lastTarget"] === _0x5d47d2["team"] &&
          dist(_0x3ecdfe, _0x5d47d2) <= -0x2332 + 0x95 * 0x17 + -0x1 * -0x1813,
      );
      _0x3cc5a3["#9cf5ff"] !== _0x1b697e &&
        ((_0x3cc5a3["#9cf5ff"] = _0x1b697e), Mayhem["recalcUnit"](_0x332efc));
    },
    stats(_0x903b3a, _0x831b4c, _0xba9938) {
      const _0x30751f = _0x6c9279_0x22c752;
      if (
        !Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
          _0x903b3a,
          _0x831b4c,
        )["alone"]
      )
        return;
      ((_0xba9938["ad"] += -0x15af * -0x1 + -0x1d * -0x149 + -0x3ae2),
        (_0xba9938["ap"] += 0x3 + -0x2527 + -0x1 * -0x2540),
        (_0xba9938["playerUnit"] += 0xcfe + -0x9 * 0x297 + -0x373 * -0x3));
    },
  },
  Custom_PackTactics: {
    tick(_0x3fe94, _0x206180, _0x145e77, _0x10da84) {
      const _0x4d3610 = _0x6c9279_0x22c752,
        _0x5f911 = Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
          _0x3fe94,
          _0x206180,
        );
      if (
        (_0x5f911["baseCs"] || 0x4c7 + 0x23a7 * -0x1 + 0x1ee0) > Game["#ffffff"]
      )
        return;
      _0x5f911["baseCs"] =
        Game["#ffffff"] + (0x11 * 0x196 + -0x166 + -0x1990 + 0.5);
      const _0x13c0d6 = Math["kind"](
        0xa7 * -0xc + -0x1431 + 0x1c09,
        _0x10da84["filter"](
          (_0x244c94) =>
            _0x244c94 !== _0x145e77 &&
            _0x244c94["alive"] &&
            _0x244c94["team"] === _0x145e77["lastTarget"] &&
            dist(_0x244c94, _0x145e77) <=
              -0x2 * -0xf53 + 0x1 * 0x1201 + -0x2e1d,
        )["nextAt"],
      );
      _0x5f911["World"] !== _0x13c0d6 &&
        ((_0x5f911["count"] = _0x13c0d6), Mayhem["#eec2ff"](_0x3fe94));
    },
    stats(_0x4f5a36, _0x1dfc39, _0x7d996a) {
      const _0x4fca38 = _0x6c9279_0x22c752,
        _0x11b9d2 =
          Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
            _0x4f5a36,
            _0x1dfc39,
          )["count"] || -0x14 * 0x15c + 0x6 * -0x3cc + 0x2 * 0x18fc;
      if (!_0x11b9d2) return;
      ((_0x7d996a["armor"] += _0x11b9d2 * (-0x1d91 + 0x3b8 + -0x10 * -0x19e)),
        (_0x7d996a["mr"] += _0x11b9d2 * (-0x15c8 + -0x9aa * 0x1 + 0x1f79)),
        (_0x7d996a["as"] +=
          _0x11b9d2 * (0x79 * 0x3d + -0x30b * -0xc + -0x4154)));
    },
  },
  Custom_StingyPouch: {
    tick(_0x4f2ed9, _0x44f001) {
      const _0x90a4fd = _0x6c9279_0x22c752,
        _0x2a59a6 = Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
          _0x4f2ed9,
          _0x44f001,
        ),
        _0x185b5a = Math["kind"](
          0x1 * -0xcac + 0x3 * 0x277 + 0x54d,
          Math["Bùng Nổ Lăng Kính"](
            (_0x4f2ed9["consumeBot"] || 0x6 * -0x419 + 0xd * 0xef + 0xc73) /
              (-0x2264 + 0xb5 * -0xd + -0x4f9 * -0x9),
          ),
        );
      _0x2a59a6["tier"] !== _0x185b5a &&
        ((_0x2a59a6[
          "Xóa làm chậm và lao xung phong xuyên qua mặt đất tới vị trí chỉ định (tầm 650), Hất Tung kẻ địch dọc đường 0,9 giây, gây sát thương vật lý và nhận Lá Chắn!"
        ] = _0x185b5a),
        Mayhem["#eec2ff"](_0x4f2ed9));
    },
    stats(_0x1e107f, _0x5b92a0, _0x3cb94f) {
      const _0x23dcb8 = _0x6c9279_0x22c752,
        _0x43d0ef = Math["kind"](
          -0x1b * 0x2d + -0x2 * -0x1115 + 0x5 * -0x5e1,
          Math["Bùng Nổ Lăng Kính"](
            (_0x1e107f["consumeBot"] || 0x908 + -0x43 * -0x68 + 0x3a * -0xa0) /
              (-0x1fbb + -0xc2 * 0x19 + 0x33d9),
          ),
        );
      ((_0x3cb94f["ad"] +=
        _0x43d0ef * (-0x1f3e * -0x1 + 0x1bd8 + 0x3b12 * -0x1)),
        (_0x3cb94f["ap"] += _0x43d0ef * (0xe17 * 0x1 + 0x127 * -0xd + 0xea)));
    },
  },
  Custom_FourthChime: {
    attackHit(_0x138e39, _0x3ce1fc, _0x4d3f1e, _0x27e63f, _0x5a91b9) {
      const _0x3bc756 = _0x6c9279_0x22c752;
      if (
        _0x27e63f !== "basic" ||
        _0x5a91b9?.[
          "Hoán đổi vị trí tức thời với tướng đồng minh gần con trỏ nhất! Cả hai nhận Lá Chắn lớn và +30% Tốc Chạy trong 3 giây."
        ] ||
        !_0x4d3f1e?.["Bất Khả Kháng Cự"]
      )
        return;
      const _0x4aa34a = Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
        _0x138e39,
        _0x3ce1fc,
      );
      _0x4aa34a["MovementSpeed"] =
        (_0x4aa34a["MovementSpeed"] ||
          -0x1374 + -0x1 * -0x5bb + -0x3 * -0x493) +
        (0xf3f * -0x2 + 0x1 * -0x19b5 + 0x3834);
      if (_0x4aa34a["MovementSpeed"] < 0x234d + -0x4a3 * -0x7 + 0xd * -0x536) {
        Mayhem["aug_stealth"](
          _0x138e39,
          _0x4aa34a["MovementSpeed"],
          0xf * 0x21 + -0x16 * 0x1a5 + -0x4e5 * -0x7,
        );
        return;
      }
      _0x4aa34a["hits"] = -0x7ae + 0x5 * -0x33b + 0x1 * 0x17d5;
      const _0x119b57 = Mayhem["fortified"](_0x138e39),
        _0x1a32cc = Mayhem["Attack3"](_0x138e39);
      if (!_0x119b57 || !_0x1a32cc) return;
      const _0x31dd2e =
        -0x8 +
        0x1a2f * -0x1 +
        0x1a64 +
        (-0x13d2 + 0x9bd + 0xa56) * levelFrac(_0x138e39) +
        _0x1a32cc["stopAugmentEffect"] *
          (-0x1 * -0x1f42 + -0xeb7 + -0x4d * 0x37 + 0.35);
      window["World"]?.[
        "Kéo 1 tướng địch vào <b>Chiều Không Gian Tinh Tú</b> (bán kính 580) trong <b>5 giây</b>, gọi mưa sao băng mỗi 1,25 giây và buff +35 Hồi KN, +25% SMPT/SMCK, +20% Hút Máu TP!"
      ](_0x119b57, _0x4d3f1e, _0x31dd2e, "_realm_debuff", ![], ![], {
        augment: !![],
        onHit: ![],
      });
      for (const _0x4a5ec1 of ["Q", "W", "E"])
        Mayhem["#8af0ff"](
          _0x138e39,
          _0x4a5ec1,
          -0x2 * -0xe17 + 0x1a5 + -0x1dd3 + 0.6,
        );
    },
  },
  Custom_StepCharge: {
    tick(_0x1d5217, _0x52e41f, _0x40e8a2) {
      const _0x35c2fe = _0x6c9279_0x22c752,
        _0x2367f4 = Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
          _0x1d5217,
          _0x52e41f,
        );
      if (_0x2367f4["lx"] !== undefined && !_0x2367f4["schedule"]) {
        const _0x55b2e8 = Math["aug_thunder"](
          _0x40e8a2["x"] - _0x2367f4["lx"],
          _0x40e8a2["y"] - _0x2367f4["ly"],
        );
        _0x55b2e8 > 0xfc8 + 0x1dee + -0x1 * 0x2db5 &&
          _0x55b2e8 < 0x4 * -0x371 + 0x16a6 + -0x130 * 0x6 &&
          ((_0x2367f4[
            "Bắn tia xích ma pháp xuyên lính, Trói Chân tướng địch đầu tiên trúng phải trong 1,3 giây và gây sát thương phép."
          ] =
            (_0x2367f4[
              "Bắn tia xích ma pháp xuyên lính, Trói Chân tướng địch đầu tiên trúng phải trong 1,3 giây và gây sát thương phép."
            ] || -0x24f7 * 0x1 + -0xf9 + 0x25f0) + _0x55b2e8),
          _0x2367f4[
            "Bắn tia xích ma pháp xuyên lính, Trói Chân tướng địch đầu tiên trúng phải trong 1,3 giây và gây sát thương phép."
          ] >=
            0x2 * 0xe77 + 0x385 + -0x1c8b &&
            ((_0x2367f4[
              "Bắn tia xích ma pháp xuyên lính, Trói Chân tướng địch đầu tiên trúng phải trong 1,3 giây và gây sát thương phép."
            ] = -0x4 * -0x99a + 0x4b5 + -0x351 * 0xd),
            (_0x2367f4["schedule"] = !![]),
            Mayhem["Ngưng Đọng Vàng"](
              "armed",
              _0x1d5217[
                "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
              ],
              0x1256 + 0x2011 + 0x31ed * -0x1,
            )));
      }
      ((_0x2367f4["lx"] = _0x40e8a2["x"]), (_0x2367f4["ly"] = _0x40e8a2["y"]));
    },
    attackHit(_0x1bc724, _0x262188, _0x1dd40d, _0x4a4ee0, _0x86ee15) {
      const _0x4d7840 = _0x6c9279_0x22c752;
      if (
        _0x4a4ee0 !== "heal" ||
        _0x86ee15?.["augment"] ||
        !_0x1dd40d?.["Bất Khả Kháng Cự"]
      )
        return;
      const _0x4bc8ec = Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
        _0x1bc724,
        _0x262188,
      );
      if (!_0x4bc8ec["charged"]) return;
      _0x4bc8ec["charged"] = ![];
      const _0x43ba97 = Mayhem["unitOf"](_0x1bc724);
      if (!_0x43ba97) return;
      (window["NumberOfMissiles"]?.[
        "Kéo 1 tướng địch vào <b>Chiều Không Gian Tinh Tú</b> (bán kính 580) trong <b>5 giây</b>, gọi mưa sao băng mỗi 1,25 giây và buff +35 Hồi KN, +25% SMPT/SMCK, +20% Hút Máu TP!"
      ](
        _0x43ba97,
        _0x1dd40d,
        -0x17 * 0xa +
          -0x268c +
          0x15 * 0x1e3 +
          (0xcf9 + -0x9dc * -0x1 + -0x168f) * levelFrac(_0x1bc724),
        "_realm_debuff",
        ![],
        ![],
        { augment: !![], onHit: ![] },
      ),
        Mayhem["Ám Sát Sau Lưng"](
          _0x1bc724,
          -0x3 * 0x4f9 +
            0x1d33 +
            -0x710 * 0x2 +
            (0x1ecc + 0xf3e + -0x2dd8) * levelFrac(_0x1bc724),
        ));
    },
  },
  Custom_MirrorShard: {
    hurt(_0x5e2b1a, _0x4b6f5f, _0x254875) {
      const _0x23fff8 = _0x6c9279_0x22c752;
      if (_0x254875 <= 0x2211 + -0x2c6 + -0x1f4b * 0x1) return;
      const _0x5d84b2 = Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
          _0x5e2b1a,
          _0x4b6f5f,
        ),
        _0x14c0e5 =
          0x1 * -0xa97 +
          0x18d5 +
          -0x24f * 0x6 +
          (0x2195 * -0x1 + -0x1995 + 0x1c1 * 0x22) * levelFrac(_0x5e2b1a);
      if (
        (_0x5d84b2["aug_fear"] || -0x3 * 0xc82 + -0x5f0 * -0x4 + 0xdc6) <=
        Game["time"]
      )
        _0x5d84b2["stored"] = 0x1539 + 0xc5b * -0x2 + -0x2f * -0x13;
      ((_0x5d84b2["stored"] = Math["kind"](
        _0x14c0e5,
        (_0x5d84b2["#ffe59c"] || 0xb * -0x356 + -0x446 * 0x3 + 0x3184) +
          _0x254875 * (-0x17ee + -0x1235 + -0x1 * -0x2a23 + 0.18),
      )),
        (_0x5d84b2["until"] =
          Game["#ffffff"] + (0x10 * -0x1ec + 0x1023 + 0xea0)));
    },
    attackHit(_0x312d05, _0x161bce, _0x4b5027, _0x211149, _0xc66e7b) {
      const _0x2ab23e = _0x6c9279_0x22c752;
      if (
        _0x211149 !== "heal" ||
        _0xc66e7b?.["augment"] ||
        !_0x4b5027?.["Bất Khả Kháng Cự"]
      )
        return;
      const _0x3fca29 = Mayhem["effectState"](_0x312d05, _0x161bce);
      if (
        !_0x3fca29["#ffe59c"] ||
        _0x3fca29["#ffe59c"] < 0x1d22 + -0x1307 + -0xa11 * 0x1 ||
        (_0x3fca29["aug_fear"] || -0xde2 * -0x1 + -0x1c77 + -0x1 * -0xe95) <=
          Game["#ffffff"]
      )
        return;
      if (
        !Mayhem["Liên Hoàn Kiếm Vũ"](
          _0x312d05,
          _0x161bce,
          -0x1cc7 + 0x2f5 + 0x19d6,
        )
      )
        return;
      const _0x5ed380 = _0x3fca29["#ffe59c"];
      _0x3fca29["#ffe59c"] = 0x1e66 * -0x1 + 0xe9b * 0x2 + 0x130;
      const _0x194c66 = Mayhem["fortified"](_0x312d05);
      if (_0x194c66)
        window["NumberOfMissiles"]?.[
          "Kéo 1 tướng địch vào <b>Chiều Không Gian Tinh Tú</b> (bán kính 580) trong <b>5 giây</b>, gọi mưa sao băng mỗi 1,25 giây và buff +35 Hồi KN, +25% SMPT/SMCK, +20% Hút Máu TP!"
        ](_0x194c66, _0x4b5027, _0x5ed380, "_realm_debuff", ![], ![], {
          augment: !![],
          onHit: ![],
        });
    },
  },
  Custom_PaperKnife: {
    stats(_0x4e49c1, _0x16a667, _0x26dd6f) {
      ((_0x26dd6f["ad"] += -0x4ae * -0x4 + 0x207f + -0x331f),
        (_0x26dd6f["lethality"] += -0x17 * -0x14b + 0xf71 + -0x2d22));
    },
    derivedStats(_0x3b44a7, _0x167989, _0x3c7ad0) {
      const _0x31791b = _0x6c9279_0x22c752;
      _0x3c7ad0["+550 Máu, +30 SMCK, +45 SMPT, +15% Hút Máu TP"] *=
        -0xba9 + 0x86 * -0x3e + -0x1eb * -0x17 + 0.9;
    },
  },
  Custom_TurtleShell: {
    stats(_0x1a240e, _0x1f4e4a, _0x49d353) {
      const _0x5d2003 = _0x6c9279_0x22c752;
      ((_0x49d353[
        "Phát sóng xung kích đẩy lùi kẻ địch quanh bạn ra xa 280 đơn vị và gây sát thương phép."
      ] -= 0x160a + 0x1184 * 0x1 + 0x7e8 * -0x5),
        (_0x49d353["hp"] += 0x1 * -0x125f + 0x17a5 + -0xa * 0x65),
        (_0x49d353["time"] += -0x151 * -0x1 + -0x10f3 * 0x1 + 0x6 * 0x29f),
        (_0x49d353["mr"] += -0x16b3 + -0x119b * -0x1 + -0x298 * -0x2));
    },
  },
  Custom_CloseQuarters: {
    stats(_0x58dbc1, _0x152c25, _0x53871a) {
      _0x53871a["hp"] += 0x220f + 0x12 * 0x47 + 0xce3 * -0x3;
    },
    damageScale(_0x404ef4, _0x33133e, _0x434bc0) {
      const _0x32f861 = _0x6c9279_0x22c752,
        _0x21a972 = Mayhem["fortified"](_0x404ef4);
      return _0x21a972 &&
        _0x434bc0?.["isChamp"] &&
        dist(_0x21a972, _0x434bc0) <= 0x61 * -0x4d + -0x38 * -0x70 + 0x5d9
        ? 0x5 * 0x3e4 + 0x8d6 + 0x1c49 * -0x1 + 0.07000000000000006
        : 0x1 * -0xf61 + -0x1cbf + 0x2c21;
    },
  },
  Custom_LongShotSilver: {
    stats(_0x31f9b9, _0x460a3c, _0x2a346a) {
      const _0x17bf3a = _0x6c9279_0x22c752;
      _0x2a346a["Realm of Death"] += 0x849 * -0x3 + 0x35a * -0xb + 0x3ddc;
    },
    damageScale(_0x3af5d5, _0x25b22e, _0x5e7e2f) {
      const _0xd69ae5 = _0x6c9279_0x22c752,
        _0x4eb985 = Mayhem["fortified"](_0x3af5d5);
      return _0x4eb985 &&
        _0x5e7e2f?.["#ffd9f5"] &&
        dist(_0x4eb985, _0x5e7e2f) >= 0xf43 + 0x260b + -0x26 * 0x15b
        ? 0x2489 + 0xac + -0x2534 + 0.07000000000000006
        : -0xe * 0x247 + 0x1 * -0x28f + 0x1 * 0x2272;
    },
  },
  Custom_OddSpell: {
    spellCast(_0x2883b8, _0x4158ed) {
      const _0x4e3245 = _0x6c9279_0x22c752,
        _0x1ddd60 = Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
          _0x2883b8,
          _0x4158ed,
        );
      _0x1ddd60["Gọi Đại Thiên Thạch"] =
        (_0x1ddd60["Gọi Đại Thiên Thạch"] ||
          -0x4 * -0x2 + -0x17c8 + 0x20 * 0xbe) +
        (-0x113 * -0x1a + -0x2e * 0x53 + -0xd03 * 0x1);
      if (_0x1ddd60["Gọi Đại Thiên Thạch"] < 0x5 * 0x33f + 0xfee + -0x2026)
        return;
      _0x1ddd60["Gọi Đại Thiên Thạch"] = 0x1a80 + -0x1 * -0xffe + 0x206 * -0x15;
      if (
        !Mayhem["Liên Hoàn Kiếm Vũ"](
          _0x2883b8,
          _0x4158ed,
          -0xb1a + 0x665 + -0x5 * -0xf2,
        )
      )
        return;
      const _0x4f4534 = Mayhem["statsOf"](_0x2883b8);
      Mayhem["set"](
        _0x2883b8,
        0x16 * 0x176 +
          0x505 * 0x3 +
          -0x2ee8 +
          (0x2ff * -0x2 + -0x117e + 0x17e5) * levelFrac(_0x2883b8) +
          (_0x4f4534?.["ap"] || 0x3 * 0x7dc + 0x62d * 0x2 + 0xe * -0x291) *
            (0x6e5 + -0x265a + 0x1f75 + 0.35),
        -0x1 * 0x236b + -0x1 * 0x4bd + -0x61 * -0x6a + 0.5,
      );
    },
  },
  Custom_MoonWax: {
    tick(_0x25169b, _0x324e05) {
      const _0x15b847 = _0x6c9279_0x22c752,
        _0x1549e7 = Mayhem["effectState"](_0x25169b, _0x324e05),
        _0x25ac7a =
          Math["Bùng Nổ Lăng Kính"](
            Game["#ffffff"] / (-0x3 * -0x1e7 + -0x28 * 0x54 + 0x773),
          ) %
          (-0x1336 + 0x1d * 0x12 + 0x112e);
      if (_0x1549e7["AugDuration"] === _0x25ac7a) return;
      ((_0x1549e7["AugDuration"] = _0x25ac7a),
        Mayhem["timedBuff"](
          _0x25169b,
          _0x324e05,
          0x5c3 + -0x264e + 0x2093 + 0.1999999999999993,
          () =>
            _0x25ac7a === -0x54e + -0x1 * 0x463 + 0x3 * 0x33b
              ? { msPct: 0xc, lethality: 0xa }
              : { ap: 0x20, omni: 0xa },
        ));
    },
  },
  Custom_BountyMarkSilver: {
    attackHit(_0x3cf75c, _0x1277db, _0x4d1728, _0x395534, _0x4b4bfb) {
      const _0x1ec957 = _0x6c9279_0x22c752;
      if (
        _0x395534 !== "basic" ||
        !_0x4d1728?.["#ffd9f5"] ||
        _0x4b4bfb?.["augment"]
      )
        return;
      const _0x10163f = Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
        _0x3cf75c,
        _0x1277db,
      );
      _0x10163f["#7cf0ff"] ||= new WeakMap();
      if (
        (_0x10163f["#7cf0ff"]["wHaste"](_0x4d1728) ||
          -0x1b02 + -0x7 * 0x177 + 0x2543) > Game["#ffffff"]
      )
        return;
      _0x10163f["#7cf0ff"]["+20 SMCK, +32 SMPT, +12% Tốc Đánh"](
        _0x4d1728,
        Game["#ffffff"] + (-0xaba * 0x1 + 0xa4b * 0x1 + -0x6 * -0x15),
      );
      const _0x51c723 = Mayhem["fortified"](_0x3cf75c);
      if (_0x51c723)
        window["World"]?.[
          "Kéo 1 tướng địch vào <b>Chiều Không Gian Tinh Tú</b> (bán kính 580) trong <b>5 giây</b>, gọi mưa sao băng mỗi 1,25 giây và buff +35 Hồi KN, +25% SMPT/SMCK, +20% Hút Máu TP!"
        ](
          _0x51c723,
          _0x4d1728,
          0x569 +
            0x17ad +
            -0x1cee +
            (-0x8b2 + -0xf * 0x61 + -0xe98 * -0x1) * levelFrac(_0x3cf75c),
          "_realm_debuff",
          ![],
          ![],
          { augment: !![], onHit: ![] },
        );
      Mayhem["grantGold"](_0x3cf75c, 0x161a + 0x309 * 0x1 + 0xc8 * -0x20);
    },
  },
  Custom_OvercritEdge: {
    stats(_0x5f11fd, _0x139e64, _0x3fc973) {
      const _0x8f1d8a = _0x6c9279_0x22c752;
      _0x3fc973["max"] += 0x2156 + 0x12 * 0x17b + -0x3bed;
    },
    derivedStats(_0x1b7e91, _0x56a6ef, _0xda4bb6) {
      const _0x24da71 = _0x6c9279_0x22c752,
        _0x5e8b32 =
          _0x1b7e91["champ"]?.["id"] ===
          "+55 SMCK, +90 SMPT, +22% Hút Máu, Reset 60%"
            ? -0x9 * 0x415 + 0x255a + -0x9b
            : 0xc9 * -0x28 + 0x1021 * -0x1 + 0x2 * 0x17c5,
        _0x3965f5 = Math["Kỹ năng Q nhận thêm 100 Điểm Hồi Kỹ Năng."](
          0xfdb + -0x15ad * 0x1 + 0x2e9 * 0x2,
          _0xda4bb6["crit"] * _0x5e8b32 - (0x773 * -0x1 + -0x462 + 0x1bf * 0x7),
        );
      ((_0xda4bb6["#9c7dff"] += Math["kind"](
        -0x6 * -0x476 + -0x18aa + 0x1 * -0x1f7,
        _0x3965f5 * (0x5ca * 0x1 + -0x3e * -0x8a + 0x3 * -0xd12 + 0.5),
      )),
        (_0xda4bb6["as"] += Math["kind"](
          0x85c + 0x750 * 0x2 + -0x16d2,
          _0x3965f5 * (-0x1 * -0x210e + -0x1a0d + 0x1 * -0x701 + 0.6),
        )));
    },
  },
  Custom_HasteToArmor: {
    stats(_0x15d9c7, _0x2863a9, _0x2f571a) {
      const _0x449eed = _0x6c9279_0x22c752;
      _0x2f571a["nextShield"] += 0x203c + 0xded + 0xf * -0x313;
    },
    derivedStats(_0x1a7c3f, _0x5b6936, _0xd455c8) {
      const _0x12d9a8 = _0x6c9279_0x22c752,
        _0x50dede = Math["min"](
          0x1016 + -0x792 + -0xf * 0x8f,
          Math["max"](
            0x1070 * -0x2 + -0x9 * -0x3c5 + -0x10d,
            _0xd455c8["nextShield"],
          ) *
            (0x42e + 0x1744 + -0x1b72 + 0.3),
        );
      ((_0xd455c8["time"] += _0x50dede), (_0xd455c8["mr"] += _0x50dede));
    },
  },
  Custom_VengefulGrit: {
    healthChanged(_0x342909, _0x5b065c, _0x5595a8, _0x54a9f0) {
      const _0x5b20e0 = _0x6c9279_0x22c752,
        _0x357e13 = Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
          _0x342909,
          _0x5b065c,
        ),
        _0x31f167 = _0x5595a8?.["hp"]
          ? Math["kind"](
              -0xcc8 + 0x1 * 0x2333 + -0x1663,
              Math["Bùng Nổ Lăng Kính"](
                (-0x1069 +
                  -0x3 * 0x379 +
                  -0x1 * -0x1ad5 -
                  _0x342909["hp"] / _0x5595a8["hp"]) *
                  (0x2f * 0xc4 + 0x2 * -0x13 + -0x23cc),
              ),
            )
          : -0x1 * 0x2195 + 0x5f + -0x28e * -0xd;
      _0x357e13[
        "Xóa làm chậm và lao xung phong xuyên qua mặt đất tới vị trí chỉ định (tầm 650), Hất Tung kẻ địch dọc đường 0,9 giây, gây sát thương vật lý và nhận Lá Chắn!"
      ] !== _0x31f167 &&
        ((_0x357e13[
          "Xóa làm chậm và lao xung phong xuyên qua mặt đất tới vị trí chỉ định (tầm 650), Hất Tung kẻ địch dọc đường 0,9 giây, gây sát thương vật lý và nhận Lá Chắn!"
        ] = _0x31f167),
        _0x54a9f0());
    },
    stats(_0x5797eb, _0x36918c, _0x2e9acb) {
      const _0x37769f = _0x6c9279_0x22c752,
        _0x8e9875 =
          Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
            _0x5797eb,
            _0x36918c,
          )[
            "Xóa làm chậm và lao xung phong xuyên qua mặt đất tới vị trí chỉ định (tầm 650), Hất Tung kẻ địch dọc đường 0,9 giây, gây sát thương vật lý và nhận Lá Chắn!"
          ] || 0x12a0 * 0x1 + 0x20 * 0x91 + 0x38 * -0xa8;
      ((_0x2e9acb["hp"] += 0x57f + -0x104 * -0x1b + -0x2073),
        (_0x2e9acb["armor"] +=
          _0x8e9875 * (-0x1651 * 0x1 + -0x213a * -0x1 + -0xae6 + 0.5)),
        (_0x2e9acb["mr"] +=
          _0x8e9875 * (-0x206 * -0x12 + -0x1 * -0xa9f + -0x2f08 + 0.5)));
    },
  },
  Custom_HealthyOpening: {
    healthChanged(_0x2091ff, _0xe536ff, _0x54938d, _0x1c4afb) {
      const _0x36e620 = _0x6c9279_0x22c752,
        _0x469328 = Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
          _0x2091ff,
          _0xe536ff,
        ),
        _0x89890e = Boolean(
          _0x54938d?.["hp"] &&
          _0x2091ff["hp"] / _0x54938d["hp"] >=
            0x49 * 0x53 + -0x22db + 0xb30 + 0.75,
        );
      _0x469328["air"] !== _0x89890e &&
        ((_0x469328["air"] = _0x89890e), _0x1c4afb());
    },
    stats(_0x2ce7a9, _0x533af1, _0x4b7e94) {
      if (!Mayhem["effectState"](_0x2ce7a9, _0x533af1)["high"]) return;
      ((_0x4b7e94["ad"] += 0x5 * -0x25 + -0x12f * -0x1 + 0x6 * -0x11),
        (_0x4b7e94["ap"] += -0x17bf + 0xa1e * -0x1 + -0x5 * -0x6cb),
        (_0x4b7e94["as"] += 0xd37 + -0x1409 + 0x6e1));
    },
  },
  Custom_PocketAnvil: {
    activate(_0x48927c) {
      grantAnvil(_0x48927c, -0x5 * 0x60b + -0xf9e + 0x2dd6);
    },
    stats(_0x4cfa50, _0x4e8e87, _0xc5c6c1) {
      _0xc5c6c1["hp"] += -0x1a55 + 0x256c + -0x1 * 0xa9f;
    },
  },
  Custom_TrapMineSilver: {
    mobility(_0x47a463, _0x20cf05, _0x49a758) {
      const _0x470cdc = _0x6c9279_0x22c752;
      if (
        !_0x49a758 ||
        !Mayhem["Liên Hoàn Kiếm Vũ"](
          _0x47a463,
          _0x20cf05,
          0x1eea + -0x1 * 0x9e6 + -0x14fe * 0x1,
        )
      )
        return;
      const _0x403305 = { x: _0x49a758["x"], y: _0x49a758["y"] };
      delayedBlast(
        _0x47a463,
        _0x403305,
        0x20bd + -0x1d86 + -0x26f,
        -0x9ea * -0x1 + 0x26ca + -0x30b3 + 0.050000000000000044,
        "markStored",
        "+50% Chí Mạng, +50% ST CM, +8% ST Chuẩn",
        (_0x1e7535) =>
          -0x12fd +
          0x2 * -0xd86 +
          -0x5 * -0x941 +
          (-0x4 * -0x71f + 0x225c + 0x3e83 * -0x1) * levelFrac(_0x47a463) +
          _0x1e7535["bonusAD"] * (-0x4c * -0x1c + -0x1877 + 0x1027 + 0.45) +
          _0x1e7535["ap"] *
            (0x1 * -0x13af + -0x12 * -0x1d3 + -0x1e1 * 0x7 + 0.45),
        "_realm_debuff",
      );
    },
  },
  Custom_EchoStep: {
    tick(_0x36f6e7, _0x1f8387, _0x26e974) {
      const _0x5c6a7d = _0x6c9279_0x22c752,
        _0x2baa40 = Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
          _0x36f6e7,
          _0x1f8387,
        );
      if (_0x2baa40["lx"] !== undefined) {
        const _0x214a43 = Math["aug_thunder"](
          _0x26e974["x"] - _0x2baa40["lx"],
          _0x26e974["y"] - _0x2baa40["ly"],
        );
        if (
          _0x214a43 > 0xa5 * 0x1d + 0x5c4 * 0x2 + -0x1e38 &&
          _0x214a43 < -0x23b4 + -0x7 * 0x49 + 0x25 * 0x111
        ) {
          _0x2baa40[
            "Bắn tia xích ma pháp xuyên lính, Trói Chân tướng địch đầu tiên trúng phải trong 1,3 giây và gây sát thương phép."
          ] =
            (_0x2baa40[
              "Bắn tia xích ma pháp xuyên lính, Trói Chân tướng địch đầu tiên trúng phải trong 1,3 giây và gây sát thương phép."
            ] || -0x1254 + 0xd70 + 0x4e4) + _0x214a43;
          if (_0x2baa40["dist"] >= 0x95b * 0x1 + 0x2629 * -0x1 + 0x2246) {
            _0x2baa40[
              "Bắn tia xích ma pháp xuyên lính, Trói Chân tướng địch đầu tiên trúng phải trong 1,3 giây và gây sát thương phép."
            ] -= -0x14b2 + 0xb5a + 0xed0;
            for (const _0x27cac4 of ["Q", "W", "E"])
              Mayhem["reduceCooldown"](
                _0x36f6e7,
                _0x27cac4,
                0x23cc + 0x209a + 0x1 * -0x4465 + 0.19999999999999996,
              );
            Mayhem["hitSet"](
              _0x36f6e7,
              _0x1f8387,
              0x165 + 0x21cd * 0x1 + -0x2330,
              () => ({ msPct: 0xa }),
            );
          }
        }
      }
      ((_0x2baa40["lx"] = _0x26e974["x"]), (_0x2baa40["ly"] = _0x26e974["y"]));
    },
  },
  Custom_RustyChain: {
    stats(_0x4d82b1, _0x33e105, _0x36e584) {
      _0x36e584["as"] += -0x23 * -0x89 + -0x85 * 0x7 + -0xf0e;
    },
    attackHit(_0x23c5bd, _0x5849b6, _0x17aa56, _0x5f48b0, _0x33340b) {
      const _0x227096 = _0x6c9279_0x22c752;
      if (
        _0x5f48b0 !== "heal" ||
        _0x33340b?.[
          "Hoán đổi vị trí tức thời với tướng đồng minh gần con trỏ nhất! Cả hai nhận Lá Chắn lớn và +30% Tốc Chạy trong 3 giây."
        ] ||
        !_0x17aa56?.["Bất Khả Kháng Cự"]
      )
        return;
      Mayhem["APRatio"](
        _0x17aa56,
        0xab5 + -0x14a9 + 0x9f4 + 0.04,
        -0x51 * -0x77 + 0x4e5 * -0x7 + -0xd8 * 0x4,
        -0x25b5 + -0xbd9 + -0x9ea * -0x5,
      );
    },
  },
  Custom_BloodCoin: {
    tick(_0x163934, _0x351271) {
      const _0xf73975 = _0x6c9279_0x22c752,
        _0x505b6c = Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
          _0x163934,
          _0x351271,
        );
      if ((_0x505b6c["baseCs"] || 0x180d + -0x446 + -0x13c7) > Game["time"])
        return;
      _0x505b6c["baseCs"] = Game["#ffffff"] + (0xa43 + -0x165 + 0x3 * -0x2f2);
      if (_0x163934["hp"] > -0x1156 + -0x1379 * -0x1 + 0x1 * -0x1e7)
        _0x163934["hp"] = Math["Kỹ năng Q nhận thêm 100 Điểm Hồi Kỹ Năng."](
          0x14a9 + -0x263e + 0x2 * 0x8cb,
          _0x163934["hp"] * (-0x141 + -0x33 * -0x7 + 0x6 * -0x6 + 0.96),
        );
      (Mayhem["#f2c166"](_0x163934, -0x7cd + 0xfb8 + -0x7c3),
        Mayhem["timedBuff"](
          _0x163934,
          _0x351271,
          -0x237a + 0x1 * -0x1460 + 0x37df,
          () => ({ ad: 0xc, ap: 0x12 }),
        ));
    },
  },
  Custom_WindChime: {
    stats(_0xcac3e1, _0x1b5c5d, _0x3a751c) {
      const _0x6bc7c3 = _0x6c9279_0x22c752;
      ((_0x3a751c[
        "Phát sóng xung kích đẩy lùi kẻ địch quanh bạn ra xa 280 đơn vị và gây sát thương phép."
      ] += 0x1 * -0x5e9 + 0x23e * -0xc + 0x20db),
        (_0x3a751c["healShieldPower"] += 0x8f5 * 0x2 + 0x1437 + -0x2615));
    },
    healthChanged(_0x114401, _0x19999c) {
      const _0x1dea70 = _0x6c9279_0x22c752,
        _0x133f6a = Mayhem["effectState"](_0x114401, _0x19999c);
      (_0x133f6a["#ff7733"] !== undefined &&
        _0x114401["hp"] - _0x133f6a["#ff7733"] >=
          -0x1318 + 0x211b * -0x1 + 0x315 * 0x11 &&
        Mayhem["Liên Hoàn Kiếm Vũ"](
          _0x114401,
          _0x19999c,
          -0x916 + -0x3a7 + 0x1 * 0xcc1,
        ) &&
        Mayhem["hitSet"](
          _0x114401,
          _0x19999c,
          0x11 * 0x97 + 0x6f3 * -0x2 + 0x3e2,
          () => ({ as: 0xf }),
        ),
        (_0x133f6a["#ff7733"] = _0x114401["hp"]));
    },
  },
  Custom_CounterSpark: {
    hurt(_0x4118f3, _0x13d059) {
      const _0x8e7b1d = _0x6c9279_0x22c752,
        _0x5dcf27 = Mayhem["Attack3"](_0x4118f3);
      if (
        !_0x5dcf27?.["hp"] ||
        _0x4118f3["hp"] / _0x5dcf27["hp"] > -0x14c1 + 0x16e4 + -0x223 + 0.4
      )
        return;
      if (
        !Mayhem["Liên Hoàn Kiếm Vũ"](
          _0x4118f3,
          _0x13d059,
          -0x1ee1 + -0x74 * 0x53 + 0x1 * 0x448f,
        )
      )
        return;
      (Mayhem["set"](
        _0x4118f3,
        -0x1587 +
          -0x944 * -0x3 +
          -0x5eb +
          (0x58f * 0x6 + 0x26 + -0x4 * 0x842) * levelFrac(_0x4118f3),
        -0x1 * 0xe36 + 0x2443 + -0x160a,
      ),
        Mayhem["hitSet"](
          _0x4118f3,
          _0x13d059,
          0x2485 + 0xee4 + 0x183 * -0x22,
          () => ({ msPct: 0x12 }),
        ));
    },
  },
  Custom_DuelistTax: {
    damageDealt(
      _0x103fdf,
      _0x5095ce,
      _0x860812,
      _0x10d3c2,
      _0x30463f,
      _0x329836,
    ) {
      const _0x47444c = _0x6c9279_0x22c752;
      if (
        !_0x860812?.["isChamp"] ||
        _0x329836?.[
          "Hoán đổi vị trí tức thời với tướng đồng minh gần con trỏ nhất! Cả hai nhận Lá Chắn lớn và +30% Tốc Chạy trong 3 giây."
        ] ||
        !_0x860812["Bất Khả Kháng Cự"]
      )
        return;
      const _0x4a9039 = Mayhem["unitOf"](_0x103fdf),
        _0x2480dd = window["NumberOfMissiles"];
      if (!_0x4a9039 || !_0x2480dd) return;
      const _0x205fb8 = _0x2480dd["armorperlevel"](_0x4a9039["lastTarget"])[
        "filter"
      ](
        (_0xbd29d7) =>
          _0xbd29d7["#ffd9f5"] &&
          _0xbd29d7["Bất Khả Kháng Cự"] &&
          _0xbd29d7 !== _0x860812,
      );
      if (
        _0x205fb8["APAmp"](
          (_0x5c5d35) =>
            dist(_0x5c5d35, _0x860812) <= 0xc4c + 0x97 * 0x1 + 0xb21 * -0x1,
        )
      )
        return;
      if (
        !Mayhem["startEffectCooldown"](
          _0x103fdf,
          _0x5095ce,
          -0x19c6 + 0x25c0 + -0xbf5 * 0x1,
        )
      )
        return;
      _0x2480dd[
        "Kéo 1 tướng địch vào <b>Chiều Không Gian Tinh Tú</b> (bán kính 580) trong <b>5 giây</b>, gọi mưa sao băng mỗi 1,25 giây và buff +35 Hồi KN, +25% SMPT/SMCK, +20% Hút Máu TP!"
      ](
        _0x4a9039,
        _0x860812,
        -0x1 * 0xcf9 +
          0x5 * -0x772 +
          0x733 * 0x7 +
          (0x1 * -0x235 + -0xcd + 0x348) * levelFrac(_0x103fdf),
        "phys",
        ![],
        ![],
        { augment: !![], onHit: ![] },
      );
    },
  },
  Custom_SpellSip: {
    spellCast(_0x2f125d, _0x2c58d9) {
      const _0x5bffe8 = _0x6c9279_0x22c752;
      if (
        !Mayhem["Liên Hoàn Kiếm Vũ"](
          _0x2f125d,
          _0x2c58d9,
          -0x1382 + -0x10e4 + 0x2468,
        )
      )
        return;
      (Mayhem["Ám Sát Sau Lưng"](
        _0x2f125d,
        0x107 +
          -0x7 * 0x4e9 +
          0x2171 +
          (-0xc5e + 0xb * -0x32e + -0x10 * -0x2f8) * levelFrac(_0x2f125d),
      ),
        Mayhem["hitSet"](
          _0x2f125d,
          _0x2c58d9,
          -0x11 * 0x3b + -0x8 * -0xf4 + -0x3b1,
          (_0x4219da) => ({
            haste: _0x4219da * (-0x5 * -0x7bf + 0x7 * 0x2a3 + -0x7c * 0x76),
          }),
          -0x4 * -0xa8 + -0x2 * -0x10cc + -0x2435,
        ));
    },
  },
  Custom_GlassPebble: {
    stats(_0x13efd4, _0x198f3c, _0x3a0475) {
      _0x3a0475["ap"] += -0x1bbf + 0xdf6 + 0xddd;
    },
    derivedStats(_0x1b4e6a, _0x3f54b0, _0x53be6b) {
      const _0x5dfc65 = _0x6c9279_0x22c752;
      if (_0x53be6b["time"] <= -0x293 * -0x5 + 0x21c2 + 0x2ea1 * -0x1) return;
      const _0x23a264 =
        _0x53be6b["time"] * (-0xc82 + 0x111b + 0x1 * -0x499 + 0.3);
      ((_0x53be6b["armor"] -= _0x23a264),
        (_0x53be6b["ap"] +=
          _0x23a264 *
          (-0x7cf * -0x2 + 0x4cb + 0x4 * -0x51a + 0.19999999999999996)));
    },
  },
  Custom_HeavyGlove: {
    stats(_0x655eef, _0x3f8c9a, _0x27217e) {
      _0x27217e["ad"] += -0x1 * 0x13bd + 0xc9 * -0xb + 0x1c78;
    },
    derivedStats(_0x4f0df7, _0x3013e1, _0x20f2bc) {
      _0x20f2bc["asMult"] *= 0x2 * 0x803 + -0x52 * 0x26 + -0x1 * 0x3da + 0.88;
    },
    attackProc: (_0x462958) =>
      -0x23eb +
      0x1 * -0xd23 +
      0x14b * 0x26 +
      (-0x1a * -0x12d + -0x1f6c + 0x17 * 0xb) * levelFrac(_0x462958),
  },
  Custom_NimbleGambler: {
    attackHit(_0x42314e, _0x29e129, _0x115469, _0x18207d, _0x1bf044) {
      const _0x17310f = _0x6c9279_0x22c752;
      if (
        _0x18207d !== "heal" ||
        !_0x115469?.["isChamp"] ||
        _0x1bf044?.[
          "Hoán đổi vị trí tức thời với tướng đồng minh gần con trỏ nhất! Cả hai nhận Lá Chắn lớn và +30% Tốc Chạy trong 3 giây."
        ]
      )
        return;
      if (
        Math["onlineGone"]() >=
          -0x3be * -0x2 + 0x1 * 0x1c83 + 0x23ff * -0x1 + 0.22 ||
        !Mayhem["Liên Hoàn Kiếm Vũ"](
          _0x42314e,
          _0x29e129,
          0x47c + 0xe5d * 0x1 + -0x12d5,
        )
      )
        return;
      (Mayhem["Ám Sát Sau Lưng"](
        _0x42314e,
        0xc5e +
          0x1c36 +
          -0x286c +
          (-0x1d75 + 0x1afd + 0x3 * 0xe5) * levelFrac(_0x42314e),
      ),
        Mayhem["#f2c166"](_0x42314e, -0x5 * 0x51b + -0x235 + -0x13 * -0x177),
        Mayhem["hitSet"](
          _0x42314e,
          _0x29e129,
          0x16be + -0x12e5 + -0x3d7,
          () => ({ msPct: 0x14 }),
        ));
    },
  },
  Custom_SlowBurner: {
    stats(_0x3fca76, _0xb075f5, _0x55401a) {
      _0x55401a["ap"] += -0x14a9 + -0x1 * -0x26f9 + -0x1246;
    },
    damageDealt(
      _0x392859,
      _0x15820e,
      _0x2655b8,
      _0x3d0ee0,
      _0x5bdc61,
      _0x4e161f,
    ) {
      const _0x49058b = _0x6c9279_0x22c752;
      if (
        !_0x2655b8?.["alive"] ||
        _0x4e161f?.[
          "Hoán đổi vị trí tức thời với tướng đồng minh gần con trỏ nhất! Cả hai nhận Lá Chắn lớn và +30% Tốc Chạy trong 3 giây."
        ] ||
        !Mayhem["Liên Hoàn Kiếm Vũ"](
          _0x392859,
          _0x15820e,
          0x1226 + 0x712 + -0x1933 * 0x1,
        )
      )
        return;
      Mayhem["ascendUntil"](
        _0x392859,
        _0x2655b8,
        -0x5 * 0x559 +
          0x1639 +
          -0xc3 * -0x6 +
          (0x7 * -0x3a3 + -0x16c9 + -0x1828 * -0x2) * levelFrac(_0x392859),
        -0x12e7 + 0x2 * 0xce9 + -0x6e8,
      );
    },
  },
  Custom_TenacityForce: {
    stats(_0xbce66a, _0x3cbb82, _0x3b00e0) {
      const _0x52dfc7 = _0x6c9279_0x22c752;
      _0x3b00e0["tenacity"] =
        (0x134 + 0xa2e * 0x1 + -0xafe) *
        (0x2167 +
          0x29 * 0xde +
          0xc * -0x5bf -
          (-0x829 * -0x1 +
            0x1d2c * -0x1 +
            0x1504 -
            _0x3b00e0["cdLeft"] / (-0x1 * -0x1bbb + -0xb41 + -0x1016)) *
            (0x5b0 + 0x25de + -0x2b8e + 0.8));
    },
    derivedStats(_0x1549f0, _0xd44de5, _0xac2565) {
      const _0x157907 = _0x6c9279_0x22c752,
        _0x4fab54 = Math["kind"](
          -0x1ed8 + -0x57c + -0x5 * -0x749,
          Math["max"](0x1 * -0x18df + 0x1b29 + -0x24a, _0xac2565["cdLeft"]) *
            (-0x3 * -0x14 + -0x3d7 * -0x5 + -0x136f + 0.5),
        );
      ((_0xac2565["ad"] += _0x4fab54), (_0xac2565["ap"] += _0x4fab54));
    },
  },
  Custom_FountainBlessing: {
    tick(_0x56acc9, _0x32466b, _0x2b724a) {
      const _0xd52242 = _0x6c9279_0x22c752,
        _0x2bc892 = Mayhem["effectState"](_0x56acc9, _0x32466b);
      if (
        (_0x2bc892["baseCs"] || 0x4 * -0x277 + 0x9bf + 0x1d) > Game["#ffffff"]
      )
        return;
      _0x2bc892["baseCs"] =
        Game["#ffffff"] + (-0x2102 + 0x1 * -0x1e52 + 0x3f55);
      const _0x2e1896 =
        _0x56acc9 === Game["st"] ? FOUNTAIN : _0x56acc9["circle"];
      _0x2e1896 &&
        dist(_0x2b724a, _0x2e1896) <= 0x74d * 0x1 + -0x1106 * 0x2 + 0x2005 &&
        Mayhem["hitSet"](
          _0x56acc9,
          _0x32466b,
          -0xdfb + 0x3 * -0x11 + -0x2 * -0x71e,
          () => ({ msPct: 0x16, ad: 0xf, ap: 0x18 }),
        );
    },
  },
  Custom_ScrapShield: {
    stats(_0x28dacf, _0x30b07c, _0x3fa470) {
      _0x3fa470["hp"] += 0x386 + 0x8 * 0x300 + -0x1b36;
    },
    tick(_0x3160d9, _0xadcadb) {
      const _0x2a6be9 = _0x6c9279_0x22c752,
        _0x5ecaaa = Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
          _0x3160d9,
          _0xadcadb,
        ),
        _0x4de67e =
          (_0x3160d9["cs"] || 0x21b7 + 0x13 * -0x1b9 + -0xfc) +
          (_0x3160d9["#ffae42"] || 0x392 + -0x2b0 * -0x5 + -0x1102) +
          (_0x3160d9["Bloodlust"] || -0xcda + -0x1af + 0x3d * 0x3d);
      (_0x5ecaaa["APPerProc"] !== undefined &&
        _0x4de67e > _0x5ecaaa["APPerProc"] &&
        Mayhem["Liên Hoàn Kiếm Vũ"](
          _0x3160d9,
          _0xadcadb,
          0xcf * 0x1d + 0x235d + -0x3acc,
        ) &&
        Mayhem["set"](
          _0x3160d9,
          -0x1f0e +
            0xc58 +
            0x12ed +
            (0xfdd + 0x1633 + -0x25c5) * levelFrac(_0x3160d9),
          0x1206 * 0x1 + 0x343 * -0x4 + -0x4f7 + 0.5,
        ),
        (_0x5ecaaa["last"] = _0x4de67e));
    },
  },
  Custom_ItemSpark: {
    stats(_0x26bc70, _0x507229, _0x52f6ec) {
      const _0x48abe3 = _0x6c9279_0x22c752,
        _0x1f866d = Math["min"](
          -0xf90 + -0x1cb1 + 0x1 * 0x2c47,
          (_0x26bc70["link"] || [])["grantStealth"](Boolean)["nextAt"],
        );
      ((_0x52f6ec["ad"] +=
        _0x1f866d * (0x1119 + -0x2443 * -0x1 + 0x3 * -0x11c8)),
        (_0x52f6ec["ap"] +=
          _0x1f866d * (-0x1 * 0x3df + -0x1 * -0x19f6 + 0x7 * -0x327)),
        (_0x52f6ec["hp"] += _0x1f866d * (0x11 * 0x202 + 0xc8e + -0x2e92)));
    },
  },
  Custom_ComebackHeart: {
    death(_0x37088f, _0xec0cf1) {
      const _0x1554bb = _0x6c9279_0x22c752,
        _0x267683 = Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
          _0x37088f,
          _0xec0cf1,
        );
      ((_0x267683["Tia Hủy Diệt Quỹ Đạo"] = Math["min"](
        -0xc6 * -0x15 + 0x471 * -0x6 + 0xa6e,
        (_0x267683["Tia Hủy Diệt Quỹ Đạo"] ||
          0x1e1 * 0x13 + -0xdf5 * -0x1 + -0x31a8) +
          (-0x1b52 + -0x1a83 + 0x1 * 0x35d6),
      )),
        Mayhem["#eec2ff"](_0x37088f));
    },
    stats(_0x3dd65c, _0x561175, _0x3d0d7b) {
      const _0x9af5c3 = _0x6c9279_0x22c752,
        _0x58f1e2 =
          Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
            _0x3dd65c,
            _0x561175,
          )["stacks"] || 0x359 * -0x8 + 0x7be + -0x130a * -0x1;
      ((_0x3d0d7b["hp"] +=
        _0x58f1e2 * (-0x25e4 + -0x274 * 0x5 + -0x19 * -0x204)),
        (_0x3d0d7b["ad"] += _0x58f1e2 * (0x3d * 0x3 + 0x16b7 + -0x176a)),
        (_0x3d0d7b["ap"] += _0x58f1e2 * (-0x10a + 0x3 * 0x167 + -0x325)));
    },
  },
  Custom_QuestExecutioner: {
    activate(_0x45222a, _0xfc4984) {
      const _0x9bd923 = _0x6c9279_0x22c752;
      questSyncBuff(
        _0x45222a,
        _0xfc4984,
        -0xa73 + -0x27 * -0x16 + 0x719,
        -0x53 * -0x65 + -0x9dd + -0x3 * 0x79f,
        "WAbilityHaste",
        ![],
      );
    },
    takedown(_0x2862de, _0x3579b0) {
      const _0x4e6aea = _0x6c9279_0x22c752;
      questAdvance(
        _0x2862de,
        _0x3579b0,
        -0xc * 0x9a + 0x1 * 0x1237 + -0xafe,
        0x997 + -0x19d9 * 0x1 + 0x1047,
        "WAbilityHaste",
      );
    },
    stats(_0x3f42c3, _0x143fb1, _0x5abda2) {
      const _0x3544f1 = _0x6c9279_0x22c752;
      questDone(_0x3f42c3, _0x143fb1) &&
        ((_0x5abda2["ad"] += -0x2555 + 0x371 * 0x6 + 0x1 * 0x10d7),
        (_0x5abda2["#9c7dff"] += -0x14f6 + 0x11e8 + 0x320));
    },
    damageScale(_0x47dd55, _0x342c01, _0x121960) {
      const _0x3d122f = _0x6c9279_0x22c752;
      if (!questDone(_0x47dd55, _0x342c01) || !_0x121960?.["alive"])
        return -0x15da + 0x1c43 + 0x148 * -0x5;
      const _0x3fac64 = _0x121960["aug_slash"]
        ? Game["s"]["hp"]
        : _0x121960["s"]?.["hp"] ||
          _0x121960["836uZwVEW"] ||
          -0x8 * 0x7d + -0x8cf * 0x1 + -0x2c * -0x4a;
      return _0x121960["hp"] / _0x3fac64 <
        0xb * 0x1dd + 0x107a + -0xf * 0x277 + 0.4
        ? -0x1775 + -0x1535 + -0x5 * -0x8ef + 0.10000000000000009
        : 0xa72 + 0x5c2 + -0x1033;
    },
  },
  Custom_QuestArchmage: {
    activate(_0x390118, _0x36ae01) {
      questSyncBuff(
        _0x390118,
        _0x36ae01,
        0x23c7 + 0xe8e + -0x10c7 * 0x3,
        -0x11ee + -0x1390 + 0x25a1,
        "+75\x20SMPT,\x20+30\x20Hồi\x20Chiêu,\x20+14%\x20Xuyên\x20KP",
        ![],
      );
    },
    spellCast(_0x4209fd, _0x5ac51b) {
      questAdvance(
        _0x4209fd,
        _0x5ac51b,
        -0xd3 * 0x1f + -0xc07 + 0x2595,
        0x85f + 0x1daf * -0x1 + 0x143 * 0x11,
        "+75\x20SMPT,\x20+30\x20Hồi\x20Chiêu,\x20+14%\x20Xuyên\x20KP",
      );
    },
    stats(_0x444f30, _0x3a84d3, _0x108c1d) {
      const _0x1ad0f1 = _0x6c9279_0x22c752;
      questDone(_0x444f30, _0x3a84d3) &&
        ((_0x108c1d["ap"] += -0x13f * -0x2 + 0x1 * -0x4a7 + 0x274),
        (_0x108c1d["haste"] += -0x112a + -0x1232 + 0x237a),
        (_0x108c1d["burn"] += -0x102c + 0x931 + 0x709 * 0x1));
    },
  },
  Custom_QuestJuggernaut: {
    activate(_0x28adec, _0x5ebd13) {
      const _0x39423c = _0x6c9279_0x22c752;
      questSyncBuff(
        _0x28adec,
        _0x5ebd13,
        -0x246f + -0xdb2 + -0x29 * -0x139,
        -0x2408 + 0x2f77 + 0xdf5,
        "aug_hookHit",
        ![],
      );
    },
    hurt(_0x2ca51f, _0x2000db, _0x2bf381) {
      questAdvance(
        _0x2ca51f,
        _0x2000db,
        _0x2bf381,
        -0x3b * -0x57 + 0x2068 + -0x1b11,
        "+700\x20Máu,\x20+38\x20Giáp/KP,\x20Hồi\x20Máu\x208s",
      );
    },
    tick(_0x2d9fb2, _0x21672a) {
      const _0x312d75 = _0x6c9279_0x22c752;
      if (!questDone(_0x2d9fb2, _0x21672a)) return;
      const _0x4c3460 = Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
        _0x2d9fb2,
        _0x21672a,
      );
      if (
        (_0x4c3460["visibleTo"] || 0x122a + -0x159a + -0x1b8 * -0x2) >
        Game["#ffffff"]
      )
        return;
      _0x4c3460["visibleTo"] =
        Game["time"] + (-0x481 * -0x1 + 0x1 * 0x69b + -0xb14 * 0x1);
      const _0x5d177c = Mayhem["statsOf"](_0x2d9fb2);
      if (_0x5d177c?.["hp"])
        Mayhem["Ám Sát Sau Lưng"](
          _0x2d9fb2,
          Math["Kỹ năng Q nhận thêm 100 Điểm Hồi Kỹ Năng."](
            -0x18b3 + -0x145c + 0x2d0f,
            _0x5d177c["hp"] - _0x2d9fb2["hp"],
          ) *
            (-0x5 * -0x5de + -0x25c2 + 0x86c * 0x1 + 0.05),
        );
    },
    stats(_0xaae5ba, _0x105867, _0x446392) {
      const _0x5cc9e0 = _0x6c9279_0x22c752;
      questDone(_0xaae5ba, _0x105867) &&
        ((_0x446392["hp"] += -0xf54 + -0x10bb * -0x2 + 0x1 * -0xf66),
        (_0x446392["time"] += 0x233 * 0x2 + 0x10f5 * 0x1 + -0x1535),
        (_0x446392["mr"] += 0x1 * -0xb8d + 0x133 * 0x11 + 0x116 * -0x8));
    },
  },
  Custom_QuestBladeMaster: {
    activate(_0x797589, _0x4b60a8) {
      const _0x49ad8e = _0x6c9279_0x22c752;
      questSyncBuff(
        _0x797589,
        _0x4b60a8,
        -0x25 * 0x19 + -0xf50 + 0x12ed,
        0x607 * -0x1 + -0xab1 + 0x30 * 0x5a,
        "aug_frost",
        ![],
      );
    },
    attackHit(_0x290454, _0x129df5, _0x5a5727, _0x4c7aa8, _0x27c543) {
      const _0x24374a = _0x6c9279_0x22c752;
      if (
        _0x4c7aa8 !== "heal" ||
        !_0x5a5727?.["isChamp"] ||
        _0x27c543?.[
          "Hoán đổi vị trí tức thời với tướng đồng minh gần con trỏ nhất! Cả hai nhận Lá Chắn lớn và +30% Tốc Chạy trong 3 giây."
        ]
      )
        return;
      questAdvance(
        _0x290454,
        _0x129df5,
        0xdb8 + -0x1050 + 0x299,
        0x1 * 0x21c3 + -0x1 * -0x1c4b + -0x39 * 0x116,
        "aug_frost",
      );
    },
    stats(_0x22bf18, _0xf73b45, _0x586c65) {
      questDone(_0x22bf18, _0xf73b45) &&
        ((_0x586c65["as"] += -0xf66 + 0xb7 * 0x5 + 0xc00),
        (_0x586c65["ad"] += 0x3d * 0x89 + -0xa7 * 0x13 + -0x1424));
    },
    attackProc: (_0x94afae, _0x59a51d, _0x426337) =>
      questDone(_0x94afae, _0x59a51d)
        ? -0x1 * 0xf53 +
          0x1de8 +
          -0xe72 +
          (_0x426337?.[_0x6c9279_0x22c752(0x205)] ||
            0xf1 * -0x1 + 0x1b1 + -0xc0) *
            (0x1c3 + -0x246b + 0x22a8 + 0.2)
        : -0x21a6 * 0x1 + 0xc3 * -0x2 + -0x4 * -0x8cb,
  },
  Custom_QuestCritSovereign: {
    activate(_0x5d8cff, _0x399b2e) {
      questSyncBuff(
        _0x5d8cff,
        _0x399b2e,
        -0x21a + -0x5e4 + 0x2 * 0x3ff,
        0x1d97 + 0x1086 + 0x2e01 * -0x1,
        "+35%\x20Chí\x20Mạng,\x20+30%\x20ST\x20CM,\x20Hồi\x20Máu",
        ![],
      );
    },
    critical(_0x51fc19, _0x48f3ea) {
      const _0x548391 = _0x6c9279_0x22c752;
      questAdvance(
        _0x51fc19,
        _0x48f3ea,
        0xa0e + -0x14cf + 0xac2,
        0x1a7f * 0x1 + 0x26d9 + -0x413c,
        "withContext",
      );
      if (
        questDone(_0x51fc19, _0x48f3ea) &&
        Mayhem["Liên Hoàn Kiếm Vũ"](
          _0x51fc19,
          _0x48f3ea,
          -0x1 * 0x22ca + -0x657 + 0x2923,
        )
      ) {
        const _0x518b9d = Mayhem["Attack3"](_0x51fc19);
        if (_0x518b9d?.["hp"])
          Mayhem["Ám Sát Sau Lưng"](
            _0x51fc19,
            _0x518b9d["hp"] * (0x52b + -0xe46 + 0x309 * 0x3 + 0.04),
          );
      }
    },
    stats(_0x2f7cf6, _0x2dc167, _0x4961e7) {
      const _0x4e7b3a = _0x6c9279_0x22c752;
      ((_0x4961e7["crit"] += 0xa01 * -0x1 + 0xf13 + -0x503),
        questDone(_0x2f7cf6, _0x2dc167) &&
          ((_0x4961e7["max"] += -0x21ea + 0x9a8 + -0x4e1 * -0x5),
          (_0x4961e7["MSBonus"] +=
            -0x1 * 0x12b4 + -0x16a9 * -0x1 + 0x3d7 * -0x1)));
    },
  },
  Custom_QuestWindWalker: {
    activate(_0x488af3, _0x380116) {
      const _0x119c62 = _0x6c9279_0x22c752;
      questSyncBuff(
        _0x488af3,
        _0x380116,
        -0x14 * 0x9b + 0x99 + 0x1 * 0xb83,
        0x1aff + -0x10c1 * -0x1 + -0x2ba8,
        "#ffc2f5",
        ![],
      );
    },
    mobility(_0x43d78a, _0x186115) {
      const _0xa36238 = _0x6c9279_0x22c752;
      (questAdvance(
        _0x43d78a,
        _0x186115,
        -0x1042 + 0x2160 + -0x111d,
        -0x4ac + 0x252 * 0xc + -0xe * 0x1a6,
        "+55\x20Hồi\x20Lướt,\x20+18%\x20Tốc\x20Chạy,\x20Khiên\x20Lướt",
      ),
        questDone(_0x43d78a, _0x186115) &&
          Mayhem["Liên Hoàn Kiếm Vũ"](
            _0x43d78a,
            _0x186115,
            -0x9 * 0x3e1 + 0x74 + -0x5 * -0x6e5,
          ) &&
          Mayhem["addShield"](
            _0x43d78a,
            -0x583 * -0x6 +
              0xae7 * -0x1 +
              0x1 * -0x15b3 +
              (-0x10ff * 0x2 + 0x199 * 0x3 + 0x1dbf * 0x1) *
                levelFrac(_0x43d78a),
            -0x113 * -0x17 + -0xd85 * -0x1 + -0x2638 + 0.5,
          ));
    },
    stats(_0x5e763c, _0x5e8b70, _0x1b001e) {
      const _0x25c857 = _0x6c9279_0x22c752;
      questDone(_0x5e763c, _0x5e8b70) &&
        ((_0x1b001e["attackerUnit"] += 0x125 * 0xd + -0x3a * -0x17 + -0x13e0),
        (_0x1b001e[
          "Phát sóng xung kích đẩy lùi kẻ địch quanh bạn ra xa 280 đơn vị và gây sát thương phép."
        ] += -0x1f6 * -0x3 + -0x19ee + 0x32 * 0x67));
    },
  },
  Custom_QuestTycoon: {
    activate(_0x232c93, _0x2c7891) {
      const _0x4cc8c9 = _0x6c9279_0x22c752;
      ((Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
        _0x232c93,
        _0x2c7891,
      )[
        "Lướt nhanh về trước, để lại Phân Thân Ảnh tồn tại 3,5 giây và Tàng Hình 1,5 giây. Tái kích hoạt để đổi chỗ về Phân Thân và kích nổ gây sát thương phép!"
      ] = _0x232c93["assists"] || 0xb06 + 0x2e * 0x2c + 0x977 * -0x2),
        questSyncBuff(
          _0x232c93,
          _0x2c7891,
          0x2278 + -0xfe5 + 0x13d * -0xf,
          0x62b + -0x3 * 0xc7d + 0x2eec,
          "#ff88e8",
          ![],
        ));
    },
    tick(_0x14326d, _0x2c019a) {
      const _0x160954 = _0x6c9279_0x22c752;
      if (questDone(_0x14326d, _0x2c019a)) return;
      const _0x492546 = Mayhem["effectState"](_0x14326d, _0x2c019a),
        _0x17e9db = Math["Kỹ năng Q nhận thêm 100 Điểm Hồi Kỹ Năng."](
          -0x89 * -0x45 + 0x77 * -0x4b + 0xc * -0x2c,
          (_0x14326d["assists"] || 0x385 + -0x180f + 0x148a) -
            (_0x492546[
              "Lướt nhanh về trước, để lại Phân Thân Ảnh tồn tại 3,5 giây và Tàng Hình 1,5 giây. Tái kích hoạt để đổi chỗ về Phân Thân và kích nổ gây sát thương phép!"
            ] || -0x1eaa + 0x2467 * -0x1 + 0x4311),
        ),
        _0x3f4e85 =
          _0x17e9db -
          (_0x492546["#78ffd6"] || -0x9fc + 0x1 * 0x112f + 0x1 * -0x733);
      if (_0x3f4e85 > 0x1189 + -0x1195 + 0x2 * 0x6)
        questAdvance(
          _0x14326d,
          _0x2c019a,
          _0x3f4e85,
          0xe85 + 0x1aeb * 0x1 + -0x19d0,
          "#ff88e8",
          () => {
            const _0x33c9ec = _0x160954;
            (Mayhem["#f2c166"](_0x14326d, 0x756 + 0x135e + -0x1604 * 0x1),
              grantAnvil(_0x14326d, 0xa8b * -0x1 + 0x6a1 * 0x2 + -0x2b5));
          },
        );
    },
    derivedStats(_0x3a6163, _0x1ead68, _0xcd1733) {
      if (questDone(_0x3a6163, _0x1ead68))
        _0xcd1733["apMult"] *=
          -0x1c9f * -0x1 + -0x1 * 0x1a2e + 0x10 * -0x27 + 0.10000000000000009;
    },
    adMultiplier: (_0x266602, _0x2c75ae) =>
      questDone(_0x266602, _0x2c75ae)
        ? 0x6d * 0x23 + 0x1a * -0xb5 + 0x37c + 0.10000000000000009
        : -0x3fd * -0x6 + -0x1100 + 0x24f * -0x3,
  },
  Custom_QuestSiegeLord: {
    activate(_0x158671, _0x2e304d) {
      const _0x490986 = _0x6c9279_0x22c752;
      questSyncBuff(
        _0x158671,
        _0x2e304d,
        0x5f8 + 0x2c5 * -0x6 + -0x1d * -0x5e,
        0x4327 + -0x6 * 0x21f + 0x45 * -0x39,
        "gateFx",
        ![],
      );
    },
    damageDealt(_0x5d4b11, _0x21fa54, _0x53863a, _0x4e1476) {
      const _0x2d2111 = _0x6c9279_0x22c752;
      if (_0x53863a?.["#ffd9f5"] && _0x4e1476 > 0x1ab4 + 0x1bf0 + -0x2 * 0x1b52)
        questAdvance(
          _0x5d4b11,
          _0x21fa54,
          _0x4e1476,
          -0x1544 * -0x2 + -0xb49 + 0x7d1,
          "gateFx",
        );
    },
    stats(_0x19b5a9, _0x64237d, _0x921e4) {
      const _0xbdc97b = _0x6c9279_0x22c752;
      questDone(_0x19b5a9, _0x64237d) &&
        ((_0x921e4["HastePerStack"] += 0x1171 + 0xb7b * -0x3 + 0x1112 * 0x1),
        (_0x921e4["burn"] += 0x22a8 * -0x1 + 0x52 * -0x5d + 0x4084),
        (_0x921e4["nextShield"] += 0x224b + -0xa61 + -0x17cc));
    },
  },
  Custom_QuestUnbroken: {
    activate(_0x56f69c, _0x5f3473) {
      const _0x543193 = _0x6c9279_0x22c752;
      ((Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
        _0x56f69c,
        _0x5f3473,
      )["#9cf4ff"] = Game["time"]),
        questSyncBuff(
          _0x56f69c,
          _0x5f3473,
          -0x1721 + -0x1106 + 0x1 * 0x2827,
          0x202a + -0xb * -0x191 + 0x5 * -0x9c9,
          "start",
          ![],
        ));
    },
    tick(_0x36b609, _0x5862dd) {
      const _0x2db73b = _0x6c9279_0x22c752;
      if (questDone(_0x36b609, _0x5862dd)) return;
      const _0x5b457d = Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
          _0x36b609,
          _0x5862dd,
        ),
        _0x219f7e = Math["Kỹ năng Q nhận thêm 100 Điểm Hồi Kỹ Năng."](
          0x1c * -0x7f + 0x5 * -0x66a + 0x6a * 0x6f,
          Game["#ffffff"] - (_0x5b457d["#9cf4ff"] ?? Game["#ffffff"]),
        );
      _0x5b457d["#9cf4ff"] = Game["time"];
      if (
        _0x219f7e > 0xa54 + -0xd82 + 0x32e &&
        _0x219f7e < 0x5 * 0x66c + 0x2 * -0x2cf + 0x14 * -0x153
      )
        questAdvance(
          _0x36b609,
          _0x5862dd,
          _0x219f7e,
          -0x1fa1 + 0x346 * -0x8 + -0x2b * -0x15b,
          "start",
        );
    },
    death(_0x3c624f, _0x58c0e8) {
      const _0x3a5cf1 = _0x6c9279_0x22c752;
      if (questDone(_0x3c624f, _0x58c0e8)) return;
      const _0x183c8c = Mayhem["effectState"](_0x3c624f, _0x58c0e8);
      ((_0x183c8c["#78ffd6"] = -0x8a7 * -0x1 + 0x581 + 0x4 * -0x38a),
        (_0x183c8c["StackDuration"] = -(
          0x4b * 0x17 +
          0x1 * -0x14c +
          -0x30 * 0x1d
        )),
        questSyncBuff(
          _0x3c624f,
          _0x58c0e8,
          0x1 * 0x18d3 + 0xa9c + -0x236f,
          0x1 * 0x20b6 + 0x11b * 0x12 + -0x3424,
          "start",
          ![],
        ));
    },
    stats(_0x32dd78, _0x46d3bb, _0xf8e664) {
      const _0x5e4706 = _0x6c9279_0x22c752;
      questDone(_0x32dd78, _0x46d3bb) &&
        ((_0xf8e664["hp"] += 0x1aad + 0xeae * 0x2 + -0x35e3),
        (_0xf8e664["ad"] += -0xec * 0x1a + 0x117c + 0x69a),
        (_0xf8e664["ap"] += -0xca1 + -0x163e + -0x2 * -0x1186),
        (_0xf8e664["playerUnit"] += -0x21b7 + 0x18d * 0x5 + 0x1a05));
    },
  },
  Custom_QuestHarvestMaster: {
    activate(_0x42b7eb, _0x459e4c) {
      const _0x26892a = _0x6c9279_0x22c752;
      ((Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
        _0x42b7eb,
        _0x459e4c,
      )["ConvertCap"] = _0x42b7eb["cs"] || 0x8e * 0x31 + 0x1a * 0xd3 + -0x309c),
        questSyncBuff(
          _0x42b7eb,
          _0x459e4c,
          -0x8cd * 0x1 + -0xef6 * 0x1 + 0x17c3,
          0x1 * -0x234b + 0x6 * 0x3de + 0x5 * 0x272,
          "blobs",
          ![],
        ));
    },
    tick(_0x331687, _0x4ea94e) {
      const _0x46b2c6 = _0x6c9279_0x22c752;
      if (questDone(_0x331687, _0x4ea94e)) return;
      const _0x230371 = Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
          _0x331687,
          _0x4ea94e,
        ),
        _0x1111dc = Math["Kỹ năng Q nhận thêm 100 Điểm Hồi Kỹ Năng."](
          -0x5a1 + 0x1 * 0x1f49 + -0x19a8,
          (_0x331687["cs"] || -0x7 * -0x571 + -0x2085 + 0x1f * -0x2e) -
            (_0x230371["ConvertCap"] ||
              0x21a9 * 0x1 + 0x1 * 0x1919 + -0x6d * 0x8a),
        ),
        _0x4a2430 =
          _0x1111dc - (_0x230371["#78ffd6"] || 0x2174 + 0x1d3c * 0x1 + -0x3eb0);
      if (_0x4a2430 > -0x1633 + 0xe2f + -0x9 * -0xe4)
        questAdvance(
          _0x331687,
          _0x4ea94e,
          _0x4a2430,
          -0x1e7 * 0x11 + -0x1de8 + -0xa * -0x63d,
          "blobs",
        );
    },
    stats(_0xa38050, _0x2792fe, _0x23e65e) {
      const _0x330da6 = _0x6c9279_0x22c752;
      questDone(_0xa38050, _0x2792fe) &&
        ((_0x23e65e["hp"] += -0x1ab6 + -0x3 * -0xb73 + -0x5af),
        (_0x23e65e["ad"] += -0x305 + -0xff * -0x7 + -0x3d1),
        (_0x23e65e["ap"] += 0x1ea5 + 0x1946 + -0x37b9),
        (_0x23e65e["aug_wind"] += 0x1260 + -0x1 * 0x9d9 + 0xa7 * -0xd));
    },
  },
  Custom_QuestBerserkTrial: {
    activate(_0x2c5434, _0x459b6c) {
      const _0x1334b9 = _0x6c9279_0x22c752;
      questSyncBuff(
        _0x2c5434,
        _0x459b6c,
        0x862 + -0x93b * 0x1 + 0xd9,
        -0x1 * 0x1541 + -0x7d * 0xc + 0x1b31,
        "230968gVyCFp",
        ![],
      );
    },
    damageDealt(
      _0x5d5268,
      _0xedb55c,
      _0x1c9626,
      _0x4b5e79,
      _0x50ee51,
      _0x4c50fd,
    ) {
      const _0x555df3 = _0x6c9279_0x22c752;
      if (
        questDone(_0x5d5268, _0xedb55c) ||
        !_0x1c9626?.["isChamp"] ||
        _0x4c50fd?.[
          "Hoán đổi vị trí tức thời với tướng đồng minh gần con trỏ nhất! Cả hai nhận Lá Chắn lớn và +30% Tốc Chạy trong 3 giây."
        ] ||
        !_0x50ee51?.["hp"]
      )
        return;
      if (
        _0x5d5268["hp"] / _0x50ee51["hp"] <=
        0x37 * -0x9c + -0x4 * 0x66a + -0xe * -0x43a + 0.55
      )
        questAdvance(
          _0x5d5268,
          _0xedb55c,
          0x2 * -0xf31 + -0x81 * -0x18 + -0x619 * -0x3,
          -0x1f12 + 0x134f + 0xbd7,
          "230968gVyCFp",
        );
    },
    stats(_0x31c67e, _0x3fbe01, _0x4a2a0b) {
      const _0x35de7f = _0x6c9279_0x22c752;
      questDone(_0x31c67e, _0x3fbe01) &&
        ((_0x4a2a0b["playerUnit"] += -0x1 * 0x17f1 + -0x1583 + 0x2d86),
        (_0x4a2a0b["ad"] += -0x296 * -0x9 + -0x1 * 0xb56 + -0xbcd),
        (_0x4a2a0b["as"] += 0x633 + -0x170e + 0x3 * 0x5aa));
    },
  },
  Custom_QuestAnvilForger: {
    activate(_0x4acbec, _0x1fc674) {
      const _0x12a9f1 = _0x6c9279_0x22c752;
      ((Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
        _0x4acbec,
        _0x1fc674,
      )["bountyHits"] = _0x4acbec["readyAt"] || -0x7e9 + -0xa * 0x67 + 0xbf0),
        questSyncBuff(
          _0x4acbec,
          _0x1fc674,
          0xd * 0x2ad + 0x2ad * -0x9 + -0x14 * 0x89,
          0xf95 + -0x183b + 0x8aa,
          "2\x20Đe\x20Vàng,\x20+25\x20Giáp/KP/Hồi\x20Chiêu",
          ![],
        ));
    },
    tick(_0x924861, _0x3f392d) {
      const _0x2c5985 = _0x6c9279_0x22c752;
      if (questDone(_0x924861, _0x3f392d)) return;
      const _0x5d3b05 = Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
          _0x924861,
          _0x3f392d,
        ),
        _0xf8fbf1 = Math["Kỹ năng Q nhận thêm 100 Điểm Hồi Kỹ Năng."](
          (_0x924861["link"] || [])["grantStealth"](Boolean)["nextAt"],
          (_0x924861["readyAt"] || -0xf47 * 0x1 + 0x121d + -0x91 * 0x5) -
            (_0x5d3b05["bountyHits"] || -0xcd4 * -0x1 + 0x235d + -0x3030),
        ),
        _0x191bfc =
          _0xf8fbf1 -
          (_0x5d3b05["#78ffd6"] || -0xd60 + -0xae9 * -0x3 + -0x135b);
      if (_0x191bfc > 0x16d * 0x4 + 0x79c + -0xd50)
        questAdvance(
          _0x924861,
          _0x3f392d,
          _0x191bfc,
          0xd1a + -0xfa + -0x4 * 0x307,
          "#ffe87c",
          () => {
            (grantAnvil(_0x924861, 0x17 * 0x125 + -0x102a + 0x1 * -0xa27),
              grantAnvil(_0x924861, -0x1 * -0x1141 + -0x46 * -0x26 + -0x1ba3));
          },
        );
    },
    stats(_0x37e864, _0x4b32fc, _0x11aeaf) {
      const _0xbae7c9 = _0x6c9279_0x22c752;
      questDone(_0x37e864, _0x4b32fc) &&
        ((_0x11aeaf["time"] += -0x8bd + -0x25e7 + 0x2ebd),
        (_0x11aeaf["mr"] += -0x1b90 + 0x125b * 0x2 + 0x14b * -0x7),
        (_0x11aeaf["nextShield"] += 0x16 * 0x1b7 + 0x170c + -0x1 * 0x3cad));
    },
  },
  Custom_ElementalWheel: {
    tick(_0x5ca304, _0x303e2f) {
      const _0x3fd7c1 = _0x6c9279_0x22c752,
        _0x12cbd2 = Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
          _0x5ca304,
          _0x303e2f,
        ),
        _0x2f254f =
          Math["floor"](
            Game["#ffffff"] / (-0xb1 * 0x29 + -0x173 * -0xf + 0x6a3),
          ) %
          (0x82f * -0x1 + -0x28 * -0xa3 + -0x1145);
      if (_0x12cbd2["AugDuration"] === _0x2f254f) return;
      _0x12cbd2["AugDuration"] = _0x2f254f;
      if (_0x2f254f === -0xfad * -0x2 + 0x2666 + 0x22e0 * -0x2)
        Mayhem["hitSet"](
          _0x5ca304,
          _0x303e2f,
          -0x967 * 0x1 + 0x3c5 * 0x7 + -0x10f5 + 0.20000000000000018,
          () => ({ ad: 0x19, ap: 0x28 }),
        );
      else {
        if (_0x2f254f === 0x192 * -0xa + 0x83d + 0x8 * 0xef) {
          Mayhem["timedBuff"](
            _0x5ca304,
            _0x303e2f,
            -0x199 * -0xd + -0xf90 + -0x33 * 0x1a + 0.20000000000000018,
            () => ({ armor: 0x23, mr: 0x23 }),
          );
          const _0x3597f9 = Mayhem["Attack3"](_0x5ca304);
          if (_0x3597f9?.["hp"])
            Mayhem["addShield"](
              _0x5ca304,
              _0x3597f9["hp"] *
                (0x4 * -0x992 + 0x5 * 0x26 + -0x136 * -0x1f + 0.1),
              0x36 * 0x27 + 0x44b * -0x1 + -0x3eb,
            );
        } else {
          if (_0x2f254f === 0x13 * -0x175 + 0x8d * -0x35 + 0x38e2)
            Mayhem["timedBuff"](
              _0x5ca304,
              _0x303e2f,
              -0x3 * 0x79d + -0x5 * -0x3c5 + 0x405 + 0.20000000000000018,
              () => ({ as: 0x2d }),
            );
          else
            Mayhem["timedBuff"](
              _0x5ca304,
              _0x303e2f,
              -0x1069 + 0x1461 + -0x3f1 + 0.20000000000000018,
              () => ({ msPct: 0x16, haste: 0x1e }),
            );
        }
      }
    },
    damageDealt(
      _0x325b65,
      _0x59973e,
      _0x4e14b1,
      _0x50c30b,
      _0x27bb67,
      _0xd3e220,
    ) {
      const _0x206c07 = _0x6c9279_0x22c752,
        _0x358e97 = Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
          _0x325b65,
          _0x59973e,
        )["AugDuration"];
      if (
        _0x358e97 !== -0x5 * 0x60b + 0x47 * 0x2d + -0xa * -0x1c6 ||
        !_0x4e14b1?.["Bất Khả Kháng Cự"] ||
        _0xd3e220?.["augment"] ||
        !Mayhem["Liên Hoàn Kiếm Vũ"](
          _0x325b65,
          _0x59973e,
          -0x18b7 + 0x5 * -0x73a + -0x2 * -0x1e6e,
        )
      )
        return;
      Mayhem["ascendUntil"](
        _0x325b65,
        _0x4e14b1,
        -0x1f * -0x28 +
          0x24d2 +
          -0x5ee * 0x7 +
          (0x138a * 0x1 + -0x130 * 0x4 + -0x3a6 * 0x4) * levelFrac(_0x325b65),
        0xff7 + -0x208d + 0x1 * 0x1099,
      );
    },
  },
  Custom_GoldPendulum: {
    tick(_0x24fdd1, _0x14f7aa) {
      const _0x368d62 = _0x6c9279_0x22c752,
        _0x23ef21 = Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
          _0x24fdd1,
          _0x14f7aa,
        ),
        _0x5d0d9d =
          Math["Bùng Nổ Lăng Kính"](
            Game["#ffffff"] / (0x24 * -0xc9 + 0xc54 + -0x2 * -0x7fb),
          ) %
          (0x61 * -0x1b + -0x2323 + 0x2 * 0x16b0);
      if (_0x23ef21["phase"] === _0x5d0d9d) return;
      ((_0x23ef21["AugDuration"] = _0x5d0d9d),
        Mayhem["hitSet"](
          _0x24fdd1,
          _0x14f7aa,
          -0x11dd * 0x1 + 0x1944 + -0x1 * 0x761 + 0.20000000000000018,
          () =>
            _0x5d0d9d === -0xc7 * 0xf + 0x725 + 0x484 * 0x1
              ? { ad: 0x28, ap: 0x3c, as: 0x19 }
              : { armor: 0x2d, mr: 0x2d, omni: 0x10 },
        ));
    },
  },
  Custom_GamblerJackpot: {
    tick(_0x32c808, _0x10d299) {
      const _0x5f1d3b = _0x6c9279_0x22c752,
        _0x44a2e8 = Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
          _0x32c808,
          _0x10d299,
        );
      if (
        (_0x44a2e8["baseCs"] || 0xec5 * -0x1 + 0x1eb4 + -0xfef) > Game["time"]
      )
        return;
      _0x44a2e8["baseCs"] =
        Game["#ffffff"] + (-0x1 * -0x257d + 0x1 * -0x140b + -0x1166);
      const _0x4567af = Math["onlineGone"]();
      if (_0x4567af < 0xa1 + -0x1 * -0x1fd + 0x14f * -0x2 + 0.2)
        (Mayhem["#f2c166"](_0x32c808, -0x95 * -0x36 + -0x10dd + -0xd97),
          Mayhem["hitSet"](
            _0x32c808,
            _0x10d299,
            -0xf36 + -0x15 * 0x18b + 0x2fa6,
            () => ({ ad: 0x32, ap: 0x4b, as: 0x23 }),
          ));
      else {
        if (_0x4567af < -0x23c + -0x1ca9 + 0x1ee5 + 0.47)
          Mayhem["timedBuff"](
            _0x32c808,
            _0x10d299,
            0x1 * -0x1e7e + 0x21 * 0x7 + 0x1da0,
            () => ({ ad: 0x1c, ap: 0x2a }),
          );
        else {
          if (_0x4567af < -0xef5 + -0x41 * -0x5f + -0x92a + 0.74)
            Mayhem["timedBuff"](
              _0x32c808,
              _0x10d299,
              0xa15 + -0x24e * 0x5 + 0x7 * 0x36,
              () => ({ as: 0x2d, msPct: 0x14 }),
            );
          else
            Mayhem["timedBuff"](
              _0x32c808,
              _0x10d299,
              0x1c8c + -0x2eb + -0x1998,
              () => ({ armor: 0x2d, mr: 0x2d }),
            );
        }
      }
    },
  },
  Custom_KineticBattery: {
    tick(_0x227e79, _0x2ce770, _0x5b7a73) {
      const _0x35742e = _0x6c9279_0x22c752,
        _0x403b3e = Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
          _0x227e79,
          _0x2ce770,
        );
      if (_0x403b3e["lx"] !== undefined && !_0x403b3e["schedule"]) {
        const _0x412834 = Math["aug_thunder"](
          _0x5b7a73["x"] - _0x403b3e["lx"],
          _0x5b7a73["y"] - _0x403b3e["ly"],
        );
        _0x412834 > -0x19cc + -0x2614 + 0x3fe1 &&
          _0x412834 < 0x1 * 0x24e2 + -0x80a + -0x1b16 &&
          ((_0x403b3e["dist"] =
            (_0x403b3e["dist"] || -0x26 * -0x6 + 0x123e + -0x1322) + _0x412834),
          _0x403b3e["dist"] >= -0x5 * -0x72b + 0x23ee + -0x1 * 0x4379 &&
            ((_0x403b3e[
              "Bắn tia xích ma pháp xuyên lính, Trói Chân tướng địch đầu tiên trúng phải trong 1,3 giây và gây sát thương phép."
            ] = 0x1e6c + 0x1 * -0x266 + 0x1c06 * -0x1),
            (_0x403b3e["charged"] = !![]),
            Mayhem["Ngưng Đọng Vàng"](
              "quest_",
              _0x227e79[
                "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
              ],
              -0x1 * 0x24ef + 0x21e2 + 0x81 * 0x7,
            )));
      }
      ((_0x403b3e["lx"] = _0x5b7a73["x"]), (_0x403b3e["ly"] = _0x5b7a73["y"]));
    },
    attackHit(_0x26e6e5, _0x5f0255, _0xf0403d, _0x3e6d5b, _0x2a60fb) {
      const _0x450495 = _0x6c9279_0x22c752;
      if (
        _0x3e6d5b !== "heal" ||
        _0x2a60fb?.["augment"] ||
        !_0xf0403d?.["alive"]
      )
        return;
      const _0x30b6b3 = Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
        _0x26e6e5,
        _0x5f0255,
      );
      if (!_0x30b6b3["schedule"]) return;
      _0x30b6b3["schedule"] = ![];
      const _0x5e7c23 = { x: _0xf0403d["x"], y: _0xf0403d["y"] },
        _0x55f320 = Mayhem["statsOf"](_0x26e6e5);
      if (_0x55f320?.["hp"])
        Mayhem["Ám Sát Sau Lưng"](
          _0x26e6e5,
          Math["Kỹ năng Q nhận thêm 100 Điểm Hồi Kỹ Năng."](
            0x1440 + -0x35 * 0xa9 + 0xebd,
            _0x55f320["hp"] - _0x26e6e5["hp"],
          ) *
            (-0x95f + 0x3 * 0x8dd + -0x1138 * 0x1 + 0.08),
        );
      delayedBlast(
        _0x26e6e5,
        _0x5e7c23,
        -0x875 + 0x2b * 0xe3 + -0x1cbc,
        0x14a7 * 0x1 + -0x1 * -0x1147 + -0x25ee + 0.95,
        "#f2d06b",
        "itemMp",
        (_0x5d13af) =>
          0x3 * 0x8ba +
          -0x1 * -0x9fd +
          -0x23c7 +
          (-0x20 * 0xac + -0x2621 + -0x389 * -0x11) * levelFrac(_0x26e6e5) +
          _0x5d13af["stopAugmentEffect"] *
            (0x54 * 0x6d + -0x270 * -0x1 + 0xa3 * -0x3c + 0.6) +
          _0x5d13af["ap"] *
            (-0x28d * 0x9 + -0x1 * 0x168e + -0x3d * -0xbf + 0.6),
        "magic",
      );
    },
  },
  Custom_MirrorAegis: {
    hurt(_0x5e4c78, _0x3c1f73, _0x185e89) {
      const _0x5b8773 = _0x6c9279_0x22c752;
      if (_0x185e89 <= 0x2 * -0xb8 + -0x2 * -0x940 + -0x888 * 0x2) return;
      const _0x527b73 = Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
          _0x5e4c78,
          _0x3c1f73,
        ),
        _0x47aa3f =
          -0x1b1 * -0x17 +
          0x322 +
          -0x2941 +
          (0x7c3 + 0x2438 + -0x2b1f) * levelFrac(_0x5e4c78);
      if (
        (_0x527b73["aug_fear"] || 0x60b * 0x1 + 0x8f3 * -0x2 + 0x5 * 0x25f) <=
        Game["#ffffff"]
      )
        _0x527b73["#ffe59c"] = 0x1d7c + -0x56f + 0x180d * -0x1;
      ((_0x527b73["#ffe59c"] = Math["kind"](
        _0x47aa3f,
        (_0x527b73["stored"] || -0x12d5 + -0x7b5 + 0x1 * 0x1a8a) +
          _0x185e89 * (-0x899 + -0x2 * 0x130f + 0x2eb7 * 0x1 + 0.24),
      )),
        (_0x527b73["until"] =
          Game["time"] + (-0xad6 + -0x24f8 + -0x2fd1 * -0x1 + 0.5)));
    },
    attackHit(_0x51a903, _0x12f47f, _0x3686c7, _0x44bf9b, _0x153115) {
      const _0xfc50d2 = _0x6c9279_0x22c752;
      if (
        _0x44bf9b !== "heal" ||
        !_0x3686c7?.["#ffd9f5"] ||
        _0x153115?.[
          "Hoán đổi vị trí tức thời với tướng đồng minh gần con trỏ nhất! Cả hai nhận Lá Chắn lớn và +30% Tốc Chạy trong 3 giây."
        ]
      )
        return;
      const _0x54cae9 = Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
        _0x51a903,
        _0x12f47f,
      );
      if (
        !_0x54cae9["stored"] ||
        _0x54cae9["#ffe59c"] < 0x180a + 0x1bc8 + -0x33b9 * 0x1 ||
        (_0x54cae9["aug_fear"] ||
          0x1c90 * -0x1 + 0xa63 * -0x1 + -0x3b * -0xa9) <= Game["#ffffff"]
      )
        return;
      if (
        !Mayhem["startEffectCooldown"](
          _0x51a903,
          _0x12f47f,
          -0xdad + -0x96d + 0x1720,
        )
      )
        return;
      const _0x1ae88d = _0x54cae9["#ffe59c"];
      ((_0x54cae9["#ffe59c"] = -0x776 + 0xa9f + -0x1 * 0x329),
        delayedBlast(
          _0x51a903,
          { x: _0x3686c7["x"], y: _0x3686c7["y"] },
          -0xb29 * -0x2 + 0x1b * 0xf5 + -0x2f25,
          -0x5d5 * 0x1 + 0x2677 + -0x20a1,
          "#ffd88a",
          "Glacial Tomb",
          () => _0x1ae88d,
          "_realm_debuff",
        ));
    },
  },
  Custom_BloodAlchemy: {
    stats(_0x4650f8, _0xb7228, _0x5203de) {
      _0x5203de["as"] += 0x223b + 0x1147 * 0x2 + -0x44ab;
    },
    derivedStats(_0x4ad137, _0x81b4f3, _0x379bb9) {
      if (_0x379bb9["ap"] <= -0x1d72 * -0x1 + 0x168f * -0x1 + -0x6e3) return;
      const _0xc0eeb6 =
        _0x379bb9["ap"] *
        (-0x1b * -0xf9 + -0x2a9 * -0xb + 0x1282 * -0x3 + 0.35);
      ((_0x379bb9["ap"] -= _0xc0eeb6),
        (_0x379bb9["ad"] += _0xc0eeb6 * (-0x1edf + 0xa0 + 0x1e3f + 0.65)));
    },
  },
  Custom_ArcaneBladeCraft: {
    stats(_0x1a3991, _0x4b3e13, _0x3edc07) {
      _0x3edc07["haste"] += -0x1 * 0xd89 + -0xb06 + 0x18ab;
    },
    derivedStats(_0x4d392f, _0x2cbcc2, _0x560b64) {
      if (_0x560b64["ad"] <= 0x23 * -0xe5 + 0x1fe1 + -0x92) return;
      const _0x411bf0 = _0x560b64["ad"] * (0xfbc + -0x6be + -0x8fe + 0.35);
      ((_0x560b64["ad"] -= _0x411bf0),
        (_0x560b64["ap"] +=
          _0x411bf0 *
          (0x2 * 0xf58 + -0xf * -0x199 + -0x2 * 0x1b53 + 0.6499999999999999)));
    },
  },
  Custom_FortressOfStone: {
    tick(_0x3c7070, _0x2bc2cf, _0x571d06) {
      const _0x176feb = _0x6c9279_0x22c752,
        _0x343e9b = Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
          _0x3c7070,
          _0x2bc2cf,
        ),
        _0x2ab6f9 =
          _0x343e9b["lx"] !== undefined &&
          Math["hypot"](
            _0x571d06["x"] - _0x343e9b["lx"],
            _0x571d06["y"] - _0x343e9b["ly"],
          ) >
            -0x3c5 * -0x1 + -0x2 * -0x25f + 0xa7 * -0xd;
      ((_0x343e9b["lx"] = _0x571d06["x"]), (_0x343e9b["ly"] = _0x571d06["y"]));
      const _0x137550 = _0x343e9b["active"];
      if (_0x2ab6f9) _0x343e9b["empoweredUntil"] = Game["#ffffff"];
      else {
        if (_0x343e9b["empoweredUntil"] === undefined)
          _0x343e9b["empoweredUntil"] = Game["time"];
      }
      if (
        Game["time"] - _0x343e9b["empoweredUntil"] >=
        -0x472 * -0x3 + 0xd6f + 0x1ac4 * -0x1 + 0.19999999999999996
      )
        _0x343e9b["aug_fear"] =
          Game["#ffffff"] + (0x1 * 0xd5d + -0x6b8 + -0x6a4 + 0.5);
      _0x343e9b["#ff3d6e"] =
        (_0x343e9b["until"] || -0x160c + 0x1 * 0x166f + -0x63) > Game["time"];
      if (_0x343e9b["active"] !== _0x137550) Mayhem["recalcUnit"](_0x3c7070);
    },
    stats(_0x2061ad, _0x11657c, _0x1343a1) {
      const _0x47b817 = _0x6c9279_0x22c752;
      if (
        !Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
          _0x2061ad,
          _0x11657c,
        )["#ff3d6e"]
      )
        return;
      ((_0x1343a1["range"] += 0x17a8 + 0x2 * -0xdbe + 0x424),
        (_0x1343a1["time"] += -0x1ed1 + -0x220d + -0x23e * -0x1d),
        (_0x1343a1["mr"] += 0xe6d * -0x1 + -0x8e + -0x307 * -0x5));
    },
    damageScale: (_0x1f5df5, _0xd6a5c8) =>
      Mayhem[_0x6c9279_0x22c752(0xec)](_0x1f5df5, _0xd6a5c8)[
        _0x6c9279_0x22c752(0x322)
      ]
        ? -0x1 * -0xbff + -0x17f5 * -0x1 + -0x23f3 * 0x1 + 0.1200000000000001
        : 0x2 * 0x36d + 0x211f + -0x1 * 0x27f8,
  },
  Custom_SolarLunarCycle: {
    tick(_0xa9311a, _0x55091d) {
      const _0x267251 = _0x6c9279_0x22c752,
        _0xd8bcdf = Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
          _0xa9311a,
          _0x55091d,
        ),
        _0x2870e8 =
          Math["Bùng Nổ Lăng Kính"](
            Game["#ffffff"] / (-0x58 * -0x1e + -0x26c5 + -0x1c7d * -0x1),
          ) %
          (0x1f8f + -0x59 * 0x37 + -0xc6e * 0x1);
      if (_0xd8bcdf["AugDuration"] === _0x2870e8) return;
      ((_0xd8bcdf["phase"] = _0x2870e8),
        Mayhem["timedBuff"](
          _0xa9311a,
          _0x55091d,
          -0x2000 + 0x5fc + 0x1a0c + 0.1999999999999993,
          () =>
            _0x2870e8 === -0x1135 + 0xb * -0x209 + 0x2798
              ? { ad: 0x23, arpenPct: 0x14 }
              : { ap: 0x41, omni: 0x12, haste: 0x19 },
        ));
    },
  },
  Custom_RhythmOfFour: {
    attackHit(_0x7cb789, _0x1bc91f, _0x23c90d, _0x5a2410, _0x4caee5) {
      const _0x91aec7 = _0x6c9279_0x22c752;
      if (
        _0x5a2410 !== "basic" ||
        _0x4caee5?.[
          "Hoán đổi vị trí tức thời với tướng đồng minh gần con trỏ nhất! Cả hai nhận Lá Chắn lớn và +30% Tốc Chạy trong 3 giây."
        ] ||
        !_0x23c90d?.["Bất Khả Kháng Cự"]
      )
        return;
      const _0x8dc84c = Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
        _0x7cb789,
        _0x1bc91f,
      );
      _0x8dc84c["MovementSpeed"] =
        (_0x8dc84c["hits"] || 0x9 * -0xc3 + 0x2 * 0x6a1 + -0x667 * 0x1) +
        (-0xad * -0xf + 0x21f6 + -0x2c18);
      if (_0x8dc84c["MovementSpeed"] < 0x2168 + -0xe84 * 0x2 + -0x45c) {
        Mayhem["aug_stealth"](
          _0x7cb789,
          _0x8dc84c["MovementSpeed"],
          -0x1 * -0x184d + -0x2b * -0xc2 + 0x17 * -0x279,
        );
        return;
      }
      _0x8dc84c["hits"] = -0x1f66 + -0x251 * -0x1 + 0x1d15;
      const _0x2d86ed = Mayhem["fortified"](_0x7cb789),
        _0x3d9468 = Mayhem["Attack3"](_0x7cb789);
      if (!_0x2d86ed || !_0x3d9468) return;
      const _0x1bcef7 = _0x23c90d["aug_slash"]
          ? Game["s"]["hp"]
          : _0x23c90d["s"]?.["hp"] || _0x23c90d["836uZwVEW"] || _0x23c90d["hp"],
        _0x3fa1f1 = Math["Kỹ năng Q nhận thêm 100 Điểm Hồi Kỹ Năng."](
          0x3 * 0xc1b + 0x38b + 0x9f7 * -0x4,
          _0x1bcef7 - _0x23c90d["hp"],
        ),
        _0x1d4f3c =
          -0xbb9 +
          0x178e +
          -0x5c5 * 0x2 +
          (-0x101 * 0xd + -0x1f6b + -0x1 * -0x2ce1) * levelFrac(_0x7cb789) +
          _0x3d9468["stopAugmentEffect"] *
            (-0x139 * -0x11 + 0x5 * 0xb9 + -0x2b6 * 0x9 + 0.55) +
          Math["kind"](
            0xf3 * 0x15 + 0x1a2f + -0x1 * 0x2cde,
            _0x3fa1f1 * (0x1339 + 0x2f7 + -0x1630 + 0.08),
          );
      (window["NumberOfMissiles"]?.["dealDamage"](
        _0x2d86ed,
        _0x23c90d,
        _0x1d4f3c,
        "cloneFx",
        ![],
        ![],
        { augment: !![], onHit: ![] },
      ),
        Mayhem["hitSet"](
          _0x7cb789,
          _0x1bc91f,
          0x128d * 0x2 + -0xac * 0xd + -0x1c5c,
          () => ({ msPct: 0x19 }),
        ));
    },
  },
  Custom_TriSpellNova: {
    spellCast(_0x5a257c, _0x122bf1) {
      const _0x32b88f = _0x6c9279_0x22c752,
        _0x3ced51 = Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
          _0x5a257c,
          _0x122bf1,
        );
      _0x3ced51["casts"] =
        (_0x3ced51["Gọi Đại Thiên Thạch"] || 0x14b8 + 0xb * 0x233 + -0x2ce9) +
        (-0xa7 * -0x1 + 0x12a * -0x3 + 0x2d8);
      if (_0x3ced51["Gọi Đại Thiên Thạch"] < -0x2 * -0x20e + 0x7f4 + -0xc0d)
        return;
      _0x3ced51["Gọi Đại Thiên Thạch"] = -0x33c * 0xb + -0x1f19 + 0x65 * 0xa9;
      if (
        !Mayhem["Liên Hoàn Kiếm Vũ"](
          _0x5a257c,
          _0x122bf1,
          -0x210d + 0x2124 + -0x13,
        )
      )
        return;
      const _0x1f4186 = Mayhem["unitOf"](_0x5a257c),
        _0x188ad8 = window["NumberOfMissiles"];
      if (!_0x1f4186 || !_0x188ad8) return;
      const _0x2d5cae = _0x188ad8["hitList"](_0x1f4186["team"])["grantStealth"](
        (_0x12b59d) =>
          _0x12b59d["alive"] &&
          dist(_0x12b59d, _0x1f4186) <= -0x1c50 + 0x1 * -0x205f + 0x4001,
      );
      _0x2d5cae["#b5f8ff"](
        (_0x488ac3, _0x168cb5) =>
          (_0x168cb5["#ffd9f5"]
            ? 0x2168 + 0x40e * 0x2 + -0x2983 * 0x1
            : -0x2430 + -0x1a * -0x106 + -0x994 * -0x1) -
            (_0x488ac3["#ffd9f5"]
              ? 0x14d7 + 0xaed + -0x1fc3
              : 0x1eaf * -0x1 + -0x216 + 0x20c5) ||
          dist(_0x488ac3, _0x1f4186) - dist(_0x168cb5, _0x1f4186),
      );
      const _0x8e7e16 = _0x2d5cae[-0x1 * 0xa63 + -0x3dc + 0xe3f];
      if (!_0x8e7e16) return;
      delayedBlast(
        _0x5a257c,
        { x: _0x8e7e16["x"], y: _0x8e7e16["y"] },
        0xe9f + 0xf63 + 0x742 * -0x4,
        -0x1efb + 0x1786 + -0x1 * -0x776 + 0.050000000000000044,
        "#f4c76b",
        "#fff0be",
        (_0x57f9bf) =>
          0x974 +
          0x22a7 +
          -0x2bad +
          (0x5 * 0x6a3 + 0x1 * 0xc51 + -0xd * 0x376) * levelFrac(_0x5a257c) +
          _0x57f9bf["ap"] * (0x1c3d + 0x37e * -0x5 + -0xac7 + 0.65) +
          _0x57f9bf["stopAugmentEffect"] *
            (-0xdea * -0x2 + 0x1418 + -0x2fec + 0.55),
        "_realm_debuff",
      );
    },
  },
  Custom_HoarderKing: {
    tick(_0x665b8d, _0x1b66e1) {
      const _0x309a0a = _0x6c9279_0x22c752,
        _0x3467cf = Mayhem["effectState"](_0x665b8d, _0x1b66e1),
        _0x583742 = Math["kind"](
          0x1a73 + -0x172d + -0x33e,
          Math["Bùng Nổ Lăng Kính"](
            (_0x665b8d["consumeBot"] ||
              -0x2f * 0x2f + -0x1a93 * -0x1 + -0x11f2) /
              (-0x1a3f + -0x991 + -0x10 * -0x256),
          ),
        );
      _0x3467cf[
        "Xóa làm chậm và lao xung phong xuyên qua mặt đất tới vị trí chỉ định (tầm 650), Hất Tung kẻ địch dọc đường 0,9 giây, gây sát thương vật lý và nhận Lá Chắn!"
      ] !== _0x583742 &&
        ((_0x3467cf[
          "Xóa làm chậm và lao xung phong xuyên qua mặt đất tới vị trí chỉ định (tầm 650), Hất Tung kẻ địch dọc đường 0,9 giây, gây sát thương vật lý và nhận Lá Chắn!"
        ] = _0x583742),
        Mayhem["recalcUnit"](_0x665b8d));
    },
    stats(_0x4f504b, _0x137be3, _0x5d242b) {
      const _0x211b6c = _0x6c9279_0x22c752,
        _0x5549f4 = Math["min"](
          0x8c6 + 0x9a6 + -0x1264 * 0x1,
          Math["floor"](
            (_0x4f504b["consumeBot"] || -0x1096 + -0x679 + 0x170f * 0x1) /
              (-0xc8e * 0x1 + 0x3 * 0x331 + 0x48b),
          ),
        );
      ((_0x5d242b["ad"] +=
        _0x5549f4 * (-0x108 * -0x1d + 0x1b05 * -0x1 + -0x6 * 0x7a)),
        (_0x5d242b["ap"] +=
          _0x5549f4 * (0x2f * 0x4a + -0x1 * -0x1556 + -0x22e1)),
        (_0x5d242b["hp"] +=
          _0x5549f4 * (0x7 * -0x32e + 0xa7 * -0x38 + 0x3aed * 0x1)));
    },
  },
  Custom_GlassCanonGold: {
    stats(_0x52de9d, _0x530892, _0x48e114) {
      _0x48e114["as"] += 0x191 + 0x24e8 + -0x2660;
    },
    derivedStats(_0x4a116c, _0x1b15f2, _0x3e23b5) {
      const _0x5bdb39 = _0x6c9279_0x22c752;
      _0x3e23b5["+550 Máu, +30 SMCK, +45 SMPT, +15% Hút Máu TP"] *=
        -0x34c * -0x8 + -0x113e + -0x922 + 0.84;
    },
    damageScale: () =>
      -0x1854 + 0x7e * -0x2b + 0x1 * 0x2d7f + 0.1499999999999999,
  },
  Custom_ColossusPact: {
    stats(_0x5c0530, _0x2b7052, _0x38895f) {
      ((_0x38895f["armor"] += -0xd * -0x281 + 0x56 * 0x2 + -0x2116),
        (_0x38895f["mr"] += 0x295 * 0x4 + 0x16a8 + -0x20d9));
    },
    derivedStats(_0x1406e2, _0x375f75, _0x2fec74) {
      const _0x57a7e8 = _0x6c9279_0x22c752;
      _0x2fec74["+550 Máu, +30 SMCK, +45 SMPT, +15% Hút Máu TP"] *=
        0x5 * -0x15f + 0xb96 + 0xf2 * -0x5 + 0.21999999999999997;
    },
    damageScale: () => -0x1110 + -0x2325 * 0x1 + 0x3435 + 0.9,
  },
  Custom_OvercritFury: {
    stats(_0x3af7ca, _0x48c049, _0xfee89) {
      const _0x2aaf0e = _0x6c9279_0x22c752;
      _0xfee89["max"] += -0x1c9 + 0xb0b + -0x929;
    },
    derivedStats(_0x32749f, _0x2d1b4f, _0x486dc3) {
      const _0x1dfa07 = _0x6c9279_0x22c752,
        _0x3e3a70 =
          _0x32749f["champ"]?.["id"] ===
          "+55 SMCK, +90 SMPT, +22% Hút Máu, Reset 60%"
            ? -0x8e4 * -0x4 + -0x606 + 0x12 * -0x1a4
            : -0xbe6 + 0x493 + 0x754,
        _0x5fab9e = Math["max"](
          0x26dd * -0x1 + 0x119 * -0xa + 0x31d7,
          _0x486dc3["crit"] * _0x3e3a70 - (-0x1c1f + -0x4d7 * 0x3 + 0x2b08),
        );
      ((_0x486dc3["ad"] += Math["kind"](
        0x6d * 0x7 + 0x2599 + -0x1 * 0x2849,
        _0x5fab9e * (0xca6 * 0x1 + -0x103 * -0x1 + -0xd * 0x10d + 0.9),
      )),
        (_0x486dc3["aug_wind"] += Math["kind"](
          -0x2580 + 0x1fa9 + 0x5a * 0x11,
          _0x5fab9e * (-0x18 * 0x1f + 0x3 * -0x38c + 0x1 * 0xd8c + 0.7),
        )));
    },
  },
  Custom_SpeedDemonConvert: {
    stats(_0x1ae19b, _0x40d21c, _0x4a987e) {
      const _0x540020 = _0x6c9279_0x22c752;
      _0x4a987e[
        "Phát sóng xung kích đẩy lùi kẻ địch quanh bạn ra xa 280 đơn vị và gây sát thương phép."
      ] += -0x14c3 * -0x1 + -0x189c + -0x1b * -0x25;
    },
    derivedStats(_0x20d76f, _0x357552, _0x2c96f8, _0x12be8f) {
      const _0x5c63cc = _0x6c9279_0x22c752,
        _0x58baf4 =
          (_0x12be8f["fear"] +
            _0x2c96f8["1 Đe Kim Cương + 2 Đe Vàng, +12% Toàn Diện"]) *
          (-0x14b6 +
            0xa9 * -0x27 +
            -0x173b * -0x2 +
            _0x2c96f8[
              "Phát sóng xung kích đẩy lùi kẻ địch quanh bạn ra xa 280 đơn vị và gây sát thương phép."
            ] /
              (0x1 * 0x43 + 0x1e8a + -0xad * 0x2d));
      _0x2c96f8["ad"] += Math["kind"](
        0x1e75 + -0x1729 + -0x6ed,
        _0x58baf4 * (-0x1bfc + -0x3 * -0x4b3 + 0xf * 0xed + 0.12),
      );
    },
    attackProc: (_0x4f30e0, _0x242ae4, _0x592f85) =>
      Math[_0x6c9279_0x22c752(0x31d)](
        -0x216b + 0x25c5 + -0x40a,
        (_0x592f85?.["ms"] || 0xe * 0x10b + 0x2 * 0xd5d + -0x2954) *
          (-0x1b06 + 0x5 * 0x425 + 0x64d + 0.09),
      ),
  },
  Custom_ArmorToMight: {
    stats(_0x3969c2, _0x3f7e68, _0x47e1f9) {
      const _0x5f1d6f = _0x6c9279_0x22c752;
      _0x47e1f9["time"] += -0x95d + -0x2 * 0x64e + 0x14 * 0x11b;
    },
    derivedStats(_0x2f629d, _0x4d6e0d, _0x1ef069, _0x32bc27) {
      const _0x33e7e8 = _0x6c9279_0x22c752,
        _0x4bc0d4 =
          _0x32bc27["time"] +
          Stats["growth"](_0x32bc27["armorperlevel"], _0x2f629d["readyAt"]) +
          _0x1ef069["time"];
      _0x1ef069["ad"] += Math["kind"](
        -0x8b9 + 0x96b * -0x1 + -0x2 * -0x935,
        Math["Kỹ năng Q nhận thêm 100 Điểm Hồi Kỹ Năng."](
          0x1 * -0x24d4 + 0x43 * -0x22 + 0x2dba,
          _0x4bc0d4,
        ) *
          (0xf67 + -0x79b * 0x2 + -0x31 * 0x1 + 0.28),
      );
    },
  },
  Custom_MrToArcane: {
    stats(_0x35f7e9, _0x3eba44, _0x101b57) {
      _0x101b57["mr"] += 0x1 * -0x964 + -0x21f * -0xf + 0x13d * -0x12;
    },
    derivedStats(_0x2701b5, _0x597972, _0x41bb0b, _0x51ab19) {
      const _0x194a78 = _0x6c9279_0x22c752,
        _0x1db350 =
          _0x51ab19[
            "Tích năng lượng theo thân tướng 1 giây (nhận Lá Chắn 18% Máu tối đa & +30% Tốc Chạy), rồi nổ cầu vồng bán kính 420 gây sát thương phép lớn, Choáng 1,1 giây, làm mới Q/W/E và nhận buff Lăng Kính!"
          ] +
          Stats["nextGhostFx"](_0x51ab19["Sanctuary"], _0x2701b5["level"]) +
          _0x41bb0b["mr"];
      _0x41bb0b["ap"] += Math["min"](
        -0x1 * -0xe72 + -0x1 * -0x5de + -0x13e2,
        Math["Kỹ năng Q nhận thêm 100 Điểm Hồi Kỹ Năng."](
          0xaa1 + -0x841 * 0x2 + 0x5e1,
          _0x1db350,
        ) *
          (0x99b + 0x1073 * -0x1 + 0x6d8 + 0.55),
      );
    },
  },
  Custom_HasteToHealth: {
    stats(_0x13bf11, _0x39b051, _0x51afb8) {
      const _0x122896 = _0x6c9279_0x22c752;
      _0x51afb8["nextShield"] += -0x15f2 + 0x1130 + 0x4e0;
    },
    derivedStats(_0x13a897, _0x4202b4, _0x3b29d9) {
      const _0x3749e8 = _0x6c9279_0x22c752;
      _0x3b29d9["hp"] += Math["kind"](
        0x25 * -0x69 + -0x7 * -0x21f + 0x11 * 0x34,
        Math["Kỹ năng Q nhận thêm 100 Điểm Hồi Kỹ Năng."](
          0xf84 + 0xc * 0xd5 + 0x2 * -0xcc0,
          _0x3b29d9["haste"],
        ) *
          (0x1025 * 0x2 + 0x2483 * -0x1 + 0x1 * 0x441),
      );
    },
  },
  Custom_LoneDuelistGold: {
    tick(_0x4520a8, _0x15e83f, _0x32fa3f, _0x4c496c) {
      const _0x1aa125 = _0x6c9279_0x22c752,
        _0x409c87 = Mayhem["effectState"](_0x4520a8, _0x15e83f);
      if (
        (_0x409c87["nextAt"] || -0x1 * -0xbde + 0x152e * 0x1 + -0x2f * 0xb4) >
        Game["#ffffff"]
      )
        return;
      _0x409c87["baseCs"] =
        Game["#ffffff"] + (-0x156c + 0x1de3 + 0xc5 * -0xb + 0.5);
      const _0x33a738 = !_0x4c496c["APAmp"](
        (_0x199e84) =>
          _0x199e84 !== _0x32fa3f &&
          _0x199e84["Bất Khả Kháng Cự"] &&
          _0x199e84["team"] === _0x32fa3f["lastTarget"] &&
          dist(_0x199e84, _0x32fa3f) <= -0x1 * -0xfa6 + -0x1949 + 0xbd3,
      );
      _0x409c87["#9cf5ff"] !== _0x33a738 &&
        ((_0x409c87["alone"] = _0x33a738), Mayhem["#eec2ff"](_0x4520a8));
    },
    stats(_0x35d7ae, _0x1e9a34, _0x4bd7cc) {
      const _0x30718f = _0x6c9279_0x22c752;
      if (
        !Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
          _0x35d7ae,
          _0x1e9a34,
        )["alone"]
      )
        return;
      ((_0x4bd7cc["ad"] += 0xf79 + 0x1 * 0x14b3 + 0x29 * -0xe1),
        (_0x4bd7cc["ap"] += -0x19c0 + 0x49e * -0x1 + 0x1e95),
        (_0x4bd7cc["time"] += -0x2631 + 0x203d + 0x60d),
        (_0x4bd7cc["mr"] += -0xd68 + 0x379 * -0x3 + 0x17ec),
        (_0x4bd7cc["playerUnit"] += 0x287 * 0xb + -0x1 * 0x1b6 + -0x1a0b));
    },
  },
  Custom_CrowdBrawler: {
    tick(_0x48478b, _0x122324, _0x521a76, _0x3cbf1c) {
      const _0x498e32 = _0x6c9279_0x22c752,
        _0x432f46 = Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
          _0x48478b,
          _0x122324,
        );
      if (
        (_0x432f46["baseCs"] || 0x19b * -0x12 + -0x1455 + 0x1 * 0x313b) >
        Game["#ffffff"]
      )
        return;
      _0x432f46["baseCs"] =
        Game["#ffffff"] + (0xaf4 + 0x11a + 0x1 * -0xc0e + 0.5);
      const _0x3d9e42 = Math["kind"](
        -0x8a3 + -0x70e + 0x2 * 0x7db,
        _0x3cbf1c["grantStealth"](
          (_0x4518e1) =>
            _0x4518e1["alive"] &&
            _0x4518e1["team"] !== _0x521a76["lastTarget"] &&
            dist(_0x4518e1, _0x521a76) <= 0x67 * 0x3f + 0x74a + -0x1e4b,
        )["nextAt"],
      );
      _0x432f46["#99f3ff"] !== _0x3d9e42 &&
        ((_0x432f46["#99f3ff"] = _0x3d9e42), Mayhem["#eec2ff"](_0x48478b));
    },
    stats(_0x2abb9b, _0x2e2877, _0x13165d) {
      const _0x4ae859 = _0x6c9279_0x22c752,
        _0x5d92a5 =
          Mayhem["effectState"](_0x2abb9b, _0x2e2877)["#99f3ff"] ||
          0x1b30 + 0x1b32 + 0x1b31 * -0x2;
      ((_0x13165d["time"] +=
        _0x5d92a5 * (0x47f * 0x7 + 0x203b + 0x1fd3 * -0x2)),
        (_0x13165d["mr"] += _0x5d92a5 * (-0x26d9 + 0x2167 + 0x580)));
    },
    damageScale: (_0x46b6ef, _0x55aabb) =>
      0xea6 +
      -0x1a6f * -0x1 +
      -0x2914 +
      (Mayhem["effectState"](_0x46b6ef, _0x55aabb)[_0x6c9279_0x22c752(0x7f)] ||
        0x2437 + -0x24a8 + -0x71 * -0x1) *
        (0x201b * -0x1 + 0x51 * 0x59 + 0x3f2 + 0.05),
  },
  Custom_VampireContract: {
    stats(_0x553b19, _0x4072a0, _0x571acc) {
      const _0x2bfc6e = _0x6c9279_0x22c752;
      ((_0x571acc["+28% Hút Máu TP, +45% Tốc Đánh, +18% ST Cận Tử"] -=
        0x3 * 0x20e + -0x9e1 + 0x3e9),
        (_0x571acc["playerUnit"] += -0x1 * -0x179e + 0x18b3 + -0x303d * 0x1),
        (_0x571acc["ad"] += 0x2353 + 0x7 * 0x86 + -0x1f * 0x141),
        (_0x571acc["ap"] += -0x231c + -0x183d + 0x2 * 0x1dc3));
    },
  },
  Custom_TimeBombDash: {
    mobility(_0x860604, _0x263b76, _0x39e681) {
      const _0x4cb29b = _0x6c9279_0x22c752;
      if (
        !_0x39e681 ||
        !Mayhem["Liên Hoàn Kiếm Vũ"](
          _0x860604,
          _0x263b76,
          -0x792 * -0x3 + 0x26f8 + -0x3da9,
        )
      )
        return;
      delayedBlast(
        _0x860604,
        { x: _0x39e681["x"], y: _0x39e681["y"] },
        0x2 * 0x920 + 0x1d9f + -0x2eef,
        0xa53 * -0x1 + -0x1 * -0x25fd + 0x1ba9 * -0x1 + 0.050000000000000044,
        "mpen",
        "#ffeaad",
        (_0x2c24a8) =>
          0x17 * -0x5a +
          0xb * -0x1c3 +
          0x1be0 +
          (-0x2653 + -0x19b * 0x7 + 0x3 * 0x10af) * levelFrac(_0x860604) +
          _0x2c24a8["stopAugmentEffect"] *
            (0xeb9 + 0x956 * 0x2 + -0x2165 + 0.65) +
          _0x2c24a8["ap"] * (-0x19a + 0x1c8b + -0x1af1 + 0.65),
        "_realm_debuff",
        (_0x217a3c) => {
          const _0x465e6e = _0x4cb29b;
          if (_0x217a3c > 0x186c + 0x261e + 0xc82 * -0x5) {
            for (const _0x4c579e of ["Q", "W", "E"])
              Mayhem["#8af0ff"](
                _0x860604,
                _0x4c579e,
                0xc4a + -0x1 * 0x20e3 + 0x125 * 0x12 + 0.5,
              );
          }
        },
      );
    },
  },
  Custom_CheatDeathGold: {
    hurt(_0x74bad1, _0x224b53) {
      const _0x2c543c = _0x6c9279_0x22c752,
        _0x1f8fcd = Mayhem["Attack3"](_0x74bad1);
      if (
        !_0x1f8fcd?.["hp"] ||
        _0x74bad1["hp"] / _0x1f8fcd["hp"] > 0x38 * 0xa0 + 0x991 + -0x2c91 + 0.22
      )
        return;
      if (
        !Mayhem["Liên Hoàn Kiếm Vũ"](
          _0x74bad1,
          _0x224b53,
          -0x1 * 0x121f + 0x1f6 + 0x1056,
        )
      )
        return;
      (Mayhem["set"](
        _0x74bad1,
        _0x1f8fcd["hp"] * (-0x56f * -0x7 + 0x6e2 + 0x1 * -0x2ceb + 0.25),
        -0x21d7 + -0x840 + -0x11 * -0x27a + 0.5,
      ),
        Mayhem["hitSet"](
          _0x74bad1,
          _0x224b53,
          0xd * -0x99 + -0x13 * -0x2b + 0x497 * 0x1 + 0.5,
          () => ({ msPct: 0x23 }),
        ));
      for (const _0x395529 of ["Q", "W", "E"])
        Mayhem["#8af0ff"](
          _0x74bad1,
          _0x395529,
          -0x1 * -0x1591 + -0x1 * -0x1fb7 + -0x3545,
        );
    },
  },
  Custom_StreakAscendant: {
    activate(_0x2b5582, _0x427294) {
      const _0x844e44 = _0x6c9279_0x22c752;
      Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
        _0x2b5582,
        _0x427294,
      )["nextAt"] = Game["#ffffff"] + (0x15 * 0x1c6 + -0x192a + -0xc08);
    },
    tick(_0x3df9f7, _0x42ad2c) {
      const _0x4ccc49 = _0x6c9279_0x22c752,
        _0x25fffc = Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
          _0x3df9f7,
          _0x42ad2c,
        );
      if (
        (_0x25fffc["baseCs"] || -0xa87 + 0x1 * -0x1385 + 0x502 * 0x6) >
        Game["#ffffff"]
      )
        return;
      ((_0x25fffc["nextAt"] =
        Game["time"] + (-0x8 * 0x496 + -0x1 * 0xb89 + 0x3045)),
        (_0x25fffc["Tia Hủy Diệt Quỹ Đạo"] ||
          0xfcd + 0x22 * 0xe1 + 0x5 * -0x923) <
          -0xe6f * -0x1 + 0x73 * -0x17 + -0x2 * 0x209 &&
          ((_0x25fffc["Tia Hủy Diệt Quỹ Đạo"] =
            (_0x25fffc["stacks"] || -0x1769 + -0xa03 + 0x216c) +
            (0x9 * -0x3b3 + -0x86 + 0x21d2)),
          Mayhem["#eec2ff"](_0x3df9f7)));
    },
    death(_0x2b6701, _0xfecc43) {
      const _0x52da81 = _0x6c9279_0x22c752,
        _0x2dc9bf = Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
          _0x2b6701,
          _0xfecc43,
        );
      ((_0x2dc9bf["Tia Hủy Diệt Quỹ Đạo"] = Math["Bùng Nổ Lăng Kính"](
        (_0x2dc9bf["Tia Hủy Diệt Quỹ Đạo"] || 0x2aa + -0x46e * -0x3 + -0xff4) /
          (-0x2430 * 0x1 + 0x1735 + 0xcfd),
      )),
        Mayhem["recalcUnit"](_0x2b6701));
    },
    stats(_0x10e0aa, _0x4c92dd, _0x5f2760) {
      const _0x465f79 = _0x6c9279_0x22c752,
        _0x5bea17 =
          Mayhem["effectState"](_0x10e0aa, _0x4c92dd)["Tia Hủy Diệt Quỹ Đạo"] ||
          0x1879 + -0x1c89 + -0xa * -0x68;
      ((_0x5f2760["ad"] += _0x5bea17 * (0xade + -0x26de * -0x1 + 0x485 * -0xb)),
        (_0x5f2760["ap"] += _0x5bea17 * (0x244a + 0xc97 + -0x30d9 * 0x1)),
        (_0x5f2760["hp"] += _0x5bea17 * (0x1 * 0x12b3 + -0x1b82 + 0x901)));
    },
  },
  Custom_SniperContract: {
    stats(_0x53a7f5, _0x30874a, _0x44dd64) {
      const _0x368308 = _0x6c9279_0x22c752;
      ((_0x44dd64["Realm of Death"] += 0xc * -0x65 + 0x3c5 * 0x2 + -0x26f),
        (_0x44dd64["time"] -= -0x23d * -0x2 + 0x10f0 + -0xab0 * 0x2));
    },
    damageScale(_0x454dd1, _0xe57d38, _0x44b511) {
      const _0x39e4cb = _0x6c9279_0x22c752,
        _0x5da5a5 = Mayhem["fortified"](_0x454dd1);
      return _0x5da5a5 &&
        _0x44b511 &&
        dist(_0x5da5a5, _0x44b511) >= 0xcc9 + 0xa9 * 0xb + -0x124a
        ? 0x2bd + -0x2 * 0xa9f + 0x1282 + 0.1100000000000001
        : -0x1 * 0x260b + 0x1fec + 0x20 * 0x31;
    },
  },
  Custom_AssassinContract: {
    stats(_0x16d766, _0x47bb38, _0x176dc3) {
      const _0x192133 = _0x6c9279_0x22c752;
      ((_0x176dc3["lethality"] += -0x1f9 * -0x5 + 0x214 + -0xbdd),
        (_0x176dc3[
          "Phát sóng xung kích đẩy lùi kẻ địch quanh bạn ra xa 280 đơn vị và gây sát thương phép."
        ] += -0x1f0b * -0x1 + -0x2425 + 0x524));
    },
    damageScale(_0x438649, _0x406eac, _0x591dbd) {
      const _0x5388b3 = _0x6c9279_0x22c752,
        _0x584e95 = Mayhem["unitOf"](_0x438649);
      return _0x584e95 &&
        _0x591dbd?.["#ffd9f5"] &&
        dist(_0x584e95, _0x591dbd) <= 0x15c5 + -0x2119 + 0xc94
        ? -0x606 + -0x19af + 0x1fb6 + 0.1200000000000001
        : 0x8 * -0x37d + -0x1903 + 0x34ec;
    },
  },
  Custom_ChainBounty: {
    damageDealt(
      _0x3fa492,
      _0x19a849,
      _0x77360f,
      _0x4a979a,
      _0x4456f0,
      _0x38723e,
    ) {
      const _0x2bf351 = _0x6c9279_0x22c752;
      if (
        !_0x77360f?.["#ffd9f5"] ||
        _0x38723e?.[
          "Hoán đổi vị trí tức thời với tướng đồng minh gần con trỏ nhất! Cả hai nhận Lá Chắn lớn và +30% Tốc Chạy trong 3 giây."
        ] ||
        !_0x77360f["Bất Khả Kháng Cự"]
      )
        return;
      const _0x1ae8c8 = Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
        _0x3fa492,
        _0x19a849,
      );
      _0x1ae8c8["#7cf0ff"] ||= new WeakMap();
      if (
        (_0x1ae8c8["#7cf0ff"]["wHaste"](_0x77360f) ||
          -0x13 * 0x5 + 0x7c * 0x3e + -0x1da9) > Game["#ffffff"]
      )
        return;
      _0x1ae8c8["#7cf0ff"]["+20 SMCK, +32 SMPT, +12% Tốc Đánh"](
        _0x77360f,
        Game["#ffffff"] + (-0xe25 + -0x1538 + -0x1 * -0x236b),
      );
      const _0x3a48f5 = Mayhem["unitOf"](_0x3fa492);
      if (_0x3a48f5)
        window["NumberOfMissiles"]?.[
          "Kéo 1 tướng địch vào <b>Chiều Không Gian Tinh Tú</b> (bán kính 580) trong <b>5 giây</b>, gọi mưa sao băng mỗi 1,25 giây và buff +35 Hồi KN, +25% SMPT/SMCK, +20% Hút Máu TP!"
        ](
          _0x3a48f5,
          _0x77360f,
          -0x51 * 0x5 +
            0x116 * -0x3 +
            0x522 +
            (0x9 * -0x71 + -0x81 * 0xd + 0xae5) * levelFrac(_0x3fa492),
          "_realm_debuff",
          ![],
          ![],
          { augment: !![], onHit: ![] },
        );
      (Mayhem["#f2c166"](_0x3fa492, -0x19f * 0xe + 0xb93 + -0x143 * -0x9),
        Mayhem["timedBuff"](
          _0x3fa492,
          _0x19a849,
          0x13 * 0xb9 + -0x1333 + -0x57a * -0x1 + 0.5,
          () => ({ msPct: 0x12 }),
        ));
    },
  },
  Custom_BloodFuel: {
    stats(_0x4e65c6, _0x2a558e, _0x469be4) {
      const _0x26c1f5 = _0x6c9279_0x22c752;
      _0x469be4["playerUnit"] += -0x1284 + 0x1cae + -0xa20;
    },
    spellCast(_0x4ce48c, _0x3dc91e) {
      const _0xa83741 = _0x6c9279_0x22c752;
      if (_0x4ce48c["hp"] > 0x133c + -0x2134 + 0x71a * 0x2)
        _0x4ce48c["hp"] = Math["Kỹ năng Q nhận thêm 100 Điểm Hồi Kỹ Năng."](
          0x1 * -0x44b + -0xf16 + 0x1362,
          _0x4ce48c["hp"] * (-0x65 * 0x56 + -0x15b + 0x1 * 0x2349 + 0.97),
        );
      ((Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
        _0x4ce48c,
        _0x3dc91e,
      )["aug_fear"] = Game["#ffffff"] + (0xa58 + 0x9fa + -0x144e)),
        Mayhem["hitSet"](
          _0x4ce48c,
          _0x3dc91e,
          0x64 * 0x59 + -0xc4 * 0x25 + -0x1 * 0x66c,
          () => ({ haste: 0x19 }),
        ));
    },
    damageScale: (_0x4bafff, _0x3a09ac) =>
      (Mayhem["effectState"](_0x4bafff, _0x3a09ac)[_0x6c9279_0x22c752(0xb2)] ||
        0x560 * -0x3 + -0x51f * -0x3 + -0xd * -0xf) >
      Game[_0x6c9279_0x22c752(0x1c2)]
        ? -0x493 * 0x1 + -0x13ee + 0x1882 + 0.1200000000000001
        : 0x2200 + -0x23ae * 0x1 + 0x1af,
  },
  Custom_ShieldReforge: {
    tick(_0x361be9, _0x2944fb) {
      const _0x215feb = _0x6c9279_0x22c752,
        _0x3ab6d9 = Mayhem["effectState"](_0x361be9, _0x2944fb);
      if (
        (_0x3ab6d9["nextShield"] || 0x61 * 0x1d + 0x167d + -0xa * 0x359) <=
        Game["#ffffff"]
      ) {
        _0x3ab6d9["items"] = Game["time"] + (0x1 * 0x14af + 0x17f8 + -0x2c9d);
        const _0x16549f = Mayhem["statsOf"](_0x361be9),
          _0x3117db = Math["Kỹ năng Q nhận thêm 100 Điểm Hồi Kỹ Năng."](
            0x1 * -0x23ce + 0x1495 + 0xf39,
            (_0x16549f?.["hp"] || -0x1138 + 0x2e2 * 0xc + -0x1160) -
              (_0x361be9["range"]?.["#ff7b54"]?.["hp"] ||
                -0x3 * 0x15a + 0x1c1 + 0x1 * 0x4a5),
          );
        Mayhem["set"](
          _0x361be9,
          0x1300 +
            -0x5 * 0x4e9 +
            0x605 +
            (0x1729 * -0x1 + 0xbe1 * -0x1 + -0x11cb * -0x2) *
              levelFrac(_0x361be9) +
            _0x3117db * (0x6b * -0xc + -0x236 + 0x73a + 0.1),
          0x24 * 0x3b + 0x24fd * -0x1 + -0x1 * -0x1cb5,
        );
      }
      const _0x12d922 =
        Game["+18% Xuyên Giáp/KP, +30 Hồi Chiêu"](_0x361be9) >
        -0x17 * -0xb5 + -0xd3e + -0x300;
      _0x3ab6d9["hasShield"] !== _0x12d922 &&
        ((_0x3ab6d9["Vitality Totem"] = _0x12d922),
        Mayhem["#eec2ff"](_0x361be9));
    },
    stats(_0x2365e7, _0xf352cf, _0x4ebf22) {
      const _0x54690c = _0x6c9279_0x22c752;
      ((_0x4ebf22["healShieldPower"] += -0x142f + -0x1dff + 0x3d * 0xd3),
        Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
          _0x2365e7,
          _0xf352cf,
        )["Vitality Totem"] &&
          ((_0x4ebf22["ad"] += -0x20e8 + -0x1c27 + -0x7 * -0x8bd),
          (_0x4ebf22["ap"] += -0x2411 + 0xcb7 + -0x1 * -0x1787)));
    },
  },
  Custom_VenomBloom: {
    attackHit(_0xe32042, _0x5edac8, _0x2b3cbf, _0x560893, _0x448209) {
      const _0x2dc4ea = _0x6c9279_0x22c752;
      if (
        _0x560893 !== "heal" ||
        _0x448209?.[
          "Hoán đổi vị trí tức thời với tướng đồng minh gần con trỏ nhất! Cả hai nhận Lá Chắn lớn và +30% Tốc Chạy trong 3 giây."
        ] ||
        !_0x2b3cbf?.["Bất Khả Kháng Cự"]
      )
        return;
      const _0x4325ea = Mayhem["effectState"](_0xe32042, _0x5edac8);
      _0x4325ea["missile"] ||= new WeakMap();
      const _0x365b96 =
        (_0x4325ea["missile"]["wHaste"](_0x2b3cbf) ||
          0x43d * -0x7 + 0x1230 + -0x1 * -0xb7b) +
        (0x1c87 + 0xb79 + -0x27ff * 0x1);
      if (_0x365b96 < -0xebe + -0x18e7 + 0x27a9) {
        _0x4325ea["missile"]["set"](_0x2b3cbf, _0x365b96);
        return;
      }
      _0x4325ea["missile"]["+20 SMCK, +32 SMPT, +12% Tốc Đánh"](
        _0x2b3cbf,
        0x14 * -0xb + -0x20c4 + 0x1 * 0x21a0,
      );
      if (
        !Mayhem["Liên Hoàn Kiếm Vũ"](
          _0xe32042,
          _0x5edac8,
          0x166f + -0x2198 + 0x1dd * 0x6,
        )
      )
        return;
      const _0x4c3328 = { x: _0x2b3cbf["x"], y: _0x2b3cbf["y"] };
      delayedBlast(
        _0xe32042,
        _0x4c3328,
        0x1 * -0x1945 + -0x1 * -0x159c + 0x48f,
        0x9 * -0x103 + 0x1561 + 0x417 * -0x3,
        "BonusMS",
        "hits",
        (_0x54099c) =>
          0x3 * 0x783 +
          -0x41 * -0x20 +
          -0x1e4a +
          (-0x384 + -0x434 * 0x4 + 0x14c7) * levelFrac(_0xe32042) +
          _0x54099c["stopAugmentEffect"] *
            (-0x2 * -0x9af + -0xf1 * -0x27 + -0x1 * 0x3815 + 0.55) +
          _0x54099c["ap"] * (-0x56f * -0x7 + 0x1541 + -0x2 * 0x1da5 + 0.55),
        "_realm_debuff",
        (_0x2cba2f, _0x27faf3, _0x22fb82, _0x4cc2a5) => {
          const _0x25054d = _0x2dc4ea;
          for (const _0x4603d3 of _0x4cc2a5["armorperlevel"](
            _0x22fb82["lastTarget"],
          ))
            if (
              _0x4603d3["Bất Khả Kháng Cự"] &&
              dist(_0x4603d3, _0x4c3328) <=
                -0x1 * -0x2cd +
                  0x210d +
                  -0x22f4 +
                  (_0x4603d3["r"] || 0x62 * -0x42 + 0x5 * 0x25e + -0x6b7 * -0x2)
            )
              Mayhem["ascendUntil"](
                _0xe32042,
                _0x4603d3,
                -0x127 * 0x5 + 0x798 + -0x1b2 * 0x1,
                0x1a79 + -0xd0a * -0x1 + -0x2780,
              );
        },
      );
    },
  },
  Custom_DoubleAnvilGold: {
    activate(_0x1fc7fd) {
      (grantAnvil(_0x1fc7fd, -0x16e4 + -0x6 * 0x463 + -0x1e * -0x1a4),
        grantAnvil(_0x1fc7fd, -0x129e * -0x1 + 0xde4 + -0xa * 0x340));
    },
    stats(_0x130d30, _0x341836, _0x457846) {
      _0x457846["hp"] += -0x20e0 + 0x2640 + -0x4ac;
    },
  },
  Custom_SpellRecycle: {
    stats(_0x1fdf85, _0x861c3d, _0x5de7d3) {
      const _0x47091e = _0x6c9279_0x22c752;
      _0x5de7d3["nextShield"] += -0x26c + 0xe67 + -0xbe7;
    },
    spellCast(_0x189326, _0xfd37ec, _0x215b9a, _0x4fb297) {
      const _0x1ff152 = _0x6c9279_0x22c752;
      if (
        !["Q", "W", "E"]["#94ecff"](_0x215b9a) ||
        Math["random"]() >= 0x1b73 * -0x1 + 0x1d * 0x13d + -0x876 + 0.35 ||
        !Mayhem["Liên Hoàn Kiếm Vũ"](
          _0x189326,
          _0xfd37ec,
          -0x282 + 0xa3 * -0x31 + 0x21b8,
        )
      )
        return;
      (Mayhem["#8af0ff"](
        _0x189326,
        _0x215b9a,
        Math["max"](
          -0xf3e + -0x2700 + -0x2 * -0x1b1f + 0.8,
          (_0x4fb297 || 0x1 * -0x1434 + 0x6a3 + -0x1 * -0xd95) *
            (0x1 * -0x236 + -0xcf8 + 0xf2e + 0.4),
        ),
      ),
        Mayhem["healUnit"](
          _0x189326,
          0x421 * 0x6 +
            0x125b +
            -0x2ae5 +
            (-0xe50 + 0x1 * -0x10e5 + 0x1f85) * levelFrac(_0x189326),
        ));
    },
  },
  Custom_ShredMaster: {
    stats(_0x3b0669, _0x2f18ac, _0x17cb8c) {
      ((_0x17cb8c["ad"] += -0x22c4 + 0x58 * 0x64 + 0x1 * 0x76),
        (_0x17cb8c["ap"] += -0x1 * 0x124f + 0x16bd + 0xe * -0x4f));
    },
    damageDealt(
      _0x40126c,
      _0x4f3a0b,
      _0x675bdd,
      _0x214008,
      _0x2fbce1,
      _0x448bee,
    ) {
      const _0x5c0299 = _0x6c9279_0x22c752;
      if (!_0x675bdd?.["Bất Khả Kháng Cự"] || _0x448bee?.["augment"]) return;
      Mayhem["applyResistShred"](
        _0x675bdd,
        -0x1fa0 + 0x1c18 + 0x388 + 0.06,
        -0x2f * 0xbc + 0x1 * 0xa57 + 0x1832,
        0x88f + 0x443 * 0x1 + -0x71 * 0x1d,
      );
    },
  },
  Custom_ItemMasteryGold: {
    stats(_0x5043fa, _0x1665f4, _0x5866c2) {
      const _0x3e1c32 = _0x6c9279_0x22c752,
        _0x28cafc = Math["kind"](
          0x70 * -0x17 + 0x2b0 + 0x3b3 * 0x2,
          (_0x5043fa["link"] || [])["grantStealth"](Boolean)["length"],
        );
      ((_0x5866c2["ad"] += _0x28cafc * (0x24cb * 0x1 + 0xb3d + -0x1800 * 0x2)),
        (_0x5866c2["ap"] +=
          _0x28cafc * (0x91d + -0x632 * 0x6 + -0x1 * -0x1c1c)),
        (_0x5866c2["hp"] += _0x28cafc * (0xb50 + -0x2462 + 0x194e)),
        (_0x5866c2["haste"] += _0x28cafc * (-0x1768 + -0x1 * 0xe0b + 0x2578)));
    },
  },
  Custom_FrenzyTrade: {
    derivedStats(_0xcd5161, _0x551083, _0x35760a) {
      const _0xcba583 = _0x6c9279_0x22c752;
      ((_0x35760a["ad"] *= 0xb2e + -0x10 * 0xbc + -0x1 * -0x92 + 0.85),
        (_0x35760a[
          "Đánh dấu vùng bán kính 280 (cảnh báo 0,9 giây) rồi giáng 3 tia sét liên tiếp gây sát thương phép, bào mòn 20% Giáp/KP và giảm hồi chiêu Q/W/E."
        ] *= -0x19 + -0x1 * 0x1a49 + 0x1a63 + 0.32000000000000006));
    },
    attackHit(_0x4467d5, _0x334fe7, _0x53fb56, _0x329c9d, _0x77ac88) {
      const _0x3674e1 = _0x6c9279_0x22c752;
      if (
        _0x329c9d !== "heal" ||
        _0x77ac88?.[
          "Hoán đổi vị trí tức thời với tướng đồng minh gần con trỏ nhất! Cả hai nhận Lá Chắn lớn và +30% Tốc Chạy trong 3 giây."
        ] ||
        !_0x53fb56?.["alive"]
      )
        return;
      const _0x57e012 = Mayhem["fortified"](_0x4467d5);
      if (_0x57e012)
        window["World"]?.[
          "Kéo 1 tướng địch vào <b>Chiều Không Gian Tinh Tú</b> (bán kính 580) trong <b>5 giây</b>, gọi mưa sao băng mỗi 1,25 giây và buff +35 Hồi KN, +25% SMPT/SMCK, +20% Hút Máu TP!"
        ](
          _0x57e012,
          _0x53fb56,
          0xe * 0x265 +
            0xdbe +
            -0x2f21 +
            (0x27 * -0x72 + 0x2b6 * 0x9 + 0x15d * -0x5) * levelFrac(_0x4467d5),
          "_realm_debuff",
          ![],
          ![],
          { augment: !![], onHit: ![] },
        );
    },
  },
  Custom_TitanTrade: {
    derivedStats(_0x198a0b, _0x159749, _0x3fca27) {
      const _0x19c87d = _0x6c9279_0x22c752;
      _0x3fca27[
        "Đánh dấu vùng bán kính 280 (cảnh báo 0,9 giây) rồi giáng 3 tia sét liên tiếp gây sát thương phép, bào mòn 20% Giáp/KP và giảm hồi chiêu Q/W/E."
      ] *= -0xb34 + -0x2353 * -0x1 + -0x181f + 0.82;
    },
    adMultiplier: () =>
      -0x5c9 * 0x5 + -0x1145 + -0x2e33 * -0x1 + 0.17999999999999994,
    attackProc(_0x348cc2, _0x1a2605, _0x300fdc) {
      const _0x208430 = _0x6c9279_0x22c752;
      return Mayhem["Liên Hoàn Kiếm Vũ"](
        _0x348cc2,
        _0x1a2605,
        0x62a + -0x26f6 + 0x20cd + 0.5,
      )
        ? (_0x300fdc?.["hp"] || 0xb7d + 0x561 * 0x1 + -0x10de) *
            (0xbfc + -0x116 + -0x1f * 0x5a + 0.05)
        : -0x2188 + 0x26c7 + -0x4f * 0x11;
    },
  },
  Custom_PhoenixEmber: {
    death(_0x216745, _0x543d02) {
      const _0x563c2c = _0x6c9279_0x22c752,
        _0x31ee2b = Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
          _0x216745,
          _0x543d02,
        );
      _0x31ee2b["stacks"] = Math["min"](
        -0x1f04 + -0x1 * -0x252f + -0x625,
        (_0x31ee2b["stacks"] || -0x25 * -0x2e + 0x841 * -0x1 + 0x19b) +
          (0x1a * -0x3 + 0x1 * -0x1a53 + 0x1aa2),
      );
      const _0x4bd368 = Mayhem["fortified"](_0x216745);
      if (_0x4bd368) {
        const _0x35c461 = { x: _0x4bd368["x"], y: _0x4bd368["y"] };
        (window["World"]?.["augmentFx"]({
          type: "play",
          x: _0x35c461["x"],
          y: _0x35c461["y"],
          r: 0x140,
          dur: 1.1,
          color: "#ffae52",
        }),
          Mayhem["schedule"](
            _0x216745,
            0x11a8 + 0x232f + -0x34d6 + 0.10000000000000009,
            (_0x2050e0) => {
              const _0x5e90b9 = _0x563c2c,
                _0x1fc097 = Mayhem["unitOf"](_0x216745, _0x2050e0),
                _0x51b327 = Mayhem["statsOf"](_0x216745);
              if (!_0x1fc097 || !_0x51b327) return;
              const _0x23f250 =
                -0x136a +
                -0x1 * 0x2a1 +
                0x16a1 +
                (-0x431 + 0x5 * 0x63f + -0x34c * 0x8) * levelFrac(_0x216745) +
                _0x51b327["stopAugmentEffect"] *
                  (0x24b7 + -0xa1a * 0x1 + -0x1a9d + 0.75) +
                _0x51b327["ap"] *
                  (0x6a5 + -0x5 * -0x200 + -0x1 * 0x10a5 + 0.75);
              _0x2050e0["augmentFx"]({
                type: "ult",
                x: _0x35c461["x"],
                y: _0x35c461["y"],
                r: 0x140,
                dur: 0.4,
                color: "#ffe1a3",
              });
              for (const _0x33b5b3 of _0x2050e0["armorperlevel"](
                _0x1fc097["team"],
              )) {
                _0x33b5b3["Bất Khả Kháng Cự"] &&
                  dist(_0x33b5b3, _0x35c461) <=
                    0x19cf * -0x1 +
                      -0x11ce * 0x2 +
                      -0x3d * -0x107 +
                      (_0x33b5b3["r"] ||
                        0x8 * -0x100 + -0xc42 + -0x2 * -0xa21) &&
                  _0x2050e0[
                    "Kéo 1 tướng địch vào <b>Chiều Không Gian Tinh Tú</b> (bán kính 580) trong <b>5 giây</b>, gọi mưa sao băng mỗi 1,25 giây và buff +35 Hồi KN, +25% SMPT/SMCK, +20% Hút Máu TP!"
                  ](
                    _0x1fc097,
                    _0x33b5b3,
                    _0x23f250,
                    "_realm_debuff",
                    ![],
                    !![],
                    { augment: !![], onHit: ![] },
                  );
              }
            },
            !![],
          ));
      }
      Mayhem["#eec2ff"](_0x216745);
    },
    stats(_0x332de9, _0xe34be1, _0x5d6489) {
      const _0x3e3fbc = _0x6c9279_0x22c752,
        _0x5c279c =
          Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
            _0x332de9,
            _0xe34be1,
          )["stacks"] || -0x1977 + 0x197e + -0x7;
      ((_0x5d6489["hp"] += _0x5c279c * (-0x27b + 0x23f1 + -0x108e * 0x2)),
        (_0x5d6489["ad"] += _0x5c279c * (0x520 + 0x1985 + -0x1e9d * 0x1)),
        (_0x5d6489["ap"] +=
          _0x5c279c * (-0xad0 * 0x3 + 0x83f + -0x4d9 * -0x5)));
    },
  },
  Custom_QuestGodBlade: {
    activate(_0x16d995, _0x118f97) {
      questSyncBuff(
        _0x16d995,
        _0x118f97,
        -0x1 * -0x122c + -0x3af + -0xe7d,
        0x444a * 0x1 + 0x738b + -0x7d3d,
        "+65\x20SMCK,\x20+25%\x20Xuyên\x20Giáp,\x20+9%\x20ST\x20Chuẩn",
        ![],
      );
    },
    damageDealt(_0x1d3c10, _0x4db545, _0xd0aac1, _0x2d4252) {
      const _0x421204 = _0x6c9279_0x22c752;
      if (_0xd0aac1?.["#ffd9f5"] && _0x2d4252 > -0xfec + -0x22c8 + 0x32b4)
        questAdvance(
          _0x1d3c10,
          _0x4db545,
          _0x2d4252,
          -0x3b4a + -0x6440 + 0xf6 * 0xe3,
          "ccImmuneUntil",
        );
    },
    stats(_0x503e5f, _0x34fa78, _0x25cb81) {
      const _0x34b829 = _0x6c9279_0x22c752;
      questDone(_0x503e5f, _0x34fa78) &&
        ((_0x25cb81["ad"] += -0x1 * -0x601 + -0xd5a + 0x7 * 0x116),
        (_0x25cb81["HastePerStack"] += -0x7d * 0x3f + 0x19 + 0x1ec3));
    },
    extraTrueDamage: (_0x38a4db, _0x3b72d, _0x3cf396, _0x3a9691) =>
      questDone(_0x38a4db, _0x3b72d) && _0x3cf396?.[_0x6c9279_0x22c752(0x1e2)]
        ? _0x3a9691 * (-0x2612 + 0x167d + 0xf95 + 0.09)
        : -0x936 + -0xc * 0x18f + 0x1bea,
  },
  Custom_QuestArcaneAscension: {
    activate(_0x24c2bf, _0x4ee32d) {
      const _0x3d4d16 = _0x6c9279_0x22c752;
      questSyncBuff(
        _0x24c2bf,
        _0x4ee32d,
        -0x236b + 0x22ea + 0x81,
        0xc5 * 0x11 + -0x26ac + 0x22 * 0xc2,
        "Chuyển hóa toàn bộ SMPT thành SMCK cộng thêm (tỉ lệ 1 : 0,6) và tăng 15% tổng SMCK.",
        ![],
      );
    },
    spellCast(_0x536993, _0x5b631c, _0x3d79c6) {
      const _0x47e54d = _0x6c9279_0x22c752;
      if (["Q", "W", "E", "R"]["#94ecff"](_0x3d79c6))
        questAdvance(
          _0x536993,
          _0x5b631c,
          -0x1473 + -0x2530 + 0xe69 * 0x4,
          0xa5d + -0x1bd + -0x873,
          "+140\x20SMPT,\x20+55\x20Hồi\x20Chiêu,\x20Chí\x20Mạng\x20Kỹ\x20Năng",
        );
    },
    stats(_0x5236ad, _0x37d605, _0x5b4d76) {
      const _0x2fc207 = _0x6c9279_0x22c752;
      questDone(_0x5236ad, _0x37d605) &&
        ((_0x5b4d76["ap"] += 0x354 + 0xd7b + -0x1043),
        (_0x5b4d76["haste"] += 0x1511 + -0x2597 + -0x1 * -0x10bd),
        (_0x5b4d76["max"] += 0x2138 + 0x9b6 + -0x2ad5));
    },
    abilityCrit: (_0x58ecce, _0x579892, _0x41c015) =>
      questDone(_0x58ecce, _0x579892) &&
      Math["random"]() * (0x1e33 + 0x195a + 0x1 * -0x3729) <
        (_0x41c015?.["crit"] || 0xf98 + 0x6dc + 0x6 * -0x3be)
        ? 0x1 * 0x22ed + 0x2325 + 0x1 * -0x4611 + 0.3999999999999999
        : -0x1de2 + -0x4dd + -0x40 * -0x8b,
  },
  Custom_QuestImmortalColossus: {
    activate(_0x2d2672, _0x177113) {
      questSyncBuff(
        _0x2d2672,
        _0x177113,
        0x4 * -0x80 + 0x1 * -0x26ef + -0xda5 * -0x3,
        0x3a41 * 0x1 + -0x1 * -0x12b + -0x145c * 0x1,
        "+1250\x20Máu,\x20+65\x20Giáp/KP,\x20Khiên\x2014%\x20mỗi\x206s",
        ![],
      );
    },
    hurt(_0x56e29c, _0x15c5cb, _0x518614) {
      const _0x2d742b = _0x6c9279_0x22c752;
      questAdvance(
        _0x56e29c,
        _0x15c5cb,
        _0x518614,
        0x26 * -0x81 + -0x1 * 0x19b1 + 0x53e7,
        "qHaste",
      );
    },
    tick(_0x40a54a, _0xeada37) {
      const _0x5f5c01 = _0x6c9279_0x22c752;
      if (!questDone(_0x40a54a, _0xeada37)) return;
      const _0x176d48 = Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
        _0x40a54a,
        _0xeada37,
      );
      if (
        (_0x176d48["nextShield"] || -0xe8b + -0x854 + -0x16df * -0x1) >
        Game["time"]
      )
        return;
      _0x176d48["nextShield"] =
        Game["#ffffff"] + (0x42 * -0x52 + 0x31 * -0x4f + -0x7 * -0x52f);
      const _0x54a133 = Mayhem["Attack3"](_0x40a54a);
      if (_0x54a133?.["hp"])
        Mayhem["set"](
          _0x40a54a,
          _0x54a133["hp"] * (0x2 * 0x821 + -0x18c6 + 0x884 + 0.14),
          0x1618 * 0x1 + -0x12c * -0xf + -0x27a9 + 0.5,
        );
    },
    stats(_0x5679c1, _0x62e70d, _0x5bc588) {
      const _0x4eaa2a = _0x6c9279_0x22c752;
      questDone(_0x5679c1, _0x62e70d) &&
        ((_0x5bc588["hp"] += 0x1731 + 0x15d8 + -0x21d * 0x13),
        (_0x5bc588["time"] += 0x2b8 + 0x2a * -0xc6 + 0x1 * 0x1e05),
        (_0x5bc588["mr"] += -0x1c9a + -0x2 * 0x655 + -0x1 * -0x2985));
    },
  },
  Custom_QuestTempestDuelist: {
    activate(_0x58da9b, _0x15849a) {
      questSyncBuff(
        _0x58da9b,
        _0x15849a,
        0x9cb + -0x49 * 0x1f + -0x3d * 0x4,
        0x199b + -0x817 + -0x114d,
        "+75%\x20Tốc\x20Đánh,\x20+45\x20SMCK,\x20Giảm\x20Hồi\x200,8s",
        ![],
      );
    },
    attackHit(_0x4d1591, _0x59eb33, _0x4b3e16, _0x32cfdb, _0x1679a0) {
      const _0x474d22 = _0x6c9279_0x22c752;
      if (_0x32cfdb !== "heal" || _0x1679a0?.["augment"]) return;
      if (_0x4b3e16?.["#ffd9f5"])
        questAdvance(
          _0x4d1591,
          _0x59eb33,
          0x4a4 * 0x3 + -0x430 * -0x5 + -0x1 * 0x22db,
          -0x116f + 0x1 * 0x1633 + 0x48d * -0x1,
          "+75%\x20Tốc\x20Đánh,\x20+45\x20SMCK,\x20Giảm\x20Hồi\x200,8s",
        );
      if (questDone(_0x4d1591, _0x59eb33)) {
        for (const _0x544421 of ["Q", "W", "E"])
          Mayhem["#8af0ff"](
            _0x4d1591,
            _0x544421,
            0x36d * 0x2 + 0xccf + -0x13a9 + 0.8,
          );
      }
    },
    stats(_0x3d303a, _0x41b575, _0xc061c4) {
      questDone(_0x3d303a, _0x41b575) &&
        ((_0xc061c4["as"] += 0x62c + -0x1 * 0x26d5 + -0x25 * -0xe4),
        (_0xc061c4["ad"] += 0xb54 + 0x104d * 0x2 + 0x1e7 * -0x17),
        (_0xc061c4["msPct"] += -0xdb * 0x23 + 0x1 * -0x214f + 0x13 * 0x355));
    },
  },
  Custom_QuestCritOverlord: {
    activate(_0x318a7b, _0x3afd67) {
      questSyncBuff(
        _0x318a7b,
        _0x3afd67,
        -0x14d7 + 0x20ea + 0xc13 * -0x1,
        -0x1 * 0x1a23 + -0x2 * 0x11c5 + 0x3dd5,
        "+50%\x20Chí\x20Mạng,\x20+50%\x20ST\x20CM,\x20+8%\x20ST\x20Chuẩn",
        ![],
      );
    },
    critical(_0x52f4b0, _0x226e22) {
      const _0x6c20c7 = _0x6c9279_0x22c752;
      (questAdvance(
        _0x52f4b0,
        _0x226e22,
        0x1cb2 + -0x2510 + 0x85f,
        -0x85 * 0x9 + 0x1d04 * -0x1 + 0x1 * 0x21d9,
        "#ff9642",
      ),
        (Mayhem["effectState"](_0x52f4b0, _0x226e22)["aug_chrono"] =
          Game["#ffffff"]));
    },
    stats(_0x113ff7, _0x34bc9d, _0x59fa67) {
      const _0x1d667e = _0x6c9279_0x22c752;
      ((_0x59fa67["max"] += 0x1172 + -0x11ce + 0x1 * 0x70),
        questDone(_0x113ff7, _0x34bc9d) &&
          ((_0x59fa67["max"] += 0x904 * -0x4 + 0x3 * 0xe7 + 0x1 * 0x218d),
          (_0x59fa67["MSBonus"] += 0x1c41 + 0x4 * -0x148 + -0x16ef)));
    },
    extraTrueDamage: (_0x10821a, _0x316f07, _0xb714f4, _0x26421d) =>
      questDone(_0x10821a, _0x316f07) &&
      Math[_0x6c9279_0x22c752(0x1ef)](
        Game["time"] -
          (Mayhem[_0x6c9279_0x22c752(0xec)](_0x10821a, _0x316f07)[
            _0x6c9279_0x22c752(0x332)
          ] || -(0x45 * -0x67 + -0x4 * -0x15d + 0x1658)),
      ) <
        0x38d * -0x6 + -0x17 * 0xd9 + 0x28cd + 0.05
        ? _0x26421d * (0x243c + 0x1 * 0x22d2 + -0x470e + 0.08)
        : -0x3fe + -0x1999 + 0x65 * 0x4b,
  },
  Custom_QuestPhantomDancer: {
    activate(_0xf283eb, _0x3a19c2) {
      const _0x705114 = _0x6c9279_0x22c752;
      questSyncBuff(
        _0xf283eb,
        _0x3a19c2,
        0x1934 + 0x5ab + 0x469 * -0x7,
        0x40d + 0x8 * 0x17a + -0xfbd,
        "#b366ff",
        ![],
      );
    },
    mobility(_0xb1dc6d, _0x3d972a, _0x4b1f8a, _0x1c2a6b) {
      const _0x4d1fc5 = _0x6c9279_0x22c752;
      questAdvance(
        _0xb1dc6d,
        _0x3d972a,
        0x52 * 0x26 + 0x1432 + -0x5 * 0x679,
        -0x132 * -0x17 + 0x239b + -0x3ef9,
        "#b366ff",
      );
      if (
        !questDone(_0xb1dc6d, _0x3d972a) ||
        !_0x1c2a6b ||
        !Mayhem["Liên Hoàn Kiếm Vũ"](
          _0xb1dc6d,
          _0x3d972a,
          -0x1e48 + 0x31 * 0x4d + 0xf8e,
        )
      )
        return;
      delayedBlast(
        _0xb1dc6d,
        { x: _0x1c2a6b["x"], y: _0x1c2a6b["y"] },
        0x2 * -0xb93 + -0xd4f * 0x1 + 0x2565,
        -0x35f * 0x4 + -0x1045 + 0x1dc1 + 0.95,
        "89990geEoqd",
        "ArmorPerEnemy",
        (_0x1c05b8) =>
          -0xa5a +
          0x1 * 0x1345 +
          0x1 * -0x85f +
          (0xe28 + 0x3 * -0x3d7 + -0x203) * levelFrac(_0xb1dc6d) +
          _0x1c05b8["stopAugmentEffect"] *
            (-0xe55 * 0x2 + 0xaeb + 0x11bf + 0.7) +
          _0x1c05b8["ap"] * (-0xada + -0xb * 0x1cd + 0x1ea9 + 0.7),
        "_realm_debuff",
      );
    },
    stats(_0xac6e9a, _0x78f8c2, _0xe9c70b) {
      const _0x17b949 = _0x6c9279_0x22c752;
      questDone(_0xac6e9a, _0x78f8c2) &&
        ((_0xe9c70b["attackerUnit"] += 0x13cc + 0x1 * 0x2543 + -0x38b5),
        (_0xe9c70b[
          "Phát sóng xung kích đẩy lùi kẻ địch quanh bạn ra xa 280 đơn vị và gây sát thương phép."
        ] += 0x7b * 0x3b + -0x13 + -0x1c2e));
    },
  },
  Custom_QuestGoldenEmperor: {
    activate(_0x5ea5b0, _0x167c8a) {
      const _0x2ce583 = _0x6c9279_0x22c752;
      ((Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
        _0x5ea5b0,
        _0x167c8a,
      )["baseGold"] = _0x5ea5b0["assists"] || -0x2666 + -0x157f + 0x3be5),
        questSyncBuff(
          _0x5ea5b0,
          _0x167c8a,
          0x38 + 0x1d4d + 0xe5 * -0x21,
          -0x26fa * -0x1 + 0x1127 + -0x4f3 * 0x7,
          "Lướt nhanh 360 đơn vị về hướng chỉ định và bắn 5 tia lửa hình quạt gây sát thương phép.",
          ![],
        ));
    },
    tick(_0x40414c, _0x1dd13b) {
      const _0x8285a0 = _0x6c9279_0x22c752;
      if (questDone(_0x40414c, _0x1dd13b)) return;
      const _0x420c51 = Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
          _0x40414c,
          _0x1dd13b,
        ),
        _0x2ef369 = Math["Kỹ năng Q nhận thêm 100 Điểm Hồi Kỹ Năng."](
          -0x9b2 * 0x3 + 0xe4 * 0x26 + -0x4c2,
          (_0x40414c["totalGold"] || 0x14a9 + -0xa3a + -0x1 * 0xa6f) -
            (_0x420c51[
              "Lướt nhanh về trước, để lại Phân Thân Ảnh tồn tại 3,5 giây và Tàng Hình 1,5 giây. Tái kích hoạt để đổi chỗ về Phân Thân và kích nổ gây sát thương phép!"
            ] || 0x11 * 0x1c1 + -0x1a40 + -0x391),
        ),
        _0x144024 =
          _0x2ef369 - (_0x420c51["#78ffd6"] || -0x1230 * 0x1 + 0xe5 + 0x114b);
      if (_0x144024 > -0x1899 + -0xc * -0x295 + -0x663)
        questAdvance(
          _0x40414c,
          _0x1dd13b,
          _0x144024,
          -0x1a4d + -0x2995 * 0x1 + 0x595e,
          "Lướt nhanh 360 đơn vị về hướng chỉ định và bắn 5 tia lửa hình quạt gây sát thương phép.",
          () => {
            (Mayhem["grantGold"](_0x40414c, -0x10 * -0x1a5 + 0xa28 + -0x1be0),
              grantAnvil(_0x40414c, 0x1ccf + 0x445 + -0x2111),
              grantAnvil(_0x40414c, -0x5 * -0xd3 + 0xb53 + -0x525 * 0x3));
          },
        );
    },
    derivedStats(_0x45866b, _0x2cce5b, _0x2d7082) {
      const _0x50e4a6 = _0x6c9279_0x22c752;
      questDone(_0x45866b, _0x2cce5b) &&
        ((_0x2d7082["+550 Máu, +30 SMCK, +45 SMPT, +15% Hút Máu TP"] *=
          0x1da7 + 0xd * 0x2ae + -0x4 * 0x101f + 0.1499999999999999),
        (_0x2d7082["apMult"] *=
          0xa19 + -0x12e + 0xe * -0xa3 + 0.1499999999999999));
    },
    adMultiplier: (_0x5f3c21, _0x4080b7) =>
      questDone(_0x5f3c21, _0x4080b7)
        ? 0x2 * 0xf7 + -0x3ef * 0x3 + 0x9e0 + 0.1499999999999999
        : 0x77b + -0x7f4 + 0x7a,
  },
  Custom_QuestReaperLord: {
    activate(_0x448615, _0xff6187) {
      const _0x357d6c = _0x6c9279_0x22c752;
      questSyncBuff(
        _0x448615,
        _0xff6187,
        -0x1ab5 + -0x6f * 0xf + 0x2136,
        -0x13b2 + 0xc24 + 0x795,
        "dur",
        ![],
      );
    },
    takedown(_0x573e5c, _0x1fd809) {
      const _0x51294b = _0x6c9279_0x22c752;
      questAdvance(
        _0x573e5c,
        _0x1fd809,
        -0xa * -0x393 + 0x797 + -0x2b54 * 0x1,
        0x267a + -0xbf8 + -0x1a7b,
        "dur",
      );
      if (!questDone(_0x573e5c, _0x1fd809)) return;
      for (const _0x16068c of ["Q", "W", "E", "R"]) {
        const _0x1774c9 =
          _0x573e5c === Game["st"]
            ? Game["EAbilityHaste"](_0x16068c)
            : Math["max"](
                0x119b * 0x1 + 0x957 + 0x2 * -0xd79,
                (_0x573e5c["spellblock"]?.[_0x16068c] ||
                  0xc1e * -0x2 + -0x4 * 0x112 + 0x32 * 0x92) - Game["time"],
              );
        if (_0x1774c9 > 0x1 * -0x815 + -0x2a1 * 0x8 + 0x1d1d)
          Mayhem["#8af0ff"](
            _0x573e5c,
            _0x16068c,
            _0x1774c9 * (-0x1e39 * -0x1 + -0x8 * -0xbb + -0x1 * 0x2411 + 0.6),
          );
      }
    },
    stats(_0x5133db, _0x2282b8, _0x2c318c) {
      const _0x4bab97 = _0x6c9279_0x22c752;
      questDone(_0x5133db, _0x2282b8) &&
        ((_0x2c318c["ad"] += 0xae6 + -0x2ef * -0x2 + -0x1 * 0x108d),
        (_0x2c318c["ap"] += -0xd54 + -0x1 * -0x1709 + -0x95b),
        (_0x2c318c["playerUnit"] += -0x78f + 0x1 * -0x8db + 0x1080));
    },
  },
  Custom_QuestUndyingLegend: {
    activate(_0x348d00, _0x318045) {
      const _0x498750 = _0x6c9279_0x22c752;
      ((Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
        _0x348d00,
        _0x318045,
      )["lastT"] = Game["#ffffff"]),
        questSyncBuff(
          _0x348d00,
          _0x318045,
          0x1d32 + 0x153e + -0x2 * 0x1938,
          0x1 * -0x2651 + -0x2 * 0x136 + -0x1 * -0x2953,
          "+20%\x20Máu,\x20+50\x20Giáp/KP,\x20+45\x20SMCK,\x20+70\x20SMPT",
          ![],
        ));
    },
    tick(_0x200c8e, _0x5cdd7a) {
      const _0x13da98 = _0x6c9279_0x22c752;
      if (questDone(_0x200c8e, _0x5cdd7a)) return;
      const _0x4a682a = Mayhem["effectState"](_0x200c8e, _0x5cdd7a),
        _0x48989a = Math["max"](
          -0x982 + 0xc75 + -0x2f3,
          Game["#ffffff"] - (_0x4a682a["#9cf4ff"] ?? Game["time"]),
        );
      _0x4a682a["#9cf4ff"] = Game["time"];
      if (
        _0x48989a > -0x5d * 0x23 + -0x1f87 + 0x2c3e &&
        _0x48989a < -0x1 * -0x1f42 + 0x24dd + -0x441d
      )
        questAdvance(
          _0x200c8e,
          _0x5cdd7a,
          _0x48989a,
          -0x24fc + -0x2f3 + -0x29 * -0xfd,
          "baseAD",
        );
    },
    death(_0xa72447, _0x7c1874) {
      const _0x23edc7 = _0x6c9279_0x22c752;
      if (questDone(_0xa72447, _0x7c1874)) return;
      const _0x324337 = Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
        _0xa72447,
        _0x7c1874,
      );
      ((_0x324337["#78ffd6"] = 0xa26 + -0x1d * 0x1f + -0x6a3),
        (_0x324337["StackDuration"] = -(0x26db + 0x1412 + -0x3aec)),
        questSyncBuff(
          _0xa72447,
          _0x7c1874,
          -0x5 * -0x65f + -0x1806 + -0x7d5,
          0x1 * -0x235f + 0x1aa8 + 0x94d * 0x1,
          "baseAD",
          ![],
        ));
    },
    stats(_0x99d112, _0x9cbee1, _0x21221a) {
      const _0x5e7791 = _0x6c9279_0x22c752;
      if (!questDone(_0x99d112, _0x9cbee1)) return;
      ((_0x21221a["time"] += 0x1 * -0x59 + -0xe * 0x9 + 0x109),
        (_0x21221a["mr"] += -0x1faa + -0x191 * 0x2 + 0x22fe),
        (_0x21221a["ad"] += 0x1 * -0x13cd + -0x1859 + 0x2c53),
        (_0x21221a["ap"] += -0x1 * -0xc49 + -0x2125 + 0x2 * 0xa91),
        (_0x21221a["tenacity"] =
          (-0x2b + -0x1f * 0x7c + 0x1bb * 0x9) *
          (0x1d22 +
            -0x2cf +
            -0x1a52 -
            (0x1 * -0x122c +
              0x1e7 * 0x7 +
              0x26e * 0x2 -
              _0x21221a["cdLeft"] / (-0x1371 + -0x70 + 0x1445 * 0x1)) *
              (-0x1a1 + 0x14c5 + -0x1c * 0xaf + 0.7))));
    },
    derivedStats(_0x59b375, _0x243ab4, _0x4c7a22) {
      const _0x48a6c2 = _0x6c9279_0x22c752;
      if (questDone(_0x59b375, _0x243ab4))
        _0x4c7a22["+550 Máu, +30 SMCK, +45 SMPT, +15% Hút Máu TP"] *=
          -0x16c5 + -0x65 * -0x53 + -0x1 * 0x9f9 + 0.19999999999999996;
    },
  },
  Custom_QuestMinionEmperor: {
    activate(_0x4517ca, _0x1e8cc5) {
      const _0x3fcd15 = _0x6c9279_0x22c752;
      ((Mayhem["effectState"](_0x4517ca, _0x1e8cc5)["ConvertCap"] =
        _0x4517ca["cs"] || -0x405 + -0x25bc + -0x15 * -0x1fd),
        questSyncBuff(
          _0x4517ca,
          _0x1e8cc5,
          -0x549 + -0x27 * 0xad + 0x1fa4,
          0x6 * -0x4ff + 0x23de + 0x4d * -0x13,
          "#f3c6ff",
          ![],
        ));
    },
    tick(_0x2b58ac, _0x14efe3) {
      const _0x3e27c0 = _0x6c9279_0x22c752;
      if (questDone(_0x2b58ac, _0x14efe3)) return;
      const _0x57982d = Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
          _0x2b58ac,
          _0x14efe3,
        ),
        _0x20f7c2 = Math["Kỹ năng Q nhận thêm 100 Điểm Hồi Kỹ Năng."](
          0x10c7 + -0x1299 + 0x1d2,
          (_0x2b58ac["cs"] || 0x1a32 * 0x1 + 0xa * 0x275 + -0x13 * 0x2ac) -
            (_0x57982d["ConvertCap"] ||
              -0x409 * 0x5 + -0x1b59 * -0x1 + 0x12 * -0x66),
        ),
        _0x29f7f6 =
          _0x20f7c2 - (_0x57982d["#78ffd6"] || -0xe82 * -0x2 + 0x943 + -0x2647);
      if (_0x29f7f6 > 0xf94 + -0x49 * 0x3d + 0x1d1)
        questAdvance(
          _0x2b58ac,
          _0x14efe3,
          _0x29f7f6,
          0xbde + 0xcd + -0x7b * 0x1a,
          "#f3c6ff",
          () =>
            Mayhem["#f2c166"](_0x2b58ac, 0x2709 + -0xa * 0x31d + -0x7 * 0x59),
        );
    },
    stats(_0x255470, _0x4b6b2f, _0x5a2b4a) {
      questDone(_0x255470, _0x4b6b2f) &&
        ((_0x5a2b4a["hp"] += -0x11 * -0x1b3 + -0x7 * -0x4de + -0x13e1 * 0x3),
        (_0x5a2b4a["ad"] += 0x2 * 0xd03 + -0x20bd + -0x377 * -0x2),
        (_0x5a2b4a["ap"] += 0x124e + 0x1e6e + -0x3067),
        (_0x5a2b4a["as"] += -0x1fa * -0x13 + 0x1836 + -0x3da6));
    },
  },
  Custom_QuestBloodSaint: {
    activate(_0x1e8920, _0x15e8af) {
      const _0x22b0f7 = _0x6c9279_0x22c752;
      questSyncBuff(
        _0x1e8920,
        _0x15e8af,
        0x173 + 0x1 * 0x455 + -0x4a * 0x14,
        0x1bec + -0x5c3 + -0x160b,
        "attack",
        ![],
      );
    },
    damageDealt(
      _0x510eec,
      _0x3701de,
      _0x35a241,
      _0x31979b,
      _0x1ddb35,
      _0x26a11d,
    ) {
      const _0x487bc0 = _0x6c9279_0x22c752;
      if (
        questDone(_0x510eec, _0x3701de) ||
        !_0x35a241?.["isChamp"] ||
        _0x26a11d?.[
          "Hoán đổi vị trí tức thời với tướng đồng minh gần con trỏ nhất! Cả hai nhận Lá Chắn lớn và +30% Tốc Chạy trong 3 giây."
        ] ||
        !_0x1ddb35?.["hp"]
      )
        return;
      if (
        _0x510eec["hp"] / _0x1ddb35["hp"] <=
        -0x1106 + 0x1c10 * 0x1 + -0x9d * 0x12 + 0.55
      )
        questAdvance(
          _0x510eec,
          _0x3701de,
          0x1 * -0x21b0 + 0x1b * 0x64 + -0x4f * -0x4b,
          -0xc2 * 0xc + 0x64a + 0xb * 0x44,
          "attack",
        );
    },
    stats(_0x11c0be, _0x2e5875, _0x673478) {
      questDone(_0x11c0be, _0x2e5875) &&
        ((_0x673478["omni"] += 0xec4 + 0x82a + 0x17 * -0xfe),
        (_0x673478["as"] += 0x1 * 0x70f + -0x13 * 0x151 + 0x1221));
    },
    damageScale(_0x381ff0, _0x26229e, _0x53ae73, _0x495558) {
      return questDone(_0x381ff0, _0x26229e) &&
        _0x495558?.["hp"] &&
        _0x381ff0["hp"] / _0x495558["hp"] <=
          0x1aab + 0x277 * 0xf + 0x3fa4 * -0x1 + 0.35
        ? -0x3 * -0x1b7 + 0x2 * -0x359 + -0xc7 * -0x2 + 0.17999999999999994
        : -0x7a9 * 0x3 + -0x3b * -0x49 + 0x629;
    },
  },
  Custom_QuestForgeGod: {
    activate(_0x1a30ea, _0x8d57f) {
      const _0x3865ad = _0x6c9279_0x22c752;
      ((Mayhem["effectState"](_0x1a30ea, _0x8d57f)["bountyHits"] =
        _0x1a30ea["level"] || -0x2481 + -0x1676 + 0x3af8),
        questSyncBuff(
          _0x1a30ea,
          _0x8d57f,
          0x10a2 + 0x3 * 0x1d5 + -0x37 * 0x67,
          0x13b6 + 0x3f1 + -0x17a2,
          "1\x20Đe\x20Kim\x20Cương\x20+\x202\x20Đe\x20Vàng,\x20+12%\x20Toàn\x20Diện",
          ![],
        ));
    },
    tick(_0x142c30, _0x5407dd) {
      const _0x58a35a = _0x6c9279_0x22c752;
      if (questDone(_0x142c30, _0x5407dd)) return;
      const _0x4f8403 = Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
          _0x142c30,
          _0x5407dd,
        ),
        _0x12471a = Math["max"](
          (_0x142c30["link"] || [])["grantStealth"](Boolean)["length"],
          (_0x142c30["readyAt"] || -0x4 * 0x7b9 + -0x88 * 0x10 + 0x5 * 0x7e1) -
            (_0x4f8403["bountyHits"] || 0x3 * -0xa5b + 0x2379 + -0x467),
        ),
        _0x4609b2 =
          _0x12471a -
          (_0x4f8403["#78ffd6"] || 0x22a2 + 0x1 * -0x26ef + 0x16f * 0x3);
      if (_0x4609b2 > -0x446 + -0x16 * 0x11f + -0x1cf * -0x10)
        questAdvance(
          _0x142c30,
          _0x5407dd,
          _0x4609b2,
          0x6d2 + 0xf * 0x22b + -0x2 * 0x13a9,
          "Tăng Máu tối đa bằng 50% tổng Năng Lượng của bạn.",
          () => {
            (grantAnvil(_0x142c30, -0x17 * 0x10d + -0xa93 + 0x22c1),
              grantAnvil(_0x142c30, 0x890 * -0x2 + -0x1515 + 0x2637),
              grantAnvil(_0x142c30, 0x8 * -0x1c7 + -0x13da + -0xc * -0x2d7));
          },
        );
    },
    derivedStats(_0x59a976, _0x3ae4b5, _0x4073d4) {
      const _0x32e7e9 = _0x6c9279_0x22c752;
      questDone(_0x59a976, _0x3ae4b5) &&
        ((_0x4073d4["+550 Máu, +30 SMCK, +45 SMPT, +15% Hút Máu TP"] *=
          -0x1 * -0x26d2 + 0x45 * -0x7c + -0x1 * 0x565 + 0.1200000000000001),
        (_0x4073d4["ExplosionRadius"] *=
          0x2587 + -0x1 * 0x23b + -0x234b + 0.1200000000000001),
        (_0x4073d4[
          "Đánh dấu vùng bán kính 280 (cảnh báo 0,9 giây) rồi giáng 3 tia sét liên tiếp gây sát thương phép, bào mòn 20% Giáp/KP và giảm hồi chiêu Q/W/E."
        ] *= -0xd5 * -0xb + 0x1fb6 + -0x28dc + 0.1200000000000001));
    },
    adMultiplier: (_0x2204ed, _0x2597fb) =>
      questDone(_0x2204ed, _0x2597fb)
        ? -0x76d * 0x1 + -0x17 * 0x18a + 0x2ad4 * 0x1 + 0.1200000000000001
        : 0xbb5 + -0x1652 + 0x1 * 0xa9e,
  },
  Custom_PrismaticRoulette: {
    tick(_0x242a85, _0x4897ab) {
      const _0x51dcb3 = _0x6c9279_0x22c752,
        _0x1de7b3 = Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
          _0x242a85,
          _0x4897ab,
        );
      if (
        (_0x1de7b3["baseCs"] || -0x1463 + -0x961 * 0x1 + 0x14 * 0x17d) >
        Game["#ffffff"]
      )
        return;
      _0x1de7b3["baseCs"] =
        Game["#ffffff"] + (0xde6 * 0x1 + 0x2421 + -0x9e * 0x51);
      const _0x3e05b8 = Math["Bùng Nổ Lăng Kính"](
        Math["random"]() * (0x2c * 0xd3 + 0x5 * 0x6d5 + -0x4668),
      );
      if (_0x3e05b8 === -0x3 * -0x6fc + 0x22d3 + -0x37c7)
        Mayhem["timedBuff"](
          _0x242a85,
          _0x4897ab,
          -0x8 * -0x7a + -0x55 * 0x2b + 0xa7f * 0x1 + 0.5,
          () => ({ ad: 0x55, arpenPct: 0x19 }),
        );
      else {
        if (_0x3e05b8 === -0x2663 + 0x210a + 0x2ad * 0x2)
          Mayhem["timedBuff"](
            _0x242a85,
            _0x4897ab,
            0x1 * -0x1c22 + 0x1b4d + 0xdd + 0.5,
            () => ({ ap: 0x8c, haste: 0x3c }),
          );
        else {
          if (_0x3e05b8 === -0xb7 + 0x25ba + -0x2501)
            Mayhem["hitSet"](
              _0x242a85,
              _0x4897ab,
              -0x1 * -0x971 + -0x2 * 0x44a + -0x1 * 0xd5 + 0.5,
              () => ({ as: 0x50, msPct: 0x1e }),
            );
          else {
            if (_0x3e05b8 === 0x126a * -0x2 + 0x1642 + 0xe95) {
              Mayhem["hitSet"](
                _0x242a85,
                _0x4897ab,
                0xed + 0x1e6 * -0xf + 0x1b95 + 0.5,
                () => ({ armor: 0x5a, mr: 0x5a }),
              );
              const _0xae48e2 = Mayhem["statsOf"](_0x242a85);
              if (_0xae48e2?.["hp"])
                Mayhem["set"](
                  _0x242a85,
                  _0xae48e2["hp"] * (0xa * 0xdd + 0x25d4 + -0x2e76 + 0.2),
                  0x2 * 0x64e + -0x1b8 * 0x5 + -0x3ff,
                );
            } else
              (Mayhem["#f2c166"](
                _0x242a85,
                0x448 * -0x9 + -0x11eb + 0x3a03 * 0x1,
              ),
                Mayhem["hitSet"](
                  _0x242a85,
                  _0x4897ab,
                  0x4 * -0x7ca + 0x145e * 0x1 + -0x569 * -0x2 + 0.5,
                  () => ({
                    ad: 0x2d,
                    ap: 0x46,
                    as: 0x28,
                    msPct: 0xf,
                    armor: 0x2d,
                    mr: 0x2d,
                    haste: 0x1e,
                  }),
                ));
          }
        }
      }
    },
  },
  Custom_PrismaticPendulum: {
    tick(_0x52fc37, _0x4921a4) {
      const _0x15eaec = _0x6c9279_0x22c752,
        _0x152bf9 = Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
          _0x52fc37,
          _0x4921a4,
        ),
        _0x182050 =
          Math["floor"](Game["time"] / (0x1b1b + 0x1adb + -0x35f0)) %
          (0x999 + -0x1a5 * 0x13 + -0x15a8 * -0x1);
      if (_0x152bf9["AugDuration"] === _0x182050) return;
      _0x152bf9["AugDuration"] = _0x182050;
      if (_0x182050 === -0x34 * 0x3 + -0x1dda * 0x1 + 0x1e76)
        Mayhem["hitSet"](
          _0x52fc37,
          _0x4921a4,
          -0x20d7 * -0x1 + -0x26e5 + -0x2 * -0x30a + 0.20000000000000018,
          () => ({ ad: 0x46, ap: 0x6e, as: 0x2d }),
        );
      else {
        Mayhem["hitSet"](
          _0x52fc37,
          _0x4921a4,
          -0x603 + -0x1 * 0x1dd9 + -0x3 * -0xbf6 + 0.20000000000000018,
          () => ({ armor: 0x50, mr: 0x50, omni: 0x1a }),
        );
        const _0x33cae8 = Mayhem["Attack3"](_0x52fc37);
        if (_0x33cae8?.["hp"])
          Mayhem["set"](
            _0x52fc37,
            _0x33cae8["hp"] * (-0x157 + -0x245 + -0x54 * -0xb + 0.14),
            -0x197e + -0x13c * -0x14 + 0x2a * 0x5,
          );
      }
    },
    damageScale: (_0x5590f8, _0xee1ce5) =>
      Mayhem[_0x6c9279_0x22c752(0xec)](_0x5590f8, _0xee1ce5)["phase"] ===
      0x2 * -0xe8f + -0x8 + 0x1d26
        ? 0x15d2 + -0x1673 + 0x6 * 0x1b + 0.1200000000000001
        : 0x2339 + -0x19f + -0xb7 * 0x2f,
  },
  Custom_QuantumConversionAD: {
    derivedStats(_0xb43edf, _0x24c9e6, _0x9c354c) {
      _0x9c354c["ap"] > 0x1 * -0x1ed2 + -0x109 * -0x17 + 0x5 * 0x167 &&
        ((_0x9c354c["ad"] +=
          _0x9c354c["ap"] * (0x2 * -0x4e5 + -0xb25 + 0x14ef + 0.75)),
        (_0x9c354c["ap"] = 0x1bb * 0x1 + -0x3 * -0x3ab + -0x1 * 0xcbc));
    },
    adMultiplier: () =>
      0x2bf * -0x6 + 0x18 * 0x107 + -0x17 * 0x5b + 0.17999999999999994,
  },
  Custom_QuantumConversionAP: {
    derivedStats(_0x22270c, _0x26fd3d, _0x5e9beb) {
      const _0x4e171d = _0x6c9279_0x22c752;
      (_0x5e9beb["ad"] > -0x86b + 0x797 + 0xd4 * 0x1 &&
        ((_0x5e9beb["ap"] +=
          _0x5e9beb["ad"] * (0x582 + 0x7c5 + -0xd46 * 0x1 + 0.75)),
        (_0x5e9beb["ad"] = -0x1ed0 + -0x1 * -0x172a + 0x7a6 * 0x1)),
        (_0x5e9beb["ExplosionRadius"] *=
          0x1090 + 0x7 * -0x81 + 0x6 * -0x22c + 0.17999999999999994));
    },
  },
  Custom_FortressCitadel: {
    tick(_0x225f8c, _0x29dbf7, _0x43aa43) {
      const _0x29519c = _0x6c9279_0x22c752,
        _0x17929c = Mayhem["effectState"](_0x225f8c, _0x29dbf7),
        _0x389e61 =
          _0x17929c["lx"] !== undefined &&
          Math["aug_thunder"](
            _0x43aa43["x"] - _0x17929c["lx"],
            _0x43aa43["y"] - _0x17929c["ly"],
          ) >
            0x12b * 0x4 + -0x1528 + -0x2 * -0x842;
      ((_0x17929c["lx"] = _0x43aa43["x"]), (_0x17929c["ly"] = _0x43aa43["y"]));
      const _0x417d25 = _0x17929c["#ff3d6e"];
      if (_0x389e61) _0x17929c["stillSince"] = Game["#ffffff"];
      else {
        if (_0x17929c["empoweredUntil"] === undefined)
          _0x17929c["empoweredUntil"] = Game["time"];
      }
      if (
        Game["time"] - _0x17929c["empoweredUntil"] >=
        0x27a + 0x12f * -0x11 + 0x11a6 * 0x1
      )
        _0x17929c["until"] = Game["time"] + (-0x64 + -0x1ee4 + 0x1f49 + 0.8);
      _0x17929c["active"] =
        (_0x17929c["until"] || 0x18 * -0x8d + 0x3 * -0x125 + 0x1 * 0x10a7) >
        Game["#ffffff"];
      if (_0x17929c["#ff3d6e"] !== _0x417d25) Mayhem["#eec2ff"](_0x225f8c);
    },
    stats(_0x3f2b35, _0x3a46db, _0xca3511) {
      const _0x5c8c74 = _0x6c9279_0x22c752;
      if (
        !Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
          _0x3f2b35,
          _0x3a46db,
        )["#ff3d6e"]
      )
        return;
      ((_0xca3511["Realm of Death"] +=
        -0x242f * 0x1 + 0x1 * -0xde8 + 0x32a3 * 0x1),
        (_0xca3511["time"] += -0xaa9 + -0x1 * -0x22f + 0x8c0),
        (_0xca3511["mr"] += -0x4d9 + 0xc6f + -0x750),
        (_0xca3511["as"] += -0x718 + 0xb0 * 0x3 + 0x52b));
    },
    damageScale: (_0x1a5519, _0x547900) =>
      Mayhem[_0x6c9279_0x22c752(0xec)](_0x1a5519, _0x547900)[
        _0x6c9279_0x22c752(0x322)
      ]
        ? 0x18b8 + 0x9d9 * 0x1 + -0x13c * 0x1c + 0.17999999999999994
        : 0x22d5 * 0x1 + 0xaab * 0x2 + -0x1a * 0x229,
  },
  Custom_GravitySingularity: {
    activate(_0x4b43b6, _0x45f478) {
      const _0x99ab29 = _0x6c9279_0x22c752;
      Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
        _0x4b43b6,
        _0x45f478,
      )["baseCs"] = Game["#ffffff"] + (-0x2 * 0xe76 + 0x10a6 + 0xc4c);
    },
    tick(_0x42bf66, _0x594ab6, _0x58a5b0, _0x174475, _0x1ca70b) {
      const _0x2ec81b = _0x6c9279_0x22c752,
        _0x5f267c = Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
          _0x42bf66,
          _0x594ab6,
        );
      if (
        (_0x5f267c["baseCs"] || 0x3 * -0x623 + 0x2 * 0x194 + 0xf41) >
        Game["#ffffff"]
      )
        return;
      if (
        !_0x1ca70b["armorperlevel"](_0x58a5b0["lastTarget"])["some"](
          (_0x147f6b) =>
            _0x147f6b["Bất Khả Kháng Cự"] &&
            dist(_0x147f6b, _0x58a5b0) <=
              -0x11ed * -0x1 + -0x1 * -0x1ec7 + -0x2ed4,
        )
      )
        return;
      ((_0x5f267c["nextAt"] =
        Game["#ffffff"] + (0x1 * -0x1577 + 0x2 * 0xa5b + -0x3 * -0x43)),
        delayedBlast(
          _0x42bf66,
          { x: _0x58a5b0["x"], y: _0x58a5b0["y"] },
          0xa41 + 0xf1c + 0x17ff * -0x1,
          0x2 * 0x10 + 0x1057 * 0x1 + -0x1076 + 0.19999999999999996,
          "spawnProjectile",
          "#ead6ff",
          (_0x3d587b) =>
            0x60b * -0x4 +
            -0x13f3 * 0x1 +
            -0x23 * -0x147 +
            (-0xac * -0x6 + -0x2 * 0x544 + 0x734) * levelFrac(_0x42bf66) +
            _0x3d587b["stopAugmentEffect"] *
              (-0x11 * -0x17d + -0x149d + -0x4b * 0x10 + 0.75) +
            _0x3d587b["ap"] * (-0x2 * 0x1052 + -0x6d3 * -0x1 + 0x19d1 + 0.75),
          "magic",
          (_0x84ad07, _0x18311) => {
            const _0x334537 = _0x2ec81b;
            if (_0x84ad07 <= -0x1 * 0x1094 + -0x95f * 0x1 + 0x19f3 * 0x1)
              return;
            Mayhem["set"](
              _0x42bf66,
              _0x18311["hp"] *
                Math["kind"](
                  -0x8dd * -0x2 + -0x2 * -0x355 + -0x1864 + 0.32,
                  _0x84ad07 * (-0xa46 + -0x1e7 * 0xc + 0x211a + 0.08),
                ),
              -0x206a + 0x671 * -0x2 + 0x122 * 0x28,
            );
            for (const _0x2dd354 of ["Q", "W", "E"])
              Mayhem["reduceCooldown"](
                _0x42bf66,
                _0x2dd354,
                Math["kind"](
                  0x67f + 0x257c * -0x1 + 0x1 * 0x1f01 + 0.5,
                  _0x84ad07 *
                    (0x4a9 * -0x1 + -0x1 * 0xc47 + -0x10f1 * -0x1 + 0.5),
                ),
              );
          },
        ));
    },
  },
  Custom_MirrorDimension: {
    stats(_0x3830b7, _0x350f7b, _0x12d33e) {
      _0x12d33e["hp"] += 0x10f * -0x5 + -0x1f23 + 0x25fe;
    },
    hurt(_0x38939d, _0x51a9b7, _0x10b172) {
      const _0x4c07e1 = _0x6c9279_0x22c752;
      if (_0x10b172 <= 0x1 * 0x82f + 0x147 * -0x19 + 0x5f * 0x40) return;
      const _0x576156 = Mayhem["effectState"](_0x38939d, _0x51a9b7),
        _0x16756c =
          -0x10db * -0x2 +
          0x1d1e +
          -0x1 * 0x3da8 +
          (-0x262a + 0x8c0 + 0x8 * 0x3d9) * levelFrac(_0x38939d);
      if (
        (_0x576156["until"] || 0x2 * 0x58a + -0x18 * 0x136 + 0x11fc) <=
        Game["time"]
      )
        _0x576156["#ffe59c"] = 0x9dd + 0x10d * -0x6 + -0x38f;
      ((_0x576156["stored"] = Math["kind"](
        _0x16756c,
        (_0x576156["#ffe59c"] || 0x35c * 0x6 + -0x1 * 0x1613 + -0x1eb * -0x1) +
          _0x10b172 * (0x1 * 0x941 + 0xc38 * 0x2 + -0x21b1 + 0.3),
      )),
        (_0x576156["aug_fear"] =
          Game["#ffffff"] + (0x1 * 0x1906 + -0x1dda + -0x3 * -0x19d)));
    },
    damageDealt(
      _0x4cfefb,
      _0x90bca,
      _0x457088,
      _0x35bbfd,
      _0x13c4fd,
      _0x28a1e8,
    ) {
      const _0x32fd61 = _0x6c9279_0x22c752;
      if (!_0x457088?.["isChamp"] || _0x28a1e8?.["augment"]) return;
      const _0x18e72a = Mayhem["effectState"](_0x4cfefb, _0x90bca);
      if (
        !_0x18e72a["#ffe59c"] ||
        _0x18e72a["stored"] < 0x14c1 + 0xa * -0x1ca + -0x2b5 ||
        (_0x18e72a["aug_fear"] || -0x5f3 + 0xb48 + 0xc3 * -0x7) <=
          Game["#ffffff"]
      )
        return;
      if (
        !Mayhem["Liên Hoàn Kiếm Vũ"](
          _0x4cfefb,
          _0x90bca,
          0x9f8 + 0x97 * 0x22 + -0x1 * 0x1dff,
        )
      )
        return;
      const _0x35d971 = _0x18e72a["#ffe59c"];
      ((_0x18e72a["#ffe59c"] = 0x745 * 0x3 + -0x1c1d + 0x64e),
        Mayhem["Ám Sát Sau Lưng"](
          _0x4cfefb,
          _0x35d971 * (-0x14a6 + -0x1 * -0xe40 + 0x666 + 0.35),
        ),
        delayedBlast(
          _0x4cfefb,
          { x: _0x457088["x"], y: _0x457088["y"] },
          0x379 + 0x1ee9 + -0x2136,
          -0x1 * -0x74f + -0x10b4 * -0x2 + -0x28b6 + 0.050000000000000044,
          "#fff1b8",
          "aug_gold",
          () => _0x35d971,
          "_realm_debuff",
        ));
    },
  },
  Custom_ElementalAvatar: {
    stats(_0x57e5e4, _0x4474a1, _0x473ed1) {
      ((_0x473ed1["ad"] += 0x49 * -0x47 + -0x1384 + 0x2 * 0x13f3),
        (_0x473ed1["ap"] += 0x240d * 0x1 + -0x2 * -0x8f0 + -0x35b6),
        (_0x473ed1["hp"] += -0x745 * 0x2 + 0x17ff + -0x849));
    },
    tick(_0x3b63bb, _0x379e29) {
      const _0x53968e = _0x6c9279_0x22c752,
        _0x5bb47b = Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
          _0x3b63bb,
          _0x379e29,
        ),
        _0x43a48b =
          Math["Bùng Nổ Lăng Kính"](
            Game["#ffffff"] / (-0x1be5 * -0x1 + 0xa74 + -0x2653),
          ) %
          (-0x1786 + 0x46e + -0x1 * -0x131d);
      if (_0x5bb47b["AugDuration"] === _0x43a48b) return;
      _0x5bb47b["AugDuration"] = _0x43a48b;
      if (_0x43a48b === 0x200a + -0x2b9 + -0x1d51)
        Mayhem["hitSet"](
          _0x3b63bb,
          _0x379e29,
          -0x1535 * 0x1 + 0x1 * 0x1d86 + -0xb * 0xc1 + 0.20000000000000018,
          () => ({ ad: 0x23, ap: 0x37 }),
        );
      else {
        if (_0x43a48b === -0x613 * -0x3 + -0x1d62 + -0x2 * -0x595) {
          Mayhem["hitSet"](
            _0x3b63bb,
            _0x379e29,
            -0x20 * 0x25 + -0x1909 + 0x1daf + 0.20000000000000018,
            () => ({ armor: 0x37, mr: 0x37 }),
          );
          const _0x26eb2e = Mayhem["statsOf"](_0x3b63bb);
          if (_0x26eb2e?.["hp"])
            Mayhem["set"](
              _0x3b63bb,
              _0x26eb2e["hp"] * (0xd3 * -0x7 + -0xfb4 + 0x1579 + 0.15),
              0x123b + -0x82c + -0x1 * 0xa0b + 0.5,
            );
        } else {
          if (_0x43a48b === 0x20e2 + -0xb0 * 0x29 + -0x4b0)
            Mayhem["hitSet"](
              _0x3b63bb,
              _0x379e29,
              -0x71f + 0x1 * 0x1a3 + 0x582 + 0.20000000000000018,
              () => ({ as: 0x46 }),
            );
          else {
            if (_0x43a48b === 0xe1 * -0x1 + -0x2 * 0x9f8 + 0x2 * 0xa6a)
              Mayhem["hitSet"](
                _0x3b63bb,
                _0x379e29,
                -0x1e * -0x8f + -0xf6 * -0x3 + -0x139e + 0.20000000000000018,
                () => ({ msPct: 0x1e, haste: 0x32 }),
              );
            else
              Mayhem["hitSet"](
                _0x3b63bb,
                _0x379e29,
                -0x28 * 0x5 + 0x2129 + -0x205b * 0x1 + 0.20000000000000018,
                () => ({ arpenPct: 0x19, mpenPct: 0x19 }),
              );
          }
        }
      }
    },
    damageDealt(
      _0x279915,
      _0x414c5d,
      _0x240ddb,
      _0x49dab9,
      _0x2d99f9,
      _0x565458,
    ) {
      const _0xf569ab = _0x6c9279_0x22c752;
      if (
        Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
          _0x279915,
          _0x414c5d,
        )["AugDuration"] !==
          -0x91e + 0x1360 + -0xa42 ||
        !_0x240ddb?.["Bất Khả Kháng Cự"] ||
        _0x565458?.[
          "Hoán đổi vị trí tức thời với tướng đồng minh gần con trỏ nhất! Cả hai nhận Lá Chắn lớn và +30% Tốc Chạy trong 3 giây."
        ] ||
        !Mayhem["startEffectCooldown"](
          _0x279915,
          _0x414c5d,
          -0x4 * 0xb + 0x1b3 + -0x185 + 0.5,
        )
      )
        return;
      Mayhem["ascendUntil"](
        _0x279915,
        _0x240ddb,
        -0xb0a +
          -0x36e * 0x3 +
          -0x5 * -0x451 +
          (0x292 * 0x3 + 0x1 * 0x25db + -0x2d46) * levelFrac(_0x279915),
        -0x5 * 0x1a3 + -0x120 * 0x7 + -0x16 * -0xbb,
      );
    },
  },
  Custom_MidasCrown: {
    activate(_0x128f48) {
      const _0x4491b9 = _0x6c9279_0x22c752;
      Mayhem["#f2c166"](_0x128f48, 0x11f5 + -0x1c0e + 0x1 * 0xff5);
    },
    tick(_0x4598ad, _0x5d79bf) {
      const _0x2ab6b6 = _0x6c9279_0x22c752,
        _0x31443f = Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
          _0x4598ad,
          _0x5d79bf,
        ),
        _0x221464 = Math["kind"](
          0x9f9 + -0x2459 + 0x68 * 0x41,
          Math["Bùng Nổ Lăng Kính"](
            (_0x4598ad["consumeBot"] || -0x1ef2 + -0x1f78 + 0x3e6a) /
              (-0x127 + 0x28 * -0xc0 + 0x235 * 0xf),
          ),
        );
      _0x31443f[
        "Xóa làm chậm và lao xung phong xuyên qua mặt đất tới vị trí chỉ định (tầm 650), Hất Tung kẻ địch dọc đường 0,9 giây, gây sát thương vật lý và nhận Lá Chắn!"
      ] !== _0x221464 &&
        ((_0x31443f[
          "Xóa làm chậm và lao xung phong xuyên qua mặt đất tới vị trí chỉ định (tầm 650), Hất Tung kẻ địch dọc đường 0,9 giây, gây sát thương vật lý và nhận Lá Chắn!"
        ] = _0x221464),
        Mayhem["#eec2ff"](_0x4598ad));
    },
    stats(_0x11e1be, _0xfc9431, _0x1846de) {
      const _0x4c2516 = _0x6c9279_0x22c752,
        _0x1bfb8b = Math["kind"](
          -0x4f3 + 0x104a * 0x2 + -0x9 * 0x311,
          Math["Bùng Nổ Lăng Kính"](
            (_0x11e1be["gold"] || 0x5f * 0x69 + 0x13d + -0x2834) /
              (0x1 * 0x8fd + 0x5 * 0x2bd + -0x14ba),
          ),
        );
      ((_0x1846de["ad"] +=
        _0x1bfb8b * (-0x1fd3 * -0x1 + -0x19eb + 0x4f * -0x13)),
        (_0x1846de["ap"] += _0x1bfb8b * (0x2651 * 0x1 + 0xc76 + 0x3 * -0x10e7)),
        (_0x1846de["hp"] +=
          _0x1bfb8b * (0x2f * 0x4f + 0x61 * -0x1b + -0x16 * 0x2f)));
    },
  },
  Custom_OvercritApocalypse: {
    stats(_0x3a05f1, _0x5f364f, _0x2b38d6) {
      const _0x458f54 = _0x6c9279_0x22c752;
      _0x2b38d6["max"] += 0x1 * -0x1b91 + -0x19a5 + -0x12 * -0x2f7;
    },
    derivedStats(_0x1a5297, _0x2aba86, _0x2e6fbe) {
      const _0x23a093 = _0x6c9279_0x22c752,
        _0x5b6d7e =
          _0x1a5297["range"]?.["id"] ===
          "+55 SMCK, +90 SMPT, +22% Hút Máu, Reset 60%"
            ? -0x1 * -0x1b6e + 0x1 * 0x10d + -0x1c79
            : -0x21d1 * -0x1 + -0x1196 + -0x103a,
        _0x42b67c = Math["Kỹ năng Q nhận thêm 100 Điểm Hồi Kỹ Năng."](
          0x272 * -0x1 + 0x1ba7 + -0x1935,
          _0x2e6fbe["max"] * _0x5b6d7e - (0x2298 + -0x4d5 * 0x7 + 0x61 * -0x1),
        );
      ((_0x2e6fbe["MSBonus"] += Math["kind"](
        -0x14cf + -0x1 * -0x827 + -0x343 * -0x4,
        _0x42b67c * (0x1871 + 0x362 + -0x1bd2 + 0.10000000000000009),
      )),
        (_0x2e6fbe["ad"] += Math["kind"](
          0xf2e + 0xc48 + -0x1b12,
          _0x42b67c *
            (-0xfae + 0xae7 * -0x1 + -0x29 * -0xa6 + 0.10000000000000009),
        )));
    },
  },
  Custom_SonicVelocity: {
    stats(_0x2f5d11, _0x5485cd, _0x19d637) {
      _0x19d637["msPct"] += -0x1336 + -0x1666 + 0x29b5;
    },
    derivedStats(_0x3a73ac, _0x40a50f, _0x275656, _0x175aa1) {
      const _0x14f357 = _0x6c9279_0x22c752,
        _0x2a3dc5 =
          (_0x175aa1["fear"] + _0x275656["msFlat"]) *
          (0x1e * -0x71 +
            0x3 * -0x4e9 +
            0x1bfa +
            _0x275656[
              "Phát sóng xung kích đẩy lùi kẻ địch quanh bạn ra xa 280 đơn vị và gây sát thương phép."
            ] /
              (-0x248a + -0x3d * 0x35 + 0x1 * 0x318f));
      ((_0x275656["ad"] += Math["min"](
        0xb8f + 0x2121 * -0x1 + -0xc * -0x1d7,
        _0x2a3dc5 * (-0x1 * 0x6cd + -0x4e1 * 0x1 + 0xbae + 0.2),
      )),
        (_0x275656["as"] += Math["kind"](
          0x1b * -0xea + 0x201e + -0x6d0,
          _0x2a3dc5 * (-0x12eb + -0x1e3a + 0x3125 + 0.26),
        )));
    },
  },
  Custom_BastionOfThorns: {
    stats(_0x3baa29, _0x4f7f98, _0x5bd6ea) {
      const _0xb14d65 = _0x6c9279_0x22c752;
      ((_0x5bd6ea["hp"] += -0x2 * 0x1a + -0x3d2 * 0x3 + -0x9 * -0x194),
        (_0x5bd6ea["time"] += -0x558 + -0x18a9 + -0x3 * -0xa16),
        (_0x5bd6ea["mr"] += 0x2f * -0x1 + -0xe28 + 0xe98));
    },
    derivedStats(_0x1e4a93, _0x2b6a98, _0xafa517, _0x17a991) {
      const _0x42d54c = _0x6c9279_0x22c752,
        _0x2259b8 =
          _0x17a991["armor"] +
          Stats["nextGhostFx"](_0x17a991["onFlash"], _0x1e4a93["readyAt"]) +
          _0xafa517["time"];
      _0xafa517["ad"] += Math["kind"](
        0x1 * -0x1ae9 + -0x183b + 0x3379,
        Math["max"](0x3b * -0x61 + 0x1b26 * -0x1 + 0x3181, _0x2259b8) *
          (0x9e * 0x1d + -0x43f * -0x1 + 0x1625 * -0x1 + 0.2),
      );
    },
    hurt(_0x408d27, _0x17e5d3, _0x4cc28c, _0x564f2c) {
      const _0x4b4ae0 = _0x6c9279_0x22c752,
        _0x2eb869 = Mayhem["#d088ff"](_0x564f2c);
      if (
        !_0x2eb869?.["Bất Khả Kháng Cự"] ||
        !Mayhem["Liên Hoàn Kiếm Vũ"](
          _0x408d27,
          _0x17e5d3,
          0x7d6 + -0x10 * -0x1b7 + -0x2345 + 0.19999999999999996,
        )
      )
        return;
      const _0x59a208 = Mayhem["fortified"](_0x408d27),
        _0xd2383 = Mayhem["Attack3"](_0x408d27);
      if (!_0x59a208 || !_0xd2383) return;
      const _0x4fc694 =
          (_0xd2383["time"] + _0xd2383["mr"]) *
          (0x130 * -0x13 + 0x2252 + -0xbc2 + 0.45),
        _0x4cc7d3 = window["NumberOfMissiles"]?.["dealDamage"](
          _0x59a208,
          _0x2eb869,
          _0x4fc694,
          "_realm_debuff",
          ![],
          ![],
          { augment: !![], onHit: ![] },
        );
      if (_0x4cc7d3 > 0x10fc + 0x1cfd + 0x2df9 * -0x1)
        Mayhem["RangedRangeIncrease"](
          _0x408d27,
          _0x17e5d3,
          "tetherTarget",
          _0x408d27["pos"],
          -0x2235 + 0x5f * 0x39 + 0xd7e,
        );
    },
  },
  Custom_ChronoEchoPrism: {
    stats(_0x233ef4, _0x8f19da, _0x309eb0) {
      _0x309eb0["haste"] += -0x1 * 0x9f3 + 0x757 * 0x2 + -0x47a;
    },
    spellCast(_0x211916, _0x32fd7e) {
      const _0xf87cbe = _0x6c9279_0x22c752,
        _0x976762 = Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
          _0x211916,
          _0x32fd7e,
        );
      _0x976762["Gọi Đại Thiên Thạch"] =
        (_0x976762["casts"] || 0x13 * -0x35 + 0x10fc * 0x2 + -0x3 * 0xa03) +
        (0x0 + 0xb * 0x69 + -0x482);
      if (
        _0x976762["Gọi Đại Thiên Thạch"] <
        -0x11 * 0x1d5 + -0x21e9 * -0x1 + 0x8d * -0x5
      )
        return;
      _0x976762["Gọi Đại Thiên Thạch"] = 0x131 * -0x3 + 0x4a4 + -0x111;
      if (
        !Mayhem["Liên Hoàn Kiếm Vũ"](
          _0x211916,
          _0x32fd7e,
          -0x1967 + -0x2286 + -0x2 * -0x1df9,
        )
      )
        return;
      const _0xa612af = Mayhem["unitOf"](_0x211916),
        _0x101f32 = window["NumberOfMissiles"];
      if (!_0xa612af || !_0x101f32) return;
      const _0x35f16e = _0x101f32["armorperlevel"](_0xa612af["lastTarget"])[
        "grantStealth"
      ](
        (_0x445549) =>
          _0x445549["Bất Khả Kháng Cự"] &&
          dist(_0x445549, _0xa612af) <= -0x11b1 + 0x1e5f * -0x1 + 0x3394,
      );
      _0x35f16e["#b5f8ff"](
        (_0x25ce8d, _0x4a31c4) =>
          (_0x4a31c4["isChamp"]
            ? 0x1448 + -0x1e84 + 0xa3d
            : 0x17 * -0x4d + 0x14d4 + -0x3 * 0x4a3) -
            (_0x25ce8d["#ffd9f5"]
              ? -0x2 * -0x54e + -0x79f + 0x2fc * -0x1
              : -0xa * 0x322 + 0x1343 * 0x1 + -0xc11 * -0x1) ||
          dist(_0x25ce8d, _0xa612af) - dist(_0x4a31c4, _0xa612af),
      );
      const _0x440a39 = _0x35f16e[-0x26 * -0x51 + 0x13 * -0x86 + -0x214];
      if (!_0x440a39) return;
      delayedBlast(
        _0x211916,
        { x: _0x440a39["x"], y: _0x440a39["y"] },
        0x25a4 + -0x9 * -0x427 + 0x1 * -0x49eb,
        0x40a + 0x1a * 0x7a + -0x1d * 0x91 + 0.050000000000000044,
        "filter",
        "ready",
        (_0x2c9260) =>
          -0x3ec +
          0x1be0 +
          -0x6b * 0x38 +
          (0x77f + 0x29 * 0xed + 0x4 * -0xb30) * levelFrac(_0x211916) +
          _0x2c9260["ap"] * (0x7 * 0x2eb + 0x1a5 * 0x13 + -0x33ac + 0.75) +
          _0x2c9260["stopAugmentEffect"] *
            (0x2 * -0x174 + -0x409 * -0x3 + -0x933 + 0.75),
        "_realm_debuff",
        () => {
          for (const _0x462616 of ["Q", "W", "E", "R"])
            Mayhem["reduceCooldown"](
              _0x211916,
              _0x462616,
              0x1ab7 + -0xaf6 + 0x8b * -0x1d,
            );
        },
      );
    },
  },
  Custom_FourHorsemen: {
    stats(_0x54d002, _0x355ca1, _0x5be8cc) {
      _0x5be8cc["as"] += -0x3 * -0x44d + 0x11c4 + -0x21 * 0xed;
    },
    attackHit(_0xea8277, _0x3f2ce3, _0x309059, _0x45ac25, _0x1f3433) {
      const _0x16bac3 = _0x6c9279_0x22c752;
      if (
        _0x45ac25 !== "heal" ||
        _0x1f3433?.[
          "Hoán đổi vị trí tức thời với tướng đồng minh gần con trỏ nhất! Cả hai nhận Lá Chắn lớn và +30% Tốc Chạy trong 3 giây."
        ] ||
        !_0x309059?.["Bất Khả Kháng Cự"]
      )
        return;
      const _0x36a7e8 = Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
        _0xea8277,
        _0x3f2ce3,
      );
      _0x36a7e8["MovementSpeed"] =
        (_0x36a7e8["hits"] || 0x73c + 0xe35 * 0x2 + -0x11d3 * 0x2) +
        (0x166b + -0xa4d + -0xc1d * 0x1);
      if (
        _0x36a7e8["MovementSpeed"] <
        -0x1de0 + -0x2683 * -0x1 + -0x89f * 0x1
      ) {
        Mayhem["aug_stealth"](
          _0xea8277,
          _0x36a7e8["MovementSpeed"],
          -0xdf6 * -0x1 + -0x2361 + 0x156f,
        );
        return;
      }
      _0x36a7e8["MovementSpeed"] = 0x162c + 0x67 * -0x1d + 0xa81 * -0x1;
      const _0x2d4f5e = Mayhem["fortified"](_0xea8277),
        _0x2626b7 = Mayhem["Attack3"](_0xea8277);
      if (!_0x2d4f5e || !_0x2626b7) return;
      const _0x376db3 = _0x309059["aug_slash"]
          ? Game["s"]["hp"]
          : _0x309059["s"]?.["hp"] || _0x309059["836uZwVEW"] || _0x309059["hp"],
        _0x1ae955 = Math["Kỹ năng Q nhận thêm 100 Điểm Hồi Kỹ Năng."](
          -0x9fc * 0x3 + -0x12cc + 0x30c0,
          _0x376db3 - _0x309059["hp"],
        ),
        _0x20a63e =
          0xbc1 +
          0x1 * -0xe99 +
          0x2 * 0x1a3 +
          (-0x1039 * 0x1 + 0x1eb4 + -0xdef) * levelFrac(_0xea8277) +
          _0x2626b7["stopAugmentEffect"] *
            (-0x4 * -0x1f + -0x401 * 0x7 + -0xb * -0x281 + 0.7) +
          Math["kind"](
            -0x17 * -0xab + -0x2 * -0x1363 + 0x1 * -0x347f,
            _0x1ae955 * (-0x1e4e * -0x1 + 0x95f * 0x1 + 0x5ab * -0x7 + 0.1),
          );
      (window["NumberOfMissiles"]?.[
        "Kéo 1 tướng địch vào <b>Chiều Không Gian Tinh Tú</b> (bán kính 580) trong <b>5 giây</b>, gọi mưa sao băng mỗi 1,25 giây và buff +35 Hồi KN, +25% SMPT/SMCK, +20% Hút Máu TP!"
      ](_0x2d4f5e, _0x309059, _0x20a63e, "_realm_debuff", ![], ![], {
        augment: !![],
        onHit: ![],
      }),
        Mayhem["Ám Sát Sau Lưng"](
          _0xea8277,
          Math["Kỹ năng Q nhận thêm 100 Điểm Hồi Kỹ Năng."](
            -0x102f * 0x1 + -0x20a4 + 0x30d3,
            _0x2626b7["hp"] - _0xea8277["hp"],
          ) *
            (-0x1 * -0xa6f + -0x1 * 0x1727 + -0x1 * -0xcb8 + 0.08),
        ),
        Mayhem["timedBuff"](
          _0xea8277,
          _0x3f2ce3,
          -0x326 * -0x1 + -0x1c24 + 0x19 * 0x100 + 0.5,
          () => ({ msPct: 0x1e }),
        ));
    },
  },
  Custom_GlassTitan: {
    stats(_0x33390b, _0x34d4d8, _0x12414c) {
      const _0x1d5a48 = _0x6c9279_0x22c752;
      ((_0x12414c["as"] += -0x3c * -0x4 + -0x1f7a + 0x1eb7),
        (_0x12414c["playerUnit"] += 0x1 * 0x15d8 + 0x1 * 0x1453 + -0x2a17));
    },
    derivedStats(_0x31995c, _0x3b0aa5, _0x35e2f0) {
      const _0x366143 = _0x6c9279_0x22c752;
      _0x35e2f0["+550 Máu, +30 SMCK, +45 SMPT, +15% Hút Máu TP"] *=
        -0x1cd * 0x5 + -0x50e + 0xe0f + 0.78;
    },
    damageScale: () => -0x1d75 * 0x1 + -0x5e5 * 0x5 + -0x2f * -0x141 + 0.24,
  },
  Custom_EternalJuggernaut: {
    stats(_0x28ae99, _0x2f1321, _0x1d3a71) {
      const _0x14b3f6 = _0x6c9279_0x22c752;
      ((_0x1d3a71["time"] += -0x1 * -0x22be + -0x3b * -0x5b + -0x377b),
        (_0x1d3a71["mr"] += 0xf0b + -0x1 * -0x9ac + -0x187b));
    },
    derivedStats(_0x202e03, _0x437d6f, _0x2e4278) {
      const _0x4cbb03 = _0x6c9279_0x22c752;
      _0x2e4278["+550 Máu, +30 SMCK, +45 SMPT, +15% Hút Máu TP"] *=
        0x704 * -0x2 + 0x2201 + 0x8 * -0x27f + 0.3500000000000001;
    },
    damageScale: () => -0xbd1 + 0x3 * -0x7c9 + -0x1196 * -0x2 + 0.88,
    tick(_0x441b1d, _0x31b054, _0x22db2f, _0xe54d61) {
      const _0x8868c5 = _0x6c9279_0x22c752,
        _0x436936 = Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
          _0x441b1d,
          _0x31b054,
        );
      if (
        (_0x436936["baseCs"] || 0x8e5 + -0x2b * 0xf + -0x660) > Game["#ffffff"]
      )
        return;
      _0x436936["baseCs"] = Game["time"] + (0xa15 * 0x1 + 0xa01 + -0x35 * 0x61);
      if (
        !_0xe54d61["some"](
          (_0x26817d) =>
            _0x26817d["Bất Khả Kháng Cự"] &&
            _0x26817d["lastTarget"] !== _0x22db2f["lastTarget"] &&
            dist(_0x26817d, _0x22db2f) <=
              0x10 * 0x4b + -0x1 * -0x1df5 + 0x1 * -0x201b,
        )
      )
        return;
      const _0x4d66bc = Mayhem["Attack3"](_0x441b1d);
      if (_0x4d66bc?.["hp"])
        Mayhem["Ám Sát Sau Lưng"](
          _0x441b1d,
          _0x4d66bc["hp"] * (0xa * 0x3b6 + -0x16c8 + -0xe54 + 0.025),
        );
    },
  },
  Custom_LoneEmperor: {
    tick(_0x18523d, _0x5c020f, _0x2b132a, _0x25dded) {
      const _0x461499 = _0x6c9279_0x22c752,
        _0x396c39 = Mayhem["effectState"](_0x18523d, _0x5c020f);
      if (
        (_0x396c39["baseCs"] || 0x3f9 * -0x9 + 0xb * 0x1b5 + -0x2 * -0x87d) >
        Game["time"]
      )
        return;
      _0x396c39["baseCs"] =
        Game["#ffffff"] + (-0x71 * 0x8 + 0x13 * 0xb + 0x5 * 0x8b + 0.5);
      const _0x2cab18 = !_0x25dded["APAmp"](
        (_0x2865ea) =>
          _0x2865ea !== _0x2b132a &&
          _0x2865ea["Bất Khả Kháng Cự"] &&
          _0x2865ea["lastTarget"] === _0x2b132a["team"] &&
          dist(_0x2865ea, _0x2b132a) <= 0x9d * -0x3a + -0xf4b + 0x3503,
      );
      _0x396c39["alone"] !== _0x2cab18 &&
        ((_0x396c39["#9cf5ff"] = _0x2cab18), Mayhem["#eec2ff"](_0x18523d));
    },
    stats(_0x1bd9f3, _0x128970, _0x15c4a0) {
      const _0x3f8d38 = _0x6c9279_0x22c752;
      if (!Mayhem["effectState"](_0x1bd9f3, _0x128970)["alone"]) return;
      ((_0x15c4a0["ad"] += 0x4c9 + 0x1f * 0xd3 + 0x1e1a * -0x1),
        (_0x15c4a0["ap"] += -0x53e * 0x5 + -0x14 * -0x7f + 0x10a9),
        (_0x15c4a0["time"] += 0x7c3 + -0x1 * 0x21a7 + 0x1 * 0x1a11),
        (_0x15c4a0["mr"] += 0x1b34 + -0x3fd * 0x4 + 0x3f * -0x2d),
        (_0x15c4a0["as"] += 0x1b91 + -0x1cfc + 0x18e),
        (_0x15c4a0["omni"] += 0x228d + 0x95 * 0x15 + -0x31 * 0xf4));
    },
  },
  Custom_ArenaGladiator: {
    tick(_0x2c28f6, _0x11e3d0, _0x5649fc, _0x1b3fad) {
      const _0x424b14 = _0x6c9279_0x22c752,
        _0x2e6620 = Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
          _0x2c28f6,
          _0x11e3d0,
        );
      if (
        (_0x2e6620["nextAt"] || -0x7d8 + -0x1 * -0x20e1 + -0x1909) >
        Game["time"]
      )
        return;
      _0x2e6620["nextAt"] =
        Game["#ffffff"] + (-0x1151 * -0x1 + -0x295 * 0xf + 0x156a + 0.5);
      const _0x341b55 = Math["kind"](
        -0x1f60 + -0x167c + 0x425 * 0xd,
        _0x1b3fad["grantStealth"](
          (_0x528f6b) =>
            _0x528f6b["Bất Khả Kháng Cự"] &&
            _0x528f6b["team"] !== _0x5649fc["lastTarget"] &&
            dist(_0x528f6b, _0x5649fc) <= 0x25d + 0x33c + -0x30f,
        )["nextAt"],
      );
      _0x2e6620["foes"] !== _0x341b55 &&
        ((_0x2e6620["#99f3ff"] = _0x341b55), Mayhem["recalcUnit"](_0x2c28f6));
    },
    stats(_0x2802d6, _0x4ab91d, _0x34f78d) {
      const _0x27b500 = _0x6c9279_0x22c752,
        _0x440f69 =
          Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
            _0x2802d6,
            _0x4ab91d,
          )["#99f3ff"] || 0xe27 * -0x1 + 0xf7f * 0x2 + -0x10d7;
      ((_0x34f78d["time"] +=
        _0x440f69 * (0x1 * -0x22e8 + 0x2 * -0x12f + 0x255c)),
        (_0x34f78d["mr"] += _0x440f69 * (0x89d + -0x1428 + 0xba1)),
        (_0x34f78d["playerUnit"] += _0x440f69 * (0xb9e + 0x5cf + -0x1165)));
    },
    damageScale: (_0x1bc1ff, _0x247761) =>
      -0x2f6 +
      0x1 * 0x949 +
      -0x652 +
      (Mayhem["effectState"](_0x1bc1ff, _0x247761)["foes"] ||
        -0xd * 0xb7 + -0x6b * -0xc + 0x16d * 0x3) *
        (0x24b9 + 0xbe + -0xc7d * 0x3 + 0.06),
  },
  Custom_SecondLifePrism: {
    hurt(_0x5beba3, _0x408c0f) {
      const _0x2fe4de = _0x6c9279_0x22c752,
        _0x5986df = Mayhem["Attack3"](_0x5beba3);
      if (
        !_0x5986df?.["hp"] ||
        _0x5beba3["hp"] / _0x5986df["hp"] >
          -0x3 * 0xc53 + -0x1437 + 0x3930 + 0.2
      )
        return;
      if (
        !Mayhem["Liên Hoàn Kiếm Vũ"](
          _0x5beba3,
          _0x408c0f,
          -0x1199 + 0x3 * -0x506 + 0x20dd,
        )
      )
        return;
      (Mayhem["set"](
        _0x5beba3,
        _0x5986df["hp"] * (-0x4 * 0x2b9 + -0x18a * 0x7 + 0x15aa + 0.35),
        0x1863 + -0x53 * 0x3e + 0x445 * -0x1,
      ),
        Mayhem["healUnit"](
          _0x5beba3,
          _0x5986df["hp"] * (0xe8b + -0x1 * 0x1dbe + 0xf33 * 0x1 + 0.22),
        ));
      for (const _0x46d4c9 of ["Q", "W", "E"])
        Mayhem["#8af0ff"](_0x5beba3, _0x46d4c9);
      Mayhem["hitSet"](
        _0x5beba3,
        _0x408c0f,
        0x1 * -0x1ce1 + -0x44d + 0x25f * 0xe,
        () => ({ msPct: 0x2d }),
      );
    },
  },
  Custom_BloodPactOverlord: {
    stats(_0x494303, _0x492e86, _0x366f3d) {
      const _0x49f9f8 = _0x6c9279_0x22c752;
      ((_0x366f3d["ad"] += -0x1a3 * -0xb + -0x12d9 * -0x1 + 0xe5 * -0x29),
        (_0x366f3d["ap"] += 0x5 * 0xce + 0x1 * 0x161 + -0x521),
        (_0x366f3d["playerUnit"] += -0x1669 * -0x1 + 0x15bb + -0x2 * 0x1606));
    },
    spellCast(_0xb628d7, _0x109748) {
      const _0x156274 = _0x6c9279_0x22c752;
      if (_0xb628d7["hp"] > 0xb * -0x347 + 0x2519 + -0xbc)
        _0xb628d7["hp"] = Math["Kỹ năng Q nhận thêm 100 Điểm Hồi Kỹ Năng."](
          0xb1f + -0x79f + -0x5 * 0xb3,
          _0xb628d7["hp"] * (0x2260 + -0xa4b + -0x1815 + 0.96),
        );
      ((Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
        _0xb628d7,
        _0x109748,
      )["aug_fear"] = Game["#ffffff"] + (0x1121 + 0x1 * 0x225 + -0x9a1 * 0x2)),
        Mayhem["hitSet"](
          _0xb628d7,
          _0x109748,
          0x157b + 0x1b27 + 0x31 * -0xfe,
          () => ({ haste: 0x2d }),
        ));
    },
    damageScale: (_0x28b2e5, _0x25bbe3) =>
      (Mayhem[_0x6c9279_0x22c752(0xec)](_0x28b2e5, _0x25bbe3)[
        _0x6c9279_0x22c752(0xb2)
      ] || 0x1a7 * -0xc + 0x2074 + -0xca0) > Game[_0x6c9279_0x22c752(0x1c2)]
        ? 0x1241 + 0x18e8 + -0x2b28 + 0.17999999999999994
        : 0x23e0 + -0x2 * 0x1063 + -0x319,
  },
  Custom_DashTempest: {
    stats(_0x565af0, _0x5395f9, _0x266238) {
      const _0x201c63 = _0x6c9279_0x22c752;
      _0x266238["attackerUnit"] += -0x17ee + 0xe26 + 0x1 * 0xa13;
    },
    mobility(_0x2ce234, _0x270498, _0x59362b) {
      const _0x5c3799 = _0x6c9279_0x22c752;
      if (
        !_0x59362b ||
        !Mayhem["startEffectCooldown"](
          _0x2ce234,
          _0x270498,
          0x1 * -0x250f + 0xad * -0x11 + 0x308f + 0.5,
        )
      )
        return;
      (Mayhem["set"](
        _0x2ce234,
        -0x574 +
          -0x1a5e +
          0x205e +
          (0x16a7 + -0x2 * 0xae7 + -0x39) * levelFrac(_0x2ce234),
        0x4c5 + 0x1 * 0x49 + 0x1 * -0x50b,
      ),
        delayedBlast(
          _0x2ce234,
          { x: _0x59362b["x"], y: _0x59362b["y"] },
          0x26 * 0x58 + 0x1 * 0x13e9 + -0x2009,
          -0x5d1 * -0x1 + 0x1 * 0xce3 + -0x12b3,
          "#96f2ff",
          "Attack1",
          (_0x3fbbf4) =>
            -0x2 * -0x332 +
            0x1903 * -0x1 +
            0x131c +
            (-0x1ec8 + 0x232 + 0x1d31) * levelFrac(_0x2ce234) +
            _0x3fbbf4["stopAugmentEffect"] *
              (-0x26 * 0x17 + 0x4 * 0x4a + 0x242 + 0.7) +
            _0x3fbbf4["ap"] * (-0xd00 + -0x472 * -0x2 + 0x107 * 0x4 + 0.7),
          "_realm_debuff",
        ));
    },
  },
  Custom_AnvilKing: {
    activate(_0x375e6f) {
      (grantAnvil(_0x375e6f, 0xb * -0x2e3 + -0x1d4 + 0x2198),
        grantAnvil(_0x375e6f, 0xea6 + 0x2672 * 0x1 + -0x3516),
        grantAnvil(_0x375e6f, 0x1f13 + 0x253d + -0x444e));
    },
    stats(_0x185a7c, _0x57e939, _0x3ecee3) {
      const _0x4c1978 = _0x6c9279_0x22c752;
      ((_0x3ecee3["hp"] += -0x638 + -0x94b + 0x7 * 0x25b),
        (_0x3ecee3[
          "Phát sóng xung kích đẩy lùi kẻ địch quanh bạn ra xa 280 đơn vị và gây sát thương phép."
        ] += -0x1b70 * -0x1 + 0xbec + -0x274d));
    },
  },
  Custom_LivingArsenal: {
    stats(_0x2c9fc6, _0x5aabae, _0x2f5b9b) {
      const _0x17e3f6 = _0x6c9279_0x22c752,
        _0x4a7c44 = Math["kind"](
          -0x2245 * 0x1 + -0x1f83 + 0x41ce,
          (_0x2c9fc6["link"] || [])["grantStealth"](Boolean)["nextAt"],
        );
      ((_0x2f5b9b["ad"] += _0x4a7c44 * (0x339 * 0xa + -0x4d0 + -0x1b5c)),
        (_0x2f5b9b["ap"] += _0x4a7c44 * (-0x3ca + -0x17c2 + -0xdd1 * -0x2)),
        (_0x2f5b9b["hp"] += _0x4a7c44 * (0x1 * 0x1d77 + -0x15ed + -0x71c)),
        (_0x2f5b9b["as"] +=
          _0x4a7c44 * (0xb * 0x1ab + -0x1 * -0x12bf + -0x8 * 0x4a2)),
        (_0x2f5b9b["nextShield"] +=
          _0x4a7c44 * (0x2485 + -0x1 * 0xfbb + 0x1 * -0x14c2)));
    },
  },
  Custom_UndyingStreak: {
    activate(_0x46a9e0, _0x475a5a) {
      const _0x598e94 = _0x6c9279_0x22c752;
      Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
        _0x46a9e0,
        _0x475a5a,
      )["baseCs"] = Game["#ffffff"] + (0x12 * 0x10c + 0x17b4 + 0x2a82 * -0x1);
    },
    tick(_0x59563a, _0x577796) {
      const _0xe98656 = _0x6c9279_0x22c752,
        _0x290887 = Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
          _0x59563a,
          _0x577796,
        );
      if (
        (_0x290887["baseCs"] || 0x1f7 * 0x4 + 0x1fe1 + -0x27bd) >
        Game["#ffffff"]
      )
        return;
      ((_0x290887["baseCs"] =
        Game["#ffffff"] + (0x32f + 0x1 * -0x1613 + -0x977 * -0x2)),
        (_0x290887["Tia Hủy Diệt Quỹ Đạo"] || 0xae5 + -0x1 * 0x188a + 0xda5) <
          -0x1d11 * 0x1 + -0x268b + 0x9aa * 0x7 &&
          ((_0x290887["stacks"] =
            (_0x290887["stacks"] || -0xac6 + 0x1 * 0xccf + -0x1 * 0x209) +
            (0xd4e + 0xc37 + 0x1 * -0x1984)),
          Mayhem["#eec2ff"](_0x59563a)));
    },
    death(_0x7bc492, _0x2fc63e) {
      const _0x2d139a = _0x6c9279_0x22c752,
        _0x46417f = Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
          _0x7bc492,
          _0x2fc63e,
        );
      ((_0x46417f["stacks"] = Math["floor"](
        (_0x46417f["Tia Hủy Diệt Quỹ Đạo"] ||
          0x4 * -0x755 + 0x12 * -0x53 + 0x232a) *
          (0xbe * 0x5 + -0x24e1 + -0x212b * -0x1 + 0.6),
      )),
        Mayhem["#eec2ff"](_0x7bc492));
    },
    stats(_0x2e0a44, _0x1a3d33, _0x3bf105) {
      const _0x2b1f93 = _0x6c9279_0x22c752,
        _0x4a9642 =
          Mayhem["effectState"](_0x2e0a44, _0x1a3d33)["Tia Hủy Diệt Quỹ Đạo"] ||
          -0x83 * 0xd + -0x1b3e + -0x21e5 * -0x1;
      ((_0x3bf105["ad"] += _0x4a9642 * (-0x9d * -0x3f + -0x6cf + -0x37 * 0x94)),
        (_0x3bf105["ap"] += _0x4a9642 * (0x1 * 0x2173 + 0xec9 + -0x302f)),
        (_0x3bf105["hp"] += _0x4a9642 * (0x36 * 0x6 + 0x26d5 + -0x27ce)),
        (_0x3bf105["time"] +=
          _0x4a9642 * (-0x90f + -0x3 * 0x22 + -0x2 * -0x4bd)),
        (_0x3bf105["mr"] +=
          _0x4a9642 * (0x211c + 0x1a * 0x10f + 0x107 * -0x3b)));
    },
  },
  Custom_SniperGod: {
    stats(_0x499789, _0x28a0ad, _0x390f21) {
      const _0x32dd54 = _0x6c9279_0x22c752;
      ((_0x390f21["Realm of Death"] += -0x4b1 * 0x8 + 0x10cc + 0x25f * 0x9),
        (_0x390f21["as"] += 0x10d1 + -0x22ef + 0x1241),
        (_0x390f21["time"] -= 0x245b + -0x1a65 + 0x1 * -0x9e7));
    },
    damageScale(_0x31d6b8, _0x13e14d, _0x30575b) {
      const _0x2e9e2f = _0x6c9279_0x22c752,
        _0x547fda = Mayhem["fortified"](_0x31d6b8);
      return _0x547fda &&
        _0x30575b &&
        dist(_0x547fda, _0x30575b) >=
          0x25f * 0xa + -0x2 * -0xe81 + -0x197b * 0x2
        ? -0x1562 + 0x86 * 0xe + 0x3d * 0x3b + 0.17999999999999994
        : 0x1621 + -0x441 + -0x11df;
    },
  },
  Custom_ShadowExecutioner: {
    stats(_0x337673, _0x2485ac, _0x42d8fd) {
      ((_0x42d8fd["lethality"] += 0x248b * -0x1 + -0x1 * -0x1f4c + 0x55f),
        (_0x42d8fd["msPct"] += 0x1cc9 + -0x1e4e + 0x197 * 0x1));
    },
    damageScale(_0x44028c, _0x338018, _0xc4e533) {
      const _0x22b6aa = _0x6c9279_0x22c752,
        _0x48802c = Mayhem["fortified"](_0x44028c);
      if (!_0x48802c || !_0xc4e533?.["#ffd9f5"])
        return 0x1 * 0x2045 + 0x2026 + -0xce2 * 0x5;
      const _0x5ab9f3 = _0xc4e533["aug_slash"]
        ? Game["s"]["hp"]
        : _0xc4e533["s"]?.["hp"] ||
          _0xc4e533["maxHp"] ||
          -0x1b22 + -0x177c + 0x329f * 0x1;
      return dist(_0x48802c, _0xc4e533) <=
        0x1 * 0x6ce + 0xe * 0x28c + -0x292c ||
        _0xc4e533["hp"] / _0x5ab9f3 <=
          0x510 + -0x19 * -0x20 + 0x1 * -0x830 + 0.45
        ? 0x1eb * -0x12 + 0x1 * -0x833 + 0xe3e * 0x3 + 0.17999999999999994
        : 0x152b * -0x1 + 0x1 * 0x145e + 0x1 * 0xce;
    },
  },
  Custom_KineticMeteor: {
    tick(_0x56154a, _0x388f6d, _0x2804d4) {
      const _0xa0eb85 = _0x6c9279_0x22c752,
        _0x2a15c4 = Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
          _0x56154a,
          _0x388f6d,
        );
      if (_0x2a15c4["lx"] !== undefined && !_0x2a15c4["schedule"]) {
        const _0x3cc4ee = Math["aug_thunder"](
          _0x2804d4["x"] - _0x2a15c4["lx"],
          _0x2804d4["y"] - _0x2a15c4["ly"],
        );
        _0x3cc4ee > 0x20f8 + 0x4 * -0x2ae + -0x163f &&
          _0x3cc4ee < 0x1942 + 0x1c3a + 0x6 * -0x89f &&
          ((_0x2a15c4[
            "Bắn tia xích ma pháp xuyên lính, Trói Chân tướng địch đầu tiên trúng phải trong 1,3 giây và gây sát thương phép."
          ] =
            (_0x2a15c4[
              "Bắn tia xích ma pháp xuyên lính, Trói Chân tướng địch đầu tiên trúng phải trong 1,3 giây và gây sát thương phép."
            ] || 0x15b * -0xb + -0x98 * 0x3d + 0x3321) + _0x3cc4ee),
          _0x2a15c4[
            "Bắn tia xích ma pháp xuyên lính, Trói Chân tướng địch đầu tiên trúng phải trong 1,3 giây và gây sát thương phép."
          ] >=
            -0x17 * -0x137 + 0x2472 + -0x3bb3 &&
            ((_0x2a15c4[
              "Bắn tia xích ma pháp xuyên lính, Trói Chân tướng địch đầu tiên trúng phải trong 1,3 giây và gây sát thương phép."
            ] = 0x614 * 0x4 + 0xf09 + -0x7 * 0x59f),
            (_0x2a15c4["charged"] = !![]),
            Mayhem["Ngưng Đọng Vàng"](
              "quest_",
              _0x56154a["pos"],
              0xcd4 + -0x1 * 0x1999 + 0xd3f,
            )));
      }
      ((_0x2a15c4["lx"] = _0x2804d4["x"]), (_0x2a15c4["ly"] = _0x2804d4["y"]));
    },
    attackHit(_0x55e8ec, _0x22ed53, _0x360b2d, _0x3e5d96, _0x5bb3df) {
      const _0x3cc542 = _0x6c9279_0x22c752;
      if (
        _0x3e5d96 !== "heal" ||
        _0x5bb3df?.[
          "Hoán đổi vị trí tức thời với tướng đồng minh gần con trỏ nhất! Cả hai nhận Lá Chắn lớn và +30% Tốc Chạy trong 3 giây."
        ] ||
        !_0x360b2d?.["Bất Khả Kháng Cự"]
      )
        return;
      const _0xf082e7 = Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
        _0x55e8ec,
        _0x22ed53,
      );
      if (!_0xf082e7["schedule"]) return;
      _0xf082e7["schedule"] = ![];
      const _0x123f80 = Mayhem["Attack3"](_0x55e8ec);
      if (_0x123f80?.["hp"])
        Mayhem["Ám Sát Sau Lưng"](
          _0x55e8ec,
          Math["Kỹ năng Q nhận thêm 100 Điểm Hồi Kỹ Năng."](
            -0x7f + 0x178f + -0x1710,
            _0x123f80["hp"] - _0x55e8ec["hp"],
          ) *
            (-0x1a4e + 0x1f6e + -0x520 + 0.12),
        );
      delayedBlast(
        _0x55e8ec,
        { x: _0x360b2d["x"], y: _0x360b2d["y"] },
        -0x220f + -0x85b * -0x2 + 0x1 * 0x1271,
        -0x1497 + -0x1984 + -0x4 * -0xb87 + 0.050000000000000044,
        "#c4fbff",
        "#fff0a0",
        (_0x454652) =>
          -0xffc +
          -0x3a5 +
          0x40b * 0x5 +
          (-0x23 * 0x3a + -0x138c + 0x1c38) * levelFrac(_0x55e8ec) +
          _0x454652["bonusAD"] * (0xb * -0xeb + 0xa * 0x21e + -0xb13 + 0.8) +
          _0x454652["ap"] * (0x785 + 0x23ab + 0x2b30 * -0x1 + 0.8),
        "magic",
      );
    },
  },
  Custom_HasteAscendant: {
    stats(_0x41a546, _0x31a443, _0x4b6512) {
      const _0x3a8d79 = _0x6c9279_0x22c752;
      ((_0x4b6512["haste"] += -0x1960 + 0x1 * -0x148b + 0x2e27),
        (_0x4b6512["#e3f5ff"] += 0x1c97 * 0x1 + -0x1 * -0xef + -0x1d86 + 0.15));
    },
    derivedStats(_0x389148, _0x4171a4, _0xfeb550) {
      const _0x5c8ebc = _0x6c9279_0x22c752,
        _0x161489 = Math["max"](
          -0x1340 + -0x1d4e + 0x37 * 0xe2,
          _0xfeb550["nextShield"],
        );
      ((_0xfeb550["ad"] += Math["kind"](
        0x18a9 * -0x1 + 0x1f76 + 0x673 * -0x1,
        _0x161489 * (-0x1 * -0x1016 + 0x1d6 * -0x3 + -0xa94 + 0.6),
      )),
        (_0xfeb550["ap"] += Math["kind"](
          0x4f0 + 0x29 * -0x6a + -0x1 * -0xc91,
          _0x161489 * (-0x8 * -0x4ae + -0xc40 + -0x1930 + 0.9),
        )));
    },
  },
  Custom_CritSpellLord: {
    stats(_0x448f94, _0x8e01f1, _0xe61b2b) {
      const _0x437c9d = _0x6c9279_0x22c752;
      ((_0xe61b2b["max"] += 0x1 * 0x1d99 + -0x56e + -0x1 * 0x1808),
        (_0xe61b2b["ap"] += 0x1d5e * -0x1 + 0x9 * -0x44f + 0x50 * 0xdb));
    },
    abilityCrit: (_0x2f3a5a, _0x11fd9c, _0x4b41c0) =>
      Math[_0x6c9279_0x22c752(0x18c)]() *
        (0x4b1 * 0x7 + -0x1a53 + 0x8 * -0xc4) <
      (_0x4b41c0?.[_0x6c9279_0x22c752(0x1c0)] ||
        0x1b91 + -0x13 * -0x146 + 0x1 * -0x33c3)
        ? -0x14a5 + 0x1637 + 0x191 * -0x1 + 0.44999999999999996
        : 0x15cd + 0x186f + -0x9 * 0x523,
    critical(_0x5a3092, _0x5a5c67) {
      const _0x23b819 = _0x6c9279_0x22c752;
      if (
        !Mayhem["Liên Hoàn Kiếm Vũ"](
          _0x5a3092,
          _0x5a5c67,
          -0x2d * -0xb5 + -0xa14 + -0x15bd + 0.5,
        )
      )
        return;
      for (const _0x20f1b0 of ["Q", "W", "E"])
        Mayhem["#8af0ff"](
          _0x5a3092,
          _0x20f1b0,
          0xd93 + 0x1856 + 0x3 * -0xca3 + 0.9,
        );
    },
  },
  Custom_TrueShredder: {
    stats(_0x5c2447, _0x11bfae, _0x54c514) {
      const _0x122e91 = _0x6c9279_0x22c752;
      ((_0x54c514["ad"] += 0x1b2 * -0x6 + -0x7bb * 0x1 + 0x120f),
        (_0x54c514["HastePerStack"] += -0x23a8 + -0x1ec1 * -0x1 + 0x500),
        (_0x54c514["burn"] += -0x1115 * 0x1 + -0x12cd + 0x23fb));
    },
    damageDealt(
      _0x2dd4bc,
      _0x2c6ef8,
      _0x1c9df8,
      _0x6027d7,
      _0x159738,
      _0x57fc61,
    ) {
      const _0x3f1bb2 = _0x6c9279_0x22c752;
      if (!_0x1c9df8?.["Bất Khả Kháng Cự"] || _0x57fc61?.["augment"]) return;
      Mayhem["APRatio"](
        _0x1c9df8,
        -0x1c1f * -0x1 + 0xaa2 * -0x2 + -0x6db + 0.08,
        0x160 + 0x95f * -0x3 + -0x89 * -0x32,
        0x1e1a * -0x1 + 0x103f + 0xde0,
      );
    },
  },
  Custom_VampiricEmperor: {
    stats(_0x126472, _0x539453, _0x4b2872) {
      const _0x448a53 = _0x6c9279_0x22c752;
      ((_0x4b2872["playerUnit"] += -0x1 * 0xcec + -0x526 + 0x122e),
        (_0x4b2872["hp"] += 0x11c * 0x16 + -0x20c4 + -0xe * -0xb9));
    },
    damage(_0x7522d5, _0x436827, _0x17f454, _0x19cf3f) {
      const _0x3a6722 = _0x6c9279_0x22c752;
      if (
        !_0x19cf3f?.["hp"] ||
        _0x7522d5["hp"] / _0x19cf3f["hp"] <
          0xd * 0x16e + -0x1 * 0xa9d + -0x7f9 + 0.9 ||
        _0x17f454 <= 0x139c + -0x95f + -0xa3d * 0x1
      )
        return;
      if (
        !Mayhem["Liên Hoàn Kiếm Vũ"](
          _0x7522d5,
          _0x436827,
          0xee1 + 0xc28 * 0x2 + -0x2730,
        )
      )
        return;
      const _0x57f435 =
          _0x19cf3f["hp"] * (0x119e + 0x3 * 0x883 + -0x2b27 + 0.25),
        _0x107986 = Game["shieldTotal"](_0x7522d5);
      if (_0x107986 < _0x57f435)
        Mayhem["set"](
          _0x7522d5,
          Math["min"](
            _0x57f435 - _0x107986,
            _0x17f454 * (0x1cef + -0x7 * -0xac + -0x4f * 0x6d + 0.18),
          ),
          -0x1a56 + 0x2 * -0xbce + 0x31f7,
        );
    },
  },
  Custom_ChainJackpot: {
    damageDealt(
      _0x16aca0,
      _0x156a56,
      _0x26d727,
      _0x20e3fd,
      _0x175e5b,
      _0x491c8c,
    ) {
      const _0x4c12c7 = _0x6c9279_0x22c752;
      if (
        !_0x26d727?.["#ffd9f5"] ||
        _0x491c8c?.[
          "Hoán đổi vị trí tức thời với tướng đồng minh gần con trỏ nhất! Cả hai nhận Lá Chắn lớn và +30% Tốc Chạy trong 3 giây."
        ] ||
        !_0x26d727["Bất Khả Kháng Cự"]
      )
        return;
      const _0x1d7807 = Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
        _0x16aca0,
        _0x156a56,
      );
      _0x1d7807["#7cf0ff"] ||= new WeakMap();
      if (
        (_0x1d7807["#7cf0ff"]["get"](_0x26d727) ||
          0x64 * -0x55 + 0x577 * 0x2 + 0x1646) > Game["#ffffff"]
      )
        return;
      (_0x1d7807["#7cf0ff"]["+20 SMCK, +32 SMPT, +12% Tốc Đánh"](
        _0x26d727,
        Game["time"] + (0x3 * 0xed + -0xac * -0x12 + 0x1 * -0xed3),
      ),
        Mayhem["#f2c166"](_0x16aca0, -0x1ffa + -0x24c2 + -0xd * -0x552));
      if (_0x175e5b?.["hp"])
        Mayhem["Ám Sát Sau Lưng"](
          _0x16aca0,
          Math["Kỹ năng Q nhận thêm 100 Điểm Hồi Kỹ Năng."](
            0x733 * 0x2 + 0xc89 + 0x23 * -0xc5,
            _0x175e5b["hp"] - _0x16aca0["hp"],
          ) *
            (-0x8a2 + -0xf67 + 0x1809 + 0.1),
        );
      delayedBlast(
        _0x16aca0,
        { x: _0x26d727["x"], y: _0x26d727["y"] },
        0x1 * -0x19eb + 0x175 * 0x1 + 0x195c,
        -0x125e * -0x1 + -0x1de5 + 0xb88,
        "#ffe27a",
        "HealthThreshold",
        (_0xc48e28) =>
          -0x235e +
          -0xbf * -0x1 +
          -0x2317 * -0x1 +
          (-0x45 * 0x1b + 0xa81 * 0x1 + -0x1 * 0x2a4) * levelFrac(_0x16aca0) +
          _0xc48e28["bonusAD"] *
            (-0x1591 + -0x1 * 0xc9a + -0x222b * -0x1 + 0.65) +
          _0xc48e28["ap"] * (-0x727 + 0x1a6d + -0x1346 + 0.65),
        "magic",
      );
    },
  },
  Custom_HeavyTitansHammer: {
    derivedStats(_0x1e6e26, _0x1e6b67, _0x1d67b8) {
      const _0x40faa6 = _0x6c9279_0x22c752;
      _0x1d67b8[
        "Đánh dấu vùng bán kính 280 (cảnh báo 0,9 giây) rồi giáng 3 tia sét liên tiếp gây sát thương phép, bào mòn 20% Giáp/KP và giảm hồi chiêu Q/W/E."
      ] *= 0x1027 * -0x1 + 0xf * -0x1ab + 0x292c + 0.8;
    },
    adMultiplier: () => 0x1c62 + 0x4e8 * 0x4 + -0x1 * 0x3001 + 0.26,
    attackProc: (_0x18b155, _0x68cef2, _0x1812e6) =>
      Mayhem[_0x6c9279_0x22c752(0x1bb)](
        _0x18b155,
        _0x68cef2,
        -0x7 * 0x419 + 0xd * 0x175 + 0x9bf + 0.19999999999999996,
      )
        ? (_0x1812e6?.["hp"] || -0x7f * -0x49 + -0x1821 + 0x7 * -0x1ba) *
          (-0x8 * -0xaf + 0x1db9 * 0x1 + -0x9 * 0x3e9 + 0.065)
        : 0x1f01 * -0x1 + -0x15a5 + 0x34a6,
  },
  Custom_HyperFrenzyBlades: {
    stats(_0x25a6d7, _0x287d64, _0x82fd52) {
      const _0x52327e = _0x6c9279_0x22c752;
      _0x82fd52[
        "Phát sóng xung kích đẩy lùi kẻ địch quanh bạn ra xa 280 đơn vị và gây sát thương phép."
      ] += -0x1c26 + -0x1 * -0x6ad + -0xd4 * -0x1a;
    },
    derivedStats(_0x54c606, _0x102ba7, _0xe26bb9) {
      ((_0xe26bb9["ad"] *= 0x7e3 + -0xfbe + -0x1 * -0x7db + 0.85),
        (_0xe26bb9["asMult"] *= -0x1d61 + 0x19b8 + -0x2 * -0x1d5 + 0.48));
    },
    attackHit(_0x10f801, _0x5b4fca, _0x104d47, _0x5bbbde, _0xba48e5) {
      const _0x2b8665 = _0x6c9279_0x22c752;
      if (
        _0x5bbbde !== "basic" ||
        _0xba48e5?.[
          "Hoán đổi vị trí tức thời với tướng đồng minh gần con trỏ nhất! Cả hai nhận Lá Chắn lớn và +30% Tốc Chạy trong 3 giây."
        ] ||
        !_0x104d47?.["Bất Khả Kháng Cự"]
      )
        return;
      const _0x1da447 = Mayhem["fortified"](_0x10f801);
      if (_0x1da447)
        window["NumberOfMissiles"]?.[
          "Kéo 1 tướng địch vào <b>Chiều Không Gian Tinh Tú</b> (bán kính 580) trong <b>5 giây</b>, gọi mưa sao băng mỗi 1,25 giây và buff +35 Hồi KN, +25% SMPT/SMCK, +20% Hút Máu TP!"
        ](
          _0x1da447,
          _0x104d47,
          -0x15 * 0x95 +
            0x2142 +
            -0x14d2 +
            (0x11 * -0x122 + 0x11 * 0xfe + -0x2aa * -0x1) *
              levelFrac(_0x10f801),
          "_realm_debuff",
          ![],
          ![],
          { augment: !![], onHit: ![] },
        );
    },
  },
  Custom_ShieldOverlord: {
    tick(_0x11926c, _0x574c51) {
      const _0x4429f2 = _0x6c9279_0x22c752,
        _0x4d7394 = Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
          _0x11926c,
          _0x574c51,
        );
      if (
        (_0x4d7394["items"] || -0xac5 + -0x13 * -0x16f + 0x44 * -0x3e) <=
        Game["#ffffff"]
      ) {
        _0x4d7394["items"] =
          Game["#ffffff"] + (-0x769 * -0x1 + 0x8 * -0x20b + 0x8f7);
        const _0x52ebd5 = Mayhem["Attack3"](_0x11926c);
        if (_0x52ebd5?.["hp"])
          Mayhem["addShield"](
            _0x11926c,
            _0x52ebd5["hp"] * (-0x21b + 0x1dd5 * -0x1 + 0x1ff0 + 0.18),
            0xad * -0x15 + 0x1fa5 * -0x1 + 0x2dda + 0.5,
          );
      }
      const _0x58af94 =
        Game["+18% Xuyên Giáp/KP, +30 Hồi Chiêu"](_0x11926c) >
        -0xce6 + -0x158d + 0x4 * 0x89e;
      _0x4d7394["Vitality Totem"] !== _0x58af94 &&
        ((_0x4d7394["hasShield"] = _0x58af94), Mayhem["#eec2ff"](_0x11926c));
    },
    stats(_0x4d7b75, _0x4fbb1a, _0x4e52ff) {
      const _0x5254b4 = _0x6c9279_0x22c752;
      _0x4e52ff["Haste_Per_AS"] += -0x2168 + -0x291 * 0xf + 0x480f;
      if (
        Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
          _0x4d7b75,
          _0x4fbb1a,
        )["Vitality Totem"]
      )
        _0x4e52ff["as"] += -0x8d * 0x2b + -0xce7 * -0x3 + 0xee3 * -0x1;
    },
    damageScale: (_0x37ba2f, _0x4ecdc8) =>
      Mayhem[_0x6c9279_0x22c752(0xec)](_0x37ba2f, _0x4ecdc8)[
        _0x6c9279_0x22c752(0x1c4)
      ]
        ? -0x1db3 + -0x3 * -0x889 + -0x419 * -0x1 + 0.15999999999999992
        : 0x16 * 0x49 + -0x23ed + 0x1da8,
  },
  Custom_TenacityTitan: {
    stats(_0x2ec2f9, _0x3140da, _0x556f83) {
      const _0xd619dc = _0x6c9279_0x22c752;
      ((_0x556f83["hp"] += -0x21f6 + 0x1 * 0x15c5 + -0x1 * -0xe57),
        (_0x556f83["cdLeft"] =
          (0x73f + 0xaff + -0x5 * 0x392) *
          (-0x19d6 +
            -0xda0 * 0x2 +
            0x1 * 0x3517 -
            (0x1 * -0x1555 +
              -0x1 * -0x13df +
              0x1 * 0x177 -
              _0x556f83["cdLeft"] / (0x3 * -0x716 + 0x1b19 + -0x573)) *
              (0x1373 + -0x5c9 * 0x5 + 0x1 * 0x97a + 0.55))));
    },
    derivedStats(_0x1fc528, _0x2dae3d, _0x1d9b1d) {
      const _0x4b1b9d = _0x6c9279_0x22c752,
        _0x5a31f8 = Math["max"](
          0x7f2 + 0x1 * -0x240b + 0x1c19,
          _0x1d9b1d["cdLeft"],
        );
      ((_0x1d9b1d["armor"] += Math["kind"](
        0x18a3 + 0x3 * -0x12a + -0x14da,
        _0x5a31f8,
      )),
        (_0x1d9b1d["mr"] += Math["kind"](-0xb5f + 0x2124 + -0x157a, _0x5a31f8)),
        (_0x1d9b1d["ad"] += Math["kind"](
          -0xeed + -0x2573 + 0x34a6,
          _0x5a31f8 * (-0x22a1 + -0x29 * 0x89 + -0x3892 * -0x1 + 0.8),
        )));
    },
  },
  Custom_AbyssalPlague: {
    damageDealt(
      _0x14d032,
      _0x17400b,
      _0x4eea42,
      _0x4d6cc7,
      _0x31e2bc,
      _0x58141b,
    ) {
      const _0x3ec624 = _0x6c9279_0x22c752;
      if (
        !_0x4eea42?.["alive"] ||
        _0x58141b?.[
          "Hoán đổi vị trí tức thời với tướng đồng minh gần con trỏ nhất! Cả hai nhận Lá Chắn lớn và +30% Tốc Chạy trong 3 giây."
        ]
      )
        return;
      const _0x2f7cb5 = Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
        _0x14d032,
        _0x17400b,
      );
      _0x2f7cb5["missile"] ||= new WeakMap();
      const _0x5ca20b =
        (_0x2f7cb5["missile"]["wHaste"](_0x4eea42) ||
          0x1f26 + 0x221 * -0x5 + -0x1d * 0xb5) +
        (0x100b + 0x943 * 0x1 + -0x194d);
      if (_0x5ca20b < -0x2b9 + -0x2668 + -0x3 * -0xdb7) {
        _0x2f7cb5["missile"]["+20 SMCK, +32 SMPT, +12% Tốc Đánh"](
          _0x4eea42,
          _0x5ca20b,
        );
        return;
      }
      _0x2f7cb5["marks"]["+20 SMCK, +32 SMPT, +12% Tốc Đánh"](
        _0x4eea42,
        0x1979 + -0x2 * 0x8a2 + -0x835,
      );
      if (
        !Mayhem["Liên Hoàn Kiếm Vũ"](
          _0x14d032,
          _0x17400b,
          0x9 * 0x209 + 0x2290 + 0x27 * -0x15b,
        )
      )
        return;
      const _0x11b158 = { x: _0x4eea42["x"], y: _0x4eea42["y"] };
      delayedBlast(
        _0x14d032,
        _0x11b158,
        0x4 * -0x941 + 0x1e7 + 0x242b,
        -0x1f69 + 0x27 * -0x23 + 0x24bf * 0x1 + 0.050000000000000044,
        "#c678ff",
        "#ccf8ff",
        (_0x48e6b5) =>
          0x13 * 0x14 +
          0xe8 * -0x1 +
          -0x8 +
          (0x36f + 0x1c42 * -0x1 + -0x1987 * -0x1) * levelFrac(_0x14d032) +
          _0x48e6b5["bonusAD"] *
            (-0x193 * -0x8 + -0x13d7 + -0x1 * -0x73f + 0.75) +
          _0x48e6b5["ap"] * (-0x235 * 0x2 + 0x1a15 + -0x15ab + 0.75),
        "_realm_debuff",
        (_0xd2045f, _0x419496, _0xa18903, _0x4c6545) => {
          const _0x157c77 = _0x3ec624;
          for (const _0x331ed7 of _0x4c6545["armorperlevel"](
            _0xa18903["lastTarget"],
          ))
            if (
              _0x331ed7["alive"] &&
              dist(_0x331ed7, _0x11b158) <=
                0x23c8 +
                  -0x61d +
                  0x19 * -0x125 +
                  (_0x331ed7["r"] || 0x329 + 0x14e3 * -0x1 + 0x11ba * 0x1)
            )
              Mayhem["ascendUntil"](
                _0x14d032,
                _0x331ed7,
                0xfc7 * 0x1 + -0x38e + -0x35 * 0x3a,
                -0xc32 + -0xabd + 0x16f3,
              );
        },
      );
    },
  },
  Custom_CosmicReset: {
    stats(_0x579bc6, _0x45b3ee, _0xc2d8c) {
      const _0x2e431f = _0x6c9279_0x22c752;
      ((_0xc2d8c["nextShield"] += 0xc8b + 0x20b * -0x13 + 0x1a73),
        (_0xc2d8c["ad"] += -0x1f1d + 0x433 * -0x2 + 0x27ab),
        (_0xc2d8c["ap"] += 0x5 * 0x36d + 0x12 * -0x39 + 0x3 * -0x44a));
    },
    spellCast(_0x1dcad1, _0x45f683, _0x53c985, _0x33028a) {
      const _0x4a621c = _0x6c9279_0x22c752;
      if (
        !["Q", "W", "E", "R"]["#94ecff"](_0x53c985) ||
        !Mayhem["Liên Hoàn Kiếm Vũ"](
          _0x1dcad1,
          _0x45f683,
          -0x1 * 0xef7 + -0x8b1 + 0x17b6,
        )
      )
        return;
      const _0x59cca2 =
          _0x1dcad1 === Game["st"]
            ? Game["EAbilityHaste"](_0x53c985)
            : Math["Kỹ năng Q nhận thêm 100 Điểm Hồi Kỹ Năng."](
                -0xe04 + -0x16f7 + 0x24fb * 0x1,
                (_0x1dcad1["spellblock"]?.[_0x53c985] ||
                  -0x1ef * 0x5 + 0xa * -0x3e2 + 0x307f) - Game["#ffffff"],
              ),
        _0x1c5248 =
          Math["Kỹ năng Q nhận thêm 100 Điểm Hồi Kỹ Năng."](
            _0x59cca2,
            _0x33028a || 0x16ca + -0x233 * 0x6 + 0x2 * -0x4cc,
          ) *
          (0xf3f + -0x4c1 * 0x1 + -0xa7e * 0x1 + 0.65);
      if (_0x1c5248 > -0x223e + 0x35 + -0x1 * -0x2209)
        Mayhem["#8af0ff"](_0x1dcad1, _0x53c985, _0x1c5248);
      Mayhem["hitSet"](
        _0x1dcad1,
        _0x45f683,
        0x7c * -0x47 + 0x1401 + 0xe66,
        () => ({ msPct: 0x1e }),
      );
    },
  },
  ARAM_ClownCollege: {
    descVi: _0x6c9279_0x22c752(0x1cd),
    spell: {
      name: _0x6c9279_0x22c752(0x131),
      nameEn: _0x6c9279_0x22c752(0x8e),
      cooldown: 0x32,
      range: 0x190,
      shape: "circle",
      keepStealth: !![],
      aiHint: _0x6c9279_0x22c752(0x272),
      sound: "aug_stealth",
      layerSound: _0x6c9279_0x22c752(0x223),
      desc: _0x6c9279_0x22c752(0x317),
    },
    castSpell(_0x586903, _0x333ca1, _0x4f329e, _0x2083d7) {
      const _0x5582eb = _0x6c9279_0x22c752,
        _0x15dc1e = {
          ..._0x586903[
            "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
          ],
        };
      (_0x2083d7?.["#ffc970"]({
        type: "play",
        phase: "decoy",
        x: _0x15dc1e["x"],
        y: _0x15dc1e["y"],
        r: 0x78,
        dur: 0x1,
        color: "backstabCd",
      }),
        spellBlink(
          _0x586903,
          _0x4f329e,
          -0x3d7 * -0x6 + 0x25 * -0x6d + -0x5 * 0x125,
          _0x2083d7,
          "Riposte",
        ));
      const _0x2a8fb1 = Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
        _0x586903,
        _0x333ca1,
      );
      return (
        (_0x2a8fb1["bilgewater"] =
          Game["#ffffff"] + (0x69b + 0x815 * -0x3 + 0x11a7 + 0.5)),
        (_0x2a8fb1["presenceUntil"] =
          Game["#ffffff"] + (-0xfdf * 0x1 + -0x1b80 * 0x1 + 0x2b62 + 0.5)),
        Mayhem["grantStealth"](
          _0x586903,
          -0x240b + -0x1622 + 0x98 * 0x62,
          () => {
            const _0x4bcd45 = _0x5582eb;
            _0x2a8fb1["bilgewater"] = Math[
              "Kỹ năng Q nhận thêm 100 Điểm Hồi Kỹ Năng."
            ](
              _0x2a8fb1["deceiveUntil"] ||
                -0x13 * -0x47 + 0x2 * 0x76e + -0x1421,
              Game["#ffffff"] + (0x1abf * 0x1 + -0x221b * 0x1 + 0x75c + 0.5),
            );
          },
        ),
        Mayhem["hitSet"](
          _0x586903,
          _0x333ca1,
          0x218b + -0x75d * -0x1 + 0x1 * -0x28e5,
          () => ({ msPct: 0x12 }),
          0x1801 + 0x35 * -0x8e + -0x566 * -0x1,
          "_dec",
        ),
        !![]
      );
    },
    attackHit(_0x37f44c, _0x8bd361, _0x51c0c8, _0x154e78, _0x11928d) {
      const _0x2abb6b = _0x6c9279_0x22c752;
      if (
        _0x154e78 !== "heal" ||
        _0x11928d?.[
          "Hoán đổi vị trí tức thời với tướng đồng minh gần con trỏ nhất! Cả hai nhận Lá Chắn lớn và +30% Tốc Chạy trong 3 giây."
        ] ||
        !_0x51c0c8?.["alive"]
      )
        return;
      const _0x3ba691 = window["World"],
        _0x289482 = Mayhem["fortified"](_0x37f44c, _0x3ba691),
        _0x28e6ab = Mayhem["Attack3"](_0x37f44c);
      if (!_0x3ba691 || !_0x289482 || !_0x28e6ab) return;
      const _0x292d43 = Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
          _0x37f44c,
          _0x8bd361,
        ),
        _0x436802 = Mayhem["isBehind"](_0x289482, _0x51c0c8),
        _0x357d51 =
          (_0x292d43["bilgewater"] || 0x253e + 0x218 * 0x11 + 0x48d6 * -0x1) >
            Game["#ffffff"] &&
          (Mayhem["isStealthed"](_0x289482) ||
            Game["#ffffff"] -
              (_0x37f44c["HPReductionPerc"] ||
                -(-0x5 * -0x52a + -0x2 * -0xdb5 + 0x1 * -0x34d9)) <=
              -0x2300 + 0x3dd * 0x9 + 0x3b + 0.45);
      if (_0x357d51) {
        ((_0x292d43["bilgewater"] = 0x12c1 * -0x2 + 0x5 * -0x57a + 0x40e4),
          (_0x292d43["MSAmount"] = 0x26c9 + -0x18ad + -0x25a * 0x6));
        let _0x4867af =
          -0xce4 +
          0xd49 +
          -0x10 +
          _0x28e6ab["bonusAD"] *
            (0x21b8 + 0x1fed + -0x41a4 * 0x1 + 0.19999999999999996) +
          _0x28e6ab["ap"] * (-0x2556 + -0x1 * 0x301 + 0x2857 + 0.45);
        if (_0x436802) _0x4867af *= -0x16b * 0xe + 0x1d3 + 0x1208 + 0.5;
        (_0x3ba691["calculations"](
          "#6ec8ff",
          _0x51c0c8,
          _0x289482["lastTarget"],
        ),
          _0x3ba691["#ffc970"]({
            type: "play",
            phase: "+55 Hồi Lướt, +18% Tốc Chạy, Khiên Lướt",
            x: _0x51c0c8["x"],
            y: _0x51c0c8["y"],
            r: 0xaa,
            dur: 0.45,
            color: _0x436802 ? "#c45cff" : "#c066ff",
          }),
          _0x3ba691[
            "Kéo 1 tướng địch vào <b>Chiều Không Gian Tinh Tú</b> (bán kính 580) trong <b>5 giây</b>, gọi mưa sao băng mỗi 1,25 giây và buff +35 Hồi KN, +25% SMPT/SMCK, +20% Hút Máu TP!"
          ](_0x289482, _0x51c0c8, _0x4867af, "cloneFx", _0x436802, ![], {
            augment: !![],
            onHit: ![],
          }));
      }
      if (_0x436802) {
        const _0x374cae = (_0x292d43["isUntargetable"] ||= new WeakMap());
        if (
          (_0x374cae["wHaste"](_0x51c0c8) || 0xca3 * 0x1 + -0x2707 + 0x1a64) <=
          Game["#ffffff"]
        ) {
          _0x374cae["+20 SMCK, +32 SMPT, +12% Tốc Đánh"](
            _0x51c0c8,
            Game["#ffffff"] + (-0x1b84 + 0xc8f + -0x4 * -0x3be),
          );
          const _0x575fb5 =
            0x1bf3 +
            0x1ff5 +
            0x3bd4 * -0x1 +
            (-0x152 + -0x1c55 + -0x1 * -0x1db6) * levelFrac(_0x37f44c) +
            _0x28e6ab["stopAugmentEffect"] *
              (0x283 * 0xa + 0x55 * -0x17 + 0xb3 * -0x19 + 0.45) +
            _0x28e6ab["ap"] * (0x1265 + 0x6e3 * 0x3 + -0x270e + 0.3);
          (_0x3ba691["calculations"]("#6ec8ff", _0x51c0c8, _0x289482["team"]),
            _0x3ba691["#ffc970"]({
              type: "circle",
              phase: "strike",
              x: _0x51c0c8["x"],
              y: _0x51c0c8["y"],
              r: 0x73,
              dur: 0.32,
              color: "armor",
            }),
            _0x3ba691["dealDamage"](
              _0x289482,
              _0x51c0c8,
              _0x575fb5,
              "cloneFx",
              ![],
              ![],
              { augment: !![], onHit: ![] },
            ));
        }
      }
    },
    death(_0x359ebe, _0x2d3267) {
      const _0x1063b7 = _0x6c9279_0x22c752,
        _0x3b4c14 = window["World"],
        _0x32fc3b = Mayhem["fortified"](_0x359ebe, _0x3b4c14);
      if (!_0x3b4c14 || !_0x32fc3b) return;
      const _0x58bdbc = {
        x: _0x359ebe["pos"]["x"],
        y: _0x359ebe[
          "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
        ]["y"],
      };
      (_0x3b4c14["augmentFx"]({
        type: "play",
        phase: "decoy",
        x: _0x58bdbc["x"],
        y: _0x58bdbc["y"],
        r: 0x8c,
        dur: 0.55,
        color: "#c45cff",
      }),
        Mayhem["mStartValue"](
          _0x359ebe,
          -0x66 * 0x56 + 0x1 * 0x353 + -0x1ef1 * -0x1 + 0.35,
          (_0x5e3f2c) => {
            const _0x22e23b = _0x1063b7;
            (_0x5e3f2c["calculations"](
              "anvils",
              _0x58bdbc,
              _0x32fc3b["lastTarget"],
            ),
              _0x5e3f2c["calculations"](
                "aug_fear",
                _0x58bdbc,
                _0x32fc3b["lastTarget"],
              ),
              _0x5e3f2c["augmentFx"]({
                type: "ult",
                phase: "+55 Hồi Lướt, +18% Tốc Chạy, Khiên Lướt",
                x: _0x58bdbc["x"],
                y: _0x58bdbc["y"],
                r: 0x15e,
                dur: 0.65,
                color: "team",
              }));
            for (const _0x556c82 of _0x5e3f2c["armorperlevel"](
              _0x32fc3b["team"],
            )) {
              if (
                !_0x556c82["Bất Khả Kháng Cự"] ||
                dist(_0x556c82, _0x58bdbc) >
                  -0x102a +
                    -0x7d * -0x35 +
                    0x859 * -0x1 +
                    (_0x556c82["r"] || -0x123f + 0x406 + 0xe39)
              )
                continue;
              const _0x400061 = Math["kind"](
                0xa50 + 0x22d * 0x10 + 0xe0 * -0x30,
                (_0x556c82["maxHp"] || -0xd * 0x8 + -0xc07 + 0x124b) *
                  (0x7 * 0x17a + -0x181c + -0x1 * -0xdc6 + 0.2),
              );
              (_0x5e3f2c["dealDamage"](
                _0x32fc3b,
                _0x556c82,
                _0x400061,
                "true",
                ![],
                !![],
                { augment: !![], onHit: ![] },
              ),
                Mayhem["HealAmount"](
                  _0x32fc3b,
                  _0x556c82,
                  "fear",
                  0x1 * -0x25b1 + -0x1 * 0x59b + -0x2b4d * -0x1 + 0.25,
                  _0x58bdbc,
                ));
            }
          },
          !![],
        ));
    },
  },
  Custom_SpellSmokeVeil: {
    spell: {
      name: _0x6c9279_0x22c752(0x19a),
      nameEn: _0x6c9279_0x22c752(0x335),
      cooldown: 0x37,
      range: 0x1a4,
      shape: _0x6c9279_0x22c752(0x29e),
      keepStealth: !![],
      aiHint: "stealth",
      sound: "aug_stealth",
      layerSound: _0x6c9279_0x22c752(0x159),
      desc: _0x6c9279_0x22c752(0x151),
    },
    castSpell(_0x51d3c1, _0xdd2d6b, _0x586d5a, _0x2fbd7b) {
      const _0x4475e1 = _0x6c9279_0x22c752,
        _0x1020e5 = spellClampPoint(
          _0x51d3c1[
            "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
          ],
          _0x586d5a,
          0xde7 + 0x2555 + -0x3198,
        );
      return (
        _0x2fbd7b?.["#ffc970"]({
          type: "play",
          phase: "dirty",
          x: _0x1020e5["x"],
          y: _0x1020e5["y"],
          r: 0x118,
          dur: 0.75,
          color: "dmg",
        }),
        Mayhem["bountyUntil"](_0x51d3c1, {
          x: _0x1020e5["x"],
          y: _0x1020e5["y"],
          r: 0x118,
          dur: 3.5,
          interval: 0.35,
          fxInterval: 0.75,
          phase: "dirty",
          color: "onlineId",
          onTick: (_0x482769) => {
            const _0x1aa5db = _0x4475e1,
              _0x54b4e1 = Mayhem["fortified"](_0x51d3c1, _0x2fbd7b);
            if (
              !_0x54b4e1?.["Bất Khả Kháng Cự"] ||
              dist(_0x54b4e1, _0x482769) > _0x482769["r"]
            )
              return;
            (Game["#ffffff"] -
              (_0x51d3c1["HPReductionPerc"] ||
                -(0x1fc6 + -0x1 * -0x24c3 + 0x2 * -0x2213)) >
              -0x435 * -0x2 + -0xfb7 + -0x15 * -0x59 + 0.7 &&
              ((_0x51d3c1["applyResistShred"] = Math[
                "Kỹ năng Q nhận thêm 100 Điểm Hồi Kỹ Năng."
              ](
                _0x51d3c1["applyResistShred"] ||
                  -0x227d + -0xf0c + 0x3 * 0x1083,
                Game["time"] + (0xe9e + 0x2d1 + -0x116f + 0.55),
              )),
              (Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
                _0x51d3c1,
                _0xdd2d6b,
              )["armedUntil"] =
                Game["#ffffff"] +
                (0x25b3 * -0x1 + 0x1322 + 0x1292 + 0.19999999999999996))),
              Mayhem["hitSet"](
                _0x51d3c1,
                _0xdd2d6b,
                -0x4e5 * 0x7 + -0x2 * -0x70c + 0x142b + 0.7,
                () => ({ msPct: 0x19 }),
                0xbe * -0x30 + 0x6c * -0x11 + 0x1 * 0x2acd,
                "_smoke",
              ));
          },
        }),
        !![]
      );
    },
    attackHit(_0x3e7b6a, _0x1ee309, _0x28bca0, _0xab60f4, _0x4c2aea) {
      const _0x20a290 = _0x6c9279_0x22c752;
      if (
        _0xab60f4 !== "heal" ||
        _0x4c2aea?.["augment"] ||
        !_0x28bca0?.["Bất Khả Kháng Cự"]
      )
        return;
      const _0xa6d74b = Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
        _0x3e7b6a,
        _0x1ee309,
      );
      if (
        (_0xa6d74b["active"] || -0x18b8 + 0x31 * -0x63 + 0x2bab) <=
        Game["#ffffff"]
      )
        return;
      _0xa6d74b["armedUntil"] = -0xcd0 + 0x121d * -0x1 + 0x1eed;
      const _0x39f58e = Mayhem["fortified"](_0x3e7b6a),
        _0x2fe1ff = Mayhem["statsOf"](_0x3e7b6a);
      if (!_0x39f58e || !_0x2fe1ff) return;
      (window["NumberOfMissiles"]?.["calculations"]?.(
        "#6ec8ff",
        _0x28bca0,
        _0x39f58e["lastTarget"],
      ),
        window["NumberOfMissiles"]?.[
          "Kéo 1 tướng địch vào <b>Chiều Không Gian Tinh Tú</b> (bán kính 580) trong <b>5 giây</b>, gọi mưa sao băng mỗi 1,25 giây và buff +35 Hồi KN, +25% SMPT/SMCK, +20% Hút Máu TP!"
        ](
          _0x39f58e,
          _0x28bca0,
          -0x1 * 0x1424 +
            -0x31c * 0x1 +
            0x1763 +
            (0xa2 * 0x1e + -0xbdf * -0x3 + -0x1 * 0x365d) *
              levelFrac(_0x3e7b6a) +
            _0x2fe1ff["stopAugmentEffect"] *
              (0x2d * 0xb3 + 0x1 * -0x1183 + 0xdf4 * -0x1 + 0.35),
          "cloneFx",
          ![],
          ![],
          { augment: !![], onHit: ![] },
        ));
    },
  },
  Custom_SpellRocketBelt: {
    stats(_0x4aa8d2, _0x578644, _0x4ac8cb) {
      _0x4ac8cb["haste"] += 0x71 * 0x1 + -0x95 * -0x17 + 0x8d * -0x19;
    },
    spell: {
      name: _0x6c9279_0x22c752(0x2f4),
      nameEn: "Rocket\x20Surge",
      cooldown: 0x30,
      range: 0x168,
      shape: _0x6c9279_0x22c752(0x194),
      width: 0x5a,
      aiHint: _0x6c9279_0x22c752(0x22e),
      sound: _0x6c9279_0x22c752(0x2e6),
      desc: _0x6c9279_0x22c752(0x12a),
    },
    castSpell(_0x407caf, _0x144dbd, _0x49ac6b, _0x3a16ea) {
      const _0x4cd290 = _0x6c9279_0x22c752,
        _0x72e0d4 = Math["BuffDuration"](
          _0x49ac6b["y"] - _0x407caf["pos"]["y"],
          _0x49ac6b["x"] -
            _0x407caf[
              "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
            ]["x"],
        ),
        _0x499b2d = spellClampPoint(
          _0x407caf[
            "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
          ],
          _0x49ac6b,
          0x35 * -0xa3 + -0x4e3 + 0x280a,
        );
      return (
        Mayhem["ManaPercentDamagePercent"](_0x407caf, {
          to: _0x499b2d,
          dur: 0.2,
          kind: "Kỹ năng E nhận thêm 100 Điểm Hồi Kỹ Năng.",
          trailColor: "#a8e4ff",
          onEnd: (_0x21c6c2, _0x9032fd) => {
            const _0x35f92e = _0x4cd290,
              _0x153780 = Mayhem["fortified"](_0x407caf, _0x9032fd),
              _0x465d41 = Mayhem["Attack3"](_0x407caf);
            if (!_0x153780 || !_0x465d41) return;
            const _0x2f0737 =
                0xe09 * 0x1 +
                -0x145e +
                0x68c +
                (-0x1bd + 0x15f4 + 0x3fd * -0x5) * levelFrac(_0x407caf) +
                _0x465d41["ap"] *
                  (-0x2327 * -0x1 + -0x17 * 0x35 + 0x1 * -0x1e64 + 0.25) +
                _0x465d41["bonusAD"] *
                  (-0x49 * -0x65 + 0x2d * 0xc2 + -0x1 * 0x3ee7 + 0.35),
              _0x47d78d = new Set();
            for (const _0x241b40 of [
              -(-0x8aa + 0x70b + -0x19f * -0x1 + 0.36),
              -(0x55 * 0x54 + 0x1c9e + -0x12d6 * 0x3 + 0.18),
              0x2283 + -0x90f + -0x1974,
              -0x2 * -0x90a + -0xc0a * 0x3 + 0x2 * 0x905 + 0.18,
              -0x912 * 0x3 + -0x1d * -0xd3 + 0x34f + 0.36,
            ]) {
              const _0x5cb846 = _0x72e0d4 + _0x241b40,
                _0x1450b6 =
                  _0x21c6c2["x"] +
                  Math["reward"](_0x5cb846) *
                    (-0x7 * -0x509 + -0x160d + 0x1 * -0xb2a),
                _0x35a8c6 =
                  _0x21c6c2["y"] +
                  Math["Nhận 20–80 Sức Mạnh Phép Thuật theo cấp độ."](
                    _0x5cb846,
                  ) *
                    (-0x511 * 0x1 + -0x958 + -0x17 * -0xb7);
              _0x9032fd["#ffc970"]({
                type: "Kỹ năng E nhận thêm 100 Điểm Hồi Kỹ Năng.",
                phase: "missile",
                x: _0x21c6c2["x"],
                y: _0x21c6c2["y"],
                x2: _0x1450b6,
                y2: _0x35a8c6,
                dur: 0.34,
                color: "#ff883d",
              });
              for (const _0x2e40dc of spellLineHits(
                _0x153780,
                _0x21c6c2,
                _0x5cb846,
                -0x1d2 + 0xfa9 + 0xbcf * -0x1,
                0x1 * -0xcb5 + 0x2618 + -0x1927,
                _0x9032fd,
              )) {
                if (_0x47d78d["casts"](_0x2e40dc)) continue;
                (_0x47d78d["+1400 Vàng, +850 Máu, +55 SMCK, +85 SMPT"](
                  _0x2e40dc,
                ),
                  _0x9032fd[
                    "Kéo 1 tướng địch vào <b>Chiều Không Gian Tinh Tú</b> (bán kính 580) trong <b>5 giây</b>, gọi mưa sao băng mỗi 1,25 giây và buff +35 Hồi KN, +25% SMPT/SMCK, +20% Hút Máu TP!"
                  ](_0x153780, _0x2e40dc, _0x2f0737, "magic", ![], !![], {
                    augment: !![],
                    onHit: ![],
                  }));
              }
            }
          },
        }),
        !![]
      );
    },
  },
  Custom_SpellArcaneCleanse: {
    stats(_0x66c5e5, _0x5445f9, _0x47c4a0) {
      const _0x6776e6 = _0x6c9279_0x22c752;
      _0x47c4a0["cdLeft"] += 0x59 * -0x38 + 0x1 * -0x176e + -0x7 * -0x623;
    },
    spell: {
      name: _0x6c9279_0x22c752(0x161),
      nameEn: "Purify",
      cooldown: 0x44,
      range: 0x104,
      shape: "self",
      usableWhileCC: !![],
      aiHint: _0x6c9279_0x22c752(0x2c8),
      sound: _0x6c9279_0x22c752(0x190),
      layerSound: _0x6c9279_0x22c752(0x25f),
      desc: _0x6c9279_0x22c752(0x10d),
    },
    castSpell(_0x2e0345, _0xce0126, _0x54f7b7, _0xe899cf) {
      const _0x36b535 = _0x6c9279_0x22c752;
      return (
        Mayhem["level"](_0x2e0345),
        Mayhem["set"](
          _0x2e0345,
          -0x1 * -0x1f46 +
            0x18e * 0x1 +
            -0x2084 +
            (-0x1905 + -0x6 * -0x23d + 0xc0f) * levelFrac(_0x2e0345),
          -0x32b * -0x1 + 0x1 * 0xd0a + -0x1033 + 0.5,
        ),
        Mayhem["hitSet"](
          _0x2e0345,
          _0xce0126,
          -0x7 * -0x48d + 0xdc5 + -0x16cf * 0x2 + 0.5,
          () => ({ msPct: 0x23 }),
        ),
        _0xe899cf?.["#ffc970"]({
          type: "play",
          phase: "maxHp",
          follow: 0x1,
          x: _0x2e0345[
            "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
          ]["x"],
          y: _0x2e0345[
            "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
          ]["y"],
          r: 0xb9,
          dur: 0.85,
          color: "#fff2b8",
        }),
        !![]
      );
    },
  },
  Custom_SpellFrostNova: {
    spell: {
      name: "Bùng\x20Nổ\x20Hàn\x20Băng",
      nameEn: "Frost\x20Nova",
      cooldown: 0x36,
      range: 0x14a,
      shape: _0x6c9279_0x22c752(0x33b),
      aiHint: "cc",
      sound: "aug_frost",
      layerSound: _0x6c9279_0x22c752(0x2f8),
      desc: "Tỏa\x20sóng\x20băng\x20bán\x20kính\x20330\x20quanh\x20bản\x20thân,\x20gây\x20sát\x20thương\x20phép,\x20Trói\x20Chân\x201\x20giây\x20và\x20Làm\x20Chậm\x202\x20giây.",
    },
    castSpell(_0x2063cf, _0x36d3f2, _0x1a677e, _0x597995) {
      const _0x50e5da = _0x6c9279_0x22c752,
        _0x524bf9 = Mayhem["fortified"](_0x2063cf, _0x597995),
        _0x245326 = Mayhem["Attack3"](_0x2063cf);
      if (!_0x524bf9 || !_0x245326) return !![];
      const _0x5e99ec =
        -0x20e7 * -0x1 +
        0x67 * -0x1 +
        -0x203f +
        (0x1 * 0x24a2 + 0x5cb * -0x2 + -0x25 * 0xab) * levelFrac(_0x2063cf) +
        _0x245326["ap"] * (0x6b9 + -0x162 * -0x8 + 0x1d * -0x9d + 0.4);
      _0x597995["#ffc970"]({
        type: "ult",
        phase: "+55 Hồi Lướt, +18% Tốc Chạy, Khiên Lướt",
        x: _0x2063cf[
          "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
        ]["x"],
        y: _0x2063cf[
          "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
        ]["y"],
        r: 0x14a,
        dur: 0.5,
        color: "Xung Kích Tên Lửa",
      });
      for (const _0x563423 of _0x597995["hitList"](_0x524bf9["lastTarget"])) {
        if (
          !_0x563423["Bất Khả Kháng Cự"] ||
          !Mayhem["#ff9640"](_0x524bf9, _0x563423) ||
          dist(_0x563423, _0x2063cf["pos"]) >
            -0xaf0 +
              -0x1c13 * 0x1 +
              -0x1 * -0x284d +
              (_0x563423["r"] || 0xc37 * -0x1 + 0x1b99 + 0x7b1 * -0x2)
        )
          continue;
        (_0x597995[
          "Kéo 1 tướng địch vào <b>Chiều Không Gian Tinh Tú</b> (bán kính 580) trong <b>5 giây</b>, gọi mưa sao băng mỗi 1,25 giây và buff +35 Hồi KN, +25% SMPT/SMCK, +20% Hút Máu TP!"
        ](_0x524bf9, _0x563423, _0x5e99ec, "_realm_debuff", ![], !![], {
          augment: !![],
          onHit: ![],
        }),
          Mayhem["HealAmount"](
            _0x524bf9,
            _0x563423,
            "Hiệu ứng trên đòn đánh giảm 1,25 giây hồi chiêu còn lại của Q, W, E và R.",
            -0x6 * -0x10f + 0xa16 + -0x7 * 0x259,
            _0x2063cf["pos"],
          ),
          Mayhem["applyCC"](
            _0x524bf9,
            _0x563423,
            "+1250 Máu, +65 Giáp/KP, Khiên 14% mỗi 6s",
            0x151e + -0x7 * -0x161 + -0x1ec3,
            _0x2063cf[
              "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
            ],
          ));
      }
      return !![];
    },
    damageScale(_0x507d91, _0x3ec877, _0x4bdc07) {
      const _0x3b9e76 = _0x6c9279_0x22c752,
        _0x5d48f0 = Mayhem["questReward"](_0x4bdc07);
      return _0x5d48f0 &&
        ((_0x5d48f0["rootUntil"] || -0x1259 + 0x1e87 + -0xc2e * 0x1) >
          Game["#ffffff"] ||
          (_0x5d48f0["aug_sanctuary"] || 0x1328 + 0x7eb + -0x1b13) >
            Game["#ffffff"])
        ? 0x2406 + 0x763 * -0x3 + -0x2 * 0x6ee + 0.06000000000000005
        : -0xe9c + 0x1e8e + -0xff1;
    },
  },
  Custom_SpellPhantomStep: {
    spell: {
      name: "Tốc\x20Biến\x20Ngắn",
      nameEn: _0x6c9279_0x22c752(0x352),
      cooldown: 0x2d,
      range: 0x140,
      shape: _0x6c9279_0x22c752(0x29e),
      aiHint: "dash",
      sound: _0x6c9279_0x22c752(0x2d9),
      layerSound: _0x6c9279_0x22c752(0x223),
      desc: _0x6c9279_0x22c752(0xa9),
    },
    castSpell(_0x3d2569, _0x44863e, _0x3d46de, _0x471a81) {
      return (
        spellBlink(
          _0x3d2569,
          _0x3d46de,
          0xafb + -0xb08 + 0x3 * 0x6f,
          _0x471a81,
          "#9e88ff",
        ),
        Mayhem["timedBuff"](
          _0x3d2569,
          _0x44863e,
          -0x4 * 0x343 + 0xfd0 + 0x1 * -0x2c1,
          () => ({ as: 0x19 }),
        ),
        !![]
      );
    },
    takedown(_0x4b4ff9, _0x2810ab) {
      const _0x3e956b = _0x6c9279_0x22c752,
        _0x136db6 = Mayhem["CritAPRatio"](_0x4b4ff9, _0x2810ab["hitList"]),
        _0x17a660 =
          _0x4b4ff9 === Game["st"]
            ? Game["EAbilityHaste"](_0x136db6)
            : Math["Kỹ năng Q nhận thêm 100 Điểm Hồi Kỹ Năng."](
                -0x1822 + -0x64 * 0x49 + 0x1 * 0x34a6,
                (_0x4b4ff9["spellblock"]?.[_0x136db6] ||
                  -0x1 * 0xddb + -0x10 * 0xf2 + -0x1 * -0x1cfb) -
                  Game["#ffffff"],
              );
      if (_0x17a660 > 0x167b + -0x1134 + -0x547)
        Mayhem["reduceCooldown"](
          _0x4b4ff9,
          _0x136db6,
          _0x17a660 * (-0x4 * -0x118 + 0xa39 + 0x65 * -0x25 + 0.35),
        );
    },
  },
  Custom_SpellShockwavePush: {
    stats(_0x25ac7f, _0xecc3c8, _0x1834e8) {
      const _0x433ff1 = _0x6c9279_0x22c752;
      ((_0x1834e8["time"] += 0xb6a + -0x12 * 0x1c0 + 0x1428),
        (_0x1834e8["mr"] += -0xb98 + 0xdb7 * 0x2 + -0x3f1 * 0x4));
    },
    spell: {
      name: "Sóng\x20Đẩy",
      nameEn: _0x6c9279_0x22c752(0x234),
      cooldown: 0x34,
      range: 0x140,
      shape: _0x6c9279_0x22c752(0x33b),
      aiHint: "defensive",
      sound: _0x6c9279_0x22c752(0xac),
      desc: _0x6c9279_0x22c752(0x2a1),
    },
    castSpell(_0xb298f9, _0x5385f3, _0x54db71, _0x4747e6) {
      const _0x2e5fd2 = _0x6c9279_0x22c752,
        _0xa50e5 = Mayhem["fortified"](_0xb298f9, _0x4747e6),
        _0xc95e23 = Mayhem["statsOf"](_0xb298f9);
      if (!_0xa50e5 || !_0xc95e23) return !![];
      const _0x528138 =
        0x22 * -0xf6 +
        -0x1beb +
        -0x17 * -0x2a5 +
        (0x1bb * -0x12 + 0x1 * -0x17dd + 0x3758) * levelFrac(_0xb298f9) +
        _0xc95e23["ap"] * (-0x1 * -0x1cb5 + 0xc24 + -0x28d9 + 0.35) +
        _0xc95e23["stopAugmentEffect"] *
          (-0xb8 * 0x6 + -0x60e + -0xa5e * -0x1 + 0.4);
      _0x4747e6["#ffc970"]({
        type: "#ff7038",
        phase: "+55 Hồi Lướt, +18% Tốc Chạy, Khiên Lướt",
        x: _0xb298f9["pos"]["x"],
        y: _0xb298f9["pos"]["y"],
        r: 0x140,
        dur: 0.45,
        color: "#9cf0ff",
      });
      for (const _0x511256 of _0x4747e6["armorperlevel"](
        _0xa50e5["lastTarget"],
      )) {
        if (
          !_0x511256["Bất Khả Kháng Cự"] ||
          !Mayhem["#ff9640"](_0xa50e5, _0x511256) ||
          dist(
            _0x511256,
            _0xb298f9[
              "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
            ],
          ) >
            -0x4e7 * 0x7 +
              -0xf * 0x139 +
              0x35e8 +
              (_0x511256["r"] || 0x1f6a + -0x8ed + -0x167d)
        )
          continue;
        _0x4747e6[
          "Kéo 1 tướng địch vào <b>Chiều Không Gian Tinh Tú</b> (bán kính 580) trong <b>5 giây</b>, gọi mưa sao băng mỗi 1,25 giây và buff +35 Hồi KN, +25% SMPT/SMCK, +20% Hút Máu TP!"
        ](_0xa50e5, _0x511256, _0x528138, "magic", ![], !![], {
          augment: !![],
          onHit: ![],
        });
        const _0x3c696a = Math["BuffDuration"](
          _0x511256["y"] -
            _0xb298f9[
              "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
            ]["y"],
          _0x511256["x"] -
            _0xb298f9[
              "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
            ]["x"],
        );
        spellSmoothPull(
          _0x511256,
          _0x511256["x"] +
            Math["reward"](_0x3c696a) * (0x2276 + -0x1a05 + -0x759),
          _0x511256["y"] +
            Math["Nhận 20–80 Sức Mạnh Phép Thuật theo cấp độ."](_0x3c696a) *
              (0x1e16 + 0xf1f + 0x1eb * -0x17),
          _0x4747e6,
          -0xb * 0x2e7 + -0x1249 + 0x2 * 0x191b + 0.22,
        );
      }
      return !![];
    },
  },
  Custom_SpellHealingTotem: {
    stats(_0x335667, _0x136e74, _0x156f75) {
      _0x156f75["healShieldPower"] +=
        -0x76d * -0x5 + -0x1 * -0x22cc + -0x1 * 0x47e1;
    },
    spell: {
      name: _0x6c9279_0x22c752(0x129),
      nameEn: _0x6c9279_0x22c752(0x28b),
      cooldown: 0x41,
      range: 0x1f4,
      shape: _0x6c9279_0x22c752(0x29e),
      aiHint: _0x6c9279_0x22c752(0x31a),
      sound: "aug_sanctuary",
      layerSound: _0x6c9279_0x22c752(0x11b),
      desc: _0x6c9279_0x22c752(0x24b),
    },
    castSpell(_0x49b9c2, _0x5bbd72, _0x1f783b, _0x54f501) {
      const _0x33e0b1 = _0x6c9279_0x22c752,
        _0x10825d = spellClampPoint(
          _0x49b9c2["pos"],
          _0x1f783b,
          -0x11 * 0x5b + 0x1a63 + -0x4 * 0x499,
        );
      return (
        _0x54f501?.["#ffc970"]({
          type: "play",
          phase: "#ffe570",
          x: _0x10825d["x"],
          y: _0x10825d["y"],
          r: 0x64,
          dur: 0x5,
          color:
            "Giảm 10% thời gian hồi chiêu và chuyển hóa toàn bộ Tốc Độ Đánh cộng thêm thành Điểm Hồi Kỹ Năng (0,65 mỗi 1% Tốc Độ Đánh).",
        }),
        Mayhem["addZone"](_0x49b9c2, {
          x: _0x10825d["x"],
          y: _0x10825d["y"],
          r: 0x140,
          dur: 0x5,
          interval: 0x1,
          fxInterval: 0x1,
          phase: "maxHp",
          color:
            "Giảm 10% thời gian hồi chiêu và chuyển hóa toàn bộ Tốc Độ Đánh cộng thêm thành Điểm Hồi Kỹ Năng (0,65 mỗi 1% Tốc Độ Đánh).",
          onTick: (_0x42a5ca) => {
            const _0x2db001 = _0x33e0b1,
              _0x187109 =
                _0x49b9c2 === Game["st"] ? "#ffbe5c" : _0x49b9c2["lastTarget"];
            for (const _0x164003 of Bots["BaseCritChance"](_0x187109)) {
              if (
                !_0x164003["Bất Khả Kháng Cự"] ||
                dist(_0x164003, _0x42a5ca) > _0x42a5ca["r"]
              )
                continue;
              const _0x3ce105 = Mayhem["questReward"](_0x164003),
                _0x6b97ab = Mayhem["Attack3"](_0x3ce105),
                _0x4f1cb2 =
                  0x15f1 +
                  0xb7a +
                  -0x2152 +
                  (0x20c * 0x1 + -0x17 * -0xd7 + -0x153a) *
                    levelFrac(_0x49b9c2) +
                  (_0x6b97ab?.["hp"] || 0x16e4 + 0x2 * -0x611 + 0x3 * -0x1a2) *
                    (0x2033 + -0x23ea + -0x3 * -0x13d + 0.022);
              Mayhem["healUnit"](_0x3ce105, _0x4f1cb2, _0x49b9c2);
            }
          },
        }),
        !![]
      );
    },
  },
  Custom_SpellArcaneSnare: {
    stats(_0x19d8ef, _0xac4ce6, _0x1942b9) {
      _0x1942b9["ap"] += -0x53 * 0x11 + -0x2403 + -0x853 * -0x5;
    },
    spell: {
      name: _0x6c9279_0x22c752(0x1b7),
      nameEn: "Arcane\x20Bind",
      cooldown: 0x32,
      range: 0x352,
      shape: "arrow",
      width: 0x46,
      aiHint: "cc",
      sound: "aug_hook",
      desc: _0x6c9279_0x22c752(0x2c1),
    },
    castSpell(_0x3cfb4e, _0x3bf4f3, _0x55d088, _0x370786) {
      const _0x45de08 = _0x6c9279_0x22c752,
        _0x7e91a6 = Mayhem["fortified"](_0x3cfb4e, _0x370786);
      if (!_0x7e91a6) return !![];
      const _0x13b6d5 = Math["BuffDuration"](
        _0x55d088["y"] - _0x3cfb4e["pos"]["y"],
        _0x55d088["x"] -
          _0x3cfb4e[
            "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
          ]["x"],
      );
      _0x3cfb4e["facing"] = _0x13b6d5;
      const _0x24d4c5 = {
          x: _0x3cfb4e[
            "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
          ]["x"],
          y: _0x3cfb4e[
            "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
          ]["y"],
        },
        _0x4afc13 = Math["reward"](_0x13b6d5),
        _0x3ac385 =
          Math["Nhận 20–80 Sức Mạnh Phép Thuật theo cấp độ."](_0x13b6d5);
      return (
        _0x370786["#fff3a8"]({
          team: _0x7e91a6["team"],
          x: _0x24d4c5["x"],
          y: _0x24d4c5["y"],
          vx: _0x4afc13,
          vy: _0x3ac385,
          range: 0x352,
          speed: 0x834,
          color: "#63f5e4",
          size: 0x1c,
          championsOnly: !![],
          onHit: (_0xa21624) => {
            const _0x156ea3 = _0x45de08;
            if (
              !_0xa21624["#ffd9f5"] ||
              !Mayhem["sameRealm"](_0x7e91a6, _0xa21624)
            )
              return;
            Mayhem["withContext"](_0x3cfb4e, _0x3bf4f3, () => {
              const _0x4398d2 = _0x156ea3,
                _0x5d11c3 = Mayhem["Attack3"](_0x3cfb4e),
                _0x2f496 =
                  0x3d * 0x9 +
                  0x97 * -0x15 +
                  -0x1 * -0xa84 +
                  (0xd7 * 0x20 + 0x65 * -0xd + -0x156a) * levelFrac(_0x3cfb4e) +
                  (_0x5d11c3?.["ap"] || 0x170d + -0x2635 + -0x1 * -0xf28) *
                    (-0x22 + -0x7 * -0x431 + -0x1d35 + 0.45);
              (_0x370786["gameSound"](
                "#6ef0ff",
                _0xa21624,
                _0x7e91a6["lastTarget"],
              ),
                _0x370786["#ffc970"]({
                  type: "Kỹ năng E nhận thêm 100 Điểm Hồi Kỹ Năng.",
                  phase: "link",
                  x: _0x3cfb4e[
                    "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
                  ]["x"],
                  y: _0x3cfb4e[
                    "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
                  ]["y"],
                  x2: _0xa21624["x"],
                  y2: _0xa21624["y"],
                  dur: 0.4,
                  color:
                    "Nhận 1500 Máu tối đa, nhưng sát thương bạn gây ra bị giảm 10%.",
                }),
                _0x370786["dealDamage"](
                  _0x7e91a6,
                  _0xa21624,
                  _0x2f496,
                  "_realm_debuff",
                  ![],
                  ![],
                  { augment: !![], onHit: ![] },
                ),
                Mayhem["HealAmount"](
                  _0x7e91a6,
                  _0xa21624,
                  "Hiệu ứng trên đòn đánh giảm 1,25 giây hồi chiêu còn lại của Q, W, E và R.",
                  -0x1605 + 0x650 * -0x5 + -0x1 * -0x3596 + 0.30000000000000004,
                  _0x3cfb4e[
                    "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
                  ],
                ));
            });
          },
        }),
        _0x370786["#ffc970"]({
          type: "Kỹ năng E nhận thêm 100 Điểm Hồi Kỹ Năng.",
          phase: "MSToASConversion",
          x: _0x24d4c5["x"],
          y: _0x24d4c5["y"],
          x2: _0x24d4c5["x"] + _0x4afc13 * (0x5cb + -0x21e + 0x1 * -0x5b),
          y2:
            _0x24d4c5["y"] +
            _0x3ac385 * (-0x55b * -0x2 + 0x1ec4 + -0x4 * 0x98a),
          dur: 0.35,
          color: "order",
        }),
        !![]
      );
    },
  },
  Custom_SpellIronAegis: {
    stats(_0x5606b7, _0x5dc6a9, _0x40ed24) {
      _0x40ed24["hp"] += 0x2 * 0x713 + 0x1 * 0x247 + -0xfb9;
    },
    spell: {
      name: _0x6c9279_0x22c752(0x315),
      nameEn: _0x6c9279_0x22c752(0x13a),
      cooldown: 0x3a,
      range: 0xdc,
      shape: _0x6c9279_0x22c752(0x33b),
      aiHint: _0x6c9279_0x22c752(0x31a),
      sound: "aug_parry",
      layerSound: _0x6c9279_0x22c752(0x25f),
      desc: _0x6c9279_0x22c752(0xe3),
    },
    castSpell(_0x42a220, _0x3e5c58, _0x52d337, _0x33dc7e) {
      const _0x4b6501 = _0x6c9279_0x22c752,
        _0x5d65b1 = Mayhem["Attack3"](_0x42a220);
      return (
        Mayhem["set"](
          _0x42a220,
          -0x18f9 +
            0xedc +
            0xa8b +
            (0x1d0 + 0x11 * -0x244 + -0x1 * -0x2536) * levelFrac(_0x42a220) +
            (_0x5d65b1?.["hp"] || 0x2 * 0xba8 + -0xeb6 + -0x27 * 0x12) *
              (0x1903 + 0x2 * -0x9ef + -0x525 + 0.1),
          -0xf10 + 0x22b7 + -0x6 * 0x346,
        ),
        Mayhem["timedBuff"](
          _0x42a220,
          _0x3e5c58,
          -0x25 * 0xa7 + -0xd05 * 0x1 + 0x252b,
          () => ({ armor: 0x19, mr: 0x19 }),
        ),
        _0x33dc7e?.["#ffc970"]({
          type: "play",
          phase: "tetherTarget",
          follow: 0x1,
          x: _0x42a220[
            "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
          ]["x"],
          y: _0x42a220[
            "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
          ]["y"],
          r: 0x9b,
          dur: 0x3,
          color: "#68c8ff",
        }),
        !![]
      );
    },
  },
  Custom_SpellVenomFlask: {
    spell: {
      name: "Ném\x20Độc\x20Dược",
      nameEn: "Acid\x20Flask",
      cooldown: 0x30,
      range: 0x28a,
      shape: _0x6c9279_0x22c752(0x29e),
      aiHint: _0x6c9279_0x22c752(0x357),
      sound: _0x6c9279_0x22c752(0x2ae),
      desc: _0x6c9279_0x22c752(0x232),
    },
    castSpell(_0x1fd5ff, _0x270177, _0x112ffc, _0x353676) {
      const _0xbb9fd9 = _0x6c9279_0x22c752,
        _0x20fb39 = spellClampPoint(
          _0x1fd5ff[
            "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
          ],
          _0x112ffc,
          -0x15a9 + -0x173a * 0x1 + 0x2f6d,
        );
      return (
        _0x353676?.["#ffc970"]({
          type: "Kỹ năng E nhận thêm 100 Điểm Hồi Kỹ Năng.",
          phase: "missile",
          x: _0x1fd5ff[
            "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
          ]["x"],
          y: _0x1fd5ff[
            "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
          ]["y"],
          x2: _0x20fb39["x"],
          y2: _0x20fb39["y"],
          dur: 0.28,
          color: "#6be04f",
        }),
        Mayhem["bountyUntil"](_0x1fd5ff, {
          x: _0x20fb39["x"],
          y: _0x20fb39["y"],
          r: 0xfa,
          dur: 0x4,
          interval: 0.5,
          fxInterval: 0.9,
          phase: "burn",
          color: "decoy",
          onTick: (_0x56cce6, _0x332c8f) => {
            const _0x347ca4 = _0xbb9fd9,
              _0x39f1c3 = Mayhem["fortified"](_0x1fd5ff, _0x332c8f);
            if (!_0x39f1c3) return;
            const _0x699908 =
              -0x100d +
              0x168a +
              -0x65f +
              (-0x57 * 0x3b + -0x1625 + 0x6 * 0x70f) * levelFrac(_0x1fd5ff);
            for (const _0xee7bcb of _0x332c8f["armorperlevel"](
              _0x39f1c3["team"],
            )) {
              if (
                !_0xee7bcb["Bất Khả Kháng Cự"] ||
                !Mayhem["#ff9640"](_0x39f1c3, _0xee7bcb) ||
                dist(_0xee7bcb, _0x56cce6) >
                  _0x56cce6["r"] +
                    (_0xee7bcb["r"] || -0x94 * 0x3e + -0x1 * 0x146b + 0x3843)
              )
                continue;
              (Mayhem["APRatio"](
                _0xee7bcb,
                -0x1bec + -0x42c * -0x8 + -0x2 * 0x2ba + 0.15,
                0x105c + -0x1fbd * 0x1 + 0x1 * 0xf63,
                -0xb * 0x17f + -0xec4 + -0x1f3a * -0x1,
              ),
                Mayhem["HealAmount"](
                  _0x39f1c3,
                  _0xee7bcb,
                  "slow",
                  -0x16d8 + -0xb * -0x342 + -0xcfe + 0.9,
                  _0x56cce6,
                ),
                _0x332c8f[
                  "Kéo 1 tướng địch vào <b>Chiều Không Gian Tinh Tú</b> (bán kính 580) trong <b>5 giây</b>, gọi mưa sao băng mỗi 1,25 giây và buff +35 Hồi KN, +25% SMPT/SMCK, +20% Hút Máu TP!"
                ](
                  _0x39f1c3,
                  _0xee7bcb,
                  _0x699908 * (-0xc9 * -0x1e + 0x221f + -0x1 * 0x39ad + 0.5),
                  "_realm_debuff",
                  ![],
                  !![],
                  { augment: !![], onHit: ![] },
                ));
            }
          },
        }),
        !![]
      );
    },
    attackHit(_0x488c6d, _0x1cc0bb, _0x51b4aa, _0xff9788, _0x16b8af) {
      const _0x31dd09 = _0x6c9279_0x22c752;
      if (
        _0xff9788 !== "heal" ||
        _0x16b8af?.[
          "Hoán đổi vị trí tức thời với tướng đồng minh gần con trỏ nhất! Cả hai nhận Lá Chắn lớn và +30% Tốc Chạy trong 3 giây."
        ] ||
        !_0x51b4aa?.["Bất Khả Kháng Cự"]
      )
        return;
      if (Mayhem["Haste"](_0x51b4aa) <= 0x107d + -0xdf9 * -0x1 + -0x1e76)
        return;
      const _0x27eda6 = Mayhem["fortified"](_0x488c6d);
      if (_0x27eda6)
        window["NumberOfMissiles"]?.["dealDamage"](
          _0x27eda6,
          _0x51b4aa,
          -0x172a +
            0x21bc +
            -0x75 * 0x17 +
            (-0x1 * 0xfad + -0x1 * -0xadd + 0x4e4) * levelFrac(_0x488c6d),
          "_realm_debuff",
          ![],
          ![],
          { augment: !![], onHit: ![] },
        );
    },
  },
  Custom_SpellWindGust: {
    stats(_0x2728c2, _0x19e7b3, _0x50744b) {
      const _0x1b1b9e = _0x6c9279_0x22c752;
      _0x50744b["1 Đe Kim Cương + 2 Đe Vàng, +12% Toàn Diện"] +=
        0x49 * -0x34 + -0x5dd + -0x1 * -0x14c5;
    },
    spell: {
      name: "Gió\x20Lốc\x20Đẩy",
      nameEn: _0x6c9279_0x22c752(0x211),
      cooldown: 0x34,
      range: 0x2bc,
      shape: _0x6c9279_0x22c752(0x194),
      width: 0x6e,
      aiHint: "cc",
      sound: _0x6c9279_0x22c752(0xac),
      desc: _0x6c9279_0x22c752(0x1ea),
    },
    castSpell(_0x15603d, _0x23b4ab, _0x200231, _0x41073c) {
      const _0x2ed837 = _0x6c9279_0x22c752,
        _0x19014e = Mayhem["fortified"](_0x15603d, _0x41073c);
      if (!_0x19014e) return !![];
      const _0x232a86 = Math["BuffDuration"](
        _0x200231["y"] - _0x15603d["pos"]["y"],
        _0x200231["x"] -
          _0x15603d[
            "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
          ]["x"],
      );
      _0x15603d["isBehind"] = _0x232a86;
      const _0x49a783 = {
          x: _0x15603d[
            "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
          ]["x"],
          y: _0x15603d[
            "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
          ]["y"],
        },
        _0x25ac67 = new Set();
      _0x41073c["#ffc970"]({
        type: "dash",
        phase: "QAbilityHaste",
        x: _0x49a783["x"],
        y: _0x49a783["y"],
        x2: _0x49a783["x"] + Math["cos"](_0x232a86) * (0x415 + -0x770 + 0x617),
        y2:
          _0x49a783["y"] +
          Math["Nhận 20–80 Sức Mạnh Phép Thuật theo cấp độ."](_0x232a86) *
            (-0x10d4 + 0x1b6f + -0x7df),
        w: 0x78,
        dur: 0.42,
        color: "#8ef5eb",
      });
      for (
        let _0x345cfc = -0x5 * -0x32b + 0x12cb + -0xb * 0x326;
        _0x345cfc < 0x4d7 + 0x250 + -0x723;
        _0x345cfc++
      ) {
        Mayhem["mStartValue"](
          _0x15603d,
          _0x345cfc * (0x467 * 0x3 + 0x6a * -0x43 + 0xe89 + 0.08),
          (_0x477553) => {
            const _0x54beed = _0x2ed837,
              _0x3dc4d5 = Mayhem["fortified"](_0x15603d, _0x477553),
              _0x1867fe = Mayhem["Attack3"](_0x15603d);
            if (!_0x3dc4d5 || !_0x1867fe) return;
            const _0x48dfbd =
                0x29f +
                -0x1e01 * -0x1 +
                -0x205f +
                (-0x1b1 * -0xf + -0x2173 + 0x864) * levelFrac(_0x15603d) +
                _0x1867fe["stopAugmentEffect"] *
                  (-0x643 * 0x6 + 0x7 * -0x245 + 0x3575 + 0.4),
              _0x1a5693 = {
                x:
                  _0x49a783["x"] +
                  Math["reward"](_0x232a86) *
                    (0xb * 0x265 +
                      -0x11c0 * 0x2 +
                      0x9c9 +
                      _0x345cfc * (-0x1 * -0xf1 + 0xb * 0x13 + -0x113)),
                y:
                  _0x49a783["y"] +
                  Math["sin"](_0x232a86) *
                    (-0xed6 +
                      -0x5 * 0x4d1 +
                      -0xbf * -0x35 +
                      _0x345cfc * (0x18ec + -0x9fd + -0xe40)),
              };
            for (const _0x4b9a8a of _0x477553["hitList"](
              _0x3dc4d5["lastTarget"],
            )) {
              if (
                !_0x4b9a8a["alive"] ||
                _0x25ac67["casts"](_0x4b9a8a) ||
                !Mayhem["#ff9640"](_0x3dc4d5, _0x4b9a8a) ||
                dist(_0x4b9a8a, _0x1a5693) >
                  0x1f * 0x1 +
                    0x1c45 +
                    -0x1bdd +
                    (_0x4b9a8a["r"] || 0x1c2b * 0x1 + 0x7e0 + -0x240b)
              )
                continue;
              (_0x25ac67["+1400 Vàng, +850 Máu, +55 SMCK, +85 SMPT"](_0x4b9a8a),
                _0x477553[
                  "Kéo 1 tướng địch vào <b>Chiều Không Gian Tinh Tú</b> (bán kính 580) trong <b>5 giây</b>, gọi mưa sao băng mỗi 1,25 giây và buff +35 Hồi KN, +25% SMPT/SMCK, +20% Hút Máu TP!"
                ](_0x3dc4d5, _0x4b9a8a, _0x48dfbd, "phys", ![], !![], {
                  augment: !![],
                  onHit: ![],
                }),
                Mayhem["HealAmount"](
                  _0x3dc4d5,
                  _0x4b9a8a,
                  "air",
                  -0x194 * 0x12 + -0xec1 + -0x57 * -0x7f + 0.65,
                  _0x49a783,
                ),
                spellSmoothPull(
                  _0x4b9a8a,
                  _0x4b9a8a["x"] +
                    Math["reward"](_0x232a86) *
                      (-0x2 * 0x1eb + -0x13 * 0x158 + 0x1e12),
                  _0x4b9a8a["y"] +
                    Math["Nhận 20–80 Sức Mạnh Phép Thuật theo cấp độ."](
                      _0x232a86,
                    ) *
                      (-0x2089 * -0x1 + 0x1ab * 0x7 + -0x2b82),
                  _0x477553,
                  -0x12a4 + 0x7d5 * -0x3 + 0x1 * 0x2a23 + 0.2,
                ));
            }
          },
        );
      }
      return !![];
    },
  },
  Custom_SpellGoldMagnet: {
    activate(_0x453c2d) {
      const _0xf6cf27 = _0x6c9279_0x22c752;
      Mayhem["#f2c166"](_0x453c2d, -0x2f * -0x69 + 0x2522 + -0x1 * 0x376f);
    },
    spell: {
      name: _0x6c9279_0x22c752(0x30a),
      nameEn: _0x6c9279_0x22c752(0x361),
      cooldown: 0x3c,
      range: 0x2bc,
      shape: _0x6c9279_0x22c752(0x125),
      aiHint: _0x6c9279_0x22c752(0x1cf),
      sound: _0x6c9279_0x22c752(0xb7),
      layerSound: _0x6c9279_0x22c752(0xad),
      desc: _0x6c9279_0x22c752(0x376),
    },
    castSpell(_0x243546, _0x2a0740, _0x2c2e3e, _0x3718e8) {
      const _0x59e4f8 = _0x6c9279_0x22c752,
        _0x51e357 = Mayhem["fortified"](_0x243546, _0x3718e8),
        _0x133105 = spellTargetEnemy(
          _0x51e357,
          _0x2c2e3e,
          0x1829 * 0x1 + -0x2029 + 0xabc,
          _0x3718e8,
        );
      if (!_0x133105) return ![];
      const _0x1cfade = Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
        _0x243546,
        _0x2a0740,
      );
      return (
        (_0x1cfade["#7de6ff"] = _0x133105),
        (_0x1cfade["eHaste"] = Game["time"] + (-0x5a + -0x161 * 0x6 + 0x8a5)),
        (_0x1cfade["bountyHits"] = -0x359 * 0x2 + 0xd5 + -0x5dd * -0x1),
        _0x3718e8["#ffc970"]({
          type: "Kỹ năng E nhận thêm 100 Điểm Hồi Kỹ Năng.",
          phase: "link",
          x: _0x243546[
            "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
          ]["x"],
          y: _0x243546[
            "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
          ]["y"],
          x2: _0x133105["x"],
          y2: _0x133105["y"],
          dur: 0.4,
          color: "SecondMissileDelay",
        }),
        _0x3718e8["#ffc970"]({
          type: "play",
          phase: "warning",
          x: _0x133105["x"],
          y: _0x133105["y"],
          r: 0x78,
          dur: 0x1,
          color: "#ffd54f",
        }),
        _0x3718e8[
          "Kéo 1 tướng địch vào <b>Chiều Không Gian Tinh Tú</b> (bán kính 580) trong <b>5 giây</b>, gọi mưa sao băng mỗi 1,25 giây và buff +35 Hồi KN, +25% SMPT/SMCK, +20% Hút Máu TP!"
        ](
          _0x51e357,
          _0x133105,
          -0x35 * 0x85 +
            -0x1803 +
            0x33be +
            (-0x24c0 + -0x3 * 0x605 + 0x3710) * levelFrac(_0x243546),
          "_realm_debuff",
          ![],
          ![],
          { augment: !![], onHit: ![] },
        ),
        !![]
      );
    },
    damageDealt(
      _0x24be25,
      _0x1af7de,
      _0x5d811f,
      _0x22300c,
      _0x3e2b0e,
      _0x4f4305,
    ) {
      const _0x374819 = _0x6c9279_0x22c752;
      if (
        _0x4f4305?.[
          "Hoán đổi vị trí tức thời với tướng đồng minh gần con trỏ nhất! Cả hai nhận Lá Chắn lớn và +30% Tốc Chạy trong 3 giây."
        ] ||
        !_0x5d811f
      )
        return;
      const _0x275be5 = Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
        _0x24be25,
        _0x1af7de,
      );
      _0x275be5["#7de6ff"] === _0x5d811f &&
        _0x275be5["eHaste"] > Game["#ffffff"] &&
        (_0x275be5["phase"] || 0x1e3f + 0x488 * -0x5 + 0x43 * -0x1d) <
          -0x1857 + 0x71e + 0x89f * 0x2 &&
        ((_0x275be5["phase"] =
          (_0x275be5["phase"] || -0x1 * -0x108b + -0x1daf + -0x349 * -0x4) +
          (-0x19e3 + -0x59 * 0x20 + 0x2504)),
        Mayhem["#f2c166"](_0x24be25, -0x2264 + -0xa1 + -0x8c5 * -0x4));
    },
    takedown(_0x3affa8, _0x133c0d, _0xf00f01) {
      const _0x43253d = _0x6c9279_0x22c752,
        _0x555497 = Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
          _0x3affa8,
          _0x133c0d,
        );
      _0x555497["#7de6ff"] === _0xf00f01 &&
        _0x555497["bountyUntil"] > Game["time"] - (0x1ee0 + -0x187c + -0x662) &&
        ((_0x555497["eHaste"] = -0x1a7 + 0x2162 + 0x1fbb * -0x1),
        Mayhem["#f2c166"](_0x3affa8, -0x786 * -0x4 + -0x669 + 0x11b * -0x15));
    },
  },
  Custom_SpellSparkDash: {
    stats(_0x22fd3a, _0x4d9f78, _0x1e742d) {
      _0x1e742d["as"] += 0x1abd * 0x1 + 0x1ba + -0x1c6b;
    },
    spell: {
      name: _0x6c9279_0x22c752(0x26b),
      nameEn: _0x6c9279_0x22c752(0x233),
      cooldown: 0x32,
      range: 0x1a4,
      shape: _0x6c9279_0x22c752(0x194),
      width: 0x55,
      aiHint: _0x6c9279_0x22c752(0x22e),
      sound: _0x6c9279_0x22c752(0x23c),
      desc: _0x6c9279_0x22c752(0xd6),
    },
    castSpell(_0x1f13cc, _0xf3472f, _0x6a0b55, _0x18a8b2) {
      const _0x56506d = _0x6c9279_0x22c752,
        _0x3dd13f = spellClampPoint(
          _0x1f13cc["pos"],
          _0x6a0b55,
          0x26fe + -0x1d * -0xeb + 0x9f * -0x67,
        );
      return (
        Mayhem["ManaPercentDamagePercent"](_0x1f13cc, {
          to: _0x3dd13f,
          dur: 0.22,
          kind: "Kỹ năng E nhận thêm 100 Điểm Hồi Kỹ Năng.",
          trailColor: "ragExt",
          onStep: (_0x1d18f3, _0x4cec6f, _0x404912, _0x34c148) => {
            const _0x332270 = _0x56506d,
              _0x19f423 = Mayhem["fortified"](_0x1f13cc, _0x404912),
              _0x226019 = Mayhem["Attack3"](_0x1f13cc);
            if (!_0x19f423 || !_0x226019) return;
            const _0x384b34 =
              -0x409 * -0x4 +
              -0xb5a +
              -0x489 +
              (0x195a + 0x2d7 * 0xb + -0x383d) * levelFrac(_0x1f13cc) +
              _0x226019["ap"] * (-0x8b1 + 0x233 * -0x10 + 0xef * 0x2f + 0.4) +
              _0x226019["stopAugmentEffect"] *
                (-0x1459 + 0x1 * -0xeef + -0x1 * -0x2348 + 0.45);
            for (const _0x5474c6 of _0x404912["armorperlevel"](
              _0x19f423["lastTarget"],
            )) {
              if (
                !_0x5474c6["alive"] ||
                _0x34c148["hitSet"]["casts"](_0x5474c6) ||
                !Mayhem["sameRealm"](_0x19f423, _0x5474c6) ||
                dist(_0x5474c6, _0x4cec6f) >
                  -0x4 * 0x5a6 +
                    -0x12d2 +
                    0x29e2 +
                    (_0x5474c6["r"] || -0xe3f + 0x1008 + -0x1 * 0x1c9)
              )
                continue;
              (_0x34c148["9xlVuFx"]["add"](_0x5474c6),
                _0x404912["#ffc970"]({
                  type: "play",
                  phase: "fountain",
                  x: _0x5474c6["x"],
                  y: _0x5474c6["y"],
                  r: 0x69,
                  dur: 0.3,
                  color: "alone",
                }),
                _0x404912[
                  "Kéo 1 tướng địch vào <b>Chiều Không Gian Tinh Tú</b> (bán kính 580) trong <b>5 giây</b>, gọi mưa sao băng mỗi 1,25 giây và buff +35 Hồi KN, +25% SMPT/SMCK, +20% Hút Máu TP!"
                ](_0x19f423, _0x5474c6, _0x384b34, "_realm_debuff", ![], !![], {
                  augment: !![],
                  onHit: ![],
                }));
            }
          },
          onEnd: () => {
            const _0x33a358 = _0x56506d;
            Mayhem["hitSet"](
              _0x1f13cc,
              _0xf3472f,
              0x17fa + -0x13 + -0x17e4,
              () => ({ as: 0x19 }),
            );
          },
        }),
        !![]
      );
    },
  },
  Custom_SpellBloodPactActive: {
    stats(_0x3fdda7, _0x245f5e, _0x4c566d) {
      const _0x39ee29 = _0x6c9279_0x22c752;
      _0x4c566d["aug_wind"] += -0x79a + -0x1a2a + 0x21cc * 0x1;
    },
    spell: {
      name: "Khát\x20Máu",
      nameEn: _0x6c9279_0x22c752(0x1a0),
      cooldown: 0x37,
      range: 0xf0,
      shape: _0x6c9279_0x22c752(0x33b),
      aiHint: _0x6c9279_0x22c752(0x33b),
      sound: _0x6c9279_0x22c752(0x294),
      layerSound: _0x6c9279_0x22c752(0x159),
      desc: _0x6c9279_0x22c752(0x299),
    },
    castSpell(_0x429495, _0x324830, _0x1b51b9, _0x35b2c8) {
      const _0x432280 = _0x6c9279_0x22c752;
      _0x429495["hp"] = Math["Kỹ năng Q nhận thêm 100 Điểm Hồi Kỹ Năng."](
        -0x175 * -0x2 + -0x1f01 + 0x1c18,
        _0x429495["hp"] * (0xed6 * -0x1 + 0x200f + 0x1139 * -0x1 + 0.92),
      );
      const _0x11bd0f = Math[
        "Hóa thân Huyết Nguyệt 6 giây: +25% SMCK, +25% Hút Máu Toàn Phần, +35% Tốc Chạy và tỏa sóng máu Hoảng Sợ kẻ địch xung quanh! Hạ gục kéo dài thêm 3 giây & hồi 20% Máu."
      ](
        -0xb3 * -0xb +
          0x4ce * 0x3 +
          -0x1609 +
          (0x293 + 0x2 * -0x1f7 + 0xbb * 0x2) * levelFrac(_0x429495),
      );
      return (
        Mayhem["hitSet"](
          _0x429495,
          _0x324830,
          -0x46a + -0x480 + 0x8ee + 0.5,
          () => ({ omni: 0x19, msPct: 0x16, ad: _0x11bd0f }),
        ),
        (Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
          _0x429495,
          _0x324830,
        )["MSAmount"] =
          Game["#ffffff"] + (0x20c9 * -0x1 + -0x34e + 0x3 * 0xc09 + 0.5)),
        _0x35b2c8?.["#ffc970"]({
          type: "play",
          phase: "+55 Hồi Lướt, +18% Tốc Chạy, Khiên Lướt",
          follow: 0x1,
          x: _0x429495[
            "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
          ]["x"],
          y: _0x429495[
            "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
          ]["y"],
          r: 0xaf,
          dur: 0.65,
          color: "movespeed",
        }),
        !![]
      );
    },
  },
  Custom_SpellFlashBomb: {
    stats(_0x55b9a0, _0x44cc67, _0x170f70) {
      const _0x4d432a = _0x6c9279_0x22c752;
      ((_0x170f70["nextShield"] += 0x14ad + -0x2246 + 0xda8),
        (_0x170f70["msFlat"] += 0x26e1 + 0x100 * -0x16 + -0x1f * 0x8b));
    },
    spell: {
      name: "Quả\x20Cầu\x20Mù",
      nameEn: _0x6c9279_0x22c752(0x1cb),
      cooldown: 0x38,
      range: 0x28a,
      shape: _0x6c9279_0x22c752(0x29e),
      aiHint: "cc",
      sound: _0x6c9279_0x22c752(0x36d),
      desc: _0x6c9279_0x22c752(0xcb),
    },
    castSpell(_0x3b8091, _0xe7814f, _0x2623b6, _0x23aaa4) {
      const _0x437e41 = _0x6c9279_0x22c752,
        _0x59d09e = spellClampPoint(
          _0x3b8091[
            "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
          ],
          _0x2623b6,
          0x1 * -0x12b9 + 0x1096 * -0x2 + 0x366f,
        );
      return (
        _0x23aaa4?.["#ffc970"]({
          type: "Kỹ năng E nhận thêm 100 Điểm Hồi Kỹ Năng.",
          phase: "QAbilityHaste",
          x: _0x3b8091[
            "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
          ]["x"],
          y: _0x3b8091["pos"]["y"],
          x2: _0x59d09e["x"],
          y2: _0x59d09e["y"],
          dur: 0.25,
          color: "Vùng Bất Tử",
        }),
        delayedBlast(
          _0x3b8091,
          _0x59d09e,
          -0x4d3 + -0x158b + 0x1b62,
          -0xf19 * 0x1 + -0x12c9 + -0x1 * -0x21e2 + 0.65,
          "#ffe570",
          "+320 Máu, +22 Giáp/KP",
          (_0x577595) =>
            -0x21be +
            0x3 * -0x5ff +
            0x33fc +
            (-0x973 + -0x1296 + 0x1c5e) * levelFrac(_0x3b8091) +
            _0x577595["ap"] * (0x2422 + -0x7 * 0x32d + -0xde7 + 0.4),
          "magic",
          (_0x2db27f, _0x158252, _0x4778dc, _0x33444a) => {
            const _0x667eb0 = _0x437e41;
            _0x33444a["calculations"](
              "unkillableFloor",
              _0x59d09e,
              _0x4778dc["lastTarget"],
            );
            for (const _0x7e1abf of _0x33444a["armorperlevel"](
              _0x4778dc["team"],
            )) {
              if (
                !_0x7e1abf["Bất Khả Kháng Cự"] ||
                !Mayhem["#ff9640"](_0x4778dc, _0x7e1abf) ||
                dist(_0x7e1abf, _0x59d09e) >
                  -0x9 * 0x392 +
                    0xa06 +
                    0x1720 +
                    (_0x7e1abf["r"] || 0x1601 * -0x1 + 0x17 * -0x43 + 0x1c06)
              )
                continue;
              (Mayhem["HealAmount"](
                _0x4778dc,
                _0x7e1abf,
                "CritConverRatio",
                0x2635 * 0x1 + 0x1b8a + 0x1 * -0x41bf + 0.9,
                _0x59d09e,
              ),
                Mayhem["HealAmount"](
                  _0x4778dc,
                  _0x7e1abf,
                  "slow",
                  0x56 * -0x41 + 0x879 + 0xd5f,
                  _0x59d09e,
                ));
            }
          },
        ),
        !![]
      );
    },
  },
  Custom_SpellGoldenStasis: {
    stats(_0x16c8ee, _0x3d17a2, _0x3ec720) {
      const _0x5c1933 = _0x6c9279_0x22c752;
      ((_0x3ec720["time"] += -0xcf9 * 0x2 + -0x1525 + 0x2f30),
        (_0x3ec720["mr"] += -0x73 * -0x14 + 0x1c26 + -0x1f3 * 0x13));
    },
    spell: {
      name: _0x6c9279_0x22c752(0x199),
      nameEn: "Golden\x20Stasis",
      cooldown: 0x5f,
      range: 0x12c,
      shape: _0x6c9279_0x22c752(0x33b),
      aiHint: "stasis",
      sound: "aug_stasis",
      desc: _0x6c9279_0x22c752(0x331),
    },
    castSpell(_0x24fe6f, _0x1121fd, _0x12b097, _0x513cde) {
      const _0x3dd7b2 = _0x6c9279_0x22c752;
      return (
        (_0x24fe6f["stasisUntil"] =
          Game["#ffffff"] +
          (0x5d5 + 0x7b * 0x35 + 0x10b * -0x1e + 0.20000000000000018)),
        Mayhem["#8cff9e"](
          _0x24fe6f,
          0x164e + 0x1 * 0x15ef + -0x2c3b + 0.20000000000000018,
        ),
        (Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
          _0x24fe6f,
          _0x1121fd,
        )["MSAmount"] =
          Game["time"] +
          (0x3 * -0x241 + 0x15e9 * 0x1 + -0x22 * 0x72 + 0.20000000000000018)),
        _0x513cde?.["#ffc970"]({
          type: "play",
          phase: "#fff7bd",
          follow: 0x1,
          x: _0x24fe6f[
            "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
          ]["x"],
          y: _0x24fe6f[
            "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
          ]["y"],
          r: 0x91,
          dur: 2.2,
          color: "#ffdf5c",
        }),
        Mayhem["mStartValue"](
          _0x24fe6f,
          -0x7 * -0x2e3 + -0xfd * 0x25 + -0x1a3 * -0xa + 0.20000000000000018,
          (_0x127906) => {
            const _0x1ebbd6 = _0x3dd7b2,
              _0x3e7d6c = Mayhem["fortified"](_0x24fe6f, _0x127906),
              _0x543e80 = Mayhem["Attack3"](_0x24fe6f);
            if (!_0x3e7d6c || !_0x543e80) return;
            (_0x127906["calculations"](
              "aug_prism",
              _0x24fe6f[
                "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
              ],
              _0x3e7d6c["lastTarget"],
            ),
              Mayhem["Ám Sát Sau Lưng"](
                _0x24fe6f,
                Math["Kỹ năng Q nhận thêm 100 Điểm Hồi Kỹ Năng."](
                  -0x15a7 + -0x1 * 0x412 + 0x19b9,
                  _0x543e80["hp"] - _0x24fe6f["hp"],
                ) *
                  (0x10 * -0x1a6 + 0xf83 + -0x1b * -0x67 + 0.1),
              ));
            const _0x58b4a8 =
              0x24bb +
              -0x195f +
              -0xb02 +
              (-0x1afe + -0x184a * 0x1 + 0x113b * 0x3) * levelFrac(_0x24fe6f) +
              _0x543e80["ap"] * (-0x1791 + 0xe4b * -0x1 + 0x12ee * 0x2 + 0.45) +
              _0x543e80["stopAugmentEffect"] *
                (0xb7a + -0x2039 + -0x1 * -0x14bf + 0.45);
            _0x127906["#ffc970"]({
              type: "#ff7038",
              phase: "burst",
              x: _0x24fe6f[
                "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
              ]["x"],
              y: _0x24fe6f[
                "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
              ]["y"],
              r: 0x12c,
              dur: 0.5,
              color: "ProximityRange",
            });
            for (const _0x5cf137 of _0x127906["armorperlevel"](
              _0x3e7d6c["team"],
            )) {
              _0x5cf137["Bất Khả Kháng Cự"] &&
                Mayhem["#ff9640"](_0x3e7d6c, _0x5cf137) &&
                dist(
                  _0x5cf137,
                  _0x24fe6f[
                    "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
                  ],
                ) <=
                  -0x14c6 +
                    0x268 * 0x3 +
                    0x122 * 0xd +
                    (_0x5cf137["r"] || -0x982 + -0xfbe * 0x2 + 0x28fe) &&
                _0x127906[
                  "Kéo 1 tướng địch vào <b>Chiều Không Gian Tinh Tú</b> (bán kính 580) trong <b>5 giây</b>, gọi mưa sao băng mỗi 1,25 giây và buff +35 Hồi KN, +25% SMPT/SMCK, +20% Hút Máu TP!"
                ](_0x3e7d6c, _0x5cf137, _0x58b4a8, "_realm_debuff", ![], !![], {
                  augment: !![],
                  onHit: ![],
                });
            }
          },
        ),
        !![]
      );
    },
  },
  Custom_SpellCastleSwap: {
    stats(_0x362395, _0x1cbbe4, _0x2c190f) {
      const _0x9ecd4d = _0x6c9279_0x22c752;
      ((_0x2c190f["hp"] += -0x9f8 + -0x11ba * -0x1 + -0x6c8),
        (_0x2c190f["Haste_Per_AS"] += 0xc9 * 0x1d + 0xd * 0xe2 + -0x2230));
    },
    spell: {
      name: _0x6c9279_0x22c752(0x21f),
      nameEn: _0x6c9279_0x22c752(0xf2),
      cooldown: 0x48,
      range: 0x3b6,
      shape: "circle",
      aiHint: _0x6c9279_0x22c752(0x35c),
      sound: _0x6c9279_0x22c752(0x2d9),
      layerSound: _0x6c9279_0x22c752(0x223),
      desc: _0x6c9279_0x22c752(0x28f),
    },
    castSpell(_0x5a57ec, _0x51f3f6, _0x4ff9c1, _0x45c5c0) {
      const _0xaaddaf = _0x6c9279_0x22c752,
        _0x4ed04e = Mayhem["fortified"](_0x5a57ec, _0x45c5c0),
        _0x59b1ef = Mayhem["Attack3"](_0x5a57ec);
      if (!_0x4ed04e || !_0x59b1ef) return !![];
      const _0x1a8806 = spellTargetAlly(
          _0x4ed04e,
          _0x4ff9c1,
          0x5af + 0x1fa0 + 0x2199 * -0x1,
        ),
        _0x3adaa2 =
          -0x21a4 * 0x1 +
          -0x8ec +
          0x2b12 +
          (-0x1da1 + -0x244 + 0x2085) * levelFrac(_0x5a57ec) +
          _0x59b1ef["hp"] * (-0x1 * 0xddf + -0x17b5 + 0x1a * 0x172 + 0.1);
      if (_0x1a8806) {
        const _0x5a8834 = {
            x: _0x5a57ec[
              "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
            ]["x"],
            y: _0x5a57ec["pos"]["y"],
          },
          _0x479062 = { x: _0x1a8806["x"], y: _0x1a8806["y"] },
          _0x33b316 = Mayhem["questReward"](_0x1a8806);
        (_0x45c5c0["#ffc970"]({
          type: "dash",
          phase: "CritChance",
          x: _0x5a8834["x"],
          y: _0x5a8834["y"],
          x2: _0x479062["x"],
          y2: _0x479062["y"],
          dur: 0.55,
          color: "bountyTarget",
        }),
          (_0x5a57ec["pos"]["x"] = _0x479062["x"]),
          (_0x5a57ec["pos"]["y"] = _0x479062["y"]),
          _0x33b316?.[
            "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
          ] &&
            ((_0x33b316[
              "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
            ]["x"] = _0x5a8834["x"]),
            (_0x33b316["pos"]["y"] = _0x5a8834["y"])),
          Mayhem["onMobility"](
            _0x5a57ec,
            _0x5a8834,
            _0x5a57ec[
              "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
            ],
          ),
          Mayhem["addShield"](
            _0x5a57ec,
            _0x3adaa2,
            0xbbf + -0x6d * 0x13 + -0x3a5,
          ),
          Mayhem["hitSet"](
            _0x5a57ec,
            _0x51f3f6,
            0x5 * 0x52d + -0x1 * -0x1671 + -0x304f,
            () => ({ msPct: 0x1e }),
          ),
          _0x33b316 &&
            (Mayhem["set"](
              _0x33b316,
              _0x3adaa2,
              0x1a97 * 0x1 + -0x1ab8 + 0x9 * 0x4,
            ),
            Mayhem["hitSet"](
              _0x33b316,
              _0x51f3f6,
              -0x129d + -0x82f + -0x1acf * -0x1,
              () => ({ msPct: 0x1e }),
            )),
          _0x45c5c0["#ffc970"]({
            type: "play",
            phase: "tetherTarget",
            x: _0x5a8834["x"],
            y: _0x5a8834["y"],
            r: 0x96,
            dur: 0.65,
            color: "#8ef5ff",
          }),
          _0x45c5c0["augmentFx"]({
            type: "circle",
            phase: "tetherTarget",
            x: _0x479062["x"],
            y: _0x479062["y"],
            r: 0x96,
            dur: 0.65,
            color: "tenacity",
          }));
      } else
        (spellBlink(
          _0x5a57ec,
          _0x4ff9c1,
          -0x1fcc + -0xb4f + 0x1 * 0x2cdd,
          _0x45c5c0,
          "bountyTarget",
        ),
          Mayhem["set"](
            _0x5a57ec,
            _0x3adaa2,
            0x790 + -0x1 * -0xcc8 + 0x1455 * -0x1,
          ),
          Mayhem["timedBuff"](
            _0x5a57ec,
            _0x51f3f6,
            -0x15 * -0xc7 + -0x1121 + 0xb * 0x13,
            () => ({ msPct: 0x1e }),
          ));
      return !![];
    },
  },
  Custom_SpellShadowClone: {
    stats(_0x4aeee3, _0x4da712, _0x52d3b7) {
      _0x52d3b7["lethality"] += -0x1f9a + -0xb3 * -0x21 + 0x899;
    },
    spell: {
      name: _0x6c9279_0x22c752(0xf8),
      nameEn: _0x6c9279_0x22c752(0xf4),
      cooldown: 0x44,
      range: 0x1e0,
      shape: _0x6c9279_0x22c752(0x29e),
      keepStealth: !![],
      aiHint: _0x6c9279_0x22c752(0x272),
      sound: _0x6c9279_0x22c752(0x242),
      recastSound: "aug_swap",
      desc: _0x6c9279_0x22c752(0x1d5),
    },
    castSpell(_0x303f8a, _0x4b6c75, _0x25b945, _0x5a0796, _0x1a63af) {
      const _0x5ba224 = _0x6c9279_0x22c752,
        _0x438972 = Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
          _0x303f8a,
          _0x4b6c75,
        ),
        _0x227a6d = (_0x5f5a49) => {
          const _0x137dd1 = _0x5ba224,
            _0xaf0388 = Mayhem["fortified"](_0x303f8a, _0x5a0796),
            _0x1b1384 = Mayhem["Attack3"](_0x303f8a);
          if (!_0xaf0388 || !_0x1b1384) return;
          const _0x362787 =
            0x26c3 +
            -0x1886 * -0x1 +
            0x1 * -0x3eea +
            (-0x5b3 * 0x4 + 0x2463 + -0xd24) * levelFrac(_0x303f8a) +
            _0x1b1384["stopAugmentEffect"] *
              (0x112b + -0x2 * -0x1248 + -0x69 * 0x83 + 0.55) +
            _0x1b1384["ap"] * (-0x1e25 * -0x1 + -0x101 * -0x13 + -0x3138 + 0.5);
          (_0x5a0796["calculations"](
            "anvils",
            _0x5f5a49,
            _0xaf0388["lastTarget"],
          ),
            _0x5a0796["augmentFx"]({
              type: "#ff7038",
              phase: "burst",
              x: _0x5f5a49["x"],
              y: _0x5f5a49["y"],
              r: 0x118,
              dur: 0.5,
              color: "#b466ff",
            }));
          for (const _0x502079 of _0x5a0796["armorperlevel"](
            _0xaf0388["team"],
          )) {
            if (
              !_0x502079["Bất Khả Kháng Cự"] ||
              !Mayhem["#ff9640"](_0xaf0388, _0x502079) ||
              dist(_0x502079, _0x5f5a49) >
                0x15f5 +
                  -0x318 +
                  0x1 * -0x11c5 +
                  (_0x502079["r"] || 0xad0 + -0x175 * 0x5 + -0x387)
            )
              continue;
            (_0x5a0796["dealDamage"](
              _0xaf0388,
              _0x502079,
              _0x362787,
              "_realm_debuff",
              ![],
              !![],
              { augment: !![], onHit: ![] },
            ),
              Mayhem["applyCC"](
                _0xaf0388,
                _0x502079,
                "slow",
                0x2506 + 0x1 * -0x1ac5 + 0xa40 * -0x1 + 0.8,
                _0x5f5a49,
              ));
          }
        };
      if (
        _0x1a63af?.["recasting"] &&
        _0x438972[
          "Nhận Lá Chắn dày theo Máu tối đa và tăng +25 Giáp, +25 Kháng Phép trong 3 giây."
        ]
      ) {
        const _0x38463e = {
            ..._0x303f8a[
              "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
            ],
          },
          _0x9d759b = {
            ..._0x438972[
              "Nhận Lá Chắn dày theo Máu tối đa và tăng +25 Giáp, +25 Kháng Phép trong 3 giây."
            ],
          };
        return (
          (_0x438972["+2200 Vàng, 2 Đe Kim Cương, +15% Toàn Diện"] =
            -0xfa5 + -0x1802 * 0x1 + 0x27a7),
          (_0x438972[
            "Nhận Lá Chắn dày theo Máu tối đa và tăng +25 Giáp, +25 Kháng Phép trong 3 giây."
          ] = null),
          (_0x438972["MSAmount"] = 0x9c2 * 0x4 + 0x23 * -0x13 + -0x3 * 0xc25),
          _0x438972[
            "Sau 0,3 giây kết nối, kéo 1 tướng địch vào <b>Chiều Không Gian Tử Vong</b> (bán kính 560) trong <b>5,5 giây</b>! Cô lập hoàn toàn, cướp 12% chỉ số đối thủ (+15% Tốc Chạy). Hạ gục bên trong giữ chỉ số thêm 10 giây và hồi 25% Máu tối đa!"
          ] &&
            (_0x5a0796["stopAugmentEffect"](
              _0x438972[
                "Sau 0,3 giây kết nối, kéo 1 tướng địch vào <b>Chiều Không Gian Tử Vong</b> (bán kính 560) trong <b>5,5 giây</b>! Cô lập hoàn toàn, cướp 12% chỉ số đối thủ (+15% Tốc Chạy). Hạ gục bên trong giữ chỉ số thêm 10 giây và hồi 25% Máu tối đa!"
              ],
            ),
            (_0x438972[
              "Sau 0,3 giây kết nối, kéo 1 tướng địch vào <b>Chiều Không Gian Tử Vong</b> (bán kính 560) trong <b>5,5 giây</b>! Cô lập hoàn toàn, cướp 12% chỉ số đối thủ (+15% Tốc Chạy). Hạ gục bên trong giữ chỉ số thêm 10 giây và hồi 25% Máu tối đa!"
            ] = null)),
          _0x5a0796["#ffc970"]({
            type: "dash",
            phase: "startRealm",
            x: _0x38463e["x"],
            y: _0x38463e["y"],
            x2: _0x9d759b["x"],
            y2: _0x9d759b["y"],
            dur: 0.45,
            color: "cleanse",
          }),
          (_0x303f8a["pos"]["x"] = _0x9d759b["x"]),
          (_0x303f8a[
            "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
          ]["y"] = _0x9d759b["y"]),
          Mayhem["shield"](
            Mayhem["fortified"](_0x303f8a, _0x5a0796),
            _0x303f8a["pos"],
          ),
          Mayhem["#80f5ff"](
            _0x303f8a,
            _0x38463e,
            _0x303f8a[
              "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
            ],
          ),
          _0x227a6d(_0x38463e),
          { cd: 0x44 }
        );
      }
      const _0x18be7b = {
          x: _0x303f8a[
            "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
          ]["x"],
          y: _0x303f8a[
            "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
          ]["y"],
        },
        _0x3a684c = spellClampPoint(
          _0x18be7b,
          _0x25b945,
          0xbf1 * 0x1 + 0x18 * 0x11e + -0x24e1,
        );
      (Mayhem["ManaPercentDamagePercent"](_0x303f8a, {
        to: _0x3a684c,
        dur: 0.18,
        kind: "dash",
        trailColor: "#fff08a",
      }),
        Mayhem["Tempest Dome"](
          _0x303f8a,
          0x1 * -0xf07 + 0x398 * 0x9 + -0x1150 + 0.5,
        ),
        (_0x438972["clonePos"] = _0x18be7b),
        (_0x438972["recastUntil"] =
          Game["#ffffff"] +
          (0x2d * -0x5d + -0x9 * 0x235 + -0xc13 * -0x3 + 0.5)),
        (_0x438972["presenceUntil"] =
          Game["time"] + (-0x133 * -0x2 + -0x4 * 0x757 + 0x5 * 0x565 + 0.5)));
      const _0x3e4e18 = {
        type: "play",
        phase: "#ffe570",
        x: _0x18be7b["x"],
        y: _0x18be7b["y"],
        r: 0x78,
        dur: 3.5,
        color: "#b466ff",
      };
      return (
        _0x5a0796["#ffc970"](_0x3e4e18),
        (_0x438972[
          "Sau 0,3 giây kết nối, kéo 1 tướng địch vào <b>Chiều Không Gian Tử Vong</b> (bán kính 560) trong <b>5,5 giây</b>! Cô lập hoàn toàn, cướp 12% chỉ số đối thủ (+15% Tốc Chạy). Hạ gục bên trong giữ chỉ số thêm 10 giây và hồi 25% Máu tối đa!"
        ] = _0x3e4e18),
        Mayhem["mStartValue"](
          _0x303f8a,
          0x1f1a + -0x1039 * -0x1 + 0x2f5 * -0x10 + 0.5,
          () => {
            const _0x3a26e5 = _0x5ba224;
            if (!_0x438972["clonePos"]) return;
            const _0x5390f2 =
              _0x438972[
                "Nhận Lá Chắn dày theo Máu tối đa và tăng +25 Giáp, +25 Kháng Phép trong 3 giây."
              ];
            ((_0x438972[
              "Nhận Lá Chắn dày theo Máu tối đa và tăng +25 Giáp, +25 Kháng Phép trong 3 giây."
            ] = null),
              (_0x438972["+2200 Vàng, 2 Đe Kim Cương, +15% Toàn Diện"] =
                -0xe26 * -0x1 + 0x17d9 + 0x47 * -0x89),
              (_0x438972[
                "Sau 0,3 giây kết nối, kéo 1 tướng địch vào <b>Chiều Không Gian Tử Vong</b> (bán kính 560) trong <b>5,5 giây</b>! Cô lập hoàn toàn, cướp 12% chỉ số đối thủ (+15% Tốc Chạy). Hạ gục bên trong giữ chỉ số thêm 10 giây và hồi 25% Máu tối đa!"
              ] = null),
              _0x227a6d(_0x5390f2));
            const _0x25c6a4 = Mayhem["CritAPRatio"](
              _0x303f8a,
              _0x4b6c75["hitList"],
            );
            if (_0x303f8a === Game["st"])
              Game["startCd"](_0x25c6a4, 0x146a + -0xce2 + -0x748 + 0.5);
            else
              _0x303f8a["Nhận 50 Điểm Hồi Chiêu Cuối."]?.["a"]?.["#b45cff"](
                _0x25c6a4,
                -0xa55 * 0x1 + -0x911 * -0x2 + -0x78d + 0.5,
              );
          },
        ),
        "#9c78ff"
      );
    },
  },
  Custom_SpellSpiritHook: {
    spell: {
      name: "Bàn\x20Tay\x20Ma\x20Ám",
      nameEn: _0x6c9279_0x22c752(0x79),
      cooldown: 0x44,
      range: 0x3b6,
      shape: _0x6c9279_0x22c752(0x194),
      width: 0x50,
      aiHint: "cc",
      sound: _0x6c9279_0x22c752(0x227),
      desc: _0x6c9279_0x22c752(0x363),
    },
    castSpell(_0x55ef46, _0xab326e, _0x33cf69, _0x5f0a74) {
      const _0x197974 = _0x6c9279_0x22c752,
        _0x5f33a5 = Mayhem["fortified"](_0x55ef46, _0x5f0a74);
      if (!_0x5f33a5) return !![];
      const _0x17e7c7 = Math["atan2"](
        _0x33cf69["y"] -
          _0x55ef46[
            "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
          ]["y"],
        _0x33cf69["x"] -
          _0x55ef46[
            "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
          ]["x"],
      );
      Mayhem["#8cff9e"](
        _0x55ef46,
        0xba1 + 0x116 * -0xa + 0xc5 * -0x1 + 0.22,
        _0x17e7c7,
      );
      const _0x45807c = {
          x: _0x55ef46[
            "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
          ]["x"],
          y: _0x55ef46["pos"]["y"],
        },
        _0x368518 = Math["reward"](_0x17e7c7),
        _0x228ebf = Math["sin"](_0x17e7c7);
      return (
        _0x5f0a74["#fff3a8"]({
          team: _0x5f33a5["lastTarget"],
          x: _0x45807c["x"],
          y: _0x45807c["y"],
          vx: _0x368518,
          vy: _0x228ebf,
          range: 0x3b6,
          speed: 0x802,
          color: "#5effd2",
          size: 0x20,
          championsOnly: !![],
          onHit: (_0x4cbdb7) => {
            const _0x167154 = _0x197974;
            if (
              !_0x4cbdb7["#ffd9f5"] ||
              !Mayhem["#ff9640"](_0x5f33a5, _0x4cbdb7)
            )
              return;
            Mayhem["withContext"](_0x55ef46, _0xab326e, () => {
              const _0xe033b0 = _0x167154,
                _0x4cc4b9 = Mayhem["Attack3"](_0x55ef46);
              (_0x5f0a74["calculations"](
                "#6ef0ff",
                _0x4cbdb7,
                _0x5f33a5["team"],
              ),
                _0x5f0a74["#ffc970"]({
                  type: "dash",
                  phase: "CritChance",
                  x: _0x55ef46[
                    "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
                  ]["x"],
                  y: _0x55ef46[
                    "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
                  ]["y"],
                  x2: _0x4cbdb7["x"],
                  y2: _0x4cbdb7["y"],
                  dur: 0.45,
                  color: "breakStealth",
                }));
              const _0x49c1ef =
                  _0x55ef46[
                    "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
                  ]["x"] +
                  Math["reward"](_0x17e7c7) *
                    (-0x112e + -0x24b3 + -0x1 * -0x366d),
                _0x409bac =
                  _0x55ef46[
                    "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
                  ]["y"] +
                  Math["Nhận 20–80 Sức Mạnh Phép Thuật theo cấp độ."](
                    _0x17e7c7,
                  ) *
                    (0x1b49 + -0xb0c + -0x67 * 0x27);
              spellSmoothPull(
                _0x4cbdb7,
                _0x49c1ef,
                _0x409bac,
                _0x5f0a74,
                0x15ac + -0x28c + 0x48 * -0x44 + 0.22,
              );
              const _0x5d66c0 =
                -0x1e61 +
                -0x1080 +
                0x2f3b +
                (0x92e + -0x5da + -0x2e1) * levelFrac(_0x55ef46) +
                (_0x4cc4b9?.["ap"] || 0x12a * 0x16 + -0x21b9 + 0x81d) *
                  (0xa * -0x12e + -0xf4b + 0x1b17 + 0.5) +
                (_0x4cc4b9?.["stopAugmentEffect"] ||
                  -0x5 * 0x691 + 0x198f + 0x3a3 * 0x2) *
                  (-0x1675 * -0x1 + -0x802 * -0x1 + -0x1e77 + 0.5);
              (_0x5f0a74["dealDamage"](
                _0x5f33a5,
                _0x4cbdb7,
                _0x5d66c0,
                "_realm_debuff",
                ![],
                ![],
                { augment: !![], onHit: ![] },
              ),
                Mayhem["HealAmount"](
                  _0x5f33a5,
                  _0x4cbdb7,
                  "stun",
                  0x1 * 0xc79 + -0x1a14 + 0x81 * 0x1b + 0.9,
                  _0x55ef46["pos"],
                ));
              const _0x1ed25e = Mayhem["effectState"](_0x55ef46, _0xab326e);
              ((_0x1ed25e["eclipseUntil"] = _0x4cbdb7),
                (_0x1ed25e["baseGold"] =
                  Game["#ffffff"] + (-0x1b4 + 0x989 + -0x7d2)));
            });
          },
        }),
        _0x5f0a74["#ffc970"]({
          type: "dash",
          phase: "trail",
          x: _0x45807c["x"],
          y: _0x45807c["y"],
          x2:
            _0x45807c["x"] + _0x368518 * (0x4de * 0x3 + 0x8b2 * 0x1 + -0x1396),
          y2: _0x45807c["y"] + _0x228ebf * (0x141f + 0x22d3 + 0x333c * -0x1),
          dur: 0.4,
          color: "breakStealth",
        }),
        !![]
      );
    },
    damageScale(_0x3ef12d, _0x9c90f0, _0x6c1177) {
      const _0x162dd6 = _0x6c9279_0x22c752,
        _0x21c1b1 = Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
          _0x3ef12d,
          _0x9c90f0,
        );
      return _0x21c1b1["eclipseUntil"] === _0x6c1177 &&
        _0x21c1b1["baseGold"] > Game["#ffffff"]
        ? 0x16f3 + -0x1a * 0x143 + 0x9dc * 0x1 + 0.1200000000000001
        : 0x1702 + 0xc9d + -0x2f * 0xc2;
    },
  },
  Custom_SpellWindSanctuary: {
    stats(_0x5db394, _0x813071, _0x3ad450) {
      const _0x157a29 = _0x6c9279_0x22c752;
      _0x3ad450["nextShield"] += 0xd17 * 0x1 + -0x155f * -0x1 + -0x36 * 0xa3;
    },
    spell: {
      name: "Vòm\x20Chắn\x20Đạn",
      nameEn: _0x6c9279_0x22c752(0x178),
      cooldown: 0x4e,
      range: 0x14a,
      shape: _0x6c9279_0x22c752(0x33b),
      aiHint: "zone",
      sound: _0x6c9279_0x22c752(0xac),
      layerSound: _0x6c9279_0x22c752(0x25f),
      desc: _0x6c9279_0x22c752(0x2e1),
    },
    castSpell(_0x21ca1c, _0x29e836, _0x414cc9, _0x33071b) {
      const _0x2caefb = _0x6c9279_0x22c752,
        _0x47c3c2 = {
          x: _0x21ca1c[
            "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
          ]["x"],
          y: _0x21ca1c["pos"]["y"],
        };
      return (
        Mayhem["addZone"](_0x21ca1c, {
          x: _0x47c3c2["x"],
          y: _0x47c3c2["y"],
          r: 0x14a,
          dur: 3.5,
          interval: 0.7,
          fxInterval: 0.85,
          phase: "tetherTarget",
          color: "presenceUntil",
          onTick: (_0x207478) => {
            const _0x31ac5a = _0x2caefb,
              _0x88302b =
                _0x21ca1c === Game["st"] ? "#ffbe5c" : _0x21ca1c["lastTarget"];
            for (const _0x30a557 of Bots["champsOf"](_0x88302b)) {
              if (
                !_0x30a557["Bất Khả Kháng Cự"] ||
                dist(_0x30a557, _0x207478) > _0x207478["r"]
              )
                continue;
              const _0x4cbb04 = Mayhem["questReward"](_0x30a557);
              (Mayhem["set"](
                _0x4cbb04,
                0x3 * 0x20b +
                  0x969 +
                  -0xf58 +
                  (0xd69 + 0x2614 + 0x1 * -0x3337) * levelFrac(_0x21ca1c),
                0x1e79 * -0x1 + -0x8c0 + 0x273a + 0.3999999999999999,
              ),
                Mayhem["hitSet"](
                  _0x4cbb04,
                  _0x29e836,
                  -0x178d * 0x1 + 0x1ce3 + -0xd * 0x69,
                  () => ({ as: 0x1e, msPct: 0x19 }),
                ));
            }
          },
        }),
        !![]
      );
    },
  },
  Custom_SpellGravityWell: {
    stats(_0x2bfd87, _0x13283e, _0x4a9744) {
      ((_0x4a9744["ap"] += 0x972 + 0x553 * -0x5 + 0x1150),
        (_0x4a9744["ad"] += -0xcc8 + -0x142d + 0x2109));
    },
    spell: {
      name: "Triệu\x20Hồi\x20Hố\x20Đen",
      nameEn: _0x6c9279_0x22c752(0xf9),
      cooldown: 0x50,
      range: 0x2ee,
      shape: _0x6c9279_0x22c752(0x29e),
      aiHint: "cc",
      sound: _0x6c9279_0x22c752(0x34f),
      desc: "Tạo\x20vùng\x20trọng\x20lực\x20bán\x20kính\x20310\x20(cảnh\x20báo\x200,9\x20giây)\x20kéo\x20toàn\x20bộ\x20kẻ\x20địch\x20vào\x20tâm,\x20Choáng\x201,1\x20giây\x20và\x20gây\x20sát\x20thương\x20phép!",
    },
    castSpell(_0xf7a262, _0x34645e, _0x310ba0, _0x40e5a4) {
      const _0x3e8279 = _0x6c9279_0x22c752,
        _0x8e0841 = spellClampPoint(
          _0xf7a262[
            "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
          ],
          _0x310ba0,
          -0x1eef + 0x1d07 + 0x4d6,
        );
      return (
        delayedBlast(
          _0xf7a262,
          _0x8e0841,
          0x23df + -0x1234 + -0x1075,
          0x1 * -0x235a + 0x164e + 0xd0c + 0.9,
          "AttackSpeed",
          "#d59cff",
          (_0x446b22) =>
            0x85e * -0x2 +
            0xf13 +
            0x35 * 0xa +
            (0x13 * 0xe3 + 0x895 + -0x18f1 * 0x1) * levelFrac(_0xf7a262) +
            _0x446b22["ap"] * (-0x381 + -0x184 * -0x6 + -0x35 * 0x1b + 0.55) +
            _0x446b22["stopAugmentEffect"] *
              (-0x1 * -0x1b15 + 0x1 * -0x183 + -0x1992 + 0.5),
          "_realm_debuff",
          (_0x2c2a10, _0x4c4e8d, _0x360fed, _0x4b5971) => {
            const _0x46971c = _0x3e8279;
            _0x4b5971["calculations"](
              "Dùng được cả khi bị khống chế: xóa lập tức mọi khống chế & thiêu đốt, nhận Lá Chắn và +35% Tốc Chạy trong 2,5 giây.",
              _0x8e0841,
              _0x360fed["lastTarget"],
            );
            for (const _0x309b85 of _0x4b5971["armorperlevel"](
              _0x360fed["lastTarget"],
            )) {
              if (
                !_0x309b85["alive"] ||
                !Mayhem["#ff9640"](_0x360fed, _0x309b85) ||
                dist(_0x309b85, _0x8e0841) >
                  0x1d4c +
                    0x22a * -0xd +
                    0x1 * 0xc +
                    (_0x309b85["r"] || -0x1db8 + -0xa4c * 0x3 + 0xa1a * 0x6)
              )
                continue;
              (spellSmoothPull(
                _0x309b85,
                _0x8e0841["x"] +
                  (_0x309b85["x"] - _0x8e0841["x"]) *
                    (0x212b + 0x1b43 + 0x77 * -0x82 + 0.22),
                _0x8e0841["y"] +
                  (_0x309b85["y"] - _0x8e0841["y"]) *
                    (-0x4cb + -0x4 * 0x558 + -0x1a2b * -0x1 + 0.22),
                _0x4b5971,
                -0x10e0 + 0x1c * -0x125 + 0x30ec + 0.22,
              ),
                Mayhem["HealAmount"](
                  _0x360fed,
                  _0x309b85,
                  "stun",
                  0x1b2 * 0x1 + -0x149e + 0x12ed + 0.10000000000000009,
                  _0x8e0841,
                ));
            }
          },
        ),
        !![]
      );
    },
  },
  Custom_SpellMirrorParry: {
    stats(_0x32898d, _0x3474de, _0x16ea26) {
      const _0x54fcbb = _0x6c9279_0x22c752;
      ((_0x16ea26["ad"] += 0x3d * -0x61 + 0x2 * -0xcaa + 0x308a),
        (_0x16ea26["cdLeft"] += -0x1 * 0x1055 + 0x1 * -0xb3f + 0x1ba3));
    },
    spell: {
      name: _0x6c9279_0x22c752(0x1f2),
      nameEn: _0x6c9279_0x22c752(0x78),
      cooldown: 0x44,
      range: 0x140,
      shape: _0x6c9279_0x22c752(0x33b),
      aiHint: _0x6c9279_0x22c752(0x31a),
      sound: "aug_parry",
      desc: "Vào\x20thế\x20thủ\x20đứng\x20yên\x20tại\x20chỗ\x201,25\x20giây\x20(miễn\x20khống\x20chế\x20&\x20chặn\x2075%\x20sát\x20thương),\x20rồi\x20quét\x20kiếm\x20bán\x20kính\x20320\x20gây\x20sát\x20thương\x20vật\x20lý\x20+\x2055%\x20sát\x20thương\x20đã\x20chặn\x20và\x20Choáng\x201,1\x20giây!",
    },
    castSpell(_0x26b71a, _0x579926, _0x491d93, _0x4e7cc6) {
      const _0x3c7023 = _0x6c9279_0x22c752,
        _0x3fc237 = Math["BuffDuration"](
          (_0x491d93?.["y"] ??
            _0x26b71a[
              "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
            ]["y"]) -
            _0x26b71a[
              "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
            ]["y"],
          (_0x491d93?.["x"] ??
            _0x26b71a[
              "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
            ]["x"] +
              (0x1 * -0xb60 + 0xc61 + -0x100)) -
            _0x26b71a[
              "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
            ]["x"],
        );
      return (
        (_0x26b71a["#ffca77"] =
          Game["#ffffff"] + (-0xaf + -0x293 * 0x7 + -0x12b5 * -0x1 + 0.25)),
        (_0x26b71a["parryMitigation"] =
          0x2a3 + -0x21ec + -0x1 * -0x1f49 + 0.75),
        (_0x26b71a["#7de4ff"] = -0x164a + 0x249e + 0x4 * -0x395),
        (_0x26b71a[
          "Nhận 60% Tốc Độ Di Chuyển khi có tướng địch dưới 40% Máu ở gần."
        ] = Math["Kỹ năng Q nhận thêm 100 Điểm Hồi Kỹ Năng."](
          _0x26b71a[
            "Nhận 60% Tốc Độ Di Chuyển khi có tướng địch dưới 40% Máu ở gần."
          ] || 0x313 * -0x1 + -0x1660 + 0x1973 * 0x1,
          Game["#ffffff"] + (-0xe73 + 0x23dc + -0x1568 + 0.25),
        )),
        Mayhem["#8cff9e"](
          _0x26b71a,
          0x15a3 + -0x257a + 0xfd8 + 0.25,
          _0x3fc237,
        ),
        (Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
          _0x26b71a,
          _0x579926,
        )["MSAmount"] =
          Game["#ffffff"] + (0x1a77 + 0x5db + -0x2051 * 0x1 + 0.25)),
        _0x4e7cc6?.["#ffc970"]({
          type: "circle",
          phase: "shield",
          follow: 0x1,
          x: _0x26b71a[
            "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
          ]["x"],
          y: _0x26b71a[
            "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
          ]["y"],
          r: 0xa5,
          dur: 1.25,
          color: "anchorHp",
        }),
        Mayhem["schedule"](
          _0x26b71a,
          0x5 * 0x402 + -0x1f4a + 0xb41 + 0.25,
          (_0x1db03f) => {
            const _0x3edaf6 = _0x3c7023,
              _0x4e8bb6 = Mayhem["fortified"](_0x26b71a, _0x1db03f),
              _0x46681c = Mayhem["Attack3"](_0x26b71a);
            if (!_0x4e8bb6 || !_0x46681c) return;
            const _0x824b82 =
              _0x26b71a["#7de4ff"] || 0x8c1 + 0x10 * -0xa1 + -0x1 * -0x14f;
            _0x26b71a["#7de4ff"] = 0x1bd7 + -0x48a * -0x3 + -0x2975;
            const _0x164512 =
              0x479 * 0x6 +
              0x46c * 0x2 +
              -0x2354 +
              (0x15 * -0x149 + -0x2023 + 0x3b89) * levelFrac(_0x26b71a) +
              _0x824b82 * (0x15fa * -0x1 + 0x157c + 0x12 * 0x7 + 0.55);
            (_0x1db03f["calculations"](
              "#6ec8ff",
              _0x26b71a[
                "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
              ],
              _0x4e8bb6["lastTarget"],
            ),
              _0x1db03f["#ffc970"]({
                type: "#ff7038",
                phase: "+55 Hồi Lướt, +18% Tốc Chạy, Khiên Lướt",
                x: _0x26b71a[
                  "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
                ]["x"],
                y: _0x26b71a[
                  "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
                ]["y"],
                r: 0x140,
                dur: 0.45,
                color:
                  _0x824b82 > -0x75 * -0x1b + 0x994 + 0x3 * -0x74b
                    ? "Xung Điện Lướt"
                    : "#60f5e8",
              }));
            for (const _0x4b9ea of _0x1db03f["armorperlevel"](
              _0x4e8bb6["lastTarget"],
            )) {
              if (
                !_0x4b9ea["Bất Khả Kháng Cự"] ||
                !Mayhem["sameRealm"](_0x4e8bb6, _0x4b9ea) ||
                dist(_0x4b9ea, _0x26b71a["pos"]) >
                  0xb9b * 0x1 +
                    0x8f +
                    -0xaea +
                    (_0x4b9ea["r"] || -0x66c + 0x2 * -0xae3 + 0x1c32)
              )
                continue;
              _0x1db03f["dealDamage"](
                _0x4e8bb6,
                _0x4b9ea,
                _0x164512,
                "cloneFx",
                _0x824b82 > -0x3 * -0xbd4 + 0x1 * 0x153d + 0x38af * -0x1,
                !![],
                { augment: !![], onHit: ![] },
              );
              if (_0x824b82 > 0x183e + -0x406 * -0x1 + 0x1 * -0x1c3a)
                Mayhem["HealAmount"](
                  _0x4e8bb6,
                  _0x4b9ea,
                  "TrueDamagePerc",
                  0x72 * 0x1c + 0x2 * -0x5f + -0xbb9 + 0.10000000000000009,
                  _0x26b71a[
                    "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
                  ],
                );
            }
          },
        ),
        !![]
      );
    },
  },
  Custom_SpellThunderCall: {
    spell: {
      name: _0x6c9279_0x22c752(0x19c),
      nameEn: _0x6c9279_0x22c752(0x1fd),
      cooldown: 0x48,
      range: 0x352,
      shape: "circle",
      aiHint: _0x6c9279_0x22c752(0x1cf),
      sound: _0x6c9279_0x22c752(0x23c),
      desc: _0x6c9279_0x22c752(0xc5),
    },
    castSpell(_0x3ef61a, _0xf76e8b, _0x7063cb, _0x52eb6c) {
      const _0x2f582f = _0x6c9279_0x22c752,
        _0x4d44c6 = spellClampPoint(
          _0x3ef61a["pos"],
          _0x7063cb,
          -0x5ab + -0x1 * 0xdb + 0x9d8,
        );
      _0x52eb6c?.["#ffc970"]({
        type: "play",
        phase: "warning",
        x: _0x4d44c6["x"],
        y: _0x4d44c6["y"],
        r: 0x118,
        dur: 0.9,
        color: "ExplosionDelayTime",
      });
      for (
        let _0x2523be = -0x260c + 0x93a + 0x1cd2;
        _0x2523be < -0x1f6e + -0xe82 + 0xf51 * 0x3;
        _0x2523be++
      ) {
        Mayhem["mStartValue"](
          _0x3ef61a,
          -0xee7 +
            0x17 * -0x175 +
            -0x1835 * -0x2 +
            0.9 +
            _0x2523be * (-0x1c6b + -0x1afc + 0x3767 + 0.42),
          (_0x23545d) => {
            const _0x2182c2 = _0x2f582f,
              _0x454c7d = Mayhem["fortified"](_0x3ef61a, _0x23545d),
              _0x771836 = Mayhem["Attack3"](_0x3ef61a);
            if (!_0x454c7d || !_0x771836) return;
            const _0x4dc0a8 =
              -0x1987 +
              0x10e5 * 0x1 +
              0x8d4 +
              (-0x2 * 0xeb9 + -0x12 * 0x97 + 0x1 * 0x2851) *
                levelFrac(_0x3ef61a) +
              _0x771836["ap"] * (0x10bc + 0x5e * 0x6 + -0x12f0 + 0.28) +
              _0x771836["stopAugmentEffect"] *
                (-0x2399 + 0xd5 * -0xf + 0x3014 + 0.3);
            (_0x23545d["gameSound"](
              "buffs",
              _0x4d44c6,
              _0x454c7d["lastTarget"],
            ),
              _0x23545d["#ffc970"]({
                type: "critDamage",
                phase: "+55 Hồi Lướt, +18% Tốc Chạy, Khiên Lướt",
                x: _0x4d44c6["x"],
                y: _0x4d44c6["y"],
                r: 0x118,
                dur: 0.4,
                color: "#fff1b8",
              }));
            let _0x558ca9 = ![];
            for (const _0x2c3c6d of _0x23545d["hitList"](_0x454c7d["team"])) {
              if (
                !_0x2c3c6d["Bất Khả Kháng Cự"] ||
                !Mayhem["#ff9640"](_0x454c7d, _0x2c3c6d) ||
                dist(_0x2c3c6d, _0x4d44c6) >
                  -0x1 * 0x17fb +
                    -0x1eca +
                    0x37dd +
                    (_0x2c3c6d["r"] || 0x29f * 0xd + -0xaf6 + 0x3d * -0x61)
              )
                continue;
              (Mayhem["applyResistShred"](
                _0x2c3c6d,
                -0x18b8 + 0x459 * -0x7 + 0x3727 * 0x1 + 0.2,
                -0x1265 + 0xd4 * 0x8 + 0xbc9,
                -0xb5 * -0x21 + 0x1 * -0x779 + -0xfdb,
              ),
                _0x23545d["dealDamage"](
                  _0x454c7d,
                  _0x2c3c6d,
                  _0x4dc0a8,
                  "_realm_debuff",
                  ![],
                  !![],
                  { augment: !![], onHit: ![] },
                ));
              if (_0x2c3c6d["isChamp"]) _0x558ca9 = !![];
            }
            if (_0x558ca9)
              for (const _0x2c0dcd of ["Q", "W", "E"]) {
                const _0x59b0ca =
                  _0x3ef61a === Game["st"]
                    ? Game["EAbilityHaste"](_0x2c0dcd)
                    : Math["Kỹ năng Q nhận thêm 100 Điểm Hồi Kỹ Năng."](
                        0x914 + -0x6b1 + -0x263,
                        (_0x3ef61a["spellblock"]?.[_0x2c0dcd] ||
                          -0x8e6 * 0x1 + 0x203b + -0x1755) - Game["#ffffff"],
                      );
                if (_0x59b0ca > -0x23e * 0x1 + 0xe * -0x152 + 0xa5d * 0x2)
                  Mayhem["reduceCooldown"](
                    _0x3ef61a,
                    _0x2c0dcd,
                    _0x59b0ca * (0x608 + 0x1d * -0x12d + -0x59d * -0x5 + 0.15),
                  );
              }
          },
        );
      }
      return !![];
    },
  },
  Custom_SpellClownBox: {
    spell: {
      name: _0x6c9279_0x22c752(0x1e8),
      nameEn: _0x6c9279_0x22c752(0x17e),
      cooldown: 0x3a,
      range: 0x1e0,
      shape: _0x6c9279_0x22c752(0x29e),
      aiHint: _0x6c9279_0x22c752(0x357),
      sound: "aug_stealth",
      desc: "Đặt\x20Hộp\x20Hề\x20ẩn\x20hình\x20(tồn\x20tại\x2014\x20giây).\x20Khi\x20kẻ\x20địch\x20bước\x20vào\x20bán\x20kính\x20235,\x20Hộp\x20bật\x20dậy\x20gây\x20Hoảng\x20Sợ\x201,2\x20giây\x20và\x20nổ\x20sát\x20thương\x20phép!",
    },
    castSpell(_0x4e4530, _0x1b1b5f, _0x2fd5ce, _0x2604f3) {
      const _0x4beee4 = _0x6c9279_0x22c752,
        _0x3771c7 = spellClampPoint(
          _0x4e4530[
            "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
          ],
          _0x2fd5ce,
          -0xbaa * 0x2 + -0x14e7 + 0x13f * 0x25,
        );
      return (
        _0x2604f3?.["#ffc970"]({
          type: "circle",
          phase: "decoy",
          x: _0x3771c7["x"],
          y: _0x3771c7["y"],
          r: 0x69,
          dur: 1.1,
          color: "timedBuff",
        }),
        Mayhem["bountyUntil"](_0x4e4530, {
          x: _0x3771c7["x"],
          y: _0x3771c7["y"],
          r: 0x6e,
          dur: 0xe,
          interval: 1.5,
          fxInterval: 1.8,
          phase: "#ffe570",
          color: "pos",
          triggerRadius: 0xeb,
          oneShot: !![],
          persistOnDeath: !![],
          onTrigger: (_0x65c68a, _0x21b1c3, _0x456652) => {
            const _0x3983a5 = _0x4beee4,
              _0x597069 = Mayhem["fortified"](_0x4e4530, _0x456652),
              _0x93b46c = Mayhem["statsOf"](_0x4e4530);
            if (!_0x597069 || !_0x93b46c) return;
            const _0x2f185b =
              0x31d * 0x7 +
              0x23c8 +
              -0x392a +
              (0xd65 + 0x1471 * -0x1 + -0x78e * -0x1) * levelFrac(_0x4e4530) +
              _0x93b46c["ap"] * (-0x2359 + 0x54a * 0x5 + 0x8e7 + 0.6) +
              _0x93b46c["stopAugmentEffect"] *
                (0x1 * -0xe7c + 0x1 * -0x553 + 0x13cf + 0.5);
            (_0x456652["gameSound"](
              "anvils",
              _0x65c68a,
              _0x597069["lastTarget"],
            ),
              _0x456652["gameSound"](
                "SlowResist",
                _0x65c68a,
                _0x597069["team"],
              ),
              _0x456652["#ffc970"]({
                type: "#ff7038",
                phase: "+55 Hồi Lướt, +18% Tốc Chạy, Khiên Lướt",
                x: _0x65c68a["x"],
                y: _0x65c68a["y"],
                r: 0x10e,
                dur: 0.55,
                color: "useAP",
              }));
            for (const _0x25d1ca of _0x456652["armorperlevel"](
              _0x597069["team"],
            )) {
              if (
                !_0x25d1ca["Bất Khả Kháng Cự"] ||
                !Mayhem["sameRealm"](_0x597069, _0x25d1ca) ||
                dist(_0x25d1ca, _0x65c68a) >
                  -0x29e +
                    0x27e * -0x4 +
                    0xda4 +
                    (_0x25d1ca["r"] || 0x515 + 0x1 * -0x1edd + 0x6e * 0x3c)
              )
                continue;
              (_0x456652[
                "Kéo 1 tướng địch vào <b>Chiều Không Gian Tinh Tú</b> (bán kính 580) trong <b>5 giây</b>, gọi mưa sao băng mỗi 1,25 giây và buff +35 Hồi KN, +25% SMPT/SMCK, +20% Hút Máu TP!"
              ](_0x597069, _0x25d1ca, _0x2f185b, "magic", ![], !![], {
                augment: !![],
                onHit: ![],
              }),
                Mayhem["HealAmount"](
                  _0x597069,
                  _0x25d1ca,
                  "fear",
                  0x1f12 * 0x1 + 0x6ca + -0x25db * 0x1 + 0.19999999999999996,
                  _0x65c68a,
                ));
            }
          },
        }),
        !![]
      );
    },
    extraTrueDamage(_0x55cc1e, _0x6a1048, _0xb3e519, _0x20442e) {
      const _0x2367fb = _0x6c9279_0x22c752,
        _0xe5def6 = Mayhem["questReward"](_0xb3e519);
      return _0xe5def6 &&
        (_0xe5def6["fearUntil"] || -0x5f * -0x13 + -0xbff + -0x2 * -0x279) >
          Game["time"]
        ? _0x20442e * (-0x1714 + -0x2 * -0x22 + 0xa * 0x248 + 0.15)
        : 0x1350 + 0x6bb * -0x5 + 0x1 * 0xe57;
    },
  },
  Custom_SpellBerserkCharge: {
    stats(_0x3478ba, _0x1cf857, _0xce0897) {
      _0xce0897["hp"] += 0x1911 + -0x1691 + 0x55 * -0x4;
    },
    spell: {
      name: "Húc\x20Đổ\x20Chiến\x20Tuyến",
      nameEn: _0x6c9279_0x22c752(0x184),
      cooldown: 0x48,
      range: 0x28a,
      shape: _0x6c9279_0x22c752(0x194),
      width: 0x78,
      aiHint: "dash",
      sound: _0x6c9279_0x22c752(0x145),
      desc: _0x6c9279_0x22c752(0x197),
    },
    castSpell(_0x313f2d, _0x4349d4, _0x34de96, _0x13a88c) {
      const _0x595311 = _0x6c9279_0x22c752;
      _0x313f2d["aug_sanctuary"] = -0xa5e + -0x118a + -0x4c * -0x5e;
      const _0x40feba = spellClampPoint(
        _0x313f2d["pos"],
        _0x34de96,
        0x173c + 0xb19 + -0x1fcb,
      );
      return (
        Mayhem["startMotion"](_0x313f2d, {
          to: _0x40feba,
          dur: 0.34,
          kind: "dash",
          trailColor: "+20% Máu, +50 Giáp/KP, +45 SMCK, +70 SMPT",
          onStep: (_0x5584b8, _0x767125, _0x29990b, _0x5857f0) => {
            const _0x2a2066 = _0x595311,
              _0x3451d4 = Mayhem["fortified"](_0x313f2d, _0x29990b),
              _0x235e54 = Mayhem["Attack3"](_0x313f2d);
            if (!_0x3451d4 || !_0x235e54) return;
            const _0x254355 =
              0x2063 +
              0x4a +
              -0x1d * 0x11d +
              (0x2299 * 0x1 + 0x2687 * 0x1 + -0x48a3) * levelFrac(_0x313f2d) +
              _0x235e54["stopAugmentEffect"] *
                (0x195c + 0x2 * -0xa0b + -0x2a3 * 0x2 + 0.65) +
              _0x235e54["hp"] * (0x15 * 0xa6 + -0x8b * 0x2 + -0xc88 + 0.05);
            for (const _0x4a5f1e of _0x29990b["armorperlevel"](
              _0x3451d4["lastTarget"],
            )) {
              if (
                !_0x4a5f1e["Bất Khả Kháng Cự"] ||
                _0x5857f0["9xlVuFx"]["casts"](_0x4a5f1e) ||
                !Mayhem["sameRealm"](_0x3451d4, _0x4a5f1e) ||
                dist(_0x4a5f1e, _0x767125) >
                  -0x1516 * 0x1 +
                    -0xf3f +
                    0x24f0 +
                    (_0x4a5f1e["r"] || 0x109d + -0x2546 + -0x29 * -0x81)
              )
                continue;
              (_0x5857f0["9xlVuFx"]["+1400 Vàng, +850 Máu, +55 SMCK, +85 SMPT"](
                _0x4a5f1e,
              ),
                _0x29990b[
                  "Kéo 1 tướng địch vào <b>Chiều Không Gian Tinh Tú</b> (bán kính 580) trong <b>5 giây</b>, gọi mưa sao băng mỗi 1,25 giây và buff +35 Hồi KN, +25% SMPT/SMCK, +20% Hút Máu TP!"
                ](_0x3451d4, _0x4a5f1e, _0x254355, "cloneFx", ![], !![], {
                  augment: !![],
                  onHit: ![],
                }),
                Mayhem["HealAmount"](
                  _0x3451d4,
                  _0x4a5f1e,
                  "dmgHist",
                  0x1ed1 + -0xc36 + -0x1 * 0x129b + 0.9,
                  _0x767125,
                ));
            }
          },
          onEnd: (_0x6b2ce8, _0xd03b92, _0x3b452f) => {
            const _0x2fbe60 = _0x595311,
              _0x20649e = Mayhem["fortified"](_0x313f2d, _0xd03b92),
              _0x20100d = Mayhem["statsOf"](_0x313f2d);
            if (!_0x20649e || !_0x20100d) return;
            (_0xd03b92["gameSound"](
              "aug_fire",
              _0x6b2ce8,
              _0x20649e["lastTarget"],
            ),
              _0xd03b92["#ffc970"]({
                type: "#ff7038",
                phase: "+55 Hồi Lướt, +18% Tốc Chạy, Khiên Lướt",
                x: _0x6b2ce8["x"],
                y: _0x6b2ce8["y"],
                r: 0xf5,
                dur: 0.45,
                color: "healShieldPower",
              }));
            const _0x5e4f05 =
              -0xec +
              0x23d0 +
              -0x2280 +
              (-0x5eb + 0x7af + -0x147) * levelFrac(_0x313f2d) +
              _0x20100d["bonusAD"] *
                (-0x847 * 0x4 + -0x1 * 0x21af + 0x42cb + 0.65) +
              _0x20100d["hp"] * (0x2702 + 0x1893 + -0x3f95 + 0.05);
            for (const _0x5763a6 of _0xd03b92["armorperlevel"](
              _0x20649e["lastTarget"],
            )) {
              if (
                !_0x5763a6["Bất Khả Kháng Cự"] ||
                _0x3b452f["9xlVuFx"]["casts"](_0x5763a6) ||
                !Mayhem["#ff9640"](_0x20649e, _0x5763a6) ||
                dist(_0x5763a6, _0x6b2ce8) >
                  0x2 * -0xb38 +
                    -0xeed +
                    0x221 * 0x12 +
                    (_0x5763a6["r"] || -0x25b6 + -0x2006 + 0x45bc)
              )
                continue;
              (_0x3b452f["9xlVuFx"]["+1400 Vàng, +850 Máu, +55 SMCK, +85 SMPT"](
                _0x5763a6,
              ),
                _0xd03b92[
                  "Kéo 1 tướng địch vào <b>Chiều Không Gian Tinh Tú</b> (bán kính 580) trong <b>5 giây</b>, gọi mưa sao băng mỗi 1,25 giây và buff +35 Hồi KN, +25% SMPT/SMCK, +20% Hút Máu TP!"
                ](_0x20649e, _0x5763a6, _0x5e4f05, "cloneFx", ![], !![], {
                  augment: !![],
                  onHit: ![],
                }),
                Mayhem["HealAmount"](
                  _0x20649e,
                  _0x5763a6,
                  "dmgHist",
                  -0x45c + 0x1 * -0x13d2 + 0x5 * 0x4d6 + 0.9,
                  _0x6b2ce8,
                ));
            }
            Mayhem["set"](
              _0x313f2d,
              _0x20100d["hp"] *
                (_0x3b452f["9xlVuFx"]["msPct"] > 0x729 + 0x166 * 0xe + -0x1abd
                  ? 0xe9f + 0x3b9 + -0x1258 + 0.13
                  : 0x152 * 0x1b + -0x1 * -0xbbc + 0x1 * -0x2f62 + 0.09),
              -0x2089 + -0x16b2 + 0x373e + 0.5,
            );
          },
        }),
        !![]
      );
    },
  },
  Custom_SpellSoulTether: {
    stats(_0x20461d, _0x749b5, _0x1c045b) {
      _0x1c045b["omni"] += -0x6 * 0x29 + 0xcc1 * 0x3 + -0x2541;
    },
    spell: {
      name: _0x6c9279_0x22c752(0x2db),
      nameEn: _0x6c9279_0x22c752(0x277),
      cooldown: 0x46,
      range: 0x26c,
      shape: _0x6c9279_0x22c752(0x125),
      aiHint: _0x6c9279_0x22c752(0x1cf),
      sound: _0x6c9279_0x22c752(0x34f),
      desc: _0x6c9279_0x22c752(0x258),
    },
    castSpell(_0x272521, _0x3bb84f, _0x33ad9b, _0xe7956a) {
      const _0x5be596 = _0x6c9279_0x22c752,
        _0x3baa43 = Mayhem["fortified"](_0x272521, _0xe7956a),
        _0x8d7278 = spellTargetEnemy(
          _0x3baa43,
          _0x33ad9b,
          -0x1 * 0xb03 + -0x1f71 + -0x2ce * -0x10,
          _0xe7956a,
        );
      if (!_0x8d7278) return ![];
      const _0x16dad8 = Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
        _0x272521,
        _0x3bb84f,
      );
      ((_0x16dad8["mFormulaParts"] = _0x8d7278),
        (_0x16dad8["Chronobreak"] =
          Game["#ffffff"] + (-0x669 * -0x1 + 0x24d8 + -0x2b3e)));
      for (
        let _0x40ad13 = -0xd4f + 0x2274 + -0x1525;
        _0x40ad13 < 0x2f * 0x19 + -0xb5d * -0x1 + -0xff1;
        _0x40ad13++
      ) {
        Mayhem["mStartValue"](
          _0x272521,
          _0x40ad13 * (0xe76 + 0x1c93 + 0x1cb * -0x18),
          (_0x333f9c) => {
            const _0x23972b = _0x5be596,
              _0x27a0f5 = Mayhem["unitOf"](_0x272521, _0x333f9c),
              _0x491540 = Mayhem["Attack3"](_0x272521);
            if (
              !_0x27a0f5 ||
              !_0x491540 ||
              !_0x8d7278["Bất Khả Kháng Cự"] ||
              !Mayhem["sameRealm"](_0x27a0f5, _0x8d7278) ||
              dist(_0x27a0f5, _0x8d7278) > -0x343 * 0x1 + -0x190c + 0x1ef7
            ) {
              _0x16dad8["tetherTarget"] = null;
              return;
            }
            _0x333f9c["#ffc970"]({
              type: "dash",
              phase: "drain",
              x: _0x8d7278["x"],
              y: _0x8d7278["y"],
              x2: _0x27a0f5["x"],
              y2: _0x27a0f5["y"],
              dur: 0.95,
              color: "end",
            });
            const _0x5ebeb7 =
                0xfa * 0x3 +
                0x35a +
                -0x620 +
                (-0x1600 + -0x7 * -0x162 + -0x321 * -0x4) *
                  levelFrac(_0x272521) +
                _0x491540["ap"] * (0xe3 * -0x1d + 0xb * 0x35 + 0x1770 + 0.22),
              _0x25a95f =
                _0x333f9c[
                  "Kéo 1 tướng địch vào <b>Chiều Không Gian Tinh Tú</b> (bán kính 580) trong <b>5 giây</b>, gọi mưa sao băng mỗi 1,25 giây và buff +35 Hồi KN, +25% SMPT/SMCK, +20% Hút Máu TP!"
                ](_0x27a0f5, _0x8d7278, _0x5ebeb7, "_realm_debuff", ![], ![], {
                  augment: !![],
                  onHit: ![],
                }) || -0x1 * 0xd47 + 0x1fd * 0x10 + -0x1289;
            if (_0x25a95f > 0x5 * -0x166 + -0xbb5 * -0x1 + -0x1 * 0x4b7)
              Mayhem["Ám Sát Sau Lưng"](
                _0x272521,
                _0x25a95f * (-0x1e05 + 0x17 * 0x15d + -0x156 + 0.7),
              );
          },
        );
      }
      return (
        Mayhem["mStartValue"](
          _0x272521,
          -0x1 * -0x43f + -0x3e * -0x94 + 0xf * -0x2ac,
          (_0x5d1ada) => {
            const _0x3ad5ae = _0x5be596,
              _0x258506 = Mayhem["fortified"](_0x272521, _0x5d1ada);
            if (
              !_0x258506 ||
              _0x16dad8["mFormulaParts"] !== _0x8d7278 ||
              !_0x8d7278["Bất Khả Kháng Cự"] ||
              !Mayhem["sameRealm"](_0x258506, _0x8d7278) ||
              dist(_0x258506, _0x8d7278) > -0x2 * 0x1091 + -0x1fc5 + 0xd83 * 0x5
            )
              return;
            ((_0x16dad8["mFormulaParts"] = null),
              _0x5d1ada["gameSound"](
                "#6ef0ff",
                _0x8d7278,
                _0x258506["lastTarget"],
              ),
              _0x5d1ada["augmentFx"]({
                type: "play",
                phase: "burst",
                x: _0x8d7278["x"],
                y: _0x8d7278["y"],
                r: 0xaa,
                dur: 0.5,
                color: "#78ffe0",
              }),
              _0x5d1ada[
                "Kéo 1 tướng địch vào <b>Chiều Không Gian Tinh Tú</b> (bán kính 580) trong <b>5 giây</b>, gọi mưa sao băng mỗi 1,25 giây và buff +35 Hồi KN, +25% SMPT/SMCK, +20% Hút Máu TP!"
              ](
                _0x258506,
                _0x8d7278,
                0x427 +
                  -0x2081 +
                  0x1cbe +
                  (0x14e5 * 0x1 + -0xb * -0x2f6 + -0x5e4 * 0x9) *
                    levelFrac(_0x272521),
                "_realm_debuff",
                ![],
                ![],
                { augment: !![], onHit: ![] },
              ),
              Mayhem["applyCC"](
                _0x258506,
                _0x8d7278,
                "Hiệu ứng trên đòn đánh giảm 1,25 giây hồi chiêu còn lại của Q, W, E và R.",
                0x10d7 * 0x2 +
                  -0xcc * -0x22 +
                  0x2f * -0x14b +
                  0.3999999999999999,
                _0x258506,
              ));
          },
        ),
        !![]
      );
    },
  },
  Custom_SpellFrostTomb: {
    stats(_0x3cf384, _0x2fb435, _0x4c055c) {
      ((_0x4c055c["ap"] += -0x145 * -0xa + -0x1 * 0x1331 + 0x6a2),
        (_0x4c055c["hp"] += 0x202d * -0x1 + -0xeb * 0x23 + -0x3 * -0x15b2));
    },
    spell: {
      name: _0x6c9279_0x22c752(0x2d6),
      nameEn: _0x6c9279_0x22c752(0x305),
      cooldown: 0x55,
      range: 0x26c,
      shape: _0x6c9279_0x22c752(0x125),
      aiHint: "cc",
      sound: _0x6c9279_0x22c752(0x91),
      desc: "Đông\x20cứng\x201\x20tướng\x20địch\x20trong\x20khối\x20băng\x20—\x20Choáng\x201,4\x20giây\x20và\x20tỏa\x20sóng\x20băng\x20bán\x20kính\x20300\x20gây\x20sát\x20thương\x20phép\x20+\x20Làm\x20Chậm\x202,5\x20giây\x20xung\x20quanh!",
    },
    castSpell(_0x140938, _0x5116cc, _0x1dbf57, _0x35e129) {
      const _0x24cb4a = _0x6c9279_0x22c752,
        _0x202336 = Mayhem["fortified"](_0x140938, _0x35e129),
        _0x1b62b9 = Mayhem["Attack3"](_0x140938),
        _0x54f135 = spellTargetEnemy(
          _0x202336,
          _0x1dbf57,
          -0x1d5 + 0xe5 * 0x11 + 0x1 * -0xaf4,
          _0x35e129,
        );
      if (!_0x54f135 || !_0x1b62b9) return ![];
      const _0x4be7b6 =
          -0x10 * 0xca +
          -0x1224 +
          -0x3e5 * -0x8 +
          (0x115 * -0x19 + -0x1fed * -0x1 + -0x463) * levelFrac(_0x140938) +
          _0x1b62b9["ap"] * (-0x8 * -0x31a + 0x2250 * 0x1 + -0x3b20 + 0.55),
        _0x3bd77e = Mayhem["HealAmount"](
          _0x202336,
          _0x54f135,
          "TrueDamagePerc",
          -0x22d + 0x15a + 0x1 * 0xd4 + 0.3999999999999999,
          _0x140938[
            "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
          ],
        ),
        _0x51ffbd = Mayhem["questReward"](_0x54f135);
      if (_0x51ffbd && _0x3bd77e > -0x1 * -0x79f + -0x124c * -0x1 + -0x19eb)
        _0x51ffbd["gameSound"] = Math[
          "Kỹ năng Q nhận thêm 100 Điểm Hồi Kỹ Năng."
        ](
          _0x51ffbd["gameSound"] || 0x4 * 0x885 + -0x52c + 0x39d * -0x8,
          Game["#ffffff"] + _0x3bd77e,
        );
      (_0x35e129["#ffc970"]({
        type: "circle",
        phase: "stasis",
        x: _0x54f135["x"],
        y: _0x54f135["y"],
        r: 0x82,
        dur: Math["Kỹ năng Q nhận thêm 100 Điểm Hồi Kỹ Năng."](
          0x18fa * -0x1 + 0x1111 * -0x2 + 0x3b1c + 0.8,
          _0x3bd77e || -0x108a + 0x242f + -0x13a4 + 0.3999999999999999,
        ),
        color: "#8f7aff",
      }),
        _0x35e129["#ffc970"]({
          type: "#ff7038",
          phase: "+55 Hồi Lướt, +18% Tốc Chạy, Khiên Lướt",
          x: _0x54f135["x"],
          y: _0x54f135["y"],
          r: 0x12c,
          dur: 0.6,
          color: "BonusHP",
        }));
      for (const _0x584bfa of _0x35e129["armorperlevel"](
        _0x202336["lastTarget"],
      )) {
        if (
          !_0x584bfa["Bất Khả Kháng Cự"] ||
          !Mayhem["#ff9640"](_0x202336, _0x584bfa) ||
          dist(_0x584bfa, _0x54f135) >
            -0x2581 * -0x1 +
              0x16 * 0xb5 +
              -0x33e3 +
              (_0x584bfa["r"] || 0x153 + 0x13dc + 0x1ed * -0xb)
        )
          continue;
        _0x35e129[
          "Kéo 1 tướng địch vào <b>Chiều Không Gian Tinh Tú</b> (bán kính 580) trong <b>5 giây</b>, gọi mưa sao băng mỗi 1,25 giây và buff +35 Hồi KN, +25% SMPT/SMCK, +20% Hút Máu TP!"
        ](_0x202336, _0x584bfa, _0x4be7b6, "_realm_debuff", ![], !![], {
          augment: !![],
          onHit: ![],
        });
        if (_0x584bfa !== _0x54f135)
          Mayhem["HealAmount"](
            _0x202336,
            _0x584bfa,
            "+1250 Máu, +65 Giáp/KP, Khiên 14% mỗi 6s",
            0x2bc * -0x2 + -0x1 * -0x1b20 + -0x15a6 + 0.5,
            _0x54f135,
          );
      }
      return !![];
    },
  },
  Custom_SpellSunfireNova: {
    stats(_0x1f1d14, _0x3e1774, _0x4ccd2d) {
      _0x4ccd2d["hp"] += -0x207b + 0x166d + 0x44 * 0x2b;
    },
    spell: {
      name: _0x6c9279_0x22c752(0x206),
      nameEn: _0x6c9279_0x22c752(0x92),
      cooldown: 0x46,
      range: 0x140,
      shape: "self",
      aiHint: _0x6c9279_0x22c752(0x33b),
      sound: "aug_fire",
      desc: _0x6c9279_0x22c752(0x343),
    },
    castSpell(_0x360b30, _0x2e3b0f, _0x2dab81, _0x32bbb4) {
      const _0x1a23a6 = _0x6c9279_0x22c752;
      (Mayhem["hitSet"](
        _0x360b30,
        _0x2e3b0f,
        -0x74 * -0x6 + -0x1973 + 0x16c0,
        () => ({ armor: 0x23, mr: 0x23 }),
      ),
        (Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
          _0x360b30,
          _0x2e3b0f,
        )["presenceUntil"] = Game["time"] + (0x10a8 + 0x19bd + -0x2a60)));
      for (
        let _0xfa69e1 = -0xa8d + -0xddd * 0x1 + 0x2 * 0xc35;
        _0xfa69e1 < -0x1d57 + 0x20ea + -0x38e;
        _0xfa69e1++
      ) {
        Mayhem["schedule"](
          _0x360b30,
          _0xfa69e1 * (-0x19 * -0x166 + 0x1 * -0x1a47 + -0x2 * 0x457),
          (_0x2f8243) => {
            const _0x4532f1 = _0x1a23a6,
              _0x2d8fc8 = Mayhem["fortified"](_0x360b30, _0x2f8243),
              _0x47826a = Mayhem["Attack3"](_0x360b30);
            if (!_0x2d8fc8 || !_0x47826a) return;
            const _0x573461 =
              0x11e1 +
              -0x20e3 * 0x1 +
              -0x50e * -0x3 +
              (0x2107 + -0x1c61 + -0xe3 * 0x5) * levelFrac(_0x360b30) +
              _0x47826a["hp"] * (0x894 + -0x26f4 + 0x1e60 + 0.03);
            _0x2f8243["#ffc970"]({
              type: "play",
              phase: "reduceCooldown",
              follow: 0x1,
              x: _0x360b30[
                "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
              ]["x"],
              y: _0x360b30[
                "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
              ]["y"],
              r: 0x140,
              dur: 0.95,
              color: "perTarget",
            });
            for (const _0x61127e of _0x2f8243["hitList"](
              _0x2d8fc8["lastTarget"],
            )) {
              _0x61127e["Bất Khả Kháng Cự"] &&
                Mayhem["sameRealm"](_0x2d8fc8, _0x61127e) &&
                dist(_0x61127e, _0x360b30["pos"]) <=
                  0xa88 * 0x1 +
                    -0x13 * 0x1dc +
                    0x1a0c +
                    (_0x61127e["r"] || 0x2 * -0x3 + -0x123 * -0x12 + -0x1470) &&
                _0x2f8243["dealDamage"](
                  _0x2d8fc8,
                  _0x61127e,
                  _0x573461,
                  "_realm_debuff",
                  ![],
                  !![],
                  { augment: !![], onHit: ![] },
                );
            }
          },
        );
      }
      return (
        Mayhem["mStartValue"](
          _0x360b30,
          0x5be + 0x2419 * -0x1 + 0x1e60,
          (_0x46b60c) => {
            const _0x11c6aa = _0x1a23a6,
              _0x3a0c14 = Mayhem["fortified"](_0x360b30, _0x46b60c);
            if (!_0x3a0c14) return;
            (_0x46b60c["calculations"](
              "anvils",
              _0x360b30[
                "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
              ],
              _0x3a0c14["lastTarget"],
            ),
              _0x46b60c["#ffc970"]({
                type: "#ff7038",
                phase: "+55 Hồi Lướt, +18% Tốc Chạy, Khiên Lướt",
                x: _0x360b30[
                  "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
                ]["x"],
                y: _0x360b30[
                  "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
                ]["y"],
                r: 0x154,
                dur: 0.5,
                color: "#ffc252",
              }));
            const _0x18b07c =
              0x6bb * -0x5 +
              0x2327 +
              -0x12b +
              (-0x25cb + -0x1 * -0x1181 + 0x14ae) * levelFrac(_0x360b30);
            for (const _0x4fdd4d of _0x46b60c["armorperlevel"](
              _0x3a0c14["lastTarget"],
            )) {
              _0x4fdd4d["alive"] &&
                Mayhem["#ff9640"](_0x3a0c14, _0x4fdd4d) &&
                dist(_0x4fdd4d, _0x360b30["pos"]) <=
                  0xb32 +
                    0x85c +
                    -0x123a +
                    (_0x4fdd4d["r"] || 0x11 * 0x33 + 0x71f + -0xa82) &&
                _0x46b60c[
                  "Kéo 1 tướng địch vào <b>Chiều Không Gian Tinh Tú</b> (bán kính 580) trong <b>5 giây</b>, gọi mưa sao băng mỗi 1,25 giây và buff +35 Hồi KN, +25% SMPT/SMCK, +20% Hút Máu TP!"
                ](_0x3a0c14, _0x4fdd4d, _0x18b07c, "magic", ![], !![], {
                  augment: !![],
                  onHit: ![],
                });
            }
          },
        ),
        !![]
      );
    },
  },
  Custom_SpellExecutionDash: {
    spell: {
      name: _0x6c9279_0x22c752(0x1fc),
      nameEn: _0x6c9279_0x22c752(0x154),
      cooldown: 0x41,
      range: 0x258,
      shape: _0x6c9279_0x22c752(0x125),
      aiHint: "burst",
      sound: _0x6c9279_0x22c752(0x31c),
      layerSound: _0x6c9279_0x22c752(0x223),
      desc: _0x6c9279_0x22c752(0x21b),
    },
    castSpell(_0x49cb8f, _0x2c0c55, _0x46f1d6, _0x81fb36) {
      const _0x5c6fbc = _0x6c9279_0x22c752,
        _0x6b2163 = Mayhem["fortified"](_0x49cb8f, _0x81fb36),
        _0x41188b = Mayhem["Attack3"](_0x49cb8f),
        _0x24cc51 = spellTargetEnemy(
          _0x6b2163,
          _0x46f1d6,
          -0xd18 + -0x1 * 0xbaf + 0x1b1f,
          _0x81fb36,
        );
      if (!_0x24cc51 || !_0x41188b) return ![];
      const _0x39e0b8 = { ..._0x49cb8f["pos"] },
        _0x5da686 = Math["BuffDuration"](
          _0x24cc51["y"] -
            _0x49cb8f[
              "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
            ]["y"],
          _0x24cc51["x"] -
            _0x49cb8f[
              "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
            ]["x"],
        ),
        _0x1f5460 = Mode["clampToLane"]({
          x:
            _0x24cc51["x"] +
            Math["reward"](_0x5da686) * (-0xbb8 + -0xfce + 0x1bf4),
          y:
            _0x24cc51["y"] +
            Math["sin"](_0x5da686) * (-0xdfa * 0x2 + -0x1 * -0x224f + -0x5ed),
        });
      (Mayhem["shield"](_0x6b2163, _0x1f5460),
        (_0x49cb8f[
          "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
        ]["x"] = _0x1f5460["x"]),
        (_0x49cb8f[
          "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
        ]["y"] = _0x1f5460["y"]));
      const _0x467167 = Math["atan2"](
        _0x24cc51["y"] -
          _0x49cb8f[
            "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
          ]["y"],
        _0x24cc51["x"] -
          _0x49cb8f[
            "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
          ]["x"],
      );
      (Mayhem["#8cff9e"](
        _0x49cb8f,
        0xa1d * 0x1 + -0x1 * 0x22c7 + 0x18aa + 0.16,
        _0x467167,
      ),
        Mayhem["onMobility"](_0x49cb8f, _0x39e0b8, _0x49cb8f["pos"]),
        _0x81fb36["#ffc970"]({
          type: "Kỹ năng E nhận thêm 100 Điểm Hồi Kỹ Năng.",
          phase: "echo",
          x: _0x39e0b8["x"],
          y: _0x39e0b8["y"],
          x2: _0x49cb8f[
            "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
          ]["x"],
          y2: _0x49cb8f["pos"]["y"],
          dur: 0.4,
          color: "lockAction",
        }));
      const _0x221f4a =
          _0x24cc51["hp"] <
          (_0x24cc51["836uZwVEW"] || 0xfc3 * -0x1 + 0x46 * -0x83 + 0x3396) *
            (0x1 * -0x20c3 + -0x4c4 + 0x1 * 0x2587 + 0.4),
        _0x2cf207 =
          (-0x1a32 +
            0x17 * -0x3d +
            0x4 * 0x803 +
            (-0x1721 + -0x1 * -0x7b8 + 0x54b * 0x3) * levelFrac(_0x49cb8f) +
            _0x41188b["stopAugmentEffect"] *
              (0x4 * 0x81b + 0x6 * 0x503 + -0x1f3f * 0x2 + 0.7)) *
          (_0x221f4a
            ? -0x35a + 0x1 * 0x1b71 + -0x1816 + 0.3999999999999999
            : 0x1dd5 * 0x1 + -0x2423 + 0x64f);
      return (
        _0x81fb36["#ffc970"]({
          type: "play",
          phase: "burst",
          x: _0x24cc51["x"],
          y: _0x24cc51["y"],
          r: 0xa5,
          dur: 0.4,
          color: _0x221f4a ? "mEndValue" : "ConversionRate",
        }),
        _0x81fb36[
          "Kéo 1 tướng địch vào <b>Chiều Không Gian Tinh Tú</b> (bán kính 580) trong <b>5 giây</b>, gọi mưa sao băng mỗi 1,25 giây và buff +35 Hồi KN, +25% SMPT/SMCK, +20% Hút Máu TP!"
        ](_0x6b2163, _0x24cc51, _0x2cf207, "cloneFx", _0x221f4a, ![], {
          augment: !![],
          onHit: ![],
        }),
        Mayhem["hitSet"](
          _0x49cb8f,
          _0x2c0c55,
          0xde * 0xb + -0x511 + 0x9 * -0x7f,
          () => ({ msPct: 0x23 }),
        ),
        !![]
      );
    },
    damageScale(_0x5f0216, _0x484588, _0x5ebfc2) {
      const _0x35c698 = _0x6c9279_0x22c752,
        _0x61c7aa = Mayhem["fortified"](_0x5f0216);
      return _0x61c7aa && Mayhem["#a8f8ff"](_0x61c7aa, _0x5ebfc2)
        ? -0x36 * -0x17 + 0x1147 + -0x1620 + 0.1200000000000001
        : -0x4db * 0x2 + 0x1 * 0x577 + -0x20 * -0x22;
    },
  },
  Custom_SpellTimeAnchor: {
    stats(_0x5c3cd5, _0x1e2c97, _0x2601d0) {
      _0x2601d0["haste"] += -0x619 + -0x26b * -0x7 + -0x2 * 0x55f;
    },
    spell: {
      name: _0x6c9279_0x22c752(0xb4),
      nameEn: _0x6c9279_0x22c752(0x14a),
      cooldown: 0x55,
      range: 0x118,
      shape: "self",
      aiHint: _0x6c9279_0x22c752(0x31a),
      sound: _0x6c9279_0x22c752(0xf0),
      recastSound: _0x6c9279_0x22c752(0xf0),
      desc: _0x6c9279_0x22c752(0x320),
    },
    castSpell(_0x15b3df, _0x2bb7fa, _0x2866fb, _0x441105, _0x7a6105) {
      const _0x39ce56 = _0x6c9279_0x22c752,
        _0x5b9df2 = Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
          _0x15b3df,
          _0x2bb7fa,
        ),
        _0x582203 = () => {
          const _0x40c5c2 = _0x39ce56;
          if (!_0x5b9df2["InitialHS"]) return ![];
          const _0x18518b = _0x5b9df2["InitialHS"],
            _0x44e1cc = _0x5b9df2["duelTarget"] || _0x15b3df["hp"];
          ((_0x5b9df2["anchorPos"] = null),
            (_0x5b9df2["+2200 Vàng, 2 Đe Kim Cương, +15% Toàn Diện"] =
              0x951 + 0x1 * 0x25ef + 0x5e8 * -0x8),
            (_0x5b9df2["presenceUntil"] = -0x1 * 0x8bf + -0x7a1 * 0x4 + 0x2743),
            (_0x15b3df["trail"] = null));
          _0x5b9df2["dash"] &&
            (_0x441105["_realm_win"](_0x5b9df2["dash"]),
            (_0x5b9df2["anchorFx"] = null));
          const _0x4403c9 = {
            ..._0x15b3df[
              "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
            ],
          };
          ((_0x15b3df[
            "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
          ]["x"] = _0x18518b["x"]),
            (_0x15b3df["pos"]["y"] = _0x18518b["y"]),
            Mayhem["clampToRealm"](
              Mayhem["fortified"](_0x15b3df, _0x441105),
              _0x15b3df["pos"],
            ),
            Mayhem["onMobility"](
              _0x15b3df,
              _0x4403c9,
              _0x15b3df[
                "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
              ],
            ));
          const _0x299fb8 = Math["Kỹ năng Q nhận thêm 100 Điểm Hồi Kỹ Năng."](
            0x2 * -0x288 + -0x1b2c + 0x208c * 0x1,
            (_0x44e1cc -
              Math["Kỹ năng Q nhận thêm 100 Điểm Hồi Kỹ Năng."](
                -0x1d35 * -0x1 + -0x13f4 + 0x67 * -0x17,
                _0x15b3df["hp"],
              )) *
              (-0x1aca + -0x477 * 0x2 + -0x477 * -0x8 + 0.5),
          );
          Mayhem["Ám Sát Sau Lưng"](_0x15b3df, _0x299fb8);
          const _0x17dd8e = Mayhem["fortified"](_0x15b3df, _0x441105),
            _0xc9891e = Mayhem["Attack3"](_0x15b3df);
          (_0x441105["calculations"](
            "Trói Ma Pháp",
            _0x18518b,
            _0x17dd8e?.["lastTarget"],
          ),
            _0x441105["#ffc970"]({
              type: "Kỹ năng E nhận thêm 100 Điểm Hồi Kỹ Năng.",
              phase: "echo",
              x: _0x4403c9["x"],
              y: _0x4403c9["y"],
              x2: _0x18518b["x"],
              y2: _0x18518b["y"],
              dur: 0.45,
              color: "#60f5e8",
            }),
            _0x441105["#ffc970"]({
              type: "#ff7038",
              phase: "+55 Hồi Lướt, +18% Tốc Chạy, Khiên Lướt",
              x: _0x18518b["x"],
              y: _0x18518b["y"],
              r: 0x118,
              dur: 0.5,
              color:
                "Gây sát thương lên kẻ địch sẽ giảm 1,5% Giáp và Kháng Phép trong 4 giây, cộng dồn tối đa 20 lần (30%).",
            }));
          if (_0x17dd8e && _0xc9891e) {
            const _0x11c998 =
              -0x27 * 0xb5 +
              -0x21c1 +
              -0x62b * -0xa +
              (0x1298 + -0x268f + 0x17 * 0xe3) * levelFrac(_0x15b3df) +
              _0xc9891e["ap"] * (0x14 * 0x16c + 0x1a34 + -0x36a4 + 0.5);
            for (const _0x31f74e of _0x441105["armorperlevel"](
              _0x17dd8e["lastTarget"],
            )) {
              _0x31f74e["Bất Khả Kháng Cự"] &&
                Mayhem["#ff9640"](_0x17dd8e, _0x31f74e) &&
                dist(_0x31f74e, _0x18518b) <=
                  -0xbb3 +
                    -0x1ca3 +
                    0x296e * 0x1 +
                    (_0x31f74e["r"] || -0xb71 + 0x5ca + -0x5a7 * -0x1) &&
                _0x441105[
                  "Kéo 1 tướng địch vào <b>Chiều Không Gian Tinh Tú</b> (bán kính 580) trong <b>5 giây</b>, gọi mưa sao băng mỗi 1,25 giây và buff +35 Hồi KN, +25% SMPT/SMCK, +20% Hút Máu TP!"
                ](_0x17dd8e, _0x31f74e, _0x11c998, "_realm_debuff", ![], !![], {
                  augment: !![],
                  onHit: ![],
                });
            }
          }
          const _0x257971 = Mayhem["CritAPRatio"](
            _0x15b3df,
            _0x2bb7fa["hitList"],
          );
          if (_0x15b3df === Game["st"])
            Game["#b45cff"](_0x257971, 0x2 * -0xf43 + 0x1b32 + -0x1 * -0x3a9);
          else
            _0x15b3df["kit"]?.["a"]?.["#b45cff"](
              _0x257971,
              0x4 * -0x2a3 + -0x1 * 0x255c + -0xe9 * -0x35,
            );
          return !![];
        };
      if (_0x7a6105?.["augment"] && _0x5b9df2["InitialHS"])
        return (_0x582203(), { cd: 0x55 });
      ((_0x5b9df2["InitialHS"] = {
        x: _0x15b3df[
          "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
        ]["x"],
        y: _0x15b3df[
          "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
        ]["y"],
      }),
        (_0x5b9df2["anchorHp"] = _0x15b3df["hp"]),
        (_0x5b9df2["+2200 Vàng, 2 Đe Kim Cương, +15% Toàn Diện"] =
          Game["#ffffff"] + (0x1384 + 0x3 * -0x939 + 0x3 * 0x2b9 + 0.5)),
        (_0x5b9df2["MSAmount"] =
          Game["#ffffff"] + (0x15a9 + 0x1058 * 0x1 + -0x25fd + 0.5)),
        (_0x15b3df["onFatalSave"] = () => {
          const _0xed65cd = _0x39ce56;
          if (
            !_0x5b9df2["InitialHS"] ||
            _0x5b9df2["recastUntil"] <= Game["#ffffff"]
          )
            return ![];
          return (
            Mayhem[
              "Dịch chuyển nhanh 320 đơn vị về hướng chỉ định và nhận +25% Tốc Đánh trong 3 giây."
            ](_0x15b3df, _0x2bb7fa, () => _0x582203()),
            !![]
          );
        }));
      const _0x41adaa = {
        type: "play",
        phase: "#ffe570",
        x: _0x15b3df[
          "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
        ]["x"],
        y: _0x15b3df["pos"]["y"],
        r: 0x7d,
        dur: 4.5,
        color: "12AnrKLo",
      };
      return (
        _0x441105["#ffc970"](_0x41adaa),
        (_0x5b9df2["dash"] = _0x41adaa),
        Mayhem["mStartValue"](
          _0x15b3df,
          -0x551 * -0x7 + 0x14 * 0x1a3 + -0x1 * 0x45ef + 0.5,
          () => {
            const _0x4e99eb = _0x39ce56;
            if (!_0x5b9df2["anchorPos"]) return;
            ((_0x5b9df2["anchorPos"] = null),
              (_0x5b9df2["+2200 Vàng, 2 Đe Kim Cương, +15% Toàn Diện"] =
                -0x18 * -0x14 + 0x1aa5 + -0x1c85),
              (_0x5b9df2["dash"] = null),
              (_0x15b3df["trail"] = null));
            const _0x31ae56 = Mayhem["CritAPRatio"](
              _0x15b3df,
              _0x2bb7fa["hitList"],
            );
            if (_0x15b3df === Game["st"])
              Game["#b45cff"](_0x31ae56, 0x7e + 0x18f * 0x5 + -0x7f9 + 0.5);
            else
              _0x15b3df["Nhận 50 Điểm Hồi Chiêu Cuối."]?.["a"]?.["#b45cff"](
                _0x31ae56,
                0xe * -0xc3 + 0x1230 + -0x736 + 0.5,
              );
          },
        ),
        "#9c78ff"
      );
    },
  },
  Custom_SpellDeathRealm: {
    spell: {
      name: "Kéo\x20Vào\x20Vương\x20Quốc",
      nameEn: _0x6c9279_0x22c752(0x1d9),
      cooldown: 0x7d,
      range: 0x2a8,
      shape: "target",
      aiHint: "duel",
      sound: _0x6c9279_0x22c752(0x1e7),
      desc: _0x6c9279_0x22c752(0x24f),
    },
    castSpell(_0x2929a9, _0x1785cb, _0x17e95d, _0x29600b) {
      const _0xabd3d = _0x6c9279_0x22c752,
        _0x312499 = Mayhem["unitOf"](_0x2929a9, _0x29600b),
        _0x23bac5 = spellTargetEnemy(
          _0x312499,
          _0x17e95d,
          0x182 + -0xe91 * 0x1 + 0xfb7,
          _0x29600b,
        );
      if (!_0x23bac5) return ![];
      const _0x5cf797 = Math["BuffDuration"](
        _0x23bac5["y"] -
          _0x2929a9[
            "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
          ]["y"],
        _0x23bac5["x"] -
          _0x2929a9[
            "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
          ]["x"],
      );
      return (
        Mayhem["#8cff9e"](
          _0x2929a9,
          0x61b + -0x1efb + 0x18e0 + 0.28,
          _0x5cf797,
        ),
        _0x29600b["augmentFx"]({
          type: "Kỹ năng E nhận thêm 100 Điểm Hồi Kỹ Năng.",
          phase: "link",
          x: _0x2929a9[
            "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
          ]["x"],
          y: _0x2929a9[
            "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
          ]["y"],
          x2: _0x23bac5["x"],
          y2: _0x23bac5["y"],
          dur: 0.6,
          color: "dest",
        }),
        Mayhem["schedule"](
          _0x2929a9,
          -0x1 * -0x24e5 + -0x1fd6 + 0x5 * -0x103 + 0.28,
          (_0x363bb2) => {
            const _0x3dd531 = _0xabd3d,
              _0x3c809f = Mayhem["unitOf"](_0x2929a9, _0x363bb2);
            if (
              !_0x3c809f?.["Bất Khả Kháng Cự"] ||
              !_0x23bac5?.["Bất Khả Kháng Cự"]
            )
              return;
            const _0x5e6231 = _0x23bac5["aug_slash"]
                ? Game["s"]
                : _0x23bac5["s"] || {
                    ad: 0x78,
                    ap: 0x0,
                    armor: _0x23bac5["time"] || -0x1 * 0x829 + -0x89b + 0x1100,
                    mr: _0x23bac5["mr"] || 0x274 + 0x3d * 0x21 + 0x2c * -0x3b,
                    as: 0x1,
                    hp:
                      _0x23bac5["836uZwVEW"] ||
                      -0x13f6 + 0x1 * -0x17dd + -0x1 * -0x3533,
                  },
              _0xdecc7e = {
                ad: Math["max"](
                  -0xb2 + -0xa * 0x2f + 0x294,
                  Math["round"](
                    (_0x5e6231["ad"] ||
                      0x705 * -0x1 + -0x3b * 0x9e + -0x35f * -0xd) *
                      (-0x38 * -0x36 + -0x809 + -0x3c7 * 0x1 + 0.12),
                  ),
                ),
                ap: Math[
                  "Hóa thân Huyết Nguyệt 6 giây: +25% SMCK, +25% Hút Máu Toàn Phần, +35% Tốc Chạy và tỏa sóng máu Hoảng Sợ kẻ địch xung quanh! Hạ gục kéo dài thêm 3 giây & hồi 20% Máu."
                ](
                  (_0x5e6231["ap"] ||
                    -0x7 * -0x1ba + -0x253d * -0x1 + -0x3153) *
                    (0x1100 + 0x275 + 0x1375 * -0x1 + 0.12),
                ),
                armor: Math["Kỹ năng Q nhận thêm 100 Điểm Hồi Kỹ Năng."](
                  -0x4a6 + -0xa * 0x3a1 + -0xa * -0x419,
                  Math[
                    "Hóa thân Huyết Nguyệt 6 giây: +25% SMCK, +25% Hút Máu Toàn Phần, +35% Tốc Chạy và tỏa sóng máu Hoảng Sợ kẻ địch xung quanh! Hạ gục kéo dài thêm 3 giây & hồi 20% Máu."
                  ](
                    (_0x5e6231["time"] || -0xde8 + 0x933 + -0x4e7 * -0x1) *
                      (-0x67f + 0xa01 + -0x1c1 * 0x2 + 0.12),
                  ),
                ),
                mr: Math["Kỹ năng Q nhận thêm 100 Điểm Hồi Kỹ Năng."](
                  -0x457 + -0x608 * 0x4 + -0x5 * -0x5b3,
                  Math["round"](
                    (_0x5e6231["mr"] || 0x6 * 0x21a + 0x2 * 0xa92 + -0x2198) *
                      (-0xe9d + 0x56f * -0x1 + 0x140c + 0.12),
                  ),
                ),
                as: Math["Kỹ năng Q nhận thêm 100 Điểm Hồi Kỹ Năng."](
                  0xb * 0x11b + 0xfef + -0x703 * 0x4,
                  Math[
                    "Hóa thân Huyết Nguyệt 6 giây: +25% SMCK, +25% Hút Máu Toàn Phần, +35% Tốc Chạy và tỏa sóng máu Hoảng Sợ kẻ địch xung quanh! Hạ gục kéo dài thêm 3 giây & hồi 20% Máu."
                  ](
                    (_0x5e6231["as"] ||
                      -0x13bc + 0x1 * -0x141b + -0x1a9 * -0x18) *
                      (-0x29 * -0x7d + -0x6 * -0x300 + -0x25f9),
                  ),
                ),
                hp: Math["Kỹ năng Q nhận thêm 100 Điểm Hồi Kỹ Năng."](
                  0xc4a + 0x128c * -0x1 + 0x6d8,
                  Math[
                    "Hóa thân Huyết Nguyệt 6 giây: +25% SMCK, +25% Hút Máu Toàn Phần, +35% Tốc Chạy và tỏa sóng máu Hoảng Sợ kẻ địch xung quanh! Hạ gục kéo dài thêm 3 giây & hồi 20% Máu."
                  ](
                    (_0x5e6231["hp"] ||
                      _0x23bac5["maxHp"] ||
                      -0xed5 + -0x1 * 0xea7 + -0x7c * -0x4d) *
                      (0xb14 + 0x150 * 0x7 + -0x1444 + 0.12),
                  ),
                ),
                msPct: 0xf,
              },
              _0x5e1c52 = {
                ad: -_0xdecc7e["ad"],
                ap: -_0xdecc7e["ap"],
                armor: -_0xdecc7e["armor"],
                mr: -_0xdecc7e["mr"],
              },
              _0x2c9ec9 = Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
                _0x2929a9,
                _0x1785cb,
              );
            ((_0x2c9ec9["MSAmount"] =
              Game["#ffffff"] + (-0xe7 * 0x22 + -0x100c + 0x2ebf + 0.5)),
              Mayhem["timedBuff"](
                _0x2929a9,
                _0x1785cb,
                -0x1 * -0x1b83 + 0x671 * -0x3 + -0x82b + 0.5,
                () => _0xdecc7e,
                -0x1 * 0x1968 + 0x1092 + -0x1 * -0x8d7,
                "_realm",
              ));
            if (!_0x23bac5["Shadow Decoy"]) {
              const _0x1b83d6 = Mayhem["stateOf"](_0x23bac5);
              if (_0x1b83d6)
                Mayhem["hitSet"](
                  _0x1b83d6,
                  _0x1785cb,
                  0x122f * -0x1 + -0x2557 + -0x3b * -0xf1 + 0.5,
                  () => _0x5e1c52,
                  -0xc4f * -0x1 + 0x1fba + -0x1 * 0x2c08,
                  "Bật Giáp Thép",
                );
            }
            Mayhem["startRealm"](_0x2929a9, _0x23bac5, {
              r: 0x230,
              dur: 5.5,
              color: "#a855f7",
              edgeColor:
                "Chuyển hóa Năng Lượng từ trang bị thành SMPT (10 Năng Lượng = 1 SMPT) và tăng 15% tổng SMPT.",
              onKill: (_0x3ca2fe) => {
                const _0x38e617 = _0x3dd531;
                if (_0x3ca2fe !== _0x3c809f) return;
                ((_0x2c9ec9["MSAmount"] =
                  Game["#ffffff"] + (-0x1 * -0xf8 + 0x1572 + -0x1660)),
                  Mayhem["timedBuff"](
                    _0x2929a9,
                    _0x1785cb,
                    -0x1 * 0x2067 + 0x4 * 0x26e + 0x1 * 0x16b9,
                    () => _0xdecc7e,
                    0x4 * -0x88 + -0x2aa + 0x3 * 0x199,
                    "Tạo màn khói bán kính 280 trong 3,5 giây giúp bạn Tàng Hình và +25% Tốc Chạy khi đứng trong khói.",
                  ));
                const _0x37872d = Mayhem["Attack3"](_0x2929a9);
                if (_0x37872d)
                  Mayhem["Ám Sát Sau Lưng"](
                    _0x2929a9,
                    _0x37872d["hp"] *
                      (0x1433 * 0x1 + 0x10b + -0x1 * 0x153e + 0.25),
                  );
                if (_0x2929a9 === Game["st"]) Chat["dist"]("addShield", "team");
              },
            });
          },
        ),
        !![]
      );
    },
    damageScale(_0x5d1996) {
      const _0x55bb47 = Mayhem["unitOf"](_0x5d1996);
      return _0x55bb47 && Mayhem["realmOf"](_0x55bb47)
        ? -0x35f + 0x1 * -0x19ee + 0x1d4e + 0.10000000000000009
        : 0x1ce5 + 0x1c9a + -0x397e;
    },
  },
  Custom_SpellBladeWaltz: {
    stats(_0x1f8170, _0x310e12, _0x143b37) {
      ((_0x143b37["ad"] += -0x7 * -0x13 + -0x6f1 * 0x2 + 0xd76),
        (_0x143b37["as"] += -0x1 * -0x2049 + 0x5ea * -0x6 + 0x347));
    },
    spell: {
      name: _0x6c9279_0x22c752(0x282),
      nameEn: _0x6c9279_0x22c752(0x349),
      cooldown: 0x6e,
      range: 0x28a,
      shape: _0x6c9279_0x22c752(0x125),
      aiHint: "burst",
      sound: _0x6c9279_0x22c752(0x31c),
      desc: _0x6c9279_0x22c752(0x2a7),
    },
    castSpell(_0x10bcd3, _0x27ed1b, _0x2baf47, _0x18e941) {
      const _0x3bf549 = _0x6c9279_0x22c752,
        _0x126ca6 = Mayhem["fortified"](_0x10bcd3, _0x18e941),
        _0x11b2c9 = spellTargetEnemy(
          _0x126ca6,
          _0x2baf47,
          -0x2638 + 0x1 * -0x166 + 0x2a28,
          _0x18e941,
        );
      if (!_0x11b2c9) return ![];
      ((_0x10bcd3[
        "Hóa tượng vàng đông cứng Bất Khả Xâm Phạm & Không Thể Bị Chọn Mục Tiêu trong 2,2 giây. Khi hết, nổ sóng vàng gây sát thương phép và hồi 10% Máu đã mất."
      ] =
        Game["time"] + (-0xe * -0x4d + -0x1d97 + 0x1962 + 0.8500000000000001)),
        (_0x10bcd3["gold"] = Math["max"](
          _0x10bcd3["gold"] || -0x15d9 + -0x199 * -0x18 + -0x107f * 0x1,
          Game["#ffffff"] +
            (-0x20e5 + 0x2473 + 0x1 * -0x38d + 0.8500000000000001),
        )),
        Mayhem["lockAction"](
          _0x10bcd3,
          0xfb7 + -0x1 * -0x8b3 + -0x823 * 0x3 + 0.8500000000000001,
        ),
        (Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
          _0x10bcd3,
          _0x27ed1b,
        )["MSAmount"] =
          Game["time"] +
          (0x8 * -0xb + -0x40f * -0x2 + 0xdd * -0x9 + 0.8500000000000001)));
      const _0x2142dc = { x: _0x11b2c9["x"], y: _0x11b2c9["y"] },
        _0x40b7f1 = [
          "+500 Máu, +35 SMCK, +50 SMPT, +12% Hút Máu",
          "#49c8ff",
          "atan2",
          "Hoán đổi vị trí trực tiếp với 1 tướng địch! Đối thủ bị Choáng 1,2 giây và giảm 25% Giáp/KP; bạn nhận Lá Chắn lớn và +40% Tốc Chạy.",
        ];
      for (
        let _0x3f0dc2 = -0x514 + 0xeea + 0x9d6 * -0x1;
        _0x3f0dc2 < 0x997 + -0x15ef * -0x1 + -0x1f80;
        _0x3f0dc2++
      ) {
        Mayhem["mStartValue"](
          _0x10bcd3,
          _0x3f0dc2 * (-0x4fd * 0x3 + 0x40a + -0xaed * -0x1 + 0.28),
          (_0x5d76fb) => {
            const _0x583e3b = _0x3bf549,
              _0x49bb00 = Mayhem["unitOf"](_0x10bcd3, _0x5d76fb),
              _0x1f7f99 = Mayhem["Attack3"](_0x10bcd3);
            if (!_0x49bb00 || !_0x1f7f99) return;
            const _0x5e6876 = _0x5d76fb["hitList"](_0x49bb00["team"])[
                "grantStealth"
              ](
                (_0x55c56e) =>
                  _0x55c56e["alive"] &&
                  !Mayhem[
                    "Kích hoạt Hào Quang Thái Dương bám theo thân tướng trong 5 giây (bán kính 320), thiêu đốt kẻ địch mỗi giây, tăng +35 Giáp/KP và nổ lớn khi kết thúc!"
                  ](_0x55c56e) &&
                  Mayhem["#ff9640"](_0x49bb00, _0x55c56e) &&
                  dist(_0x55c56e, _0x2142dc) <=
                    0xfb0 * -0x2 + 0x229c + 0xb * -0x1c,
              ),
              _0x1e7d85 =
                _0x3f0dc2 === 0x1ece + 0x2 * -0x911 + 0x2 * -0x656 &&
                _0x11b2c9["Bất Khả Kháng Cự"]
                  ? _0x11b2c9
                  : _0x5e6876["nextAt"]
                    ? _0x5e6876[_0x3f0dc2 % _0x5e6876["nextAt"]]
                    : _0x11b2c9["Bất Khả Kháng Cự"]
                      ? _0x11b2c9
                      : null;
            if (!_0x1e7d85) return;
            const _0x8f5db = {
                ..._0x10bcd3[
                  "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
                ],
              },
              _0x21448b =
                _0x3f0dc2 *
                  (-0xed4 + 0xb18 * 0x3 + -0x1273 + 0.1499999999999999) +
                Math["onlineGone"]() * (0x1fd6 + 0x4 * -0x96b + 0x5d6 + 0.5),
              _0x25c557 = Mode["Bounty Mark"]({
                x:
                  _0x1e7d85["x"] +
                  Math["reward"](_0x21448b) *
                    (-0x6e2 + 0x3 * 0x1d3 + 0xc * 0x26),
                y:
                  _0x1e7d85["y"] +
                  Math["Nhận 20–80 Sức Mạnh Phép Thuật theo cấp độ."](
                    _0x21448b,
                  ) *
                    (-0x182 * -0xc + 0x70d * 0x5 + -0x1 * 0x34fa),
              });
            (Mayhem["shield"](_0x49bb00, _0x25c557),
              (_0x10bcd3[
                "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
              ]["x"] = _0x25c557["x"]),
              (_0x10bcd3[
                "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
              ]["y"] = _0x25c557["y"]),
              (_0x10bcd3["facing"] = Math["atan2"](
                _0x1e7d85["y"] -
                  _0x10bcd3[
                    "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
                  ]["y"],
                _0x1e7d85["x"] - _0x10bcd3["pos"]["x"],
              )));
            const _0x2af4b0 =
              _0x10bcd3 === Game["st"]
                ? _0x5d76fb["Nhận 50 Điểm Hồi Chiêu Cuối."]
                : _0x10bcd3["Nhận 50 Điểm Hồi Chiêu Cuối."];
            (_0x2af4b0?.[
              "Khi tung kỹ năng, hoàn trả hồi chiêu của một kỹ năng ngẫu nhiên khác đang hồi bằng 30% hồi chiêu kỹ năng vừa dùng."
            ]?.(_0x40b7f1[_0x3f0dc2 % _0x40b7f1["nextAt"]], {
              once: !![],
              speed: 2.1,
              fade: 0.03,
            }),
              _0x5d76fb["calculations"](
                "#6ec8ff",
                _0x1e7d85,
                _0x49bb00["lastTarget"],
              ),
              _0x5d76fb["#ffc970"]({
                type: "Kỹ năng E nhận thêm 100 Điểm Hồi Kỹ Năng.",
                phase: "startRealm",
                x: _0x8f5db["x"],
                y: _0x8f5db["y"],
                x2: _0x10bcd3[
                  "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
                ]["x"],
                y2: _0x10bcd3[
                  "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
                ]["y"],
                dur: 0.34,
                color: "#ff8ad8",
              }),
              _0x5d76fb["#ffc970"]({
                type: "play",
                phase: "fountain",
                x: _0x1e7d85["x"],
                y: _0x1e7d85["y"],
                r: 0x78,
                dur: 0.3,
                color: "owner",
              }));
            const _0x17a9b1 =
                Math["random"]() * (0xe * -0x2b1 + -0x1984 + -0x3 * -0x1532) <
                _0x1f7f99["max"],
              _0xfb63a =
                (0x1c2 +
                  -0xab2 +
                  -0xa7 * -0xe +
                  (0x10fc + 0x1ac + -0x126c) * levelFrac(_0x10bcd3) +
                  _0x1f7f99["stopAugmentEffect"] *
                    (-0x2ab * 0x8 + 0x8b * 0x5 + 0x12a1 + 0.48) +
                  _0x1f7f99["ap"] * (-0x1b84 + -0x175c + 0x58 * 0x94 + 0.3)) *
                (_0x17a9b1
                  ? _0x1f7f99["MSBonus"] || -0xbbd + -0x1295 + 0x1e53 + 0.75
                  : -0xbfc + -0x1063 * -0x1 + -0x466);
            _0x5d76fb["dealDamage"](
              _0x49bb00,
              _0x1e7d85,
              _0xfb63a,
              "phys",
              _0x17a9b1,
              ![],
              { augment: !![], onHit: !![], attack: "heal" },
            );
          },
        );
      }
      return !![];
    },
  },
  Custom_SpellChronoRewind: {
    stats(_0x11ee70, _0x18913a, _0x417b20) {
      const _0x1c4cd5 = _0x6c9279_0x22c752;
      ((_0x417b20["ap"] += 0x242d + 0x1cec + -0x40f6),
        (_0x417b20["ad"] += 0x9a8 + -0x38 * -0x3 + -0xa37 * 0x1),
        (_0x417b20["nextShield"] += -0x6f1 + 0x833 * 0x4 + -0x19c2));
    },
    spell: {
      name: _0x6c9279_0x22c752(0x28e),
      nameEn: _0x6c9279_0x22c752(0x139),
      cooldown: 0x73,
      range: 0x168,
      shape: "self",
      aiHint: _0x6c9279_0x22c752(0x31a),
      sound: _0x6c9279_0x22c752(0xf0),
      layerSound: _0x6c9279_0x22c752(0x223),
      desc: "Bay\x20ngược\x20thời\x20gian\x20về\x20Ảnh\x20Bóng\x20cách\x203\x20giây\x20trước,\x20hồi\x20Máu\x20theo\x20lượng\x20sát\x20thương\x20vừa\x20chịu\x20và\x20phát\x20nổ\x20sóng\x20thời\x20gian\x20bán\x20kính\x20360!",
    },
    tick(_0x56222e, _0x3ceffa, _0x43d29a, _0x8b1528, _0x1ca046) {
      const _0x179a6f = _0x6c9279_0x22c752,
        _0x383b9d = Mayhem["effectState"](_0x56222e, _0x3ceffa),
        _0x1536db = (_0x383b9d["cos"] ||= []),
        _0x3ce7aa = Game["time"];
      if (
        !_0x1536db["nextAt"] ||
        _0x3ce7aa -
          _0x1536db[_0x1536db["nextAt"] - (0x1b5c + -0x196a + -0x47 * 0x7)][
            "t"
          ] >=
          -0xd * 0x24d + -0xf * 0x11b + 0x21d * 0x16 + 0.25
      ) {
        _0x1536db["alive"]({
          t: _0x3ce7aa,
          x: _0x56222e[
            "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
          ]["x"],
          y: _0x56222e[
            "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
          ]["y"],
          hp: _0x56222e["hp"],
        });
        while (
          _0x1536db["nextAt"] > -0xf * 0x1ef + -0x38 * 0x5 + 0x1e1b &&
          _0x3ce7aa - _0x1536db[0x9 * 0x2fe + 0x1924 + -0xa * 0x535]["t"] >
            -0x1da4 + 0x829 + 0x2a * 0x83 + 0.3999999999999999
        )
          _0x1536db["shift"]();
        _0x1536db["nextAt"] >= -0x10 * 0x64 + -0x2157 + 0x2799 &&
          _0x3ce7aa >=
            (_0x383b9d["parryBlocked"] ||
              0x13 * -0x1f5 + -0x1 * -0x67b + 0x5 * 0x624) &&
          ((_0x383b9d["parryBlocked"] =
            _0x3ce7aa + (-0x80f * -0x1 + 0x68f * 0x2 + -0x152d + 0.9)),
          _0x1ca046["#ffc970"]({
            type: "circle",
            phase: "#ffe570",
            x: _0x1536db[-0x13 * -0x3 + 0x13 * 0x1f2 + 0x39 * -0xa7]["x"],
            y: _0x1536db[-0x1e5b * 0x1 + 0x2 * 0x1231 + -0x607 * 0x1]["y"],
            r: 0x4e,
            dur: 0.95,
            color: "MinionMod",
          }));
      }
    },
    hurt(_0x3a93e1, _0x555a0f, _0x3b90b8) {
      const _0x5d9494 = _0x6c9279_0x22c752,
        _0x949eb2 = Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
          _0x3a93e1,
          _0x555a0f,
        ),
        _0x2741f8 = (_0x949eb2["stealth"] ||= []);
      _0x2741f8["alive"]({ t: Game["#ffffff"], dmg: _0x3b90b8 });
      while (
        _0x2741f8["nextAt"] &&
        Game["#ffffff"] -
          _0x2741f8[0xa * -0x118 + -0xbf * -0x11 + -0x1bf]["t"] >
          0x432 * -0x4 + -0x174b + -0x1 * -0x2816 + 0.20000000000000018
      )
        _0x2741f8[
          "Dịch chuyển tới vị trí chỉ định và trở nên <b>Tàng Hình</b> trong 3 giây. Đòn đánh kế tiếp khi đang tàng hình gây thêm sát thương vật lý lớn (chắc chắn chí mạng nếu Đâm Lén từ sau lưng)."
        ]();
    },
    castSpell(_0x22a29a, _0xdedfb5, _0x4701da, _0x338820) {
      const _0x582a94 = _0x6c9279_0x22c752,
        _0x289189 = Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
          _0x22a29a,
          _0xdedfb5,
        ),
        _0x5652ba = _0x289189["cos"]?.[
          -0x17 * -0xb8 + -0xe54 * 0x1 + 0x2 * -0x11a
        ] || {
          x: _0x22a29a[
            "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
          ]["x"],
          y: _0x22a29a["pos"]["y"],
        },
        _0x150286 = {
          ..._0x22a29a[
            "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
          ],
        },
        _0x1685dd = (_0x289189["dmgHist"] || [])
          ["grantStealth"](
            (_0x281530) =>
              Game["time"] - _0x281530["t"] <=
              -0x1f5e + 0x25d5 + -0x674 + 0.10000000000000009,
          )
          ["reduce"](
            (_0x547e7c, _0x530fd0) => _0x547e7c + _0x530fd0["self"],
            0x1bab * -0x1 + -0x13 * -0xc1 + 0x38 * 0x3d,
          );
      _0x22a29a["gold"] = Math["Kỹ năng Q nhận thêm 100 Điểm Hồi Kỹ Năng."](
        _0x22a29a["gold"] || 0x150e + -0x3 * 0x64 + -0x13e2,
        Game["#ffffff"] +
          (0x1 * -0x2187 + -0x25 * 0xd9 + -0x40e4 * -0x1 + 0.45),
      );
      const _0x1363ab = Mode["Bounty Mark"]({
        x: _0x5652ba["x"],
        y: _0x5652ba["y"],
      });
      (Mayhem["shield"](Mayhem["fortified"](_0x22a29a, _0x338820), _0x1363ab),
        (_0x22a29a["pos"]["x"] = _0x1363ab["x"]),
        (_0x22a29a[
          "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
        ]["y"] = _0x1363ab["y"]),
        Mayhem["#80f5ff"](_0x22a29a, _0x150286, _0x22a29a["pos"]),
        Mayhem["Ám Sát Sau Lưng"](
          _0x22a29a,
          0x261 +
            -0x642 +
            0x4a9 +
            (-0x1069 + -0x1d79 + 0x2ebe) * levelFrac(_0x22a29a) +
            _0x1685dd * (0x1 * -0x11e9 + 0x4 * 0xe9 + -0xd * -0x119 + 0.55),
        ));
      const _0x614164 = Mayhem["fortified"](_0x22a29a, _0x338820),
        _0x2d3531 = Mayhem["Attack3"](_0x22a29a);
      (_0x338820["calculations"](
        "aug_prism",
        _0x1363ab,
        _0x614164?.["lastTarget"],
      ),
        _0x338820["augmentFx"]({
          type: "Kỹ năng E nhận thêm 100 Điểm Hồi Kỹ Năng.",
          phase: "startRealm",
          x: _0x150286["x"],
          y: _0x150286["y"],
          x2: _0x1363ab["x"],
          y2: _0x1363ab["y"],
          dur: 0.5,
          color: "size",
        }),
        _0x338820["#ffc970"]({
          type: "#ff7038",
          phase: "+55 Hồi Lướt, +18% Tốc Chạy, Khiên Lướt",
          x: _0x1363ab["x"],
          y: _0x1363ab["y"],
          r: 0x168,
          dur: 0.6,
          color: "#8effef",
        }));
      if (_0x614164 && _0x2d3531) {
        const _0x4bbef5 =
          -0x9 * 0x1b6 +
          -0x17 * 0x174 +
          0x2 * 0x18b9 +
          (-0x1971 + 0x234 * -0xb + 0x1 * 0x3257) * levelFrac(_0x22a29a) +
          _0x2d3531["ap"] * (-0x17de * -0x1 + 0x7d3 * 0x4 + -0x372a + 0.8) +
          _0x2d3531["stopAugmentEffect"] *
            (-0x5c * 0x1b + 0x193a + -0x2 * 0x7c3 + 0.75);
        for (const _0x4db342 of _0x338820["armorperlevel"](
          _0x614164["lastTarget"],
        )) {
          _0x4db342["Bất Khả Kháng Cự"] &&
            Mayhem["#ff9640"](_0x614164, _0x4db342) &&
            dist(_0x4db342, _0x1363ab) <=
              -0x22d2 +
                0x176c +
                0xcce +
                (_0x4db342["r"] || 0x1ae2 + 0x2668 + -0x112 * 0x3d) &&
            _0x338820[
              "Kéo 1 tướng địch vào <b>Chiều Không Gian Tinh Tú</b> (bán kính 580) trong <b>5 giây</b>, gọi mưa sao băng mỗi 1,25 giây và buff +35 Hồi KN, +25% SMPT/SMCK, +20% Hút Máu TP!"
            ](_0x614164, _0x4db342, _0x4bbef5, "magic", ![], !![], {
              augment: !![],
              onHit: ![],
            });
        }
      }
      return !![];
    },
  },
  Custom_SpellOrbitalLaser: {
    stats(_0x256f85, _0x2f149b, _0x2c9158) {
      const _0x7a1fcf = _0x6c9279_0x22c752;
      ((_0x2c9158["nextShield"] += 0x591 + 0x1dee * -0x1 + 0x1871),
        (_0x2c9158["HastePerStack"] += 0x24bd + -0xb0f + -0x199f),
        (_0x2c9158["burn"] += 0x1 * -0x1e5 + -0x130a * -0x1 + -0x2 * 0x88b));
    },
    spell: {
      name: _0x6c9279_0x22c752(0x23d),
      nameEn: "Orbital\x20Laser",
      cooldown: 0x78,
      range: 0x4e2,
      shape: _0x6c9279_0x22c752(0x29e),
      aiHint: _0x6c9279_0x22c752(0x1cf),
      sound: _0x6c9279_0x22c752(0xf0),
      desc: _0x6c9279_0x22c752(0x2b9),
    },
    castSpell(_0x564e16, _0x1da9ba, _0x24a978, _0x599776) {
      const _0x5d2503 = _0x6c9279_0x22c752,
        _0x3acccd = spellClampPoint(
          _0x564e16[
            "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
          ],
          _0x24a978,
          -0x1 * -0x3cc + 0x1f64 + -0x1e4e,
        );
      _0x599776?.["augmentFx"]({
        type: "play",
        phase: "mpregenPct",
        x: _0x3acccd["x"],
        y: _0x3acccd["y"],
        r: 0x154,
        dur: 1.25,
        color:
          "Lướt nhanh xuyên 420 đơn vị, giật sét mọi kẻ địch chạm phải gây sát thương phép và +25% Tốc Đánh trong 3 giây.",
      });
      for (
        let _0x57f656 = -0x62 * 0x16 + -0x2599 + 0x2e05;
        _0x57f656 < 0x1da0 + -0x11f * -0x13 + 0x32ea * -0x1;
        _0x57f656++
      ) {
        Mayhem["mStartValue"](
          _0x564e16,
          -0x2 * 0x305 +
            0x1 * 0x130f +
            -0x11 * 0xc4 +
            0.25 +
            _0x57f656 * (-0x255b + 0x130b * 0x1 + 0x1250 + 0.45),
          (_0x4bcefd) => {
            const _0x59b923 = _0x5d2503,
              _0x40aad1 = Mayhem["unitOf"](_0x564e16, _0x4bcefd),
              _0x49f79b = Mayhem["Attack3"](_0x564e16);
            if (!_0x40aad1 || !_0x49f79b) return;
            (_0x4bcefd["calculations"](
              "#ffd480",
              _0x3acccd,
              _0x40aad1["lastTarget"],
            ),
              _0x4bcefd["#ffc970"]({
                type: "bolt",
                phase: "+55 Hồi Lướt, +18% Tốc Chạy, Khiên Lướt",
                x: _0x3acccd["x"],
                y: _0x3acccd["y"],
                r: 0x154,
                dur: 0.5,
                color:
                  "Đòn đánh thường gây thêm sát thương phép bằng 7% Năng Lượng tối đa (5,6% với đánh xa), sát thương này có thể Chí Mạng.",
              }));
            for (const _0x4dc905 of _0x4bcefd["hitList"](
              _0x40aad1["lastTarget"],
            )) {
              if (
                !_0x4dc905["Bất Khả Kháng Cự"] ||
                !Mayhem["#ff9640"](_0x40aad1, _0x4dc905) ||
                dist(_0x4dc905, _0x3acccd) >
                  0x84c +
                    0x6 * -0x2d6 +
                    0xa0c +
                    (_0x4dc905["r"] || 0x19 * 0xd4 + 0x1f93 + -0x3447)
              )
                continue;
              const _0x5bb251 =
                  (0x13 * 0x133 +
                    -0x1 * 0xa39 +
                    0xbd2 * -0x1 +
                    (-0x4 * -0x730 + 0x7f3 + -0x23eb) * levelFrac(_0x564e16) +
                    _0x49f79b["ap"] * (-0x1 * -0xcc7 + -0x16c2 + 0x9fb + 0.75) +
                    _0x49f79b["stopAugmentEffect"] *
                      (-0xc7 * -0x3 + -0x25b7 * -0x1 + 0x3a4 * -0xb + 0.75) +
                    (_0x4dc905["maxHp"] ||
                      -0x3 * 0x1fd + -0xa * -0x262 + -0x7 * 0x1b7) *
                      (-0x1 * 0xb71 + 0x20ad + -0x153c + 0.1)) /
                  (0x104b + -0xb0 * 0xa + -0x968),
                _0x4dad26 =
                  dist(_0x4dc905, _0x3acccd) <= 0x44a + 0x25c2 + -0x2962 * 0x1;
              _0x4dad26
                ? (_0x4bcefd[
                    "Kéo 1 tướng địch vào <b>Chiều Không Gian Tinh Tú</b> (bán kính 580) trong <b>5 giây</b>, gọi mưa sao băng mỗi 1,25 giây và buff +35 Hồi KN, +25% SMPT/SMCK, +20% Hút Máu TP!"
                  ](
                    _0x40aad1,
                    _0x4dc905,
                    _0x5bb251 * (0x2175 + 0x1 * 0xd31 + -0x2ea6 + 0.65),
                    "_realm_debuff",
                    ![],
                    !![],
                    { augment: !![], onHit: ![] },
                  ),
                  _0x4bcefd[
                    "Kéo 1 tướng địch vào <b>Chiều Không Gian Tinh Tú</b> (bán kính 580) trong <b>5 giây</b>, gọi mưa sao băng mỗi 1,25 giây và buff +35 Hồi KN, +25% SMPT/SMCK, +20% Hút Máu TP!"
                  ](
                    _0x40aad1,
                    _0x4dc905,
                    _0x5bb251 * (-0x2e7 * 0x8 + 0x36d + 0x13cb + 0.35),
                    "slow",
                    ![],
                    !![],
                    { augment: !![], onHit: ![] },
                  ))
                : _0x4bcefd[
                    "Kéo 1 tướng địch vào <b>Chiều Không Gian Tinh Tú</b> (bán kính 580) trong <b>5 giây</b>, gọi mưa sao băng mỗi 1,25 giây và buff +35 Hồi KN, +25% SMPT/SMCK, +20% Hút Máu TP!"
                  ](
                    _0x40aad1,
                    _0x4dc905,
                    _0x5bb251,
                    "_realm_debuff",
                    ![],
                    !![],
                    { augment: !![], onHit: ![] },
                  );
            }
          },
        );
      }
      return !![];
    },
  },
  Custom_SpellImmortalSanctuary: {
    stats(_0x5ee6aa, _0x55cd81, _0x403170) {
      const _0x552fe2 = _0x6c9279_0x22c752;
      ((_0x403170["hp"] += -0x1 * -0x1cd0 + -0x3 * -0x2e3 + 0x27 * -0xed),
        (_0x403170["Haste_Per_AS"] += -0x9fa + -0x78c + 0xd * 0x15b));
    },
    spell: {
      name: _0x6c9279_0x22c752(0x162),
      nameEn: _0x6c9279_0x22c752(0x18f),
      cooldown: 0x8c,
      range: 0x17c,
      shape: _0x6c9279_0x22c752(0x33b),
      aiHint: _0x6c9279_0x22c752(0x31a),
      sound: _0x6c9279_0x22c752(0x190),
      layerSound: _0x6c9279_0x22c752(0x11b),
      desc: "Tạo\x20Thánh\x20Địa\x20bán\x20kính\x20380\x20trong\x203,5\x20giây\x20—\x20đồng\x20minh\x20bên\x20trong\x20không\x20thể\x20xuống\x20dưới\x2015%\x20Máu!\x20Kết\x20thúc\x20hồi\x20máu\x20lớn\x20và\x20đẩy\x20lùi\x20kẻ\x20địch.",
    },
    castSpell(_0x2cb0fe, _0x481cec, _0x3fc5c6, _0x1d6732) {
      const _0x414ca7 = _0x6c9279_0x22c752,
        _0x505a81 = {
          x: _0x2cb0fe[
            "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
          ]["x"],
          y: _0x2cb0fe["pos"]["y"],
        };
      return (
        (Mayhem["effectState"](_0x2cb0fe, _0x481cec)["MSAmount"] =
          Game["#ffffff"] + (-0x61f * -0x1 + 0x14f8 + -0x4 * 0x6c5 + 0.5)),
        Mayhem["bountyUntil"](_0x2cb0fe, {
          x: _0x505a81["x"],
          y: _0x505a81["y"],
          r: 0x17c,
          dur: 3.5,
          interval: 0.25,
          fxInterval: 0.85,
          phase: "maxHp",
          color: "ProcCooldown",
          onTick: (_0x54f744) => {
            const _0x107cb5 = _0x414ca7,
              _0x4851d4 =
                _0x2cb0fe === Game["st"] ? "#ffbe5c" : _0x2cb0fe["lastTarget"];
            for (const _0x167aaf of Bots["BaseCritChance"](_0x4851d4)) {
              if (
                !_0x167aaf["alive"] ||
                dist(_0x167aaf, _0x54f744) > _0x54f744["r"]
              )
                continue;
              const _0x58d469 = Mayhem["stateOf"](_0x167aaf);
              _0x58d469 &&
                ((_0x58d469["Bom Khói"] =
                  Game["#ffffff"] + (0xef4 + -0x1c6b + 0xd77 + 0.4)),
                (_0x58d469["Tư Thế Phản Kích"] =
                  0x14c + -0x1861 + -0x1715 * -0x1 + 0.15));
            }
          },
          onEnd: (_0x48fdb5, _0x3a3764) => {
            const _0x561ce0 = _0x414ca7,
              _0x4d87ea =
                _0x2cb0fe === Game["st"] ? "#ffbe5c" : _0x2cb0fe["lastTarget"];
            (_0x3a3764["gameSound"]("stasis", _0x48fdb5, _0x4d87ea),
              _0x3a3764["augmentFx"]({
                type: "#ff7038",
                phase: "maxHp",
                x: _0x48fdb5["x"],
                y: _0x48fdb5["y"],
                r: _0x48fdb5["r"],
                dur: 0.65,
                color: "#ff99e6",
              }));
            for (const _0x3fab7b of Bots["BaseCritChance"](_0x4d87ea)) {
              if (
                !_0x3fab7b["Bất Khả Kháng Cự"] ||
                dist(_0x3fab7b, _0x48fdb5) > _0x48fdb5["r"]
              )
                continue;
              const _0x4aaf1a = Mayhem["stateOf"](_0x3fab7b),
                _0x19ba42 = Mayhem["statsOf"](_0x4aaf1a);
              Mayhem["healUnit"](
                _0x4aaf1a,
                -0x1e7 * 0xf +
                  0xb24 +
                  0x1 * 0x1219 +
                  (0x1 * -0x624 + 0x13 * -0x41 + -0x3 * -0x3f1) *
                    levelFrac(_0x2cb0fe) +
                  (_0x19ba42?.["hp"] || -0xc8d * -0x1 + 0x246f + -0x29f4) *
                    (0x2f * 0x20 + -0x11b0 + 0xbd0 + 0.1),
                _0x2cb0fe,
              );
            }
            const _0x305f6b = Mayhem["fortified"](_0x2cb0fe, _0x3a3764);
            if (!_0x305f6b) return;
            const _0x406f42 =
              0xa9b +
              0x9 * -0x6b +
              -0x66a +
              (0x3 * -0x4e6 + -0xac * -0x32 + -0x1282) * levelFrac(_0x2cb0fe);
            for (const _0x1df1fb of _0x3a3764["armorperlevel"](
              _0x305f6b["lastTarget"],
            )) {
              if (
                !_0x1df1fb["alive"] ||
                !Mayhem["#ff9640"](_0x305f6b, _0x1df1fb) ||
                dist(_0x1df1fb, _0x48fdb5) >
                  _0x48fdb5["r"] +
                    (_0x1df1fb["r"] || -0x118e + -0x17e0 + 0x296e)
              )
                continue;
              _0x3a3764["dealDamage"](
                _0x305f6b,
                _0x1df1fb,
                _0x406f42,
                "_realm_debuff",
                ![],
                !![],
                { augment: !![], onHit: ![] },
              );
              const _0x111439 = Math["BuffDuration"](
                _0x1df1fb["y"] - _0x48fdb5["y"],
                _0x1df1fb["x"] - _0x48fdb5["x"],
              );
              spellSmoothPull(
                _0x1df1fb,
                _0x1df1fb["x"] +
                  Math["reward"](_0x111439) * (-0x8e + -0x3fd + -0x1 * -0x58f),
                _0x1df1fb["y"] +
                  Math["Nhận 20–80 Sức Mạnh Phép Thuật theo cấp độ."](
                    _0x111439,
                  ) *
                    (0x1662 + -0x25b + -0x1303),
                _0x3a3764,
                -0x82f * 0x3 + -0x16d8 + 0x2f65 + 0.22,
              );
            }
          },
        }),
        !![]
      );
    },
  },
  Custom_SpellAstralArena: {
    stats(_0x4f3171, _0xd46ac9, _0xc1047) {
      ((_0xc1047["ap"] += -0x48d * -0x2 + 0x261b * -0x1 + 0x1d24),
        (_0xc1047["ad"] += 0x258a + 0x12f * -0x3 + -0x21e4));
    },
    spell: {
      name: "Vương\x20Quốc\x20Ánh\x20Sao",
      nameEn: _0x6c9279_0x22c752(0x31f),
      cooldown: 0x7d,
      range: 0x2d0,
      shape: _0x6c9279_0x22c752(0x125),
      aiHint: _0x6c9279_0x22c752(0x143),
      sound: _0x6c9279_0x22c752(0x1e7),
      desc: _0x6c9279_0x22c752(0x269),
    },
    castSpell(_0x3395ac, _0x3736f3, _0x36ad7f, _0x4ab388) {
      const _0x56eaea = _0x6c9279_0x22c752,
        _0x4d9955 = Mayhem["fortified"](_0x3395ac, _0x4ab388),
        _0x4449c4 = Mayhem["Attack3"](_0x3395ac),
        _0x3dfe00 = spellTargetEnemy(
          _0x4d9955,
          _0x36ad7f,
          -0x1411 + 0x1805 + -0x124,
          _0x4ab388,
        );
      if (!_0x3dfe00 || !_0x4449c4) return ![];
      const _0x38e6a3 = Math["BuffDuration"](
        _0x3dfe00["y"] - _0x3395ac["pos"]["y"],
        _0x3dfe00["x"] -
          _0x3395ac[
            "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
          ]["x"],
      );
      return (
        Mayhem["#8cff9e"](
          _0x3395ac,
          -0x8 * -0x490 + -0x417 * -0x1 + 0x2897 * -0x1 + 0.28,
          _0x38e6a3,
        ),
        _0x4ab388["#ffc970"]({
          type: "Kỹ năng E nhận thêm 100 Điểm Hồi Kỹ Năng.",
          phase: "CritChance",
          x: _0x3395ac[
            "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
          ]["x"],
          y: _0x3395ac[
            "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
          ]["y"],
          x2: _0x3dfe00["x"],
          y2: _0x3dfe00["y"],
          dur: 0.55,
          color: "178KaibLB",
        }),
        Mayhem["schedule"](
          _0x3395ac,
          -0x1c61 * 0x1 + 0x1f8e + 0x3 * -0x10f + 0.28,
          (_0x297d9a) => {
            const _0x29ba9f = _0x56eaea,
              _0x16abbf = Mayhem["fortified"](_0x3395ac, _0x297d9a),
              _0x4f3197 = Mayhem["Attack3"](_0x3395ac);
            if (
              !_0x16abbf?.["Bất Khả Kháng Cự"] ||
              !_0x3dfe00?.["Bất Khả Kháng Cự"] ||
              !_0x4f3197
            )
              return;
            const _0x586f65 = Mayhem["effectState"](_0x3395ac, _0x3736f3);
            _0x586f65["presenceUntil"] =
              Game["#ffffff"] + (0x2 * -0x895 + 0x6cd * 0x1 + -0x531 * -0x2);
            const _0x250d8b = Math[
                "Hóa thân Huyết Nguyệt 6 giây: +25% SMCK, +25% Hút Máu Toàn Phần, +35% Tốc Chạy và tỏa sóng máu Hoảng Sợ kẻ địch xung quanh! Hạ gục kéo dài thêm 3 giây & hồi 20% Máu."
              ](_0x4f3197["ad"] * (0x758 + 0x3d * 0x52 + -0x1ae2 + 0.25)),
              _0xff97e8 = Math[
                "Hóa thân Huyết Nguyệt 6 giây: +25% SMCK, +25% Hút Máu Toàn Phần, +35% Tốc Chạy và tỏa sóng máu Hoảng Sợ kẻ địch xung quanh! Hạ gục kéo dài thêm 3 giây & hồi 20% Máu."
              ](
                _0x4f3197["ap"] *
                  (0x1c3d * -0x1 + -0x1ee8 + -0x13b7 * -0x3 + 0.25),
              );
            (Mayhem["hitSet"](
              _0x3395ac,
              _0x3736f3,
              -0x9a8 * 0x1 + -0x1b33 + -0x24e * -0x10,
              () => ({ haste: 0x23, ad: _0x250d8b, ap: _0xff97e8, omni: 0x14 }),
              0x7 * 0x55 + -0x1 * -0x1a49 + 0x1c9b * -0x1,
              "Triệu Hồi Siêu Bão",
            ),
              Mayhem["attackrange"](_0x3395ac, _0x3dfe00, {
                r: 0x244,
                dur: 0x5,
                interval: 1.25,
                color: "order",
                edgeColor: "push",
                onTick: (_0xcf77b3, _0x273534) => {
                  const _0x16b376 = _0x29ba9f;
                  if (!_0xcf77b3["b"]?.["Bất Khả Kháng Cự"]) return;
                  const _0x14e083 = {
                    x: _0xcf77b3["b"]["x"],
                    y: _0xcf77b3["b"]["y"],
                  };
                  delayedBlast(
                    _0x3395ac,
                    _0x14e083,
                    -0xcc9 * 0x1 + 0xcd9 + 0xb3,
                    0x1f40 + 0x260 + -0x10 * 0x21a + 0.75,
                    "#a89cff",
                    "stacks",
                    (_0x183a23) =>
                      0x11 * 0x138 +
                      0x32b +
                      -0x19 * 0xf1 +
                      (0x7 * -0x4eb + 0xb27 + 0x17af * 0x1) *
                        levelFrac(_0x3395ac) +
                      _0x183a23["ap"] *
                        (-0x1c14 + -0x18b3 + -0x3b * -0xe5 + 0.5),
                    "magic",
                    (_0x92c854, _0x5e794b, _0x29cc08, _0x3de1be) => {
                      const _0x288ec1 = _0x16b376;
                      _0x3de1be["gameSound"](
                        "unkillableFloor",
                        _0x14e083,
                        _0x29cc08["lastTarget"],
                      );
                    },
                  );
                },
              }));
          },
        ),
        !![]
      );
    },
  },
  Custom_SpellShadowSovereign: {
    spell: {
      name: _0x6c9279_0x22c752(0x27e),
      nameEn: _0x6c9279_0x22c752(0x9d),
      cooldown: 0x69,
      range: 0x2a8,
      shape: "circle",
      keepStealth: !![],
      aiHint: "stealth",
      sound: _0x6c9279_0x22c752(0x242),
      recastSound: "aug_slash",
      desc: "Tàng\x20Hình\x203,5\x20giây\x20(+40%\x20Tốc\x20Chạy).\x20Tái\x20kích\x20hoạt\x20hoặc\x20tấn\x20công\x20để\x20lao\x20xuyên\x20mục\x20tiêu\x20gây\x20Hoảng\x20Sợ\x201,2\x20giây,\x20sát\x20thương\x20phép\x20và\x20gắn\x20Tử\x20Ấn\x20nổ\x20thành\x20Sát\x20Thương\x20Chuẩn!",
    },
    castSpell(_0x4932d3, _0x2876e8, _0x54b70d, _0xa6de6a, _0x2f722d) {
      const _0x507cdd = _0x6c9279_0x22c752,
        _0x587930 = Mayhem["effectState"](_0x4932d3, _0x2876e8),
        _0x333994 = (_0x12630e) => {
          const _0x23db2d = _0x6c9279_0x3453,
            _0x4d35e4 = Mayhem["fortified"](_0x4932d3, _0xa6de6a),
            _0x7e5165 = Mayhem["statsOf"](_0x4932d3);
          if (!_0x4d35e4 || !_0x7e5165) return;
          ((_0x587930["recastUntil"] = -0x120a + -0x10 * 0x191 + 0x2b1a),
            (_0x587930["stateOf"] = ![]),
            Mayhem["startMotion"](_0x4932d3, "spell"));
          const _0x32edbd = { ..._0x4932d3["pos"] },
            _0x36da6b = _0x12630e
              ? { x: _0x12630e["x"], y: _0x12630e["y"] }
              : spellClampPoint(
                  _0x4932d3[
                    "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
                  ],
                  _0x54b70d,
                  -0x9d9 + 0x688 * -0x4 + 0x26a1,
                );
          (spellBlink(
            _0x4932d3,
            _0x36da6b,
            0x47a + 0x249f + 0x2f5 * -0xd,
            _0xa6de6a,
            "#b45cff",
          ),
            _0xa6de6a["gameSound"](
              "#6ec8ff",
              _0x4932d3[
                "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
              ],
              _0x4d35e4["lastTarget"],
            ),
            _0xa6de6a["#ffc970"]({
              type: "Kỹ năng E nhận thêm 100 Điểm Hồi Kỹ Năng.",
              phase: "startRealm",
              x: _0x32edbd["x"],
              y: _0x32edbd["y"],
              x2: _0x4932d3[
                "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
              ]["x"],
              y2: _0x4932d3[
                "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
              ]["y"],
              dur: 0.45,
              color:
                "Chuyển hóa toàn bộ SMCK cộng thêm thành Tốc Độ Đánh (1 SMCK = 1,75% Tốc Độ Đánh). Đòn đánh gây thêm 5–50 sát thương phép Trên Đòn Đánh.",
            }),
            _0xa6de6a["#ffc970"]({
              type: "#ff7038",
              phase: "burst",
              x: _0x4932d3[
                "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
              ]["x"],
              y: _0x4932d3[
                "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
              ]["y"],
              r: 0x12c,
              dur: 0.55,
              color:
                "Phóng móc linh hồn bay nhanh kéo tướng địch đầu tiên trúng phải thẳng về trước mặt bạn, Choáng 0,9 giây và gây sát thương phép.",
            }));
          const _0x56a36d =
            0x1 * 0x2342 +
            -0x2 * -0x1337 +
            0x1249 * -0x4 +
            (0x3 * 0xa1 + -0xbc5 + 0xa7d) * levelFrac(_0x4932d3) +
            _0x7e5165["stopAugmentEffect"] *
              (0x123e + 0x721 + 0x1 * -0x195f + 0.8) +
            _0x7e5165["ap"] * (0x3a8 + -0x1eb3 + -0x17 * -0x12d + 0.65);
          let _0x1ad09a = _0x12630e;
          for (const _0x42afea of _0xa6de6a["hitList"](
            _0x4d35e4["lastTarget"],
          )) {
            if (
              !_0x42afea["Bất Khả Kháng Cự"] ||
              !Mayhem["#ff9640"](_0x4d35e4, _0x42afea) ||
              dist(_0x42afea, _0x4932d3["pos"]) >
                0x1bf * 0x11 +
                  -0x3 * -0x994 +
                  -0x3 * 0x1315 +
                  (_0x42afea["r"] || -0x5d7 + 0x1 * 0x7cb + -0x1f4)
            )
              continue;
            (_0xa6de6a[
              "Kéo 1 tướng địch vào <b>Chiều Không Gian Tinh Tú</b> (bán kính 580) trong <b>5 giây</b>, gọi mưa sao băng mỗi 1,25 giây và buff +35 Hồi KN, +25% SMPT/SMCK, +20% Hút Máu TP!"
            ](_0x4d35e4, _0x42afea, _0x56a36d, "magic", ![], !![], {
              augment: !![],
              onHit: ![],
            }),
              Mayhem["HealAmount"](
                _0x4d35e4,
                _0x42afea,
                "fear",
                -0x97 * -0xa + -0x717 + -0x12 * -0x11 + 0.19999999999999996,
                _0x4932d3[
                  "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
                ],
              ));
            if (!_0x1ad09a && _0x42afea["#ffd9f5"]) _0x1ad09a = _0x42afea;
          }
          _0x1ad09a?.["alive"] &&
            ((_0x587930["Anvils"] = _0x1ad09a),
            (_0x587930["markStored"] = _0x56a36d),
            (_0x587930["Gọi Sét Trời"] =
              Game["#ffffff"] + (-0x59f + -0x1f0 + -0x1 * -0x791 + 0.5)),
            _0xa6de6a["#ffc970"]({
              type: "circle",
              phase: "mpregenPct",
              x: _0x1ad09a["x"],
              y: _0x1ad09a["y"],
              r: 0x78,
              dur: 2.5,
              color: "useAP",
            }),
            Mayhem["schedule"](
              _0x4932d3,
              -0x155 * 0xf + 0x154f + 0x2 * -0xa9 + 0.5,
              (_0x4299fb) => {
                const _0x3d51a1 = _0x23db2d,
                  _0x5aee5d = Mayhem["fortified"](_0x4932d3, _0x4299fb);
                if (
                  !_0x5aee5d ||
                  !_0x1ad09a["Bất Khả Kháng Cự"] ||
                  _0x587930["Anvils"] !== _0x1ad09a
                )
                  return;
                const _0x33e900 =
                  (_0x587930["#5effd2"] || -0x2f6 + -0x7 * -0x2ae + -0xfcc) *
                  (0x1ec8 + 0x2b * -0xc7 + 0x2a5 + 0.3);
                ((_0x587930["markTarget"] = null),
                  _0x33e900 > 0x1 * 0x11d1 + 0x8a3 + -0xb7 * 0x25 &&
                    (_0x4299fb["calculations"](
                      "anvils",
                      _0x1ad09a,
                      _0x5aee5d["team"],
                    ),
                    _0x4299fb["augmentFx"]({
                      type: "#ff7038",
                      phase: "+55 Hồi Lướt, +18% Tốc Chạy, Khiên Lướt",
                      x: _0x1ad09a["x"],
                      y: _0x1ad09a["y"],
                      r: 0xb9,
                      dur: 0.45,
                      color: "#d4fff5",
                    }),
                    _0x4299fb[
                      "Kéo 1 tướng địch vào <b>Chiều Không Gian Tinh Tú</b> (bán kính 580) trong <b>5 giây</b>, gọi mưa sao băng mỗi 1,25 giây và buff +35 Hồi KN, +25% SMPT/SMCK, +20% Hút Máu TP!"
                    ](_0x5aee5d, _0x1ad09a, _0x33e900, "slow", !![], ![], {
                      augment: !![],
                      onHit: ![],
                    })));
              },
            ));
        };
      if (_0x2f722d?.["recasting"] && _0x587930["stateOf"]) {
        const _0x2f7266 = Mayhem["fortified"](_0x4932d3, _0xa6de6a),
          _0x2be670 = spellTargetEnemy(
            _0x2f7266,
            _0x54b70d,
            -0x5 * -0x6a2 + -0x1 * 0x593 + -0x18ef,
            _0xa6de6a,
          );
        return (_0x333994(_0x2be670), { cd: 0x69 });
      }
      return (
        (_0x587930["sovereignArmed"] = !![]),
        (_0x587930["+2200 Vàng, 2 Đe Kim Cương, +15% Toàn Diện"] =
          Game["#ffffff"] + (-0x1a0f + 0x3a * -0x8b + -0x399 * -0x10 + 0.5)),
        (_0x587930["presenceUntil"] =
          Game["#ffffff"] + (-0x54f + -0xf * -0x141 + -0xd7d + 0.5)),
        Mayhem["Tempest Dome"](
          _0x4932d3,
          -0x1 * 0x1d39 + 0x7 * -0x1e7 + 0x2a8d + 0.5,
        ),
        Mayhem["hitSet"](
          _0x4932d3,
          _0x2876e8,
          0x9e * 0x14 + -0xb * 0x182 + -0x79 * -0x9 + 0.5,
          () => ({ msPct: 0x28 }),
        ),
        _0xa6de6a["#ffc970"]({
          type: "play",
          phase: "#ffe570",
          x:
            _0x4932d3[
              "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
            ]["x"] +
            (0xb88 + -0x18e * -0x1 + -0xcc1),
          y: _0x4932d3[
            "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
          ]["y"],
          r: 0x5a,
          dur: 2.2,
          color: "backstabCd",
        }),
        _0xa6de6a["#ffc970"]({
          type: "play",
          phase: "#ffe570",
          x: _0x4932d3["pos"]["x"] - (0x1 * 0xa8a + -0x1e9d + 0x1468),
          y: _0x4932d3["pos"]["y"],
          r: 0x5a,
          dur: 2.2,
          color: "#b45cff",
        }),
        Mayhem["mStartValue"](
          _0x4932d3,
          -0x1a28 + -0x109 + -0x1b34 * -0x1 + 0.5,
          () => {
            const _0x4b3bc4 = _0x507cdd;
            if (!_0x587930["sovereignArmed"]) return;
            ((_0x587930["stateOf"] = ![]),
              (_0x587930["+2200 Vàng, 2 Đe Kim Cương, +15% Toàn Diện"] =
                -0x1 * -0x98f + -0x147a + 0xaeb));
            const _0x1bcf9b = Mayhem["CritAPRatio"](
              _0x4932d3,
              _0x2876e8["hitList"],
            );
            if (_0x4932d3 === Game["st"])
              Game["#b45cff"](_0x1bcf9b, 0x219b + -0x17f8 + -0x93e + 0.5);
            else
              _0x4932d3["Nhận 50 Điểm Hồi Chiêu Cuối."]?.["a"]?.["#b45cff"](
                _0x1bcf9b,
                -0xa26 + 0x5e * 0x34 + 0xb * -0xc7 + 0.5,
              );
          },
        ),
        "#9c78ff"
      );
    },
    damageDealt(
      _0x13e392,
      _0x2914eb,
      _0x24a9d0,
      _0xc9a616,
      _0x3cd777,
      _0x2cc2a2,
    ) {
      const _0x2976ba = _0x6c9279_0x22c752,
        _0x28e5e8 = Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
          _0x13e392,
          _0x2914eb,
        );
      !_0x2cc2a2?.["augment"] &&
        _0x28e5e8["Anvils"] === _0x24a9d0 &&
        _0x28e5e8["Gọi Sét Trời"] > Game["#ffffff"] &&
        (_0x28e5e8["#5effd2"] =
          (_0x28e5e8["markStored"] || -0x38f + -0x1fc * -0x4 + -0x461) +
          _0xc9a616);
      if (
        !_0x2cc2a2?.["augment"] &&
        _0x28e5e8["sovereignArmed"] &&
        _0x24a9d0?.["#ffd9f5"]
      ) {
        ((_0x28e5e8["stateOf"] = ![]),
          (_0x28e5e8["+2200 Vàng, 2 Đe Kim Cương, +15% Toàn Diện"] =
            0x1 * 0x2392 + -0x1c76 + -0x71c));
        const _0x1cb272 = Mayhem["unitOf"](_0x13e392),
          _0x42ee0b = Mayhem["Attack3"](_0x13e392);
        if (_0x1cb272 && _0x42ee0b) {
          const _0x37c06c =
            0x3bc +
            -0x63f +
            0x30f +
            (-0x6 * 0x159 + -0x2f * -0x1d + -0x35e * -0x1) *
              levelFrac(_0x13e392) +
            _0x42ee0b["stopAugmentEffect"] *
              (-0xfa4 + 0x1cfb + -0x2ab * 0x5 + 0.8) +
            _0x42ee0b["ap"] * (-0x86f * -0x3 + -0x11ed + -0x760 + 0.65);
          (window["World"]?.["calculations"]?.(
            "aug_slash",
            _0x24a9d0,
            _0x1cb272["lastTarget"],
          ),
            window["NumberOfMissiles"]?.["#ffc970"]({
              type: "ult",
              phase: "+55 Hồi Lướt, +18% Tốc Chạy, Khiên Lướt",
              x: _0x24a9d0["x"],
              y: _0x24a9d0["y"],
              r: 0x118,
              dur: 0.5,
              color: "#c466ff",
            }),
            window["NumberOfMissiles"]?.["dealDamage"](
              _0x1cb272,
              _0x24a9d0,
              _0x37c06c,
              "_realm_debuff",
              ![],
              ![],
              { augment: !![], onHit: ![] },
            ),
            Mayhem["HealAmount"](
              _0x1cb272,
              _0x24a9d0,
              "CritConverRatio",
              -0x22c * -0x10 + -0x844 + -0x1 * 0x1a7b + 0.19999999999999996,
              _0x1cb272,
            ));
        }
        const _0x1e52bc = Mayhem["CritAPRatio"](_0x13e392, _0x2914eb["key"]);
        if (_0x13e392 === Game["st"])
          Game["#b45cff"](_0x1e52bc, 0x16dd + -0x35f * -0x7 + 0x2e0d * -0x1);
        else
          _0x13e392["Nhận 50 Điểm Hồi Chiêu Cuối."]?.["a"]?.["startCd"](
            _0x1e52bc,
            0x565 + 0x871 * -0x4 + -0x998 * -0x3,
          );
      }
    },
    death(_0x326734) {
      const _0x21e279 = _0x6c9279_0x22c752,
        _0x164c57 = window["World"],
        _0x64de32 = Mayhem["fortified"](_0x326734, _0x164c57);
      if (!_0x164c57 || !_0x64de32) return;
      const _0x10c3ca = {
        x: _0x326734["pos"]["x"],
        y: _0x326734[
          "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
        ]["y"],
      };
      (_0x164c57["calculations"]("anvils", _0x10c3ca, _0x64de32["lastTarget"]),
        _0x164c57["augmentFx"]({
          type: "#ff7038",
          phase: "burst",
          x: _0x10c3ca["x"],
          y: _0x10c3ca["y"],
          r: 0x140,
          dur: 0.6,
          color: "#a84fff",
        }));
      for (const _0xf34f15 of _0x164c57["hitList"](_0x64de32["lastTarget"])) {
        if (
          !_0xf34f15["alive"] ||
          dist(_0xf34f15, _0x10c3ca) >
            -0x2254 +
              -0x7e4 +
              0x2b78 +
              (_0xf34f15["r"] || 0x1422 + 0x1 * -0x19fd + 0x5db * 0x1)
        )
          continue;
        (_0x164c57["dealDamage"](
          _0x64de32,
          _0xf34f15,
          Math["kind"](
            0x435 + 0x5 * 0x290 + 0xb * -0x151,
            (_0xf34f15["836uZwVEW"] || -0x17a9 + -0x95 * 0xe + 0x25ab) *
              (0xa15 + 0x2 * 0x11f5 + -0x4b * 0x9d + 0.15),
          ),
          "_realm_debuff",
          ![],
          !![],
          { augment: !![], onHit: ![] },
        ),
          Mayhem["applyCC"](
            _0x64de32,
            _0xf34f15,
            "CritConverRatio",
            0x209e + -0xcfa + 0x1c9 * -0xb,
            _0x10c3ca,
          ));
      }
    },
  },
  Custom_SpellDivineAscension: {
    stats(_0x34acde, _0x5f4abc, _0xa13083) {
      const _0x5dc308 = _0x6c9279_0x22c752;
      ((_0xa13083["ad"] += -0xab0 + -0x1 * -0xa81 + -0xb * -0x7),
        (_0xa13083["ap"] += -0x16db + 0x1e3a + -0x732),
        (_0xa13083["time"] += -0xf05 + 0x1898 + -0x1 * 0x97f),
        (_0xa13083["mr"] += 0x541 + 0x2127 + 0xdf * -0x2c));
    },
    spell: {
      name: "Bất\x20Bại\x20Thánh\x20Quang",
      nameEn: "Divine\x20Judgment",
      cooldown: 0x87,
      range: 0x17c,
      shape: _0x6c9279_0x22c752(0x33b),
      aiHint: "defensive",
      sound: _0x6c9279_0x22c752(0x190),
      layerSound: _0x6c9279_0x22c752(0x25f),
      desc: _0x6c9279_0x22c752(0x2e9),
    },
    castSpell(_0x5e04f3, _0x4060bc, _0x5b96a6, _0x18ce90) {
      const _0x364ff2 = _0x6c9279_0x22c752;
      return (
        (_0x5e04f3["invulnUntil"] = Math[
          "Kỹ năng Q nhận thêm 100 Điểm Hồi Kỹ Năng."
        ](
          _0x5e04f3["invulnUntil"] || -0xb46 + 0x1 * -0xcc7 + 0x180d,
          Game["time"] + (-0x10d6 * -0x2 + 0x1d7e + -0x56 * 0xbc + 0.5),
        )),
        Mayhem["hitSet"](
          _0x5e04f3,
          _0x4060bc,
          0x23a1 * 0x1 + -0x1400 + -0xf9f + 0.5,
          () => ({ msPct: 0x23, as: 0x23 }),
        ),
        (Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
          _0x5e04f3,
          _0x4060bc,
        )["MSAmount"] =
          Game["#ffffff"] + (-0xbc5 + 0x1 * 0x2401 + -0x183a + 0.5)),
        _0x18ce90?.["#ffc970"]({
          type: "play",
          phase: "#fff7bd",
          follow: 0x1,
          x: _0x5e04f3[
            "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
          ]["x"],
          y: _0x5e04f3[
            "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
          ]["y"],
          r: 0xaf,
          dur: 2.5,
          color: "PerwaveDamageCD",
        }),
        Mayhem["mStartValue"](
          _0x5e04f3,
          -0x1 * -0x180f + 0xc91 + -0xda * 0x2b + 0.5,
          (_0x3de4a7) => {
            const _0x2441af = _0x364ff2,
              _0x569831 = Mayhem["fortified"](_0x5e04f3, _0x3de4a7),
              _0x218f74 = Mayhem["Attack3"](_0x5e04f3);
            if (!_0x569831 || !_0x218f74) return;
            _0x3de4a7["calculations"](
              "aug_thunder",
              _0x5e04f3[
                "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
              ],
              _0x569831["lastTarget"],
            );
            const _0x9697d4 =
              -0x5d2 +
              -0x21 * -0x10e +
              -0x1c5c +
              (0x186e + -0x61 * 0x67 + 0x33 * 0x4d) * levelFrac(_0x5e04f3) +
              _0x218f74["stopAugmentEffect"] *
                (0x2f * -0x5 + 0x12d9 + -0x11ee + 0.75) +
              _0x218f74["ap"] * (0x1dd9 * -0x1 + -0x996 + 0x276f + 0.75);
            _0x3de4a7["#ffc970"]({
              type: "bolt",
              phase: "+55 Hồi Lướt, +18% Tốc Chạy, Khiên Lướt",
              x: _0x5e04f3["pos"]["x"],
              y: _0x5e04f3[
                "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
              ]["y"],
              r: 0x17c,
              dur: 0.65,
              color: "ShredDuration",
            });
            for (const _0x20fa67 of _0x3de4a7["armorperlevel"](
              _0x569831["lastTarget"],
            )) {
              _0x20fa67["alive"] &&
                Mayhem["#ff9640"](_0x569831, _0x20fa67) &&
                dist(_0x20fa67, _0x5e04f3["pos"]) <=
                  0xede +
                    -0x157 * 0x3 +
                    -0x95d +
                    (_0x20fa67["r"] || 0x1 * 0x1a62 + -0x736 + -0x132c) &&
                _0x3de4a7[
                  "Kéo 1 tướng địch vào <b>Chiều Không Gian Tinh Tú</b> (bán kính 580) trong <b>5 giây</b>, gọi mưa sao băng mỗi 1,25 giây và buff +35 Hồi KN, +25% SMPT/SMCK, +20% Hút Máu TP!"
                ](_0x569831, _0x20fa67, _0x9697d4, "_realm_debuff", ![], !![], {
                  augment: !![],
                  onHit: ![],
                });
            }
          },
        ),
        !![]
      );
    },
  },
  Custom_SpellSoulSwap: {
    stats(_0x3ccc20, _0x149cfc, _0xfc9899) {
      const _0x3d5e82 = _0x6c9279_0x22c752;
      ((_0xfc9899["hp"] += 0x2d * -0x1b + -0xd * -0x1fd + 0x29 * -0x7a),
        (_0xfc9899["time"] += 0x73c + -0x1 * -0x26b6 + 0x61 * -0x79),
        (_0xfc9899["mr"] += 0x2c9 * 0x1 + -0x725 + 0x475 * 0x1));
    },
    spell: {
      name: _0x6c9279_0x22c752(0x97),
      nameEn: "Fate\x20Swap",
      cooldown: 0x69,
      range: 0x352,
      shape: _0x6c9279_0x22c752(0x125),
      aiHint: "cc",
      sound: _0x6c9279_0x22c752(0x2d9),
      layerSound: _0x6c9279_0x22c752(0x223),
      desc: _0x6c9279_0x22c752(0x1d3),
    },
    castSpell(_0x1da91a, _0x2b53d1, _0x375789, _0x251c85) {
      const _0xea0d41 = _0x6c9279_0x22c752,
        _0x3ddcc5 = Mayhem["fortified"](_0x1da91a, _0x251c85),
        _0xff41f = Mayhem["Attack3"](_0x1da91a),
        _0x5053d3 = spellTargetEnemy(
          _0x3ddcc5,
          _0x375789,
          -0xb33 * 0x1 + 0x17 * -0x1ae + -0x1 * -0x3527,
          _0x251c85,
        );
      if (!_0x5053d3 || !_0xff41f) return ![];
      const _0x1ac107 = {
          x: _0x1da91a[
            "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
          ]["x"],
          y: _0x1da91a["pos"]["y"],
        },
        _0x50fee8 = { x: _0x5053d3["x"], y: _0x5053d3["y"] };
      return (
        _0x251c85["#ffc970"]({
          type: "Kỹ năng E nhận thêm 100 Điểm Hồi Kỹ Năng.",
          phase: "link",
          x: _0x1ac107["x"],
          y: _0x1ac107["y"],
          x2: _0x50fee8["x"],
          y2: _0x50fee8["y"],
          dur: 0.55,
          color: "MaxRange",
        }),
        (_0x1da91a[
          "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
        ]["x"] = _0x50fee8["x"]),
        (_0x1da91a[
          "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
        ]["y"] = _0x50fee8["y"]),
        Mayhem["shield"](
          _0x3ddcc5,
          _0x1da91a[
            "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
          ],
        ),
        Mayhem["aug_prism"](
          _0x5053d3,
          _0x1ac107["x"],
          _0x1ac107["y"],
          _0x251c85,
        ),
        Mayhem["#80f5ff"](
          _0x1da91a,
          _0x1ac107,
          _0x1da91a[
            "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
          ],
        ),
        Mayhem["HealAmount"](
          _0x3ddcc5,
          _0x5053d3,
          "TrueDamagePerc",
          0x1b91 + 0x93 + -0x1c23 + 0.19999999999999996,
          _0x1da91a[
            "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
          ],
        ),
        Mayhem["APRatio"](
          _0x5053d3,
          0xb99 * -0x1 + 0x21f5 + -0xc * 0x1dd + 0.25,
          -0x1c * 0xd9 + 0x19 * -0xca + -0x109 * -0x2a,
          -0xebc + 0x33 + 0xe8a,
        ),
        Mayhem["set"](
          _0x1da91a,
          -0x1b33 +
            -0x33 * 0x41 +
            0x28ee +
            (0x21d6 + 0x2f * 0x1f + -0x26ab) * levelFrac(_0x1da91a) +
            _0xff41f["hp"] * (0x2477 * -0x1 + -0x837 + 0x2cae + 0.14),
          -0xb74 * -0x1 + 0x1821 + -0x2392 + 0.5,
        ),
        Mayhem["timedBuff"](
          _0x1da91a,
          _0x2b53d1,
          -0x4de * -0x7 + -0x7e5 + 0x1a2a * -0x1,
          () => ({ msPct: 0x28 }),
        ),
        _0x251c85["#ffc970"]({
          type: "play",
          phase: "+55 Hồi Lướt, +18% Tốc Chạy, Khiên Lướt",
          x: _0x1ac107["x"],
          y: _0x1ac107["y"],
          r: 0xa0,
          dur: 0.5,
          color: "#ffe680",
        }),
        _0x251c85["#ffc970"]({
          type: "play",
          phase: "tetherTarget",
          follow: 0x1,
          x: _0x50fee8["x"],
          y: _0x50fee8["y"],
          r: 0xa0,
          dur: 0.75,
          color: "#80ffe8",
        }),
        !![]
      );
    },
  },
  Custom_SpellMeteorCataclysm: {
    stats(_0x564352, _0x44fac8, _0x4ee8db) {
      ((_0x4ee8db["hp"] += -0x14a8 + -0x2406 + 0x39da),
        (_0x4ee8db["ad"] += -0x1703 * -0x1 + 0x2 * -0x1000 + 0x91b));
    },
    spell: {
      name: _0x6c9279_0x22c752(0xae),
      nameEn: "Meteor\x20Dive",
      cooldown: 0x73,
      range: 0x44c,
      shape: _0x6c9279_0x22c752(0x29e),
      aiHint: _0x6c9279_0x22c752(0x1cf),
      sound: "aug_charge",
      desc: "Nhảy\x20vọt\x20lên\x20không\x20trung\x20(bất\x20khả\x20xâm\x20phạm\x200,95\x20giây)\x20rồi\x20lao\x20xuống\x20bán\x20kính\x20360,\x20Hất\x20Tung\x201,2\x20giây,\x20gây\x20sát\x20thương\x20vật\x20lý\x20lớn\x20và\x20nhận\x20Lá\x20Chắn\x20theo\x20số\x20tướng\x20trúng!",
    },
    castSpell(_0x31b95f, _0x29140c, _0x5cd83a, _0x20df74) {
      const _0x2737fa = _0x6c9279_0x22c752,
        _0x37da98 = spellClampPoint(
          _0x31b95f[
            "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
          ],
          _0x5cd83a,
          0x36 * -0x72 + -0x24fe + 0x4156,
        );
      return (
        (_0x31b95f[
          "Hóa tượng vàng đông cứng Bất Khả Xâm Phạm & Không Thể Bị Chọn Mục Tiêu trong 2,2 giây. Khi hết, nổ sóng vàng gây sát thương phép và hồi 10% Máu đã mất."
        ] = Game["#ffffff"] + (0x22a * 0x9 + 0x16 * 0x1b6 + -0x391e + 0.95)),
        (_0x31b95f["gold"] = Math["Kỹ năng Q nhận thêm 100 Điểm Hồi Kỹ Năng."](
          _0x31b95f["invulnUntil"] || 0x688 + -0xb * -0x35d + -0x2b87,
          Game["#ffffff"] + (-0x3 * 0x8a9 + -0x19 * -0xc1 + 0x722 + 0.95),
        )),
        _0x20df74?.["augmentFx"]({
          type: "play",
          phase: "warning",
          x: _0x37da98["x"],
          y: _0x37da98["y"],
          r: 0x168,
          dur: 0.95,
          color: "AttackReduction",
        }),
        Mayhem["startMotion"](_0x31b95f, {
          to: _0x37da98,
          dur: 0.95,
          peak: 0x21c,
          kind: "leap",
          trailColor: "#c4a8ff",
          onEnd: (_0x56f020, _0x255435) => {
            const _0x1c8d60 = _0x2737fa,
              _0x1e0414 = Mayhem["fortified"](_0x31b95f, _0x255435),
              _0x2af997 = Mayhem["Attack3"](_0x31b95f);
            if (!_0x1e0414 || !_0x2af997) return;
            (_0x255435["calculations"](
              "anvils",
              _0x56f020,
              _0x1e0414["lastTarget"],
            ),
              _0x255435["gameSound"](
                "buffs",
                _0x56f020,
                _0x1e0414["lastTarget"],
              ));
            const _0x56a19c =
              0x2 * -0x463 +
              0xdaa +
              -0x43a * 0x1 +
              (-0x1abc + -0x2d * 0xf + 0xd * 0x251) * levelFrac(_0x31b95f) +
              _0x2af997["stopAugmentEffect"] *
                (0x11 * 0x62 + -0x1757 + 0x10d5 * 0x1 + 0.85) +
              _0x2af997["ap"] * (0x11fa + -0x23ef * -0x1 + 0x175 * -0x25 + 0.8);
            _0x255435["#ffc970"]({
              type: "#ff7038",
              phase: "+55 Hồi Lướt, +18% Tốc Chạy, Khiên Lướt",
              x: _0x56f020["x"],
              y: _0x56f020["y"],
              r: 0x168,
              dur: 0.65,
              color:
                "Phát nổ khi bị hạ gục, gây sát thương chuẩn bằng 20% Máu tối đa của kẻ địch trong phạm vi 500.",
            });
            let _0x4c3d0f = 0x1 * -0x178 + 0x2 * -0x33d + 0x7f2;
            for (const _0x192e7e of _0x255435["armorperlevel"](
              _0x1e0414["lastTarget"],
            )) {
              if (
                !_0x192e7e["Bất Khả Kháng Cự"] ||
                !Mayhem["#ff9640"](_0x1e0414, _0x192e7e) ||
                dist(_0x192e7e, _0x56f020) >
                  0x4c8 +
                    -0x36 * -0x7 +
                    -0xcf * 0x6 +
                    (_0x192e7e["r"] ||
                      0x1809 * 0x1 + 0x12a3 * 0x1 + -0x2aac * 0x1)
              )
                continue;
              (_0x255435[
                "Kéo 1 tướng địch vào <b>Chiều Không Gian Tinh Tú</b> (bán kính 580) trong <b>5 giây</b>, gọi mưa sao băng mỗi 1,25 giây và buff +35 Hồi KN, +25% SMPT/SMCK, +20% Hút Máu TP!"
              ](_0x1e0414, _0x192e7e, _0x56a19c, "cloneFx", ![], !![], {
                augment: !![],
                onHit: ![],
              }),
                Mayhem["HealAmount"](
                  _0x1e0414,
                  _0x192e7e,
                  "dmgHist",
                  -0x1a8d + -0x1f0a + 0xc2 * 0x4c + 0.19999999999999996,
                  _0x56f020,
                ));
              if (_0x192e7e["#ffd9f5"]) _0x4c3d0f++;
            }
            if (_0x4c3d0f > -0x4c * 0x76 + 0xd3 * -0xa + -0x15a3 * -0x2)
              Mayhem["set"](
                _0x31b95f,
                _0x2af997["hp"] *
                  (0xb06 * 0x3 + -0x128b + -0xe87 + 0.1) *
                  _0x4c3d0f,
                -0x68 * 0x4a + 0x230 + 0x1be4,
              );
          },
        }),
        !![]
      );
    },
  },
  Custom_SpellVoidRiftGate: {
    stats(_0x12c731, _0x18f57d, _0x4327bd) {
      const _0x4f9acc = _0x6c9279_0x22c752;
      ((_0x4327bd["nextShield"] += 0x2f * 0x6f + -0x1c * -0xc9 + -0x2a3f),
        (_0x4327bd["ap"] += 0x264c + -0x80b + -0x1e1e));
    },
    spell: {
      name: "Xé\x20Rách\x20Không\x20Gian",
      nameEn: "Void\x20Gate",
      cooldown: 0x5f,
      range: 0x41a,
      shape: _0x6c9279_0x22c752(0x29e),
      aiHint: _0x6c9279_0x22c752(0x22e),
      sound: "aug_gravity",
      layerSound: _0x6c9279_0x22c752(0x223),
      recastSound: _0x6c9279_0x22c752(0x2d9),
      desc: "Dịch\x20chuyển\x20tức\x20thời\x20xa\x20tới\x201050\x20đơn\x20vị,\x20mở\x20cổng\x20quay\x20về\x20trong\x204\x20giây\x20(tái\x20kích\x20hoạt\x20để\x20nhảy\x20ngược\x20về).\x20Điểm\x20đi\x20&\x20điểm\x20đến\x20đều\x20phát\x20nổ\x20gây\x20sát\x20thương\x20phép\x20và\x20Trói\x20Chân\x201\x20giây!",
    },
    castSpell(_0x4c7bdc, _0x138e4f, _0x368e4a, _0x5e1850, _0xa89d54) {
      const _0x4b005b = _0x6c9279_0x22c752,
        _0x3f45fd = Mayhem["effectState"](_0x4c7bdc, _0x138e4f),
        _0x354467 = (_0x5f29cb) => {
          const _0x580ebe = _0x6c9279_0x3453,
            _0x330457 = Mayhem["unitOf"](_0x4c7bdc, _0x5e1850),
            _0x2b4e0c = Mayhem["statsOf"](_0x4c7bdc);
          if (!_0x330457 || !_0x2b4e0c) return;
          const _0x4d992b =
            -0x3d6 * -0x2 +
            0x1e3a +
            -0x2564 +
            (-0x8e8 + 0xfa0 + -0x622) * levelFrac(_0x4c7bdc) +
            _0x2b4e0c["ap"] * (-0x7 * 0x3ac + 0x1b28 + 0x2 * -0xba + 0.65) +
            _0x2b4e0c["stopAugmentEffect"] *
              (-0x1717 + -0x197d + 0x3094 + 0.65);
          _0x5e1850["#ffc970"]({
            type: "#ff7038",
            phase: "burst",
            x: _0x5f29cb["x"],
            y: _0x5f29cb["y"],
            r: 0x118,
            dur: 0.5,
            color: "cleanse",
          });
          for (const _0x49a03a of _0x5e1850["armorperlevel"](
            _0x330457["lastTarget"],
          )) {
            if (
              !_0x49a03a["alive"] ||
              !Mayhem["#ff9640"](_0x330457, _0x49a03a) ||
              dist(_0x49a03a, _0x5f29cb) >
                -0xb61 +
                  -0x812 +
                  0x148b +
                  (_0x49a03a["r"] || -0x188b + 0x263c + 0xdb1 * -0x1)
            )
              continue;
            (_0x5e1850[
              "Kéo 1 tướng địch vào <b>Chiều Không Gian Tinh Tú</b> (bán kính 580) trong <b>5 giây</b>, gọi mưa sao băng mỗi 1,25 giây và buff +35 Hồi KN, +25% SMPT/SMCK, +20% Hút Máu TP!"
            ](_0x330457, _0x49a03a, _0x4d992b, "_realm_debuff", ![], !![], {
              augment: !![],
              onHit: ![],
            }),
              Mayhem["HealAmount"](
                _0x330457,
                _0x49a03a,
                "Hiệu ứng trên đòn đánh giảm 1,25 giây hồi chiêu còn lại của Q, W, E và R.",
                0x3d9 * -0xa + -0x2b * -0xad + 0x12 * 0x86,
                _0x5f29cb,
              ));
          }
        };
      if (_0xa89d54?.["augment"] && _0x3f45fd["Hóa Quỷ Huyết Nguyệt"]) {
        const _0x2fd190 = {
            ..._0x4c7bdc[
              "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
            ],
          },
          _0x2d8500 = { ..._0x3f45fd["Hóa Quỷ Huyết Nguyệt"] };
        return (
          (_0x3f45fd["gateOrigin"] = null),
          (_0x3f45fd["recastUntil"] = 0x35 * 0x2 + 0x184 + -0x1a * 0x13),
          (_0x3f45fd["MSAmount"] = 0x1 * 0x82d + -0x1c74 + 0x1447),
          _0x3f45fd["stun"] &&
            (_0x5e1850["_realm_win"](_0x3f45fd["stun"]),
            (_0x3f45fd["gateFx"] = null)),
          _0x5e1850["#ffc970"]({
            type: "dash",
            phase: "CritChance",
            x: _0x2fd190["x"],
            y: _0x2fd190["y"],
            x2: _0x2d8500["x"],
            y2: _0x2d8500["y"],
            dur: 0.45,
            color: "#96f2ff",
          }),
          (_0x4c7bdc[
            "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
          ]["x"] = _0x2d8500["x"]),
          (_0x4c7bdc[
            "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
          ]["y"] = _0x2d8500["y"]),
          Mayhem["clampToRealm"](
            Mayhem["unitOf"](_0x4c7bdc, _0x5e1850),
            _0x4c7bdc[
              "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
            ],
          ),
          Mayhem["onMobility"](_0x4c7bdc, _0x2fd190, _0x4c7bdc["pos"]),
          _0x354467(_0x2d8500),
          { cd: 0x5f }
        );
      }
      const _0x1287eb = {
          x: _0x4c7bdc[
            "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
          ]["x"],
          y: _0x4c7bdc[
            "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
          ]["y"],
        },
        _0x47d712 = spellBlink(
          _0x4c7bdc,
          _0x368e4a,
          0x2245 * 0x1 + 0x43c + -0x2267,
          _0x5e1850,
          "RefundPercent",
        );
      _0x5e1850["#ffc970"]({
        type: "Kỹ năng E nhận thêm 100 Điểm Hồi Kỹ Năng.",
        phase: "CritChance",
        x: _0x1287eb["x"],
        y: _0x1287eb["y"],
        x2: _0x47d712["x"],
        y2: _0x47d712["y"],
        dur: 0.55,
        color: "#c47dff",
      });
      const _0x6d5c20 = {
        type: "play",
        phase: "decoy",
        x: _0x1287eb["x"],
        y: _0x1287eb["y"],
        r: 0x6e,
        dur: 0x4,
        color: "#c47dff",
      };
      return (
        _0x5e1850["#ffc970"](_0x6d5c20),
        (_0x3f45fd["stun"] = _0x6d5c20),
        _0x354467(_0x1287eb),
        _0x354467(_0x47d712),
        (_0x3f45fd["Hóa Quỷ Huyết Nguyệt"] = _0x1287eb),
        (_0x3f45fd["recastUntil"] =
          Game["time"] + (0x1a69 + 0x20a0 + -0x1 * 0x3b05)),
        (_0x3f45fd["MSAmount"] =
          Game["#ffffff"] + (0x1b06 + 0x8 * 0x125 + -0x607 * 0x6)),
        Mayhem["mStartValue"](
          _0x4c7bdc,
          0x1a06 + 0x16b9 + -0x19 * 0x1f3,
          () => {
            const _0x5944c3 = _0x4b005b;
            if (!_0x3f45fd["Hóa Quỷ Huyết Nguyệt"]) return;
            ((_0x3f45fd["Hóa Quỷ Huyết Nguyệt"] = null),
              (_0x3f45fd["+2200 Vàng, 2 Đe Kim Cương, +15% Toàn Diện"] =
                -0x1 * -0x5bd + -0x266 * -0xf + 0x3b * -0xb5),
              (_0x3f45fd["gateFx"] = null));
            const _0x2f6da4 = Mayhem["spellSlotKeyOf"](
              _0x4c7bdc,
              _0x138e4f["key"],
            );
            if (_0x4c7bdc === Game["st"])
              Game["#b45cff"](_0x2f6da4, 0x16 * -0x71 + 0x103a * -0x1 + 0x1a4b);
            else
              _0x4c7bdc["kit"]?.["a"]?.["#b45cff"](
                _0x2f6da4,
                0x328 + 0x66c + -0x3 * 0x313,
              );
          },
        ),
        "#9c78ff"
      );
    },
  },
  Custom_SpellBloodEclipse: {
    stats(_0x316610, _0x1ea406, _0xc285bd) {
      const _0x3da523 = _0x6c9279_0x22c752,
        _0x5b1c0c = Mayhem["statsOf"](_0x316610);
      if (
        _0x5b1c0c?.["hp"] &&
        _0x316610["hp"] < _0x5b1c0c["hp"] * (0x620 + 0x6cd + 0x44f * -0x3 + 0.4)
      )
        _0xc285bd["playerUnit"] += 0x13 * -0x2b + -0x1ce0 + 0x2023;
    },
    healthChanged(_0x1819c2, _0x599d48, _0x2e2366, _0x2dad05) {
      const _0x23f305 = _0x6c9279_0x22c752,
        _0x1ed186 =
          !_0x1819c2["+65 SMCK, +25% Xuyên Giáp, +9% ST Chuẩn"] &&
          _0x1819c2["hp"] <
            (_0x2e2366?.["hp"] || 0x20 * -0x2b + -0x1 * 0x2133 + 0x2694) *
              (-0x97d * -0x1 + -0x1 * 0x69a + -0x2e3 + 0.4),
        _0x5a4d29 = Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
          _0x1819c2,
          _0x599d48,
        );
      if (_0x5a4d29["sovereignArmed"] === _0x1ed186) return;
      ((_0x5a4d29["sovereignArmed"] = _0x1ed186), _0x2dad05());
    },
    adMultiplier(_0x4917b0, _0x1527af) {
      const _0x225245 = _0x6c9279_0x22c752;
      return (Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
        _0x4917b0,
        _0x1527af,
      )["#64df48"] || 0x1747 + 0x1 * 0x13eb + -0x2b32) > Game["#ffffff"]
        ? 0x5 * 0x4b1 + -0x230 * 0xa + -0x194 + 0.25
        : -0x121d + 0x11ff + 0x1f;
    },
    spell: {
      name: _0x6c9279_0x22c752(0x16a),
      nameEn: "Blood\x20Eclipse",
      cooldown: 0x73,
      range: 0x168,
      shape: _0x6c9279_0x22c752(0x33b),
      aiHint: _0x6c9279_0x22c752(0x33b),
      sound: _0x6c9279_0x22c752(0x294),
      desc: _0x6c9279_0x22c752(0x80),
    },
    castSpell(_0x187da8, _0x3359a8, _0xa43966, _0x41d4ca) {
      const _0x5d0cea = _0x6c9279_0x22c752,
        _0x3f3815 = Mayhem["effectState"](_0x187da8, _0x3359a8);
      ((_0x3f3815["#64df48"] =
        Game["#ffffff"] + (-0x158 * -0xf + -0x25 * -0x88 + -0x27ca)),
        (_0x3f3815["MSAmount"] =
          Game["time"] + (-0xf11 + -0xd6 * 0x2e + 0x358b)),
        Mayhem["hitSet"](
          _0x187da8,
          _0x3359a8,
          -0x1 * 0x119b + -0x78 + 0x1 * 0x1219,
          () => ({ omni: 0x19, msPct: 0x23 }),
        ),
        Mayhem["#eec2ff"](_0x187da8));
      const _0x402719 = Mayhem["fortified"](_0x187da8, _0x41d4ca);
      _0x41d4ca["#ffc970"]({
        type: "ult",
        phase: "+55 Hồi Lướt, +18% Tốc Chạy, Khiên Lướt",
        follow: 0x1,
        x: _0x187da8[
          "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
        ]["x"],
        y: _0x187da8["pos"]["y"],
        r: 0x168,
        dur: 0.6,
        color: "#ff2b60",
      });
      if (_0x402719)
        for (const _0x7379e4 of _0x41d4ca["hitList"](_0x402719["team"])) {
          _0x7379e4["alive"] &&
            Mayhem["#ff9640"](_0x402719, _0x7379e4) &&
            dist(
              _0x7379e4,
              _0x187da8[
                "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
              ],
            ) <=
              -0x2 * 0xc10 +
                0xb4e +
                -0xe3a * -0x1 +
                (_0x7379e4["r"] || -0xf45 + -0x8e1 + 0x1826) &&
            Mayhem["HealAmount"](
              _0x402719,
              _0x7379e4,
              "CritConverRatio",
              0x1561 + 0x1d8d + -0x32ed,
              _0x187da8[
                "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
              ],
            );
        }
      return !![];
    },
    takedown(_0x1b6d3c, _0x38edb6) {
      const _0x74c1ee = _0x6c9279_0x22c752,
        _0x8ad10b = Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
          _0x1b6d3c,
          _0x38edb6,
        );
      if (
        (_0x8ad10b["#64df48"] || -0x182 * 0x19 + 0x1e89 + 0xd * 0x8d) <=
        Game["#ffffff"]
      )
        return;
      ((_0x8ad10b["#64df48"] += 0x59e * -0x2 + 0x883 + 0x7 * 0x64),
        (_0x8ad10b["MSAmount"] = _0x8ad10b["#64df48"]));
      const _0x5290d8 = Math["Kỹ năng Q nhận thêm 100 Điểm Hồi Kỹ Năng."](
        0x81b + -0x899 + -0x12 * -0x7 + 0.5,
        _0x8ad10b["eclipseUntil"] - Game["time"],
      );
      Mayhem["hitSet"](_0x1b6d3c, _0x38edb6, _0x5290d8, () => ({
        omni: 0x19,
        msPct: 0x23,
      }));
      const _0x4eab6b = Mayhem["statsOf"](_0x1b6d3c);
      if (_0x4eab6b)
        Mayhem["healUnit"](
          _0x1b6d3c,
          _0x4eab6b["hp"] * (0x26bb + -0x2f9 * 0xd + -0x16 + 0.2),
        );
    },
  },
  Custom_SpellTempestVortex: {
    stats(_0xdf65ea, _0x1fc5ba, _0x365f8f) {
      ((_0x365f8f["as"] += -0xcfc + -0x250f + 0x322e),
        (_0x365f8f["msFlat"] +=
          -0x1 * 0x12ee + 0x1e5 * -0x11 + -0x3 * -0x1114));
    },
    spell: {
      name: _0x6c9279_0x22c752(0x30f),
      nameEn: "Tempest\x20Vortex",
      cooldown: 0x6e,
      range: 0x30c,
      shape: _0x6c9279_0x22c752(0x29e),
      aiHint: _0x6c9279_0x22c752(0x357),
      sound: "aug_wind",
      desc: "Tạo\x20siêu\x20bão\x20bán\x20kính\x20350\x20tồn\x20tại\x203,5\x20giây,\x20hút\x20kẻ\x20địch\x20vào\x20tâm\x20bão,\x20gây\x20sát\x20thương\x20phép\x20mỗi\x20giây\x20và\x20Hất\x20Tung\x201,1\x20giây\x20khi\x20cơn\x20bão\x20kết\x20thúc!",
    },
    castSpell(_0x347e4d, _0x6187bb, _0x188500, _0xbadf6f) {
      const _0x2588fc = _0x6c9279_0x22c752,
        _0x132b73 = spellClampPoint(
          _0x347e4d[
            "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
          ],
          _0x188500,
          -0x106b + 0x26fe + 0x1 * -0x1387,
        );
      return (
        Mayhem["addZone"](_0x347e4d, {
          x: _0x132b73["x"],
          y: _0x132b73["y"],
          r: 0x15e,
          dur: 3.5,
          interval: 0.5,
          fxInterval: 0.75,
          phase: "mpregenPct",
          color: "ExplosionDelayTime",
          onTick: (_0x196d4d, _0x19bb85) => {
            const _0x42cab8 = _0x2588fc,
              _0x2802f9 = Mayhem["fortified"](_0x347e4d, _0x19bb85),
              _0x56e9bb = Mayhem["Attack3"](_0x347e4d);
            if (!_0x2802f9 || !_0x56e9bb) return;
            const _0x4ebfc1 =
              (0x1027 +
                0x1e87 +
                -0x2e6d +
                (-0xfba + 0x25 * -0xa3 + 0x2799) * levelFrac(_0x347e4d) +
                _0x56e9bb["ap"] *
                  (-0x144d * -0x1 + 0xd1 * 0x2 + -0x5 * 0x463 + 0.35) +
                _0x56e9bb["stopAugmentEffect"] *
                  (0x2130 + -0x173e + 0x43 * -0x26 + 0.35)) *
              (-0x2 * 0x129a + -0x184 * 0x2 + -0x141e * -0x2 + 0.5);
            for (const _0x1d8877 of _0x19bb85["armorperlevel"](
              _0x2802f9["lastTarget"],
            )) {
              if (
                !_0x1d8877["alive"] ||
                !Mayhem["#ff9640"](_0x2802f9, _0x1d8877) ||
                dist(_0x1d8877, _0x196d4d) >
                  _0x196d4d["r"] +
                    (_0x1d8877["r"] || -0xfc4 + -0x15df + 0x2f * 0xcd)
              )
                continue;
              _0x19bb85[
                "Kéo 1 tướng địch vào <b>Chiều Không Gian Tinh Tú</b> (bán kính 580) trong <b>5 giây</b>, gọi mưa sao băng mỗi 1,25 giây và buff +35 Hồi KN, +25% SMPT/SMCK, +20% Hút Máu TP!"
              ](_0x2802f9, _0x1d8877, _0x4ebfc1, "_realm_debuff", ![], !![], {
                augment: !![],
                onHit: ![],
              });
              const _0xb1d372 = dist(_0x1d8877, _0x196d4d);
              if (_0xb1d372 > 0x9 * -0x403 + -0x16bc + 0x4eb * 0xc)
                Mayhem["aug_prism"](
                  _0x1d8877,
                  _0x1d8877["x"] +
                    (_0x196d4d["x"] - _0x1d8877["x"]) *
                      (-0xf19 * 0x1 + 0x104a + 0x5 * -0x3d + 0.2),
                  _0x1d8877["y"] +
                    (_0x196d4d["y"] - _0x1d8877["y"]) *
                      (-0x1625 + 0x70a * 0x4 + -0x603 + 0.2),
                  _0x19bb85,
                );
            }
          },
          onEnd: (_0x4652d6, _0x5c8800) => {
            const _0x589e94 = _0x2588fc,
              _0x5b1be0 = Mayhem["fortified"](_0x347e4d, _0x5c8800),
              _0x2c1f26 = Mayhem["Attack3"](_0x347e4d);
            if (!_0x5b1be0 || !_0x2c1f26) return;
            (_0x5c8800["calculations"](
              "buffs",
              _0x4652d6,
              _0x5b1be0["lastTarget"],
            ),
              _0x5c8800["#ffc970"]({
                type: "#ff7038",
                phase: "burst",
                x: _0x4652d6["x"],
                y: _0x4652d6["y"],
                r: _0x4652d6["r"],
                dur: 0.55,
                color:
                  "Đòn đánh thường thiêu đốt mục tiêu, gây 2% Máu tối đa thành sát thương phép trong 5 giây (cộng dồn vô hạn).",
              }));
            const _0x389a9 =
              -0xa * 0x10 +
              0xf6 * 0xe +
              -0x18e * 0x8 +
              (0x43 * 0x19 + -0x1899 + -0x1 * -0x1281) * levelFrac(_0x347e4d) +
              _0x2c1f26["ap"] *
                (-0xde2 * -0x1 + 0x716 * 0x1 + 0xb * -0x1e8 + 0.4) +
              _0x2c1f26["bonusAD"] *
                (0x1 * -0x16 + 0x1eca + 0x106 * -0x1e + 0.4);
            for (const _0x4efa2e of _0x5c8800["armorperlevel"](
              _0x5b1be0["lastTarget"],
            )) {
              if (
                !_0x4efa2e["Bất Khả Kháng Cự"] ||
                !Mayhem["#ff9640"](_0x5b1be0, _0x4efa2e) ||
                dist(_0x4efa2e, _0x4652d6) >
                  _0x4652d6["r"] +
                    (_0x4efa2e["r"] || -0x2 * 0xe57 + -0x1fa * 0x5 + 0x2690)
              )
                continue;
              (_0x5c8800[
                "Kéo 1 tướng địch vào <b>Chiều Không Gian Tinh Tú</b> (bán kính 580) trong <b>5 giây</b>, gọi mưa sao băng mỗi 1,25 giây và buff +35 Hồi KN, +25% SMPT/SMCK, +20% Hút Máu TP!"
              ](_0x5b1be0, _0x4efa2e, _0x389a9, "_realm_debuff", ![], !![], {
                augment: !![],
                onHit: ![],
              }),
                Mayhem["HealAmount"](
                  _0x5b1be0,
                  _0x4efa2e,
                  "air",
                  0x3a * 0x8b +
                    -0x33 * 0x65 +
                    0x5af * -0x2 +
                    0.10000000000000009,
                  _0x4652d6,
                ));
            }
          },
        }),
        !![]
      );
    },
  },
  Custom_SpellRagnarokFury: {
    stats(_0x224787, _0x3d758a, _0x391074) {
      ((_0x391074["tenacity"] += 0x2 * -0x5a9 + -0x40e * 0x6 + 0x23bf),
        (_0x391074["hp"] += -0x1192 + -0x24dc + 0x1be6 * 0x2));
    },
    spell: {
      name: _0x6c9279_0x22c752(0x36b),
      nameEn: _0x6c9279_0x22c752(0xea),
      cooldown: 0x6e,
      range: 0x104,
      shape: _0x6c9279_0x22c752(0x33b),
      usableWhileCC: !![],
      aiHint: _0x6c9279_0x22c752(0x2c8),
      sound: _0x6c9279_0x22c752(0x145),
      layerSound: "SummonerGhost",
      desc: _0x6c9279_0x22c752(0x260),
    },
    castSpell(_0x2e4fc7, _0x343140, _0x3be406, _0x270be3) {
      const _0x246e19 = _0x6c9279_0x22c752;
      Mayhem["level"](_0x2e4fc7);
      const _0x58dd09 = Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
        _0x2e4fc7,
        _0x343140,
      );
      return (
        (_0x58dd09["Cooldown"] = Game["#ffffff"] + (0x163c + 0x2527 + -0x3b5e)),
        (_0x58dd09["#e0fcff"] = 0x2 * -0xcd2 + 0x18d3 + 0xd1),
        (_0x58dd09["MSAmount"] = _0x58dd09["ragUntil"]),
        (_0x2e4fc7[
          "Nhận 60% Tốc Độ Di Chuyển khi có tướng địch dưới 40% Máu ở gần."
        ] = Math["Kỹ năng Q nhận thêm 100 Điểm Hồi Kỹ Năng."](
          _0x2e4fc7["ccImmuneUntil"] || -0x188b + 0x10 * -0xca + 0x252b,
          _0x58dd09["Cooldown"],
        )),
        Mayhem["timedBuff"](
          _0x2e4fc7,
          _0x343140,
          0x5 * 0x786 + -0x127 * 0x5 + -0x5 * 0x65e,
          () => ({ ad: 0x2d, as: 0x23, msPct: 0x28, armor: 0x1e, mr: 0x1e }),
        ),
        _0x270be3?.["#ffc970"]({
          type: "ult",
          phase: "+55 Hồi Lướt, +18% Tốc Chạy, Khiên Lướt",
          follow: 0x1,
          x: _0x2e4fc7[
            "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
          ]["x"],
          y: _0x2e4fc7[
            "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
          ]["y"],
          r: 0xe6,
          dur: 0.6,
          color: "#c4a8ff",
        }),
        !![]
      );
    },
    attackHit(_0x5a87dd, _0x249e1a, _0x532cbe, _0x545a7a, _0x52f560) {
      const _0x3ed6d3 = _0x6c9279_0x22c752;
      if (
        _0x545a7a !== "heal" ||
        _0x52f560?.[
          "Hoán đổi vị trí tức thời với tướng đồng minh gần con trỏ nhất! Cả hai nhận Lá Chắn lớn và +30% Tốc Chạy trong 3 giây."
        ] ||
        !_0x532cbe?.["Bất Khả Kháng Cự"]
      )
        return;
      const _0x3f4ea1 = Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
        _0x5a87dd,
        _0x249e1a,
      );
      if (
        (_0x3f4ea1["Cooldown"] || 0x17d * 0x17 + -0x23d8 + -0x19d * -0x1) <=
        Game["#ffffff"]
      )
        return;
      const _0x316dae = Mayhem["unitOf"](_0x5a87dd);
      if (_0x316dae)
        window["NumberOfMissiles"]?.[
          "Kéo 1 tướng địch vào <b>Chiều Không Gian Tinh Tú</b> (bán kính 580) trong <b>5 giây</b>, gọi mưa sao băng mỗi 1,25 giây và buff +35 Hồi KN, +25% SMPT/SMCK, +20% Hút Máu TP!"
        ](
          _0x316dae,
          _0x532cbe,
          0x51 * -0x29 +
            0x1 * -0x90f +
            0x1635 * 0x1 +
            (-0xb * -0x151 + -0x1 * -0x1313 + -0x2152 * 0x1) *
              levelFrac(_0x5a87dd),
          "slow",
          ![],
          ![],
          { augment: !![], onHit: ![] },
        );
      _0x532cbe["isChamp"] &&
        (_0x3f4ea1["ragExt"] || 0x474 + -0x42c + 0x18 * -0x3) <
          0xcb3 + -0x808 + -0x4 * 0x12a &&
        ((_0x3f4ea1["#e0fcff"] =
          (_0x3f4ea1["#e0fcff"] || -0x1c5 * 0x15 + 0x889 + -0x20 * -0xe5) +
          (0x7a9 + -0x11bb * 0x1 + 0xa12 + 0.5)),
        (_0x3f4ea1["Cooldown"] += -0x1ac4 + 0x1f0 * -0x5 + 0x2474 + 0.5),
        (_0x3f4ea1["MSAmount"] = _0x3f4ea1["Cooldown"]),
        (_0x5a87dd[
          "Nhận 60% Tốc Độ Di Chuyển khi có tướng địch dưới 40% Máu ở gần."
        ] = Math["Kỹ năng Q nhận thêm 100 Điểm Hồi Kỹ Năng."](
          _0x5a87dd[
            "Nhận 60% Tốc Độ Di Chuyển khi có tướng địch dưới 40% Máu ở gần."
          ] || -0xebb + 0x3 * -0x238 + -0x4b * -0x49,
          _0x3f4ea1["Cooldown"],
        )),
        Mayhem["hitSet"](
          _0x5a87dd,
          _0x249e1a,
          Math["Kỹ năng Q nhận thêm 100 Điểm Hồi Kỹ Năng."](
            -0x1 * -0x80d + 0x922 * 0x2 + -0x1a51 + 0.5,
            _0x3f4ea1["Cooldown"] - Game["#ffffff"],
          ),
          () => ({ ad: 0x2d, as: 0x23, msPct: 0x28, armor: 0x1e, mr: 0x1e }),
        ));
    },
  },
  Custom_SpellPrismOverdrive: {
    stats(_0x4c5c17, _0x4ba2d3, _0x38fddb) {
      const _0x30f269 = _0x6c9279_0x22c752;
      ((_0x38fddb["ad"] += 0x19 * 0xf9 + -0x10ca + -0x76e * 0x1),
        (_0x38fddb["ap"] += 0x1c3c * -0x1 + 0xbd4 * 0x2 + 0x4bc),
        (_0x38fddb["nextShield"] += -0xb6b * 0x2 + 0x1 * 0x1da7 + -0x6b8));
    },
    spell: {
      name: _0x6c9279_0x22c752(0x2bb),
      nameEn: _0x6c9279_0x22c752(0x11a),
      cooldown: 0x7d,
      range: 0x1a4,
      shape: _0x6c9279_0x22c752(0x33b),
      aiHint: _0x6c9279_0x22c752(0x1cf),
      sound: _0x6c9279_0x22c752(0x36d),
      desc: _0x6c9279_0x22c752(0x308),
    },
    castSpell(_0x8a57f8, _0x289924, _0x475c61, _0x5b8348) {
      const _0x3b01e6 = _0x6c9279_0x22c752,
        _0x2e46e5 = Mayhem["Attack3"](_0x8a57f8);
      return (
        Mayhem["set"](
          _0x8a57f8,
          (_0x2e46e5?.["hp"] || 0xb3e + 0x20e8 * 0x1 + -0x251e) *
            (0x53f * -0x2 + 0x4ad + 0x1 * 0x5d1 + 0.18),
          -0xf3f + 0x1e65 + -0x1f * 0x7d,
        ),
        Mayhem["hitSet"](
          _0x8a57f8,
          _0x289924,
          -0x1 * -0x2623 + -0x6f * 0x17 + -0x1c29 * 0x1 + 0.19999999999999996,
          () => ({ msPct: 0x1e }),
          -0x26ec + -0x13f3 + -0x30 * -0x13a,
          "_chg",
        ),
        (Mayhem["effectState"](_0x8a57f8, _0x289924)["MSAmount"] =
          Game["#ffffff"] + (-0x246 + -0x3c5 * -0x2 + -0x53d)),
        _0x5b8348?.["augmentFx"]({
          type: "circle",
          phase: "mpregenPct",
          follow: 0x1,
          x: _0x8a57f8[
            "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
          ]["x"],
          y: _0x8a57f8[
            "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
          ]["y"],
          r: 0x1a4,
          dur: 0x1,
          color:
            "Chuyển hóa toàn bộ SMCK cộng thêm thành Tốc Độ Đánh (1 SMCK = 1,75% Tốc Độ Đánh). Đòn đánh gây thêm 5–50 sát thương phép Trên Đòn Đánh.",
        }),
        Mayhem["mStartValue"](
          _0x8a57f8,
          -0x2050 + 0x119b + 0x10d * 0xe,
          (_0x4b22c4) => {
            const _0x3390a1 = _0x3b01e6,
              _0x224d17 = Mayhem["fortified"](_0x8a57f8, _0x4b22c4),
              _0xf502c5 = Mayhem["statsOf"](_0x8a57f8);
            if (!_0x224d17 || !_0xf502c5) return;
            _0x4b22c4["calculations"](
              "#ffd480",
              _0x8a57f8[
                "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
              ],
              _0x224d17["team"],
            );
            const _0x284b8a =
              -0x18f5 * -0x1 +
              0xaed * -0x3 +
              0x881 +
              (0x3 * -0x49 + 0x461 + 0x1 * -0x2c3) * levelFrac(_0x8a57f8) +
              _0xf502c5["ap"] * (0xa2c + 0x61b + -0x1047 + 0.75) +
              _0xf502c5["stopAugmentEffect"] *
                (0x1 * 0x1021 + 0x1f95 + -0x2fb6 + 0.75);
            _0x4b22c4["#ffc970"]({
              type: "#ff7038",
              phase:
                "★ Chiến thắng Vương Quốc Tử Vong — giữ toàn bộ chỉ số cướp được trong 10 giây!",
              x: _0x8a57f8["pos"]["x"],
              y: _0x8a57f8[
                "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
              ]["y"],
              r: 0x1a4,
              dur: 0.7,
              color: "#8ef5ff",
            });
            for (const _0x1f11dd of _0x4b22c4["armorperlevel"](
              _0x224d17["lastTarget"],
            )) {
              if (
                !_0x1f11dd["Bất Khả Kháng Cự"] ||
                !Mayhem["#ff9640"](_0x224d17, _0x1f11dd) ||
                dist(
                  _0x1f11dd,
                  _0x8a57f8[
                    "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
                  ],
                ) >
                  -0xa * 0xaa +
                    0x43 * 0x2d +
                    -0x1 * 0x37f +
                    (_0x1f11dd["r"] || -0x165f * -0x1 + -0xa76 * -0x1 + -0x20d5)
              )
                continue;
              (_0x4b22c4[
                "Kéo 1 tướng địch vào <b>Chiều Không Gian Tinh Tú</b> (bán kính 580) trong <b>5 giây</b>, gọi mưa sao băng mỗi 1,25 giây và buff +35 Hồi KN, +25% SMPT/SMCK, +20% Hút Máu TP!"
              ](_0x224d17, _0x1f11dd, _0x284b8a, "_realm_debuff", ![], !![], {
                augment: !![],
                onHit: ![],
              }),
                Mayhem["HealAmount"](
                  _0x224d17,
                  _0x1f11dd,
                  "stun",
                  -0x152 + 0xb56 * 0x2 + 0x5 * -0x445 + 0.10000000000000009,
                  _0x8a57f8[
                    "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
                  ],
                ));
            }
            for (const _0x685321 of ["Q", "W", "E"])
              Mayhem["#8af0ff"](_0x8a57f8, _0x685321);
            const _0xf8f398 = Math["Bùng Nổ Lăng Kính"](
                Math["onlineGone"]() * (0x1f12 + -0x2066 + -0x7 * -0x31),
              ),
              _0x297286 =
                _0xf8f398 === -0x2 * -0x4d7 + 0x3 * -0x567 + -0x1 * -0x687
                  ? { crit: 0x23, critDamage: 0x14 }
                  : _0xf8f398 === 0xf72 * -0x1 + 0x1c4e * -0x1 + 0x2bc1
                    ? { omni: 0x23, msPct: 0x19 }
                    : { as: 0x28, ad: 0x28, ap: 0x3c };
            Mayhem["hitSet"](
              _0x8a57f8,
              _0x289924,
              -0x146d + -0x889 * 0x3 + 0x2e0e,
              () => _0x297286,
              -0x11d9 + 0x1c3c + -0xa62,
              "_prism",
            );
          },
        ),
        !![]
      );
    },
  },
};
function addScopedRange(_0x3460de, _0x486ba5, _0x44901c) {
  const _0x4d493b = _0x6c9279_0x22c752,
    _0x1df93b =
      _0x3460de["range"]["#ff7b54"]["attackrange"] <
      0x1ca2 + 0x6d * -0x3e + -0x1 * 0x110
        ? "MeleeRangeIncrease"
        : "marks";
  _0x44901c["Realm of Death"] += Mayhem[
    "+45% Tốc Đánh, +28 SMCK, Trên Đòn Đánh"
  ](_0x486ba5, _0x1df93b);
}
function levelFrac(_0x5cb0e4) {
  const _0x11d624 = _0x6c9279_0x22c752;
  return Math["min"](
    0x2675 + 0xa * -0x152 + -0x1940,
    Math["Kỹ năng Q nhận thêm 100 Điểm Hồi Kỹ Năng."](
      0x1b91 + -0x1bd0 + 0x3 * 0x15,
      ((_0x5cb0e4?.["readyAt"] || 0x1c70 + -0x58d + 0xb71 * -0x2) -
        (-0x907 * 0x2 + 0x2210 + -0x1001)) /
        (0x1d41 + 0x333 + -0x2063),
    ),
  );
}
function isRanged(_0x50906d) {
  const _0x3baf17 = _0x6c9279_0x22c752;
  return (
    (_0x50906d?.["range"]?.["#ff7b54"]?.["attackrange"] ||
      -0x1972 * -0x1 + -0x6 * 0x281 + 0x4 * -0x29b) >=
    -0x1cc8 + -0x21 * -0x83 + -0xdf * -0xf
  );
}
function _0x6c9279_0x2b12() {
  const _0x39fd46 = [
    "rgfTywDLsw5JCMvHC2u",
    "D2L0AenVBNrLEhq",
    "C3rHCNrszwfSBq",
    "i2zMnwm4yq",
    "BgLMzxn0zwfS",
    "Aw52DwXUvw50AwW",
    "y2fZDhm",
    "sfbszwr1y3rPB25qzxjJ",
    "iZDKztzMzG",
    "zMLSDgvY",
    "whvUzYblW61JAcbuW6PUieZHU61H",
    "s+g7UsbUXinUzYbfig5O4BQTBIb0AmoQBsaXmdaGXjbP4BUdBsbi4BUtAsbl4BU5ie7eG25NlG",
    "zhvLBfrHCMDLDa",
    "CMvJyxn0",
    "C25VD2jHBgXiAxq",
    "i2yWy2zMzG",
    "AgLZDa",
    "y2rYugn0",
    "i2zMzJjIoa",
    "i2zMmZy2oa",
    "yxbWBhLdqW",
    "Aw1Wywn0",
    "C2XVDW",
    "kZKWieJHU5nPieZgSog7M3qSicSYncuGvog7KwmGq2JHUQf5lcbtW6L0ieZgSog7M3q",
    "y3jPDerHBwfNzq",
    "yNvMzNm",
    "ywrKqNvYBG",
    "r2XHy2LHBcbuB21I",
    "vmsdBMCGmtaLihtHU5vUzYbu4BUryYdeKog7MsdeKmoHBMGUie3HU5DPimsrW7jUimsrW6fUAcb0AmAW4BUDBMCGyUg6R24GDgJdQM0GBEg7MxqGDgLHimsr4BQHBIbZyxuGmcWXnsbNACoIEsbNW6j5idqWjsbttunlihBdOcbRW61JAcbOB+g6OxqGAgNHU4D1iog7Qw5NifrYW6PUimsqW7jUimsqW6fUAc4",
    "yxnnDwX0",
    "vmoTy2GGBSsdBMCGBmAW4BUJBMCGDgHLBYb0AmoIBIb0XRdHU5TUzYaXigDPW6j5icHUAog6Rw4GtmoHienO4BQVBIaXocuGtCoHDsb04BUrAsdeKweGjIaRmZaLiftHU5fJienO4BQHEsKSihlHU5nPig7HU5uGy+g6P3uGDUg7K25NigldOw4GA8oTBMGGndiWigFdONKGC8oHDcb0AmAWXQfUzYbWAmoPCcbS4BUBBIWGq2HVW6fUzYaXldeGz2NdONKSigZdOg0GBEg7M2KGus9xl0uGDSoGig5O4BQTBIbIDwzMieZeG25NieVdRw5Oiq",
    "yxvNBwvUDhm",
    "XjddOw5OietHUQv1ifrP4BUbBIbuAmAW4BUFBMC",
    "q29UDMvYDenHCa",
    "DgvUywnPDhK",
    "BxbYzwDLBLbJDa",
    "ugJdOxqGBUg7LsbRAgKGyUg7IYbO4BQHigFHU6vJlcbNW6j5ihpdOxqGDgJgSmAHBMCGy2H14BQPBIbI4BQXBMCGmJaLie3dOxuGDog7KwKGXjfHigpHU6DHigVHURSGXjhHU4TJAcb0CM9UzYbWAog6Ow0GDMKGntaWlG",
    "vhjP4BUhDsbi4BUtAsbtACoQDsbcW6nV",
    "iZvLzMzIma",
    "sgfZDgvFugvYx0ft",
    "i2q2zMnMzG",
    "ndG3mdCYuKngB3vK",
    "s2HPigDP4BQJBsb4DEg7Kw5NigtgSog7M2KGntaLie3dOxuSigJHU5nPidm1jsbnW6f1ihtHU5fPimsrysb0CM9UzYaZigDPW6j5icG0nsbNACoIEsbO4BUtAsWGBmoGBsbT4BUBAsbRAgKGDog7Rsb0CUg6Rw4PlG",
    "qUg6RxqGr2NdOxaGvgJdQxa",
    "iZLMnJzMzG",
    "rog7I2nOignODxNHU4nUihtHU5TPihBHU4SGDhldRsbJAog7IsdeKEg7I25OihBdOcb0CUg7NYbUW6PUidXIpLtdOg5NieJdRg5Opc9IpIb0CM9UzYaZigDPW6j5lIdeKmoYBIdeKCoHBMGGA+g6VYb0AEg6V3aGA2HPimsryw5NihtdOg5NigJdRg5OigFdONKGDgJdQM0GC8oHDcb0AmAWXQfUzYb24BQTDcbSW70GBog7M24GkgnO4BQVyYbJAog6R24Gy2JdRsbT4BQHBMCGBUg6V3uGXjddOM0GtmoPBIb04BURihnHDsbSXRbUzYKU",
    "iZHMn2fMzG",
    "iZHHzJvLoa",
    "zgvMzw5ZAxzL",
    "Dg90ywXhB2XK",
    "yxvNx3nSyxnO",
    "BwLU",
    "i2zMzJDIza",
    "qxn0CMfSienVBg9ZC2v1Bq",
    "r2HPBsb24BUlihrYW60GjIbnW6f1igHP4BUhBIb04BQHAsb0CM9UzYa0lduGz2NdONKUiftdOwKGA8oTy2GGAg/HUQf0icHOB+g6T2mGDog7Ssb0DweGBMFgSog7O2mGA2HPihpHUQ9WihtHU60GDM9UzYePimsr4BUdihf1yxKGDUg7Gsbn4BUpie5LBYWGAog7K2KGntaLie3dOxuGXjhdOYbT4BQLDcb2W6aGCgJdOxqGBUg7LsbZW6f0ihrOXRdgOw5NihbOW6LWiq",
    "i2zMzJnHoa",
    "ywn0AxzL",
    "sgvHBfnOAwvSzefTCa",
    "tMJHUQ1UidyWjsbu4BUryYdeKog7MsbeAsbdAhv54BUdBIbRAgKGy8oZihtgSog7M25Nimsr4BUly2GGzmAW4BUBAsa0mcuGtCoHDsdHU58Gz+g6P24U",
    "y2XVBMvqB3m",
    "AgLNAa",
    "XjddSM4GXjhdOw5OihrOXRdHU51UzYbI4BQVBIb0AmoQBsbT4BUzDcb0AweGXjhHUQfUihBdOg8GA+g6UYdeKEg7I2nOigFHUQDUimsrW7mSigFdONKGmZaLifnnq0SGDSoGigVdRwnOigHV4BQHDcbOAEg7H3uG4BUPBMCGvhldQM4GXjddSM4GXjddOw5OlG",
    "kZiWjsbnW6f1lcaRntaGr2NdOxaVs1aSicS0nsbttunllcaRnZaGu01qva",
    "yxr0ywnRzxjvBML0",
    "iZGWzJvMzG",
    "AxrLBxm",
    "DxnLqva",
    "q29VBgrVD24",
    "kZm4ifnnufqSicSXocbi4BUtAsbdAgNdQNu",
    "q29UDMvYC2LVBLjHDgu",
    "C3rHCNrdza",
    "smoZysb0XRdHU6nUzYb2W6bUzYdeKCo0BMCGy+g7Qw5NielHUQv0ieTO4BQJifJdOM0GugJHUQfTicyGs2JdTg5NifrO4BUdielHU4SGq2JHU41Uie3HU6vJifrPW6P1ihrYB25NidiSmIbNACoIEs4Gs2HPigJHUR90lcbU4BUvihpdS25NihBdOg5NigFdONKGC8oHDcb0AmAWXQfUzYbWAmoPCcb2W6aGAog7K2KGmtaLie3dOxuGXjhdOYbT4BQLDc4",
    "y3jPDef0",
    "B25gBgfZAa",
    "y2fSy3vSyxrPB25Z",
    "u21VA2uGqM9TyG",
    "ChjHy3rPy2veDw1TEq",
    "z2f0zuz4",
    "r8oIEsbZW6f0ihrOXRdgOw5NigZdQM4GA+g6UYdeKEg7I2nOihpHUR0Gz2NHUQnTideSnsuGr2NdOxaGDSoGieTOW6fUzYbqAmoPCcb0CM9UzYa0igDPW6j5lcbJ4BUzBMCGzog7K24GDog7KwKGXjfHidiWigZHUQDUicGZmcuPlG",
    "zgLYDhK",
    "i2zMzda4ma",
    "C2vSzG",
    "BgfZDfq",
    "i2zMnMvJnW",
    "i2e4ognMzG",
    "D0HHC3rL",
    "CMfNrxH0",
    "A2L0",
    "yxvNx2XHC2vY",
    "s8oTy2GGAg/HUQf0ieJdOg8GuxvHBMCGvgJdOwKGrmAWXQfUzYbIW6fTihrOzw8GDgJdOM4GDmAW4BUBBMCGDhjVBMCGnsbNACoIEsaOySoHBIbRW61UAcaZmJaPlcb0AgNdQNuGXjhHU5f0igVHURSGXjhHU4TJAcbT4BUxAsbNACoIEsWGDmsdBMCGkZm1ieDPW6fWl0TqihBdOcbU4BUvigZHU5TUigTOAsbR4BQ/Dcb0Amo6yYe",
    "i2e4zJHMzG",
    "B25gyxrHBfnHDMu",
    "A2LSBhm",
    "AgL0CW",
    "C2v0",
    "qMXHzguGv2fSDhO",
    "kZi0mcbnW6f1lcaRmtyGu01dsYWGkZGLieJdUNqGtCoHDq",
    "twf4u3rHy2S",
    "i2nJzJHMzG",
    "C29YDa",
    "s+g7UsbUXinUzYbrig5O4BQTBIb0AmoQBsaXmdaGXjbP4BUdBsbi4BUtAsbl4BU5ie7eG25NlG",
    "yxvNx2DYyxzPDhK",
    "Ag9VA1vUDgLS",
    "C29Tzq",
    "u2HVCNqGqMXPBMS",
    "zw5K",
    "y2HHBxa",
    "iZy4zMzLoa",
    "Bgv0AgfSAxr5",
    "EM9Uzq",
    "yxvNx2HVB2TiAxq",
    "t21UAxzHBxbqzxjnAxnZAw5NugvYy2vUDeHq",
    "tMJHUQ1UiduWiftHU5fJimsq4BUzierPienODxNHU4nUihBdOca1mcuGs2JdOw5NieZdOg0Gq2JHUQ1TicH0XinUzYaYnsuGs2JdOw5NieHP4BUhDsdHU6HUzYKU",
    "CMvZDg9Yzq",
    "ywXSEq",
    "i2zMyZjMnq",
    "XjddSM4GXjhdOw5OihrOXRdHU51UzYbNW6j5ihrOW6PTihpdOxqGDgJgSmAHBMCGCgJdQxaGyUg6Sw5NidCLie7eG25NieZgSog7O25NihtHU5fPimsrysaOnsW2jsb24BUBAsdeKCoHBMGGEgePlcbZW6f0ihrOXRdgOw5Nig7dOhKGy8oZihrO4BUdienOW60GtEg6Ow5NlG",
    "i2nJzwvMzG",
    "rgfTywDL",
    "qM91BNr5ie1HCMS",
    "yxbWBhLszxnPC3rtAhjLza",
    "ugJdS25Nig3dS2mGBgLUAcbO4BUtBIbIyxKGBMHHBMGGA8oPBYb0XRdHU5TUzYdeKEg7I2nOimsr4BQNDsb0ACoQBIb0CSo6BMCGCgJHUQnPihrO4BQZBMCGDUg7Gsb0CSAW4BUByYbT4BQ3DcbI4BQHBIWGq2HVW6fUzYaWldKGz2NdONKGDSoGigFdONKGC8oHDcb0AmAWXQfUzYbWAmoPCc4",
    "DgLTzwrcDwzM",
    "CgXHEq",
    "uMvMCMvZAa",
    "i2zMyZK3ma",
    "C3rPBgXtAw5Jzq",
    "zhvY",
    "yxbnDwX0",
    "qUg6PxqGs2JHUQmGs2JdOw5NiepHU7e",
    "kZiYmdaGvSoGBMCSidiGXjbLieTPBsbdXRdgOw5NlcaRmtuLifrVW6bUierP4BUhBG",
    "yxvNx3bYAxnT",
    "sfve",
    "i2e4ztrMzG",
    "B3DUzxi",
    "qxr0ywnRmq",
    "v29YBgq",
    "i2zMztu5yW",
    "qM9UDxnmAwzLC3rLywW",
    "tMJHUQ1Uig5NyxKGmtC1mcbwW6bUzY4",
    "XjddOw5OigtHUQv1ideGDmAW4BUBBMCGXjhHU4TJAcb0CM9UzYa1igDPW6j5igFdONKGC8oHDcb0AmAWXQfUzYbWAmoPCdSGBEg7L2KGXjhdSM4GXjhdOw5OigpgSog7M3aGmtuGvSoGBMCGkhtHU5fPimsrysa1igZHUQDUksWGAog6OsbN4BULyYb0AmAW4BUFBMCGmtiWifBdOg5Niq",
    "sw5PDgLHBeHt",
    "DgvHBq",
    "CMvHzhK",
    "BxbLBLbJDa",
    "Dgv0AgvYrw5K",
    "BxbWzxjSzxzLBa",
    "BgfZDa",
    "tEg7L2KGXjhdSM4GXjhdOw5OihrO4BUPidmGBgNdQM4GDgNHUR9WigZdQM4GDmAW4BUBBMCGXjhHU4TJAcbNW6j5idyLie3dOxuGDog7KwKGXjfHihrOW6bUAcbZW6f0ihrOXRdgOw5NignODEg6Qw4GkdmLihBHU5TPimsrW6fUAcb4ysKGDSoGihteG25NihBeQw5OihzP4BUfBIbZW6f0ihrOXRdgOw5NigHP4BUhDsdHU6LUzYb0AmoQBsaXmcaOnsb24BUBAsdeKCoHBMGGEgePlG",
    "iZvLzMzKmG",
    "ugvYy2vUDfbLBG",
    "uMLWB3n0zq",
    "u3bLy3rYywWGsg9VAW",
    "i2zMzJfIoa",
    "sgNHU4D1iog7Qw5NihrYW6PUimsrW7jUimsrW6fUAcbNAEg6O20GmsWYnsbNACoIEsbO4BUtAsbJAgNdQNuGy8oYBIbS4BQHAsbJ4BUNysbrlcbxlcbfihBdOcbslG",
    "sgvHBhrOvgHYzxnOB2XK",
    "i2zMotLLnG",
    "i2vKowe1nq",
    "zM9LCW",
    "smoZysb0AmoIBIbiDxNHUR90ie5NDxNHU4D0idyGz2NdONK6icSYnsuGu01dsYWGkZi1jsbiW7P0ie3dOxuGvg/dOg4GugJHUQDUlcaRmZuLiftHU5fJienO4BQHEsb2W6aGDog7J2eGC8oZBMCGBCoHDsbiB+g6O25NifpHU6mGA+g6UYdeKEg7I2nOihH1BMCGCxvHBMGHieJHUQeGz+g7PwmGA8oPBYbKW6bPihrOW6PTidmGz2NdONKGjIbO4BUtAsaYmcuGtCoHDs4",
    "r29SzefTB3vUDa",
    "i2m0ytHMzG",
    "kZiWmcbnW6f1lcaRmtuGsog7K2KGq2HPW6P1lcaRmtuLiftHU5fJimsqW6fUAa",
    "CxvLC3rqCM9NCMvZCW",
    "DMLZAwjSzvrV",
    "Bgv2zwW",
    "CgfYCNLcBg9JA2vK",
    "Ag9VA1rHCMDLDa",
    "i2zMzdbMnq",
    "x3jLywXTx3DPBG",
    "yM91BNr5sgL0CW",
    "z3jHBNrhB2XK",
    "iZK0zwnMzG",
    "rgvJzwL2zq",
    "mJmWoty4z1z5q0zW",
    "mtmYmJyWogPZverSDq",
    "yxvNx2zYB3n0",
    "u29SyxiGswDUAxrPB24",
    "BwfYA3m",
    "iZLJnwnMzG",
    "zML4",
    "mJe5mdbdsNv6CfK",
    "XjdHU5vPifJdOwmGXjdHU4TJAa",
    "C292zxjLAwDUqxjTzwq",
    "vmsdBMCGmJaLifpHU6LJie3HUQfUAcbi4BUtAsbnW6f1ihBdOcbmW6eGq2JHUQ9UlG",
    "i2zMy2e3nW",
    "i2zMztu3ma",
    "iZLJzJK1oa",
    "u2HHzg93ifnVDMvYzwLNBG",
    "iZK5zdzMzG",
    "iZm4zJvJzG",
    "u2HYzwq",
    "BuzVCM11Bgfqyxj0CW",
    "qxr0ywnRmW",
    "z2f0zu9YAwDPBG",
    "yw52AwXZ",
    "i2q0odbMzG",
    "v0fIAwXPDhLiyxn0zq",
    "iZGZogvMzG",
    "y2HHCMDLza",
    "rog7I2nOignODxNHU4nUig5Oyw5OidmYmcdeKCAHBIb24BUlihBHU4eGAmAW4BUBBMCGy2JHU4KGXjhHU4TUAcb2W6aGBMJHUQ1UicSYnsuGvog7KwmGXjddOw5OihrYB25NidmGz2NdONKU",
    "yxr0ywnRCMfUz2u",
    "i2zMmJq1nW",
    "yxvNx3DPBMq",
    "z29Sza",
    "r+g7JwKGXjdHUQfPifrOACoQBIbuAog6OwnO",
    "i2uYzMzMzG",
    "sw5JCMvHC2vKrgfTywDL",
    "z3jHBNrtDgvHBhrO",
    "Dw50AwW",
    "qwjPBgL0EuHHC3rL",
    "r2HPBsbuAog7NwKGr2LHBG",
    "iZLJnZHMzG",
    "BgvUz3rO",
    "yxvNx2DVBgq",
    "y29Z",
    "i2uZzJvMzG",
    "i2zMzJbHma",
    "Bw92zxnWzwvK",
    "sgvHBefTB3vUDa",
    "twf4sgvHBhrOu2HPzwXK",
    "kZeYntaGtCoHDsWGkZy1ieDPW6fWl0TqlcblAgNdQM4GmtqLig3HU5DPidzZ",
    "i2iZnJzMzG",
    "tvncB251CW",
    "CgH5CW",
    "yxnJzw5Kvw50AwW",
    "i2zModGYoq",
    "ywrKwM9Uzq",
    "XjddOw5OigtHUQv1ihBdUw5NigldOw4GA8oTBMGGmJGWicHJ4BQJBMGGySoHBYaWldKGz2NdONKPihlHU5nPigDPW6fUzYaZihrPysbZW6L0igXPW6PUihrP4BQ/CcbNW6j5ihpdOxqGDgJgSmAHBMCGCgJdQxaSigldOg8GBCoYBIaYmcuGr2NdOxaVs1aGDSoGigDP4BQJBsbO4BUtAsbJAgNdQNuGus9xl0uU",
    "C3rHDhm",
    "tMJHUQ1UidyWimsqAEg7G20Gsog7K2KGs+g7UsboXinUzYWGy+g7Mw5NihrOW6PTidmGXjbP4BUdBsbi4BUtAsbl4BU5ie7eG25NihBeQw5OihzP4BUfBIbT4BUxAsbRAgKGDgHHBsbNAweGAog6OsbN4BULyY4",
    "C3bLBgXIBg9JA3bLCMXLDMvS",
    "C2XVD1vUDgLS",
    "y2rmzwz0",
    "tSoPBsbXDEg6OYbJ4BQNDsddOw5OihpdOw5Nig7HU5uGC2f1idaSnJuGz2NdONKGkgldOw4GA8oTBMGGmJyWksWGz8oIEsbZW6f0ihrOXRdgOw5NihbOW6LWlcbiB+g6O25NifpHU6mGmcW5igDPW6j5ihBdOcbmW6bTienO4BQTBsaYigDPW6j5lG",
    "qvbuB0HHC3rLq29UDMvYC2LVBG",
    "q3jPDerHBwfNzq",
    "r2NHUQnTideWjsb0Aog7NwKGz2LHBIbO4BUtAsbJAgNdQNuGDSoGignODxNHU4nUigJdS2eGDg/dOg4GyUg7Msbu4BUryYdeKog7MsdeKmoHBMGGy+g7Mw5NihrOW6PTihrOW6bUAcdeKgNHU4nTieJHU5nPieVHU7KGtSsdBMCGkdaSnJuGBEg7L2KGmsuGvog7KwmGXjdHU5KGXjddOw5Oks4",
    "zgvHza",
    "DgLLCG",
    "AgvHBgLUzW",
    "CxvLDwvwAxn1ywW",
    "Dw5RAwXSywjSzvvUDgLS",
    "qxr0ywnRu3bLzwq",
    "BwfYA0vUza",
    "tmAW4BUBDcbUAgfUAcb4DxNdQM4GndiWimsrXQfUihBHU4SSigDP4BQTDcbZW6L0ig3HU41PigVHURSGXjhHU4TJAcbJAog6Ow0GCgJHUQnPigFdONKGC8oHDcb0AmAWXQfUzYbWAmoPCcb2W6aGkZi1jsbu4BUryYdeKmoHBMGGDhjVBMCGmYbNACoIEs4",
    "ChjLC2vUy2vvBNrPBa",
    "C3bLBgXtBg90s2v5t2y",
    "yxnZAxn0CW",
    "iZzLyZHMzG",
    "A2LUza",
    "kZmYmcbnW6f1lcaRmJiGr2NdOxaVs1a",
    "iZGWzMzLoa",
    "A2v5",
    "C3bLBgW",
    "i2zMm2q2zq",
    "XjddSM4GXjhdOw5Oihr1BMCGCMeG4BUFigTOB+g6O25NigpdOwnOihtHU6SGnZuLiftHUQDTimsqW6fUAcb04BUrAsdeKweGDhlHU58GBmoQBIbNW6j5ihrOW6PTihpdOxqGDgJgSmAHBMCGDUg6RxqGBmo9ifrYW6PUimsqW7jUimsqW6fUAcaOkZe1jsbttunligpHU5LUzYb0AmoQBsaRidiWjsb04BUvBMCGu01dsYKU",
    "i2e2zMzLyq",
    "tMJHUQ1UieZdOsbdAog6R24GzmoGEsb0AgvVie3dOxuGDog7KwKGXjfHihBdOcb0XinUzYaRmJuGr2NdOxaSicSYnsblAmoHBMCGugJdQxaGDhjVBMCGmYbNACoIEs4",
    "ywLY",
    "qvnqzxjtDgfJAW",
    "yMfZzufe",
    "i2qWodHMzG",
    "rgLZywjSzunVB2XKB3DU",
    "BgLUAW",
    "uMfNBMfYB2S",
    "XjddSM4GXjhdOw5OihrOXRdHU51UzYbSW6PUigZdRw5OigHV4BQ3yYb0XRdHU5TUzYdeKEg7I2nOignOBYaXmcb04BUryYdeKEg7MsbKAsbJAhv54BUdBIb0CM9UzYa1igDPW6j5lIdeKmoYBIdeKCoHBMGGBEg7M2KGy+g7Mw5NigtHU5nUihBdOcbSW6bTig3HU5TPihrO4BUDAsbNAwfUlIboAog6Rw4GDgJdQM0GDog7KwmGXjhHU5KGXjhdOw5OihrOzw8GDog7Lw5NihtHU5fJimsr4BUzigrPignODxNHU4nUlG",
    "zwzMzwn0u3rHDgu",
    "kZi1jsbdAmoTie3HUQfUzYWGkZe1jsbtvcbdAmoTie3HUQfUzW",
    "i2i0nwnMzG",
    "tMJHUQ1Uidi1jsbt4BUPyYbn4BQHBMGGsog7K2KGtCoHDsb2W6aGtmoHienO4BQVBIWGDmsdBMCGDgJdQM0GmcWZnsuGDUg7M2KGBEg7L2KGXjfP4BUdBsbhACoHCcb2W6aGs2JdOw5NifbOW6LWigpHU5LUzYb0AmoQBs4",
    "yxvNx2nOCM9UBW",
    "AhbnDwX0",
    "q2fZDgXL",
    "B21Lz2e",
    "u2HHzg93ierLy295",
    "C3r1BG",
    "BxngBgf0",
    "DwX0",
    "4BQIBMGGugJdOM4GvgJdOM4",
    "r3jHDML0EsbxzwXS",
    "iZLJzJrMzG",
    "yxjTB3i",
    "mtC4s2fPyKXc",
    "uMvZAxn0C1bLCLn0ywnR",
    "i2uWzMnMzG",
    "tMJHUQ1UiduWimsqAEg7G20Gsog7K2KGq2HPW6P1ien14BUrAs4",
    "i2zMzdq4ma",
    "CMvJyxn0Aw5N",
    "XjddSM4GXjhdOw5OihrOXRdHU51UzYb0AgNdQNuGXjhHU5f0ig3HU6vJihrPW6P1lcbNW6j5idiLie3dOxuGDog7KwKGXjfHihrOW6bUAcbZW6f0ihrOXRdgOw5NihbOW6LWihrYB25NiduGz2NdONKGkgpHU5LUzYbK4BUtBIb2W7qGAog6Ow4PlG",
    "DhjHAwW",
    "i2zMywu0mG",
    "tw92zw1LBNrtCgvLza",
    "kZiWifnnq0SSicSZmIbttvbulcaRmtiLiftHU5fJimsqW6fUAa",
    "ugvYy2vUDe9Mu3rHy2TZtg9ZDa",
    "vhlHU58GDgJdOg5OihtgSog7M25NigpHUQ1UignOAEg6V24GkhtHUQDTimsrW6fUAcaYmdaPihBdOcbUAog6Rw4GDgJdQM0Gu01dsYWGtCoHDsWGvog7KwmGXjdHU5KGXjddOw5OlcbiW7P0ie3dOxuGDSoGiftHU5fJimsq4BUzierPienODxNHU4nUihrOzw8GDog6P20GXjhdOw5OimsrW6mGAhKGC2LUAc4",
    "i2zMztu3yq",
    "qursyxrPBW",
    "i2i1zJHMzG",
    "qxr0ywnRna",
    "rmo5BMCGXjhgSog7O2mGy+g6OYbRAgKGyUg7IYbRAog7Kw5NignO4BQ/oIb4W7nHigZHUQ1WihtHU6LJig3HU41PigTO4BUrBMCGy2JHUR8GjIb0AgNdQNuGXjhHU5f0lcbUAog6Rw4GtmoHienO4BQVBIb2W6aGkZm1jsbu4BUryYbdAog6OxKGDhjVBMCGmIW1igDPW6j5lG",
    "yMfZzuDVBgq",
    "qvbbBxa",
    "C3rYAwTL",
    "zgLZywjSzwrvBNrPBa",
    "CMfUz2u",
    "C2L6zq",
    "iZLJn2rMzG",
    "qM9UDxnbrfjHDgLV",
    "iZzLzJbMzG",
    "i2zMzdu0zG",
    "i2e4n2nMzG",
    "Bwf4sha",
    "uhjPC21HDgLJie5VDMe",
    "u3vTBw9UzxjizwfS",
    "CMvJywXJvw5PDa",
    "iZyWzJvLoa",
    "CM91Dgu",
    "y2HHBxbZt2y",
    "qvbsyxrPBW",
    "u2f1igTOAsbKW7LUzYbdAgNdQNuGq3xHU5fPlcbUAog6Rw4GtmoHienO4BQVBIbI4BQXBMCGntaLie3dOxuGDog7KwKGXjfHlcaYmcuGsmo6DcbnW6f1ifrVW6bUifbO4BQNBIb2W6aGmZaLiftHU5fJimsq4BUzierPienODxNHU4nUihrYB25NideWigDPW6j5icGYmcbNACoIEsbO4BUtAsKU",
    "AgL0u2v0",
    "s2HPihr1BMCGA+g7UsbUXinUzYWGAg/dOg4GDhlHUQmGAog7K2KGy2HPW6P1igpHU6DHig3HU5L0igVHU7KGBSsdBMCGBMFHUQT1ig5OACoQBIbRAmoHyYdeKwfUzYbO4BUtAsbI4BQXBMCGmZaLigJHU5nPignOACoQDsbR4BU5ig7eG25NihBHU6THigtdUw5NlG",
    "ywrK",
    "DgfYz2v0",
    "zw1WB3DLCMvKvw50AwW",
    "AhbYzwDLBLbJDa",
    "rxHWBg9ZAw9UuMfKAxvZ",
    "vhlHU6uGsog7K2KGu2LUAa",
    "tmAW4BUBDcbUAgfUAcaZnJaGXjhgOw4GDUg7IYb24BUbigJgSog7M25NignO4BUjimsr4BUlBMGGDSoGiglHUQ9UiduGDgLHigZHU61HigJdRg5Oihf14BQHDcbNW6j5ihpdOxqGDgJgSmAHBMCGCgJdQxaU",
    "Dw5RAwXSywjSzuzSB29Y",
    "smoZysbRAog7Lw5NigZHU5mSihteG25Nidm1jsbnW6f1ihtHU5fPimsrysb2W6aGmtuLifpHU6LJie3HUQfUAcbuAmoTy2GG4BUOBMCGkfnnq0SGAg/HURDJifnnufqPlG",
    "i2zMotaZoa",
    "iZDJztHMzG",
    "kZuWmcbnW6f1lcaRmZuGu01dsYWGkZuWifnnufqSicSXmIuGsmo6DcbnW6f1",
    "tNvTyMvYt2znAxnZAwXLCW",
    "tog7Q2eGr+g6Oxq",
    "CxvLC3reB25L",
    "C3LZ",
    "twf4sfbjBMnYzw1LBNq",
    "AgvHBfvUAxq",
    "BgfZDfrHCMDLDa",
    "qM90CW",
    "yNvYBG",
    "q2HYB25VyNjLywS",
    "sxjVBIbcDwX3yxjR",
    "qvbqzxjqCM9J",
    "kZe4ifpdOxqGtog7SwmSicSXmIbyDxNdQM4Gs1a",
    "yNjLywTtDgvHBhrO",
    "BwfW",
    "iZzIytHMzG",
    "yxjWzw5qy3q",
    "AxrLBu1W",
    "mIdeKguGvSoGBMCSicSYnsbhACoHCc9luc9i4BUtAsbdAgNdQNu",
    "zhvLBa",
    "i2m0zMjMzG",
    "yxvNx2nOyxjNzq",
    "iZK5zJnMzG",
    "BMfTzq",
    "vmsdBMCGmtyLigDPW6fWihBdOcbRAmoHBMCGCgJdQxaGy+g7Mw5NihrOW6PTlcdeKEg7K25NihrO4BUDAsbUAog6Rw4GmJaLigTOW6fUzYbOAEg7H3uG4BUPBMCUiepdOwmGBEg7QwmGDmsdBMCGBSoGEsbN4BQLCcdeKCo0AsbRAgKGzmAW4BUBAsa0mcuGBCoHDsb04BUrAsdeKweU",
    "i2zMztq3yq",
    "q2HYB25ViefUy2HVCG",
    "iZC4zMzKnG",
    "zgvJzwL2zvvUDgLS",
    "CMvHzhLbDa",
    "iZDKztrMzG",
    "zwnSAxbZzvvUDgLS",
    "iZK5zty2yG",
    "vog6Ow8GBCoGBIbRAmoZAsbIW6fUigVdRw5Oidi4mcb0CM9UzYaZlduGz2NdONKGz2NdUNaGyUg6Ow4GvmoGBMCGsmoSBMGGDSoGicSYnsuGvog7KwmGq2JHUQf5igTOAsdeKEg7Qw5NihrYB25NigTOW7nPlG",
    "CgHHC2u",
    "i2yYyZe2nG",
    "ugHHBNrVBsbdDxq",
    "y2XHBxbuB1jLywXT",
    "Dw5PDe9M",
    "i2i0odHMzG",
    "tMJHUQ1Uidi1jsbu4BUjieZHU4CGq2JdRsbn4BQHBMCGDSoGidm1jsbu4BUryYdeKog7MsdeKmoHBMGSihteG25NihrOW6PTiduLig3HU5DPignO4BUjihpHU5eGDUg7M2KGBEg7L2KGmtaWifnnufqU",
    "u3vTBw9UzxjhAg9ZDa",
    "BwLZC2LSzq",
    "i2zMzJa4yq",
    "ugvYy2vUDe1HEeHqrgfTywDL",
    "t21UAvzHBxa",
    "yxjTtMv4DeHPDa",
    "C3rHDgvpzG",
    "i2zMnZbKoa",
    "r2NHUQnPifrY4BUR",
    "vSo5BMCGqUg6PxqGvog7Rq",
    "ugvYy2vUDe1HEeHqrgfTywDLugvYnvnLy29Uzhm",
    "iZC4ztbMzG",
    "i2qWogvMzG",
    "zgvZDa",
    "yw5JAg9YrNG",
    "i2u2zJrMzG",
    "yxrHBJi",
    "smoZysbrDEg7TYbiDxNHUR90ie5NDxNHU4D0",
    "CMvZB3vYy2u",
    "q2H1EEg7G24GAmoZysb0B8oGBIbI4BUzifnnq0SGy+g7Mw5NihrOW6PTihrOW6bUAcbu4BUryYdeKog7MsdeKmoHBMGGkdeGu01dsYa9ideSnZuLiftHU5fJimsq4BUzimsqW6fUAcKUimsqW7jUimsrW6fUAcbNW6j5ihrOW6PTidxIGjm1mcbZW6f0ihrOXRdgOw5NihbOW6LWifrYW6PUimsqW7jUimsqW6fUAc4",
    "AhvUDgLUzW",
    "B25SAw5Lswq",
    "C2nOzwr1Bgu",
    "iZu4zdrMzG",
    "XjddSM4GXjhdOw5OihrOXRdHU51UzYbJAg8Gy+g7Mw5NigtHU5nUidBIGjmXocbttvbuihrYB25NiduGz2NdONK7igVHU7KGBSsdBMCGz8oIEsbZW6f0ihrOXRdgOw5NignOBYbJ4BUzBMCGzog7K24Gm+kaKZKGu01dsYb0CM9UzYa1igDPW6j5lG",
    "BuvUzfzHBhvL",
    "BwfYA1rHCMDLDa",
    "y29UC3vTzujVDa",
    "AhLWB3q",
    "C3rHy2TZ",
    "rgfTywDLuMvKDwn0Aw9U",
    "vgvTCgvZDcbeB21L",
    "yxvNx2zLyxi",
    "y2rZ",
    "C2HVD0f0DgfJA1n0ywnRCW",
    "B3jKzxi",
    "BMv4Def0",
    "sMfJAY1PBI10AguTqM94",
    "CMv3yxjK",
    "kZuWjsbdAmoTie3HUQfUzYWGkZuWjsbtvcbdtsWGkZGLifnuienODEg6Qw4",
    "u2HYzwreDxjHDgLVBG",
    "zMvHCG",
    "i2zMyJG2nG",
    "vMfUz3vHCMqGq2HHCMDL",
    "CuHHC3rL",
    "uMvMDw5KugvYy2vUDa",
    "BwfNAwm",
    "y2XVBMvgEa",
    "sgvHBhrOugvYy2vUDa",
    "CgvYvgfYz2v0",
    "yM91BNr5vw50AwW",
    "CMfUzg9T",
    "i2zMn2i1na",
    "i2zMzJjHma",
    "u2fUy3r1yxj5",
    "yxvNx3nHBMn0DwfYEq",
    "rufIAwXPDhLiyxn0zq",
    "i2e4ngzMzG",
    "i2mWognMzG",
    "yxjYB3C",
    "AwnVBLnTywXS",
    "kZy1ifnnq0SSicSYnsuGwhv5W6PUieDPW6fWlcaRosuGu1qGq2H14BQPBG",
    "wmoZysbSW6bTignO4BQTBsb2W6aGBgfVihH1BMCGCgHVBMCGEhv5W6PUihf1ysbT4BQ3DcdeKEg6PxqGDog7M2KGDUg7IYb0CSoTignO4BUjimsr4BUlBMGGkhtHUQDTidy1mcKSieJHUQv0ifr1BMCGA+g6UYdeKEg7I2nOigtHU41JimsrXRdHU51UzYaWldKGz2NdONKSigFdONKGC8oHDcb0AmAWXQfUzYb24BQTDcbSW70GDSoGig5O4BQTBIbmW6eGq2JHUQ9Uiq",
    "i2m0yJbMzG",
    "tMFgSg5Nimsq4BUnBMCGvSoGBMC",
    "qM9TieTOW7nP",
    "i2zMzda2nG",
    "r+g7JwKGu8oPDcbuCUg7NwK",
    "AgfZDgu",
    "tvnbBw91BNq",
    "q3jPDefquMf0Aw8",
    "qMXVB2rSDxn0",
    "rhvYyxrPB24",
    "zgvHBerHBwfNzq",
    "4PIfieHVW6bUihrOW6bUAdOG",
    "i2zMzty4ma",
    "AgL0tgLZDa",
    "zNjVC3ruB21Ivw50AwW",
    "Bg9JA0fJDgLVBG",
    "i2zMnMuZoa",
    "C2HPzwXKvg90ywW",
    "tMHP4BUhBsb24BULoIa",
    "zg1NsgLZDa",
    "BwfYAW",
    "iZHMowjMzG",
    "kZCWmcbwW6bUzYWGkZe1ifnnq0SSicSYnsbttvbu",
    "tEg7L2KGXjhdSM4GXjhdOw5OihrOXRdHU51UzYb0Aog7Qsa0iglHUQ9UihjHidqGAog7J2eGDgNHU4vUigFdONKGC8oHDcb0AmAWXQfUzYbWAmoPCcaOndtIGjmZmJaGDgHLBYbJ4BQLCcaRide0mcuGu01dsYbJ4BUzBMCGDgJdQM0GkYa3nIuGu01qvcKU",
    "q3jPDenOyw5Jzq",
    "qvnqzxjnAxnZAw5NugvYy2vUDeHq",
    "qxr0ywnRmG",
    "kZe0mcbttvbulcaRntuGsog7K2KGq2HPW6P1lcbdAmoTie3HUQfUzYbl4BU5ie7eG25N",
    "Bg93",
    "yMfJA3n0ywjdza",
    "zMfJAw5N",
    "vhldS2KGtweGugJdOxa",
    "kZu1mcbnW6f1lcaRmZaGu01dsYWGkZq1ifnnufqSicSXnsuGsmo6DcbnW6f1ifrq",
    "kZmWmcbnW6f1lcaRmtGGr2NdOxaVs1aSicSXnsuGs2JdOw5Niend",
    "4PIfienOAEg6V24GDgJHUQ9UzYbwXRdgOw5Niff14BUryYbu4BUTifzVBMCG4OcuigDP4BUVihrVW6bUiglHU5KGy2JHU4KGC+g7KsbJXRdHU5TWimsrXRdHU6nJihrYB25NideWigDPW6j5iq",
    "C3rHCNrfzMzLy3rdB29Szg93BG",
    "vhj1zurHBwfNzvbLCMm",
    "msdeKguGs2LTiepgSmAHBMCGkYaYimsqzsbwW6bUzYWGkZeYjsbuB8oGBIbeAEg7H24",
    "i2zMnZaZoa",
    "CMvZAxn0u2HYzwq",
    "y3jPDa",
    "CxvLC3rtAg93BG",
    "DgLTzq",
    "kZiYifnnq0SSicSXmcuGwhv5W6PUieDPW6fW",
    "AgfZu2HPzwXK",
    "qxjTB3jqzxjfBMvTEq",
    "iZvLzMzKoa",
    "BgLUzq",
    "yxvNBwvUDa",
    "C2fTzvjLywXT",
    "tvnuB0ftq29UDMvYC2LVBG",
    "rMXHC2HIyw5N",
    "nJyXmdi0v1Les3zZ",
    "tMJHUQ1UifbOW6LWielHU5uGvhlHU6mGpgi+tog7Q2eGr+g6Oxq8l2i+icHO4BUtAsbN4BUryYa1mhmSihtHUQDTidqWmcK6ietHU4TJAcbJAhv54BUdBIb2W6aGpgi+vmoGBMCGsmoSBMG8l2i+ihrYB25NidmGz2NdONK7imsrW7jUimsrW6fUAcbWAmoHihtdOg5NigJdRg5OigFdONKGDgJdQM0GoduGkcSXmJaLifnnq0SGy+g7Mw5NihrOW6PTicSGnduLifnnufqPihpdOxqGDgJgSmAHBMCGDUg6RxqGBmo9icHJAmoTig3HUQfUzYaXntaLig7HUR91imsrW6fUAcb04BURihnHDsbSXRbUzYKUpgjYpJXICJ48yJ7eKmoIBsbmW6LUicHo4BUzAsb04BQHAsK6pc9IpIdeKmoHBMGGDog7QYbZyxuGBmAWBMCGz8oIEsb0AmoQBsaYmokaKZm1icGRnduLifnnq0SGy+g7Mw5NihrOW6PTicSGmZaLifnnufqPihpdOxqGDgJgSmAHBMCGDUg6RxqGBmo9icHO4BUtAsaZCY9T4BULyYb0ACoQDsKUpgjYpJXICJ48yJ5qAmoIBIbuAmoIBIbiEsbtAw5OoJWVyJ4Gs2HPig7HURfTihH14BUrBMCSihbOW6f0ig7HU5uGySoHBIbRW61UAcaZntaGz8oIEsa8yJ4YmcuGtCoHDsb04BUrAsdeKweGDgJdOg5OifpdOxqGvgJgSmAHBMCGq2H14BQPBJWVyJ4GkhtHU5fPimsrysa4mdaPihBdOca8yJ5iB+g6O25NifpHU6m8l2i+igVHURSGXjhHU4TJAcb4Dw5Nihf1yw5OihrYB25NideSmJuGz2NdONKU",
    "iZHJztzMzG",
    "yNvYC3q",
    "uhjVEgLTAxr5uMfUz2u",
    "BMv4DfnSAw1L",
    "qM9UDxniua",
    "sg/dOw4GXjhHU5vPihBHU4SGDhldRsb0CUg7SwmGDgNHUR9WihBHU5TPideGDmAW4BUBBMCGXjhHU4TJAceGXjdHU5fPihrO4BUNiglHU4SGq2HVW6fUzYaXldiGz2NdONKGDSoGigDP4BQJBsaYnsuGr2NdOxaVs1a7iglHUQfUig5O4BQTBIbmW6eGq2JHUQ9UigZHU5TUihBdOcaRndaLiftHU5fJienO4BQHEs4",
    "tMJHUQ1UidiWigTOW6fUzYbWAmoPCc4GvmsdBMCGmJuLihtHU5vUzYbRAmoHBMCGCgJdQxaGy+g7Mw5NihrOW6PTlG",
    "tmAW4BUBDcbUAgfUAcb24BUbihrYXRdHU5TJlcdeKEg7GYbS4BQHAsbqAmoIBIbuAmoIBIdHUQjUAcb04BUtBIb04BQHAsaZlduGz2NdONKGDSoGiftdOg5NieJdRg5OideSnsbNACoIEs4GvmoHAsbRW61JAcbOB+g6OxqGXjhHU4mGXjhHU5vPignO4BUxihBHU4eGugJdOM4GvgJdOM4GDSoGigVdRwnOig7HU5uGz8oIEsbZW6f0ihrOXRdgOw5NihbOW6LWiq",
    "i2zMngrHnG",
    "zM91BNrHAw4",
    "C2XPy2u",
    "uMvHBg0GB2yGrgvHDgG",
    "Bxnqy3q",
    "wwfZDw8",
    "kZeYmdaGvSoGBMCSideGXjbLifBdOg5NlcaRmtaLifnnq0SVu01qva",
    "ChvZAa",
    "u2vJB25KtwLZC2LSzurLBgf5",
    "tMJHUQ1Uide1mdaGtCoHDsb04BUrAsdeKweSig5OXRbUzYbZW6f0ihrOXRdgOw5NiglHUQfUigFdONKGCMeGyUg7IYbNAEg6O20GmtaLlG",
    "odm2DvP3vKvx",
    "BgfZDeHW",
    "AxndAgfTCa",
    "i2vLyZjMzG",
    "mtjbBNjltg8",
    "zM9Yy2vsyw5Nzq",
    "qMfZzunYAxrdAgfUy2u",
    "yxvNx3jLywXT",
    "XjdHURD0ieJHU5LWieJHU4e",
    "oxHSvNvgEa",
    "ugJdS25NigX14BUtBMCGz2NdSYdeKEg6QxKGBmo5Asb2W6aGsog6PxqGvhvUzYaWldy1igDPW6j5igVHURSGXjhHU4TJAcbK4BUnyYdeKCAW4BUDBMCGyMf5lcbNW6j5ihpdOxqGDgJgSmAHBMCGDUg6RxqGBmo9lG",
    "kZe0mdaGvSoGBMCSicS4ntaGtCoHDsWGkZu1ifnnq0SSicS4nsbttvbu",
    "i2zMmZG5oa",
    "tvjqzxjfBMvTEq",
    "kZi4jsbiW7P0ie3dOxuGvfaSicS0nsuGvog7KwmGXjddOw5OlcaRmtGLifnuiepHUQ1UiftHU60",
    "ywjZ",
    "C2LU",
    "i2e4zdzMma",
    "vmAWifrO4BQ/ifbO4BQJBIblW61JAa",
    "iZfKztHIoa",
    "zMXVB3i",
    "ywXVBMu",
    "yMXVyNm",
    "vgHHBsbNAweGAog6OsbN4BULyYbUAog6Rw4GmsbJ4BUzBMCGzog7K24GDmsdBMCGocdeKgNHU4nTieJHU5nPieVHU7KGtSsdBMCGDSoGideLiftHU5fJimsq4BUzierPienODxNHU4nUlIbn4BQLDca2nsuGy+g7Mw5NigtHU5nUigTOAsb04BUTihrY4BQTBI4",
    "qM9UDxnbuW",
    "kZi4ieJHU5nPieZgSog7M3qSicSXmcuGvog7KwmGq2JHUQf5",
    "zgLZDa",
    "y2HHCMDLzfvUDgLS",
    "W4fTifpdOxqGu2f1ieZgSg5N",
    "u3rVCM0Gq2fSBa",
    "yMfZAwm",
    "CMvKDwnLq29VBgrVD24",
    "iZLLztHMzG",
    "i2m0n2rMzG",
    "z3jVD3rO",
    "i2zMzta3yq",
    "C3rHCNrnB3rPB24",
    "yM9UDxnbra",
    "qSo5BMCGq2JdOxKGvg/dOg4GvgJdOM4",
    "sgfZDgvqzxjtDgfJAW",
    "qM9UDxneyw1Hz2vqzxjnu0rPzMzLCMvUy2u",
    "i2zMztG3yW",
    "AhbWzxjSzxzLBa",
    "AxncB3q",
    "DMfSDwu",
    "odK5otbNzuvVCwq",
    "yxvNBwvUDfzPC3vHBa",
    "twvSzwvbDhrHy2Tsyw5Nzq",
    "yxjTzwq",
    "r2fSzsbcBgfZDa",
    "uhjVy0nVB2XKB3DU",
    "yMLSz2v3yxrLCG",
    "C3rLywrMyxn0rw1WB3DLCMvK",
    "iZC4zJvMzG",
    "iZy0zgy0oa",
    "qM9UDxnnuW",
    "iZLInMjMzG",
    "qxvNrhvYyxrPB24",
    "BxbLBG",
    "rog7I2nOignODxNHU4nUihjHihnHDsbSXRbUzYb0XRdHU5TUzYdeKEg7I2nOigFHUQDUignVBIb0CUg7JYbUAog6PxqSignOW6LTihpdOxqGDgJgSmAHBMCGDUg6RxqGBmo9ig3HUQfUAcaOkZqWjsbU4BQ/DsbT4BULyYb0ACoQDsbKXRdHU5TPidqWjsbnW6f1ksb2W6aGBMJHUQ1UicSZnsuGvog7KwmGq2JHUQf5lG",
    "C2HPzwXK",
    "zM9YDgLMAwvK",
    "iZyZzJvLna",
    "tMJHUQ1WifrOW6bUAa",
    "B21UAq",
    "uufIAwXPDhLiyxn0zq",
    "q2fUBM9UuMfUz2vjBMnYzwfZzq",
    "u3vTBw9UzxjgBgfZAa",
    "kZm1jsbdAmoTie3HUQfUzYWGkZmWjsbtvcbdtsWGsog7K2KGtCoHDq",
    "zwnOBW",
    "CxvLC3rszxDHCMq",
    "yxvNx2HVB2S",
    "C291BeDHAw4",
    "AgfZ",
    "BgfZDfn0zwfSDgHcCMvHA0f0",
    "yM91BNr5vgfYz2v0",
    "iZK2zJjMzG",
    "iZCWztHMzG",
    "zgfZAa",
    "yw5JAg9Ysha",
    "qNvMzKr1CMf0Aw9U",
    "tMJHUQ1UieXPBMGGsog7K24GuUg7K25NieZHU61HoIbT4BUxAsaZigDPW6j5lcdeKCoYBIdeKCoHBMGGAg/HURDJigVHU7KGBSsdBMCGDog6Ow8GDUg7PsbU4BUvigZHU61Hihf1yw5Oig3HU6vJihrPW6P1igFdONKGC8oHDcb0AmAWXQfUzYb0AmoTy2GG4BUPBMCGzgNHU4DUihlHU5LUzY4",
    "tSoPBsbIW6XUAcdeKEg7MwmGDog6Ow8GDSo5BMCGySoHBIbRW61UAcaYntaGDhjVBMCGncbNACoIEsbNW6j5ihpdOxqGDgJgSmAHBMCGCgJdQxaGBEg7L2KGz2NdONKSigDP4BQJBsaXnsuGr2NdOxaVs1aGDSoGieZdOg0Gq2JHUQ1TlG",
    "vM9SDcbeyxnO",
    "uMvWzwWGuhvSC2u",
    "iZDKzMzJzG",
    "Bvn0yxj0vMfSDwu",
    "rxHWBg9ZAw9UrgvSyxLuAw1L",
    "ywXVBMC",
    "Dhj1zq",
    "qw52AwXZ",
    "yM9SDa",
    "yxvNx3rODw5Kzxi",
    "vgLHieJHU6D5ierP4BUhDcbrDEg7UsdeKog6Ow8",
    "i2zMzJrKna",
    "BwfUyq",
    "u2XVD1jLC2LZDa",
    "C3bLBgXIBg9JAW",
    "yxvNx3n0zwfSDgG",
    "i2zMyMu1yW",
    "yMfZzunZ",
    "iZHLzJvMzG",
    "D2fYBMLUzW",
    "i2zMoty0mG",
    "x2fZDhjHBa",
    "q3jPDenVBNzLCLjHDgLV",
    "AgvHBfnOAwvSzfbVD2vY",
    "XjdHURD0iepHU41JifnPBMGGtEg7H25OihtHU5nUihtHUQfPiduGz2NdONKGkgldOw4GA8oTBMGGmZiWksWGAog7K2KGtCoHDsbT4BUxAsbNACoIEsbJAg8GyUg6Ow4GDSoGimsr4BUtBMCGBwLUAcb0CM9UzYb2W7LUzY4",
    "tw92zvnWzwvKqw1WugvYu3rHy2S",
    "i2q0nZHMzG",
    "x3jLywXTx2rLyNvMzG",
    "u2f1idaSmYbNACoIEsbR4BQ/DcbU4BUrAsWGA8oPBYaXihtgSog7M25Nimsr4BUly2GGDSoGBYa8yJ5dAgNHU4f1ieTOW7rUzYbhAwfUiftHU60GvM9UzZWVyJ4GkgldOw4GA8oTBMGGntyWksb0CM9UzYa8yJ41lduGz2NdONK8l2i+isbdW7qGBog6RxaGAg/dOg4GDg/dOg4SigpgSog7M3aGmtiLignO4BUjihpHU5eGXjhHU5fPihrO4BUNicGRmtuLiftHU5fJienO4BQHEsKUieJHUQeGz+g7PwmGySoQBIb0CM9UzYbNAEg7RYbJAog7IsbZ4BUrihrOW6PTideWigDPW6j5ihBdOcbO4BUtAsaYnsuGtCoHDsb04BUrAsdeKweH",
    "C2HPzNq",
    "iZDJzJbMzG",
    "zuHHC3rL",
    "B25SAw5Lr29Uzq",
    "BwLZC2LUz1bJDa",
    "AxnqBgf5zxi",
    "tMJHUQ1UideWjsbiW7P0ie3dOxuGvg/dOg4GugJHUQDUlcb0XinUzYb0AmoQBsaZlduLihBHU5TPig3HU5DPideWmcbt4BUPyYbn4BQHBMGGugJdQxaGvgH14BQTDc4",
    "C3rHC2LZ",
    "tUg7KwKGEmoTy2GGBgLUAcbO4BUtBIb2W6bVihtgSog7M25Nimsr4BUly2GGDhjVBMCGmYbNACoIEsWGAmo6DcbnW6f1igXPW6PUihtHU6vJlIbtyxuGmYbNACoIEsbU4BQ/DsbRAmo0BMCGDgHVW6f0ihtHUQDTidy4mcWGBEg7PwmGDgNdQNuGyUg7IYbuCSoZAsbdAmoIBIaXldqGz2NdONKGDSoGig7HU5uGC8oHDcb0AmAWXQfUzYbWAmoPCce",
    "Cg9Z",
    "C3bHD25qCM9Qzwn0AwXL",
    "yxjTzwrvBNrPBa",
    "yw5N",
    "y2njBw11BMvvBNrPBa",
    "iokgKIa",
    "u3vTBw9UzxjcyxjYAwvY",
    "rmo5BMCGXjhgSog7O2mGy+g6OYbRAgKGyUg7IYbRAog7Kw5NignO4BQ/oIb4W7nHig3HU41PiendihBdOcbnAEg7Hw4GtMHP4BUfBsblAog7Kw5NienO4BQ/ihrYB25NiduGz2NdONKSig5O4BQTBIaRnduGu01dsYWGkZm1jsbu4BUryYdeKmoHBMGSicS0mcuGvog7KwmGq2JHUQf5lcaRmZaGr2NdOxaVs1aGDSoGifpdOxqGvgJgSmAHBMCGq2H14BQPBIb0CSoQBIdeKCoYBIdeKCoHBMGH",
    "i2u2owi1ma",
    "Bw9IAwXPDhLiyxn0zq",
    "B25nB2jPBgL0Eq",
    "BMv4DfnOAwvSza",
    "i2zMntjIoa",
    "CMfNvw50AwW",
    "sgvHBhrOqw1W",
    "i2zMnZa5nG",
    "s8oPBYaXihtgSog7M25Nimsr4BUly2GGDSoGBYa8yJ5dAgNHU4f1ieTOW7rUzYbhAwfUifrPBMGGvmo6pc9IpIaOySoHBIbRW61UAca1odaPihrYB25NidXIpJuGz2NdONK8l2i+lcbN4BUnAsbTXRbHihnHBYbIXinUzYbT4BUxAsaXldi1igDPW6j5ihBdOcbIDwzMicSZnsbi4BUtAsbltIWGkZi1jsbttvbul1nnq0SSicSYmcuGsmo6DcbnW6f1ifrqiq",
    "Dw50yxjNzxrHyMXLvw50AwW",
    "whvUzYdeKgNHU4DUieZgSog7M3q",
    "yxjTB3jWzxjSzxzLBa",
    "z2fTzvnVDw5K",
    "iZHJzMy5zq",
    "qxr0ywnRuMvKDwn0Aw9U",
    "kZe4jsbyDxNdQM4Gr2NdOxaVs1aSicSZmcbi4BUtAsbdAgNdQNu",
    "iZHLzMzLyq",
    "C3rLywX0Aa",
    "y29Uy2f0",
    "zg1N",
    "tMJHUQ1UidiWigDPW6fWlIbuXinUzYaYnsuGDog7Lw5NigDPW6fWigpHU5LUzYb0AmoQBs4",
    "tMJHUQ1Uidi1jsbtW6f0ifrOXRdgOw5NienOW60GtEg6Ow5NihBdOcaZnsuGu01dsYbJ4BUzBMCGDgJdQM0UienODxNHU4nUidC1jsbu4BUryYdeKog7MsdeKmoHBMGGy+g7Mw5NihrOW6PTihrOW6bUAcbtW6f0ifrOXRdgOw5NienOW60GtEg6Ow5NlG",
    "u291BcbuzxrOzxi",
    "z2v0",
    "iZq5yZHMzG",
    "q2H1EEg7G24GAmoZysb0B8oGBIbI4BUzifnnufqGDgJdOg5Oifnnq0SGy+g7Mw5NihrOW6PTicH04BUjigZHU4CGmsa6idaSnIKGDSoGihteG25Nide1jsb04BUvBMCGu01dsY4",
    "iZLLzJbMzG",
    "AxnvBNrHCMDLDgfIBgu",
    "AxnczwHPBMq",
    "q2JdUMeGvog7GYbiXRaG4BQIBMG",
    "C3rHCNq",
    "i2qYzMy5yW",
    "ywrKu2HPzwXK",
    "tgNdQM4Gsg/dOg4Gs2NHUR9TifBfQq",
    "i2fKzMy2mq",
    "vmsdBMCGtCoHDsb04BUrAsdeKweGyUg6Sw5NiduWjsb04BUvBMCGtSsdBMCGtmAW4BUJBMCGy+g7P2eGyUg6Ow4U",
    "i2e4zMy5zq",
    "sgfZDgu",
    "Bwf4",
    "u3rHy2TeDxjHDgLVBG",
    "i2zMzMzMzG",
    "zw1WB3DLCMvK",
    "vML0ywXPDhKGvg90zw0",
    "iZy0zJvKmG",
    "twf4uMfUz2u",
    "ugJdOsbw4BUHietdSM5NifrO4BUDAsbhAwfU",
    "sg/dOw4GXjhHU5vPihBHU4SGDhldRsb04BUPyYb0Aog7NwKGDUg7M2KGDmAW4BUBBMCGXjhHU5nUzYbTAw5OigFHUQDUignVBIb0CUg7JYbUAog6PxqHiepHUQmGAgfPig5O4BQTBIbmW6eGq2JHUQ9UigZHU5TUihBdOcaRmZaLiftHU5fJienO4BQHEsb0CM9UzYaZigDPW6j5lG",
    "i2zMoty0ma",
    "kZCWmcbnW6f1lcaRmZGGr2NdOxaVs1aSieJHU5nPie3dOxuGohm",
    "u3rHCNrPBMDbueLMu2vJB25KqxvNBwvUDa",
    "r8oIEsbZW6f0ihrOXRdgOw5NigVHU7KGBSsdBMCGyUg6R24GCMeGmYbO4BUpysb0AEg7Hw4Sig3HU5DPigJHU49HihrP4BUfBIbNW6j5ihtHU5fPimsrysaXjsbnW6f1ihtHU5fPimsrysb0AmoGBMGGC8oHDcb0AmAWXQfUzYbJAhxHUQLUihrOzw8GA2HV4BQJBMCGy8oHy2GGyMf5icG2igDPW6j5igJHU5nPks4",
    "yxvNx2jSB29K",
    "yM9UDxm",
    "kZu1ieJHU5nPieZgSog7M3qSicSXocuGvog7KwmGq2JHUQf5lcblAgNdQM4GtmAW4BUBDa",
    "i2i1ytHMzG",
    "mtuWndi4nu5ZCKPMuW",
    "sgNHUR9UihtHUR8GocuGtCoHDsbOAEg7H24GDog6OwKGXjhHU4mGBMJHUQ1UicSYnsuGsmo6DcbnW6f1ifrVW6bUifbO4BQNBIWGkZiYjsbu4BUryYbdAog6OxKGDSoGicSXookaKZq1ifnnq0SGDhjVBMCGncW1igDPW6j5lG",
    "y2XHBxbuB0XHBMu",
    "C3rLywX0AfvUDgLS",
    "i2m0nJzMzG",
    "i2m0nwnMzG",
    "y2LYy2XL",
    "qvncDwzM",
    "yxvNBwvUDez4",
    "ugJdOxqGC8oZBMCGEhvUzYbRW61JAcdeKEg6QxKGBmo5AsbR4BQ7imsr4BUly2GGCxvHBMGGyUg6Ow4GCMeGEgeGmJGWimsrXQfUihBHU4SGDSoGigFdONKGC8oHDcb0AmAWXQfUzYbWAmoPCc4",
    "kZu1ifnnq0SSicS5mcbttvbulcaRmJiLieJdUNqGtCoHDsWGuMvZzxqGnJaL",
    "i2zModHLoa",
    "ywXPDMu",
    "CMvJyxn0vw50AwW",
    "zgLZCgXHy2u",
    "vhlHU58GBSoQBIblAmo0BMCGvgJHU4mGqUg7IYbdAog7Jw4GtEg7PwmGvgNdQNuGDhjVBMCGmsW4igDPW6j5lcb04BUXimsr4BUzBMCGBmAW4BUBDcbJAmoPBsa2ig5OW6f0ignO4BUBCcbUAg/dOw5Nihf1ysbJW6fJigVHURSGXjhHU4TJAcb4Dw5Nihf1yw5Oig3HU6vJihrPW6P1iq",
    "i2zMnZCZmW",
    "i2zMzdLMnq",
    "i2zMzti5yW",
    "y291BNq",
    "C3rVCMvK",
    "CxvLC3rdB21WBgv0zq",
    "yxvNx3zLBM9T",
    "DgfYz2v0CW",
    "yw5JAg9Yug9Z",
    "i2zMm2i4zq",
    "i2yZyZzMzG",
    "i2q0zMzMnq",
    "i2q0zMnMzG",
    "yxr0ywnR",
    "qurnDwX0AxbSAwvY",
    "tMJHUQ1UidiW4OctodaGu+g7QwmGtEg6Ow5OifbOW6LWifrODEg6RxqGDgHLBYbJ4BQLCcdeKEg7Ms4",
    "BwfYA1n0B3jLza",
    "q2JHU4KGXjhHU4TUAcb04BUnysdeKEg7Msb04BURihHHicHJ4BQJBMGGySoHBYaXldi1igDPW6j5ksWGz2NdOw5NignOW7LTihrPysbXDEg7UsdeKEg6Ow8GySoHBIbRW61UAcaZndaGz8oIEsbZW6f0ihrOXRdgOw5NihbOW6LWigZHU5TUicSGmtaLie3dOxuGDog7KwKGXjfHicGZnsuGu8oHDcbuAmAWXQfUzYbdAhxHUQLUiog7NYb0W6jTkse",
    "i2e4ntvMnW",
    "qSo5BMCGtUg7LsbmXinUzYblW61UAa",
    "iZLJzJvMzG",
    "CM9VDa",
    "i2zMzJLKnG",
    "iZLLzMzLma",
    "i2zMnwqYyq",
    "qUg6R24GDgLHihJdRwnOig1HihbOW6fWihH1ECoQBIbSW61UAcWGvhldS2KGq2JdOM4GDmAW4BUBBMCGXjhHU4TJAcdeKEg6P3uGDgNdQM4GDhldUM5NihbO4BQJAsb0CM9UzYaXldmGz2NdONKGDSoGigFdONKGC8oHDcb0AmAWXQfUzYbWAmoPCc4",
    "CM91BMq",
    "tMJHUQ1Uide1jsbu4BUryYdeKog7MsdeKmoHBMGSideWieDPW6fWihBdOcaXmcblAmoHBMCGugJdQxaGDUg7M2KGBEg7L2KGDmAW4BUBBMCGXjhHU4TJAcb0CM9UzYbWAog6Ow0GDMKGnJaWlG",
    "i2zMn2iZoa",
    "AgvHBa",
    "iZHHzJbMzG",
    "BMv4DeHLywW",
    "y2XLyw5Zzq",
    "BMv4DeDOB3n0rNG",
    "vmsdBMCGmsuGC8oHDcb0AmAWXQfUzYbNW6j5ihjHihBHU5TPig3HU5DPideWiftHU5fJimsq4BUzierPienODxNHU4nUiglHUQfUigpdSYbUAgNHU4f1igJgOw4GBEg7PwmGDgNdQNuU",
    "twfUyvbLCMnLBNreyw1Hz2vqzxjJzw50",
    "C3rVCef1z21LBNrfzMzLy3q",
    "yMfZzuX2Ba",
    "i2zMngyYyq",
    "Aw5JBhvKzxm",
    "ugvYD2f2zurHBwfNzune",
    "kZe4jsbiW7P0ie3dOxuGvfaSicSZnsbttunllcaRmZuLiftHU5fJimsqW6fUAa",
    "s+g7UsbUXinUzYbxig5O4BQTBIb0AmoQBsaXmdaGXjbP4BUdBsbi4BUtAsbl4BU5ie7eG25NlG",
    "kZq1jsbu4BUryYdeKmoHBMGSicSYocbttunllcbuCSoQBIdeKmoYBIdeKmoHBMG",
    "BMvHCMj5",
    "uMfUz2vKuMfUz2vjBMnYzwfZzq",
    "XjddS25NieleG25Nie3HU6vJifrPW6P1",
    "CxvLC3rF",
    "i2zMywq2nG",
    "yxvNx3n3yxa",
    "Bg93sha",
    "tUg7KwKGtEg7H25O",
    "CgfYCNLvBNrPBa",
    "zgvJB3K",
    "BM9tCgXPDa",
    "q2H1EEg7G24GAmoZysboXinUzYbmXRdHU6nUzYb04BURihrYyw5NiglHU4SGDgJdOg5OifnnufqGkdeWie7eG25NieZgSog7O25Nid0Gmsbttvbuksb2W6aGDmsdBMCGmtuLihtHU5vUzYbttvbulG",
    "AxnnAw5PB24",
    "rog7Sw5NihBdSM0Gz2NdSYbIW6fUigVdRw5OidmZmcb0CM9UzYaZlduGz2NdONKG4OcuigXPW6PUihtHU6vJihtHUQfVieZdOsbdAog6R24Gy2HVimsr4BUtBMCGBwLUAcb2W6aGkZmWjsbu4BUryYdeKmoHBMGSicSYnsuGvog7KwmGq2JHUQf5igTOAsdeKEg7Qw5NihrYB25NihBdSM0U",
    "i2zMownLnG",
    "Dgv0AgvYvgfYz2v0",
    "C3rHDhnpzG",
    "twLUAw9Utw9K",
    "yxvNx2zPCMu",
    "CgXHEwvYvw5PDa",
    "kZqWifnnq0SSicSXocbtW6f0ieZHU7fJlcaRmtaLifrY4BQJBq",
    "vhlHU58GBSoQBIbc4BQLDcbu4BUTicHTAEg7Hw4GBMHP4BUfBsbT4BUnAsbZW6f0ihrOXRdgOw5Nksb0CM9UzYaYlduGz2NdONKGA8oOBsaRmZuLiftHU5fJienO4BQHEsWGkZm1jsbu4BUryYdeKmoHBMGUieTOAsbO4BQ/DcWGA2NHUR9TihrOW6fUAcbNACoHBMCGEhxHU5fUzYbIW6fUigVdRw5Oidm4mcbXDwfUAcbI4BQHBIbNW6j5ihpdOxqGDgJgSmAHBMCGCgJdQxaGBog7M24H",
  ];
  _0x6c9279_0x2b12 = function () {
    return _0x39fd46;
  };
  return _0x6c9279_0x2b12();
}
function _0x6c9279_0x3453(_0x322fc4, _0x264a17) {
  _0x322fc4 = _0x322fc4 - (0xb42 + 0x391 * -0x2 + -0x1 * 0x3a9);
  const _0x1a5d57 = _0x6c9279_0x2b12();
  let _0x4903c5 = _0x1a5d57[_0x322fc4];
  if (_0x6c9279_0x3453["fMJCBb"] === undefined) {
    var _0x28831e = function (_0x339808) {
      const _0x195db4 =
        "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=";
      let _0x32a6c5 = "",
        _0x14fa29 = "";
      for (
        let _0x4c29db = -0x256 + -0xa30 + -0x2 * -0x643,
          _0x5b68da,
          _0x3704da,
          _0x152597 = -0x1780 + -0x948 + -0x419 * -0x8;
        (_0x3704da = _0x339808["charAt"](_0x152597++));
        ~_0x3704da &&
        ((_0x5b68da =
          _0x4c29db % (0x12f * 0xa + -0x143 * 0x1e + -0x44 * -0x62)
            ? _0x5b68da * (0xa55 + 0x4cf * 0x2 + -0x13b3) + _0x3704da
            : _0x3704da),
        _0x4c29db++ % (-0x1 * 0xdf3 + 0x964 + 0x493))
          ? (_0x32a6c5 += String["fromCharCode"](
              (-0x7bc + 0x1df0 + 0x1 * -0x1535) &
                (_0x5b68da >>
                  ((-(0x1eeb + 0x8d * -0x2f + -0x506 * 0x1) * _0x4c29db) &
                    (0x187 * -0xb + 0x176e + -0x59 * 0x13))),
            ))
          : -0x14dc + 0x2 * 0x5c9 + 0x94a
      ) {
        _0x3704da = _0x195db4["indexOf"](_0x3704da);
      }
      for (
        let _0x1b2cbc = -0xa4b + -0x1 * -0xbb7 + -0x16c,
          _0x164327 = _0x32a6c5["length"];
        _0x1b2cbc < _0x164327;
        _0x1b2cbc++
      ) {
        _0x14fa29 +=
          "%" +
          ("00" +
            _0x32a6c5["charCodeAt"](_0x1b2cbc)["toString"](
              -0xb77 + -0x19cc * -0x1 + -0x119 * 0xd,
            ))["slice"](-(-0x999 + -0x1819 * 0x1 + 0x21b4));
      }
      return decodeURIComponent(_0x14fa29);
    };
    ((_0x6c9279_0x3453["yRkeLA"] = _0x28831e),
      (_0x6c9279_0x3453["egXLiG"] = {}),
      (_0x6c9279_0x3453["fMJCBb"] = !![]));
  }
  const _0x353396 = _0x1a5d57[0x147a + 0x1a67 + -0x2ee1];
  _0x6c9279_0x3453["oppHok"] !== _0x353396 &&
    ((_0x6c9279_0x3453["egXLiG"] = {}),
    (_0x6c9279_0x3453["oppHok"] = _0x353396));
  const _0x444c17 = _0x6c9279_0x3453["egXLiG"][_0x322fc4];
  return (
    _0x444c17 === undefined
      ? ((_0x4903c5 = _0x6c9279_0x3453["yRkeLA"](_0x4903c5)),
        (_0x6c9279_0x3453["egXLiG"][_0x322fc4] = _0x4903c5))
      : (_0x4903c5 = _0x444c17),
    _0x4903c5
  );
}
function drawSwordScale(_0x276eae) {
  return (
    0x1220 +
    -0x1867 +
    0x648 +
    Math["max"](
      0x1928 + 0x903 * -0x1 + -0x1025,
      Math["min"](
        -0x1e09 + 0xaf * 0x5 + 0x1a9f,
        (_0x276eae - (0x3ee + 0x11b2 + -0x13ac)) /
          (0xb3b + -0x36e * -0x3 + -0x14ef),
      ),
    ) *
      (0x6be + 0x1a9e + -0x215c + 0.35)
  );
}
function questSyncBuff(
  _0x47a25c,
  _0x2aedbc,
  _0x1758dd,
  _0x152f47,
  _0x116d5c,
  _0x5db551,
) {
  const _0x1aff3b = _0x6c9279_0x22c752,
    _0x2e45f2 = Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](
      _0x47a25c,
      _0x2aedbc,
    );
  ((_0x2e45f2["questGoal"] = _0x152f47), (_0x2e45f2["#ff5c8a"] = _0x116d5c));
  const _0x37e847 = "fix" + _0x2aedbc["id"],
    _0x551d1c = Math["kind"](_0x152f47, Math["Bùng Nổ Lăng Kính"](_0x1758dd)),
    _0x37e943 = _0x5db551
      ? "untargetableUntil"["#ffd080"](_0x116d5c)
      : "#8effea"
          ["#ffd080"](_0x551d1c, "/")
          ["concat"](_0x152f47, "clonePos")
          ["concat"](_0x116d5c),
    _0xc17f3d = {
      id: _0x37e847,
      dur: 0x1869f,
      stack: _0x5db551 ? -0x1d9a + 0x4 * 0x160 + 0x181b : _0x551d1c,
      fromAugment: !![],
      icon: _0x2aedbc["ang"],
      title: _0x2aedbc["augmentVisual"],
      desc: _0x37e943,
    };
  if (_0x47a25c === Game["st"]) {
    ((_0x47a25c["phys"] = _0x47a25c["phys"]["grantStealth"](
      (_0x5d2558) => _0x5d2558["id"] !== _0x37e847,
    )),
      (_0xc17f3d["kills"] = Game["time"]),
      (_0xc17f3d["disabledUntil"] = Game["time"] + _0xc17f3d["dur"]),
      _0x47a25c["buffs"]["alive"](_0xc17f3d));
    if (
      window[
        "Hóa khổng lồ, tăng 35% Máu tối đa và 15% Sức Mạnh Thích Ứng (SMCK hoặc SMPT)."
      ]
    )
      HUD["ult"] = !![];
  } else
    ((_0x47a25c["phys"] = _0x47a25c["buffs"]["filter"](
      (_0x471cf3) => _0x471cf3["id"] !== _0x37e847,
    )),
      _0x47a25c["phys"]["alive"]({
        ..._0xc17f3d,
        start: Game["#ffffff"],
        end: Game["#ffffff"] + _0xc17f3d["hpregenPct"],
      }));
}
function questAdvance(
  _0x32edd4,
  _0x1bce9d,
  _0x55d1e0,
  _0x586ad5,
  _0x261ef3,
  _0x4ce749,
) {
  const _0x1cb099 = _0x6c9279_0x22c752,
    _0x5f59b4 = Mayhem["effectState"](_0x32edd4, _0x1bce9d);
  if (
    _0x5f59b4["+28 Hồi Lướt, +10% Tốc Chạy"] ||
    _0x55d1e0 <= -0x1106 + 0x1 * 0xb6d + -0x1 * -0x599
  )
    return ![];
  _0x5f59b4["#78ffd6"] =
    (_0x5f59b4["questProgress"] || 0x1 * 0xf26 + -0x10b * -0xb + -0x1a9f) +
    _0x55d1e0;
  if (_0x5f59b4["#78ffd6"] >= _0x586ad5) {
    ((_0x5f59b4["#78ffd6"] = _0x586ad5),
      (_0x5f59b4["+28 Hồi Lướt, +10% Tốc Chạy"] = !![]),
      questSyncBuff(
        _0x32edd4,
        _0x1bce9d,
        _0x586ad5,
        _0x586ad5,
        _0x261ef3,
        !![],
      ));
    if (_0x4ce749) _0x4ce749(_0x5f59b4);
    Mayhem["#eec2ff"](_0x32edd4);
    if (!_0x32edd4["+65 SMCK, +25% Xuyên Giáp, +9% ST Chuẩn"])
      Mayhem["RangedRangeIncrease"](
        _0x32edd4,
        _0x1bce9d,
        "BonusLifesteal",
        _0x32edd4["pos"],
        -0x2f3 * -0xa + -0xb * 0x18b + -0xbbd,
      );
    return (
      _0x32edd4 === Game["st"] &&
        (window["Chat"]?.["sys"](
          "★\x20Hoàn\x20thành\x20nhiệm\x20vụ\x20["
            ["#ffd080"](_0x1bce9d["augmentVisual"], "]:\x20")
            ["concat"](_0x261ef3),
        ),
        window["Sfx"]?.[
          "Khi tung kỹ năng, hoàn trả hồi chiêu của một kỹ năng ngẫu nhiên khác đang hồi bằng 30% hồi chiêu kỹ năng vừa dùng."
        ]("readyAt")),
      !![]
    );
  }
  const _0x27767d =
      _0x5f59b4["StackDuration"] ?? -(0x1 * -0x2500 + 0x261a + -0x119),
    _0x51e6e9 = Math["Bùng Nổ Lăng Kính"](_0x5f59b4["#78ffd6"]);
  return (
    _0x51e6e9 !== _0x27767d &&
      ((_0x5f59b4["questShown"] = _0x51e6e9),
      questSyncBuff(
        _0x32edd4,
        _0x1bce9d,
        _0x5f59b4["questProgress"],
        _0x586ad5,
        _0x261ef3,
        ![],
      )),
    ![]
  );
}
function questDone(_0x4604a1, _0x1992c6) {
  const _0x444e2c = _0x6c9279_0x22c752;
  return Boolean(
    Mayhem["+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng"](_0x4604a1, _0x1992c6)[
      "+28 Hồi Lướt, +10% Tốc Chạy"
    ],
  );
}
function grantAnvil(_0x16f1f6, _0x5148a0) {
  const _0x8d21a9 = _0x6c9279_0x22c752;
  if (!_0x16f1f6) return;
  ((_0x16f1f6["resource"] ||= []), _0x16f1f6["resource"]["alive"](_0x5148a0));
  if (
    _0x16f1f6["Kỹ năng W nhận thêm 100 Điểm Hồi Kỹ Năng."] &&
    !_0x16f1f6["#7dffcf"]
  ) {
    if (window["+90 Hồi Lướt, +24% Tốc Chạy, Sét Lướt"]?.["bolt"])
      Anvils["bolt"](_0x16f1f6);
  } else _0x16f1f6 === Game["st"] && window["HUD"] && (HUD["ult"] = !![]);
}
function delayedBlast(
  _0x3495a3,
  _0xb300cf,
  _0x97634a,
  _0x3d4aeb,
  _0x3aec93,
  _0x82d09c,
  _0x11759a,
  _0x32f052 = "magic",
  _0x238b59 = null,
) {
  const _0x4bc161 = _0x6c9279_0x22c752;
  (window["World"]?.["#ffc970"]({
    type: "play",
    phase: "mpregenPct",
    x: _0xb300cf["x"],
    y: _0xb300cf["y"],
    r: _0x97634a,
    dur: _0x3d4aeb,
    color: _0x3aec93,
  }),
    Mayhem["mStartValue"](_0x3495a3, _0x3d4aeb, (_0x334652) => {
      const _0x472fca = _0x4bc161,
        _0x5d5863 = Mayhem["unitOf"](_0x3495a3, _0x334652),
        _0x4580af = Mayhem["statsOf"](_0x3495a3);
      if (!_0x5d5863 || !_0x4580af) return;
      const _0x506012 = _0x11759a(_0x4580af, _0x5d5863);
      _0x334652["#ffc970"]({
        type: "ult",
        phase: "+55 Hồi Lướt, +18% Tốc Chạy, Khiên Lướt",
        x: _0xb300cf["x"],
        y: _0xb300cf["y"],
        r: _0x97634a,
        dur: 0.5,
        color: _0x82d09c,
      });
      let _0x439604 = 0xa20 + 0x6ff + 0x5b5 * -0x3;
      for (const _0x1c7c98 of _0x334652["armorperlevel"](_0x5d5863["team"])) {
        _0x1c7c98["Bất Khả Kháng Cự"] &&
          Mayhem["#ff9640"](_0x5d5863, _0x1c7c98) &&
          dist(_0x1c7c98, _0xb300cf) <=
            _0x97634a + (_0x1c7c98["r"] || -0x26d * 0xa + -0x1c03 + 0x3445) &&
          (_0x334652[
            "Kéo 1 tướng địch vào <b>Chiều Không Gian Tinh Tú</b> (bán kính 580) trong <b>5 giây</b>, gọi mưa sao băng mỗi 1,25 giây và buff +35 Hồi KN, +25% SMPT/SMCK, +20% Hút Máu TP!"
          ](_0x5d5863, _0x1c7c98, _0x506012, _0x32f052, ![], !![], {
            augment: !![],
            onHit: ![],
          }),
          _0x439604++);
      }
      if (_0x238b59) _0x238b59(_0x439604, _0x4580af, _0x5d5863, _0x334652);
    }));
}
function spellClampPoint(_0x288a43, _0x435e17, _0x48ce15) {
  const _0xdee8c7 = _0x6c9279_0x22c752,
    _0x1482cb = (_0x435e17?.["x"] ?? _0x288a43["x"]) - _0x288a43["x"],
    _0x95b51 = (_0x435e17?.["y"] ?? _0x288a43["y"]) - _0x288a43["y"],
    _0x56979f = Math["aug_thunder"](_0x1482cb, _0x95b51),
    _0x507d7e = Math["kind"](_0x48ce15, _0x56979f),
    _0x144377 =
      _0x56979f > 0x22 * 0x92 + 0x1bb * -0xb + -0xf * 0x6
        ? {
            x: _0x288a43["x"] + (_0x1482cb / _0x56979f) * _0x507d7e,
            y: _0x288a43["y"] + (_0x95b51 / _0x56979f) * _0x507d7e,
          }
        : { x: _0x288a43["x"], y: _0x288a43["y"] };
  return Mode["clampToLane"](_0x144377);
}
function spellBlink(
  _0x82c18b,
  _0x13969a,
  _0x4e6743,
  _0x2a66be,
  _0x3c513f = _0x6c9279_0x22c752(0x82),
) {
  const _0x4cd34c = _0x6c9279_0x22c752,
    _0x8e7872 = {
      x: _0x82c18b[
        "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
      ]["x"],
      y: _0x82c18b[
        "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
      ]["y"],
    },
    _0x3f8105 = Mayhem["fortified"](_0x82c18b, _0x2a66be),
    _0x5ec883 = spellClampPoint(_0x8e7872, _0x13969a, _0x4e6743);
  if (_0x3f8105) Mayhem["shield"](_0x3f8105, _0x5ec883);
  return (
    _0x2a66be?.["#ffc970"]({
      type: "play",
      phase: "MSToASConversion",
      x: _0x8e7872["x"],
      y: _0x8e7872["y"],
      r: 0x5f,
      dur: 0.35,
      color: _0x3c513f,
    }),
    (_0x82c18b[
      "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
    ]["x"] = _0x5ec883["x"]),
    (_0x82c18b[
      "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
    ]["y"] = _0x5ec883["y"]),
    dist(
      _0x8e7872,
      _0x82c18b[
        "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
      ],
    ) >
      0x2058 + 0x1d40 + -0x3d96 &&
      ((_0x82c18b["facing"] = Math["BuffDuration"](
        _0x82c18b[
          "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
        ]["y"] - _0x8e7872["y"],
        _0x82c18b[
          "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
        ]["x"] - _0x8e7872["x"],
      )),
      _0x82c18b === Game["st"]
        ? (_0x2a66be?.["Nhận 50 Điểm Hồi Chiêu Cuối."]?.["hpMult"]?.(_0x8e7872),
          (_0x82c18b["dest"] = null))
        : ((_0x82c18b["#70e8ff"] = null), (_0x82c18b["forceRange"] = null)),
      Mayhem["#80f5ff"](_0x82c18b, _0x8e7872, _0x82c18b["pos"])),
    _0x2a66be?.["#ffc970"]({
      type: "circle",
      phase: "MaxHealthShield",
      x: _0x82c18b[
        "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
      ]["x"],
      y: _0x82c18b[
        "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
      ]["y"],
      r: 0x69,
      dur: 0.38,
      color: _0x3c513f,
    }),
    {
      x: _0x82c18b["pos"]["x"],
      y: _0x82c18b[
        "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
      ]["y"],
    }
  );
}
function spellTargetEnemy(
  _0x2bbfb1,
  _0xa5bbae,
  _0x21a8b1,
  _0x2d5cb5 = window[_0x6c9279_0x22c752(0x372)],
) {
  const _0x8c98e0 = _0x6c9279_0x22c752;
  if (!_0x2bbfb1 || !_0x2d5cb5) return null;
  const _0x1a2172 = _0x2d5cb5["armorperlevel"](_0x2bbfb1["team"])[
    "grantStealth"
  ](
    (_0x4ff945) =>
      _0x4ff945["Bất Khả Kháng Cự"] &&
      _0x4ff945["isChamp"] &&
      !Mayhem[
        "Kích hoạt Hào Quang Thái Dương bám theo thân tướng trong 5 giây (bán kính 320), thiêu đốt kẻ địch mỗi giây, tăng +35 Giáp/KP và nổ lớn khi kết thúc!"
      ](_0x4ff945) &&
      Mayhem["sameRealm"](_0x2bbfb1, _0x4ff945) &&
      _0x2d5cb5["deceiveUntil"](_0x4ff945, _0x2bbfb1["team"]) &&
      dist(_0x2bbfb1, _0x4ff945) <=
        _0x21a8b1 + (_0x4ff945["r"] || -0x3a9 * -0x1 + -0x1f5f + 0x1 * 0x1bb6),
  );
  if (!_0x1a2172["nextAt"]) return null;
  const _0x3c27f3 = _0xa5bbae || _0x2bbfb1;
  return (
    _0x1a2172["#b5f8ff"](
      (_0x425a99, _0x477930) =>
        dist(_0x425a99, _0x3c27f3) - dist(_0x477930, _0x3c27f3),
    ),
    _0x1a2172[-0x701 + 0xa * 0xbe + -0x6b]
  );
}
function spellTargetAlly(_0xd32a06, _0x5f263e, _0x1cb966) {
  const _0x314ddf = _0x6c9279_0x22c752;
  if (!_0xd32a06 || !window["basic"]) return null;
  const _0x400bd2 = Bots["BaseCritChance"](_0xd32a06["team"])["grantStealth"](
    (_0x251e42) =>
      _0x251e42 !== _0xd32a06 &&
      _0x251e42["Bất Khả Kháng Cự"] &&
      !_0x251e42["defensive"] &&
      !Mayhem[
        "Kích hoạt Hào Quang Thái Dương bám theo thân tướng trong 5 giây (bán kính 320), thiêu đốt kẻ địch mỗi giây, tăng +35 Giáp/KP và nổ lớn khi kết thúc!"
      ](_0x251e42) &&
      Mayhem["#ff9640"](_0xd32a06, _0x251e42) &&
      dist(_0xd32a06, _0x251e42) <= _0x1cb966,
  );
  if (!_0x400bd2["length"]) return null;
  const _0x1ab9dc = _0x5f263e || _0xd32a06;
  return (
    _0x400bd2["#b5f8ff"](
      (_0xdc5359, _0x17bd87) =>
        dist(_0xdc5359, _0x1ab9dc) - dist(_0x17bd87, _0x1ab9dc),
    ),
    _0x400bd2[-0x254e + 0xaf1 + -0x11 * -0x18d]
  );
}
function spellLineHits(
  _0x211df9,
  _0x2b53a7,
  _0x1a796e,
  _0x100ef4,
  _0x38be80,
  _0x25b797 = window[_0x6c9279_0x22c752(0x372)],
) {
  const _0x5d6f29 = _0x6c9279_0x22c752;
  if (!_0x211df9 || !_0x25b797) return [];
  const _0x5807e5 = Math["reward"](_0x1a796e),
    _0x18cc79 = Math["Nhận 20–80 Sức Mạnh Phép Thuật theo cấp độ."](_0x1a796e),
    _0x5974f7 = [];
  for (const _0x4a617e of _0x25b797["hitList"](_0x211df9["lastTarget"])) {
    if (
      !_0x4a617e["alive"] ||
      Mayhem[
        "Kích hoạt Hào Quang Thái Dương bám theo thân tướng trong 5 giây (bán kính 320), thiêu đốt kẻ địch mỗi giây, tăng +35 Giáp/KP và nổ lớn khi kết thúc!"
      ](_0x4a617e) ||
      !Mayhem["sameRealm"](_0x211df9, _0x4a617e)
    )
      continue;
    const _0x2063ad = _0x4a617e["x"] - _0x2b53a7["x"],
      _0x5a859d = _0x4a617e["y"] - _0x2b53a7["y"],
      _0x57c2cf = _0x2063ad * _0x5807e5 + _0x5a859d * _0x18cc79,
      _0xa0509a = Math["abs"](-_0x2063ad * _0x18cc79 + _0x5a859d * _0x5807e5);
    _0x57c2cf >= -(-0x19 * 0x16c + -0x1 * 0x1831 + 0x3bd1 * 0x1) &&
      _0x57c2cf <=
        _0x100ef4 +
          (_0x4a617e["r"] || -0x2 * 0x2ac + -0xb * -0x7c + -0x2 * -0x2) &&
      _0xa0509a <= _0x38be80 + (_0x4a617e["r"] || 0x1f4f + 0xcd8 + -0x2c27) &&
      _0x5974f7["alive"]({ u: _0x4a617e, along: _0x57c2cf });
  }
  return (
    _0x5974f7["#b5f8ff"](
      (_0x367c3d, _0x1fd47a) => _0x367c3d["impact"] - _0x1fd47a["impact"],
    ),
    _0x5974f7["bonusAD"]((_0x367e28) => _0x367e28["u"])
  );
}
function spellSmoothPull(
  _0xe7b68b,
  _0x2ef06b,
  _0x3e7174,
  _0x245e83 = window["World"],
  _0x4014d5 = 0x576 + 0xa6 * 0x11 + -0x107c + 0.22,
) {
  const _0x48e090 = _0x6c9279_0x22c752;
  if (
    !_0xe7b68b?.["Bất Khả Kháng Cự"] ||
    _0xe7b68b["dealDamage"] ||
    _0xe7b68b["Shadow Decoy"] ||
    Mayhem["isImmuneCC"](_0xe7b68b)
  )
    return ![];
  const _0x3c3f91 = Mayhem["stateOf"](_0xe7b68b);
  if (
    !_0x3c3f91?.[
      "Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!"
    ]
  )
    return ![];
  const _0x4e18de = Mode["Bounty Mark"](
    Nav["ready"]
      ? Nav["PercentMaxHPDamage"](
          { x: _0x2ef06b, y: _0x3e7174 },
          0x13aa + 0x8 * 0x2dc + -0x152b * 0x2,
        )
      : { x: _0x2ef06b, y: _0x3e7174 },
  );
  return (
    Mayhem["shield"](_0xe7b68b, _0x4e18de),
    Mayhem["startMotion"](_0x3c3f91, {
      to: _0x4e18de,
      dur: _0x4014d5,
      kind: "pull",
      keepFacing: !![],
      triggerMobility: ![],
      lock: !![],
    }),
    !![]
  );
}
