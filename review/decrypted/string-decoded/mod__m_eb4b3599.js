const _0xc7bf58_0x1f3495 = _0xc7bf58_0x2bd7;
(function (_0x2d6787, _0x3fe2f9) {
  const _0x37b684 = _0xc7bf58_0x2bd7,
    _0xfffccd = _0x2d6787();
  while (!![]) {
    try {
      const _0x143d04 =
        parseInt("cannon-rest") / (-0x149d + 0xb * -0x325 + -0x7 * -0x7e3) +
        (-parseInt("Bốn mạng, lấy công trình được rồi.") /
          (-0x1c55 + -0xf6 * -0x2 + 0x1a6b)) *
          (parseInt("opening") / (0x1 * -0x1a17 + -0x5 * -0x10b + 0x14e3)) +
        -parseInt("pokeCandidate") / (-0x3d * 0x82 + 0x6 * 0x389 + 0x9c8) +
        parseInt("flowShield") / (0x1a0c + 0xede + 0x227 * -0x13) +
        (-parseInt("dead") / (-0x1 * 0x255e + -0x5ed + 0x1 * 0x2b51)) *
          (parseInt("Poppy") / (0x1b10 + -0x1c7b + 0x172)) +
        -parseInt("push") / (0x27 * -0x86 + -0x1 * -0x1f2 + 0x40 * 0x4a) +
        parseInt("wallPinMargin") / (0x8 * -0xab + 0x429 + -0xd * -0x18);
      if (_0x143d04 === _0x3fe2f9) break;
      else _0xfffccd["push"](_0xfffccd["shift"]());
    } catch (_0xafb042) {
      _0xfffccd["push"](_0xfffccd["shift"]());
    }
  }
})(_0xc7bf58_0x3008, -0x1 * -0x3c2a6 + 0x306d8 + -0x8 * 0x6503);
import { Nav } from "@m/60db7f9e";
import { Lane, MINION_CFG } from "@m/34292549";
import { CANNON_RADIUS } from "@m/cefff1d3";
import { SUMMONER_RANGE } from "@m/743cbb58";
import { YasuoCombos } from "@m/95053488";
import { RivalCombat, roleOf } from "@m/f89a76ee";
import { RivalDefense } from "@m/411630fb";
import { chooseAugment as _0xc7bf58_0x99961a } from "@m/63032595";
const PAD = 0x182f + 0x7b * 0x31 + -0x1 * 0x2f86;
export const CFG = {
  DEBUG_AI: ![],
  difficultyScale: {
    easy: { react: 2.6, acc: 0.84, aggr: 0.76, retreat: 1.35, dive: 0.45 },
    normal: { react: 1.75, acc: 0.92, aggr: 0.88, retreat: 1.15, dive: 0.7 },
    hard: { react: 1.25, acc: 0.97, aggr: 0.95, retreat: 1.05, dive: 0.88 },
    challenger: { react: 0x1, acc: 0x1, aggr: 0x1, retreat: 0x1, dive: 0x1 },
  },
  response: { react: 0.04, acc: 0.99, aggr: 0.88, retreat: 0.2, dive: 0.36 },
  otherResponse: {
    react: 0.09,
    acc: 0.96,
    aggr: 0.82,
    retreat: 0.24,
    dive: 0.28,
  },
  watchClamp: { min: 0.4, max: 0.65, scale: 0.55 },
  recovery: {
    relicMargin: 0x28a,
    healthFloor: 0.27,
    threatThreshold: 0.29,
    dashThreatRange: 0x1fe,
  },
  commit: {
    minHp: 0.38,
    minHpCarryTrade: 0.22,
    goldTradeThreshold: 0xc80,
    wallCaution: 0.09,
    noEscapeCaution: 0.06,
    requireOpeningEdge: 0.09,
    baseEdge: -(0x1 * 0x25 + 0x2 * 0x127d + 0x11 * -0x22f + 0.045),
  },
  ult: {
    clutchHp: 0.25,
    minRemaining: 0.08,
    multiHpFloor: 0.32,
    lateItemsThreshold: 0x3,
  },
  execute: { margin: 1.03, flashHpFloor: 0.48, expiringShieldWait: 0.22 },
  relic: {
    stageHp: 0.75,
    deepDenyMinHp: 0.3,
    protectedRange: 0x1e0,
    standardRange: 0x27b,
  },
  wallPinMargin: 0x82,
};
function _0xc7bf58_0x3008() {
  const _0x59b726 = [
    "vMf5BMu",
    "tEg7MxqGBMJHU4TWigZdOcdeKEg7PY4",
    "EwfZDw8TC3bSAxqTzMfYBq",
    "C2fMzuvUz2fNzuXHBMrPBMC",
    "ywnJ",
    "C2LU",
    "BgLUzvrV",
    "B25SAw5Lswq",
    "BgfZDfn1CNzPDM9Y",
    "zhvYyxrPB24",
    "yxbWCM9Hy2G",
    "zMf0ywXtyxzL",
    "C3bSAxqTyw5NBgu",
    "Bgf0zuL0zw1ZvgHYzxnOB2XK",
    "AgfZ",
    "zgvMzw5Zzq",
    "ChvUAxnOvw50AwW",
    "tmo1AsbUW6b5igJHU6nWihbOysbSXRdHU5T0ihf1ysbSW61UAcdeKEg6PxKU",
    "i2u2zJvMzG",
    "DgD0",
    "Bgf0zq",
    "BxnsyxrPBW",
    "zMLYC3rdB2XSAxnPB24",
    "DhjHzgvnB3zL",
    "BgfUzgLUz0HLywX0Aa",
    "A2LSBa",
    "CM9VDfvUDgLS",
    "q2JHU50GXjhHU6n0igZdRw5OlG",
    "C2f2zq",
    "Ctnsyw5Nzq",
    "C3LUy1bVC2L0Aw9U",
    "CMfUz2u",
    "z29SzfrYywrLvgHYzxnOB2XK",
    "C3rHC2LZlxb1BMLZAa",
    "A2L0",
    "vmAW4BUDBMCGr2NdSYdeKEg7OsdeKCAW4BUJyYbJAgNdQNuGXjhdSY4GXjdHUQL5ihrP4BQ/Cce",
    "i2e3ogjMyq",
    "yMfZAwm",
    "AxnnAw5PB24",
    "CML2ywXtDhLSzq",
    "Aw50zw50",
    "BM9fC2nHCgvdyxv0Aw9U",
    "DhjPCgXL",
    "ntu4nM5lu2L0Cq",
    "DhjHzgvfEgL0",
    "zgfZAfrVD2fYza",
    "y2fUBM9UvxnLza",
    "zMXVD0jYB2TLBKf0",
    "CMvZzxj2zuv4Axq",
    "C2HPzwXKvg90ywW",
    "C3bHD25qCM9Qzwn0AwXL",
    "zgfZAevUza",
    "DwX0",
    "BwfW",
    "r+g6T3aG4BUFigDP4BUVysbJ4BQNDs4",
    "C29Tzq",
    "u3vTBw9UzxjgBgfZAa",
    "DMLZAwjSzvrV",
    "ywn0AxzLq2fZDa",
    "C3bLzwq",
    "ywjZ",
    "EwfZDw9dB21IBW",
    "ChjVyMuTyNvPBgqTCq",
    "y2HHBgXLBMDLCG",
    "yxnZzxnZuMLZAW",
    "y29TzwjHy2S",
    "CMvJzw50BhLdyxn0",
    "mZa0nG",
    "EM9Uzs1Jyw5UB24",
    "EwfZDw8TyNvPBgqTCq",
    "vUg7Q2eGXjhHU6CGBEg7MxqGXjhdSM4GXjhdOw5OigDP4BUVysbOywKGBog6P24GBmAW4BUBDc4",
    "AxndAgfTCa",
    "CMLZAW",
    "zMLSDgvY",
    "C2fTzvjLywXT",
    "zgfTywDLqM9UDxm",
    "B3rOzxjszxnWB25Zzq",
    "B25gyxrHBfnHDMu",
    "zMXVB3i",
    "zMXHC2HiCezSB29Y",
    "Cg9PBNrdBgLJA1jHBMDL",
    "D2fSA1nLz21LBNq",
    "Ag9Tzq",
    "mZaWnG",
    "zxHWB3nLzfvUDgLS",
    "C2XVD1vUDgLS",
    "zxzLCNK",
    "D2fSBhm",
    "C2LKzq",
    "ChjVDgvJDgvKuMfUz2u",
    "y2f1DgLVDxm",
    "zw5HyMXLza",
    "Dw50AwW",
    "AxnqBgf5zxi",
    "yNjPzgDLv2fSBenSzwfYyw5Jzq",
    "Bwf4sha",
    "y2HLy2STyNj1C2G",
    "Cg9PBNq",
    "BhzS",
    "Cvn0ywnRvw50AwW",
    "zMLSBfrLEhq",
    "Cg9ZDc1XlxnWywnL",
    "CMvHzhLbDa",
    "C3bSAxrhzw9TzxrYEq",
    "C3rYB2TL",
    "zgL2zq",
    "Dg93zxi",
    "y29TBwL0",
    "C2fMzvjLDhjLyxrqyxrO",
    "zMXHC2HszwfKEq",
    "qUg6Ow4GyUg6R3qGXjhdUM5NigZdUMmGBCoSBMGGAog6V3qGXjhgSog7Nw5NigZgSog7M3qU",
    "EwfZDw8TzMLUAxnO",
    "qUg6Ow4Gz2NHU68Gy+g6P3uGAog7MsbUAmoPlcbTW6XUAcb24BURysbNAmoPihnOB3aU",
    "r+g7OsdeKCAW4BUJyYbNAwfVihrYyw5OihlHU5nPlIbm4BQLEsbJW7rUzYb0CSoSBMGGDhlgSog7M2mH",
    "CMvKDwnL",
    "C25VD2jHBgWTzxeZ",
    "Dg93zxiTy291BNrLCG",
    "qUg6Ow4GzMfYBsbI4BQJBMCGXjhHUR9TihpHU5eGBMHHBMGGDgJHUQ10lG",
    "Dg93zxjdB3vUDgvY",
    "XjdHU5vPimsrXRdHU6nJigZdTwKGAog7O3aGDUg7M2KGBMJHU4TWimsrW6fUAcbOXQfUlG",
    "BwvLDc13yxzL",
    "D2fPDa",
    "CKrHBwfNzq",
    "D2f0y2G",
    "ChjLC3n1CMvbBMDSzq",
    "C3rHz2viCa",
    "D2f0y2HdBgfTCa",
    "D2LUzW",
    "DgHYzwf0CW",
    "ywLYyMXHzgu",
    "ywn0AxzLrvn0ywnRCW",
    "ywn0AxzLu3bLBgXgB3jtBg90",
    "CMvJB3zLCNK",
    "twfYA3nTyw4",
    "q+g6O20GXQfUihrY4BULigldQM4GyUg6Ow4SignODxNHUR9UihBHU4eGC2HVCcbUAgfUAcb0Aog6RxqU",
    "mtu2nJGXmhj2Eff0Eq",
    "B2jZzxj2zwq",
    "D2LUzhvW",
    "B3bLBMLUz0rVBMu",
    "r8oZyYdeKCoZigJHURLWigZHUQ9TlcbUW6KGC2fVigVHU4TWigZHU5fJlG",
    "C2LNBG",
    "y2HHBxbPB25iAxrbDa",
    "z2v0",
    "yxrHBJi",
    "zMLSBfn0EwXL",
    "Cvn0ywnRCW",
    "y2HHBxbZt2y",
    "AgL0qxq",
    "E25HBwv9lcbS4BQNBIbUW6b5ig3dRg5OigDP4BUVimsrXRdHU51UzYbYW7P0lG",
    "y2fUBM9UlxjLC3q",
    "yM90q2fUBM9U",
    "ChjVyMvpChbVBMvUDa",
    "CMfKAxvZ",
    "yMvMB3jL",
    "CK1VDgLVBG",
    "mZa3mG",
    "BgfUzvbYB2O",
    "CKj1zMzvBNrPBa",
    "q+g7QsbNAEg7RYbOywKGz8oZyYbRAmoHyYbUAgf1lcbTW6XUAcbZ4BQ9igTOW7mGDSoGBYbOXQfUlG",
    "CML2ywXhCMvLDgvK",
    "y2fUy2vSqMfZAwnbDhrHy2S",
    "zg91yMXL",
    "y291BNrLCLjLBwfPBMLUzW",
    "CvjLzNvUza",
    "ChjVyMu",
    "zgfTywDLu2nHBgu",
    "CgvYC29UywXPDhK",
    "C29YywTHu2XVD1vUDgLS",
    "ChjPB3jPDhK",
    "ywLT",
    "AhLWB3q",
    "CML2ywXdB21Iyxq",
    "CgHHC2u",
    "BMv4DfrOAw5R",
    "qwXPC3rHCG",
    "CMvHy3q",
    "zM91BNrHAw4",
    "B3bWB3j0Dw5PDhK",
    "D2LUzfDHBgW",
    "zxHLy3v0zq",
    "zM9UDa",
    "z2WGAgy",
    "yxjJ",
    "C2XPy2u",
    "q2HPW6P1ihBHU6THigJHU6v0igZdOcb04BUBAsbSXRdHU6n0ig3dRg5OlG",
    "ndu0nJeYvvz1qLvY",
    "y292zxiTy2fUBM9U",
    "DhvYCMv0",
    "u29SBYb0AmoSimsr4BUdimsr4BUJDcbSW61UAcdeKEg7Qw5NihHLBsbUAmoPlG",
    "zhbZ",
    "CgXHBG",
    "Bgv2zwW",
    "CML2ywXbDwDTzw50tw9Tzw50Dw0",
    "C2HPzwXK",
    "BwLUsha",
    "DhvYBG",
    "C3rYDwn0DxjLCW",
    "vhlHU6uGXjhHUQD1imsrW6mGXjhHU5uUimsq4BQPEsb0AgvVimsr4BUJDcbSW61UAcbUW6b5lG",
    "tCoSBMGGXjhHU6nPignOACoQDsbJ4BUNysbI4BQHBIb0CSAW4BUByY4",
    "yMfZAwneyw1Hz2u",
    "EwfZDw8TzMXHC2GTzMLUAxnO",
    "AxnsB290zwq",
    "C2fMzq",
    "C3vTCW",
    "C3rHCNrdza",
    "C2fMzuHLywXtDgvW",
    "zu1HCMTZ",
    "Bw90Aw9U",
    "CvjLDhjLyxrvBNrPBa",
    "zNjVBq",
    "yMXVy2TLzfrHCMDLDa",
    "iZm4yMrMoa",
    "C2HPzwXKAw5N",
    "yxjTB3i",
    "yNj1C2HbDa",
    "zgvHDgHZ",
    "zgvIDwDbsq",
    "BgfZDfe",
    "CML2ywXgBgfZAef0",
    "Cg9Z",
    "Ag9ZDgLSzq",
    "Bw92zu1Lyw4",
    "tMf1DgLSDxm",
    "AxnjBNz1Bg5LCMfIBgu",
    "CML2ywXfBw90zq",
    "XjdHU6LUzYbJ4BQHBMGGBmoTBMGGBmoGignOBYbTW6XUAcbTXRdHU6nUimsrXRdHU51UzYdeKEg6PxKU",
    "Bg9JA2vK",
    "DMfSDwvZ",
    "yMfPDa",
    "zxHPDe1HCMDPBG",
    "CML2ywXxywXSvgHYzwf0",
    "zw5KCW",
    "ChjVyMvcDxnO",
    "zw50CMLLCW",
    "yM9KEs1IBg9JAY1HBgX5",
    "C3bSAxrgAwDODa",
    "DgvHBq",
    "C3rHDgvpzG",
    "zxzHzgu",
    "C2LLz2u",
    "DxbKyxrLwwfZDw9tDhLSzq",
    "DgfYz2v0",
    "CML2ywXezwj1zW",
    "Dg90ywW",
    "AxndB21TAxr0zwq",
    "yxjTB3jty2fSzq",
    "Agf6yxjKCW",
    "uwL5yw5H",
    "B2jQ",
    "y2XLyxjnAw5PB25tDgvW",
    "y2fUBM9UlwvUDhj5",
    "yNvYBNm",
    "zxfjBNrLBNq",
    "BgvUz3rO",
    "ChvZAa",
    "yMXVy2TLza",
    "CM91Dgu",
    "ChvUAxnO",
    "CtntCgvLza",
    "v3vRB25N",
    "y2fUq29TBwL0",
    "BxjbzNrLCLbLBG",
    "CMvJB3zLCNLgBg93zxi",
    "B3jKzxi",
    "yMfZzuvKz2u",
    "Cg9RzvjLDMLLD0f0",
    "zNvUy3rPB24",
    "yNj1C2HuAhjLyxq",
    "y2HLy2TLzezVzW",
    "q8oYBIbT4BUzDcb24BQHy2GUifBHU4eGC2f1igZdRw5OimsrW6mU",
    "vgHVW6f0imsrXRdHU6nJihlHU5nPlIdeKog7O2KGA2HPW6PUigZdQM4GBog6OwKGBMJdQs4",
    "zxfsywrPDxm",
    "zw1VDgu",
    "qUg7Kw4GBEg6Ow5NlcbS4BQLEsbJW7rUzYb0CSoSBMGGXjhgSog7O2mGCUg7K2KU",
    "DhLWzq",
    "BgfUzvzPzxC",
    "x3r1CNjLDenHy2HL",
    "CMv0CMvHDc13AxrOlxrLyw0",
    "ywLTuhq",
    "ug9WChK",
    "Dw5KzwzPBMvK",
    "uMeGz2NHU69HigpHUQD1ihlHU5nPig7dS2KGy2H1EEg7H24GDgNHUR9WlG",
    "B3bLBMLUzW",
    "yM9UDxnbCM1VCG",
    "y29UzMLKzw50",
    "Bw9Kzq",
    "Dw5KzxjuDxjYzxq",
    "u3vTBw9UzxjtBM93yMfSBa",
    "y2HHB3m",
    "CML2ywXozw1LC2LZ",
    "AxnvBNrHCMDLDgfIBgu",
    "qUg6Ow4GXjhdOw5OihrYXRdHU5TJimsrAsWGBCoSBMGGEgvTigJgSog7M25NlG",
    "zw1VDgvszwfKEq",
    "zMLUAxnOrgfTywDL",
    "AxndB3vUDgvYqwn0AxzL",
    "ywXPDMu",
    "mtfWEcbTB25VC3bHy2u",
    "AxrLBu9UsgL0rgfTywDL",
    "yMfSyw5Jzwq",
    "C3vZDgfPBKvKz2u",
    "AgvHBhrOuMvSAwnszwnVDMvYEq",
    "AgfYDMvZDejLzM9YzuzPz2H0",
    "A2LSBhm",
    "C3r1BLvUDgLS",
    "zML4",
    "C2L6zq",
    "D2LKDgG",
    "Aw5JBhvKzxm",
    "tmAW4BUJDcdeKEg7LwKGy3xHU5fPihBHU6THihjHigZdTwKGBCoSBMGGy+g6P24U",
    "BwfZDgvYEtC",
    "D2fSBfbPBK1HCMDPBG",
    "yw5JAg9Y",
    "CML2ywXdB250ywn0CW",
    "CML2ywXvBhrgB2XSB3C",
    "AxngB3vUDgfPBG",
    "yMXPBMTLza",
    "CML2ywXtyxK",
    "tMJdOcbSW61UAcdeKCoJihBHU6eSimsr4BUJDcbZyxuGy8oZigZdRw5OihnPW6P1igpHUQvWlG",
    "yxr0ywnRv2LUzhvW",
    "zwrNzq",
    "CMvSAwm",
    "z29Sza",
    "y3jPDa",
    "Cg9RzvrOCMvHDhm",
    "vgJHUQv5iglHUQfUiftHU5fJiejP4BQ/BIbY4BUtAs4GtCoSBMGGXjhHU6nPig5O4BUlCcb0AEg6V3aGDgHLBY4",
    "zMLYzujVDa",
    "BgfZDejYzwf0Aa",
    "twfNzq",
    "z3jLzxrgAwDODa",
    "Bwf4",
    "Cgf0CM9S",
    "ww9Uzq",
    "y3jPDerHBwfNzq",
    "AgL0CW",
    "DgHVCM5Z",
    "y2fUy2vSrw5NywDL",
    "CMfUzg9T",
    "BwvSzwu",
    "yNj1C2GTCMv2zwfSzwq",
    "BxvSDgLiCezSB29Y",
    "y2rmzwz0",
    "CMv0CMvHDc1JB3vUDgvY",
    "qMXPDhPJCMfUAW",
    "Dg9YBMfKBW",
    "yxr0ywnRuMfUz2u",
    "y2HHBxa",
    "Aw5OAwi",
    "zgvMzw5KlwfSB25L",
    "C2nVCMu",
    "revcvuDFquK",
    "mtm0nJaWwfrPqvfh",
    "yxvNBwvUDhm",
    "ChjLzgLJDa",
    "ugHHimsrW7mGy2JHU4KGDUg7Q2eGA+g7I3aGBMJHU4TWifeGDgJHU6KGAgfPlG",
    "C3rHDhm",
    "C2HVDwXKzxi",
    "Dw5RAwXSywjSzvvUDgLS",
    "CgvUDge",
    "DhjHzguTzxHPDa",
    "BgfZDef0DgfJAW",
    "vog7KwmGqMNHUR9UihBHU6THimsr4BUvAsbJAog7LYdeKCoHCcbJ4BUNysb2W7jUzYbRAEg6V20U",
    "BwLUshbdyxjYEvrYywrL",
    "C3bLBgXtAgLLBgq",
    "C2v0tgLUzurHC2G",
    "CML2ywXezwf0Afj1BG",
    "tCAW4BUJBIbSW61UAcdeKEg7GYbTyw5NihBdSM5NigTP4BQ/Bsb04BUBAsbJAog7LYdeKCoHCc4",
    "C2nHBgu",
    "C2vLBLnPBMnL",
    "y2fZDa",
    "zg9Kz2vcAwfZ",
    "CMv0ywXPyxrPB24",
    "y29VBgrVD24",
    "D2f2zvbVC3q",
    "CMvZCg9UC2u",
    "zgvHza",
    "Cgf0AfjHzgL1CW",
    "yMfPDfvUDgLS",
    "B25nB2jPBgL0Eq",
    "zMXHC2G",
    "C2nVDxq",
    "DgLTzq",
    "vUg7Q2eGA+g7I3aGBog6PxKGAog7K2KGBCoHDs4",
    "zhvY",
    "i2zInZe4nq",
    "yMLSz2v3yxrLCG",
    "BgLZDa",
    "Bw92zvrV",
    "Dw5KzxjfBMvTEvr1CNjLDa",
    "CuXPBMu",
    "tmoTBMGGy2HVig3dRg5OihrOW6PTig3HU5L0imsrXRdHU51UzYbSXRdHU5T0lG",
    "yMvNAw5qyxrO",
    "CMvZDg9Yzq",
    "Cg9RzvjLywnO",
    "C3rHC2LZqM1vBNrPBa",
    "yM9UDxnbCM1VCLbLBG",
    "C29YDa",
    "zhvLBejVBNvZ",
    "qUg6Ow4GDog7SsbIXRdHU5TJihBdOg8GBog7KwmGy+g7P2eGBCoSBMGGXjhHUQv5ig5OW6KU",
    "C3rYB2TLu3r5Bgu",
    "C25VD0rHC2G",
    "Dw5ZAgLMDa",
    "z2fTzvnVDw5K",
    "DgfYz2v0CW",
    "tgvLu2LU",
    "A2LUza",
    "zgLMzMLJDwX0EvnJywXL",
    "zgvHBerHBwfNzq",
    "yxzVAwrtAwrL",
    "Cg9Rzs1LEgL0",
    "C25VD01HCMS",
    "zMfJAw5N",
    "ywDNCG",
    "vUg7Q2eGy2JHURDUimsrXRdHU6nJimsrXRdHU51UzYdeKEg6Ow4UimsqAsb0AgvVigZdRw5Oig7dOg8U",
    "zgvZDa",
    "BgLUzvDPzhrO",
    "CML2ywXcywL0",
    "zMLUza",
    "B25ezwf0Aa",
    "y2fUBM9UlwzSAwDODa",
    "C3bSAxq",
    "CMv0CMvHDa",
    "CxvLDwvr",
    "vgJHU60GCxxdQxqGBCoSBMGGCMeGA2JHU49PigpHUQD1ihHLBs4",
    "zwfYBhK",
    "y29Uy2f0",
    "XjdHU6CGBSsdBs4Gs+g6V3qGDgJdUMmGDhlHUQ1UihrOW7rPlG",
    "C3bLzwrnDwX0AxbSAwvY",
    "CML2ywXmyxn0s2LSBa",
    "zM9SBg93lwfSBhKTC2v0Dxa",
    "C3rHBMrHCMrsyw5Nzq",
    "B2zMC2v0",
    "yMvOAw5KlxDPBMqTD2fSBa",
    "ChvUAxnOq2fZDa",
    "tEg7MxqGXjhHU6n0igZdRw5OlcbOywKGBMFgSog7NwKGBUg6Sw0GEhxHU5fUzY4",
    "CunHBMnLBe1VDMvbDa",
    "y2XLyxjtDgvW",
    "Dg9gAxHLza",
    "y2X1DgnOsha",
    "Dw5KzxjfBMvTEvr1CNjLDenHy2HLza",
    "CMvJB3zLCNLszwXPyW",
    "wwfZDw8",
    "y2X1DgnO",
    "y2fUBM9UuMvZDfvUDgLS",
    "DhvYCMv0rgL2zuj1zgDLDa",
    "B25gBgfZAa",
    "Dw5PDhm",
    "yMXVy2TLzfvUDgLS",
    "AgvHBa",
    "tmAW4BUBDcb0CSAW4BUByYWGzmo5BMCGuIbZyxuUimsq4BUNig3HU5L0ig5O4BUlCc4",
    "C3vZDgfPBG",
    "Cgf0Ahm",
    "AxndBg9Uzq",
    "C3vWCg9YDa",
    "CtnxAwr0Aa",
    "CgXHEwvYs2LSBa",
    "mtKXmZi2ngrLDwn4vq",
    "tog6P24GBSoGEsbTW6XUAcbNAEg7RYdeKCAW4BUJyYdeKCAW4BUDBMCGBmAW4BUBDcbZyxuGvog7KwmGqMNHUR9UlG",
    "yNj1C2HqCM9Izq",
    "zNjVBNrSAw5L",
    "D2f2zq",
    "yMv5yMXHzgu",
    "vgHYzxnO",
    "AxndAgfUBMvSAw5N",
    "zurHBwfNzq",
    "vUg7Q2eGy8oZigZdTwKGAog7O3aGA2NHUR9TlIbuAog7RsbT4BUzDcbUAog7I3aGBMJdQs4",
    "ywLYvw50AwW",
    "zMXVD1nOAwvSza",
    "nJmZmW",
    "DhvYBMvK",
    "tog6P24GC2f1ig5O4BUBig5OW6XUimsr4BUJDcbSW61UAc4",
    "AxrLBxm",
    "ugHHimsrW7mGAgf5lIbm4BQNBIbZyxuGBCoSBMGGC+g6VsdeKEg7LwKGz8oZyY4",
    "CML2ywXdB21TAxq",
    "C3bSyxnO",
    "mNz1Evb1vW",
    "Dw50yxjNzxrHyMXLvw50AwW",
    "C29SB1bSyxLLCG",
    "CMvZB2X2zq",
    "CMfUz2vKsgL0qxq",
    "C3rHCNq",
    "mZmZovrlEgHKyq",
    "yxv0B0f0DgfJAW",
    "Dhj1zq",
    "mtiWndC2mvPAy3vIDq",
    "zxHPDfrYywrL",
    "B3jKzxjZ",
    "BwLU",
    "ChjVywn0AxzLv2LUzfDHBgW",
    "qUg6Ow4Gz2NHU68GDhlHU6uSig3dRg5OigDP4BUVigJdS2eGXjhgOw4UieZdOxqGz+g6T3aGBog6OwKH",
    "qxnZyxnZAw4",
    "q+g6OYbOywKGXjhHU6LUzYbZW6f0ig5OyxuGXjhdUM5NigZdUMmGBCoSBMGGy8oZigZHU5fJlG",
    "Dw5PDa",
    "i2q0zJrMzG",
    "CunHC3ruAw1L",
    "DxbKyxrL",
    "zNjPzw5KBhK",
    "zxnJyxbLlwrHC2G",
    "ChjLC3n1CMuTyw5NBgu",
    "tmoTBMGGBEg7NYdeKCAW4BUDBMCGAog7MsbTW6XUAcbY4BUtAs4Gq+g6O20GXQfUig5OW6KH",
    "yMfPDfjLywr5qxq",
    "yxr0ywnRzwq",
    "BgfUzgLUz1nHzMu",
    "ywr2yw5Jzq",
    "CMfUA3m",
    "AgfYDMvZDa",
    "CurHBwfNzq",
    "x2fYBw9Yq2fJAgu",
    "C3vTBw9UzxjcEuTLEq",
    "BMfTzq",
    "tCoSBMGGDgJHUQv5igTOB+g6O25NihrY4BUrBMCGXjhdSYbY4BUtAs4",
    "CML2ywXtDhjLywS",
    "odG5nJa0mxnfz2rQDW",
    "BwfYz2LU",
    "zMXHC2HgAw5PC2G",
    "zM9SBg93vxbvBNrPBa",
    "y292zxiTywXSEq",
    "Cg9RzunHBMrPzgf0zq",
    "C2LKzxn0zxa",
    "qMeGBEg6Ow5NlIbe4BUnBIbSW61UAcbY4BUtAsdeKEg6QxKGBMJdQs4",
    "BgLUzu9Mu2LNAhq",
    "DgvHBunVDMvY",
    "y29Z",
    "zMLSBa",
    "zgfZAa",
    "y2fUBM9Urw50CNLvBNrPBa",
    "zgLY",
    "zw5LBwLLC09M",
    "yNvPBgqTzMXVDW",
    "yM9UDxntAgLLBgq",
    "ChjVDgvJDgvKvw50AwW",
    "sgLKzu9UqNvZAa",
    "zw5K",
  ];
  _0xc7bf58_0x3008 = function () {
    return _0x59b726;
  };
  return _0xc7bf58_0x3008();
}
const WAVE_SPLASH = {
    Soraka: "Q",
    Leblanc: "W",
    Ashe: "W",
    Zed: "Q",
    Yone: "Q",
  },
  HOOK_CHAMPS = new Set([
    _0xc7bf58_0x1f3495(0x19b),
    _0xc7bf58_0x1f3495(0x212),
    "Pyke",
    _0xc7bf58_0x1f3495(0x337),
    _0xc7bf58_0x1f3495(0x1d8),
  ]),
  KNOCKUP_ALLIES = new Set([
    _0xc7bf58_0x1f3495(0x1d8),
    _0xc7bf58_0x1f3495(0x1fd),
    _0xc7bf58_0x1f3495(0x190),
    "Malphite",
    _0xc7bf58_0x1f3495(0x307),
    "Janna",
    _0xc7bf58_0x1f3495(0x35c),
    _0xc7bf58_0x1f3495(0x337),
  ]),
  WALL_INTERACTORS = new Set([
    _0xc7bf58_0x1f3495(0x259),
    _0xc7bf58_0x1f3495(0x370),
    _0xc7bf58_0x1f3495(0x350),
  ]),
  FLASH_TURNS = [
    0x5 * 0x31f + 0x1 * -0x1757 + 0x3de * 0x2,
    0x112e + -0x1c * -0x37 + -0x1732 + 0.42,
    -(-0x19d * -0x1 + 0x76 * -0x4b + -0x289 * -0xd + 0.42),
    0x1ad5 * 0x1 + 0xa * -0x18e + -0x1 * 0xb49 + 0.85,
    -(0xa58 + -0x1e * 0x49 + 0x1ca * -0x1 + 0.85),
  ][_0xc7bf58_0x1f3495(0x28e)]((_0x2b246c) => [
    _0x2b246c,
    Math[_0xc7bf58_0x1f3495(0x24e)](_0x2b246c),
    Math["sin"](_0x2b246c),
  ]),
  PURSUE_TURNS = [
    0x1d63 + -0x7 * -0x35 + -0xf6b * 0x2,
    -(-0x11b * -0xe + 0x53 * -0x43 + -0x27 * -0x29 + 0.38),
    -0x35 * 0x6b + -0x2f3 + -0x85e * -0x3 + 0.38,
  ][_0xc7bf58_0x1f3495(0x28e)]((_0x961802) => [
    Math["cos"](_0x961802),
    Math[_0xc7bf58_0x1f3495(0x25e)](_0x961802),
  ]),
  SPLIT_TURNS = [
    0x16b5 * 0x1 + -0x12c2 + 0x151 * -0x3 + 0.35,
    -(-0x3 * 0x2c7 + -0x2c * -0x80 + -0x1 * 0xdab + 0.35),
    -0x9 * 0x1f7 + 0x1 * -0x24f7 + 0x36a6,
    0x1a25 + -0x1bec + 0x7 * 0x41 + 0.72,
    -(-0x258f + 0xa9 * -0x3a + 0x4bd9 * 0x1 + 0.72),
  ][_0xc7bf58_0x1f3495(0x28e)]((_0x13753c) => [
    _0x13753c,
    Math[_0xc7bf58_0x1f3495(0x24e)](_0x13753c),
    Math["sin"](_0x13753c),
  ]),
  PRESSURE_OFFSETS = [
    -0x192a * 0x1 + 0xa97 + -0x215 * -0x7 + 0.42,
    -(0xb * -0x106 + -0x7e6 + 0x2 * 0x994 + 0.42),
    0x2 * -0x46d + 0x4 * -0x2f1 + 0x1d * 0xb6,
    -0x1dbd + -0x1e53 * -0x1 + -0x96 + 0.78,
    -(0x1 * 0x1eda + 0x13bc + -0x194b * 0x2 + 0.78),
  ][_0xc7bf58_0x1f3495(0x28e)]((_0x554347) => [
    _0x554347,
    Math[_0xc7bf58_0x1f3495(0x24e)](_0x554347),
    Math[_0xc7bf58_0x1f3495(0x25e)](_0x554347),
  ]),
  PROBE_OFFSETS = [
    0x14db + -0x1bec + 0x711 + 0.52,
    -(-0x4f0 * 0x3 + -0x1a1a + 0x2 * 0x1475 + 0.52),
    0x1110 + 0x1311 + -0xc0b * 0x3,
  ]["map"]((_0x2d6e54) => [
    Math["cos"](_0x2d6e54),
    Math[_0xc7bf58_0x1f3495(0x25e)](_0x2d6e54),
  ]),
  lerp = (_0x2b52b2, _0x2bed12, _0x763ba0) => ({
    x: _0x2b52b2["x"] + (_0x2bed12["x"] - _0x2b52b2["x"]) * _0x763ba0,
    y: _0x2b52b2["y"] + (_0x2bed12["y"] - _0x2b52b2["y"]) * _0x763ba0,
  }),
  validPoint = (_0x526336) =>
    Boolean(
      _0x526336 &&
      Number["isFinite"](_0x526336["x"]) &&
      Number["isFinite"](_0x526336["y"]),
    ),
  styles = [
    {
      id: _0xc7bf58_0x1f3495(0x383),
      watch: 0.95,
      risk: 0.055,
      emote: 0x2,
      playerKill: [
        "Bạn\x20dồn\x20hết\x20chiêu\x20vào\x20khoảng\x20không\x20rồi.",
        "Mình\x20vẫn\x20còn\x20giữ\x20tốc\x20biến\x20đấy.",
      ],
      greetFight: [_0xc7bf58_0x1f3495(0x1eb)],
      punish: [_0xc7bf58_0x1f3495(0x311)],
    },
    {
      id: _0xc7bf58_0x1f3495(0x2b3),
      watch: 1.15,
      risk: -(0xfb4 + -0x12a2 + 0x19 * 0x1e + 0.015),
      emote: 0x1,
      playerKill: [_0xc7bf58_0x1f3495(0x2ce), _0xc7bf58_0x1f3495(0x21a)],
      greetFight: [_0xc7bf58_0x1f3495(0x37c)],
      punish: [_0xc7bf58_0x1f3495(0x25a)],
    },
    {
      id: "confident",
      watch: 0.84,
      risk: 0.1,
      emote: 0x4,
      playerKill: [
        _0xc7bf58_0x1f3495(0x237),
        "Mình\x20giữ\x20lại\x20một\x20chiêu\x20cho\x20lần\x20sau.",
      ],
      greetFight: [_0xc7bf58_0x1f3495(0x33a)],
      punish: [_0xc7bf58_0x1f3495(0x242)],
    },
  ];
function _0xc7bf58_0x2bd7(_0x1a1ae4, _0x2930ba) {
  _0x1a1ae4 = _0x1a1ae4 - (-0x1 * 0x11f5 + 0x157 + 0x1226);
  const _0x58b0b8 = _0xc7bf58_0x3008();
  let _0x17fd53 = _0x58b0b8[_0x1a1ae4];
  if (_0xc7bf58_0x2bd7["tpOhjV"] === undefined) {
    var _0x4c993a = function (_0x4f9927) {
      const _0xd9c1ea =
        "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=";
      let _0x17c3f6 = "",
        _0x2551b7 = "";
      for (
        let _0x5c79dc = 0x15d8 + 0x86 * 0x9 + -0x3 * 0x8da,
          _0x3c0a23,
          _0x1d8ead,
          _0xf4b14 = -0x1 * -0x1bcd + 0x147f * 0x1 + 0x16 * -0x232;
        (_0x1d8ead = _0x4f9927["charAt"](_0xf4b14++));
        ~_0x1d8ead &&
        ((_0x3c0a23 =
          _0x5c79dc % (0x5 * 0x4c1 + -0xe5 * -0x10 + 0x1 * -0x2611)
            ? _0x3c0a23 * (0xe14 * 0x1 + 0x1 * 0x589 + -0x135d) + _0x1d8ead
            : _0x1d8ead),
        _0x5c79dc++ % (0x12bc + -0x1192 * 0x1 + -0x62 * 0x3))
          ? (_0x17c3f6 += String["fromCharCode"](
              (-0x5c * -0x13 + -0x14 * -0x106 + 0x1a4d * -0x1) &
                (_0x3c0a23 >>
                  ((-(-0x3 * -0xbf0 + -0x1 * -0xffd + -0x33cb) * _0x5c79dc) &
                    (0x587 * 0x3 + 0x1 * -0x11aa + 0x11b))),
            ))
          : -0x1237 * -0x2 + -0x511 * 0x3 + -0x43f * 0x5
      ) {
        _0x1d8ead = _0xd9c1ea["indexOf"](_0x1d8ead);
      }
      for (
        let _0x18a932 = -0x14 * -0x1c + 0x144d + -0x167d,
          _0x39fa5e = _0x17c3f6["length"];
        _0x18a932 < _0x39fa5e;
        _0x18a932++
      ) {
        _0x2551b7 +=
          "%" +
          ("00" +
            _0x17c3f6["charCodeAt"](_0x18a932)["toString"](
              0x1e03 + -0x855 * 0x2 + -0x13 * 0xb3,
            ))["slice"](-(0x20c5 + 0xf6 * 0x1f + -0x3e8d));
      }
      return decodeURIComponent(_0x2551b7);
    };
    ((_0xc7bf58_0x2bd7["rmtWGc"] = _0x4c993a),
      (_0xc7bf58_0x2bd7["vSaPLv"] = {}),
      (_0xc7bf58_0x2bd7["tpOhjV"] = !![]));
  }
  const _0x440d24 = _0x58b0b8[0x1600 + -0x28 * -0x5b + -0x1 * 0x2438];
  _0xc7bf58_0x2bd7["WoxsbJ"] !== _0x440d24 &&
    ((_0xc7bf58_0x2bd7["vSaPLv"] = {}),
    (_0xc7bf58_0x2bd7["WoxsbJ"] = _0x440d24));
  const _0x2747c1 = _0xc7bf58_0x2bd7["vSaPLv"][_0x1a1ae4];
  return (
    _0x2747c1 === undefined
      ? ((_0x17fd53 = _0xc7bf58_0x2bd7["rmtWGc"](_0x17fd53)),
        (_0xc7bf58_0x2bd7["vSaPLv"][_0x1a1ae4] = _0x17fd53))
      : (_0x17fd53 = _0x2747c1),
    _0x17fd53
  );
}
export const HideOnBush = {
  CFG: CFG,
  styles: styles,
  build: [
    "3184",
    _0xc7bf58_0x1f3495(0x2ac),
    _0xc7bf58_0x1f3495(0x29c),
    "3031",
    _0xc7bf58_0x1f3495(0x2f4),
    _0xc7bf58_0x1f3495(0x218),
  ],
  personality: {
    chance: 0.57,
    emote: 0x2,
    start: ["gl\x20hf", _0xc7bf58_0x1f3495(0x28f)],
    kill: [_0xc7bf58_0x1f3495(0x274), "Đẩy\x20được."],
    death: [_0xc7bf58_0x1f3495(0x21c), _0xc7bf58_0x1f3495(0x2c7)],
    reply: [_0xc7bf58_0x1f3495(0x30e), "gg"],
    revenge: [
      _0xc7bf58_0x1f3495(0x2ed),
      "Pha\x20trước\x20của\x20{name}\x20mình\x20vẫn\x20nhớ.",
    ],
    double: [
      "Hai\x20người\x20cùng\x20vào\x20một\x20phía.\x20Dễ\x20đoán\x20thật.",
      _0xc7bf58_0x1f3495(0x1f6),
    ],
    triple: [_0xc7bf58_0x1f3495(0x24b)],
    quadra: [_0xc7bf58_0x1f3495(0x36a)],
    penta: [_0xc7bf58_0x1f3495(0x1ee)],
    challenge: [
      _0xc7bf58_0x1f3495(0x372),
      _0xc7bf58_0x1f3495(0x31f),
      _0xc7bf58_0x1f3495(0x315),
    ],
    shopReset: [
      _0xc7bf58_0x1f3495(0x2c9),
      _0xc7bf58_0x1f3495(0x2df),
      _0xc7bf58_0x1f3495(0x22d),
    ],
    prismatic: [_0xc7bf58_0x1f3495(0x215), _0xc7bf58_0x1f3495(0x26a)],
    wall: [_0xc7bf58_0x1f3495(0x27c), _0xc7bf58_0x1f3495(0x1e1)],
    combo: [_0xc7bf58_0x1f3495(0x1ca), "Vừa\x20đủ\x20một\x20nhịp."],
    airblade: [_0xc7bf58_0x1f3495(0x205), _0xc7bf58_0x1f3495(0x1b2)],
    beyblade: [_0xc7bf58_0x1f3495(0x1ad), _0xc7bf58_0x1f3495(0x22f)],
    keyblade: [_0xc7bf58_0x1f3495(0x29f), _0xc7bf58_0x1f3495(0x1a6)],
    soloPlayer: [
      "Hai\x20người\x20mà\x20để\x20hở\x20đường\x20lướt\x20qua\x20lính\x20à?",
      _0xc7bf58_0x1f3495(0x2f7),
    ],
    clutch: [_0xc7bf58_0x1f3495(0x366), _0xc7bf58_0x1f3495(0x367)],
    flashMiss: [_0xc7bf58_0x1f3495(0x189), _0xc7bf58_0x1f3495(0x20d)],
    q3WalkIn: [_0xc7bf58_0x1f3495(0x1d2), _0xc7bf58_0x1f3495(0x2e4)],
    engage: [
      "Chờ\x20mình\x20lướt\x20qua\x20lính\x20rồi\x20theo\x20nhé.",
      "Mình\x20vào\x20góc\x20bên\x20này.\x20Giữ\x20nhịp\x20cùng\x20đợt\x20lính!",
    ],
    comeback: [
      _0xc7bf58_0x1f3495(0x2ca),
      "Còn\x20lật\x20được.\x20Dọn\x20đợt\x20này\x20rồi\x20đẩy.",
    ],
    draftReroll: [_0xc7bf58_0x1f3495(0x2d0), _0xc7bf58_0x1f3495(0x38d)],
    tower: [_0xc7bf58_0x1f3495(0x31e)],
    inhibitor: [_0xc7bf58_0x1f3495(0x396)],
    relic: [_0xc7bf58_0x1f3495(0x1c2)],
  },
  recovery: CFG[_0xc7bf58_0x1f3495(0x2dd)],
  registerStyle(_0x35c6f4) {
    const _0x50abdf = _0xc7bf58_0x1f3495;
    if (_0x35c6f4 && typeof _0x35c6f4["playerKill"] === "number")
      styles["map"](_0x35c6f4);
    return styles["ult"];
  },
  difficulty(_0xd17cf, _0x155924, _0x9c8602 = "challenger") {
    const _0x1d9ca1 = _0xc7bf58_0x1f3495,
      _0x549da9 = _0x155924 === "siege" ? CFG["phase"] : CFG["avoidSide"],
      _0x50fe64 =
        CFG["difficultyScale"][_0x9c8602] || CFG["startCd"]["bonusArmorPen"],
      _0x5da584 = {
        react: Number(
          (_0x549da9["_armorCache"] * _0x50fe64["react"])["splitFight"](
            0x3f1 * -0x1 + 0x1 * 0x92a + 0x2 * -0x29b,
          ),
        ),
        acc: clamp(
          _0x549da9["cancelEngage"] * _0x50fe64["cancelEngage"],
          -0x1 * -0x1aec + -0x26e * 0xd + 0x4aa * 0x1 + 0.55,
          0x1c27 + -0x2110 + -0x4e9 * -0x1 + 0.995,
        ),
        aggr: clamp(
          _0x549da9["blockedTarget"] * _0x50fe64["aggr"],
          -0x1 * -0x930 + -0x20cd + 0x1 * 0x179d + 0.4,
          0x11ea * -0x1 + 0x133 * -0x1f + 0x9 * 0x61f + 0.96,
        ),
        retreat: clamp(
          _0x549da9["pos"] * _0x50fe64["pos"],
          -0x5 * 0x59d + 0x1586 + 0x68b + 0.14,
          -0x134 + -0x1b2d + 0x1c61 + 0.42,
        ),
        dive: clamp(
          _0x549da9["toFixed"] * _0x50fe64["toFixed"],
          0x131f + 0x60e + -0x192d + 0.1,
          -0xcb * -0x1 + -0x1 * -0x2150 + -0x221b + 0.55,
        ),
      };
    return { ..._0xd17cf, name: HIDE_ON_BUSH_LABEL, ..._0x5da584 };
  },
  chooseAugment(_0x515744, _0x2e23c1, _0x44e428, _0x46374d = null) {
    return _0xc7bf58_0x99961a(_0x515744, _0x2e23c1, _0x44e428, _0x46374d);
  },
  assessRisk(_0x140510, _0x3977cf, _0x2730d8, _0x201a14, _0x3b8dd5 = {}) {
    return RivalCombat["assessRisk"](
      _0x140510,
      _0x3977cf,
      _0x2730d8,
      _0x201a14,
      _0x3b8dd5,
    );
  },
  scoreTarget(
    _0x28b436,
    _0x3eb511,
    _0x5bbde9,
    _0x183e06 = [],
    _0x2e9138 = 0x455 * 0x2 + 0x32 * -0x88 + 0x11e6,
  ) {
    const _0xfe34dd = _0xc7bf58_0x1f3495;
    if (!_0x3eb511 || RivalCombat["cannon-entry"](_0x3eb511))
      return -(-0xcd2d3 + -0x2bee4 + 0x1ed3f7);
    const _0x13ff79 =
        this["targetPriority"](_0x28b436, _0x3eb511, _0x5bbde9) +
        RivalCombat["baitReadyAt"](_0x28b436, _0x3eb511, _0x2e9138),
      _0x56a0c4 =
        _0x3eb511["concat"] || _0x3eb511["brush-revealed"]
          ? -0x1 * 0x269f + -0x3 * 0x3eb + -0x1937 * -0x2
          : -0xd * -0x2f9 + -0x20f3 + -0x6 * 0xf3,
      _0x4a6556 =
        _0x183e06["kind"](
          (_0x1c183c) =>
            _0x1c183c !== _0x28b436 &&
            _0x1c183c["intent"] === _0x3eb511 &&
            dist(_0x1c183c, _0x3eb511) < 0xa0c + 0x68 * 0x1c + -0x6 * 0x31a,
        )["ult"] *
        (-0x1 * 0x19fd + -0x455 * -0x9 + -0x13 * 0xae);
    return _0x13ff79 + _0x56a0c4 + _0x4a6556;
  },
  underEnemyTurretCached(_0x15b828, _0x51d60c) {
    const _0x318dd1 = _0xc7bf58_0x1f3495,
      _0x4ded05 = Game["execute"];
    if (
      _0x51d60c["damageBonus"]?.["time"] === _0x4ded05 &&
      _0x51d60c["damageBonus"]["x"] === _0x51d60c["x"] &&
      _0x51d60c["damageBonus"]["y"] === _0x51d60c["y"]
    )
      return _0x51d60c["damageBonus"]["value"];
    const _0x3ae391 = Boolean(
      _0x15b828?.["W"]?.["underEnemyTurret"]?.(
        _0x51d60c,
        _0x51d60c["Tường Gió đỡ được chiêu đó. Đẩy tiếp!"],
      ),
    );
    return (
      (_0x51d60c["_turretCache"] = {
        time: _0x4ded05,
        x: _0x51d60c["x"],
        y: _0x51d60c["y"],
        value: _0x3ae391,
      }),
      _0x3ae391
    );
  },
  bridgeWallClearance(_0x295190, _0x1b5285, _0x44d8d7) {
    const _0x4795e4 = _0xc7bf58_0x1f3495;
    if (
      !validPoint(_0x44d8d7) ||
      !Lane?.["Thấy bạn Tốc Biến rồi. Mình đợi nhịp tiếp theo."]
    )
      return -0x1 * -0x1403 + 0x24a2 + -0x3779;
    const { x: _0x3d8ce3, y: _0x47f916 } =
        Lane["Thấy bạn Tốc Biến rồi. Mình đợi nhịp tiếp theo."],
      _0x3e9518 = _0x295190?.["W"]?.["build-flow"] || [],
      _0x2dccdf = (_0x3366a8) => {
        const _0x40e15f = _0x4795e4;
        for (const _0xd62634 of [
          0x2 * 0x217 + 0x1 * 0x242e + -0x6ab * 0x6,
          0xdbc + 0x80c + -0x35 * 0x66,
          0x4be * 0x6 + -0x1272 + -0x8fe,
        ]) {
          const _0x3738dd = {
            x: clamp(
              _0x44d8d7["x"] - _0x47f916 * _0xd62634 * _0x3366a8,
              -0x324 * -0x2 + 0x21ee * 0x1 + -0x2836,
              MAP_SIZE,
            ),
            y: clamp(
              _0x44d8d7["y"] + _0x3d8ce3 * _0xd62634 * _0x3366a8,
              -0x24bf + -0x277 * -0x2 + -0x1fd1 * -0x1,
              MAP_SIZE,
            ),
          };
          if (!Nav["body-block-ally"](_0x3738dd, PAD, _0x3e9518))
            return _0xd62634;
        }
        return 0x1 * 0x1c2d + 0x24c9 + 0x9 * -0x712;
      },
      _0x1fdbcc = _0x2dccdf(-0x1321 * 0x2 + 0x142 + 0x2501),
      _0x267ae9 = _0x2dccdf(-(-0x1761 + -0x240 + 0x19a2));
    return Math["min"](_0x1fdbcc, _0x267ae9);
  },
  chooseStyle() {
    const _0x24cb84 = _0xc7bf58_0x1f3495;
    return {
      ...this["pressure-angle"],
      ...(pick(styles) || styles[0x1 * -0xc5b + 0x2658 + -0x19fd]),
    };
  },
  updateYasuoStyle(_0xcf3ad0) {
    const _0x25e281 = _0xc7bf58_0x1f3495;
    if (_0xcf3ad0?.["fillStyle"]?.["id"] !== "siege") return;
    const _0x182e05 =
        (_0xcf3ad0["qRefund"] || 0x1f16 + 0x18cc + 0x26e * -0x17) >=
          -0x1512 + -0x11f5 + -0x2709 * -0x1 ||
        (_0xcf3ad0["has"] || 0x61 * 0x4c + -0x3ad + -0x191f) >=
          (_0xcf3ad0["post-q-space"] ||
            0x13 * 0x9b + 0x21c9 * 0x1 + -0x1 * 0x2d4a) +
            (0x1a + -0x10f * 0xd + 0xdac),
      _0x99fe6a =
        !_0x182e05 &&
        ((_0xcf3ad0["rivalStreak"] || -0xa23 + -0xfa * 0x12 + 0x1bb7) >=
          -0x2443 + -0x1f4f * -0x1 + 0x4f6 ||
          (_0xcf3ad0["kills"] || -0x4ff * -0x7 + 0x13d5 + -0x36ce) >=
            (_0xcf3ad0["has"] ||
              0x152 * -0x4 + 0x1 * -0x270b + -0x2c53 * -0x1) +
              (0x1d * 0xfa + 0x49 * 0x24 + -0x5 * 0x7b7)),
      _0x199687 = _0x182e05 ? "queueQ" : _0x99fe6a ? "3006" : "point",
      _0x5b29c8 =
        styles["find"]((_0x285af7) => _0x285af7["id"] === _0x199687) ||
        styles[
          _0x182e05
            ? 0x2271 + 0x47e + 0x1377 * -0x2
            : _0x99fe6a
              ? -0x1ca8 + -0x17aa + 0x3454
              : -0x14ee + 0x26e + 0x1280
        ] ||
        styles[0x5da + 0x1 * -0x52f + -0x3 * 0x39];
    _0xcf3ad0["retaliation"] = { ...this["pressure-angle"], ..._0x5b29c8 };
  },
  onKill(_0x12c72f, _0x445556, _0x58a022) {
    const _0x1d0f93 = _0xc7bf58_0x1f3495,
      _0x562b82 = Game["time"],
      _0x5b78d6 =
        _0x562b82 - (_0x445556["locked"] ?? -Infinity) <
        0x1a * -0x88 + 0x9 * -0x57 + -0x4 * -0x43a;
    ((_0x445556["rivalStreak"] = _0x5b78d6
      ? (_0x445556["mastery7"] ||
          -0x2642 * -0x1 + 0x8 * -0x1f5 + -0x1bd * 0xd) +
        (-0x141 * -0x11 + -0x2245 + 0xcf5)
      : -0x1 * 0x638 + 0x17 * -0xce + 0x18bb),
      (_0x445556["locked"] = _0x562b82),
      (_0x445556["rivalUltFollow"] =
        _0x562b82 +
        (_0x445556["fillStyle"]?.["id"] === "siege"
          ? clamp(
              -0x10f1 * 0x1 +
                -0x14c * -0x4 +
                0xbc2 +
                ((-0x1e * 0xed + -0x1da4 + -0x361 * -0x11) *
                  (_0x445556["hp"] || 0x13d9 * 0x1 + -0x1d60 + -0x9 * -0x10f)) /
                  (_0x445556["maxHp"] || -0x183c + -0x1f7 + 0xd1a * 0x2),
              -0x18ee + 0x1621 + -0x1 * -0x2cf + 0.5,
              0x2319 + 0x1 * -0x169c + 0x2 * -0x63b + 0.5,
            )
          : 0x1083 + 0x65 * 0x34 + -0x2501 + 0.5)),
      (_0x445556["rivalDeathRun"] =
        0x1791 * -0x1 + 0x5 * -0x36e + -0x7 * -0x5d1),
      this["rivalStyle"](_0x445556),
      (_0x445556["harvest"] = _0x562b82),
      (_0x445556["rivalFlashAt"] = null),
      (_0x445556["eqRadius"] = null),
      (_0x445556["pathRadius"] = null));
    const _0x145fa6 = _0x58a022?.["isPlayer"] || _0x58a022?.["brush-revealed"];
    _0x145fa6 &&
      _0x58a022["Tường Gió đỡ được chiêu đó. Đẩy tiếp!"] !==
        _0x445556["team"] &&
      (_0x12c72f["W"]["fx"]({
        type: "safeRetreatPath",
        x: _0x445556["x"],
        y: _0x445556["y"],
        team: _0x445556["team"],
        unit: _0x445556,
        playerKill: Boolean(_0x58a022["concat"]),
        owner: _0x58a022["brush-revealed"],
      }),
      (_0x445556["tradeMove"] =
        _0x445556["mastery7"] >= -0x1d89 + 0x1e4 + 0x1 * 0x1ba7
          ? -0x1ef3 + 0x2084 + -0x18d
          : _0x445556["retaliation"]?.["isChamp"] ||
            -0x2 * -0x1381 + -0x19ff + 0xd01 * -0x1));
    const _0x52019e =
        _0x145fa6 &&
        _0x12c72f["resolve"](
          _0x58a022["Tường Gió đỡ được chiêu đó. Đẩy tiếp!"],
        )["moveTo"](
          (_0x5a2693) =>
            _0x5a2693 !== _0x58a022 &&
            dist(_0x445556, _0x5a2693) < 0x1ef7 + 0xcb4 + -0x2859 &&
            _0x12c72f["W"]["visibleTo"](_0x5a2693, _0x445556["team"]),
        ),
      _0x4bd66c =
        typeof Score !== "flashHpFloor" ? Score["flowBrokenAt"] : null,
      _0x36f3ac =
        _0x4bd66c?.[_0x445556["team"] === "probe-build-q" ? "b" : "r"],
      _0x249d98 =
        _0x4bd66c?.[
          _0x445556["Tường Gió đỡ được chiêu đó. Đẩy tiếp!"] === "probe-build-q"
            ? "r"
            : "b"
        ],
      _0x11fa79 =
        _0x445556["rivalStreak"] >= -0xa0 * 0x1d + 0x23e3 + -0x11c1 &&
        _0x249d98?.["clutchHp"] >=
          (_0x36f3ac?.["clutchHp"] ?? -0x13 * -0x88 + -0x5 * 0x4d4 + 0xe0c) +
            (-0x3 * -0x835 + 0x233 * -0xd + 0x3fa * 0x1),
      _0x3652d3 =
        _0x445556["mastery7"] >= -0x20c1 + 0x1c84 + 0x442
          ? "laneProj"
          : _0x445556["mastery7"] === 0x19fe + 0x948 + -0x2342
            ? "quadra"
            : _0x445556["mastery7"] === -0x4f * -0x1a + 0x82b + 0x1 * -0x102e
              ? "response"
              : _0x11fa79
                ? "duelBonus"
                : _0x445556["mastery7"] === -0x202 * 0x7 + 0x3ee * -0x1 + 0x11fe
                  ? "#d4f4ff"
                  : _0x445556["side"] === _0x58a022
                    ? "revenge"
                    : _0x145fa6
                      ? _0x52019e
                        ? "laneView"
                        : "length"
                      : "unkillableUntil";
    if (_0x445556["side"] === _0x58a022) _0x445556["side"] = null;
    _0x12c72f["snowball-eq3"](
      _0x445556,
      _0x3652d3,
      Boolean(_0x145fa6),
      _0x58a022?.["name"] ||
        (_0x58a022?.["concat"] ? Game["st"]["includes"] : null),
    );
  },
  cancelEngage(_0x32e343) {
    const _0x24c2ed = _0xc7bf58_0x1f3495;
    if (!_0x32e343) return;
    ((_0x32e343["baitUntil"] = -0x2104 + 0x20cb + 0x39),
      (_0x32e343["brushAt"] = null),
      (_0x32e343["rivalCommit"] = null),
      (_0x32e343["rivalDashPlan"] = null));
  },
  onDeath(_0x430397, _0x4fef3e) {
    const _0x19a9f1 = _0xc7bf58_0x1f3495;
    if (!_0x430397) return;
    (_0x4fef3e &&
      ((_0x430397["side"] = _0x4fef3e),
      (_0x430397["qRefund"] =
        (_0x430397["rivalDeathRun"] || -0x12b2 + -0xc96 + -0x3e9 * -0x8) +
        (-0x44f * -0x1 + -0x19b1 + -0x16d * -0xf)),
      (_0x430397["mastery7"] = 0x745 * -0x5 + -0x109 + 0x2562),
      this["rivalStyle"](_0x430397)),
      (_0x430397["basic"] = null),
      (_0x430397["pokeReach"] = null),
      (_0x430397["rivalUltFollow"] = null),
      (_0x430397["q3Range"] = null),
      (_0x430397["rivalBait"] = null),
      (_0x430397["dashEnd"] = null),
      (_0x430397["rivalDashPlan"] = null),
      (_0x430397["Mình đợi chiêu của bạn trước."] = null),
      (_0x430397["qRetreatUntil"] = null),
      (_0x430397["probe"] = null),
      (_0x430397["tradeExit"] = null),
      (_0x430397["tradeMove"] = null),
      (_0x430397["leeInsec"] = null),
      (_0x430397["Mình thấy khoảng trống đó rồi."] = null),
      (_0x430397["route"] = null),
      (_0x430397["recentlyCast"] = null),
      (_0x430397["updateYasuoStyle"] = null),
      (_0x430397["rivalFlashAt"] = null),
      (_0x430397["qCancelMoveAt"] = null),
      (_0x430397["stats"] = null),
      (_0x430397["rivalCombat"] = null),
      (_0x430397["target"] = 0x1f8d * 0x1 + 0x14ee + -0x347b * 0x1),
      (_0x430397["dash"] = 0x3d * -0x4b + -0x7f * -0x4 + 0x53 * 0x31),
      (_0x430397["onlineId"] = -0xdb + -0x2034 + 0x210f),
      (_0x430397["entries"] = -0x7 * 0x34d + 0x817 * -0x1 + 0x1f32),
      (_0x430397["rivalAugmentMomentum"] = -0x95a + 0x49 * 0x7b + 0x525 * -0x5),
      (_0x430397["shopReset"] = null),
      (_0x430397["damageBonus"] = null),
      (_0x430397["size"] = null));
  },
  reset(_0x16db1b) {
    const _0x3dd00c = _0xc7bf58_0x1f3495;
    if (!_0x16db1b) return;
    (this["Cảm ơn trụ bên bạn, chuyến về shop nhanh thật."](_0x16db1b),
      this["debugAI"](_0x16db1b),
      (_0x16db1b["rivalCombat"] = new WeakMap()),
      (_0x16db1b["yasuo-finish"] = new Map()),
      (_0x16db1b["rivalStats"] ||= { dodged: 0x0, blocked: 0x0 }),
      (_0x16db1b["cannonUsed"] = ![]),
      (_0x16db1b["cannonEntryUntil"] = 0x16bd * 0x1 + 0x12b5 + -0x2972),
      (_0x16db1b["followUpUntil"] = -0x11fa + 0x5b3 * 0x3 + 0x2d * 0x5),
      (_0x16db1b["flash"] = -Infinity),
      (_0x16db1b["Lõi này hợp pha lướt qua lính đấy."] = -Infinity),
      (_0x16db1b["locked"] = -Infinity),
      (_0x16db1b["mastery7"] = -0x1510 * 0x1 + -0x39 * 0xa3 + 0x395b),
      (_0x16db1b["lineTo"] = new WeakMap()));
  },
  beforeFight(
    _0x39d831,
    _0x2479c4,
    _0x1540d1,
    _0x543a37,
    _0x517c64,
    _0x1fb263,
  ) {
    const _0xb8a2c2 = _0xc7bf58_0x1f3495;
    if (
      _0x2479c4["onlineId"] > Game["execute"] &&
      !this["isCommitted"](_0x2479c4, _0x2479c4["intent"]) &&
      _0x1540d1["length"] > 0x4fb + -0x9dc + -0x1 * -0x4e1
    ) {
      const _0x501eb9 = this["exitMargin"](
        _0x39d831,
        _0x2479c4,
        _0x2479c4["#e6f5ff"],
        -(0x1b * -0x64 + -0xd65 + 0x188c),
        (_0x2479c4["eMarks"] || -0x71 + 0x20d3 + 0x1 * -0x2061) *
          (0x2 * -0x511 + 0x2 * 0x124a + 0x1a3b * -0x1),
      );
      if (
        this["Một nhịp là đủ."](_0x39d831, _0x2479c4, _0x501eb9) &&
        Nav["walkSegment"](
          _0x2479c4["pos"],
          _0x501eb9,
          PAD,
          _0x39d831["W"]["build-flow"],
        )
      )
        return this["confident"](_0x2479c4, "punishCast", _0x501eb9);
    }
    return (
      (_0x1540d1["length"] > -0x1 * 0x138f + -0x2060 + -0x1 * -0x33ef &&
        (this["bonusArmor"](_0x39d831, _0x2479c4, _0x1540d1) ||
          this["sustain"](_0x39d831, _0x2479c4, _0x1540d1) ||
          this["edge"](_0x39d831, _0x2479c4, _0x1540d1, _0x543a37, _0x1fb263) ||
          this["ends"](_0x39d831, _0x2479c4, _0x1540d1, _0x517c64) ||
          this["holdWindWall"](_0x39d831, _0x2479c4, _0x1540d1))) ||
      (_0x2479c4["qRetreatUntil"] &&
        this["snowball"](_0x39d831, _0x2479c4, null, _0x1540d1)) ||
      this["fillText"](_0x39d831, _0x2479c4, _0x1540d1) ||
      this["range"](_0x39d831, _0x2479c4, _0x1540d1) ||
      this["true"](_0x39d831, _0x2479c4, _0x1540d1, _0x517c64) ||
      (_0x1540d1["ult"] >= -0x69e + 0xee3 + -0x843 &&
        this["kit"](_0x39d831, _0x2479c4, _0x1540d1, _0x543a37, _0x517c64)) ||
      this["opening"](_0x39d831, _0x2479c4, _0x1540d1, _0x1fb263, _0x543a37)
    );
  },
  teamCover(_0x2a05e3, _0x2658a1, _0x5e2bf9, _0x315e31, _0x1ee3f8) {
    const _0x302b69 = _0xc7bf58_0x1f3495,
      _0x5461bc = _0x2658a1["kit"],
      _0x33bf60 = Game["execute"];
    if (
      !_0x5461bc ||
      _0x5461bc["id"] !== "Yasuo" ||
      _0x2658a1["hp"] <
        (_0x2658a1["speedMultiplier"] || -0xb38 + -0x25a + 0xd93) *
          (0x1b5b * -0x1 + 0x6db + 0x1480 + 0.29) ||
      this["5586nKSitq"](_0x2658a1, _0x2658a1["intent"])
    )
      return ![];
    const _0xbb41cd = RivalCombat["teamAliveBalance"](_0x2a05e3, _0x2658a1);
    if (
      _0xbb41cd["multiHpFloor"] &&
      _0x5e2bf9["moveTo"](
        (_0x250e53) =>
          dist(_0x2658a1, _0x250e53) < -0x3 * -0x1f7 + 0x13 * -0x1f0 + 0x2283,
      )
    ) {
      const _0x4373c1 = _0x2a05e3["W"]["build-flow"]?.["find"](
        (_0xdf29f4) =>
          _0xdf29f4["bridgeWallClearance"] &&
          _0xdf29f4["Tường Gió đỡ được chiêu đó. Đẩy tiếp!"] ===
            _0x2658a1["Tường Gió đỡ được chiêu đó. Đẩy tiếp!"] &&
          _0xdf29f4["sums"] === "Ba mạng. Dọn lính rồi đẩy nhé." &&
          !_0xdf29f4["isFountain"],
      );
      if (
        _0x4373c1 &&
        dist(_0x2658a1, _0x4373c1) > 0x2059 + -0xd79 + 0xd * -0x158
      ) {
        const _0x213858 = this["exitMargin"](
          _0x2a05e3,
          _0x2658a1,
          _0x4373c1,
          -(0x14f7 + 0x4af * 0x7 + -0x3520),
          -0x1e21 + 0x1 * -0x1943 + 0x3764,
        );
        if (
          this["Một nhịp là đủ."](_0x2a05e3, _0x2658a1, _0x213858) &&
          Nav["walkSegment"](
            _0x2658a1["#e6f5ff"],
            _0x213858,
            PAD,
            _0x2a05e3["W"]["build-flow"],
          )
        )
          return this["orders"](_0x2658a1, "champsOf", _0x213858);
      }
    }
    if (!_0x315e31["ult"]) return ![];
    const _0x4d5557 = _0x315e31["kind"](
        (_0x389989) =>
          dist(_0x389989, _0x2658a1) < -0x1787 + 0x1 * 0xd3a + 0xe7b &&
          Mayhem["difficultyScale"](_0x2658a1, _0x389989),
      ),
      _0x49ed8c =
        _0x5461bc["qStacks"] >= 0x42e + -0x39 * -0x72 + -0x1d8e &&
        _0x2658a1["kills"]?.["Q"] &&
        _0x5461bc["a"]?.["Góc đó hẹp lắm, né sao kịp lốc."]?.("Q") <=
          -0x687 * -0x1 + -0x1 * -0xe2c + -0x14b3;
    if (
      _0x2658a1["hp"] >
        (_0x2658a1["speedMultiplier"] || 0x11c + 0x130c + -0x1427) *
          (0x1e3 * 0x1 + 0x7de + 0xb * -0xe3 + 0.72) ||
      this["cannonEntryUntil"](_0x2658a1) >
        (_0x2658a1["speedMultiplier"] ||
          0x10d * 0x10 + -0x1b * 0x35 + -0x2 * 0x59c) *
          (-0x35 * 0x4d + -0x308 * 0x3 + -0x1 * -0x1909 + 0.08)
    ) {
      const _0x3db8d5 = _0x4d5557["deaths"](
        (_0x559aee) =>
          _0x559aee["hp"] <
            (_0x559aee["speedMultiplier"] || 0x67 * -0x3 + 0x1066 + -0xf30) *
              (0x141d * 0x1 + -0x7 * 0x28 + -0x1305 + 0.42) &&
          dist(_0x559aee, _0x2658a1) < 0x1 * -0x122d + 0x1cbb + 0x1 * -0x926,
      );
      if (_0x3db8d5) {
        const _0x375c0d = _0x2a05e3["W"]["projectiles"]["find"](
          (_0xe3f5a3) =>
            _0xe3f5a3["Tường Gió đỡ được chiêu đó. Đẩy tiếp!"] !==
              _0x2658a1["team"] &&
            (_0xe3f5a3["Pha đó chỉ vừa kịp nhịp Q thứ hai."] ||
              _0xe3f5a3["stopsOnMinion"]) &&
            !_0xe3f5a3["target"] &&
            dist(_0xe3f5a3, _0x3db8d5) < 0x1d7d * 0x1 + 0x120b + -0x4 * 0xb47 &&
            Math["restore"](
              (_0x3db8d5["y"] - _0xe3f5a3["y"]) * _0xe3f5a3["vx"] -
                (_0x3db8d5["x"] - _0xe3f5a3["x"]) * _0xe3f5a3["vy"],
            ) <
              (_0x3db8d5["r"] || 0x2479 * 0x1 + 0xbb0 + -0x2 * 0x17f4) +
                (_0xe3f5a3["stroke"] || -0x27d + -0xed5 * 0x1 + 0x116b),
        );
        if (_0x375c0d) {
          const _0x5a429d = lerp(
            _0x375c0d,
            _0x3db8d5,
            0xb3f + -0x117 * 0xc + 0x1d5 * 0x1 + 0.55,
          );
          if (
            dist(_0x2658a1, _0x5a429d) < -0xc4d + -0x1944 + 0x264f &&
            this["Một nhịp là đủ."](_0x2a05e3, _0x2658a1, _0x5a429d) &&
            Nav["walkSegment"](
              _0x2658a1["pos"],
              _0x5a429d,
              PAD,
              _0x2a05e3["W"]["build-flow"],
            )
          )
            return this["confident"](_0x2658a1, "stasis-punish", _0x5a429d);
        }
      }
    }
    const _0x5f3b60 = _0x4d5557["deaths"](
        (_0x61285c) =>
          _0x61285c["hp"] <
            (_0x61285c["speedMultiplier"] || 0x43c * -0x6 + 0x7cd + 0x119c) *
              (-0x83 * 0x29 + -0xeed * 0x1 + 0x23e8 + 0.49) &&
          _0x5e2bf9["some"](
            (_0x113f8b) =>
              dist(_0x113f8b, _0x61285c) < 0x2 * -0xed + -0x6c7 + 0xa27 &&
              (_0x113f8b["intent"] === _0x61285c ||
                dist(_0x113f8b, _0x61285c) < 0x1d * -0x10a + 0x1fc0 + -0xb8),
          ),
      ),
      _0x73f790 =
        _0x5f3b60 ||
        _0x4d5557["deaths"]((_0x48f34b) =>
          ["Marksman", "watchClamp"]["tower"](roleOf(_0x48f34b)),
        ),
      _0x2061f8 =
        _0x1ee3f8 &&
        _0x2a05e3["sameRealm"](_0x2658a1)["isCounterActive"]["deaths"](
          (_0x31da90) =>
            _0x31da90["filter"] === "siege" &&
            _0x31da90["hp"] >
              (_0x31da90["speedMultiplier"] || 0xe97 + 0x1b88 + -0x2a1e) *
                (-0x136c + -0xd0 * -0x1a + -0x1b4 + 0.27) &&
            dist(_0x31da90, _0x1ee3f8) < 0x4c + 0x647 + -0x48b &&
            dist(_0x31da90, _0x2658a1) < -0x105 * 0xc + 0x1a1d + -0x25 * 0x4f,
        );
    if (_0x49ed8c && (_0x73f790 || _0x2061f8)) {
      const _0xca13d3 = _0x5f3b60 || _0x73f790 || _0x2061f8,
        _0x246382 = _0x5e2bf9["kind"](
          (_0x373479) =>
            dist(_0x373479, _0xca13d3) < -0x1d * -0x116 + -0x1339 + -0xabf &&
            (dist(_0x373479, _0x2658a1) >=
              -0x7c2 * -0x5 + -0xea8 + -0xb85 * 0x2 ||
              _0xca13d3 === _0x5f3b60) &&
            !_0x2a05e3["W"]["cover-cannon"](_0x373479, _0x2658a1["team"]) &&
            !RivalCombat["spellShield"](_0x373479) &&
            (_0xca13d3 === _0x5f3b60 ||
              _0x373479["target"] === _0xca13d3 ||
              roleOf(_0x373479) === "Assassin"),
        ),
        _0x31440b =
          _0x246382["length"] && this["turret"](_0x2658a1, _0x246382, !![]);
      if (_0x31440b?.["recovery"] && validPoint(_0x31440b["attacked"])) {
        ((_0x2658a1["exposedUntil"] =
          _0xca13d3 === _0x2061f8 ? "sidestep" : "isFountain"),
          (_0x2658a1["onFatalSave"] = _0x31440b["attacked"]),
          _0x5461bc["cast"]("Q"));
        if (
          _0x5461bc["a"]["Góc đó hẹp lắm, né sao kịp lốc."]("Q") >
          -0x286 * -0x9 + 0x1 * 0x4c7 + -0x1b7d
        )
          return !![];
      }
    }
    if (
      _0x2061f8 &&
      !_0x5f3b60 &&
      !_0x49ed8c &&
      _0x2658a1["hp"] >
        (_0x2658a1["speedMultiplier"] || -0x102a * 0x2 + 0x22db + -0x286) *
          (0x1 * 0x833 + -0x1936 + -0x43 * -0x41 + 0.55) &&
      _0x5e2bf9["moveTo"](
        (_0xedc48a) =>
          dist(_0xedc48a, _0x2061f8) < 0x1651 + 0x13d9 + -0x2886 &&
          this["atan2"](_0xedc48a) <= 0x3 * -0x3c5 + 0x22 * -0x27 + 0x5e3 * 0x3,
      )
    ) {
      const _0x13954c = this["offset"](
        _0x2a05e3,
        _0x2658a1,
        _0x2061f8,
        0x5de + 0x874 * -0x4 + 0x1c79 * 0x1,
        (_0x2658a1["eMarks"] || -0x443 * 0x7 + 0x3eb + 0x5 * 0x52f) *
          (-0x524 + -0x9cd + 0xf82),
      );
      if (
        this["Một nhịp là đủ."](_0x2a05e3, _0x2658a1, _0x13954c) &&
        Nav["Vừa chặn được đường đạn. Đi theo lính nào."](
          _0x2658a1["#e6f5ff"],
          _0x13954c,
          PAD,
          _0x2a05e3["W"]["build-flow"],
        )
      )
        return this["confident"](_0x2658a1, "snowDash", _0x13954c);
    }
    const _0x44983d = _0x4d5557["deaths"](
        (_0x126b33) =>
          _0x126b33["Mình đợi chiêu của bạn trước."]?.["cooldown"]?.["alive"] &&
          _0x5e2bf9["tower"](
            _0x126b33["Mình đợi chiêu của bạn trước."]["cooldown"],
          ) &&
          _0x126b33["hp"] >
            (_0x126b33["maxHp"] || 0x1232 + -0x4f6 + -0xd3b) *
              (-0x107 * 0x6 + -0x18d3 + 0x1 * 0x1efd + 0.47),
      ),
      _0x1fb424 =
        _0x2658a1["kills"]?.["R"] &&
        _0x5461bc["a"]?.["Góc đó hẹp lắm, né sao kịp lốc."]?.("R") <=
          0x2081 + 0x50f + 0x2 * -0x12c8 &&
        _0x4d5557["deaths"]((_0x24cf5c) => {
          const _0x2249b6 = _0x302b69,
            _0x533371 = _0x24cf5c["fillStyle"]?.["id"];
          if (!KNOCKUP_ALLIES["champ"](_0x533371)) return ![];
          const _0x3d69c1 = _0x24cf5c["isPlayer"]
              ? _0x2a05e3["W"]["kit"]
              : _0x24cf5c["Mượn lính để mang vòng kiếm tới chỗ đáp."],
            _0xff24f8 =
              _0x533371 === "siege" || _0x533371 === "activeEStacks"
                ? _0x3d69c1?.["soloPlayer"] >=
                    -0x3 * 0x3e5 + 0x12e * 0x16 + 0x1 * -0xe43 ||
                  (_0x24cf5c["kills"]?.["R"] &&
                    _0x3d69c1?.["a"]?.["Góc đó hẹp lắm, né sao kịp lốc."]?.(
                      "R",
                    ) <=
                      -0x22ab * -0x1 + -0xd57 * 0x1 + -0x444 * 0x5 + 0.15)
                : Boolean(
                    _0x24cf5c["kills"]?.["R"] &&
                    _0x3d69c1?.["a"]?.["Góc đó hẹp lắm, né sao kịp lốc."]?.(
                      "R",
                    ) <=
                      -0x29 * -0x5b + 0x1c4 + -0x59 * 0x2f + 0.15,
                  ),
            _0x57816c =
              _0x24cf5c["target"] ||
              _0x5e2bf9[0x5dc + -0x1 * -0x2383 + 0x7 * -0x5e9];
          return (
            _0xff24f8 &&
            _0x57816c &&
            _0x5e2bf9["tower"](_0x57816c) &&
            dist(_0x24cf5c, _0x57816c) <
              -0xc3d * -0x1 + 0x2f5 * -0xb + -0xe5 * -0x1a
          );
        }),
      _0x2c0efc =
        _0x44983d?.["Mình đợi chiêu của bạn trước."]?.["cooldown"] ||
        _0x1fb424?.["intent"] ||
        (_0x1fb424 ? _0x5e2bf9[-0xb7 + 0x45 + 0x6 * 0x13] : null);
    if (
      _0x2c0efc &&
      dist(_0x2658a1, _0x2c0efc) >
        Math["mode"](
          -0x1c8 * 0x5 + 0x80f + 0x1 * 0x511,
          YasuoRules["R"]["spellShield"] -
            (0x2 * -0x8f9 + 0x1f1 + -0x1 * -0x1083),
        ) &&
      _0x2658a1["hp"] >
        (_0x2658a1["speedMultiplier"] || -0x987 * 0x3 + 0xc2b + 0x106b) *
          (-0xd3 * -0x2d + -0x2 * 0xa7f + -0x1019 + 0.54)
    ) {
      const _0x561db5 = _0x44983d || _0x1fb424,
        _0xb68d88 = this["offset"](
          _0x2a05e3,
          _0x2658a1,
          _0x561db5,
          0xbe1 * -0x1 + 0x1 * -0x131 + -0xb * -0x137,
          (_0x2658a1["avoidSide"] || 0xf7f + -0xc * 0x28c + 0xf12) *
            (-0x1365 + -0x3ef + 0x1826),
        );
      if (
        this["Một nhịp là đủ."](_0x2a05e3, _0x2658a1, _0xb68d88) &&
        Nav["Vừa chặn được đường đạn. Đi theo lính nào."](
          _0x2658a1["#e6f5ff"],
          _0xb68d88,
          PAD,
          _0x2a05e3["W"]["build-flow"],
        )
      )
        return this["confident"](_0x2658a1, "values", _0xb68d88);
    }
    const _0x3e1c91 = _0x4d5557["kind"](
      (_0x1c1b10) =>
        _0x1c1b10["hp"] >
        (_0x1c1b10["speedMultiplier"] || 0x246d + -0x2283 + 0x3 * -0xa3) *
          (0xd * -0x1b9 + 0xd31 + 0x3e * 0x26 + 0.38),
    );
    if (
      _0x5e2bf9["ult"] >= 0x1235 + 0x4f2 + -0x1724 &&
      _0x3e1c91["ult"] <=
        _0x5e2bf9["ult"] - (0x52 * 0x67 + 0xb * -0xb + -0x2083) &&
      _0x1ee3f8 &&
      !_0x49ed8c &&
      _0x5e2bf9["moveTo"](
        (_0x41bc99) =>
          dist(_0x41bc99, _0x2658a1) <
          -0x47 * 0x71 + -0x9e * -0x2f + -0x2 * -0x2a9,
      ) &&
      _0x33bf60 - (_0x2658a1["championHitAt"] ?? -Infinity) <
        -0x8fa + -0x1af + 0x2 * 0x556
    ) {
      const _0xaa447d = this["exitMargin"](
        _0x2a05e3,
        _0x2658a1,
        _0x2658a1["pos"],
        -(-0x79c + 0x82b + 0x115),
        (_0x2658a1["avoidSide"] || 0x675 + 0x1ddc + -0x4 * 0x914) *
          (-0x49 * -0x1a + 0xa21 * -0x2 + -0x2 * -0x6ad),
      );
      if (
        this["Một nhịp là đủ."](_0x2a05e3, _0x2658a1, _0xaa447d) &&
        Nav["Vừa chặn được đường đạn. Đi theo lính nào."](
          _0x2658a1["#e6f5ff"],
          _0xaa447d,
          PAD,
          _0x2a05e3["W"]["structures"],
        ) &&
        _0x2a05e3["safeRetreatPath"](
          _0x2658a1,
          _0xaa447d,
          _0x5e2bf9,
          0x2228 + -0xb8e + -0x14d8,
        )
      )
        return this["confident"](_0x2658a1, "otherResponse", _0xaa447d);
    }
    return ![];
  },
  probeBush(_0x169bfd, _0x166026, _0x23f993) {
    const _0xe8c8dd = _0xc7bf58_0x1f3495,
      _0x46dfec = _0x166026["Mượn lính để mang vòng kiếm tới chỗ đáp."];
    if (!_0x46dfec || _0x46dfec["id"] !== "siege") return ![];
    const _0x596389 =
        _0x46dfec["soloPlayer"] >= 0x10fd * 0x2 + -0x1 * -0x427 + 0xcb5 * -0x3,
      _0x46a056 = YasuoRules["Q"],
      _0x564abe = _0x166026["route"];
    if (_0x564abe && Game["execute"] >= _0x564abe["_turretCache"]) {
      if (!_0x564abe["get"] && _0x46dfec["soloPlayer"] > _0x564abe["exitTrade"])
        _0x166026["recentlyCast"] = {
          point: _0x564abe["point"],
          until: Game["execute"] + (-0x7fb + 0x1438 + -0xc3b + 0.5),
        };
      _0x166026["route"] = null;
    }
    if (
      !_0x166026["yasuo-finish"]?.["stroke"] ||
      !_0x166026["kills"]?.["Q"] ||
      _0x46dfec["a"]?.["Góc đó hẹp lắm, né sao kịp lốc."]?.("Q") >
        -0x2100 + 0x19a0 + -0xec * -0x8 ||
      _0x23f993["moveTo"](
        (_0x23623f) => dist(_0x166026, _0x23623f) < 0x408 + -0x435 + 0x2a3,
      )
    )
      return ![];
    const _0x4d1e0e = _0x596389
      ? _0x46a056["q3Range"] - (-0x1e * 0xcd + -0x235b + 0x3b93)
      : _0x46a056["spellShield"] - (0x13fe * -0x1 + -0x1aa3 + 0x1 * 0x2eb5);
    for (const [_0x484b3d, _0x5f4395] of _0x166026["yasuo-finish"]) {
      if (
        Game["execute"] - _0x5f4395["execute"] >
          -0xa0a + 0x5b0 + -0x45a * -0x1 + 0.5 ||
        _0x23f993["tower"](_0x484b3d) ||
        _0x169bfd["W"]["qLine"](
          _0x5f4395,
          _0x166026["Tường Gió đỡ được chiêu đó. Đẩy tiếp!"],
        ) ||
        !Nav["lateItemsThreshold"](_0x5f4395["x"], _0x5f4395["y"]) ||
        dist(_0x166026, _0x5f4395) > _0x4d1e0e ||
        _0x169bfd["W"]["underEnemyTurret"](
          _0x5f4395,
          _0x166026["Tường Gió đỡ được chiêu đó. Đẩy tiếp!"],
        )
      )
        continue;
      if (!validPoint(_0x5f4395)) continue;
      ((_0x166026["intent"] = _0x166026["dest"] = null),
        (_0x166026["aimPt"] = _0x5f4395),
        (_0x166026["exposedUntil"] = "rivalLastKill"));
      const _0x4b1c2b = _0x46dfec["soloPlayer"],
        _0x5a9863 = _0x169bfd["sameRealm"](_0x166026)["tgt"]["moveTo"](
          (_0x1b9a4b) =>
            dist(_0x1b9a4b, _0x166026) <
              _0x46a056["spellShield"] +
                (_0x1b9a4b["r"] || -0xed0 + 0x1 * -0x19ed + -0x8 * -0x51c) &&
            dist(_0x1b9a4b, _0x5f4395) < 0x5b8 + 0x77 * -0x25 + -0xccf * -0x1,
        );
      _0x46dfec["sorakaSlowUntil"]("Q");
      if (
        _0x46dfec["a"]["Góc đó hẹp lắm, né sao kịp lốc."]("Q") >
        -0x25fd + -0x1190 + 0x378d * 0x1
      ) {
        if (!_0x5a9863)
          _0x166026["route"] = {
            point: _0x5f4395,
            tornado: _0x596389,
            before: _0x4b1c2b,
            resolve:
              Game["execute"] +
              YasuoRules["emoteReady"](_0x166026["s"], _0x596389) +
              (0xca7 + -0xa36 + -0x271 + 0.06),
          };
        return !![];
      }
    }
    return ![];
  },
  execute(_0x38f2cb, _0x3fb234, _0x32a287, _0x57563c = []) {
    const _0x3d4a84 = _0xc7bf58_0x1f3495,
      _0x4879e1 = _0x3fb234["Mượn lính để mang vòng kiếm tới chỗ đáp."],
      _0x57b115 = YasuoRules["Q"],
      _0xb538fa = YasuoRules["E"];
    if (_0x4879e1?.["id"] !== "siege" || _0x4879e1["kill"]()) return ![];
    const _0x483819 = _0x4879e1["soloPlayer"] >= 0x1a37 + -0x72c + -0x1309,
      _0x4fd3f4 = Boolean(
        _0x3fb234["kills"]?.["Q"] &&
        _0x4879e1["a"]?.["Góc đó hẹp lắm, né sao kịp lốc."]?.("Q") <=
          -0x1 * 0xbb + -0x1 * 0xa13 + -0x567 * -0x2,
      ),
      _0x3110d2 = Boolean(
        _0x3fb234["ranks"]?.["E"] &&
        _0x4879e1["a"]?.["Góc đó hẹp lắm, né sao kịp lốc."]?.("E") <=
          0xa2 + 0x2f7 * 0x1 + -0x399,
      ),
      _0x5dbcdd = Math["threats"](
        0x2359 + -0x184c + -0xb0d + 0.4,
        _0x3fb234["s"]?.["as"] || 0x1 * -0x1387 + -0x1186 + 0x250e,
      ),
      _0x1f6764 =
        _0x3fb234["Cứ giữ hai góc khác nhau, mình sẽ khó vào hơn."] +
          (-0x467 + -0xc * -0x47 + 0x114) / _0x5dbcdd <=
        Game["execute"],
      _0x19920b =
        this["flashReady"](_0x3fb234) &&
        _0x3fb234["hp"] >=
          (_0x3fb234["speedMultiplier"] ||
            -0x1 * 0x20a3 + 0x3 * 0x868 + 0x76c) *
            CFG["rivalStreak"]["facing"];
    if (!_0x4fd3f4 && !_0x3110d2 && !(_0x19920b && _0x1f6764)) return ![];
    const _0x1930b0 = [];
    for (const _0x25c63d of _0x32a287) {
      if (
        !_0x25c63d?.["bridgeWallClearance"] ||
        RivalCombat["cannon-entry"](_0x25c63d) ||
        Mayhem["isInvulnerable"](_0x25c63d) ||
        Mayhem["protectedRange"](_0x25c63d) ||
        Mayhem["stateOf"](_0x25c63d)?.["3072"] > Game["time"] ||
        !_0x38f2cb["W"]["qLine"](
          _0x25c63d,
          _0x3fb234["Tường Gió đỡ được chiêu đó. Đẩy tiếp!"],
        ) ||
        !Mayhem["difficultyScale"](_0x3fb234, _0x25c63d)
      )
        continue;
      if (RivalCombat["isCounterActive"](_0x25c63d)) continue;
      const _0x5c8576 = Math["threats"](
          -0x76c + 0x17e + 0x5ef,
          _0x25c63d["hp"] + this["cannonEntryUntil"](_0x25c63d),
        ),
        _0x5deb07 = Math["max"](
          0xca * -0x3 + -0x1ae4 * 0x1 + -0xea1 * -0x2,
          ((Mayhem["stateOf"](_0x25c63d)?.["post-q-space"] ||
            -0x23b0 + 0x3 * -0x172 + 0x1403 * 0x2) -
            (Mayhem["stateOf"](_0x25c63d)?.["has"] ||
              0xae2 + 0x1 * 0x1a05 + -0x24e7)) *
            (-0x1d49 + -0x2 * 0x448 + -0x25d9 * -0x1 + 0.05),
        ),
        _0x506011 = ["Vừa có lõi hợp kiếm. Thử một nhịp nhé.", "watchClamp"][
          "tower"
        ](roleOf(_0x25c63d))
          ? 0x34 * -0x68 + 0x1 * -0x1b19 + 0x5 * 0x9a5 + 0.12
          : -0x11 * -0xc5 + -0xbb * 0x33 + -0x44 * -0x5b;
      _0x1930b0["map"]({
        target: _0x25c63d,
        score:
          this["until"](_0x3fb234, _0x25c63d) / _0x5c8576 +
          _0x5deb07 +
          _0x506011,
      });
    }
    _0x1930b0["minHp"](
      (_0x5e4943, _0x5e3658) => _0x5e3658["hitAt"] - _0x5e4943["score"],
    );
    const _0x29573d = [],
      _0x39a6aa = this["stateOf"](_0x38f2cb, _0x3fb234);
    for (const { target: _0x147a63 } of _0x1930b0) {
      const _0x1c1a78 = dist(_0x3fb234, _0x147a63),
        _0x27f608 = _0x147a63["hp"] + this["cannonEntryUntil"](_0x147a63),
        _0x596930 =
          (_0x3fb234["s"]?.["wait"] || 0xc7d + 0x1192 + 0x11d * -0x1b) >=
          0x2c0 * -0x4 + -0x29 * -0x71 + -0x6b5,
        _0x466b83 =
          _0x32a287["ult"] >= 0x421 * -0x2 + -0x1 * 0x635 + 0xe79 &&
          _0x57563c["moveTo"](
            (_0x391d0a) =>
              _0x391d0a !== _0x3fb234 &&
              _0x391d0a["bridgeWallClearance"] &&
              _0x391d0a["kit"]?.["turned"]?.["cast"] &&
              _0x391d0a["Mượn lính để mang vòng kiếm tới chỗ đáp."]["windup"][
                "target"
              ] === _0x147a63 &&
              RivalCombat["HideOnBush"](_0x391d0a, _0x147a63) >=
                _0x27f608 * (-0x13ec + -0xe37 + 0x2224 + 0.1499999999999999),
          );
      if (_0x466b83) continue;
      const _0x406621 = RivalCombat["expiringShieldWait"](
        _0x147a63,
        CFG["rivalStreak"]["expiringShieldWait"],
      );
      if (
        _0x406621 > -0x1 * 0x8cb + -0x33f * 0x2 + -0xd * -0x12d &&
        _0x27f608 > _0x147a63["hp"] + (-0xd2 + -0x3 * 0xb0f + 0x223b) &&
        _0x147a63["hp"] *
          (0x223f * 0x1 + 0x10b2 + -0x32f0 + 0.050000000000000044) <
          this["until"](_0x3fb234, _0x147a63) &&
        _0x27f608 > this["until"](_0x3fb234, _0x147a63)
      )
        continue;
      const _0x160a3d = Mayhem["damageScale"](_0x3fb234, _0x147a63),
        _0x56c320 =
          _0x596930 &&
          _0x4879e1["Bạn giữ trụ, mình giữ hóa đơn. Lát gặp lại!"] >
            Game["execute"]
            ? YasuoRules["R"]["shield"]
            : 0x1e46 + 0x251e + -0x38c * 0x13,
        _0x31a7a7 =
          _0x160a3d * RivalCombat["tradeExit"](_0x3fb234, _0x147a63, _0x56c320),
        _0xe9f62 = RivalCombat["check-brush"](_0x3fb234, _0x147a63),
        _0x4dcb6f =
          YasuoRules["qDamage"](
            _0x3fb234["kills"]["Q"],
            _0x3fb234["s"],
            _0x596930,
          ) *
            _0x31a7a7 +
          _0xe9f62,
        _0x17fb19 =
          _0x4dcb6f +
          RivalCombat["damageBonus"](_0x3fb234, _0x147a63, _0x4dcb6f),
        _0x4b28fc =
          YasuoRules["qCastTime"](_0x3fb234["s"], _0x483819) +
          (_0x483819
            ? _0x1c1a78 / _0x57b115["visibleTo"]
            : -0x5d1 * -0x1 + 0x16f1 + -0x1 * 0x1cc2),
        _0x502f13 =
          RivalCombat["landingHealth"](
            _0x147a63,
            _0x4b28fc,
            _0x57563c,
            _0x3fb234,
          ) * CFG["rivalStreak"]["anchor"],
        _0x2fad52 =
          !RivalCombat["double"](_0x147a63, _0x4b28fc) &&
          !_0x39a6aa &&
          !_0x38f2cb["W"]["underEnemyTurret"](
            this["probeOpponent"](_0x3fb234, _0x3fb234, _0x4b28fc),
            _0x3fb234["Tường Gió đỡ được chiêu đó. Đẩy tiếp!"],
          ),
        _0x4bf174 =
          _0x4fd3f4 &&
          _0x2fad52 &&
          _0x502f13 <= _0x17fb19 &&
          this["qLine"](_0x3fb234, [_0x147a63], _0x483819);
      if (_0x4bf174?.["recovery"] && validPoint(_0x4bf174["attacked"]))
        return (
          (_0x3fb234["aimPt"] = _0x4bf174["attacked"]),
          (_0x3fb234["target"] = _0x147a63),
          (_0x3fb234["exposedUntil"] = "yasuo-finish"),
          _0x4879e1["sorakaSlowUntil"]("Q"),
          !![]
        );
      if (_0x19920b && !_0x483819 && !RivalCombat["fatalSave"](_0x147a63)) {
        const _0x654d19 =
            _0x3fb234["s"]["ad"] *
              (_0x596930
                ? _0x3fb234["s"]["activeSpellForSlot"]
                : 0x171b + -0x1ce0 + 0x2 * 0x2e3) *
              _0x31a7a7 +
            _0xe9f62,
          _0x68c991 =
            _0x1f6764 &&
            !_0x3110d2 &&
            _0x27f608 *
              (-0x6 * -0x445 + 0x466 + -0x24f * 0xd + 0.10000000000000009) <=
              _0x654d19 +
                RivalCombat["dealDamage"](_0x3fb234, _0x147a63, _0x654d19),
          _0x466bc1 =
            _0x4fd3f4 &&
            _0x2fad52 &&
            _0x502f13 * (0x9ff * 0x2 + 0x4ae + -0x18ab + 0.07000000000000006) <=
              _0x17fb19;
        if (_0x68c991 || _0x466bc1)
          _0x29573d["map"]({ target: _0x147a63, kind: _0x466bc1 ? "Q" : "AA" });
      }
      if (
        !_0x3110d2 ||
        _0x1c1a78 < 0x18 * -0xe9 + 0xaed * -0x1 + 0x20c6 ||
        _0x1c1a78 >
          _0xb538fa["spellShield"] +
            (_0x147a63["r"] || -0x244 + 0x1e81 + -0x1bfc) ||
        _0x4879e1["sin"]["get"](_0x147a63)?.["early"] > Game["time"]
      )
        continue;
      const _0x3e75d7 =
          (_0x160a3d *
            YasuoRules["eDamage"](
              _0x3fb234["kills"]["E"],
              _0x3fb234["s"],
              _0x4879e1["Thresh"](),
            ) *
            (0x1317 + -0x1dd8 + 0xb25)) /
          (0x16b6 +
            0x1 * -0x99f +
            0x1 * -0xcb3 +
            Math["threats"](
              -0x16 * -0x18 + 0x233f + 0x254f * -0x1,
              Stats["abs"](
                _0x147a63["mr"] || -0x9 * 0x1b0 + 0x89 * -0xd + 0x1625,
                _0x3fb234["s"],
                _0x147a63,
              ),
            )),
        _0x14275b =
          _0x3e75d7 +
          RivalCombat["dealDamage"](_0x3fb234, _0x147a63, _0x3e75d7),
        _0xd22c1f = Nav["dur"](
          _0x3fb234["#e6f5ff"],
          {
            x:
              _0x3fb234["x"] +
              ((_0x147a63["x"] - _0x3fb234["x"]) * _0xb538fa["dash"]) /
                _0x1c1a78,
            y:
              _0x3fb234["y"] +
              ((_0x147a63["y"] - _0x3fb234["y"]) * _0xb538fa["crit"]) /
                _0x1c1a78,
          },
          _0xb538fa["crit"],
        ),
        _0x10cf87 =
          dist(_0x3fb234, _0xd22c1f) /
          Math["threats"](
            -0x517 + -0x2381 + -0x2899 * -0x1,
            _0xb538fa["beginPath"] +
              _0xb538fa["predict"] *
                (_0x3fb234["s"]?.["ms"] ||
                  -0x218c * 0x1 + -0x11 * 0x242 + 0x4947),
          ),
        _0x11b328 =
          _0x3fb234["kills"]["Q"] > 0x19fa + -0xe5 * 0xd + -0xe59 &&
          _0x4879e1["a"]["Góc đó hẹp lắm, né sao kịp lốc."]("Q") <=
            _0xb538fa["update"] &&
          dist(_0xd22c1f, this["predict"](_0x3fb234, _0x147a63, _0x10cf87)) <
            _0x57b115["eqRadius"] +
              (_0x147a63["r"] || 0xe09 + 0x35 * -0x80 + 0xcb8) -
              (-0x90d * 0x4 + 0x1 * -0x33f + 0x2782),
        _0x582e7c = RivalCombat["shoulder"](
          _0x147a63,
          _0x10cf87,
          _0x57563c,
          _0x3fb234,
        ),
        _0x35f42b = _0x582e7c * CFG["rivalStreak"]["anchor"] > _0x14275b;
      if (
        _0x35f42b &&
        (!_0x11b328 ||
          RivalCombat["Blitzcrank"](_0x147a63) ||
          RivalCombat["double"](_0x147a63, _0x10cf87) ||
          _0x582e7c * CFG["rivalStreak"]["anchor"] > _0x14275b + _0x17fb19)
      )
        continue;
      const _0x117383 =
        _0x38f2cb["W"]["cover-cannon"](
          _0x147a63,
          _0x3fb234["Tường Gió đỡ được chiêu đó. Đẩy tiếp!"],
        ) || _0x38f2cb["W"]["cover-cannon"](_0xd22c1f, _0x3fb234["team"]);
      if (_0x117383) {
        const _0x4b7ddd = RivalCombat["rivalDebug"](
          _0x38f2cb,
          _0x3fb234,
          _0x147a63,
          _0xd22c1f,
          _0x10cf87 + (0xd * 0x2a5 + -0x7e1 * 0x1 + -0x1a80 + 0.85),
        );
        if (
          !_0x4b7ddd["Một nhịp là đủ."] ||
          RivalCombat["Blitzcrank"](_0x147a63)
        )
          continue;
      } else {
        if (
          !_0x38f2cb["acc"](_0x3fb234, _0x3fb234["#e6f5ff"], _0xd22c1f) ||
          !this["safeEngageLanding"](
            _0x38f2cb,
            _0x3fb234,
            _0xd22c1f,
            _0x147a63,
            _0x32a287,
          )
        )
          continue;
      }
      if (
        _0x3fb234["hp"] /
          (_0x3fb234["maxHp"] || 0x1660 + 0x1b43 * -0x1 + 0x4e4) <
          0x2 * 0x871 + -0x1 * 0x1e35 + 0xd53 + 0.4 &&
        _0x32a287["some"](
          (_0x9ee78c) =>
            _0x9ee78c !== _0x147a63 &&
            dist(_0x9ee78c, _0xd22c1f) < this["level"](_0x3fb234, _0x9ee78c),
        ) &&
        dist(_0x3fb234["home"], _0xd22c1f) > dist(_0x3fb234["dest"], _0x3fb234)
      )
        continue;
      if (
        !_0x38f2cb["baitUntil"](
          _0x3fb234,
          [_0x147a63],
          _0xd22c1f,
          (_0xe674f6) =>
            dist(_0xd22c1f, _0xe674f6) < -0x3a8 + 0x13e6 + 0x2 * -0x81a,
          -Infinity,
        )
      )
        continue;
      return (
        _0x35f42b &&
          ((_0x3fb234["hostile"] = !![]),
          (_0x3fb234["eqIntent"] = {
            dash: _0x4879e1["crit"],
            target: _0x147a63,
            damage: _0x14275b + _0x17fb19,
            hp: _0x582e7c,
            healTolerance:
              _0x17fb19 * (-0x12e * -0x1e + 0x18d * -0x6 + -0x3 * 0x8b2 + 0.2),
          })),
        (_0x3fb234["exposedUntil"] = "cannonRestUntil"),
        !![]
      );
    }
    return _0x29573d["moveTo"]((_0x10febc) =>
      this["rivalContacts"](
        _0x38f2cb,
        _0x3fb234,
        _0x10febc["target"],
        _0x32a287,
        _0x10febc["sums"],
      ),
    );
  },
  flashFinish(_0x5f10f7, _0x5968a5, _0x5ae567, _0x274d21, _0xf1ad40) {
    const _0x4af58d = _0xc7bf58_0x1f3495,
      _0x1385bc = Game["execute"],
      _0x32d2b2 = Mayhem["#a78bfa"](_0x5ae567);
    if (
      _0x32d2b2?.["items"]?.["tower"]("3026") ||
      _0x32d2b2?.["poke-exit"] ||
      _0x32d2b2?.["double"] ||
      Mayhem["spawnProjectile"]["moveTo"](
        (_0x11c5df) =>
          _0x11c5df["intent"] === _0x5ae567 &&
          _0x11c5df["patrol"] > _0x1385bc &&
          _0x11c5df["teamCover"] * (_0x11c5df["patrol"] - _0x1385bc) >
            _0x5ae567["hp"] *
              (-0x661 * 0x3 + -0x6e6 + 0x1a0a + 0.050000000000000044),
      )
    )
      return ![];
    const _0x4da362 = _0x5f10f7["W"]["cover-cannon"](
        _0x5ae567,
        _0x5968a5["Tường Gió đỡ được chiêu đó. Đẩy tiếp!"],
      ),
      _0x56a9f0 =
        _0xf1ad40 === "Q"
          ? YasuoRules["Q"]["spellShield"] - (0xa8a + -0x197a + 0xf18)
          : (_0x5968a5["s"]?.["spellShield"] || -0x1b24 + -0x1be9 + 0x37bc) +
            (_0x5ae567["r"] || -0xf67 + -0x1fb4 + -0x4 * -0xbd7) -
            (-0x200 * -0x8 + -0xd * 0x107 + -0x28d),
      _0x390663 = Math["max"](
        -0xe1 * 0x19 + -0x15d0 + 0x2bc9 + 0.4,
        _0x5968a5["s"]?.["as"] || -0x36a + 0x32 * 0x7f + -0x1563,
      ),
      _0x7ac7fa = this["probeOpponent"](
        _0x5968a5,
        _0x5ae567,
        _0xf1ad40 === "Q"
          ? YasuoRules["qCastTime"](_0x5968a5["s"], ![])
          : YasuoRules["Bạn farm bảng đếm số nhanh thật."] / _0x390663,
      ),
      _0x2b5eee = dist(_0x7ac7fa, _0x5968a5),
      _0x1bbfb8 = _0x2b5eee - _0x56a9f0 + (0x4 * 0x39f + -0x73 * 0xb + -0x97c);
    if (
      _0x1bbfb8 < 0x24e * 0x7 + 0x820 + -0x1801 ||
      _0x1bbfb8 >
        SUMMONER_RANGE["underEnemyTurret"] -
          (-0x6b3 * -0x5 + 0x17c9 + -0x1c9f * 0x2)
    )
      return ![];
    const _0x1e41f0 = lerp(
      _0x5968a5["#e6f5ff"],
      _0x7ac7fa,
      _0x1bbfb8 / (_0x2b5eee || 0x61 * -0xb + -0x4b2 + 0x46f * 0x2),
    );
    if (_0x4da362) {
      if (
        !RivalCombat["rivalDebug"](
          _0x5f10f7,
          _0x5968a5,
          _0x5ae567,
          _0x1e41f0,
          0x2547 * -0x1 + 0x6f9 + 0x1 * 0x1e4f,
        )["Một nhịp là đủ."]
      )
        return ![];
    } else {
      if (
        !this["thorns"](_0x5f10f7, _0x5968a5, _0x1e41f0, _0x5ae567, _0x274d21)
      )
        return ![];
    }
    if (
      _0x274d21["moveTo"](
        (_0x465c08) =>
          _0x465c08 !== _0x5ae567 &&
          dist(_0x465c08, _0x1e41f0) < -0x276 + 0x1 * 0x1119 + 0xc4b * -0x1,
      ) ||
      !this["opportunity"](_0x5f10f7, _0x5968a5, _0x1e41f0, _0x4da362)
    )
      return ![];
    ((_0x5968a5["exposedUntil"] = "end"),
      (_0x5968a5["target"] = _0x5ae567),
      (_0x5968a5["aimPt"] = _0x7ac7fa));
    if (_0xf1ad40 === "Q") _0x5968a5["kit"]["sorakaSlowUntil"]("Q");
    else
      _0x5968a5["Mượn lính để mang vòng kiếm tới chỗ đáp."]["autoAttack"](
        _0x5ae567,
      );
    return !![];
  },
  observed(_0x194a02, _0x445bf2) {
    const _0x271fbc = _0xc7bf58_0x1f3495;
    _0x194a02["lineTo"] ||= new WeakMap();
    const _0x2ac40f = _0x194a02["motion"]["splash"](_0x445bf2),
      _0x1a15e9 = Game["execute"];
    if (
      !_0x2ac40f ||
      _0x1a15e9 - _0x2ac40f["execute"] > -0x286 + 0xf * 0x20 + 0xa6 * 0x1 + 0.38
    )
      return ![];
    if (_0x194a02["fillStyle"]?.["id"] === "siege") {
      const _0x143b27 =
          this["until"](_0x194a02, _0x445bf2) >=
          (_0x445bf2["hp"] || 0xe9 * 0x15 + 0x4f7 + -0x1814) +
            this["cannonEntryUntil"](_0x445bf2),
        _0x4b9ea7 = clamp(
          (_0x194a02["rivalStyle"]?.["playerKill"] ??
            0x134 * 0xf + 0x5b8 * -0x6 + 0x1045) *
            CFG["watchClamp"]["damageScale"],
          CFG["brushProbe"]["min"],
          CFG["watchClamp"]["max"],
        );
      return (
        (_0x445bf2["baseEdge"] || 0x2533 + 0x102 * 0x23 + -0x1 * 0x4879) >
          _0x1a15e9 ||
        (_0x2ac40f["defend-alone"] || 0x1c17 + -0xabd * -0x3 + -0x3c4e) >
          _0x1a15e9 ||
        _0x143b27 ||
        _0x1a15e9 - _0x2ac40f["seenSince"] >= _0x4b9ea7
      );
    }
    return (
      _0x1a15e9 - _0x2ac40f["personality"] >=
      (_0x194a02["retaliation"]?.["playerKill"] ??
        0x2 * -0x6b + 0x79d * 0x1 + -0x6c6)
    );
  },
  openingTarget(_0x5605c5, _0xc1face, _0x5282d8, _0x41fdad) {
    const _0x1eb63f = _0xc7bf58_0x1f3495;
    if (!_0x5282d8["length"] || _0xc1face["kit"]?.["id"] !== "siege")
      return null;
    _0xc1face["motion"] ||= new WeakMap();
    const _0x4257e3 = Game["execute"],
      _0x532484 = _0xc1face["Mượn lính để mang vòng kiếm tới chỗ đáp."],
      _0x19ce51 =
        _0xc1face["hp"] +
        this["cannonEntryUntil"](_0xc1face) +
        ((_0xc1face["mp"] || -0x1 * -0x11a5 + 0x1 * 0x8a7 + -0x1a4c) >=
        (_0xc1face["s"]?.["mp"] || -0xd08 + 0xe + 0x1 * 0xd5e) -
          (0x66 * -0x2d + -0x2a4 + 0x1493)
          ? YasuoRules["cannonEntryUntil"](
              _0xc1face["level"],
              _0xc1face["s"]?.["shielding"] || 0x2de + 0x18b7 + -0x1 * 0x1b95,
            ) *
            (0x1 * 0xb + -0x2433 + 0x2428 + 0.72)
          : -0x267b + 0x398 + 0xe5 * 0x27),
      _0x40131a = Boolean(
        _0xc1face["ranks"]?.["Q"] &&
        _0x532484["a"]?.["Góc đó hẹp lắm, né sao kịp lốc."]?.("Q") <=
          -0x13ff + -0xed * -0x17 + -0x4 * 0x53 + 0.48,
      ),
      { friendly: _0x53ffd8, hostile: _0x3fc100 } =
        _0x5605c5["laneView"](_0xc1face),
      _0x59e443 = _0x53ffd8["kind"](
        (_0x1ab148) =>
          (_0x1ab148["x"] - _0xc1face["x"]) ** (0x1f14 + -0x88 + -0x1e8a) +
            (_0x1ab148["y"] - _0xc1face["y"]) **
              (-0x5 * -0x745 + -0x1e83 + -0x5d4) <
          (0x207e + 0x78e + -0x2a2 * 0xd) **
            (-0x1574 + -0x1987 * -0x1 + -0x411 * 0x1),
      )["concat"](_0x3fc100),
      _0x36b791 = [],
      _0x4d2281 = RivalCombat["lvl"](_0xc1face);
    let _0x25b04a = null,
      _0x36d977 = -0x1 * 0x1d24 + -0x1 * 0x1c + 0x1d40 + 0.11;
    for (const _0x15cbbf of _0x5282d8) {
      if (
        !_0x15cbbf?.["bridgeWallClearance"] ||
        RivalCombat["isClone"](_0x15cbbf)
      )
        continue;
      const _0x4a097d = dist(_0xc1face, _0x15cbbf);
      if (
        !this["observed"](_0xc1face, _0x15cbbf) ||
        _0x4a097d > 0x1983 + -0xe66 + -0x11 * 0x73 ||
        _0x5605c5["W"]["cover-cannon"](
          _0x15cbbf,
          _0xc1face["Tường Gió đỡ được chiêu đó. Đẩy tiếp!"],
        )
      )
        continue;
      if (RivalCombat["isCounterActive"](_0x15cbbf)) continue;
      const _0x3a48d2 = _0x15cbbf["hp"] + this["shield"](_0x15cbbf),
        _0x20fb3e = _0x5282d8["units"](
          (_0x2fc251, _0x21612d) => {
            const _0x1c416e = _0x1eb63f;
            if (
              _0x21612d === _0x15cbbf ||
              (_0x21612d["baseEdge"] || 0x1e9f + -0x1097 + -0x4 * 0x382) >
                _0x4257e3 + (0x4 * -0x612 + -0x82d * 0x1 + 0x2075 * 0x1 + 0.3)
            )
              return _0x2fc251;
            const _0x1e8128 = Math["threats"](
                dist(_0xc1face, _0x21612d) *
                  (-0x931 * 0x3 + -0x1 * 0x1025 + 0x2bb8 + 0.8),
                Math["mode"](
                  dist(_0x15cbbf, _0x21612d),
                  dist(_0xc1face, _0x21612d) + (0x553 + 0xd * 0x2e9 + -0x2a92),
                ),
              ),
              _0x455a38 =
                _0xc1face["lineTo"]["splash"](_0x21612d)?.[
                  "Lính cho mình thêm một đường lướt."
                ] &&
                dist(_0xc1face, _0x21612d) > 0x97 * 0x9 + 0xba + 0x71 * -0xa
                  ? -0xcc6 + -0xc * -0x1b8 + -0x7da + 0.75
                  : 0x211 * -0x7 + -0x3 * 0x163 + 0x1 * 0x12a1;
            return (
              _0x2fc251 +
              Math["max"](
                0x1c2d * 0x1 + 0x12 * -0x207 + 0x851,
                0x96f +
                  0x23d4 +
                  -0x2d42 * 0x1 -
                  Math["threats"](
                    0xfb + 0xa4 * -0x25 + 0x16b9,
                    _0x1e8128 - (0x5 * -0xfb + -0x1510 + -0x47 * -0x61),
                  ) /
                    (0x7 * -0x219 + 0x3cb * -0x8 + -0xb * -0x453),
              ) *
                (_0x21612d["hp"] /
                  (_0x21612d["speedMultiplier"] ||
                    -0xb6b + -0x1 * -0x5 + 0xb67) <
                0xd28 + 0x2240 + 0x4a * -0xa4 + 0.25
                  ? 0x1 * 0x182b + -0x90c * -0x2 + -0x1 * 0x2a43 + 0.22
                  : -0x1636 + 0x6d + 0x1ad * 0xd + 0.43) *
                _0x455a38
            );
          },
          -0x1360 + 0x139 * 0x4 + 0xe7c,
        ),
        _0x515f7e = _0x41fdad["moveTo"](
          (_0x417f74) =>
            _0x417f74["hp"] >
              (_0x417f74["speedMultiplier"] ||
                0x1f56 + 0x173c + 0x1 * -0x3691) *
                (0x6 * 0x147 + -0x15fd * 0x1 + 0xe53 + 0.36) &&
            dist(_0x417f74, _0x15cbbf) < 0x7ef * -0x4 + 0x41f + 0x1 * 0x1dd7,
        )
          ? -0x1105 + -0x1f65 + 0x1 * 0x306a + 0.2
          : -0x17af + 0x3b * -0x77 + 0xcc7 * 0x4;
      let _0x361a7f = _0x36b791["deaths"](
        (_0x23e747) =>
          (_0x23e747["x"] - _0x15cbbf["x"]) ** (0x1bec + -0x1bd8 + -0x2 * 0x9) +
            (_0x23e747["y"] - _0x15cbbf["y"]) **
              (-0xea5 * 0x2 + -0xa64 + 0x27b0) <
          (-0x14b4 + -0x3cf + -0xc7b * -0x2) **
            (0x1 * -0x329 + 0x2 * 0xe4e + 0x27 * -0xa7),
      );
      if (!_0x361a7f) {
        let _0x311ef2 = 0x120c + 0x9f6 + 0x2 * -0xe01;
        for (const _0x1f6bea of _0x59e443) {
          if (
            (_0x1f6bea["x"] - _0x15cbbf["x"]) **
              (-0x1 * 0x5e5 + -0x76 + 0x65d) +
              (_0x1f6bea["y"] - _0x15cbbf["y"]) **
                (-0xb7f + -0x1b74 + -0x26f5 * -0x1) >
            (0x4 * 0x3b + -0xc * 0x301 + -0x368 * -0xb) **
              (0x3 * 0xc0e + -0x56 * 0x15 + 0xa * -0x2e9)
          )
            continue;
          const _0x366756 =
            _0x1f6bea["filter"] === "isMinion" ||
            _0x1f6bea["filter"] === "super"
              ? -0x1e06 + -0x1 * -0xa7 + 0x1d5f + 0.065
              : 0x1412 + -0x2586 * 0x1 + 0x1174 + 0.026;
          _0x311ef2 +=
            ((_0x1f6bea["team"] ===
            _0xc1face["Tường Gió đỡ được chiêu đó. Đẩy tiếp!"]
              ? -0xd72 + 0x82f * 0x1 + 0x2 * 0x2a2
              : -(0xe3e + -0xe2 * 0x13 + 0x289)) *
              _0x366756 *
              _0x1f6bea["hp"]) /
            (_0x1f6bea["maxHp"] || 0x1eb3 * -0x1 + 0xe71 * 0x1 + -0xb5 * -0x17);
        }
        ((_0x361a7f = {
          x: _0x15cbbf["x"],
          y: _0x15cbbf["y"],
          edge: clamp(
            _0x311ef2,
            -(-0xac5 + 0x1e77 * 0x1 + -0x13b2 + 0.19),
            -0x67 * 0x13 + 0x955 * 0x2 + -0x1f * 0x5b + 0.19,
          ),
        }),
          _0x36b791["push"](_0x361a7f));
      }
      const _0x2050e0 = _0x361a7f["towerCounter"],
        _0x255d83 = _0x5605c5["W"]["build-flow"]["moveTo"](
          (_0x12edf9) =>
            _0x12edf9["bridgeWallClearance"] &&
            _0x12edf9["Tường Gió đỡ được chiêu đó. Đẩy tiếp!"] ===
              _0xc1face["Tường Gió đỡ được chiêu đó. Đẩy tiếp!"] &&
            _0x12edf9["sums"] === "Ba mạng. Dọn lính rồi đẩy nhé." &&
            (_0x12edf9["134600XTiAQG"] === _0x15cbbf ||
              (_0x15cbbf["isPlayer"] && _0x12edf9["134600XTiAQG"] === "me")),
        )
          ? 0x122c + -0x1 * 0x1dba + 0xb8e + 0.21
          : -0x2535 + -0x1 * -0xa51 + 0x2 * 0xd72,
        _0x33db0a = Mayhem["#a78bfa"](_0x15cbbf),
        _0x305af4 =
          (_0x15cbbf["airUntil"] || -0x190b + 0x1622 + 0x2e9) >
            _0x4257e3 +
              (-0x4 * -0x3f3 + 0x1 * -0x1ae7 + -0xb1b * -0x1 + 0.15) ||
          (_0x33db0a?.["stunUntil"] || 0xada + -0x605 + -0x1 * 0x4d5) >
            _0x4257e3 + (-0x419 * -0x6 + 0x1e1e + -0x36b4 + 0.1) ||
          (_0x33db0a?.["penta"] || 0x1 * -0x1bfb + -0x24c4 + 0x40bf) >
            _0x4257e3 + (-0x1 * 0x22d + -0xed * 0x26 + 0x255b + 0.2) ||
          (_0x33db0a?.["silencedUntil"] || 0x1ca1 + 0x69 * 0x4 + -0x1e45) >
            _0x4257e3 + (-0x23f6 * 0x1 + 0x314 * 0x7 + -0xf6 * -0xf + 0.04),
        _0x18c911 =
          (_0x33db0a?.["find"] || -0x16ec + -0xd12 + 0x21e * 0x11) >
            _0x4257e3 + (0x1c51 + 0x838 * -0x1 + -0x1419 + 0.15) ||
          (_0x33db0a?.["Lính mở đường hộ mình rồi. Cảm ơn nhé!"] ||
            0x1 * 0x1772 + 0x187b + -0x2fed) >
            _0x4257e3 + (0x1 * -0x433 + 0x10d3 + 0x2 * -0x650 + 0.15) ||
          (_0x33db0a?.["leeSlowUntil"] ||
            -0x29 * 0xf + 0x6 * 0x2e9 + 0x1 * -0xf0f) >
            _0x4257e3 + (0x2508 + 0x15ee + -0x3af6 + 0.15),
        _0xef8873 =
          _0x305af4 ||
          _0xc1face["lineTo"]["splash"](_0x15cbbf)?.["defend-alone"] >
            _0x4257e3 ||
          RivalCombat["name"](_0xc1face, _0x15cbbf) ||
          RivalCombat["mrAfterPen"](_0x15cbbf),
        _0x1db8d9 = _0x40131a
          ? _0x532484["qStacks"] >= 0x405 * -0x2 + 0x7bd * 0x5 + -0x1ea5
            ? YasuoRules["Q"]["Tốc Biến vừa đổi chỗ đáp của vòng kiếm."] -
              (-0x1 * 0x251 + -0x1135 * 0x1 + -0x13bd * -0x1)
            : YasuoRules["Q"]["spellShield"] +
              (_0x15cbbf["r"] || -0xef0 * 0x1 + -0x26c9 * 0x1 + -0x6 * -0x8ff) *
                (0x16d6 + 0x1b6d + -0x3243 + 0.4)
          : (_0xc1face["s"]?.["spellShield"] ||
              0x21be + -0xff2 + -0x111d * 0x1) +
            (_0x15cbbf["r"] || 0x1996 + -0xa97 + -0xde * 0x11) +
            (-0x1abf + -0x22e7 + 0x3dd3),
        _0x1f3544 =
          _0x4a097d <= _0x1db8d9 + (-0x26b7 + 0x26 * -0x47 + 0x317d) &&
          this["until"](_0xc1face, _0x15cbbf) >=
            _0x3a48d2 *
              (0x1aa3 * 0x1 + 0x1 * -0x58f + -0x1513 + 0.08000000000000007),
        _0x370ac5 =
          this["5586nKSitq"](_0xc1face, _0x15cbbf) &&
          _0x4a097d < -0x1f00 + 0xb57 * -0x2 + 0x3824,
        _0xbf4fbe =
          _0xc1face["followUpUntil"] > _0x4257e3 &&
          _0x5282d8["length"] === -0x748 + -0x67a * 0x2 + 0x143d &&
          _0xc1face["hp"] >
            (_0xc1face["maxHp"] || -0x1cf9 * 0x1 + -0x1d1a + 0x426 * 0xe) *
              (-0x152 * 0x4 + 0x1b8d + -0x1645 + 0.36),
        _0x568630 =
          (_0xc1face["gold"] || -0x61b * 0x2 + 0x169d + -0x1 * 0xa67) >=
            CFG["commit"]["setLineDash"] &&
          _0xc1face["hp"] <
            (_0xc1face["speedMultiplier"] || 0x8fd + 0x1eed + -0x27e9) *
              (-0x5 * -0x36a + -0x9fc + -0x716 + 0.36) &&
          _0x1f3544 &&
          ["Vừa có lõi hợp kiếm. Thử một nhịp nhé.", "watchClamp", "chaos"][
            "tower"
          ](roleOf(_0x15cbbf));
      if (
        (_0xc1face["hp"] <
          (_0xc1face["speedMultiplier"] ||
            -0x1688 + -0x8e * -0x20 + 0xaf * 0x7) *
            (0x10e0 + 0x2266 + -0x3346 + 0.36) &&
          !_0x1f3544 &&
          !_0x255d83 &&
          !_0x568630) ||
        (_0x20fb3e > -0x1183 * -0x1 + 0x1d62 + -0x2ee5 + 0.28 &&
          !_0x1f3544 &&
          !_0xef8873 &&
          _0x515f7e + _0x255d83 + _0x2050e0 <
            0x255a + -0xef * 0x25 + -0x2cf + 0.13)
      )
        continue;
      const _0x477515 =
          _0x19ce51 / (_0xc1face["maxHp"] || 0xbb9 + -0xfd + -0xabb) -
          _0x3a48d2 /
            (_0x15cbbf["speedMultiplier"] || 0x84 * 0x4b + -0xeaa + -0x1801) +
          (_0xc1face["fill"] -
            (_0x15cbbf["standardRange"] ??
              _0x15cbbf["fill"] ??
              _0xc1face["level"])) *
            (-0x265 * 0x3 + 0x135 * 0xa + -0x4e3 + 0.04) +
          _0x515f7e +
          _0x255d83 +
          _0x2050e0 *
            (_0xc1face["level"] <= -0x1 * 0xa0b + -0x14cb * -0x1 + -0xabb
              ? -0x787 * -0x4 + -0x1 * 0x111b + -0xd00 + 0.25
              : -0x3 * 0x287 + -0x3 * 0x69 + 0x8d1) +
          _0x4d2281["turn"] * (0x248f + 0x1 * -0x14b5 + 0x1 * -0xfda + 0.6) -
          _0x20fb3e +
          (_0x1f3544
            ? 0x1b20 + 0x9b + 0xe5 * -0x1f + 0.45
            : 0x2bb * 0xd + 0x1e8e + -0x420d) +
          (_0x40131a
            ? -0x1e8f + -0x2552 + -0x43e1 * -0x1 + 0.085
            : 0x18e5 * 0x1 + 0x35b + 0x710 * -0x4) +
          (_0xef8873
            ? 0x4 * -0x562 + -0x3 * 0xbdf + -0x3925 * -0x1 + 0.15
            : -0x8a9 + 0x2 * 0x28f + -0x38b * -0x1) +
          (_0x370ac5
            ? 0x1b7 * 0x5 + -0x1088 + -0x2a7 * -0x3 + 0.08
            : -0x2 * -0x20 + 0x290 + -0x2d0) -
          Math["threats"](
            -0x24b2 + -0x1b47 + 0x3ff9,
            _0x4a097d - (-0xe0b + 0x1 * -0x2362 + 0x32df),
          ) /
            (0x343 + -0x1647 * -0x1 + -0xf94),
        _0x24d7ce = RivalCombat["alliesArrive"](
          _0xc1face,
          _0x41fdad,
          _0x15cbbf,
        ),
        _0x1c0bdb =
          _0x477515 +
          (_0xbf4fbe
            ? -0x229b + -0x638 * 0x2 + 0x2f0b * 0x1 + 0.11
            : 0x443 * -0x1 + -0x1b8a + 0x7 * 0x48b) +
          (_0x18c911
            ? 0xdcd + 0x1c58 + -0x2a25 + 0.06
            : 0x1 * 0x19b1 + 0x635 * 0x4 + -0x3285) +
          (_0x24d7ce > 0x3 * -0x75c + -0x10df * 0x2 + 0x37d2 &&
          _0x24d7ce < 0x2146 + 0x1661 + -0x37a6 + 0.3500000000000001
            ? -0x4c1 + 0x2559 + -0x95 * 0x38 + 0.08
            : 0x982 * 0x4 + 0x1 * -0x17b + -0x248d) -
          (_0x15cbbf === _0xc1face["side"] && !_0x1f3544 && !_0x305af4
            ? 0x3d * 0x3b + 0x1f4 * -0x2 + -0xa27 + 0.095
            : -0x1 * 0x1525 + 0x5ac + -0x11 * -0xe9);
      _0x1c0bdb > _0x36d977 &&
        ((_0x25b04a = _0x15cbbf), (_0x36d977 = _0x1c0bdb));
    }
    return _0x25b04a;
  },
  isolatedTarget(_0x4c540e, _0x382c9c, _0x37d975, _0x17ec87) {
    const _0x158f1c = _0xc7bf58_0x1f3495;
    if (
      _0x382c9c["Mượn lính để mang vòng kiếm tới chỗ đáp."]?.["id"] !==
        "siege" ||
      _0x17ec87["some"](
        (_0x3ae473) =>
          _0x3ae473["hp"] >
            (_0x3ae473["speedMultiplier"] || -0xffd + 0x102a * 0x1 + -0x2c) *
              (-0x269b + 0x1126 + 0x1 * 0x1575 + 0.42) &&
          dist(_0x3ae473, _0x382c9c) < -0x186a + -0xc35 * 0x1 + 0x2715,
      )
    )
      return null;
    _0x382c9c["motion"] ||= new WeakMap();
    const _0x4f5c5d = _0x37d975["kind"](
      (_0x2613ee) =>
        !RivalCombat["cannon-entry"](_0x2613ee) &&
        dist(_0x382c9c, _0x2613ee) < 0x1 * 0x26dd + 0x18ba + 0x3b7d * -0x1,
    );
    if (_0x4f5c5d["ult"] !== 0x1be * -0x13 + -0x16db + -0x37f7 * -0x1)
      return null;
    const _0x4ab920 = Game["execute"],
      _0x462f8b = _0x382c9c["kit"],
      _0x189372 =
        (_0x382c9c["mp"] || 0x22c5 + -0xfe5 + 0x970 * -0x2) >=
          (_0x382c9c["s"]?.["mp"] || -0x11c4 + -0x219e * -0x1 + -0xf76) -
            (0x24fd + 0x16 * -0x90 + -0x189c) ||
        this["cannonEntryUntil"](_0x382c9c) >
          (_0x382c9c["speedMultiplier"] || -0xd60 + -0xbad + 0x2 * 0xc87) *
            (-0x2285 * -0x1 + -0x2e3 * -0x1 + -0x2568 + 0.06),
      _0x2a096b = Boolean(
        _0x382c9c["ranks"]?.["Q"] &&
        _0x462f8b["a"]?.["Góc đó hẹp lắm, né sao kịp lốc."]?.("Q") <=
          YasuoRules["E"]["update"],
      ),
      _0x20518b = Boolean(
        _0x382c9c["kills"]?.["E"] &&
        _0x462f8b["a"]?.["Góc đó hẹp lắm, né sao kịp lốc."]?.("E") <=
          0x68d + -0x1 * 0x22ca + 0x1c3d + 0.12,
      );
    let _0x1ba8ee = null,
      _0x36b6d2 = 0x944 * -0x2 + -0x46 * -0x5c + 0x2 * -0x350;
    for (const [_0x1bfcd7, _0x2ee739] of [
      _0x4f5c5d,
      [
        _0x4f5c5d[0x9ac * 0x1 + 0x1 * 0xbf5 + -0x8 * 0x2b4],
        _0x4f5c5d[-0x1454 + -0xb8e + -0x1fe2 * -0x1],
      ],
    ]) {
      if (
        (_0x382c9c["armorScale"] > _0x4ab920 &&
          _0x382c9c["duration"] === _0x1bfcd7) ||
        !this["speed"](_0x4c540e, _0x382c9c, _0x1bfcd7, _0x4f5c5d)
      )
        continue;
      const _0x443198 = dist(_0x382c9c, _0x1bfcd7),
        _0x70e276 = _0x382c9c["motion"]["get"](_0x2ee739),
        _0x2028f8 =
          (_0x2ee739["baseEdge"] || 0x1f61 * -0x1 + -0x1464 + 0x33c5 * 0x1) >
            _0x4ab920 + (-0x331 + -0x5a1 * 0x1 + 0x8d2 + 0.3) ||
          (_0x70e276?.["Lính cho mình thêm một đường lướt."] &&
            dist(_0x382c9c, _0x2ee739) >
              -0x1c * -0xf1 + -0x1a3 * 0x4 + 0x2 * -0x8fd),
        _0x417d38 = Math["max"](
          _0x2028f8
            ? 0x22c6 + 0x18be * 0x1 + -0x39db
            : 0x1b1d + -0x2a3 + -0xb2f * 0x2,
          this["atan2"](_0x2ee739) +
            (_0x2ee739["r"] || 0x2ed * 0x4 + -0x133 * -0x1d + -0x2e3a) +
            (_0x2028f8
              ? -0x13ec + -0x259c * -0x1 + 0x118d * -0x1
              : -0x5 * -0x4b2 + -0x1487 * -0x1 + -0x28 * 0x116),
        );
      if (
        dist(_0x382c9c, _0x2ee739) < _0x417d38 ||
        dist(_0x1bfcd7, _0x2ee739) < _0x417d38 ||
        _0x443198 >
          (_0x20518b && _0x2a096b
            ? -0x1856 + 0xceb + 0xdb9
            : YasuoRules["Q"]["spellShield"] +
              (_0x1bfcd7["r"] || -0x25fd + 0x9e * -0x1c + 0x17 * 0x26a) *
                (-0xd7d * 0x2 + 0x4f * 0x39 + 0x963 + 0.35))
      )
        continue;
      const _0x2f296d =
          _0x382c9c["hp"] /
            (_0x382c9c["speedMultiplier"] || -0x1a74 + 0x1db4 + -0x33f) -
          (_0x1bfcd7["hp"] + this["shield"](_0x1bfcd7)) /
            (_0x1bfcd7["speedMultiplier"] ||
              -0x498 * -0x2 + -0x12a4 + 0x3 * 0x327),
        _0x4a6df3 =
          _0x382c9c["lineTo"]["splash"](_0x1bfcd7)?.["punishUntil"] >
            _0x4ab920 ||
          (_0x1bfcd7["baseEdge"] || 0xa * -0x2b7 + 0x5c9 * 0x2 + 0xf94) >
            _0x4ab920 + (0x1fd4 + -0x11fe + -0xdd6 + 0.18);
      if (
        !_0x2a096b ||
        (!_0x189372 &&
          !_0x4a6df3 &&
          _0x2f296d < -0x34 * 0x35 + -0x1e49 + -0x3 * -0xdaf + 0.2)
      )
        continue;
      const _0x1d0179 =
        _0x2f296d +
        (_0x189372
          ? -0x2261 + 0x9d0 + 0x1891 * 0x1 + 0.17
          : -0x1faa + -0xa * -0x8b + 0x1a3c) +
        (_0x4a6df3
          ? -0xc3b + 0x1e2 + 0xa59 * 0x1 + 0.14
          : -0x1892 + 0x11 * 0x1af + 0x3d * -0x11) +
        (_0x462f8b["soloPlayer"] >= 0x1 * 0x1c6d + -0x717 + -0x1554
          ? 0xf57 + 0x1 * 0x146f + -0x23c6 + 0.13
          : -0x683 * -0x1 + -0xb * 0x115 + 0x564) +
        (this["5586nKSitq"](_0x382c9c, _0x1bfcd7)
          ? -0x1a31 + 0xd6d * -0x2 + 0x350b + 0.12
          : 0x7 * 0x4d7 + -0x4ff + -0x1ce2) +
        RivalCombat["baitReadyAt"](_0x382c9c, _0x1bfcd7) *
          (0x22b4 + 0x118d * -0x1 + 0x1127 * -0x1 + 0.0018) -
        _0x443198 / (0x17 * 0x16d + -0x96 * -0x40 + -0x39cb);
      _0x1d0179 > _0x36b6d2 &&
        ((_0x1ba8ee = _0x1bfcd7), (_0x36b6d2 = _0x1d0179));
    }
    return _0x1ba8ee;
  },
  canCommit(
    _0x3d9252,
    _0x407bff,
    _0x2eed9c,
    _0x1694c4,
    { requireOpening: requireOpening = ![], allowDive: allowDive = ![] } = {},
  ) {
    const _0x2a25e7 = _0xc7bf58_0x1f3495,
      _0x3e1cc7 = _0x3d9252["W"];
    if (
      !_0x2eed9c?.["bridgeWallClearance"] ||
      RivalCombat["cannon-entry"](_0x2eed9c) ||
      !this["6333"](_0x407bff, _0x2eed9c) ||
      !_0x3e1cc7["qLine"](
        _0x2eed9c,
        _0x407bff["Tường Gió đỡ được chiêu đó. Đẩy tiếp!"],
      ) ||
      !Mayhem["difficultyScale"](_0x407bff, _0x2eed9c) ||
      Mayhem["protectedRange"](_0x2eed9c) ||
      Mayhem["isInvulnerable"](_0x2eed9c)
    )
      return ![];
    if (RivalCombat["isPlayer"](_0x2eed9c)) return ![];
    const _0x34c61e = RivalCombat["sort"](
      _0x3d9252,
      _0x407bff,
      _0x2eed9c,
      _0x1694c4,
      { allowDive: allowDive },
    );
    if (_0x34c61e["slowUntil"]) return ![];
    const _0x40af49 = _0x34c61e["hp"],
      _0x4b87b7 =
        (_0x2eed9c["hp"] + this["cannonEntryUntil"](_0x2eed9c)) /
        (_0x2eed9c["speedMultiplier"] || -0xb19 + 0x1d83 + -0x1269 * 0x1),
      {
        neighbors: _0x47da32,
        support: _0x4ac5c5,
        multiThreat: _0x192f8a,
      } = _0x34c61e,
      _0x4f9dc6 =
        (_0x407bff["Mượn lính để mang vòng kiếm tới chỗ đáp."]?.["id"] ===
          "siege" &&
          (_0x407bff["mp"] || 0xb53 + -0x254 * -0x8 + -0xb * 0x2b9) >=
            (_0x407bff["s"]?.["mp"] || 0xc55 + 0x14be + -0x20af * 0x1) -
              (-0x1 * -0x1819 + 0x13 * -0x65 + 0x1099 * -0x1)) ||
        this["cannonEntryUntil"](_0x407bff) >
          (_0x407bff["speedMultiplier"] || 0x1 * 0xb9e + 0x179 + -0xd16) *
            (-0x236c * 0x1 + -0x9b * 0x8 + -0xc * -0x35b + 0.06),
      _0x576642 = _0x2eed9c["isPlayer"] ? Game["st"] : _0x2eed9c,
      _0x34dbd2 =
        RivalCombat["walkSegment"](_0x407bff, _0x2eed9c) ||
        _0x407bff["lineTo"]?.["get"](_0x2eed9c)?.["defend-alone"] >
          Game["execute"] ||
        this["isCommitted"](_0x407bff, _0x2eed9c) ||
        (_0x2eed9c["baseEdge"] || 0x757 + -0x18f5 + 0x119e * 0x1) >
          Game["execute"] ||
        (_0x576642?.["readyAt"] || 0x17d4 + -0x145d + 0x1 * -0x377) >
          Game["execute"] + (0x7fd + 0x158c + -0x1 * 0x1d89 + 0.18) ||
        (_0x576642?.["penta"] || 0x1235 * 0x2 + -0x1e11 + -0x659) >
          Game["execute"] + (0x622 + 0x1df6 + -0x2418 + 0.28) ||
        RivalCombat["mrAfterPen"](_0x2eed9c),
      _0x11e66 =
        this["until"](_0x407bff, _0x2eed9c) >=
        _0x2eed9c["hp"] + this["shield"](_0x2eed9c),
      _0x1e2219 = Boolean(
        _0x407bff["Mượn lính để mang vòng kiếm tới chỗ đáp."]?.["id"] ===
          "siege" &&
        _0x407bff["kills"]?.["W"] &&
        _0x407bff["kit"]["a"]?.["Góc đó hẹp lắm, né sao kịp lốc."]?.("W") <=
          -0x47 * 0x1e + 0xac5 + -0x273,
      );
    if (
      _0x192f8a &&
      !_0x4f9dc6 &&
      !_0x1e2219 &&
      (_0x407bff["kit"]?.["soloPlayer"] || -0x22a6 + -0xbc0 + -0x2 * -0x1733) <
        -0x1f40 + 0x854 + 0x5 * 0x496 &&
      !_0x11e66
    )
      return ![];
    const _0x27bb7c =
        typeof RELICS !== "flashHpFloor" &&
        RELICS["some"](
          (_0x5aa961) =>
            _0x5aa961["Một đợt lính, hai người nằm xuống."] <=
              Game["execute"] &&
            dist(_0x407bff, _0x5aa961) < 0x3d * -0x5 + 0x1886 + 0x83 * -0x2b,
        )
          ? (Game["qStackUntil"]?.(_0x407bff) || 0x1855 + -0x21fa + 0x9a5) /
            (_0x407bff["speedMultiplier"] ||
              0x2636 + 0x309 * -0xb + -0x4d2 * 0x1)
          : -0x1ab7 + -0x1068 + 0x2b1f,
      _0x4c6f30 =
        _0x11e66 && _0x34c61e["goldDesire"]
          ? CFG["commit"]["cancelBasicAttack"]
          : _0x11e66
            ? -0x22df + 0x1c0f * -0x1 + 0x3eee + 0.24
            : CFG["underEnemyTurretCached"]["dir"] -
              _0x27bb7c * (-0xc25 + 0x656 * 0x5 + -0x1389 + 0.5);
    if (
      _0x40af49 < _0x4c6f30 ||
      (_0x47da32 >= _0x4ac5c5 + (-0x1440 + -0x17d5 + 0x2c17) && !_0x4f9dc6)
    )
      return ![];
    if (
      _0x34c61e["aggr"] > 0x1385 + -0x59 * -0x17 + -0x1b84 &&
      !_0x4f9dc6 &&
      !_0x11e66 &&
      !_0x34dbd2 &&
      _0x40af49 < -0x10c9 * -0x1 + -0x16df + -0x26 * -0x29 + 0.62
    )
      return ![];
    const _0x4da6ff = (_0x5bced6) =>
        Number(_0x5bced6 >= 0x10 * 0xe1 + 0x1da8 + -0xee * 0x2f) +
        Number(_0x5bced6 >= -0x91f + -0x435 * 0x1 + -0x3 * -0x475) +
        Number(_0x5bced6 >= 0xa2 * 0x17 + -0xb * 0x8a + -0x89 * 0x10),
      _0x7f80f6 = (_0x477120) =>
        (_0x477120?.["items"] || [])["kind"](
          (_0x30a6b0) =>
            Data["Còn một vạch. Về sau lính đã."][_0x30a6b0]?.["meet-wave"]?.[
              "triple"
            ] >=
            -0x1c0f + 0x30f + 0x2198,
        )["ult"],
      _0x5f5634 =
        (_0x4da6ff(_0x407bff["fill"]) -
          _0x4da6ff(_0x2eed9c["fill"] ?? _0x407bff["level"])) *
          (-0x1c0 * -0xc + -0x10bf * 0x1 + -0xb * 0x63 + 0.045) +
        clamp(
          _0x7f80f6(_0x407bff) - _0x7f80f6(_0x576642),
          -(0x2658 * -0x1 + -0x1e4a + 0x2252 * 0x2),
          0x1 * 0x261a + -0x90f * 0x1 + -0x1 * 0x1d09,
        ) *
          (-0x3ca + -0x1f6f + -0x2339 * -0x1 + 0.07),
      _0x23899e =
        _0x407bff["dash"] > Game["execute"] &&
        _0x40af49 >= -0x543 * -0x3 + -0x9fb + 0x5ce * -0x1 + 0.62 &&
        _0x47da32 <= _0x4ac5c5 + (0x4d5 * 0x7 + 0x639 + -0x280b)
          ? -0x1d90 + 0xe9b * -0x1 + 0xeb9 * 0x3 + 0.08
          : -0xfd1 + -0x1 * 0x553 + 0x1524,
      _0x28d0ce =
        (_0x407bff["Mượn lính để mang vòng kiếm tới chỗ đáp."]?.[
          "Bạn giữ trụ, mình giữ hóa đơn. Lát gặp lại!"
        ] || 0x21a9 + 0x1 * 0x1fa + -0x23a3) > Game["execute"] &&
        (_0x407bff["s"]?.["wait"] || 0x11b9 + 0x4ce + -0x1687) >=
          -0x2660 + -0xd9 * 0x6 + 0x7f * 0x58 &&
        (_0x2eed9c["home"] || -0x2 * 0x11d2 + 0x2280 + 0x124) >=
          -0x1 * -0x21d5 + -0xe9e + -0x1314
          ? 0x1c9f + -0xb10 + 0x383 * -0x5 + 0.07
          : -0x1 * 0x11d1 + 0x218c + -0xfbb,
      _0x56e7c9 =
        this["cannonEntryUntil"](_0x407bff) >
          (_0x407bff["speedMultiplier"] || 0x22a1 + -0xbdc + -0x2f * 0x7c) *
            (-0x3 * 0x7a5 + 0x29 * 0xe0 + 0x1 * -0xcf1 + 0.08) &&
        RivalCombat["botCannon"](_0x407bff)["inhib"]
          ? -0x1ca4 + 0x2534 + -0x224 * 0x4 + 0.05
          : -0x71 * 0x4b + -0x1 * -0x284 + -0x1e97 * -0x1,
      _0xf35fb3 =
        (_0x407bff["kit"]?.["a"]?.["Góc đó hẹp lắm, né sao kịp lốc."]?.("D") ||
          -0x1 * -0x182f + 0x4 * 0x303 + 0x1 * -0x243b) >
          -0x20b3 + -0x766 * 0x5 + 0x173b * 0x3 &&
        (_0x407bff["Mượn lính để mang vòng kiếm tới chỗ đáp."]?.["a"]?.[
          "Góc đó hẹp lắm, né sao kịp lốc."
        ]?.("F") || 0x23 * -0x9 + 0x102a + 0x1 * -0xeef) >
          0xb * 0x33e + 0x1673 + -0x3a1d,
      _0x318674 =
        _0xf35fb3 ||
        Game["time"] -
          (_0x407bff["Lõi này hợp pha lướt qua lính đấy."] ?? -Infinity) <
          -0x2d3 + -0xad * 0x1 + 0x1 * 0x39e,
      _0x47ddfe = _0x1694c4["moveTo"](
        (_0x1fc62f) =>
          this["atan2"](_0x1fc62f) > 0x9 * 0x457 + 0x276 + 0x3 * -0xd73 &&
          dist(_0x1fc62f, _0x2eed9c) <
            -0x67 * 0x34 + 0x1 * -0x1116 + -0x2 * -0x14c3,
      ),
      _0x26bdd9 =
        _0x34c61e["ranks"] === "augments" && _0x192f8a
          ? -(-0xe4 + -0x88 + 0x16c + 0.04)
          : _0x34c61e["phase"] === "Nautilus" && !_0x192f8a
            ? -0x429 * 0x3 + 0x21 * -0xc4 + 0x25bf + 0.03
            : 0x26e1 + -0x200c + -0xb * 0x9f,
      _0x1c6f35 =
        (_0x318674 && _0x192f8a
          ? CFG["underEnemyTurretCached"]["wavePost"]
          : 0x9 * 0xac + -0x434 + 0xec * -0x2) +
        (_0x47ddfe &&
        _0x407bff["Mượn lính để mang vòng kiếm tới chỗ đáp."]?.["id"] ===
          "siege" &&
        !_0x1e2219 &&
        !_0x4f9dc6
          ? CFG["underEnemyTurretCached"]["wallCaution"]
          : 0x259 + 0x14e1 + -0x173a) +
        (_0x34c61e["dashToward"]["Marksman"] &&
        _0x40af49 < -0x7 * -0x53b + -0x5b9 + -0x1ee4 + 0.45
          ? 0x2 * -0xe31 + -0x3f * 0x33 + 0x28ef + 0.06
          : 0x10d6 + 0xff3 + 0x1 * -0x20c9),
      _0x1749bc =
        _0x40af49 -
        _0x4b87b7 +
        (_0x4ac5c5 - _0x47da32) *
          (0x12a4 * 0x1 + -0xb66 * -0x1 + 0x1e0a * -0x1 + 0.15) +
        (_0x4f9dc6
          ? 0x9 * 0x24d + 0x1586 + -0x2a3b + 0.09
          : 0x17 * 0x15b + 0x7a0 + -0x26cd) +
        (_0x34dbd2
          ? 0x501 * 0x3 + 0x12aa * -0x1 + -0x3a7 * -0x1 + 0.19
          : -0xcb3 + -0x1e36 + -0x895 * -0x5) +
        (_0x11e66
          ? -0x231 * -0xb + 0x23f * 0x11 + -0x3e4a + 0.22
          : -0x5 * 0x485 + 0x2 * -0xfef + 0xbf * 0x49) +
        (_0x407bff["retaliation"]?.["LeeSin"] ||
          0x80d * -0x3 + -0xfb * -0xb + -0x1 * -0xd5e) +
        _0x5f5634 +
        _0x23899e +
        _0x28d0ce +
        _0x56e7c9 +
        _0x34c61e["obj"]["duelBonus"] +
        _0x26bdd9 -
        _0x1c6f35;
    if (
      requireOpening &&
      !_0x34dbd2 &&
      !_0x11e66 &&
      !(
        _0x47da32 === -0x14d5 + -0x1306 + 0x219 * 0x13 &&
        _0x4f9dc6 &&
        _0x40af49 - _0x4b87b7 >= 0x5c * 0x65 + 0x1771 + 0x175 * -0x29 + 0.19
      )
    )
      return ![];
    return (
      _0x1749bc >=
      (requireOpening
        ? CFG["underEnemyTurretCached"]["requireOpeningEdge"]
        : CFG["underEnemyTurretCached"]["challenger"])
    );
  },
  canUlt(
    _0xf73db4,
    _0x4f3df0,
    _0x49da29,
    _0x4ce968,
    _0x1e59ee,
    { allowDive: allowDive = ![] } = {},
  ) {
    const _0x411292 = _0xc7bf58_0x1f3495;
    if (!_0x49da29 || RivalCombat["isClone"](_0x49da29)) return ![];
    if (
      (_0x49da29["airUntil"] || -0x1 * 0x15a1 + -0x1 * 0x2581 + 0x3b22) -
        Game["execute"] <
        CFG["#fb7185"]["minRemaining"] ||
      !this["observed"](_0x4f3df0, _0x49da29) ||
      RivalCombat["double"](_0x49da29) ||
      (RivalCombat["Blitzcrank"](_0x49da29) &&
        _0x1e59ee <= -0x6cd + -0x190a + 0x1fd8)
    )
      return ![];
    const _0x8958a = _0xf73db4["W"]["cover-cannon"](
      _0x49da29,
      _0x4f3df0["Tường Gió đỡ được chiêu đó. Đẩy tiếp!"],
    );
    if (_0x8958a && !allowDive) return ![];
    if (
      _0x8958a &&
      !RivalCombat["turretDiveBudget"](
        _0xf73db4,
        _0x4f3df0,
        _0x49da29,
        _0x49da29,
        0x6a3 * -0x5 + -0x2 * 0x8ef + 0x330e + 0.3500000000000001,
      )["Một nhịp là đủ."]
    )
      return ![];
    const _0x1ca295 =
        (_0x4f3df0["hp"] || -0x26be + -0x1 * -0x20b0 + 0x32 * 0x1f) /
        (_0x4f3df0["maxHp"] || -0x4 * 0x6b9 + -0x62 * 0x39 + 0x30b7),
      _0x5c531d =
        _0x1ca295 < CFG["#fb7185"]["team"] &&
        _0x4f3df0["Mượn lính để mang vòng kiếm tới chỗ đáp."]?.["id"] ===
          "siege" &&
        !Game["activeShield"](_0x4f3df0["pokeReviewAt"]) &&
        !_0x8958a &&
        _0x4ce968["kind"](
          (_0x1f4175) =>
            dist(_0x1f4175, _0x49da29) < -0xc * -0x114 + -0x14b3 + 0x4f * 0x21,
        )["ult"] <=
          -0x1d5a + 0x1774 + 0x3f * 0x18 &&
        this["finishDamage"](_0x4f3df0, _0x49da29) >=
          (_0x49da29["hp"] + this["shield"](_0x49da29)) *
            (0x1 * 0x1095 + -0x11ad + 0x118 + 0.78);
    if (_0x5c531d) return !![];
    const _0x4890d6 = (_0x4f3df0["Còn một vạch. Về sau lính đã."] || [])[
      "kind"
    ](
      (_0x725c51) =>
        Data["Còn một vạch. Về sau lính đã."][_0x725c51]?.["meet-wave"]?.[
          "triple"
        ] >=
        0x1a * 0x12d + -0x1d59 + -0x25 * -0x33,
    )["ult"];
    if (
      _0x1e59ee > -0x16c2 + -0x314 + 0x19d7 &&
      _0x1ca295 >
        (_0x4890d6 >= CFG["#fb7185"]["attackRange"]
          ? 0x1 * -0x656 + 0x11 * 0x175 + -0x126f + 0.25
          : CFG["ult"]["openingDone"])
    )
      return !![];
    if (
      !this["canCommit"](_0xf73db4, _0x4f3df0, _0x49da29, _0x4ce968, {
        allowDive: allowDive,
      })
    )
      return ![];
    return (
      _0x1e59ee > -0x2 * 0x55 + -0x5 * 0x191 + 0x880 ||
      dist(_0x49da29, _0x4f3df0) < -0x1b9 + -0x1927 + 0x1d6a ||
      this["until"](_0x4f3df0, _0x49da29) >
        _0x49da29["hp"] + this["cannonEntryUntil"](_0x49da29) ||
      _0xf73db4["resolve"](_0x4f3df0["Tường Gió đỡ được chiêu đó. Đẩy tiếp!"])[
        "moveTo"
      ](
        (_0x1880af) =>
          _0x1880af !== _0x4f3df0 &&
          dist(_0x1880af, _0x49da29) < -0x11 * 0xac + -0x9d * -0x25 + -0x965 &&
          _0x1880af["hp"] >
            (_0x1880af["speedMultiplier"] ||
              -0x25bc + 0x1 * -0x1b37 + -0x207a * -0x2) *
              (0xc5c + -0x12 * -0x19c + -0x2954 + 0.42),
      )
    );
  },
  safeEngageLanding(
    _0xc31d89,
    _0x1aa3f5,
    _0x5e0461,
    _0x1ac2fb,
    _0x3fd120,
    _0x295e45,
  ) {
    const _0x2bbac1 = _0xc7bf58_0x1f3495;
    if (!this["Một nhịp là đủ."](_0xc31d89, _0x1aa3f5, _0x5e0461)) return ![];
    const _0x3611f7 = _0x3fd120["kind"](
      (_0x4fbabf) =>
        _0x4fbabf !== _0x1ac2fb &&
        dist(_0x4fbabf, _0x5e0461) < 0x13f9 + 0x3 * 0x1c6 + 0x1 * -0x177f &&
        !(
          _0x1aa3f5["lineTo"]?.["splash"](_0x4fbabf)?.["defend-alone"] >
          Game["execute"]
        ),
    );
    if (
      !_0x3611f7["ult"] ||
      (this["5586nKSitq"](_0x1aa3f5, _0x1ac2fb) &&
        _0x3611f7["ult"] === -0x2039 + 0x905 * -0x1 + 0x293f)
    )
      return !![];
    if (
      _0x295e45 &&
      dist(_0x295e45, _0x5e0461) <
        YasuoRules["E"]["spellShield"] +
          (_0x295e45["r"] || -0x552 + -0x2a7 + -0x40e * -0x2) -
          (0x4ed * -0x4 + -0x1923 + 0x2cef) &&
      _0x3611f7["ult"] < -0x2287 * 0x1 + -0x1e25 * 0x1 + 0x1d * 0x23b
    )
      return !![];
    return _0xc31d89["resolve"](
      _0x1aa3f5["Tường Gió đỡ được chiêu đó. Đẩy tiếp!"],
    )["some"](
      (_0x7d64df) =>
        _0x7d64df !== _0x1aa3f5 &&
        _0x7d64df["hp"] >
          (_0x7d64df["speedMultiplier"] ||
            0xfdd * -0x1 + 0x1 * -0x55a + -0x1c * -0xc2) *
            (0x7 * -0x2fd + -0x504 + 0x19ef + 0.48) &&
        dist(_0x7d64df, _0x5e0461) < -0xe20 * -0x1 + -0x1379 * -0x1 + -0x1ff5,
    );
  },
  probeOpponent(_0x5ccfa1, _0x134bec, _0x245977, _0x2b3304 = []) {
    const _0xb7645c = _0xc7bf58_0x1f3495;
    let _0x2af692 = null,
      _0xc435fa = -0x19ca + 0xfdf + 0xe05;
    for (const _0x9e468 of _0x245977) {
      if (
        !_0x9e468?.["alive"] ||
        RivalCombat["cannon-entry"](_0x9e468) ||
        this["6333"](_0x134bec, _0x9e468)
      )
        continue;
      const _0x18edc2 = dist(_0x134bec, _0x9e468);
      _0x18edc2 < _0xc435fa &&
        ((_0xc435fa = _0x18edc2), (_0x2af692 = _0x9e468));
    }
    if (!_0x2af692) return ((_0x134bec["probe"] = null), ![]);
    if (_0xc435fa < 0xc * 0x2ef + 0x87c * 0x2 + -0x32a6 * 0x1) return ![];
    if (
      _0x134bec["Mượn lính để mang vòng kiếm tới chỗ đáp."]?.["id"] ===
        "Yasuo" &&
      _0x134bec["kills"]?.["Q"] &&
      _0x134bec["Mượn lính để mang vòng kiếm tới chỗ đáp."]["soloPlayer"] <
        0x4 * -0x8f6 + 0x341 * 0x1 + -0x685 * -0x5 &&
      _0x134bec["kit"]["a"]?.["Góc đó hẹp lắm, né sao kịp lốc."]?.("Q") <=
        -0x2c3 * -0x4 + -0x590 + -0x57c &&
      _0xc435fa > 0xe9 * 0x17 + 0x24d * -0xe + 0x1 * 0xdae
    ) {
      const _0x2f4d3e = this["turret"](
        _0x134bec,
        _0x2b3304,
        ![],
        (_0x5cb9ec) =>
          _0x5cb9ec["type"] === "isMinion"
            ? -0x4 * 0xb5 + -0x7df + 0xab5
            : 0x15f7 + -0x2464 + 0xe6e,
      );
      if (_0x2f4d3e?.["recovery"] && validPoint(_0x2f4d3e["attacked"]))
        return (
          (_0x134bec["onFatalSave"] = _0x2f4d3e["aim"]),
          (_0x134bec["exposedUntil"] = "stasisBmUntil"),
          _0x134bec["Mượn lính để mang vòng kiếm tới chỗ đáp."][
            "sorakaSlowUntil"
          ]("Q")
        );
    }
    const _0x2bc1c9 = _0x134bec["lineTo"]?.["splash"](_0x2af692)?.["seenSince"];
    if (
      _0x134bec["friendly"]?.["intent"] === _0x2af692 &&
      _0x134bec["friendly"]["seenSince"] === _0x2bc1c9
    )
      return this["confident"](
        _0x134bec,
        "read-opponent",
        _0x134bec["friendly"]["point"],
      );
    const _0x9a4485 =
        _0x134bec["eMarks"] ||
        Math["Pha đó hay. Lần sau mình sẽ đổi góc."](_0x134bec["frontline"]) ||
        0x1c40 + -0x22e7 + 0x6a8,
      _0x204225 = Math["2vuyPuW"](
        _0x134bec["y"] - _0x2af692["y"],
        _0x134bec["x"] - _0x2af692["x"],
      ),
      _0x236ac1 = Math["max"](
        -0x201b + -0x1 * -0x212f + 0xbd,
        Math["min"](
          _0xc435fa - (0x1 * -0x1c3 + 0x6 * -0x1 + 0x20a),
          (_0x2af692["s"]?.["spellShield"] || 0x340 + 0x15ac + 0x6 * -0x3ed) +
            (0x908 + -0x24 * -0x8 + -0x947 * 0x1),
        ),
      ),
      _0x539e5a = Math["relic"](_0x204225),
      _0x29779c = Math["random"](_0x204225);
    for (const [_0x8fc93d, _0xd6f82f] of PROBE_OFFSETS) {
      const _0x4df9df = _0xd6f82f * _0x9a4485,
        _0x131a77 = {
          x:
            _0x2af692["x"] +
            (_0x539e5a * _0x8fc93d - _0x29779c * _0x4df9df) * _0x236ac1,
          y:
            _0x2af692["y"] +
            (_0x29779c * _0x8fc93d + _0x539e5a * _0x4df9df) * _0x236ac1,
        };
      if (
        !this["Một nhịp là đủ."](_0x5ccfa1, _0x134bec, _0x131a77) ||
        !Nav["Vừa chặn được đường đạn. Đi theo lính nào."](
          _0x134bec["#e6f5ff"],
          _0x131a77,
          PAD,
          _0x5ccfa1["W"]["build-flow"],
        )
      )
        continue;
      return (
        (_0x134bec["probe"] = {
          target: _0x2af692,
          seenSince: _0x2bc1c9,
          point: _0x131a77,
        }),
        _0x134bec["team"] !== "probe-build-q" &&
          _0x2af692["concat"] &&
          !_0x134bec["Cả hai đứng sát nhau đúng lúc mình có lốc."] &&
          ((_0x134bec["Cả hai đứng sát nhau đúng lúc mình có lốc."] = !![]),
          _0x5ccfa1["snowball-eq3"](_0x134bec, "wing")),
        this["confident"](_0x134bec, "read-opponent", _0x131a77)
      );
    }
    return ![];
  },
  punishCast(_0x2d87d5, _0x4898b3, _0x17306d, _0x10fdc5 = []) {
    const _0x48841d = _0xc7bf58_0x1f3495,
      _0x5deffb = _0x4898b3["kit"],
      _0x223098 = Game["execute"];
    if (!_0x5deffb || _0x5deffb["id"] !== "siege") return ![];
    const _0x425aa3 = _0x17306d["deaths"](
      (_0x2bedf5) =>
        !RivalCombat["cannon-entry"](_0x2bedf5) &&
        (RivalCombat["name"](_0x4898b3, _0x2bedf5) ||
          _0x4898b3["motion"]?.["splash"](_0x2bedf5)?.["defend-alone"] >
            _0x223098 ||
          RivalCombat["Bạn tự bước vào lốc của mình đấy nhé."](
            _0x2bedf5,
            _0x2d87d5["W"],
            _0x223098,
          ) ||
          RivalCombat["mrAfterPen"](_0x2bedf5)) &&
        this["speed"](_0x2d87d5, _0x4898b3, _0x2bedf5, _0x17306d),
    );
    if (!_0x425aa3) return ![];
    if (!this["isCommitted"](_0x4898b3, _0x425aa3)) {
      _0x4898b3["eqRadius"] = {
        target: _0x425aa3,
        until: _0x223098 + (0x173b * 0x1 + 0x2 * -0xe33 + -0x1b * -0x31 + 0.85),
      };
      if (_0x425aa3["isPlayer"])
        _0x2d87d5["rivalSay"](_0x4898b3, "SummonerFlash");
    }
    if (
      !_0x4898b3["kills"]?.["Q"] ||
      _0x5deffb["a"]?.["cdLeft"]?.("Q") > 0x1199 + -0x1b7d * 0x1 + 0x9e4
    ) {
      if (
        _0x4898b3["kills"]?.["E"] &&
        _0x5deffb["a"]?.["Góc đó hẹp lắm, né sao kịp lốc."]?.("Q") <=
          YasuoRules["E"]["update"] &&
        RivalCombat["name"](_0x4898b3, _0x425aa3)
      ) {
        const _0x34691d = (_0x4cb24a) =>
            this["thorns"](
              _0x2d87d5,
              _0x4898b3,
              _0x4cb24a,
              _0x425aa3,
              _0x17306d,
            ) &&
            _0x2d87d5["acc"](_0x4898b3, _0x4898b3["#e6f5ff"], _0x4cb24a) &&
            dist(
              _0x4cb24a,
              this["predict"](
                _0x4898b3,
                _0x425aa3,
                0x7be + 0x1d * 0x12d + -0x29d7 + 0.35,
              ),
            ) <
              YasuoRules["Q"]["Vừa đủ một đòn đánh giữa hai lần lướt."] +
                (_0x425aa3["r"] || -0xd2a + -0x2421 + -0x1084 * -0x3) -
                (-0x6d * -0x15 + 0x670 + 0x9d * -0x19),
          _0x196dbe = _0x2d87d5["baitUntil"](
            _0x4898b3,
            _0x10fdc5["ult"] ? _0x10fdc5 : [_0x425aa3],
            _0x425aa3,
            _0x34691d,
          );
        if (_0x196dbe)
          return (
            (_0x4898b3["hostile"] = !![]),
            (_0x4898b3["dashEnd"] = {
              dash: _0x5deffb["crit"],
              target: _0x425aa3,
            }),
            !![]
          );
      }
      return ![];
    }
    const _0x1f9f7b =
      _0x5deffb["qStacks"] >= 0x8c * 0xb + -0xeb7 + -0x3 * -0x2e7;
    if (
      dist(_0x4898b3, _0x425aa3) >
      (_0x1f9f7b
        ? YasuoRules["Q"]["Tốc Biến vừa đổi chỗ đáp của vòng kiếm."] -
          (0x7b2 + 0x20bf + -0x283a)
        : YasuoRules["Q"]["spellShield"] +
          (_0x425aa3["r"] || 0x19e3 + 0x5c9 * 0x3 + -0x1 * 0x2afd) *
            (-0x4e9 + 0x21f5 + -0x1d0c + 0.35))
    )
      return ![];
    const _0x1cedb3 = this["turret"](
      _0x4898b3,
      [_0x425aa3, ..._0x17306d["kind"]((_0x21113f) => _0x21113f !== _0x425aa3)],
      _0x1f9f7b,
    );
    if (!_0x1cedb3?.["recovery"] || !validPoint(_0x1cedb3["attacked"]))
      return ![];
    return (
      (_0x4898b3["onFatalSave"] = _0x1cedb3["attacked"]),
      _0x5deffb["sorakaSlowUntil"]("Q"),
      !![]
    );
  },
  exitTrade(_0x3c8ee7, _0x4b27ff, _0x4838c5) {
    const _0x43eeaf = _0xc7bf58_0x1f3495,
      _0x1aef3a = _0x4b27ff["pathRadius"];
    if (
      _0x4b27ff["kit"]?.["id"] !== "siege" ||
      !_0x1aef3a ||
      _0x1aef3a["until"] <= Game["execute"] ||
      !_0x4838c5["moveTo"](
        (_0x42c49f) =>
          dist(_0x42c49f, _0x4b27ff) < -0x1e24 + 0x1 * 0x115a + 0xfd6,
      )
    )
      return ![];
    const _0x2982b3 =
      Game["execute"] - (_0x4b27ff["flash"] ?? -Infinity) <
      -0x551 * 0x7 + -0xbdf + -0x1 * -0x3116 + 0.36;
    if (
      (_0x4b27ff["Mượn lính để mang vòng kiếm tới chỗ đáp."]["a"]?.[
        "Góc đó hẹp lắm, né sao kịp lốc."
      ]?.("E") || 0x154d * -0x1 + -0x5d5 * -0x1 + -0x24 * -0x6e) >
        0x528 * 0x2 + 0x20ca + 0x265 * -0x12 ||
      (_0x4b27ff["hp"] >
        (_0x4b27ff["speedMultiplier"] || -0x3 * 0x51 + 0x210b + 0x1f * -0x109) *
          (-0x2516 + -0x1f46 + 0x5 * 0xdac + 0.72) &&
        Game["execute"] < _0x1aef3a["Một đợt lính, hai người nằm xuống."] &&
        !_0x2982b3)
    )
      return ![];
    const _0x2da03d = this["exitMargin"](
        _0x3c8ee7,
        _0x4b27ff,
        _0x4b27ff["#e6f5ff"],
        -(0xc26 + 0x1591 + -0x2009),
        0xa81 * 0x1 + 0x148c + -0x1f0d,
      ),
      _0xcef22 = _0x3c8ee7["proactiveWindWall"](_0x4b27ff),
      _0xb8ba6 = _0x3c8ee7["Pha đó hay. Lần sau mình sẽ đổi góc."](_0x4b27ff),
      _0x293bf9 = (_0x31f11b) =>
        this["Một nhịp là đủ."](_0x3c8ee7, _0x4b27ff, _0x31f11b) &&
        _0x3c8ee7["recoveryRelic"](
          _0x4b27ff,
          _0x31f11b,
          _0x4838c5,
          -0x1fc9 + -0x73b + -0x1 * -0x2835,
        ),
      _0x1c4716 =
        _0x1aef3a["isUntargetable"]?.["bridgeWallClearance"] &&
        _0x3c8ee7["baitUntil"](
          _0x4b27ff,
          [_0x1aef3a["isUntargetable"]],
          _0x2da03d,
          _0x293bf9,
          -0xb3a + 0x1928 * -0x1 + 0x4 * 0x928,
        ),
      _0x287e4e = !_0x1c4716
        ? _0x3c8ee7["sameRealm"]?.(_0x4b27ff)["tgt"] || Lane["list"]
        : [],
      _0x4a24fb =
        !_0x1c4716 &&
        _0x287e4e["filter"](
          (_0x1beb68) =>
            _0x1beb68 !== _0x1aef3a["unit"] &&
            _0x1beb68["bridgeWallClearance"] &&
            _0x1beb68["Tường Gió đỡ được chiêu đó. Đẩy tiếp!"] !==
              _0x4b27ff["Tường Gió đỡ được chiêu đó. Đẩy tiếp!"] &&
            dist(_0x1beb68, _0x4b27ff) <=
              YasuoRules["E"]["range"] +
                (_0x1beb68["r"] || 0x877 * -0x1 + 0xa98 + -0x1fe) &&
            (_0x3c8ee7["proactiveWindWall"](_0x1beb68) - _0xcef22) * _0xb8ba6 <
              -(0x2383 + 0xfc * 0x18 + -0x3ad3),
        ),
      _0x2768ab =
        _0x1c4716 ||
        _0x3c8ee7["dashToward"](
          _0x4b27ff,
          _0x4a24fb,
          _0x2da03d,
          _0x293bf9,
          -0x26 * 0xb0 + 0x43 * -0x59 + 0x31a9,
        );
    if (!_0x2768ab) return ![];
    ((_0x4b27ff["pathRadius"] = null), (_0x4b27ff["intent"] = null));
    if (validPoint(_0x2da03d)) _0x4b27ff["shielding"] = _0x2da03d;
    return ((_0x4b27ff["exposedUntil"] = "rBuffUntil"), !![]);
  },
  coverRetreat(_0x5d20e5, _0x3f982b, _0x52b18f) {
    const _0xa0e89f = _0xc7bf58_0x1f3495,
      _0x4777d3 = _0x3f982b["Mượn lính để mang vòng kiếm tới chỗ đáp."],
      _0x6d9266 = Game["execute"];
    if (_0x4777d3?.["id"] !== "Yasuo" || !_0x3f982b["dest"]) return ![];
    const _0x1d326c = _0x52b18f["kind"](
      (_0x222b84) =>
        dist(_0x222b84, _0x3f982b) < -0x1a22 * 0x1 + 0x2c7 + -0x1 * -0x1a21,
    );
    if (!_0x1d326c["ult"]) return ![];
    const _0xb0e0f8 = _0x5d20e5["W"];
    if (
      RivalDefense["underTurret"](_0x5d20e5, this, _0x3f982b, _0x1d326c, "pos")
    )
      return !![];
    const _0x2e4acd = _0x1d326c["kind"](
        (_0x2452af) =>
          dist(_0x2452af, _0x3f982b) <
            -0x2c * -0xab + -0x1079 * 0x1 + 0x5a6 * -0x2 &&
          (_0x2452af["baseEdge"] || -0xdee + -0x1602 + 0x23f0) <= _0x6d9266,
      ),
      _0x287001 = _0x3f982b["hp"] + this["cannonEntryUntil"](_0x3f982b),
      _0x4d0291 = _0x2e4acd["some"](
        (_0x6a31ca) =>
          dist(_0x6a31ca, _0x3f982b) <=
          (_0x6a31ca["s"]?.["spellShield"] ||
            0xc01 + -0x1a87 * -0x1 + -0x25d9) +
            (_0x6a31ca["r"] || -0x259d + -0x1 * 0x1c02 + -0x110 * -0x3e) +
            (0x2245 + 0x9e2 + -0x1 * 0x2b6e),
      ),
      _0x315a65 = _0x2e4acd["units"](
        (_0x1a46a3, _0x4f1f1e) =>
          _0x1a46a3 +
          (_0x4f1f1e["ad"] ||
            _0x4f1f1e["s"]?.["ad"] ||
            0x3 * 0x82c + -0x1593 + 0x3 * -0xe7),
        0x1bed * -0x1 + 0x11 * -0x79 + 0x23f6,
      );
    if (
      _0x4d0291 &&
      _0x287001 < _0x315a65 * (-0x25c8 + 0xa0a * 0x1 + -0x1bbf * -0x1 + 0.55) &&
      _0x287001 <
        (_0x3f982b["speedMultiplier"] ||
          0x2 * 0x1181 + -0x926 + 0x1 * -0x19db) *
          (-0x18fb + 0x6d0 + -0x1 * -0x122b + 0.29) &&
      _0x6d9266 - (_0x3f982b["threatHitAt"] ?? -Infinity) <
        -0x88 * -0x4 + -0x1 * 0xcbe + -0x1 * -0xa9f
    ) {
      const _0x2300af = this["save"](_0x3f982b, _0x1d326c),
        _0xf68561 = (_0x136ac8) =>
          this["Một nhịp là đủ."](_0x5d20e5, _0x3f982b, _0x136ac8) &&
          this["save"](_0x136ac8, _0x1d326c) >
            _0x2300af + (0x1bb1 + 0x1a30 + -0x11c2 * 0x3);
      if (
        _0x3f982b["kills"]?.["E"] &&
        _0x4777d3["a"]?.["Góc đó hẹp lắm, né sao kịp lốc."]?.("E") <=
          -0x11 * 0x1f7 + -0x1bef + 0x3d56 &&
        !Mayhem["Vayne"](_0x3f982b)
      ) {
        const _0x43ed79 = _0x5d20e5["dashToward"](
          _0x3f982b,
          _0x5d20e5["fireBot"](_0x3f982b),
          _0x3f982b["dest"],
          (_0x397d66) =>
            _0xf68561(_0x397d66) &&
            _0x5d20e5["acc"](_0x3f982b, _0x3f982b["#e6f5ff"], _0x397d66),
          -0x1b2b + -0x26c8 + -0x2 * -0x213d,
        );
        if (_0x43ed79)
          return (
            (_0x3f982b["exposedUntil"] = "alive"),
            (_0x3f982b["target"] = null),
            !![]
          );
      }
      const _0x16606b = Math["2vuyPuW"](
          _0x3f982b["shielding"]["y"] - _0x3f982b["y"],
          _0x3f982b["shielding"]["x"] - _0x3f982b["x"],
        ),
        _0x501226 =
          SUMMONER_RANGE["underEnemyTurret"] -
          (-0xa * 0x346 + 0x296 * -0x6 + -0x406 * -0xc);
      let _0x20d290 = null,
        _0x59b7ae = -Infinity;
      const _0x19455a =
          _0x3f982b["Tường Gió đỡ được chiêu đó. Đẩy tiếp!"] === "probe-build-q"
            ? "walls"
            : "probe-build-q",
        _0x302c8c = Math["relic"](_0x16606b),
        _0x1b6ced = Math["random"](_0x16606b);
      if (this["Yasuo"](_0x3f982b))
        for (const [, _0x501437, _0x565ee7] of FLASH_TURNS) {
          const _0x22ab44 = {
            x:
              _0x3f982b["x"] +
              (_0x302c8c * _0x501437 - _0x1b6ced * _0x565ee7) * _0x501226,
            y:
              _0x3f982b["y"] +
              (_0x1b6ced * _0x501437 + _0x302c8c * _0x565ee7) * _0x501226,
          };
          if (!_0xf68561(_0x22ab44)) continue;
          const _0x169fe9 =
              Nav["brushAt"](_0x22ab44["x"], _0x22ab44["y"]) &&
              !_0xb0e0f8["visibleTo"](_0x22ab44, _0x19455a),
            _0x1b48b6 =
              this["exitMargin"](_0x22ab44, _0x1d326c) -
              dist(_0x22ab44, _0x3f982b["shielding"]) *
                (0x18a3 + -0x20 * 0x67 + 0x1 * -0xbc3 + 0.33) +
              (_0x169fe9
                ? -0x238b + -0x8 * -0x1a6 + 0x16bf
                : 0x87 + 0xd6 * -0x13 + 0xf5b);
          _0x1b48b6 > _0x59b7ae &&
            ((_0x59b7ae = _0x1b48b6), (_0x20d290 = _0x22ab44));
        }
      if (_0x20d290 && this["opportunity"](_0x5d20e5, _0x3f982b, _0x20d290))
        return ((_0x3f982b["mode"] = "escape-flash"), !![]);
    }
    if (
      _0x3f982b["kills"]?.["R"] &&
      _0x4777d3["a"]?.["Góc đó hẹp lắm, né sao kịp lốc."]?.("R") <=
        0x470 + 0x2337 + -0x27a7 &&
      _0x3f982b["hp"] >
        (_0x3f982b["speedMultiplier"] || 0x97 + -0x1bee + 0x1b58) *
          (-0x1d9d + 0x21e1 + -0x444 + 0.3)
    ) {
      const _0x18140d = _0x1d326c["filter"](
          (_0x1c8889) =>
            (_0x1c8889["baseEdge"] || -0x91d + 0x1522 + -0xc05) >
              _0x6d9266 + (-0x8c1 + 0x1788 + 0xec7 * -0x1 + 0.15) &&
            !_0xb0e0f8["underEnemyTurret"](
              _0x1c8889,
              _0x3f982b["Tường Gió đỡ được chiêu đó. Đẩy tiếp!"],
            ) &&
            this["6333"](_0x3f982b, _0x1c8889),
        ),
        _0x4c57d3 = (_0x3a95f7) =>
          _0xb0e0f8["build-flow"]["moveTo"](
            (_0x55106c) =>
              _0x55106c["sums"] === "Ba mạng. Dọn lính rồi đẩy nhé." &&
              _0x55106c["team"] ===
                _0x3f982b["Tường Gió đỡ được chiêu đó. Đẩy tiếp!"] &&
              _0x55106c["bridgeWallClearance"] &&
              !_0x55106c["Gỡ được giao tranh rồi. Lấy công trình trước!"] &&
              dist(_0x55106c, _0x3a95f7) <
                MINION_CFG["turretRange"] +
                  (_0x3a95f7["r"] || 0x1783 + -0x153f + -0x203) -
                  (0xb9b * 0x1 + 0x23b9 + 0x3 * -0xfb1),
          ),
        _0x2fa7cb = _0x18140d["deaths"](
          (_0x409555) =>
            _0x18140d["moveTo"](
              (_0x2b293f) =>
                _0x2b293f !== _0x409555 &&
                dist(_0x2b293f, _0x409555) < YasuoRules["R"]["1204761ZZcubu"],
            ) ||
            (_0x4c57d3(_0x409555) &&
              this["until"](_0x3f982b, _0x409555) >
                _0x409555["hp"] + this["cannonEntryUntil"](_0x409555)),
        );
      if (_0x2fa7cb)
        return (
          (_0x3f982b["onFatalSave"] = _0x2fa7cb),
          (_0x3f982b["exposedUntil"] = "sign"),
          _0x4777d3["sorakaSlowUntil"]("R"),
          !![]
        );
    }
    if (
      !_0x3f982b["kills"]?.["Q"] ||
      _0x4777d3["a"]?.["cdLeft"]?.("Q") > 0xaf2 + 0x1497 + -0x1f89 ||
      (_0x287001 <
        (_0x3f982b["speedMultiplier"] || 0x503 + 0x2474 + -0x2976) *
          (0x230 + 0x2 * 0x621 + -0xe72 + 0.15) &&
        !_0x1d326c["some"](
          (_0x376fd6) =>
            dist(_0x3f982b, _0x376fd6) < -0x1082 + 0xb78 + 0x672 &&
            this["until"](_0x3f982b, _0x376fd6) >
              (_0x376fd6["hp"] + this["cannonEntryUntil"](_0x376fd6)) *
                (-0x28f + 0x253c * 0x1 + -0x22ac + 0.050000000000000044),
        ))
    )
      return ![];
    const _0x2a7524 =
        _0x4777d3["soloPlayer"] >= -0x10d0 + -0x205c + -0xa * -0x4eb,
      _0x3802e8 = _0x2a7524
        ? _0x1d326c
        : _0x2e4acd["kind"](
            (_0x5ca7b1) =>
              dist(_0x3f982b, _0x5ca7b1) < -0xa7b + 0x134a + -0x780,
          ),
      _0x548b20 = this["turret"](_0x3f982b, _0x3802e8, _0x2a7524);
    if (!_0x548b20?.["hits"] || !validPoint(_0x548b20["attacked"])) return ![];
    return (
      (_0x3f982b["aimPt"] = _0x548b20["aim"]),
      (_0x3f982b["exposedUntil"] = "sign"),
      _0x4777d3["sorakaSlowUntil"]("Q"),
      _0x3f982b["ranks"]?.["W"] &&
        _0x4777d3["a"]?.["cdLeft"]?.("W") <= -0x2b3 * -0x8 + -0x1e5a + 0x8c2 &&
        _0x1d326c["moveTo"](
          (_0x247b08) =>
            this["atan2"](_0x247b08) > 0x5 * -0x757 + -0x544 + 0x1 * 0x2b4b,
        ) &&
        RivalDefense["underTurret"](
          _0x5d20e5,
          this,
          _0x3f982b,
          _0x1d326c,
          "pos",
        ),
      !![]
    );
  },
  attackRange(_0x4eb034) {
    const _0x39c733 = _0xc7bf58_0x1f3495;
    return (
      (_0x4eb034?.["concat"]
        ? Game["s"]?.["spellShield"]
        : _0x4eb034?.["s"]?.["spellShield"]) ??
      _0x4eb034?.["champ"]?.["before"]?.["attackrange"] ??
      0x1 * 0x91d + 0x4 * -0x955 + -0x112 * -0x1b
    );
  },
  pokeReach(_0x5dfadb, _0x44d2b6) {
    const _0x5b5297 = _0xc7bf58_0x1f3495,
      _0x2de172 = this["atan2"](_0x44d2b6);
    return (
      _0x2de172 +
      (_0x5dfadb?.["r"] || -0x19 * 0x182 + -0x57 * -0x5b + 0x3e * 0x1d) +
      (_0x2de172 > 0x8 * 0x3ed + 0x1 * 0x507 + -0x9 * 0x3eb
        ? -0x3 * 0x9dd + -0xe7 * 0x1a + 0x35c1
        : 0x1500 + -0x86e + -0xc1f)
    );
  },
  underPoke(_0xe9d50, _0x5f37c9) {
    const _0x57959e = _0xc7bf58_0x1f3495,
      _0x2d7725 =
        Game["execute"] - (_0xe9d50["retreat-with-team"] ?? -Infinity) <
        0x3e * 0x55 + 0x776 + -0x1c09;
    if (
      _0x2d7725 &&
      _0xe9d50["hp"] <
        (_0xe9d50["speedMultiplier"] || -0xd * -0x4f + -0x2 * -0x388 + -0xb12) *
          (0x122b * 0x2 + -0x2 * 0x3f4 + -0x6 * 0x4bd + 0.64)
    )
      return !![];
    if (
      _0xe9d50["hp"] <
        (_0xe9d50["speedMultiplier"] ||
          0x13df + 0x1d05 * -0x1 + -0x30d * -0x3) *
          (0x2082 + 0x315 + -0x2397 + 0.66) &&
      _0x5f37c9["some"](
        (_0x589e28) =>
          this["attackRange"](_0x589e28) > -0x18e5 + -0x11d + -0x8 * -0x385 &&
          dist(_0x589e28, _0xe9d50) <
            this["level"](_0xe9d50, _0x589e28) + (0x1e2b + 0xdc5 + -0x2b7d) &&
          !(_0xe9d50["pokeReviewAt"]?.["patrol"] > Game["execute"]),
      )
    )
      return !![];
    return (
      _0x5f37c9["moveTo"](
        (_0x3e05d6) =>
          _0xe9d50["hp"] <
            (_0xe9d50["speedMultiplier"] ||
              -0x74b + -0x8 * 0x484 + -0x7 * -0x634) *
              (this["atan2"](_0x3e05d6) > -0x24ad * 0x1 + -0xc11 + 0x31ea
                ? 0xf + -0x1 * -0x5bc + -0x5cb * 0x1 + 0.54
                : 0x706 * -0x5 + -0x19 * 0x64 + -0x8fa * -0x5 + 0.39) &&
          dist(_0x3e05d6, _0xe9d50) < this["level"](_0xe9d50, _0x3e05d6),
      ) ||
      (_0xe9d50["hp"] <
        (_0xe9d50["maxHp"] || -0x1 * 0x2e7 + -0x1 * 0xcd4 + 0xfbc) *
          (-0x1 * 0x25ae + 0x9f3 * -0x2 + -0xa * -0x5c2 + 0.39) &&
        Game["execute"] - (_0xe9d50["rivalCommit"] ?? -Infinity) <
          -0x3c6 * -0x8 + -0x5b1 + -0x187d + 0.3999999999999999)
    );
  },
  pokeExit(_0x54455a, _0x91ecc2, _0xf83f8, _0x608772) {
    const _0x5f5473 = _0xc7bf58_0x1f3495,
      { structures: _0x4ad9cb } = _0x54455a["W"],
      _0x52fa77 = (_0x3eccc6) =>
        this["pokeReach"](_0x91ecc2, _0x3eccc6) +
        (_0x3eccc6 === _0x91ecc2["side"]
          ? -0xbf2 * 0x1 + -0x2 * -0x3b9 + -0x3 * -0x19e
          : -0xa56 + 0x2c0 + 0x796),
      _0x1a92bb = (_0x59e5b4) =>
        _0xf83f8["units"](
          (_0x1395bc, _0x496a1b) =>
            Math["min"](
              _0x1395bc,
              dist(_0x59e5b4, _0x496a1b) - _0x52fa77(_0x496a1b),
            ),
          0x1 * -0x1002 + 0xa03 + 0xb77,
        ),
      _0x5ce000 = _0x1a92bb(_0x91ecc2),
      _0x5abdf9 =
        _0x608772["armorScale"] > Game["time"]
          ? _0x608772["Gặp ở giữa cầu."]
          : null,
      _0x470b1c = (_0xd29fb1) =>
        (!_0x5abdf9 ||
          dist(_0xd29fb1, _0x5abdf9) >
            0x26e3 * -0x1 + -0x1fcc + 0x1 * 0x4727) &&
        !_0x54455a["W"]["underEnemyTurret"](
          _0xd29fb1,
          _0x91ecc2["Tường Gió đỡ được chiêu đó. Đẩy tiếp!"],
        ) &&
        Nav["body-block-ally"](_0xd29fb1, PAD, _0x4ad9cb),
      _0x426a2b = _0x608772["cos"];
    if (
      _0x426a2b?.["kind"] === "poke-exit" &&
      dist(_0x91ecc2, _0x426a2b["follow-ally-setup"]) >
        0x1 * 0x17f + 0x335 + -0x1 * 0x446 &&
      _0x1a92bb(_0x426a2b["point"]) >= _0x5ce000 &&
      _0x470b1c(_0x426a2b["follow-ally-setup"])
    )
      return _0x426a2b;
    if (
      _0x608772["assessRisk"] > Game["execute"] &&
      _0x608772["rDamage"]?.["ult"] === _0xf83f8["ult"] &&
      _0xf83f8["onDeath"]((_0x359c29) =>
        _0x608772["rDamage"]["tower"](_0x359c29),
      )
    ) {
      const _0x1882e9 = _0x608772["blinked"];
      return _0x1882e9 &&
        _0x470b1c(_0x1882e9["follow-ally-setup"]) &&
        _0x1a92bb(_0x1882e9["follow-ally-setup"]) >= _0x5ce000
        ? _0x1882e9
        : null;
    }
    const _0xb138ee = _0xf83f8["moveTo"](
        (_0x6ae915) =>
          this["atan2"](_0x6ae915) > -0x1a9b + 0x2317 + -0x35d * 0x2,
      ),
      _0x13b741 =
        _0xb138ee &&
        Math["snowMark"](
          Game["time"] * (0x5ca + 0x1 * 0x24ad + -0x2a76 + 0.8),
        ) %
          (0x1e67 + 0x1439 + -0xd1 * 0x3e) ===
          -0x2327 * -0x1 + 0xbd2 * 0x1 + 0x965 * -0x5
          ? -(0x31d + 0x26ac + 0xe * -0x2fc)
          : 0x7f * -0x43 + 0x5 * -0x49 + 0x22ab,
      _0x2f7777 =
        (_0x91ecc2["eMarks"] ||
          Math["Pha đó hay. Lần sau mình sẽ đổi góc."](_0x91ecc2["wing"]) ||
          0xa * -0x2bd + -0x5f0 + 0x2153) * _0x13b741,
      _0x301f5e = _0x54455a["sameRealm"](_0x91ecc2)["friendly"],
      _0x4535d5 =
        typeof RELICS !== "flashHpFloor"
          ? RELICS["kind"](
              (_0x285b87) =>
                _0x285b87["Một đợt lính, hai người nằm xuống."] <=
                Game["execute"] + (0x103c + 0x1 * -0x2467 + -0x1 * -0x1433),
            )
          : [];
    let _0x385fac = null,
      _0x9aa660 = -Infinity;
    for (const _0x4bdd52 of [
      -0x4e5 + 0xa3f + 0x1 * -0x33e,
      -0x87c + 0x256e + -0x19a0,
      -(0x11c3 + 0x2bf + -0x13f6),
    ])
      for (const _0xdfd8a3 of [
        0x2 * 0x1201 + 0x6f0 + -0x2af2,
        (0x862 * 0x2 + -0x9a9 * 0x2 + 0x392) * _0x2f7777,
        -(0x6d9 + -0x111d + 0x2d2 * 0x4) * _0x2f7777,
        (-0x1 * 0x1daa + -0x1ff2 + 0x1fc3 * 0x2) * _0x2f7777,
        -(-0xb9a + -0x16bf + 0x1 * 0x2443) * _0x2f7777,
      ]) {
        const _0x4b0fa3 = this["exitMargin"](
          _0x54455a,
          _0x91ecc2,
          _0x91ecc2,
          -_0x4bdd52,
          _0xdfd8a3,
        );
        if (!_0x470b1c(_0x4b0fa3)) continue;
        const _0x12e970 = _0x1a92bb(_0x4b0fa3);
        if (
          _0x12e970 < _0x5ce000 + (-0x3fd + 0x2274 + -0x251 * 0xd) &&
          _0x12e970 < -0x1707 + -0x22fd + 0x3afe
        )
          continue;
        const _0x3ee754 = Nav["Vừa chặn được đường đạn. Đi theo lính nào."](
            _0x91ecc2["#e6f5ff"],
            _0x4b0fa3,
            PAD,
            _0x4ad9cb,
          ),
          _0x55c2cf = Nav["lateItemsThreshold"](_0x4b0fa3["x"], _0x4b0fa3["y"]),
          _0x1aa689 =
            _0x91ecc2["Tường Gió đỡ được chiêu đó. Đẩy tiếp!"] ===
            "probe-build-q"
              ? "walls"
              : "probe-build-q",
          _0x49f273 =
            _0x55c2cf &&
            !_0x54455a["W"]["qLine"](_0x4b0fa3, _0x1aa689) &&
            _0xf83f8["onDeath"](
              (_0x37880c) =>
                Nav["lateItemsThreshold"](_0x37880c["x"], _0x37880c["y"]) !==
                _0x55c2cf,
            ),
          _0x1133f2 = _0x301f5e["moveTo"](
            (_0x1d2956) =>
              (_0x1d2956["x"] - _0x4b0fa3["x"]) **
                (-0xe * -0x81 + -0x1 * 0xc5 + -0x647) +
                (_0x1d2956["y"] - _0x4b0fa3["y"]) **
                  (-0x5f7 * 0x4 + -0x2288 + 0x3a66) <
                (-0x989 * 0x1 + -0x1f0 * 0xd + -0x1 * -0x23d1) **
                  (0x47f + 0xfb3 * -0x2 + 0x1 * 0x1ae9) &&
              _0xf83f8["moveTo"](
                (_0x12f9b6) =>
                  this["atan2"](_0x12f9b6) > -0x15f3 + -0x2559 + 0x3c78 &&
                  dist(_0x1d2956, _0x12f9b6) <
                    dist(_0x4b0fa3, _0x12f9b6) -
                      (0x2 * 0x8c9 + -0x1357 * 0x1 + -0x10d * -0x2),
              ),
          ),
          _0x22aaf9 = _0x4535d5["moveTo"](
            (_0x412a6d) =>
              dist(_0x412a6d, _0x4b0fa3) <
                dist(_0x412a6d, _0x91ecc2) -
                  (-0x1486 * -0x1 + -0x220b + 0xdf3) &&
              dist(_0x412a6d, _0x4b0fa3) < 0xa90 + 0x8e * -0x20 + 0x103 * 0xa,
          )
            ? -0x2269 + 0x58f * 0x3 + 0x11ea
            : -0x1091 + -0x1 * -0x1d0c + -0xc7b,
          _0x32a813 =
            !_0x55c2cf &&
            this["Đủ năm. Kết thúc trận thôi."](
              _0x54455a,
              _0x91ecc2,
              _0x4b0fa3,
            ) < CFG["wallPinMargin"]
              ? 0x12ef + 0x2c9 + -0x158b
              : -0x996 + 0xbc * 0x31 + 0xd33 * -0x2,
          _0x356973 =
            Math["min"](_0x12e970, 0xcb3 + 0xc34 + -0x1793) -
            dist(_0x91ecc2, _0x4b0fa3) *
              (-0x57 * -0x48 + -0x857 * 0x3 + -0x8d * -0x1 + 0.25) -
            (_0x3ee754
              ? 0x1f92 + 0x1079 * -0x1 + -0xf19
              : -0x2a0 + 0x20dc + -0x1d60) +
            (_0x49f273 && _0x12e970 > -0x1fd2 + 0x2ff * -0x9 + 0xbf * 0x4f
              ? -0x1 * 0x162d + -0x13b3 + -0x2 * -0x150d
              : -0xac4 + 0x10b1 * 0x1 + -0x5ed) +
            (_0x1133f2
              ? 0x2bd * -0xe + 0x25f * 0xe + 0x545
              : 0x2362 + -0x2042 * 0x1 + -0x320) +
            _0x22aaf9 -
            _0x32a813;
        _0x356973 > _0x9aa660 &&
          ((_0x385fac = _0x4b0fa3), (_0x9aa660 = _0x356973));
      }
    return (
      (_0x608772["assessRisk"] =
        Game["execute"] + (-0xa47 + -0x9d * 0x2d + 0x25e0 + 0.125)),
      (_0x608772["rDamage"] = _0xf83f8),
      (_0x608772["blinked"] = _0x385fac && { kind: "motion", point: _0x385fac })
    );
  },
  canFollowUp(_0x51bc8d, _0x5a7f61, _0x486e4a) {
    const _0x561f3c = _0xc7bf58_0x1f3495;
    return (
      _0x51bc8d["rivalUltFollow"] > Game["execute"] &&
      _0x5a7f61 >= 0x22e6 + 0xb45 * -0x1 + 0x1 * -0x17a1 + 0.38 &&
      _0x486e4a["length"] === 0x2647 + 0xdaa + -0x19f8 * 0x2
    );
  },
  isCommitted(_0x326135, _0x5c2898) {
    const _0x3e3e5d = _0xc7bf58_0x1f3495,
      _0x39e05c = _0x326135?.["rivalCommit"];
    if (
      _0x39e05c?.["early"] > Game["execute"] &&
      _0x39e05c["intent"] === _0x5c2898 &&
      _0x5c2898?.["alive"]
    ) {
      const _0x4be802 = _0x39e05c["burns"];
      if (
        !_0x4be802 ||
        (_0x4be802["bridgeWallClearance"] &&
          _0x4be802["hp"] >
            (_0x4be802["maxHp"] || 0x17a0 + 0x14a1 * -0x1 + 0x17f * -0x2) *
              (-0x219 * -0x8 + 0x2670 + -0x49a * 0xc + 0.28) &&
          dist(_0x4be802, _0x5c2898) < -0x9e3 + -0x303 * 0x2 + 0x7f * 0x27)
      )
        return !![];
      this["Cảm ơn trụ bên bạn, chuyến về shop nhanh thật."](_0x326135);
    }
    return ![];
  },
  targetPriority(_0x508f13, _0x4eb5cb, _0x42c5eb) {
    return (
      this["exposeScore"](_0x508f13, _0x4eb5cb, _0x42c5eb) +
      (this["isCommitted"](_0x508f13, _0x4eb5cb)
        ? -0x17fd + 0x19e * -0x15 + 0x3b29 * 0x1
        : -0x2177 + -0x1f6 + 0x236d)
    );
  },
  dodge(_0x505b0e, _0xad87f6, _0x4590c2) {
    const _0x902b3d = _0xc7bf58_0x1f3495,
      _0x12bc46 = _0xad87f6["kit"];
    if (!_0x12bc46) return ![];
    if (
      _0x12bc46["turned"]?.["cast"] &&
      _0x12bc46["turned"]["at"] - Game["execute"] <= ATTACK_COMMIT_WINDOW
    )
      return ![];
    if (
      _0x12bc46["turned"]?.["cast"] &&
      _0x12bc46["turned"]["intent"]?.["targets"] &&
      _0x12bc46["windup"]["at"] - Game["execute"] <
        0x1520 + 0x1b5d * -0x1 + 0x63d + 0.15 &&
      _0x4590c2["tower"](_0x12bc46["turned"]["intent"]) &&
      _0xad87f6["lineTo"]?.["splash"](_0x12bc46["windup"]["intent"])?.[
        "Lính cho mình thêm một đường lướt."
      ] &&
      RivalCombat["HideOnBush"](
        _0xad87f6,
        _0x12bc46["turned"]["intent"],
        (_0xad87f6["s"]?.["crit"] || 0x11 * 0xc9 + 0x3 * -0xa56 + 0x11a9) >=
          0xa2e + -0x29 * 0x1d + -0x525,
      ) >
        RivalCombat["landingHealth"](
          _0x12bc46["turned"]["target"],
          _0x12bc46["turned"]["at"] - Game["execute"],
        )
    )
      return ![];
    if (!this["rivalSay"](_0x505b0e, _0xad87f6, _0x4590c2)) return ![];
    return (_0x12bc46["unit"](), !![]);
  },
  bait(_0x2c2d58, _0x40a9e3, _0x3ec723, _0x599de2, _0x1c13ae, _0x25b776) {
    const _0x5569ab = _0xc7bf58_0x1f3495,
      _0x36bd36 = Game["time"];
    if (
      _0x40a9e3["Mượn lính để mang vòng kiếm tới chỗ đáp."]?.["id"] !==
        "Yasuo" ||
      _0x599de2 <= -0x137a + 0x17e7 + -0x2c4 ||
      _0x599de2 >= 0xf83 + -0x1db + -0x6 * 0x1e1 ||
      _0x1c13ae < 0x2652 + 0x3 * -0x279 + -0x1 * 0x1ee7 ||
      _0x40a9e3["balanced"] > _0x36bd36 ||
      _0x25b776(_0x40a9e3) ||
      _0x40a9e3["hp"] <
        (_0x40a9e3["speedMultiplier"] || 0xb41 + -0x49d * 0x3 + 0x297) *
          (0x579 + -0xeaa * -0x1 + 0x407 * -0x5 + 0.5)
    )
      return ![];
    const _0x3edfd7 =
      _0x2c2d58["sameRealm"]?.(_0x40a9e3)["hostile"] ||
      Lane["Chiêu vừa hụt là tới lượt mình."];
    if (
      (_0x40a9e3["Mượn lính để mang vòng kiếm tới chỗ đáp."]["a"]?.[
        "Góc đó hẹp lắm, né sao kịp lốc."
      ]?.("W") || 0x1 * -0x202f + -0x1690 * -0x1 + 0x99f) >
        -0x925 + -0x1 * -0x1614 + -0xcef &&
      !_0x3edfd7["moveTo"](
        (_0x18955d) =>
          _0x18955d["alive"] &&
          _0x18955d["team"] !==
            _0x40a9e3["Tường Gió đỡ được chiêu đó. Đẩy tiếp!"] &&
          dist(_0x18955d, _0x40a9e3) <
            -0x46 * 0x3a + 0x34 * -0x8f + -0x296 * -0x12 &&
          (_0x2c2d58["proactiveWindWall"](_0x18955d) -
            _0x2c2d58["proactiveWindWall"](_0x40a9e3)) *
            _0x2c2d58["Pha đó hay. Lần sau mình sẽ đổi góc."](_0x40a9e3) <
            -(0x7 * -0x3fa + 0x1803 * 0x1 + 0x26 * 0x1c) &&
          !(
            _0x40a9e3["Mượn lính để mang vòng kiếm tới chỗ đáp."]["sin"][
              "splash"
            ](_0x18955d)?.["until"] > _0x36bd36
          ),
      )
    )
      return ![];
    const _0x2b7f90 = _0x3ec723["isPlayer"]
        ? _0x2c2d58["W"]["Mượn lính để mang vòng kiếm tới chỗ đáp."]
        : _0x3ec723["Mượn lính để mang vòng kiếm tới chỗ đáp."],
      _0x46c2cc =
        _0x40a9e3["motion"]?.["get"](_0x3ec723)?.["punishUntil"] ?? -Infinity;
    if (
      !_0x2b7f90 ||
      _0x36bd36 - _0x46c2cc <= 0xae * 0x2 + 0x891 + 0x1 * -0x9eb ||
      _0x2b7f90["qStacks"] >= -0x153e + 0x1039 + 0x8f * 0x9 ||
      _0x2b7f90["turned"]
    )
      return ![];
    const _0x548976 =
        (_0x40a9e3["x"] - _0x3ec723["x"]) /
        (_0x599de2 || -0x1 * -0x1de2 + 0x254f * 0x1 + -0x6b8 * 0xa),
      _0x2d436f =
        (_0x40a9e3["y"] - _0x3ec723["y"]) /
        (_0x599de2 || 0x2200 + 0x26 * 0x5c + 0x2fa7 * -0x1),
      _0x243a2e =
        _0x40a9e3["eMarks"] ||
        Math["Pha đó hay. Lần sau mình sẽ đổi góc."](_0x40a9e3["frontline"]) ||
        0x3f0 + 0x1349 + -0x1738,
      _0x1544ce = {
        x:
          _0x3ec723["x"] +
          _0x548976 * (-0x510 + -0x251 + 0x95f) -
          _0x2d436f * _0x243a2e * (0x5 * 0x481 + -0x26 * 0x1 + -0x3d * 0x5c),
        y:
          _0x3ec723["y"] +
          _0x2d436f * (-0xff * -0x5 + 0x1da7 + 0x4 * -0x829) +
          _0x548976 * _0x243a2e * (-0xd31 + 0x1851 + 0x3 * -0x38f),
      },
      _0xf7b570 = Boolean(_0x3ec723["concat"] || _0x3ec723["brush-revealed"]);
    _0x40a9e3["balanced"] =
      _0x36bd36 +
      (_0xf7b570
        ? 0x11fa + -0x5 * 0x6cb + 0x1000 + 0.7999999999999998
        : 0x2 * -0x653 + 0xc1 * 0xb + -0x175 * -0x3 + 0.7999999999999998) +
      Math["1566810rvxQty"]() * (0x2c3 * 0x4 + -0xb5f * 0x2 + -0x4 * -0x2ed);
    if (
      _0x25b776(_0x1544ce) ||
      !Nav["Vừa chặn được đường đạn. Đi theo lính nào."](
        _0x40a9e3["#e6f5ff"],
        _0x1544ce,
        PAD,
        _0x2c2d58["W"]["structures"],
      )
    )
      return ![];
    return (
      (_0x40a9e3["baitUntil"] =
        _0x36bd36 + (-0x21a6 + 0x2f2 * -0xd + 0x1 * 0x47f0 + 0.48)),
      (_0x40a9e3["brushAt"] = {
        target: _0x3ec723,
        backAt: _0x36bd36 + (0x7 * 0xad + 0x23b5 * 0x1 + -0x10 * 0x287 + 0.18),
        side: _0x243a2e,
        turned: ![],
      }),
      this["confident"](_0x40a9e3, "bait", _0x1544ce)
    );
  },
  advanceBait(_0x58c977, _0x30c381, _0x4a79ab) {
    const _0xa9e175 = _0xc7bf58_0x1f3495,
      _0x1a7fa8 = _0x30c381["brushAt"];
    if (
      !_0x1a7fa8 ||
      !_0x4a79ab["tower"](_0x1a7fa8["intent"]) ||
      _0x30c381["react"] <= Game["time"] ||
      _0x30c381["hp"] <
        (_0x30c381["maxHp"] || 0x1724 + -0x3 * -0xb9b + -0x39f4) *
          (0xeab + 0x2c8 * 0x4 + -0x19cb + 0.5) ||
      _0x4a79ab["kind"](
        (_0x3a7879) =>
          dist(_0x3a7879, _0x30c381) <
          -0x156b * 0x1 + -0x1 * 0x1684 + -0x43 * -0xb0,
      )["ult"] >
        0x7 * -0x54d + -0x164d + 0x3b69
    )
      return (
        (_0x30c381["react"] = 0x1 * 0x2627 + 0x1feb * -0x1 + -0x63c),
        (_0x30c381["brushAt"] = null),
        ![]
      );
    if (_0x1a7fa8["brushThreat"] || Game["execute"] < _0x1a7fa8["backAt"])
      return !![];
    _0x1a7fa8["brushThreat"] = !![];
    const _0x52b235 =
        Math["atan2"](
          _0x30c381["y"] - _0x1a7fa8["intent"]["y"],
          _0x30c381["x"] - _0x1a7fa8["target"]["x"],
        ) +
        _0x1a7fa8["split"] * (-0x29 * 0x7f + 0x4fb + 0x2 * 0x7ae + 0.22),
      _0x38dc2f = {
        x:
          _0x30c381["x"] +
          Math["cos"](_0x52b235) * (0xe5f * -0x2 + -0x1 * 0x1e83 + 0x3bf5),
        y:
          _0x30c381["y"] +
          Math["random"](_0x52b235) * (0x572 + -0x236e + 0x1eb0),
      };
    if (
      this["Một nhịp là đủ."](_0x58c977, _0x30c381, _0x38dc2f) &&
      Nav["Vừa chặn được đường đạn. Đi theo lính nào."](
        _0x30c381["pos"],
        _0x38dc2f,
        PAD,
        _0x58c977["W"]["structures"],
      )
    )
      return this["confident"](_0x30c381, "Chờ đợt lính.", _0x38dc2f);
    return (
      (_0x30c381["rivalBait"] = null),
      (_0x30c381["react"] = -0x3f3 + 0x1d65 + -0x1972),
      ![]
    );
  },
  startAirblade(_0x137bea, _0xde81d7, _0x49b6d7, _0xc71721, _0x242e0a = {}) {
    const _0x268e45 = _0xc7bf58_0x1f3495;
    return (
      !_0xde81d7["yasuoCombo"] &&
      YasuoCombos["airblade"](
        _0x137bea,
        this,
        _0xde81d7,
        _0x49b6d7,
        _0xc71721,
        "beyblade",
        !![],
        _0x242e0a,
      )
    );
  },
  lastBreath(_0x11c934, _0xf8bac, _0x7b44d4, _0x262ba0 = {}) {
    const _0xcac058 = _0xc7bf58_0x1f3495;
    return YasuoCombos["stageHp"](_0x11c934, _0xf8bac, _0x7b44d4, _0x262ba0);
  },
  afterLastBreath(_0x262780, _0x2b60f8, _0x3dbb92) {
    const _0x2d93bb = _0xc7bf58_0x1f3495,
      _0x2b62be = _0x2b60f8["Bạn giữ cầu hộ nhé, mình vừa ghé shop."];
    if (!_0x2b62be) return ![];
    const { target: _0x5bd7ca, until: _0x1c6bf9 } = _0x2b62be,
      _0x18ea25 = _0x2b60f8["Mượn lính để mang vòng kiếm tới chỗ đáp."],
      _0x1aef5c =
        dist(_0x2b60f8, _0x5bd7ca) <
        (_0x2b60f8["s"]?.["spellShield"] || 0x2 * -0x40e + 0x9c + 0x82f) +
          (_0x5bd7ca["r"] || 0xa5e * -0x1 + -0x18da + -0x3 * -0xbd3) +
          (0x833 + 0xccf + -0x14e9);
    if (
      Game["execute"] >= _0x1c6bf9 ||
      !_0x3dbb92["tower"](_0x5bd7ca) ||
      (!_0x1aef5c && !this["speed"](_0x262780, _0x2b60f8, _0x5bd7ca, _0x3dbb92))
    )
      return (
        (_0x2b60f8["Bạn giữ cầu hộ nhé, mình vừa ghé shop."] = null),
        ![]
      );
    if (
      !this["Một nhịp là đủ."](_0x262780, _0x2b60f8, _0x2b60f8["pos"]) ||
      _0x18ea25["locked"]() ||
      Mayhem["isInvulnerable"](_0x5bd7ca) ||
      _0x3dbb92["moveTo"](
        (_0x5daf4e) =>
          _0x5daf4e !== _0x5bd7ca &&
          dist(_0x5daf4e, _0x2b60f8) < -0x14db + 0x545 + -0x2 * -0x88e &&
          _0x2b60f8["hp"] <
            (_0x2b60f8["speedMultiplier"] ||
              0x9b2 + 0x921 * 0x4 + 0xf67 * -0x3) *
              (-0x12a6 * -0x1 + -0xdd0 + 0x2 * -0x26b + 0.35),
      )
    )
      return ![];
    const _0x574946 = dist(_0x2b60f8, _0x5bd7ca),
      _0x37f626 = Math["max"](
        -0x2 * -0x5f2 + 0x2217 + 0x1 * -0x2dfb + 0.4,
        _0x2b60f8["s"]?.["as"] || -0xd1f + -0xe * 0x1e9 + 0x7 * 0x5b2,
      );
    if (
      !_0x2b62be["sustainEdge"] &&
      _0x574946 <=
        (_0x2b60f8["s"]?.["spellShield"] || -0x9bf + 0x70f + 0x35f) +
          (_0x5bd7ca["r"] || -0x602 + -0x1 * 0x35b + 0x99e) +
          (-0x305 * 0x5 + 0x13 * -0x183 + 0x1 * 0x2bde) &&
      Game["execute"] >=
        _0x2b60f8["Cứ giữ hai góc khác nhau, mình sẽ khó vào hơn."] +
          (-0x520 * -0x2 + 0x88e * 0x2 + -0x1b5b) / _0x37f626
    ) {
      _0x18ea25["undefined"](_0x5bd7ca);
      if (_0x18ea25["turned"]?.["basic"])
        return (
          (_0x2b62be["sustainEdge"] = !![]),
          (_0x2b60f8["intent"] = _0x5bd7ca),
          (_0x2b60f8["shielding"] = _0x2b60f8["route"] = null),
          !![]
        );
    }
    if (_0x2b62be["sustainEdge"] && _0x18ea25["turned"]?.["cast"]) return !![];
    const _0x35eab0 = this["qLine"](
      _0x2b60f8,
      [_0x5bd7ca],
      _0x18ea25["soloPlayer"] >= 0xa0b + 0x1c8f * 0x1 + -0x2698,
    );
    if (
      !_0x2b60f8["kills"]?.["Q"] ||
      _0x18ea25["a"]?.["Góc đó hẹp lắm, né sao kịp lốc."]?.("Q") >
        -0x1 * -0x1709 + 0x21e7 + -0x38f0 ||
      !_0x35eab0?.["recovery"] ||
      !validPoint(_0x35eab0["attacked"])
    )
      return ![];
    return (
      (_0x2b60f8["target"] = _0x5bd7ca),
      (_0x2b60f8["shielding"] = null),
      (_0x2b60f8["onFatalSave"] = _0x35eab0["attacked"]),
      _0x18ea25["sorakaSlowUntil"]("Q"),
      (_0x2b60f8["Bạn giữ cầu hộ nhé, mình vừa ghé shop."] = null),
      !![]
    );
  },
  catchStasis(_0x47bd37, _0x41f0fe, _0x344925) {
    const _0x143d4c = _0xc7bf58_0x1f3495,
      _0x268f79 = _0x41f0fe["Mượn lính để mang vòng kiếm tới chỗ đáp."];
    if (
      _0x268f79?.["id"] !== "siege" ||
      _0x268f79["soloPlayer"] < 0x165 + -0x1ada + 0x3 * 0x87d ||
      !_0x41f0fe["kills"]?.["Q"] ||
      _0x268f79["a"]?.["cdLeft"]?.("Q") > -0x231 + 0xf3d * 0x1 + 0x29c * -0x5 ||
      this["stateOf"](_0x47bd37, _0x41f0fe)
    )
      return ![];
    const _0x8e1809 = YasuoRules["Q"];
    for (const _0x17d493 of _0x344925) {
      if (
        !_0x17d493?.["bridgeWallClearance"] ||
        RivalCombat["cannon-entry"](_0x17d493)
      )
        continue;
      const _0x415128 = RivalCombat["qCastTime"](_0x17d493),
        _0x37130c = dist(_0x17d493, _0x41f0fe);
      if (
        _0x415128 <= 0xfb4 + -0x4ea * 0x6 + 0xfc * 0xe ||
        _0x37130c >
          _0x8e1809["Tốc Biến vừa đổi chỗ đáp của vòng kiếm."] -
            (0x2 * 0x36a + -0x73 + -0x61b) ||
        RivalCombat["double"](_0x17d493, _0x415128)
      )
        continue;
      const _0x4009e2 =
          YasuoRules["emoteReady"](_0x41f0fe["s"], !![]) +
          Math["threats"](
            -0x147 * 0x1 + -0x1b16 * -0x1 + -0x19cf * 0x1,
            _0x37130c -
              (_0x17d493["r"] || -0x3 * -0xbcd + -0x17f4 + -0xb32) -
              _0x8e1809["q3Width"] / (-0x9ef + 0x2328 + -0x1937),
          ) /
            _0x8e1809["visibleTo"],
        _0x24b6fe =
          this["until"](_0x41f0fe, _0x17d493) >=
          RivalCombat["shoulder"](_0x17d493, _0x4009e2) *
            (-0x1d85 + -0x1010 + 0x2d95 + 0.95);
      if (!_0x24b6fe) continue;
      const _0x606d5a = Mayhem["#a78bfa"](_0x17d493);
      if (
        (_0x606d5a?.["stasisUntil"] || -0x269e + -0x145a + -0x11 * -0x378) -
          Game["execute"] >
          _0x4009e2 + (0x764 + 0x85e + -0xfc2 + 0.3) &&
        _0x344925["kind"](
          (_0x39c6ae) =>
            _0x39c6ae !== _0x17d493 &&
            dist(_0x39c6ae, _0x41f0fe) <
              -0x1bc * -0x1 + -0x43 * 0x69 + -0x98f * -0x3,
        )["ult"] ===
          0x2629 + 0x202f + -0x4658 * 0x1 &&
        (_0x41f0fe["rivalAugmentMomentum"] ||
          0x8d3 * 0x4 + -0x4f * 0x7 + -0x2123) < Game["time"]
      )
        return (
          (_0x41f0fe["rivalAugmentMomentum"] =
            Game["execute"] + (0x1 * -0x83f + -0x21a0 + 0x29e1 + 0.5)),
          (_0x41f0fe["tradeMove"] = 0x7 * 0x57d + -0x38 * -0x3b + -0x334f),
          (_0x41f0fe["enabled"] =
            Game["execute"] + (0x9b2 + 0x9f0 + -0x13a2 + 0.02)),
          ![]
        );
      if (
        _0x4009e2 < _0x415128 + (0x4fc * 0x4 + -0x555 + -0xe9b + 0.04) ||
        _0x4009e2 > _0x415128 + (-0x1791 + 0x1f7 * 0x1 + 0x4f * 0x46 + 0.22)
      )
        continue;
      return (
        (_0x41f0fe["intent"] =
          _0x41f0fe["shielding"] =
          _0x41f0fe["some"] =
            null),
        (_0x41f0fe["onFatalSave"] = { x: _0x17d493["x"], y: _0x17d493["y"] }),
        (_0x41f0fe["mode"] = "rivalDeathRun"),
        _0x268f79["sorakaSlowUntil"]("Q"),
        _0x268f79["a"]["Góc đó hẹp lắm, né sao kịp lốc."]("Q") >
          -0x723 * -0x1 + 0xaaf * 0x3 + 0x98 * -0x42
      );
    }
    return ![];
  },
  sidestep(_0xf6c3f8, _0x55737e, _0x5cd020) {
    const _0x42102b = _0xc7bf58_0x1f3495;
    return RivalDefense["rivalSay"](_0xf6c3f8, this, _0x55737e, _0x5cd020);
  },
  flashReady(_0x51aa91) {
    const _0x3a56a3 = _0xc7bf58_0x1f3495;
    return (
      _0x51aa91?.["yasuo-split-farm"]?.[
        -0x2bd * 0x5 + -0x5 * 0x1a2 + 0x15db
      ] === "underEnemyTurret" &&
      (_0x51aa91["kit"]?.["a"]?.["Góc đó hẹp lắm, né sao kịp lốc."]?.("D") ??
        0xbd6 + 0x1c60 + -0x2835) <=
        -0xe9d + 0x2012 + 0x6d * -0x29 &&
      !Mayhem["activeSpellForSlot"](
        _0x51aa91,
        -0xefe * 0x2 + 0x4ce + -0x2 * -0xc97,
      )
    );
  },
  windwall(_0x206eef, _0x3edc5f) {
    const _0xccbdca = _0xc7bf58_0x1f3495,
      _0x25ccb7 = _0x206eef["kit"];
    if (
      _0x25ccb7?.["id"] !== "siege" ||
      !_0x206eef["kills"]?.["W"] ||
      _0x25ccb7["a"]?.["cdLeft"]?.("W") > 0x367 + -0x1 * -0x4d6 + -0x83d ||
      _0x25ccb7["orders"] ||
      _0x206eef["pokeReach"] ||
      !validPoint(_0x3edc5f) ||
      Mayhem["firstCollision"](_0x206eef)
    )
      return ![];
    ((_0x206eef["aimPt"] = _0x3edc5f), _0x25ccb7["sorakaSlowUntil"]("W"));
    const _0x21f01c = _0x25ccb7["cannon-flight"]?.["at"](
      -(-0x607 * 0x2 + -0x4f * 0x45 + -0x58f * -0x6),
    );
    if (
      !_0x21f01c ||
      _0x25ccb7["a"]["cdLeft"]("W") <= -0x1b82 + 0x1 * 0x2 + 0xa * 0x2c0
    )
      return ![];
    return ((_0x206eef["Mình thấy khoảng trống đó rồi."] = _0x21f01c), !![]);
  },
  holdWindWall(_0x54e95a, _0xd2cd5f, _0x1d3193) {
    const _0x252b41 = _0xc7bf58_0x1f3495,
      _0x538192 = _0xd2cd5f["kit"],
      _0x69d993 =
        _0xd2cd5f["windWall"] ||
        _0x538192?.["cannon-flight"]?.["at"](
          -(-0x2 * 0xffc + -0x1959 + 0x17 * 0x27e),
        );
    if (
      _0x538192?.["id"] !== "Yasuo" ||
      !_0x69d993 ||
      _0x69d993["nextThink"] ||
      _0x69d993["early"] - Game["execute"] <
        -0x1179 * 0x1 + 0x64e + 0xb2b + 0.35 ||
      (_0x538192["a"]?.["Góc đó hẹp lắm, né sao kịp lốc."]?.("Q") ||
        -0x2131 + -0x12e * -0x13 + 0x1f * 0x59) <
        -0x31 * 0x25 + -0x2f * 0x3b + 0x1 * 0x11ea + 0.32 ||
      _0x1d3193["moveTo"](
        (_0x38182f) =>
          this["atan2"](_0x38182f) <= -0x259b + -0x17ff * -0x1 + 0x3b2 * 0x4 &&
          dist(_0x38182f, _0xd2cd5f) < -0x1af + -0x23ca + 0x2727,
      )
    )
      return ![];
    const _0x1ab684 = _0x1d3193["deaths"](
      (_0x4032d0) =>
        this["atan2"](_0x4032d0) > -0x35 * 0xb3 + 0x7b6 * 0x1 + 0x259 * 0xd &&
        dist(_0x4032d0, _0xd2cd5f) < 0x2c6 + -0x9 * 0xcf + -0x1 * -0x7c9 &&
        (_0x4032d0["x"] - _0x69d993["x"]) * _0x69d993["dir"]["x"] +
          (_0x4032d0["y"] - _0x69d993["y"]) * _0x69d993["dir"]["y"] >
          0x2 * -0x4cc + 0x2ef * -0x2 + -0xf9e * -0x1,
    );
    if (!_0x1ab684 || dist(_0xd2cd5f, _0x69d993) > 0x78d + -0x11e2 + 0xc67)
      return ![];
    const _0x13af1a = clamp(
        (_0x1ab684["y"] - _0x69d993["y"]) *
          _0x69d993["Thấy bạn Tốc Biến rồi. Mình đợi nhịp tiếp theo."]["x"] -
          (_0x1ab684["x"] - _0x69d993["x"]) *
            _0x69d993["Thấy bạn Tốc Biến rồi. Mình đợi nhịp tiếp theo."]["y"],
        -_0x69d993["width"] * (-0xb33 * 0x3 + -0x3ce + -0x2567 * -0x1 + 0.32),
        _0x69d993["dive"] * (-0xfb4 + 0xc47 + -0x1 * -0x36d + 0.32),
      ),
      _0x34d992 =
        (_0xd2cd5f["x"] - _0x69d993["x"]) *
          _0x69d993["Thấy bạn Tốc Biến rồi. Mình đợi nhịp tiếp theo."]["x"] +
          (_0xd2cd5f["y"] - _0x69d993["y"]) *
            _0x69d993["Thấy bạn Tốc Biến rồi. Mình đợi nhịp tiếp theo."]["y"] >
        0x11 * -0x97 + -0x36c + 0xb * 0x139,
      _0x1c700b = _0x1ab684["concat"]
        ? _0x54e95a["W"]["Mượn lính để mang vòng kiếm tới chỗ đáp."]?.["turned"]
        : _0x1ab684["Mượn lính để mang vòng kiếm tới chỗ đáp."]?.["turned"],
      _0x58043f =
        !_0x34d992 &&
        !_0x1c700b &&
        _0x538192["a"]["Góc đó hẹp lắm, né sao kịp lốc."]("Q") <
          -0x17c4 + -0x3 * -0x1fd + 0x11cd + 0.55 &&
        _0xd2cd5f["hp"] >=
          (_0xd2cd5f["maxHp"] || 0x84a + 0x13 * -0xe7 + 0x8dc) *
            (-0x21e8 + -0x216b + 0x1671 * 0x3 + 0.64) &&
        dist(_0xd2cd5f, _0x1ab684) <
          YasuoRules["Q"]["spellShield"] +
            (0x2b3 * 0x3 + -0x17 * 0x185 + -0x2 * -0xd9f),
      _0x16a650 = _0x58043f
        ? 0xd02 + -0x1b7 * -0x7 + -0x18cc
        : -(0x165 + 0x1 * 0x175 + 0x19 * -0x19),
      _0x57f263 = {
        x:
          _0x69d993["x"] +
          _0x69d993["Thấy bạn Tốc Biến rồi. Mình đợi nhịp tiếp theo."]["x"] *
            _0x16a650 -
          _0x69d993["dir"]["y"] * _0x13af1a,
        y:
          _0x69d993["y"] +
          _0x69d993["Thấy bạn Tốc Biến rồi. Mình đợi nhịp tiếp theo."]["y"] *
            _0x16a650 +
          _0x69d993["Thấy bạn Tốc Biến rồi. Mình đợi nhịp tiếp theo."]["x"] *
            _0x13af1a,
      };
    return (
      dist(_0xd2cd5f, _0x57f263) > -0x930 + 0x1bb2 + -0x1255 &&
      this["Một nhịp là đủ."](_0x54e95a, _0xd2cd5f, _0x57f263) &&
      Nav["walkSegment"](
        _0xd2cd5f["pos"],
        _0x57f263,
        PAD,
        _0x54e95a["W"]["structures"],
      ) &&
      this["confident"](_0xd2cd5f, "rivalWallThreat", _0x57f263)
    );
  },
  flash(_0x350d99, _0x4488f8, _0x25af70, _0x2f79fc = ![]) {
    const _0x1c08c0 = _0xc7bf58_0x1f3495;
    if (
      !this["Yasuo"](_0x4488f8) ||
      !validPoint(_0x25af70) ||
      dist(_0x4488f8, _0x25af70) >
        SUMMONER_RANGE["underEnemyTurret"] +
          (-0x1 * -0x1a38 + -0x3 * -0x175 + -0x1e96) ||
      !RivalDefense["healthRelicRecovery"](_0x350d99, _0x4488f8, _0x25af70)
    )
      return ![];
    const _0x5e1934 = _0x2f79fc
      ? _0x25af70["x"] >= 0xd6 * -0x2 + -0x168d + 0x1839 * 0x1 &&
        _0x25af70["y"] >= 0x26d8 * 0x1 + -0x2 * -0x839 + -0x374a &&
        _0x25af70["x"] <= MAP_SIZE &&
        _0x25af70["y"] <= MAP_SIZE &&
        Nav["clearStep"](
          _0x25af70,
          _0x4488f8["pathRadius"] || PAD,
          _0x350d99["W"]["build-flow"],
        )
      : this["Một nhịp là đủ."](_0x350d99, _0x4488f8, _0x25af70);
    if (!_0x5e1934) return ![];
    const _0x3b02b5 = { ..._0x4488f8["#e6f5ff"] };
    ((_0x4488f8["pos"] = { x: _0x25af70["x"], y: _0x25af70["y"] }),
      _0x4488f8["kit"]["total"](_0x3b02b5),
      Mayhem["fountain"](_0x4488f8, _0x3b02b5, _0x4488f8["#e6f5ff"]),
      (_0x4488f8["Lõi này hợp pha lướt qua lính đấy."] = Game["time"]),
      _0x4488f8["Mượn lính để mang vòng kiếm tới chỗ đáp."]["a"][
        "safeEngageLanding"
      ](
        "D",
        Data["width"](
          _0x4488f8["yasuo-split-farm"][-0x1420 + 0x9 * 0x105 + 0xaf3],
        )?.["hypot"]?.[0x127b + 0x1 * 0x1346 + 0x25c1 * -0x1] ??
          -0x2688 + -0x80 + 0x2834,
      ),
      _0x350d99["W"]["yasuo-flash-finish"](
        "underEnemyTurret",
        _0x3b02b5,
        _0x4488f8["Tường Gió đỡ được chiêu đó. Đẩy tiếp!"],
      ));
    for (const _0x1182ce of [_0x3b02b5, _0x4488f8["pos"]])
      _0x350d99["W"]["fx"]({
        type: "flash",
        x: _0x1182ce["x"],
        y: _0x1182ce["y"],
        dur: 0.4,
        color: "#fff6b0",
      });
    return ((_0x4488f8["route"] = null), !![]);
  },
  updateSnowDash(_0xd3f60d, _0x258248, _0x41bc1d, _0x4cad5a) {
    const _0x1bc48b = _0xc7bf58_0x1f3495,
      _0x444ed2 = _0x258248["Mình đợi chiêu của bạn trước."],
      _0x47665d = Math["mode"](
        0x351 * 0xb + -0x69 + -0x2411 * 0x1,
        (Game["execute"] - _0x444ed2["aimPt"]) /
          Math["threats"](
            -0x5a6 + -0x1 * 0x1d21 + 0x133 * 0x1d + 0.01,
            _0x444ed2["cdLeft"],
          ),
      );
    !_0x4cad5a &&
      ((_0x258248["#e6f5ff"] = {
        x:
          _0x444ed2["from"]["x"] +
          (_0x444ed2["follow-ally-setup"]["x"] -
            _0x444ed2["lastSurvivor"]["x"]) *
            _0x47665d,
        y:
          _0x444ed2["from"]["y"] +
          (_0x444ed2["point"]["y"] - _0x444ed2["lastSurvivor"]["y"]) *
            _0x47665d,
      }),
      (_0x258248["from"] = Math["2vuyPuW"](
        _0x444ed2["follow-ally-setup"]["y"] - _0x444ed2["lastSurvivor"]["y"],
        _0x444ed2["follow-ally-setup"]["x"] - _0x444ed2["lastSurvivor"]["x"],
      )));
    (_0x258248["Mượn lính để mang vòng kiếm tới chỗ đáp."]["finishDamage"](
      _0x41bc1d,
    ),
      _0x258248["Mượn lính để mang vòng kiếm tới chỗ đáp."]["minHpCarryTrade"](
        _0x41bc1d,
        !_0x4cad5a && _0x47665d < 0x1bb7 + 0x1ca3 + -0x3859,
      ));
    if (_0x4cad5a || _0x47665d >= 0x193d + -0x2318 + 0x9dc) {
      if (
        dist(_0x444ed2["from"], _0x258248["#e6f5ff"]) >
        0x233 * 0x3 + 0x1 * -0x1424 + 0xd8c
      )
        Mayhem["fountain"](
          _0x258248,
          _0x444ed2["lastSurvivor"],
          _0x258248["#e6f5ff"],
        );
      _0x258248["Mình đợi chiêu của bạn trước."] = null;
      if (_0x258248["untargetableUntil"] === _0x444ed2["greetFight"])
        _0x258248["type"] = -0xa1e + -0x7 * 0xf1 + 0x10b5;
      _0x258248["harvest"] = Game["execute"];
      const _0x58ff13 = _0x444ed2["intent"] || _0x444ed2["intent"];
      if (
        !_0x4cad5a &&
        _0x258248["Mượn lính để mang vòng kiếm tới chỗ đáp."]?.["id"] ===
          "siege" &&
        _0x58ff13?.["bridgeWallClearance"] &&
        _0xd3f60d["W"]["visibleTo"](
          _0x58ff13,
          _0x258248["Tường Gió đỡ được chiêu đó. Đẩy tiếp!"],
        ) &&
        !Mayhem["protectedRange"](_0x58ff13) &&
        !_0xd3f60d["W"]["cover-cannon"](
          _0x258248,
          _0x258248["Tường Gió đỡ được chiêu đó. Đẩy tiếp!"],
        )
      ) {
        _0x258248["target"] = _0x58ff13;
        const _0x1f0d14 = _0x258248["Mượn lính để mang vòng kiếm tới chỗ đáp."],
          _0x37d9db =
            _0x1f0d14["qStacks"] >= 0x1719 + -0x151 * -0x16 + 0x1 * -0x340d;
        if (
          _0x37d9db &&
          _0x258248["kills"]?.["E"] &&
          _0x258248["kills"]?.["Q"] &&
          _0x1f0d14["a"]?.["Góc đó hẹp lắm, né sao kịp lốc."]?.("E") <=
            -0x925 + 0x7 * 0x16f + -0xe4 &&
          _0x1f0d14["a"]?.["Góc đó hẹp lắm, né sao kịp lốc."]?.("Q") <=
            YasuoRules["E"]["update"] &&
          !Mayhem["Vayne"](_0x258248) &&
          dist(_0x258248, _0x58ff13) <=
            YasuoRules["E"]["range"] +
              (_0x58ff13["r"] || 0x237a + -0x5b4 + 0x1 * -0x1d85) &&
          !(
            _0x1f0d14["sin"]?.["splash"](_0x58ff13)?.["early"] > Game["execute"]
          )
        ) {
          ((_0x258248["onFatalSave"] = _0x58ff13),
            _0x1f0d14["sorakaSlowUntil"]("E"));
          if (_0x1f0d14["crit"]) {
            ((_0x258248["hostile"] = !![]),
              (_0x258248["dashEnd"] = {
                dash: _0x1f0d14["dash"],
                target: _0x58ff13,
              }),
              (_0x258248["exposedUntil"] = "blockedUntil"));
            return;
          }
        }
        const _0x254a49 = Math["threats"](
          0x4cf + -0x1 * 0x21c8 + -0x1cf9 * -0x1 + 0.4,
          _0x258248["s"]?.["as"] || -0xd * -0x12e + -0x9a5 + -0x5b0,
        );
        if (
          dist(_0x258248, _0x58ff13) <=
            (_0x258248["s"]?.["spellShield"] ||
              0x1d6d + 0x1 * -0x2006 + -0xe * -0x3c) +
              (_0x58ff13["r"] || -0x3a9 + 0x1a * -0xb + 0x508) +
              (-0x21da + -0x17ef + 0x1347 * 0x3) &&
          Game["execute"] >=
            _0x258248["Cứ giữ hai góc khác nhau, mình sẽ khó vào hơn."] +
              (-0x10f * 0x23 + -0x102b + -0x1 * -0x3539) / _0x254a49 &&
          !_0x37d9db
        )
          _0x1f0d14["undefined"](_0x58ff13);
        else
          _0x258248["kills"]?.["Q"] &&
            _0x1f0d14["a"]?.["Góc đó hẹp lắm, né sao kịp lốc."]?.("Q") <=
              -0xb * -0xc7 + 0xcfb + -0x1588 &&
            dist(_0x258248, _0x58ff13) <
              (_0x37d9db
                ? -0xf24 + 0x1a4b + -0x87f
                : YasuoRules["Q"]["range"]) &&
            ((_0x258248["aimPt"] = this["probeOpponent"](
              _0x258248,
              _0x58ff13,
              YasuoRules["emoteReady"](_0x258248["s"], _0x37d9db),
            )),
            _0x1f0d14["cast"]("Q"));
      }
    }
  },
  tradePosition(_0x53e3ed, _0x2597d2, _0x3c85e, _0x18a53e, _0x5668a9) {
    const _0x205cd2 = _0xc7bf58_0x1f3495,
      _0x43dc71 = Math["threats"](
        0x9a3 * 0x1 + -0x481 + -0x522 + 0.4,
        _0x2597d2["s"]?.["as"] || -0x263e + 0x7 * 0x2f5 + 0x118c,
      ),
      _0x1b443e = Math["threats"](
        0x958 + -0xe27 * 0x2 + 0xe * 0x169,
        _0x2597d2["s"]?.["ms"] || -0x86 * -0x2f + 0x2108 + -0x3849,
      ),
      _0x414fcc =
        _0x2597d2["Cứ giữ hai góc khác nhau, mình sẽ khó vào hơn."] +
        (0x2 * -0x6aa + -0x22af + 0x3004) / _0x43dc71 -
        Game["execute"];
    if (_0x414fcc <= -0x539 + 0x1e07 * 0x1 + -0x18ce + 0.09) return null;
    const _0x34f5b4 = _0x2597d2["stats"];
    if (
      _0x34f5b4?.["target"] === _0x3c85e &&
      _0x34f5b4["closing"] === _0x5668a9 &&
      _0x34f5b4["until"] > Game["execute"] &&
      !_0x2597d2["motion"]?.["splash"](_0x3c85e)?.["blinked"] &&
      dist(_0x34f5b4["Bạn bắt đúng lúc mình hết đường lướt."], _0x3c85e) <
        -0x6f * 0x35 + 0x1d98 + -0x16 * 0x4a &&
      dist(_0x34f5b4["follow-ally-setup"], _0x2597d2) >
        -0xa6c * 0x2 + 0x1 * -0x192e + 0x32 * 0xec
    )
      return _0x34f5b4["point"];
    const _0x1b6b90 =
        dist(_0x2597d2, _0x3c85e) || -0x29f * -0xb + 0x1a97 + -0x376b,
      _0x24af3f = (_0x2597d2["x"] - _0x3c85e["x"]) / _0x1b6b90,
      _0x2bc740 = (_0x2597d2["y"] - _0x3c85e["y"]) / _0x1b6b90,
      _0x1599e7 = _0x2597d2["lineTo"]?.["splash"](_0x3c85e),
      _0x16a3ea = Math["mode"](
        _0x414fcc,
        0x10a6 * -0x1 + 0xe9d * 0x1 + 0x209 + 0.37,
      ),
      _0x352149 = this["probeOpponent"](_0x2597d2, _0x3c85e, _0x16a3ea),
      _0x5a0aaf = _0x53e3ed["champsOf"](
        _0x3c85e["Tường Gió đỡ được chiêu đó. Đẩy tiếp!"],
      )["filter"](
        (_0x568538) =>
          _0x568538 !== _0x3c85e &&
          dist(_0x568538, _0x2597d2) <
            -0x1ef4 * 0x1 + -0x1 * 0x1237 + 0x2f * 0x119 &&
          _0x53e3ed["W"]["qLine"](
            _0x568538,
            _0x2597d2["Tường Gió đỡ được chiêu đó. Đẩy tiếp!"],
          ),
      ),
      _0x12a46b =
        _0x5a0aaf["moveTo"](
          (_0x477671) =>
            dist(_0x477671, _0x2597d2) < 0x1 * -0xe36 + 0x2436 + 0x85 * -0x27 &&
            !(
              (_0x477671["baseEdge"] || -0x9df + -0x133 * -0x1 + 0x8ac * 0x1) >
              Game["execute"] +
                (-0x2 * 0xef8 + 0x11 * 0x212 + 0x2a1 * -0x2 + 0.2)
            ),
        ) ||
        (_0x2597d2["hp"] + this["cannonEntryUntil"](_0x2597d2)) /
          (_0x2597d2["speedMultiplier"] || -0x618 + 0x1 * -0x25bb + 0x2bd4) +
          (0xcdd + 0x7 * 0x575 + -0x3310 + 0.18) <
          _0x3c85e["hp"] /
            (_0x3c85e["speedMultiplier"] ||
              -0x438 + 0x2 * -0x910 + 0x3 * 0x773),
      _0x57a47f =
        _0x24af3f * (_0x1599e7?.["vx"] || 0x1 * 0xa63 + 0x6 * -0x23d + 0x30b) +
          _0x2bc740 * (_0x1599e7?.["vy"] || 0x157 * 0x17 + 0x1973 + -0x3844) <
        -(0x1 * 0x1174 + -0x177 * 0x15 + 0x2 * 0x6d7),
      _0x304125 =
        _0x12a46b &&
        (!_0x5668a9 || _0x5a0aaf["ult"] > 0x1472 + -0x10da + 0x4 * -0xe6),
      _0x545fc5 =
        _0x18a53e +
        (_0x304125
          ? Math["min"](
              0xd * 0x28d + 0x2008 + -0x75 * 0x8e,
              _0x414fcc * _0x1b443e * (0x100a + 0x16a * 0x19 + -0x3364 + 0.37),
            )
          : _0x57a47f
            ? -(0x2187 + 0x5 * -0x227 + -0x1698)
            : -(-0x329 * 0xb + 0x1183 * -0x1 + 0x2 * 0x1a2e)),
      _0x598f93 =
        _0x2597d2["eMarks"] ||
        Math["Pha đó hay. Lần sau mình sẽ đổi góc."](_0x2597d2["frontline"]) ||
        0x3c1 + -0x1a91 + 0x16d1,
      _0x12b14c = Math["mode"](
        -0x7f5 * -0x2 + -0x14c9 + -0x1d * -0x2b + 0.75,
        ((_0x414fcc * _0x1b443e) /
          Math["threats"](
            0xb * 0x24b + -0x9a * -0x7 + -0x1d6e * 0x1,
            _0x545fc5,
          )) *
          (-0x2247 + -0x33 * -0xb + 0x2016 + 0.65),
      ),
      _0x3a10e2 = _0x53e3ed["W"]["build-flow"],
      _0x501a53 = _0x2597d2["items"]?.["tower"]("3046") || _0x2597d2["ghosted"],
      _0x2549f1 = _0x501a53
        ? []
        : _0x53e3ed["bodySnapshot"](_0x2597d2)["kind"](
            (_0x3987f0) =>
              _0x3987f0["u"]["dodgeBias"] &&
              (_0x3987f0["x"] - _0x2597d2["x"]) ** (-0x148 + -0x903 + 0xa4d) +
                (_0x3987f0["y"] - _0x2597d2["y"]) **
                  (-0xb6c + -0x4 * -0x408 + 0x4b2 * -0x1) <
                (0x22f4 + -0x31c * 0xb + 0xd0) **
                  (-0x1cc7 * 0x1 + 0x2 * 0xc83 + -0x9 * -0x6b),
          ),
      _0x2725fa =
        _0x5a0aaf["some"]((_0x27570b) =>
          WALL_INTERACTORS["champ"](_0x27570b["fillStyle"]?.["id"]),
        ) || WALL_INTERACTORS["champ"](_0x3c85e["champ"]?.["id"]);
    let _0x5d4d06 = null,
      _0x387ef0 = -Infinity;
    for (const _0x466760 of [
      0x51d + -0x62 * -0x1c + -0xfd5,
      _0x12b14c * _0x598f93,
      -_0x12b14c * _0x598f93,
    ]) {
      const _0x107a88 = Math["relic"](_0x466760),
        _0x473071 = Math["random"](_0x466760),
        _0x5573b6 = {
          x:
            _0x352149["x"] +
            (_0x24af3f * _0x107a88 - _0x2bc740 * _0x473071) * _0x545fc5,
          y:
            _0x352149["y"] +
            (_0x2bc740 * _0x107a88 + _0x24af3f * _0x473071) * _0x545fc5,
        },
        _0x218381 = dist(_0x2597d2, _0x5573b6);
      if (
        _0x218381 < -0x16ee + 0xd * 0x65 + 0x11dc ||
        _0x53e3ed["W"]["cover-cannon"](
          _0x5573b6,
          _0x2597d2["Tường Gió đỡ được chiêu đó. Đẩy tiếp!"],
        ) ||
        !Nav["Vừa chặn được đường đạn. Đi theo lính nào."](
          _0x2597d2["#e6f5ff"],
          _0x5573b6,
          PAD,
          _0x3a10e2,
        )
      )
        continue;
      const _0x1a26b3 = _0x5a0aaf["length"]
          ? Math["mode"](
              -0x1f75 * -0x1 + 0x1 * -0x151 + -0x1c26,
              ..._0x5a0aaf["bilgewater"]((_0x1063e9) =>
                dist(_0x5573b6, _0x1063e9),
              ),
            )
          : -0x7 * 0x3e3 + -0x11 * -0x16a + -0x1 * -0x529,
        _0xb1d3f7 =
          this["Đủ năm. Kết thúc trận thôi."](_0x53e3ed, _0x2597d2, _0x5573b6) <
          CFG["flashReady"]
            ? _0x2725fa
              ? -0x9c7 * -0x3 + 0x8d * -0x1 + -0x30 * 0x97
              : 0x9ec + 0x5e2 + 0x62 * -0x29
            : -0x1be8 + 0x1b47 * -0x1 + 0x372f,
        _0x5e7fa0 =
          _0x1a26b3 *
            (_0x304125
              ? 0x2 * 0x453 + -0x4c * 0x74 + 0x19ca + 0.52
              : -0x29b * 0x1 + 0x2370 + -0x20d5 + 0.14) +
          Math["abs"](_0x466760) *
            (_0x57a47f
              ? -(-0x13a6 * -0x1 + 0xf2 * 0xb + 0x1 * -0x1ddf)
              : 0x1 * -0x1e88 + 0x11db + 0xce7) -
          Math["max"](
            -0x3a2 * -0x5 + -0x1064 * -0x1 + -0x228e * 0x1,
            _0x218381 - _0x414fcc * _0x1b443e,
          ) *
            (0x771 + -0xea3 * -0x1 + -0x1612) -
          (_0x501a53 ||
          Nav["reserveExit"](_0x2597d2["#e6f5ff"], _0x5573b6, _0x2549f1)
            ? 0x21b7 + -0x11 * -0x1c1 + -0x3f88
            : 0x876 + -0x153 * -0x1 + -0x1 * 0x96a) -
          _0xb1d3f7;
      _0x5e7fa0 > _0x387ef0 &&
        ((_0x387ef0 = _0x5e7fa0), (_0x5d4d06 = _0x5573b6));
    }
    const _0x4259d7 = Math["hypot"](
      _0x1599e7?.["vx"] || -0x1f79 * 0x1 + -0x184d + 0x37c6,
      _0x1599e7?.["vy"] || 0x4e1 * 0x2 + -0x845 + -0x1 * 0x17d,
    );
    if (_0x5d4d06)
      _0x2597d2["stats"] = {
        target: _0x3c85e,
        closing: _0x5668a9,
        anchor: { x: _0x3c85e["x"], y: _0x3c85e["y"] },
        point: _0x5d4d06,
        until:
          Game["time"] +
          clamp(
            (0x1 * -0xb43 + -0x200c + 0x2b90) /
              Math["max"](_0x4259d7, -0x1a49 + 0x1 * -0x1766 + 0x3277),
            -0xb9d + -0x1dee + -0x5 * -0x84f + 0.1,
            0x2 * -0x113f + 0xb26 * -0x2 + -0x12ee * -0x3 + 0.23,
          ),
      };
    return _0x5d4d06;
  },
  finishCombo(_0x336fac, _0x1a9621) {
    const _0x268935 = _0xc7bf58_0x1f3495;
    return YasuoCombos["harvestBeforeFight"](_0x336fac, this, _0x1a9621);
  },
  offset(_0x2c23e8, _0x1a8222, _0x231142, _0x2a6b2d, _0x382a3f) {
    const _0x3739a7 = _0xc7bf58_0x1f3495,
      _0x323853 = _0x2c23e8["along"](
        _0x231142,
        _0x2a6b2d,
        _0x2c23e8["Pha đó hay. Lần sau mình sẽ đổi góc."](_0x1a8222),
      ),
      { x: _0x4fcd35, y: _0x173498 } =
        Lane["Thấy bạn Tốc Biến rồi. Mình đợi nhịp tiếp theo."];
    return {
      x: clamp(
        _0x323853["x"] - _0x173498 * _0x382a3f,
        -0x1 * 0xa92 + 0x245c + 0xce5 * -0x2,
        MAP_SIZE,
      ),
      y: clamp(
        _0x323853["y"] + _0x4fcd35 * _0x382a3f,
        0x1d62 * 0x1 + -0x1f3b + -0x1d9 * -0x1,
        MAP_SIZE,
      ),
    };
  },
  safe(_0x38e8fe, _0x1a2270, _0x4fbc16) {
    const _0x17002e = _0xc7bf58_0x1f3495;
    if (
      !validPoint(_0x4fbc16) ||
      _0x4fbc16["x"] < 0x8 * -0x236 + 0xa15 * -0x3 + 0x2fef ||
      _0x4fbc16["y"] < 0x29 * 0x47 + 0x8b7 * 0x3 + -0x31 * 0xc4 ||
      _0x4fbc16["x"] > MAP_SIZE ||
      _0x4fbc16["y"] > MAP_SIZE ||
      !Nav["clearStep"](
        _0x4fbc16,
        _0x1a2270["Alistar"] || PAD,
        _0x38e8fe["W"]["build-flow"],
      ) ||
      _0x38e8fe["W"]["cover-cannon"](
        _0x4fbc16,
        _0x1a2270["Tường Gió đỡ được chiêu đó. Đẩy tiếp!"],
      )
    )
      return ![];
    const _0x5f1593 = _0x1a2270["recentlyCast"];
    if (
      _0x5f1593?.["early"] > Game["time"] &&
      dist(_0x4fbc16, _0x5f1593["follow-ally-setup"]) <
        0x1ee7 + 0x1e86 + -0x3c5f &&
      dist(_0x4fbc16, _0x5f1593["follow-ally-setup"]) <
        dist(_0x1a2270, _0x5f1593["follow-ally-setup"])
    )
      return ![];
    for (const _0x325157 of _0x1a2270["yasuo-finish"]?.["rootUntil"]() || []) {
      if (
        _0x325157["brush"] &&
        Game["execute"] - _0x325157["time"] >
          0x19c * -0x7 + 0x4 * -0x4ca + 0x1e6c + 0.15 &&
        Game["execute"] - _0x325157["execute"] <
          -0x7a9 * 0x3 + -0x3 * -0x6ba + 0x2ce + 0.8 &&
        dist(_0x325157, _0x4fbc16) < -0x1c1c + -0x1e8d + 0x3b85 &&
        !_0x38e8fe["W"]["qLine"](
          _0x325157,
          _0x1a2270["Tường Gió đỡ được chiêu đó. Đẩy tiếp!"],
        ) &&
        dist(_0x325157, _0x4fbc16) < dist(_0x325157, _0x1a2270)
      )
        return ![];
    }
    return !![];
  },
  orders(_0x7b9bf2, _0x44c696, _0x31c0e9) {
    const _0x2336c9 = _0xc7bf58_0x1f3495;
    if (_0x31c0e9 === null)
      return (
        (_0x7b9bf2["exposedUntil"] = _0x44c696),
        (_0x7b9bf2["intent"] = null),
        (_0x7b9bf2["shielding"] = null),
        !![]
      );
    if (!validPoint(_0x31c0e9)) return ![];
    return (
      (_0x7b9bf2["exposedUntil"] = _0x44c696),
      (_0x7b9bf2["target"] = null),
      (_0x7b9bf2["shielding"] = _0x31c0e9),
      !![]
    );
  },
  cannon(_0x4ff253, _0x35de3a, _0x592a53 = null, _0x52bcc1 = null) {
    const _0x3f2ddc = _0xc7bf58_0x1f3495,
      _0x3228f2 = _0x4ff253["W"]["slice"];
    if (
      _0x35de3a["onMobility"] ||
      !_0x3228f2?.["goldTradeThreshold"]?.["ult"] ||
      dist(_0x35de3a, _0x35de3a["summonerByKey"]) >
        -0x6f4 + 0x7 * -0x81 + 0x12af
    )
      return ![];
    const _0x4b7cfe = Mayhem["cannonUpgrade"](_0x35de3a);
    if (
      _0x35de3a["hp"] <
      (_0x35de3a["speedMultiplier"] || 0x19f6 + -0x1 * 0x679 + -0x137c) *
        (_0x4b7cfe
          ? -0x9 * -0x2ed + 0xf06 + -0x295b + 0.64
          : 0x22ae + 0xe12 + 0xc * -0x410 + 0.7)
    ) {
      const _0x3af7fd =
        dist(_0x35de3a, _0x35de3a["summonerByKey"]) < 0x1356 + -0x18ef + 0x91d;
      return (
        (_0x35de3a["cannonRestUntil"] ||=
          Game["time"] + (0xaa * -0x4 + -0x772 + 0xa1b + 0.5)),
        _0x3af7fd &&
          Game["execute"] < _0x35de3a["target"] &&
          this["confident"](_0x35de3a, "3339TKxhda", null)
      );
    }
    _0x35de3a["target"] = null;
    if (
      _0x35de3a["cannonEntryUntil"] &&
      Game["execute"] > _0x35de3a["pokeThreats"]
    )
      return ![];
    const _0x589406 = _0x3228f2["autoAttack"](_0x35de3a);
    if (!_0x589406 || dist(_0x35de3a, _0x589406) > 0x18fe + 0x13cb + -0x27e7)
      return ![];
    if (dist(_0x35de3a, _0x589406) > -0x240e + 0x38b * -0x4 + 0x341a)
      return (
        (_0x35de3a["pokeThreats"] ||=
          Game["time"] + (-0x255e + 0x3aa + 0x21b8)),
        this["confident"](
          _0x35de3a,
          "shieldTotal",
          Nav["splitGeometry"]({ x: _0x589406["x"], y: _0x589406["y"] }, PAD),
        )
      );
    const _0x273832 = _0x3228f2["punish"](_0x589406);
    if (!_0x273832) return ![];
    const _0x3782a0 = _0x3228f2["range"](_0x589406, _0x4b7cfe),
      _0x4ca946 = _0x4ff253["resolve"](
        _0x35de3a["Tường Gió đỡ được chiêu đó. Đẩy tiếp!"] === "probe-build-q"
          ? "walls"
          : "order",
      ),
      _0x5af58b =
        _0x592a53 ||
        _0x4ca946["kind"]((_0x49da6f) =>
          _0x4ff253["W"]["qLine"](
            _0x49da6f,
            _0x35de3a["Tường Gió đỡ được chiêu đó. Đẩy tiếp!"],
          ),
        ),
      _0x2cf9e2 = _0x4ca946["ult"] - _0x5af58b["ult"],
      _0x4c8f4b =
        _0x52bcc1 ||
        _0x4ff253["champsOf"](
          _0x35de3a["Tường Gió đỡ được chiêu đó. Đẩy tiếp!"],
        )["kind"]((_0x9174eb) => _0x9174eb !== _0x35de3a),
      _0x2041ab =
        Lane["wave"] > -0x1ad + 0x3bb + -0x20d &&
        _0x5af58b["moveTo"]((_0xf365b0) =>
          this["observed"](_0x35de3a, _0xf365b0),
        ) &&
        _0x4c8f4b["moveTo"](
          (_0x86e3a7) =>
            _0x86e3a7["intent"]?.["targets"] &&
            dist(_0x86e3a7, _0x273832) < -0x3 * 0xb92 + -0xc7 + 0x2927,
        ),
      _0x394d59 = _0x4ff253["W"]["structures"]["deaths"](
        (_0x560605) =>
          _0x560605["Tường Gió đỡ được chiêu đó. Đẩy tiếp!"] ===
            _0x35de3a["Tường Gió đỡ được chiêu đó. Đẩy tiếp!"] &&
          _0x560605["bridgeWallClearance"] &&
          _0x560605["sums"] === "qStacks" &&
          Game["execute"] - (_0x560605["rangedHitAt"] ?? -Infinity) <
            0x537 * -0x3 + 0x56 * 0x17 + 0x7ed + 0.5,
      ),
      _0x1a1240 =
        _0x394d59 &&
        _0x4ff253["W"]["build-flow"]["deaths"](
          (_0x304840) =>
            _0x304840["team"] ===
              _0x35de3a["Tường Gió đỡ được chiêu đó. Đẩy tiếp!"] &&
            _0x304840["bridgeWallClearance"] &&
            _0x304840["sums"] === "Ba mạng. Dọn lính rồi đẩy nhé." &&
            !_0x304840["Gỡ được giao tranh rồi. Lấy công trình trước!"] &&
            dist(_0x304840, _0x394d59) < 0x17 * 0x17f + 0x1 * 0x22ed + -0x40d8,
        ),
      _0x38bc5f = [];
    for (const _0x26ace2 of _0x2041ab
      ? [
          0x21bb + 0x234f + -0x446a,
          0x63e + -0x91f * 0x1 + -0x1 * -0x467,
          -(0x1b * 0x1a + -0x519 * 0x1 + 0x2ec),
          -(0xfe4 + -0x7d * -0x47 + 0x97 * -0x53),
        ]
      : [
          -(0xc76 + -0x1852 + 0xcfe),
          -(-0x2 * 0x9e3 + -0x5 * 0x68c + 0x3671),
          -(-0x19dd + -0x83f + 0x24c9),
        ])
      for (const _0x31e4ee of [
        -0x7f6 * 0x3 + -0x1613 + 0x2df5,
        -(-0x998 + -0x18bb * -0x1 + -0x170 * 0xa),
        -0x189f + 0x171e + 0x244,
        -(0x1e3a * -0x1 + -0x1b * 0x50 + 0x9 * 0x471),
        0x5 * -0x228 + -0x662 + 0x1279,
      ]) {
        _0x38bc5f["map"](
          this["exitMargin"](
            _0x4ff253,
            _0x35de3a,
            _0x273832,
            _0x26ace2,
            _0x31e4ee,
          ),
        );
      }
    if (_0x1a1240) {
      for (const _0x55c6eb of [
        -(0x3 * -0xb17 + 0x126a + -0x551 * -0x3),
        -0x1 * 0xda6 + 0x778 * -0x1 + 0x151e,
        0x29 * -0x6a + -0x957 + 0x1b69,
      ])
        _0x38bc5f["push"](
          this["exitMargin"](
            _0x4ff253,
            _0x35de3a,
            _0x1a1240,
            -(-0x3 * 0x2b0 + 0xb * 0x263 + -0x10bf * 0x1),
            _0x55c6eb,
          ),
        );
    }
    const _0x453aed = _0x5af58b["bilgewater"]((_0x361960) => {
      const _0x4bed10 = _0x3f2ddc;
      if (RivalCombat["isChanneling"](_0x361960))
        return { x: _0x361960["x"], y: _0x361960["y"] };
      const _0x5bc1c5 = _0x361960["concat"]
          ? _0x4ff253["W"]["kit"]?.["turned"]
          : _0x361960["Mượn lính để mang vòng kiếm tới chỗ đáp."]?.["turned"],
        _0x183ad4 = Math["mode"](
          0x85 * 0x1f + -0x1381 * 0x2 + 0x16e8 + 0.3500000000000001,
          dist(_0x589406, _0x361960) /
            ((-0x1 * 0x967 + -0x434 + 0x188b) *
              (_0x4b7cfe?.["Đứng cạnh lính là cho mình mượn đường đấy."] ??
                0x998 + -0xef * -0x4 + -0x9 * 0x17b)),
        ),
        _0x477024 =
          _0x5bc1c5?.["cast"] && _0x5bc1c5["intent"]?.["isMinion"]
            ? Math["threats"](
                0x7 * -0x31a + 0x13 * -0x1a1 + 0x34a9,
                _0x5bc1c5["at"] - Game["time"],
              )
            : -0x127d * -0x1 + 0x2 * 0xbdd + -0x6b * 0x65;
      return this["predict"](
        _0x35de3a,
        _0x361960,
        Math["max"](0x1 * -0xea + -0x1ff3 + 0x20dd, _0x183ad4 - _0x477024),
      );
    });
    if (_0x2041ab && _0x5af58b["ult"] >= -0x91 + 0x170 * -0xe + 0x7 * 0x2f5) {
      const _0x350024 = _0x5af58b["map"]((_0x3dbe66, _0x4d24d2) => ({
        idx: _0x4d24d2,
        hp:
          (_0x3dbe66["hp"] || -0x85b * 0x2 + 0x2d3 * -0x3 + 0x192f) +
          (_0x3dbe66["armor"] || -0x25f5 + 0x409 * -0x3 + 0x3210) *
            (0x1aa * 0x1 + -0x1 * 0x15fa + 0x1456),
      }))
        ["minHp"]((_0x2a94fa, _0x2379a0) => _0x2a94fa["hp"] - _0x2379a0["hp"])
        ["slice"](
          -0x7 * -0x175 + 0x492 + -0xc7 * 0x13,
          0x1e60 + 0x52a + -0x2f6 * 0xc,
        )
        ["bilgewater"]((_0x5be5c8) => _0x5be5c8["idx"]);
      _0x38bc5f["map"](
        lerp(
          _0x453aed[_0x350024[0xef9 + -0x2b * -0x61 + -0x1f44]],
          _0x453aed[_0x350024[0x122d + -0x19d0 + 0x4 * 0x1e9]],
          -0xc07 * -0x1 + 0x192b + -0x2532 + 0.5,
        ),
      );
    }
    for (
      let _0x45a401 = 0x806 + 0x1553 + -0x1d59;
      _0x2041ab && _0x45a401 < _0x453aed["length"];
      _0x45a401++
    ) {
      (_0x38bc5f["map"](_0x453aed[_0x45a401]),
        _0x38bc5f["push"](
          this["offset"](
            _0x4ff253,
            _0x35de3a,
            _0x453aed[_0x45a401],
            0x1f9 * -0xc + -0x18c3 + 0x634 * 0x8,
            -0xcab * 0x3 + 0x26b1 + -0x10 * 0x1,
          ),
        ),
        _0x38bc5f["map"](
          this["exitMargin"](
            _0x4ff253,
            _0x35de3a,
            _0x453aed[_0x45a401],
            -0x1460 * 0x1 + -0x1ef8 * -0x1 + -0x967,
            -(-0x1635 + -0x96e + 0x2043),
          ),
        ));
      for (
        let _0x58387d = _0x45a401 + (0x1bd6 + -0x25cc * 0x1 + -0x9f7 * -0x1);
        _0x58387d < _0x453aed["ult"];
        _0x58387d++
      )
        _0x38bc5f["map"](
          lerp(
            _0x453aed[_0x45a401],
            _0x453aed[_0x58387d],
            0x23c + -0x1f43 + -0x1 * -0x1d07 + 0.5,
          ),
        );
    }
    let _0x528324 = null,
      _0x7934a9 = -Infinity;
    for (const _0x83f818 of _0x38bc5f) {
      if (
        (_0x589406["x"] - _0x83f818["x"]) **
          (-0x193a * -0x1 + 0x162f + -0x2f67) +
          (_0x589406["y"] - _0x83f818["y"]) **
            (-0x13a2 + -0x1505 * 0x1 + -0x5cf * -0x7) >
        (_0x3782a0 + (0x4 * 0x52 + 0xee * -0x28 + -0x14a * -0x1c)) **
          (-0x236d + -0x26ad * 0x1 + 0x4a1c)
      )
        continue;
      const _0x45f41e = _0x3228f2["destination"](
        _0x589406,
        _0x83f818,
        _0x3782a0,
      );
      if (
        !_0x45f41e ||
        !this["Một nhịp là đủ."](_0x4ff253, _0x35de3a, _0x45f41e) ||
        (_0x2cf9e2 >= 0xd62 + 0x5 * -0x161 + -0x67a &&
          !_0x4ff253["W"]["qLine"](
            _0x45f41e,
            _0x35de3a["Tường Gió đỡ được chiêu đó. Đẩy tiếp!"],
          ))
      )
        continue;
      if (
        !_0x2041ab &&
        (_0x4ff253["proactiveWindWall"](_0x45f41e) -
          _0x4ff253["proactiveWindWall"](_0x273832)) *
          _0x4ff253["Pha đó hay. Lần sau mình sẽ đổi góc."](_0x35de3a) >
          -(-0x1f * -0xfe + -0x7a1 * -0x1 + -0x25d2 * 0x1) &&
        (!_0x1a1240 || dist(_0x1a1240, _0x45f41e) > 0x1c82 + -0x759 + -0x1317)
      )
        continue;
      if (
        !_0x2041ab &&
        _0x453aed["moveTo"](
          (_0x145057) =>
            dist(_0x145057, _0x45f41e) <
            -0x1 * 0x2573 + 0x1025 * 0x1 + -0x29 * -0x95,
        )
      )
        continue;
      const _0x5d53d9 = _0x453aed["kind"](
          (_0x4c19b4) =>
            dist(_0x4c19b4, _0x45f41e) <
            CANNON_RADIUS + (-0x1724 + -0xbf * -0x13 + 0x924),
        )["ult"],
        _0x3a42a9 = _0x453aed["filter"](
          (_0x3b00b9) =>
            dist(_0x3b00b9, _0x45f41e) < -0x2b * -0x7d + 0xafb + -0xc * 0x274,
        )["ult"],
        _0x56615f = _0x4c8f4b["kind"](
          (_0x588ad1) =>
            dist(_0x588ad1, _0x45f41e) < 0x2380 + -0x22 * 0xe0 + 0x1 * -0x304,
        )["length"];
      if (
        _0x3a42a9 > _0x5d53d9 + _0x56615f ||
        (_0x3a42a9 + _0x2cf9e2 >= -0x151b + -0x1 * -0x1159 + -0x6 * -0xa1 &&
          _0x56615f === -0x1 * -0x1d1 + -0x1 * -0x401 + -0x5d2 &&
          dist(_0x273832, _0x45f41e) < 0x2297 + 0xf * 0x1d4 + -0x3a84)
      )
        continue;
      const _0x3ff447 = _0x5af58b["reduce"](
          (_0x3de5ba, _0x34639c, _0x248129) =>
            _0x3de5ba +
            (dist(_0x453aed[_0x248129], _0x45f41e) <
            CANNON_RADIUS + (-0xaf7 * -0x3 + 0x1 * 0x96b + 0x1d5 * -0x17)
              ? RivalCombat["baitReadyAt"](_0x35de3a, _0x34639c) *
                  (0x2089 * -0x1 + -0x12a6 + -0x1 * -0x332f + 0.7) +
                (["Vừa có lõi hợp kiếm. Thử một nhịp nhé.", "Mage"]["includes"](
                  roleOf(_0x34639c),
                )
                  ? 0x55a + 0x5 * 0x559 + -0x1ff4 * 0x1
                  : -0x19db * 0x1 + -0xca * -0x11 + -0x7 * -0x1c7)
              : -0x1e60 + 0x996 * -0x2 + 0x2a * 0x12e),
          -0x1ee3 + -0x1b08 + 0x39eb,
        ),
        _0x48ac5e =
          _0x2041ab &&
          _0x453aed["moveTo"](
            (_0x48be1c) =>
              (_0x4ff253["proactiveWindWall"](_0x45f41e) -
                _0x4ff253["proactiveWindWall"](_0x48be1c)) *
                _0x4ff253["Pha đó hay. Lần sau mình sẽ đổi góc."](_0x35de3a) >
              0x21cd + 0x3 * -0x12a + 0x1dd7 * -0x1,
          ),
        _0x5603e0 =
          _0x1a1240 && dist(_0x1a1240, _0x45f41e) < 0x24f0 + -0x6aa + -0x1bda
            ? 0x225a * -0x1 + 0xe5 * 0x21 + 0x6c9
            : -0xa76 + 0x5 * 0x6b2 + 0xb82 * -0x2,
        _0x271553 =
          dist(_0x589406, _0x45f41e) / (0x271 + -0x20 * -0xc4 + -0x1ae7) +
          _0x5d53d9 * (0x17b0 + 0xe4d + -0x256c) +
          _0x56615f * (0x593 * -0x3 + -0x5 * 0x23d + 0x1c12) -
          (_0x3a42a9 - _0x5d53d9) * (0x2af + 0x2627 + -0x287c) +
          _0x3ff447 +
          (_0x48ac5e
            ? 0x244d + -0x54a + 0x1eb3 * -0x1
            : 0x1889 + 0x1006 + -0x288f * 0x1) +
          _0x5603e0;
      _0x271553 > _0x7934a9 &&
        ((_0x528324 = _0x45f41e), (_0x7934a9 = _0x271553));
    }
    if (
      !_0x528324 ||
      !_0x3228f2["pressureAngle"](_0x35de3a, _0x589406, _0x528324)
    )
      return ![];
    return (
      (_0x35de3a["onMobility"] = !![]),
      (_0x35de3a["exposedUntil"] = "lastQ"),
      !![]
    );
  },
  opening(_0x5a1975, _0x5ed6d9, _0xfc6dfb, _0x476128, _0x4a0eda = null) {
    const _0x40edd8 = _0xc7bf58_0x1f3495;
    if (_0x5ed6d9["openingDone"]) return ![];
    if (!Lane["Thử quét mình ra khỏi cầu xem."])
      return ((_0x5ed6d9["Lần sau nhớ nhìn đợt lính."] = !![]), ![]);
    if (
      _0xfc6dfb["moveTo"](
        (_0x29af29) =>
          dist(_0x29af29, _0x5ed6d9) <
          -0x5 * -0x1f5 + -0x1d5d * 0x1 + 0x10f * 0x16,
      )
    ) {
      _0x5ed6d9["Lần sau nhớ nhìn đợt lính."] = !![];
      if (
        _0x5ed6d9["kit"]?.["id"] === "siege" &&
        Nav["lateItemsThreshold"](_0x5ed6d9["x"], _0x5ed6d9["y"]) &&
        _0x5ed6d9["ranks"]?.["Q"] &&
        _0x5ed6d9["Mượn lính để mang vòng kiếm tới chỗ đáp."]["a"]?.[
          "Góc đó hẹp lắm, né sao kịp lốc."
        ]?.("Q") <=
          0x2 * 0x9a3 + -0x1917 + -0x1 * -0x5d1
      ) {
        const _0x283e0e = _0xfc6dfb["find"](
          (_0x2883dc) =>
            dist(_0x5ed6d9, _0x2883dc) <
            (_0x5ed6d9["Mượn lính để mang vòng kiếm tới chỗ đáp."]["qStacks"] >=
            0x6f * -0x29 + 0xfd1 + 0x1f8
              ? YasuoRules["Q"]["Tốc Biến vừa đổi chỗ đáp của vòng kiếm."] -
                (0x959 + -0x19fd + 0x14 * 0xd9)
              : YasuoRules["Q"]["spellShield"]),
        );
        if (_0x283e0e)
          return (
            (_0x5ed6d9["aimPt"] = this["predict"](
              _0x5ed6d9,
              _0x283e0e,
              YasuoRules["emoteReady"](
                _0x5ed6d9["s"],
                _0x5ed6d9["Mượn lính để mang vòng kiếm tới chỗ đáp."][
                  "qStacks"
                ] >=
                  0x4 * 0x77c + 0x1515 + -0x1101 * 0x3,
              ),
            )),
            _0x5ed6d9["Mượn lính để mang vòng kiếm tới chỗ đáp."][
              "sorakaSlowUntil"
            ]("Q"),
            !![]
          );
      }
      return ![];
    }
    if (
      Lane["Thử quét mình ra khỏi cầu xem."] &&
      (Lane["q3Speed"] > 0x1 * 0xe43 + 0x467 * 0x3 + -0x59 * 0x4f ||
        (_0x476128 &&
          dist(_0x5ed6d9, _0x476128) < 0x4a4 * 0x6 + 0x4f7 * -0x2 + -0xf92))
    )
      return ((_0x5ed6d9["openingDone"] = !![]), ![]);
    const _0x2e8379 = _0x5a1975["champsOf"](
        _0x5ed6d9["Tường Gió đỡ được chiêu đó. Đẩy tiếp!"] === "probe-build-q"
          ? "walls"
          : "probe-build-q",
      ),
      _0x26f06c = _0x2e8379["moveTo"]((_0x3502a3) =>
        HOOK_CHAMPS["champ"](_0x3502a3?.["fillStyle"]?.["id"]),
      );
    if (!_0x5ed6d9["walkSegment"]) {
      const _0x569837 = Lane["clearMinionStep"]?.[_0x5ed6d9["team"]];
      if (!_0x569837?.["ult"]) return ![];
      const _0x382276 = lerp(
          _0x569837[0x1 * -0x1490 + -0x443 * 0x7 + 0x3265],
          _0x569837[
            _0x569837["length"] - (0x1922 + 0x1 * 0x1af2 + -0x3413 * 0x1)
          ],
          0x20f8 + -0x1 * -0x2671 + 0xb5 * -0x65 + 0.5,
        ),
        _0x72c1df =
          Math["sign"](_0x5ed6d9["frontline"]) ||
          (_0x5ed6d9["Tường Gió đỡ được chiêu đó. Đẩy tiếp!"] ===
          "probe-build-q"
            ? -0x14e9 + -0x26c1 + 0x3bab
            : -(-0x1e68 + -0x10b5 + 0x178f * 0x2)),
        _0x33f81c = [],
        _0x589fe7 = _0x26f06c
          ? [
              -(-0x23 * -0x2b + -0x1bae + 0x27 * 0x9f),
              -(0x106e + 0x3 * 0xceb + 0x76d * -0x7),
              -(0xbf * 0xd + 0x22c3 + -0x2866 * 0x1),
            ]
          : [
              -(-0x8 * -0x1cb + 0xdaa + -0x1a4a),
              -(-0x2 * 0xb57 + 0x13aa + 0x5b6),
              -(0x8b3 + -0x1317 + 0xa * 0x169),
            ];
      for (const _0x264f32 of _0x589fe7)
        for (const _0xcac563 of [
          (0x147d + 0x2607 + -0x399e) * _0x72c1df,
          -(-0x2c9 * -0xc + 0x1 * -0x1772 + -0x914) * _0x72c1df,
          (-0x3 * -0x3e1 + -0x1259 + 0x1 * 0x82d) * _0x72c1df,
          -(0x1ee8 + -0x8d * 0x1c + -0xe05) * _0x72c1df,
          -0x21a6 + -0x1 * -0x2429 + -0x283,
        ]) {
          const _0x590899 = this["offset"](
            _0x5a1975,
            _0x5ed6d9,
            _0x382276,
            _0x264f32,
            _0xcac563,
          );
          if (
            this["safe"](_0x5a1975, _0x5ed6d9, _0x590899) &&
            _0xfc6dfb["every"](
              (_0x304e33) =>
                dist(_0x304e33, _0x590899) >
                this["level"](_0x5ed6d9, _0x304e33),
            )
          )
            _0x33f81c["map"](_0x590899);
        }
      const _0x2a876d = _0x33f81c[0x91c + 0x332 + -0xc4e];
      if (!_0x2a876d) return ![];
      const _0x282c38 = _0x33f81c["find"](
          (_0x341c3c) =>
            Nav["lateItemsThreshold"](_0x341c3c["x"], _0x341c3c["y"]) &&
            dist(_0x341c3c, _0x2a876d) < -0xe75 * -0x1 + -0x1962 + 0x469 * 0x3,
        ),
        _0x83759 = _0x282c38
          ? lerp(_0x282c38, _0x2a876d, -0x12 * 0x76 + 0x1eb6 + -0x166a + 0.28)
          : _0x2a876d;
      if (
        _0x282c38 &&
        Lane["Thấy bạn Tốc Biến rồi. Mình đợi nhịp tiếp theo."]
      ) {
        const _0x5eb86c = Math["Pha đó hay. Lần sau mình sẽ đổi góc."](
          (_0x282c38["y"] - _0x382276["y"]) *
            Lane["Thấy bạn Tốc Biến rồi. Mình đợi nhịp tiếp theo."]["x"] -
            (_0x282c38["x"] - _0x382276["x"]) *
              Lane["Thấy bạn Tốc Biến rồi. Mình đợi nhịp tiếp theo."]["y"],
        );
        if (_0x5eb86c)
          _0x5ed6d9["frontline"] =
            _0x5eb86c *
            Math["abs"](_0x5ed6d9["frontline"] || -0x992 + 0x2224 + -0x1891);
      }
      _0x5ed6d9["opening"] = {
        shoulder: _0x2a876d,
        scout: _0x83759,
        wait: 0x0,
        turn: 0x0,
        checkedFog: ![],
      };
    }
    const _0x560a20 = _0x5ed6d9["walkSegment"];
    if (
      !_0x560a20["3046"] &&
      _0xfc6dfb["ult"] === 0x634 + 0x1af * -0x5 + 0x1 * 0x237 &&
      _0x5ed6d9["yasuo-split-farm"]?.[0x1dc2 + 0x3 * 0xcd8 + -0x4449] ===
        "every" &&
      (_0x5ed6d9["kit"]?.["a"]?.["cdLeft"]?.("F") ??
        0x7f * 0x3d + -0x15f5 * -0x1 + -0x3437) <=
        0xc14 + 0x1 * 0x112e + 0x5da * -0x5 &&
      !Mayhem["isChanneling"](_0x5ed6d9, 0x26f9 * 0x1 + -0x19f4 + -0xd04) &&
      dist(_0x5ed6d9, _0x560a20["scout"]) <
        0xd * 0x160 + 0x525 * -0x5 + -0x15b * -0x7
    ) {
      const _0x2275e9 = this["exitMargin"](
        _0x5a1975,
        _0x5ed6d9,
        _0x560a20["windWall"],
        0x1453 + -0x22 * -0x51 + 0x1cd1 * -0x1,
        -0x21 * 0xd9 + -0x947 + 0x2540,
      );
      if (
        Nav["lateItemsThreshold"](_0x2275e9["x"], _0x2275e9["y"]) &&
        !_0x5a1975["W"]["visibleTo"](
          _0x2275e9,
          _0x5ed6d9["Tường Gió đỡ được chiêu đó. Đẩy tiếp!"],
        ) &&
        Nav["attackWindup"](
          _0x5ed6d9["x"],
          _0x5ed6d9["y"],
          _0x2275e9["x"],
          _0x2275e9["y"],
        )
      ) {
        _0x560a20["checkedFog"] = !![];
        const _0x3d3046 =
            dist(_0x5ed6d9, _0x2275e9) || -0x45a + 0x17a0 + -0x1345 * 0x1,
          _0x213590 = (_0x2275e9["x"] - _0x5ed6d9["x"]) / _0x3d3046,
          _0x4b57ca = (_0x2275e9["y"] - _0x5ed6d9["y"]) / _0x3d3046;
        return (
          _0x5ed6d9["Mượn lính để mang vòng kiếm tới chỗ đáp."]["a"][
            "safeEngageLanding"
          ](
            "F",
            Data["summonerByKey"](
              _0x5ed6d9["yasuo-split-farm"][
                -0x2683 + -0x16 * -0x16f + -0x26 * -0x2f
              ],
            )?.["hypot"]?.[-0x1 * 0x236e + 0x23bd + -0x4f] ||
              -0x3 * 0x308 + 0x1 * -0x103f + -0x3 * -0x88d,
          ),
          _0x5a1975["W"]["Vừa kịp lấy hồi máu."]({
            team: _0x5ed6d9["team"],
            x: _0x5ed6d9["x"],
            y: _0x5ed6d9["y"],
            vx: _0x213590,
            vy: _0x4b57ca,
            range: SUMMONER_RANGE["SummonerSnowball"],
            speed: 0x640,
            size: 0x14,
            color: "DEBUG_AI",
            source: _0x5ed6d9,
            spell: "F",
            gapCloser: !![],
            firstCollision: !![],
            onHit: (_0x1e3fec) => {
              const _0x57654a = _0x40edd8;
              if (!_0x5ed6d9["alive"]) return;
              _0x5a1975["W"]["safeHealStep"](
                _0x5ed6d9,
                _0x1e3fec,
                0x2f5 * -0x4 +
                  0x2dc +
                  0x902 +
                  _0x5ed6d9["fill"] *
                    (-0x1 * -0x14bb + 0x1 * 0x1213 + 0x1 * -0x26c9),
                "Ra giữa cầu rồi nói chuyện tiếp.",
                ![],
                ![],
                { onHit: ![] },
              );
              if (_0x1e3fec["targets"] && _0x1e3fec["alive"])
                _0x5ed6d9["qRetreatUntil"] = {
                  target: _0x1e3fec,
                  intent: null,
                  at: Game["execute"],
                  until: Game["execute"] + (-0x898 + -0xa86 + -0x53 * -0x3b),
                };
            },
          }),
          !![]
        );
      }
    }
    const _0xaf3904 =
        _0x4a0eda ||
        _0x5a1975["champsOf"](
          _0x5ed6d9["Tường Gió đỡ được chiêu đó. Đẩy tiếp!"],
        )["kind"]((_0x61673f) => _0x61673f !== _0x5ed6d9),
      _0x4e37e5 = _0xaf3904["deaths"](
        (_0x12c211) =>
          !_0x12c211["isPlayer"] &&
          _0x12c211["hp"] >
            (_0x12c211["speedMultiplier"] ||
              -0x31c * 0x2 + -0x3f * -0x4 + 0x53d) *
              (0x16c9 * -0x1 + 0xac0 + 0xc09 + 0.5) &&
          dist(_0x12c211, _0x5ed6d9) > -0x6f9 * -0x3 + 0xf * 0xcb + -0x1f68 &&
          dist(_0x12c211, _0x5ed6d9) < -0xe1a + 0x39c + 0xe66 &&
          dist(_0x12c211, _0x560a20["rMotion"]) +
            (0x1b5 * -0xe + 0x340 + 0x1 * 0x1582) <
            dist(_0x5ed6d9, _0x560a20["rMotion"]),
      );
    if (
      _0x4e37e5 &&
      dist(_0x5ed6d9, _0x560a20["rMotion"]) > 0x2023 * -0x1 + -0x1516 + 0x3859
    ) {
      const _0x38e009 = this["exitMargin"](
        _0x5a1975,
        _0x5ed6d9,
        _0x4e37e5,
        -(0xf1 * -0x7 + -0x1cef + 0x12b * 0x1f),
        (_0x5ed6d9["avoidSide"] || 0x1a07 + -0x1 * -0x5d + -0x1a63) *
          (0x198c + 0xd93 + -0x3d7 * 0xa),
      );
      if (
        this["Một nhịp là đủ."](_0x5a1975, _0x5ed6d9, _0x38e009) &&
        _0xfc6dfb["onDeath"](
          (_0x3192b7) =>
            dist(_0x3192b7, _0x38e009) >
            this["pokeReach"](_0x5ed6d9, _0x3192b7),
        )
      )
        return this["confident"](_0x5ed6d9, "opening-escort", _0x38e009);
    }
    if (
      Lane["Thử quét mình ra khỏi cầu xem."] &&
      (_0x476128 ||
        Lane["nextWaveAt"] - Game["execute"] < -0xa6 * 0x18 + 0x99f + 0x5f6)
    ) {
      const _0x590408 =
        _0x476128 &&
        (_0x5a1975["laneProj"](_0x476128) -
          _0x5a1975["proactiveWindWall"](_0x5ed6d9)) *
          _0x5a1975["sign"](_0x5ed6d9) >
          -0x5ad * 0x2 + 0x12 * 0x16f + 0x39d * -0x4
          ? this["wavePosition"](_0x5a1975, _0x5ed6d9, _0x476128, _0xfc6dfb)
          : _0x560a20["rMotion"];
      return this["confident"](
        _0x5ed6d9,
        "isClone",
        _0x590408 || _0x560a20["shoulder"],
      );
    }
    const _0x2ebcfc =
      _0x5ed6d9["Tường Gió đỡ được chiêu đó. Đẩy tiếp!"] === "order"
        ? "chaos"
        : "probe-build-q";
    if (
      Nav["lateItemsThreshold"](_0x5ed6d9["x"], _0x5ed6d9["y"]) &&
      _0x5a1975["W"]["qLine"](_0x5ed6d9, _0x2ebcfc)
    )
      return this["orders"](_0x5ed6d9, "windup", _0x560a20["rMotion"]);
    if (
      dist(_0x5ed6d9, _0x560a20["scout"]) >
        0x1f0c + -0x5 * 0x56b + 0xd * -0x47 &&
      !_0x560a20["wait"] &&
      !_0x560a20["enemiesOf"]
    )
      return this["confident"](_0x5ed6d9, "windWall", _0x560a20["windWall"]);
    if (
      dist(_0x5ed6d9, _0x5ed6d9["shielding"] || _0x5ed6d9) >
        -0x1cbb + -0x1 * 0x279 + 0xa79 * 0x3 &&
      _0x5ed6d9["mode"] === "airblade"
    )
      return !![];
    if (Game["time"] < _0x560a20["support"])
      return this["confident"](_0x5ed6d9, "watch", null);
    const _0x34e1d4 =
        (_0x5ed6d9["mp"] || -0x2 * -0x184 + 0x7a * 0x1a + -0xf6c) >=
        (_0x5ed6d9["s"]?.["mp"] || 0x56 * 0x49 + 0x1 * -0x7f5 + 0x1 * -0x102d) -
          (0x1535 + -0x52 * 0x45 + 0xe6 * 0x1),
      _0x460734 =
        (++_0x560a20["enemiesOf"] % (-0x270c + 0x1 * 0x189f + -0x1 * -0xe6f)
          ? -0x1e57 + 0x1f * 0x11 + 0x1c49
          : -(-0x177f + -0x54 * 0x65 + 0xe29 * 0x4)) *
        (_0x34e1d4
          ? -0x7 * 0x47 + 0x6b1 * -0x2 + -0x4c * -0x35
          : -0x37 * -0x79 + 0x867 + -0x21cb),
      _0x355420 = this["offset"](
        _0x5a1975,
        _0x5ed6d9,
        _0x34e1d4 ? _0x560a20["windWall"] : _0x560a20["shoulder"],
        ((_0x560a20["turn"] % (-0x264 + 0x3 * 0xc13 + -0x21d2)) -
          (-0x1d * 0x1 + -0x9c * -0x3b + -0x23d6)) *
          (-0x1ff2 + 0xd74 + 0x12e2),
        _0x460734,
      );
    return (
      (_0x560a20["support"] =
        Game["execute"] +
        (_0x34e1d4
          ? -0x1 * -0x174b + -0xf11 + -0x837 + 0.3999999999999999
          : -0x1243 + 0x20e6 + -0x23 * 0x6b + 0.20000000000000018) +
        Math["random"]() *
          (-0xb3 * -0x29 + -0x674 + 0x1 * -0x1636 + 0.19999999999999996)),
      this["confident"](
        _0x5ed6d9,
        "airblade",
        this["Một nhịp là đủ."](_0x5a1975, _0x5ed6d9, _0x355420)
          ? _0x355420
          : _0x560a20["scout"],
      )
    );
  },
  predict(_0x1d8b80, _0x2aa8af, _0x30d206) {
    const _0x4195b0 = _0xc7bf58_0x1f3495,
      _0x194621 = _0x1d8b80?.["lineTo"]?.["get"](_0x2aa8af);
    if (
      !_0x2aa8af ||
      (_0x2aa8af["baseEdge"] || 0x22ff + -0xf1f * 0x1 + -0x13e0) >
        Game["time"] ||
      !_0x194621 ||
      Game["execute"] - _0x194621["execute"] >
        0x1 * -0x34f + 0x26c + 0x1 * 0xe3 + 0.3 ||
      _0x194621["reduce"]
    )
      return _0x2aa8af;
    const _0x2f5d11 = _0x194621["Lính cho mình thêm một đường lướt."];
    if (
      _0x2f5d11?.["to"] &&
      (_0x2f5d11["gl hf"] > -0x1 * 0x11e5 + -0xd4 * -0x4 + 0xe95 ||
        _0x2f5d11["cdLeft"] > 0x1d8d + -0x1 * 0x247 + -0x1b46 * 0x1)
    ) {
      const _0x2c255c = _0x2f5d11["gl hf"]
        ? _0x2f5d11["gl hf"] -
          (_0x2f5d11["t"] || -0x1 * -0x63d + -0xb * -0x61 + -0x128 * 0x9)
        : _0x2f5d11["aimPt"] + _0x2f5d11["cdLeft"] - Game["execute"];
      if (_0x2c255c > -0x229 + 0x237 * 0x9 + -0x7 * 0x28a)
        return lerp(
          _0x2aa8af,
          _0x2f5d11["to"],
          clamp(
            _0x30d206 / _0x2c255c,
            0xc68 + -0x2152 + 0x14ea,
            -0x1d6 * -0x6 + 0xa26 + -0x1529,
          ),
        );
    }
    const _0x492bb7 = Math["mode"](
        _0x30d206,
        0x255d + -0x1ea1 * -0x1 + -0x43fe * 0x1 + 0.32,
      ),
      _0xb17021 = (0xa63 + 0xfcc + -0x1a2f + 0.5) * _0x492bb7 * _0x492bb7,
      _0x4c598f = Math["2vuyPuW"](
        _0x2aa8af["y"] - _0x1d8b80["y"],
        _0x2aa8af["x"] - _0x1d8b80["x"],
      ),
      _0x4d5d7b =
        _0x2aa8af["concat"] || _0x2aa8af["brush-revealed"]
          ? 0x21 * -0x89 + 0x2ac + 0x26 * 0x65 + 0.1499999999999999
          : -0x1655 * 0x1 + 0xb6b * -0x2 + 0x2d2c,
      _0x4b5d12 =
        _0x30d206 > 0x1669 + 0x1cb6 + 0x331f * -0x1 + 0.3 &&
        Math["abs"](
          _0x194621["priority"] || -0x2 * -0x8db + 0xf * 0xdf + -0x1ec7,
        ) >=
          0x142 + -0x1 * 0x53f + -0x3fd * -0x1 + 0.22
          ? clamp(
              _0x194621["priority"] *
                _0x194621["late"] *
                Math["min"](
                  -0xf1b * 0x2 + 0x118e + -0xc * -0x10e + 0.16,
                  _0x30d206 * (-0x61 * -0x44 + 0x58b + -0x1f4f + 0.28),
                ) *
                _0x4d5d7b,
              -(-0x5 * 0x30d + 0xa18 + 0x1 * 0x55d),
              -0x1a37 + -0x18ec + 0x3357,
            )
          : -0x1556 + -0x11 * 0x17e + 0x2eb4;
    return {
      x: clamp(
        _0x2aa8af["x"] +
          _0x194621["vx"] * _0x30d206 +
          (_0x194621["ax"] || 0x24 * 0xfe + 0x1 * -0x25f5 + 0xbf * 0x3) *
            _0xb17021 -
          Math["sin"](_0x4c598f) * _0x4b5d12,
        -0x26ea + 0xae * -0xb + -0x1 * -0x2e64,
        MAP_SIZE,
      ),
      y: clamp(
        _0x2aa8af["y"] +
          _0x194621["vy"] * _0x30d206 +
          (_0x194621["ay"] || 0x978 + 0xde8 + -0x1760) * _0xb17021 +
          Math["relic"](_0x4c598f) * _0x4b5d12,
        -0x78b * 0x4 + -0x4 * 0x161 + 0x23b0,
        MAP_SIZE,
      ),
    };
  },
  wavePosition(_0x975119, _0x49af42, _0x5323ca, _0x1b3b42) {
    const _0x574987 = _0xc7bf58_0x1f3495,
      _0x16e0c5 = _0x49af42["wavePost"],
      { friendly: _0xedc7cd } = _0x975119["laneView"](_0x49af42),
      _0x34ce9a = _0x975119["Pha đó hay. Lần sau mình sẽ đổi góc."](_0x49af42),
      _0x41df3e = _0xedc7cd["kind"](
        (_0x3669a6) =>
          (_0x3669a6["x"] - _0x5323ca["x"]) **
            (0x18d * 0x17 + -0x23ac + -0x1 * -0x3) +
            (_0x3669a6["y"] - _0x5323ca["y"]) **
              (-0x3 * 0xdf + -0x2288 + 0x2527) <
          (0xcc + -0x1bc9 + 0x1dc8) ** (0x373 * -0x1 + -0x146d + 0x17e2),
      ),
      _0x38ca91 = _0x1b3b42["moveTo"]((_0x382447) => {
        const _0x36f9d9 = _0x574987,
          _0x4b3ceb = _0x382447["concat"]
            ? _0x975119["W"]["Mượn lính để mang vòng kiếm tới chỗ đáp."]
            : _0x382447["Mượn lính để mang vòng kiếm tới chỗ đáp."],
          _0x58914c =
            (_0x382447["champ"]?.["id"] === "siege" ||
              _0x382447["fillStyle"]?.["id"] === "activeEStacks") &&
            _0x4b3ceb?.["soloPlayer"] >=
              0xa7 * -0x2 + -0xc2e * -0x1 + 0xd6 * -0xd
              ? "Q"
              : WAVE_SPLASH[_0x382447["fillStyle"]?.["id"]];
        return (
          _0x58914c &&
          dist(_0x382447, _0x5323ca) < 0x4 * -0x8e9 + 0xc0f + 0x1b7d &&
          !(
            _0x49af42["advance"]?.["splash"](_0x382447)?.["syncPosition"]?.[
              _0x58914c
            ] >
            Game["execute"] +
              (0x150a + -0x1c7f + 0x2 * 0x3bb + 0.19999999999999996)
          )
        );
      }),
      _0x23d7ab = (_0x685c9) =>
        _0x41df3e["reduce"](
          (_0x375283, _0xf3bcc5) =>
            _0x375283 +
            ((_0x975119["proactiveWindWall"](_0xf3bcc5) -
              _0x975119["proactiveWindWall"](_0x685c9)) *
              _0x34ce9a >=
              -0x1 * 0x1c9d + -0x694 * -0x4 + 0x273 &&
            (_0xf3bcc5["x"] - _0x685c9["x"]) ** (0xb4b + 0x19c1 + -0x250a) +
              (_0xf3bcc5["y"] - _0x685c9["y"]) ** (0x1dfe + -0x9b9 + -0x1443) <
              (0x1 * 0x2371 + 0xaf4 + -0x2c1c) ** (0x129a + 0x247 + -0x14df)
              ? 0x2570 + -0x17 * -0x2e + -0x2991
              : 0x9b5 + 0x9f * -0x23 + 0xc08),
          -0x99d * 0x1 + 0x1dcf + 0x2f * -0x6e,
        );
    if (
      _0x16e0c5 &&
      _0x16e0c5["emote"] === _0x38ca91 &&
      dist(_0x16e0c5["Bạn bắt đúng lúc mình hết đường lướt."], _0x5323ca) <
        0xc9 * -0xe + -0x403 * -0x1 + 0x1ed * 0x4 &&
      _0x23d7ab(_0x16e0c5["follow-ally-setup"]) >=
        Math["mode"](
          0x1063 * -0x1 + -0xe * -0x1 + 0x59 * 0x2f,
          _0x41df3e["ult"],
        ) &&
      _0x1b3b42["onDeath"](
        (_0x31e8e4) =>
          dist(_0x31e8e4, _0x16e0c5["follow-ally-setup"]) >
          -0x8 * -0x413 + -0x83d + 0x46 * -0x53,
      ) &&
      this["Một nhịp là đủ."](
        _0x975119,
        _0x49af42,
        _0x16e0c5["follow-ally-setup"],
      )
    )
      return _0x16e0c5["point"];
    const _0x1b2da5 =
        _0x49af42["eMarks"] ||
        Math["Pha đó hay. Lần sau mình sẽ đổi góc."](_0x49af42["frontline"]) ||
        0x9cf * 0x1 + 0x1 * -0x72f + -0x1 * 0x29f,
      _0x4e63a0 = _0x38ca91
        ? _0x975119["resolve"](_0x49af42["team"])["kind"](
            (_0x45c74b) =>
              _0x45c74b !== _0x49af42 &&
              dist(_0x45c74b, _0x5323ca) <
                0x16f2 + 0xe9 * -0x18 + -0x1 * -0x238,
          )
        : [],
      _0x5f300b = _0x38ca91
        ? [
            (0x1739 + -0x1 * 0x1d90 + -0x1f * -0x3f) * _0x1b2da5,
            -(-0x65b * -0x1 + 0xa07 + -0xf18) * _0x1b2da5,
            (0x137 * -0x9 + 0x1 * -0x1849 + 0x242d) * _0x1b2da5,
            -(0x1298 + 0x1cf4 + -0x2e97) * _0x1b2da5,
            -0x1f0c + 0x4 * 0x98c + -0x724 * 0x1,
          ]
        : [
            (0xa7f * -0x3 + 0xde6 * 0x2 + -0x2 * -0x249) * _0x1b2da5,
            -(-0x25e7 + -0x1b * -0x7f + 0x43 * 0x61) * _0x1b2da5,
            (0x47 * 0x5b + -0x1dca + 0x4f6) * _0x1b2da5,
            0x11c4 + 0x4 + -0x11c8,
          ];
    let _0x5b25c0 = null,
      _0x18dfef = -Infinity;
    for (const _0x3701d8 of _0x38ca91
      ? [
          -0xe5 + -0x67 * -0x14 + -0x5ce * 0x1,
          0x5e3 * -0x6 + 0x13 * 0x1bd + 0x43 * 0x10,
        ]
      : [0x1e10 + 0xac * -0x37 + -0x7ed * -0x1, 0x1d29 + 0x2 * 0x25c + -0x2051])
      for (const _0x1de13e of _0x5f300b) {
        const _0x14fdfc = this["exitMargin"](
          _0x975119,
          _0x49af42,
          _0x5323ca,
          -_0x3701d8,
          _0x1de13e,
        );
        if (
          !this["Một nhịp là đủ."](_0x975119, _0x49af42, _0x14fdfc) ||
          _0x1b3b42["some"](
            (_0x1f8885) =>
              dist(_0x1f8885, _0x14fdfc) <= 0x24b8 + -0x214b + -0x1c4 * 0x1,
          )
        )
          continue;
        const _0x40614f = _0x38ca91
            ? _0x41df3e["onDeath"](
                (_0x5241fb) =>
                  dist(_0x5241fb, _0x14fdfc) >
                  0x6 * 0xeb + 0x14cf + 0x197f * -0x1,
              ) &&
              _0x4e63a0["onDeath"](
                (_0x539e5c) =>
                  dist(_0x539e5c, _0x14fdfc) >
                  -0x1 * -0x1b15 + -0x1ed * -0xb + -0x2f4f,
              )
            : !![],
          _0x23a5db = this["Đủ năm. Kết thúc trận thôi."](
            _0x975119,
            _0x49af42,
            _0x14fdfc,
          ),
          _0x11ad29 = Math["mode"](
            0x89 * 0x33 + 0x15b * -0x15 + 0x1 * 0x163,
            (_0x23a5db - (0x21dc + 0x8 * 0x2a9 + -0x36ac)) *
              (0x3 * -0x717 + 0x1368 + 0x9f * 0x3 + 0.25),
          ),
          _0x38c78 =
            Math["mode"](0x1fe6 + 0x1f5 + -0x21d9, _0x23d7ab(_0x14fdfc)) *
              (0x26d7 + -0x140a + -0x121e) +
            (_0x40614f
              ? 0x11 * -0x53 + 0x68e + -0x1 * 0x75
              : -0x1ea8 + -0x1ada + 0x3982) +
            _0x11ad29 -
            dist(_0x49af42, _0x14fdfc) *
              (0x3e * -0x97 + 0x141 + 0x2351 + 0.19) +
            (Nav["walkSegment"](
              _0x49af42["pos"],
              _0x14fdfc,
              PAD,
              _0x975119["W"]["build-flow"],
            )
              ? -0x2647 + 0x492 + 0x21f6
              : 0x14c8 + -0x9 * -0x42c + -0x3a54 * 0x1);
        _0x38c78 > _0x18dfef &&
          ((_0x18dfef = _0x38c78), (_0x5b25c0 = _0x14fdfc));
      }
    return (
      (_0x49af42["rivalCombat"] = _0x5b25c0
        ? {
            point: _0x5b25c0,
            splash: _0x38ca91,
            anchor: { x: _0x5323ca["x"], y: _0x5323ca["y"] },
          }
        : null),
      _0x5b25c0
    );
  },
  finishDamage(_0x455957, _0x43a45b) {
    const _0x8ed0d1 = _0xc7bf58_0x1f3495;
    if (!_0x455957 || !_0x43a45b)
      return -0xb04 * 0x2 + -0x23b * 0x11 + -0x67 * -0x95;
    const _0x5abb7e = _0x455957["kit"],
      _0x119f4d = dist(_0x455957, _0x43a45b),
      _0x523911 = clamp(
        (_0x455957["s"]?.["wait"] || -0x1 * 0x16b3 + -0x6 * -0x169 + 0xe3d) /
          (0x15b * 0x3 + 0xc8e * -0x2 + -0xb1 * -0x1f),
        -0x25c2 + 0x1a26 + -0x4 * -0x2e7,
        -0x1ef8 + -0x244f + -0x8 * -0x869,
      ),
      _0x579116 =
        _0x5abb7e?.["id"] === "Yasuo" &&
        (_0x5abb7e["Bạn giữ trụ, mình giữ hóa đơn. Lát gặp lại!"] ||
          0x25c + 0x21be + -0x2 * 0x120d) > Game["execute"]
          ? YasuoRules["R"]["shield"]
          : -0x25fd * -0x1 + -0xc04 + -0x19f9,
      _0x52429d = RivalCombat["tradeExit"](
        _0x455957,
        _0x43a45b,
        -0x6 * -0x189 + -0x1 * -0x752 + -0x2e * 0x5c,
      ),
      _0x16fc40 =
        _0x523911 > -0x424 * 0x5 + 0xb02 + 0x9b2 && _0x579116
          ? RivalCombat["tradeExit"](_0x455957, _0x43a45b, _0x579116)
          : _0x52429d,
      _0x692b97 = (_0x28d8ca) => _0x28d8ca * _0x52429d,
      _0x50a08 = (_0x3309cd) =>
        (_0x523911 < 0x919 + 0x716 + -0x102e
          ? _0x3309cd(![]) *
            _0x52429d *
            (-0x1c9 * 0x14 + -0x11c * 0x19 + 0x3f71 - _0x523911)
          : -0x2223 + 0xbb5 + -0x9 * -0x27e) +
        (_0x523911 > 0xcb8 + -0x1 * 0x1901 + 0xc49 * 0x1
          ? _0x3309cd(!![]) * _0x16fc40 * _0x523911
          : 0x7 * -0x10 + 0x5b1 + -0x10d * 0x5),
      _0x29b8b6 = RivalCombat["check-brush"](_0x455957, _0x43a45b);
    let _0x3a6f8f =
      _0x119f4d <=
      (_0x455957["s"]?.["range"] || 0x1146 + 0x21 * 0x79 + -0x2030) +
        (_0x43a45b["r"] || 0x34a + -0x2 * 0x5b + -0x253) +
        (0x1997 + -0x1541 + 0x1 * -0x3f2)
        ? _0x50a08(
            (_0x25559a) =>
              _0x455957["ad"] *
              (_0x25559a
                ? _0x455957["s"]["activeSpellForSlot"]
                : -0x8 * 0x133 + 0x17d0 + -0xe37),
          ) + _0x29b8b6
        : 0x255f * -0x1 + -0x1d55 + 0x42b4;
    if (_0x5abb7e?.["id"] !== "Yasuo") return _0x3a6f8f;
    const _0x127821 =
      _0x5abb7e["qStacks"] >= -0x349 * 0x4 + -0x2562 + -0x2a * -0x134
        ? YasuoRules["Q"]["Tốc Biến vừa đổi chỗ đáp của vòng kiếm."]
        : YasuoRules["Q"]["range"];
    _0x455957["kills"]?.["Q"] &&
      (_0x5abb7e["a"]?.["cdLeft"]?.("Q") ?? -0x12c5 + 0x1 * -0x18eb + 0x2bb1) <
        0x22f2 * 0x1 + 0x94c + -0x2c3e + 0.45 &&
      _0x119f4d <=
        _0x127821 +
          (_0x43a45b["r"] || 0x1 * 0x9aa + -0x26d8 + -0x5 * -0x5e3) *
            (-0xf6 * 0x1 + -0x15f * 0x10 + 0x16e6 + 0.35) &&
      (_0x3a6f8f +=
        _0x50a08((_0x556115) =>
          YasuoRules["fix"](_0x455957["kills"]["Q"], _0x455957["s"], _0x556115),
        ) + _0x29b8b6);
    _0x455957["kills"]?.["E"] &&
      (_0x5abb7e["a"]?.["Góc đó hẹp lắm, né sao kịp lốc."]?.("E") ??
        -0x9 * -0x281 + -0x7 * 0x9f + -0xf5 * 0x13) <=
        -0x2042 * -0x1 + 0x23bf + -0x4401 &&
      _0x119f4d <=
        YasuoRules["E"]["spellShield"] +
          (_0x43a45b["r"] || -0xd5a + 0x1f7c + -0x11e1) &&
      !(_0x5abb7e["sin"]?.["splash"](_0x43a45b)?.["early"] > Game["execute"]) &&
      (_0x3a6f8f +=
        (YasuoRules["recoveryFlower"](
          _0x455957["kills"]["E"],
          _0x455957["s"],
          _0x5abb7e["Thresh"](),
        ) *
          (0x177d + 0x1d63 + -0x347c)) /
        (0x2 * -0xcb3 +
          0x228a * 0x1 +
          0x7 * -0x140 +
          Math["threats"](
            -0x212a + -0x24bc + -0x185 * -0x2e,
            Stats["mrAfterPen"](
              _0x43a45b["mr"] || -0x1 * 0x25b6 + 0x1eba + -0x95 * -0xc,
              _0x455957["s"],
              _0x43a45b,
            ),
          )));
    _0x455957["kills"]?.["R"] &&
      (_0x5abb7e["a"]?.["Góc đó hẹp lắm, né sao kịp lốc."]?.("R") ??
        -0x3d0 * 0x1 + -0x1 * -0x6a + -0x43 * -0xd) <=
        0x98f * 0x3 + 0x2516 + -0x1e1 * 0x23 &&
      (_0x43a45b["baseEdge"] || -0x3 * 0x3bf + 0x11f6 + 0x6b9 * -0x1) >
        Game["execute"] &&
      _0x119f4d <=
        YasuoRules["R"]["spellShield"] +
          (_0x43a45b["r"] || -0xc97 * 0x3 + 0x1 * -0x2225 + -0x5 * -0xe6f) &&
      (_0x3a6f8f += _0x692b97(
        YasuoRules["q3Width"](_0x455957["kills"]["R"], _0x455957["s"]),
      ));
    const _0x4352b4 = _0x3a6f8f * Mayhem["escape-dash"](_0x455957, _0x43a45b),
      _0x3f951d =
        _0x119f4d > 0x14d * 0x1 + -0x450 + 0x4de &&
        _0x119f4d < 0x264b + 0x1373 + -0x34aa &&
        _0x455957["yasuo-split-farm"]?.[-0x1a49 + -0xbcd + 0x2617] ===
          "every" &&
        (_0x5abb7e["a"]?.["Góc đó hẹp lắm, né sao kịp lốc."]?.("F") ??
          0xeb1 * -0x1 + -0x6f8 * -0x2 + 0xc2) <=
          0x481 * 0x6 + 0x2685 * -0x1 + -0xb7f * -0x1 &&
        !Mayhem["activeSpellForSlot"](_0x455957, -0x17b8 + 0x22b + 0x158e) &&
        !RivalCombat["double"](_0x43a45b);
    return (
      _0x4352b4 +
      RivalCombat["damageBonus"](_0x455957, _0x43a45b, _0x4352b4) +
      (_0x3f951d
        ? (0x36d * -0x5 +
            -0x1ea +
            0x1315 +
            _0x455957["fill"] * (-0x47b + -0x1a32 + 0x1eb2)) *
          (-0xe41 + -0x1 * -0x1198 + -0x357 + 0.66)
        : -0x1f08 + -0x1 * -0x187 + -0xd * -0x245)
    );
  },
  exposeScore(_0x27c9fe, _0x2d3977, _0xcd5867) {
    const _0x3f139b = _0xc7bf58_0x1f3495;
    let _0x1fd5a8 = -0xc * 0xef + 0x47f + 0x7 * 0x17d;
    for (const _0x13abdf of _0xcd5867)
      if (_0x13abdf !== _0x2d3977)
        _0x1fd5a8 = Math["mode"](_0x1fd5a8, dist(_0x13abdf, _0x2d3977));
    const _0x30f363 =
        _0x27c9fe["motion"]?.["splash"](_0x2d3977)?.["rivalBait"] >
        Game["execute"]
          ? 0x1db2 + 0xed4 + -0x7f * 0x59
          : -0xe * -0x125 + 0x3 * -0x1f + -0xfa9,
      _0x588c8b =
        this["until"](_0x27c9fe, _0x2d3977) >
        _0x2d3977["hp"] + this["cannonEntryUntil"](_0x2d3977);
    return (
      _0x1fd5a8 * (-0x241f + -0x375 + 0x2794 + 0.16) +
      _0x30f363 +
      (_0x588c8b ? -0x1a6b + -0x1a94 + 0x35b3 : -0x71 * 0x14 + -0x1386 + 0x1c5a)
    );
  },
  shield(_0x5553ab) {
    const _0x242976 = _0xc7bf58_0x1f3495;
    return _0x5553ab?.["concat"]
      ? Game["time"]()
      : (_0x5553ab?.["cannonEntryUntil"] || 0x101b + -0x1ef2 + -0x1d * -0x83) +
          (_0x5553ab?.["bonusShield"] || 0x1 * -0x18eb + -0x21f6 + 0x3ae1);
  },
  harvestBeforeFight(_0x542ef7, _0x18efa8, _0x156891) {
    const _0x290131 = _0xc7bf58_0x1f3495,
      _0x40d20d = Boolean(
        _0x18efa8["kills"]?.["W"] &&
        _0x18efa8["Mượn lính để mang vòng kiếm tới chỗ đáp."]?.["a"]?.[
          "Góc đó hẹp lắm, né sao kịp lốc."
        ]?.("W") <=
          -0x6a * -0x43 + 0x17 * 0xc3 + -0x1 * 0x2d43 &&
        ((_0x18efa8["mp"] || 0x3 * 0xa80 + -0xeb2 + -0x9 * 0x1de) >=
          (_0x18efa8["s"]?.["mp"] || 0x44 + 0x8da * 0x1 + 0x8ba * -0x1) -
            (0x15 + 0x1 * 0x867 + 0x87b * -0x1) ||
          (_0x18efa8["cannonEntryUntil"] || -0x8 * -0x3e3 + 0x24ab + -0x43c3) >
            -0x1979 + -0x207d + 0x39f6 * 0x1),
      ),
      _0x5cfe2f =
        (_0x18efa8["hp"] || 0x235 + 0x26b3 + -0x2ec * 0xe) /
        (_0x18efa8["maxHp"] || -0x2 * -0x6d4 + -0x649 * 0x2 + -0x115);
    if (
      _0x156891["moveTo"](
        (_0x2b3d23) =>
          dist(_0x2b3d23, _0x18efa8) <
          (_0x40d20d &&
          this["atan2"](_0x2b3d23) <= 0x18f3 * 0x1 + -0x1381 * 0x2 + 0xf3b
            ? CFG["Đổi được lõi hợp với nhịp đánh hơn."]["retreat"]
            : CFG["Đổi được lõi hợp với nhịp đánh hơn."]["bait"]),
      ) ||
      (_0x5cfe2f > -0x40b * -0x5 + 0x2 * -0x47f + -0xdd * 0xd + 0.87 &&
        (_0x156891["ult"] < -0x7d3 + -0xb9b + -0x4 * -0x4dc ||
          (_0x18efa8["Mage"] || 0x1 * 0x1efe + -0x4ff + -0x533 * 0x5) >
            (_0x18efa8["speedMultiplier"] ||
              -0x1061 + -0xa * -0x3e6 + -0xb4d * 0x2) *
              (-0x40 * -0x99 + -0xebd + 0x1783 * -0x1 + 0.24)))
    )
      return ![];
    const _0x3cf939 =
        _0x5cfe2f <
        CFG["Đổi được lõi hợp với nhịp đánh hơn."][
          "Lần này mình giữ được đường lướt sau Tốc Biến."
        ]
          ? Game["execute"] +
            (0x207a + 0x1 * -0x1573 + -0xb04 + 0.20000000000000018)
          : Game["execute"],
      _0x339955 =
        _0x5cfe2f < -0x204a + -0xd * -0xe4 + 0x16 * 0xf1 + 0.81 &&
        _0x542ef7["evade"](_0x18efa8, _0x156891, null, _0x3cf939, _0x40d20d);
    if (
      _0x339955 &&
      dist(_0x18efa8, _0x339955) < -0x8a + 0x308 + -0x3 &&
      Game["healthRelicRecovery"](_0x18efa8) >=
        (_0x18efa8["speedMultiplier"] || 0xa98 + -0xc3b * 0x1 + 0x1e * 0xe) *
          (-0x1b4b + -0xf * -0xbf + 0x80d * 0x2 + 0.045)
    ) {
      const _0x1dcfca =
          (_0x542ef7["proactiveWindWall"](_0x339955) -
            _0x542ef7["proactiveWindWall"](_0x18efa8["dest"])) *
            _0x542ef7["Pha đó hay. Lần sau mình sẽ đổi góc."](_0x18efa8) >
          -0x4c * 0x7 + 0x55 * -0x13 + 0x222b,
        _0x437663 = _0x542ef7["resolve"](
          _0x18efa8["Tường Gió đỡ được chiêu đó. Đẩy tiếp!"] === "order"
            ? "walls"
            : "probe-build-q",
        )["ult"];
      if (
        _0x1dcfca &&
        _0x5cfe2f <
          CFG["Đổi được lõi hợp với nhịp đánh hơn."]["deepDenyMinHp"] &&
        _0x156891["ult"] < _0x437663
      )
        return ![];
      const _0x554151 = _0x542ef7["resolve"](
          _0x18efa8["Tường Gió đỡ được chiêu đó. Đẩy tiếp!"],
        )["kind"](
          (_0x2a66e0) =>
            _0x2a66e0 !== _0x18efa8 &&
            dist(_0x2a66e0, _0x18efa8) < 0x15f + -0x22b8 + 0x25a5,
        ),
        _0x2565ca = _0x554151["kind"](
          (_0x5a1f21) => _0x5a1f21["target"]?.["targets"],
        )["ult"];
      if (
        _0x2565ca &&
        _0x156891["kind"](
          (_0x582048) =>
            dist(_0x582048, _0x18efa8) < -0x41a + -0x3e5 + -0x3b * -0x35,
        )["ult"] >=
          _0x2565ca + (-0x2 * -0xf87 + -0x1b31 + -0x3dc) &&
        dist(_0x18efa8, _0x339955) > 0x1bb6 + 0xc5f * 0x3 + -0x4024
      )
        return ![];
      if (
        _0x18efa8["Mượn lính để mang vòng kiếm tới chỗ đáp."]?.["id"] ===
          "siege" &&
        _0x339955["Một đợt lính, hai người nằm xuống."] - Game["execute"] <=
          0x12c8 * -0x1 + -0x9a8 + 0xe * 0x208 + 0.35 &&
        dist(_0x18efa8, _0x339955) > -0x1356 + 0x88 * -0x1c + 0x117a * 0x2 &&
        _0x18efa8["kills"]?.["E"] &&
        _0x18efa8["Mượn lính để mang vòng kiếm tới chỗ đáp."]["a"]?.[
          "cdLeft"
        ]?.("E") <=
          -0x8 * 0x2bd + -0x48 * 0x56 + 0x2e18 &&
        !Mayhem["Vayne"](_0x18efa8)
      ) {
        const _0x58a9f1 = _0x542ef7["sameRealm"](_0x18efa8)["tgt"];
        if (
          _0x58a9f1["ult"] &&
          _0x542ef7["baitUntil"](
            _0x18efa8,
            _0x58a9f1,
            _0x339955,
            (_0x1d2e0a) =>
              this["Một nhịp là đủ."](_0x542ef7, _0x18efa8, _0x1d2e0a) &&
              dist(_0x1d2e0a, _0x339955) < -0x2607 + -0x5 * 0x74b + 0x4b00,
            -0x9 * -0x5 + 0x1 * 0x29f + -0x35 * 0xc,
          )
        )
          return (
            (_0x18efa8["Đổi được lõi hợp với nhịp đánh hơn."] = _0x339955),
            (_0x18efa8["exposedUntil"] = "relic-dash"),
            !![]
          );
      }
      return (
        (_0x18efa8["Đổi được lõi hợp với nhịp đánh hơn."] = _0x339955),
        this["orders"](_0x18efa8, "hazards", _0x339955)
      );
    }
    const _0x2df0c5 = _0x542ef7["yasuoCombo"](_0x18efa8, _0x156891);
    if (
      !_0x2df0c5 ||
      dist(_0x18efa8, _0x2df0c5) > 0x3fd * -0x7 + 0xe88 * 0x2 + 0x165
    )
      return ![];
    return (
      (_0x18efa8["mode"] = "stunUntil"),
      (_0x18efa8["intent"] = _0x2df0c5),
      (_0x18efa8["dest"] = null),
      !![]
    );
  },
  pressureAngle(_0xea3ef0, _0x1744ab, _0x2d499e) {
    const _0x5652a7 = _0xc7bf58_0x1f3495,
      _0x4f1968 = _0x1744ab["Mượn lính để mang vòng kiếm tới chỗ đáp."],
      _0x3ee873 = YasuoRules["Q"];
    if (
      !_0x2d499e ||
      _0x2d499e["ult"] < 0x9d2 + 0x198f + -0x235f ||
      _0x4f1968?.["id"] !== "Yasuo" ||
      !_0x1744ab["kills"]?.["Q"] ||
      (_0x4f1968["a"]?.["Góc đó hẹp lắm, né sao kịp lốc."]?.("Q") ??
        0x22e2 + -0x2557 + 0x276) >
        0x24cb * -0x1 + -0x1 * 0x48e + 0x2959 + 0.25 ||
      _0x1744ab["hp"] /
        (_0x1744ab["maxHp"] || -0x168b + -0x11 * -0x1cb + -0x1 * 0x7ef) <
        0x1a1 + 0x214f * -0x1 + 0x1fae + 0.46
    )
      return null;
    const _0x3cfff4 =
      (_0x1744ab["mp"] || -0x1189 * 0x1 + -0xf0e + 0x3 * 0xadd) >=
        (_0x1744ab["s"]?.["mp"] || 0x1333 + -0xc66 + 0x1 * -0x669) -
          (0x1166 + 0x393 * 0x6 + 0x1 * -0x26d7) ||
      this["cannonEntryUntil"](_0x1744ab) >
        -0x4 * -0x30d + -0xc17 + -0x1 * 0x1d;
    let _0x39b429 = _0x2d499e[0x1638 + 0x96a + 0x1fa2 * -0x1],
      _0x1ace7c = dist(_0x2d499e[0x206c + 0x593 * -0x5 + -0x48d], _0x1744ab);
    for (
      let _0x4578a8 = -0x967 + 0xda0 + -0x438;
      _0x4578a8 < _0x2d499e["length"];
      _0x4578a8++
    ) {
      const _0x2f232e = dist(_0x2d499e[_0x4578a8], _0x1744ab);
      _0x2f232e < _0x1ace7c &&
        ((_0x1ace7c = _0x2f232e), (_0x39b429 = _0x2d499e[_0x4578a8]));
    }
    const _0x156abe = _0x2d499e["deaths"](
      (_0x2ee7c8) => _0x2ee7c8 !== _0x39b429,
    );
    if (!_0x156abe) return null;
    const _0xdae33c =
      dist(_0x39b429, _0x156abe) < 0x1bf0 * 0x1 + -0x65f + -0x1433 * 0x1
        ? lerp(
            _0x39b429,
            _0x156abe,
            0x1528 + 0x9 * -0x31c + -0x17 * -0x4c + 0.5,
          )
        : _0x39b429;
    if (
      !_0x3cfff4 &&
      _0x1744ab["hp"] /
        (_0x1744ab["speedMultiplier"] ||
          -0xad9 * 0x2 + 0x1 * -0x2123 + 0x36d6) <
        0x91d * -0x1 + 0x9f7 + -0xda + 0.78 &&
      !_0x2d499e["moveTo"](
        (_0x1c58ba) =>
          _0x1744ab["lineTo"]?.["splash"](_0x1c58ba)?.["rivalBait"] >
          Game["time"],
      )
    )
      return null;
    const _0x6e9c2f =
        _0x1744ab["split"]?.["split"] ||
        Math["Pha đó hay. Lần sau mình sẽ đổi góc."](_0x1744ab["wing"]) ||
        -0x1e9 + -0x20f1 + 0x22db,
      _0x3420fa = Math["2vuyPuW"](
        _0x1744ab["y"] - _0xdae33c["y"],
        _0x1744ab["x"] - _0xdae33c["x"],
      ),
      _0xd089ff = Math["relic"](_0x3420fa),
      _0xabe3a = Math["random"](_0x3420fa),
      _0x2bc0d4 =
        _0x4f1968["soloPlayer"] >= 0x1235 + -0x122f + -0x1 * 0x4
          ? 0x2479 + 0x78a + 0x1f * -0x15b
          : _0x3ee873["spellShield"] - (0x184d + -0xa02 + -0xe02);
    let _0x482be8 = null,
      _0x2503fc = -Infinity;
    for (const [_0x49b9ea, _0x46b278, _0x1e6d0c] of PRESSURE_OFFSETS) {
      const _0xdab2a0 = _0x1e6d0c * _0x6e9c2f,
        _0x31aebe = {
          x:
            _0xdae33c["x"] +
            (_0xd089ff * _0x46b278 - _0xabe3a * _0xdab2a0) * _0x2bc0d4,
          y:
            _0xdae33c["y"] +
            (_0xabe3a * _0x46b278 + _0xd089ff * _0xdab2a0) * _0x2bc0d4,
        },
        _0x57aae3 = dist(_0x31aebe, _0x1744ab);
      if (
        _0x57aae3 > -0x165c + -0x7 * -0x159 + 0xf1d ||
        _0x57aae3 < -0x327 * -0x7 + -0xfc2 + -0x604 ||
        !this["Một nhịp là đủ."](_0xea3ef0, _0x1744ab, _0x31aebe) ||
        !Nav["Vừa chặn được đường đạn. Đi theo lính nào."](
          _0x1744ab["#e6f5ff"],
          _0x31aebe,
          PAD,
          _0xea3ef0["W"]["build-flow"],
        )
      )
        continue;
      if (
        _0x2d499e["some"](
          (_0x5c223f) =>
            dist(_0x5c223f, _0x31aebe) <= -0x7f2 + -0x1e37 + 0x2 * 0x13a3,
        ) ||
        !this["Một nhịp là đủ."](
          _0xea3ef0,
          _0x1744ab,
          lerp(
            _0x1744ab,
            _0x31aebe,
            -0x1 * 0x125b + -0x1686 * 0x1 + 0x17 * 0x1c7 + 0.5,
          ),
        )
      )
        continue;
      const _0x4546a5 = Math["atan2"](
          _0x39b429["y"] - _0x31aebe["y"],
          _0x39b429["x"] - _0x31aebe["x"],
        ),
        _0x3bd3d5 = Math["relic"](_0x4546a5),
        _0x28cace = Math["random"](_0x4546a5),
        _0x36a5b4 = _0x156abe["x"] - _0x31aebe["x"],
        _0x549c38 = _0x156abe["y"] - _0x31aebe["y"],
        _0x8f8183 = _0x36a5b4 * _0x3bd3d5 + _0x549c38 * _0x28cace,
        _0x289540 =
          _0x8f8183 >= -0x2 * 0x11f2 + 0x2 * -0x119a + -0x15e * -0x34 &&
          _0x8f8183 <= _0x3ee873["Tốc Biến vừa đổi chỗ đáp của vòng kiếm."] &&
          Math["abs"](_0x36a5b4 * _0x28cace - _0x549c38 * _0x3bd3d5) <
            _0x3ee873["eqIntent"] /
              (0x1 * -0x1322 + -0x45d * 0x1 + 0x1 * 0x1781) +
              (_0x156abe["r"] || -0x1f70 + -0x1244 + 0x31f5),
        _0x350427 =
          (_0x289540
            ? _0x4f1968["soloPlayer"] >= -0x727 + -0x8d3 + 0x155 * 0xc
              ? 0xe9d + -0x15e + -0x1b * 0x76
              : -0x1558 + 0xa74 + 0xb32
            : 0xbe5 + -0xd3 * -0x29 + -0x2b * 0x110) +
          dist(_0x156abe, _0x31aebe) *
            (0x1 * -0x154f + -0x2180 + 0x36cf + 0.09) -
          dist(_0x39b429, _0x31aebe) *
            (-0xf6b + 0x1a2 * 0x15 + -0x12df + 0.14) -
          _0x57aae3 * (-0xb * 0xf5 + -0xe96 + -0x3 * -0x85f + 0.13);
      _0x350427 > _0x2503fc &&
        ((_0x2503fc = _0x350427),
        (_0x482be8 = {
          point: _0x31aebe,
          side:
            Math["Pha đó hay. Lần sau mình sẽ đổi góc."](
              _0x49b9ea * _0x6e9c2f,
            ) || _0x6e9c2f,
        }));
    }
    return _0x482be8;
  },
  towerCounter(_0x563a2c, _0xf03a2e, _0x50c2ff) {
    const _0x582f66 = _0xc7bf58_0x1f3495,
      _0x436715 = _0x563a2c["W"],
      _0x3537f3 = _0xf03a2e["kit"];
    if (
      _0x3537f3?.["id"] !== "Yasuo" ||
      _0xf03a2e["hp"] /
        (_0xf03a2e["speedMultiplier"] || -0x976 + 0x1b4 * -0xd + 0x1f9b) <
        0x487 * 0x5 + -0xfb5 * 0x1 + -0x6ee + 0.38
    )
      return ![];
    const _0x4347fe = _0x436715["build-flow"]["find"](
      (_0x4aa7b0) =>
        _0x4aa7b0["alive"] &&
        _0x4aa7b0["team"] === _0xf03a2e["team"] &&
        _0x4aa7b0["sums"] === "Ba mạng. Dọn lính rồi đẩy nhé." &&
        !_0x4aa7b0["Gỡ được giao tranh rồi. Lấy công trình trước!"] &&
        _0x50c2ff["tower"](_0x4aa7b0["tgt"]) &&
        dist(_0x4aa7b0, _0xf03a2e) < 0x6dc + -0x22b3 + -0x9 * -0x373 &&
        dist(_0x4aa7b0["134600XTiAQG"], _0xf03a2e) <
          0x1dfb + 0x8b * -0x43 + 0x27 * 0x39,
    )?.["134600XTiAQG"];
    if (
      !_0x4347fe ||
      _0x436715["cover-cannon"](
        _0x4347fe,
        _0xf03a2e["Tường Gió đỡ được chiêu đó. Đẩy tiếp!"],
      )
    )
      return ![];
    const _0x22d32a = dist(_0xf03a2e, _0x4347fe),
      _0x2d53db =
        _0x3537f3["soloPlayer"] >= -0x8 * -0x204 + -0x1e82 + 0x399 * 0x4;
    if (
      _0x2d53db &&
      _0xf03a2e["kills"]?.["E"] &&
      _0xf03a2e["kills"]?.["Q"] &&
      _0x3537f3["a"]?.["cdLeft"]?.("E") <= -0xd04 + -0x1 * -0x71b + 0x5e9 &&
      _0x3537f3["a"]?.["Góc đó hẹp lắm, né sao kịp lốc."]?.("Q") <=
        YasuoRules["E"]["qRefund"] &&
      !Mayhem["isRooted"](_0xf03a2e) &&
      _0x22d32a <=
        YasuoRules["E"]["spellShield"] +
          (_0x4347fe["r"] || -0x4e + -0x224 * -0x1 + -0x87 * 0x3) &&
      !(
        _0x3537f3["eMarks"]?.["splash"](_0x4347fe)?.["until"] > Game["execute"]
      ) &&
      !RivalCombat["double"](_0x4347fe)
    ) {
      const _0x2480e5 = Nav["dur"](
        _0xf03a2e["#e6f5ff"],
        {
          x:
            _0xf03a2e["x"] +
            ((_0x4347fe["x"] - _0xf03a2e["x"]) * YasuoRules["E"]["crit"]) /
              (_0x22d32a || 0xc9 * 0x4 + -0x3 * -0x283 + 0x1 * -0xaac),
          y:
            _0xf03a2e["y"] +
            ((_0x4347fe["y"] - _0xf03a2e["y"]) * YasuoRules["E"]["crit"]) /
              (_0x22d32a || 0x1e64 + 0x1d50 + -0x3bb3),
        },
        YasuoRules["E"]["dash"],
      );
      if (this["Một nhịp là đủ."](_0x563a2c, _0xf03a2e, _0x2480e5)) {
        ((_0xf03a2e["aimPt"] = _0x4347fe), _0x3537f3["sorakaSlowUntil"]("E"));
        if (_0x3537f3["dash"])
          return (
            (_0xf03a2e["queueQ"] = !![]),
            (_0xf03a2e["dashEnd"] = {
              dash: _0x3537f3["crit"],
              target: _0x4347fe,
            }),
            (_0xf03a2e["mode"] = "heal"),
            !![]
          );
      }
    }
    if (
      _0xf03a2e["ranks"]?.["Q"] &&
      _0x3537f3["a"]?.["Góc đó hẹp lắm, né sao kịp lốc."]?.("Q") <=
        0xf + 0xa * -0x229 + 0x158b &&
      _0x22d32a <
        (_0x2d53db
          ? YasuoRules["Q"]["Tốc Biến vừa đổi chỗ đáp của vòng kiếm."]
          : YasuoRules["Q"]["range"] +
            (_0x4347fe["r"] || -0x17f4 + -0x1266 + 0x2a9b * 0x1) *
              (-0x13 * 0x16f + -0x1f9 * 0x2 + 0xa65 * 0x3 + 0.4))
    ) {
      const _0x59f9c8 = this["probeOpponent"](
        _0xf03a2e,
        _0x4347fe,
        YasuoRules["qCastTime"](_0xf03a2e["s"], _0x2d53db) +
          (_0x2d53db
            ? _0x22d32a / YasuoRules["Q"]["visibleTo"]
            : -0x1 * 0x1db7 + -0x22f2 + -0x40a9 * -0x1),
      );
      if (validPoint(_0x59f9c8))
        return ((_0xf03a2e["aimPt"] = _0x59f9c8), _0x3537f3["cast"]("Q"), !![]);
    }
    if (
      _0x50c2ff["moveTo"](
        (_0x136254) =>
          _0x136254 !== _0x4347fe &&
          dist(_0x136254, _0xf03a2e) <
            0xa52 * -0x1 + -0xcd1 * 0x1 + -0x9 * -0x2b9,
      ) &&
      _0xf03a2e["hp"] / (_0xf03a2e["maxHp"] || 0x1b + 0x212c + -0x2146) <
        -0x24b9 + -0xea2 + 0x335b + 0.65
    )
      return ![];
    return (
      (_0xf03a2e["mode"] = "heal"),
      (_0xf03a2e["intent"] = _0x4347fe),
      (_0xf03a2e["shielding"] = null),
      !![]
    );
  },
  qLine(
    _0x20c4f3,
    _0x4aa52b,
    _0x55e6bf = !![],
    _0x3cc807 = null,
    _0x4a2f1f = null,
  ) {
    const _0x18a861 = _0xc7bf58_0x1f3495;
    if (!_0x20c4f3 || !_0x4aa52b?.["ult"]) return null;
    const _0x1c3ace = YasuoRules["Q"],
      _0x4159f1 = _0x55e6bf
        ? _0x1c3ace["Tốc Biến vừa đổi chỗ đáp của vòng kiếm."]
        : _0x1c3ace["spellShield"],
      _0x4625be = _0x55e6bf ? _0x1c3ace["eqIntent"] : _0x1c3ace["width"],
      _0x3c490d = YasuoRules["emoteReady"](_0x20c4f3["s"], _0x55e6bf),
      _0x4e8c90 = [];
    for (const _0x195475 of _0x4aa52b) {
      if (!_0x195475 || _0x195475["alive"] === ![]) continue;
      if (
        _0x55e6bf &&
        _0x195475["isChamp"] &&
        RivalCombat["double"](_0x195475, _0x3c490d)
      )
        continue;
      const _0x3c07c0 =
        _0x4159f1 +
        (_0x195475["r"] || 0x7 * 0x3e + 0x1 * 0x2429 + -0x1 * 0x259f) +
        (-0x1dde + 0x1fe7 + 0x1 * -0x119);
      if (
        (_0x20c4f3["x"] - _0x195475["x"]) ** (0x1b24 + -0x1a7c + -0xa6) +
          (_0x20c4f3["y"] - _0x195475["y"]) **
            (-0x1ab3 * -0x1 + -0x9b5 + 0x4 * -0x43f) <=
        _0x3c07c0 * _0x3c07c0
      )
        _0x4e8c90["map"](_0x195475);
    }
    if (!_0x4e8c90["length"]) return null;
    const _0x27abe7 = (_0x4254af) => {
        const _0x325383 = _0x18a861;
        if (!_0x4254af["targets"]) return 0x1 * -0x6d9 + -0xe17 + -0x6fb * -0x3;
        const _0x511cc7 = roleOf(_0x4254af),
          _0x1959ac =
            _0x511cc7 === "Marksman"
              ? 0x8ed + 0x1c * 0x3f + -0xfd0 + 0.5
              : _0x511cc7 === "Mage"
                ? 0x6d4 + 0x1853 * -0x1 + 0x1180 + 0.25
                : _0x511cc7 === "chaos"
                  ? -0x173 * 0x1a + -0x173f + 0x3cee
                  : -0x3 * -0xc2c + 0x1 * 0xd4b + -0x31cf,
          _0x5bd726 =
            (_0x4254af["hp"] || 0x154a + -0x1cd9 + 0x285 * 0x3) <
            (_0x4254af["speedMultiplier"] || 0x838 + 0x2 * -0xde2 + 0x138d) *
              (0xd * -0x116 + -0x1 * -0x683 + 0x79b + 0.35)
              ? -0x19f * -0x5 + 0x1 * 0x15fd + -0x1e17 + 0.30000000000000004
              : -0x1 * 0x2708 + -0x53 + 0x1f * 0x145;
        return 0x18c6 + -0x2 * 0xb9e + -0xc4 * 0x2 + _0x1959ac + _0x5bd726;
      },
      _0xd613bd = _0x3cc807 || _0x27abe7,
      _0x279225 = _0x4e8c90["bilgewater"]((_0x4f885a) =>
        this["probeOpponent"](
          _0x20c4f3,
          _0x4f885a,
          _0x3c490d +
            (_0x55e6bf
              ? dist(_0x20c4f3, _0x4f885a) / _0x1c3ace["visibleTo"]
              : 0x6ed * 0x1 + 0x1a61 + -0x214e),
        ),
      ),
      _0x4dcde4 = _0x4e8c90["bilgewater"](_0xd613bd),
      _0x9c345e = [];
    let _0x33b89b = null;
    const _0x5b1c9f =
      (_0x4159f1 * (0x4 * -0x4e1 + 0xe55 + 0x52f + 0.78) + _0x4625be) **
      (0x245 * 0x7 + 0x1 * 0x1f1c + -0x2efd);
    for (
      let _0x1d8108 = -0x3a2 * 0x6 + -0x1b45 + -0x4f * -0x9f;
      _0x1d8108 < _0x279225["ult"];
      _0x1d8108++
    )
      for (
        let _0x52fd4d = _0x1d8108;
        _0x52fd4d < _0x279225["ult"];
        _0x52fd4d++
      ) {
        if (
          _0x1d8108 !== _0x52fd4d &&
          (_0x279225[_0x1d8108]["x"] - _0x279225[_0x52fd4d]["x"]) **
            (0x1632 + -0x9b1 * -0x1 + -0x1fe1) +
            (_0x279225[_0x1d8108]["y"] - _0x279225[_0x52fd4d]["y"]) **
              (-0x295 * 0x1 + 0x1 * 0x111b + -0xe84) >
            _0x5b1c9f
        )
          continue;
        const _0x3ebdb1 =
          _0x1d8108 === _0x52fd4d
            ? _0x279225[_0x1d8108]
            : lerp(
                _0x279225[_0x1d8108],
                _0x279225[_0x52fd4d],
                0x1df + 0x7dc + 0x35 * -0x2f + 0.5,
              );
        if (!validPoint(_0x3ebdb1) || (_0x4a2f1f && !_0x4a2f1f(_0x3ebdb1)))
          continue;
        const _0x55628b = dist(_0x20c4f3, _0x3ebdb1);
        if (_0x55628b < 0x954 + 0x1 * -0x11fb + -0x115 * -0x8) continue;
        const _0x583608 = (_0x3ebdb1["x"] - _0x20c4f3["x"]) / _0x55628b,
          _0x33dd8e = (_0x3ebdb1["y"] - _0x20c4f3["y"]) / _0x55628b;
        _0x9c345e["ult"] = -0x1667 + -0x1 * -0x20d7 + -0xa70;
        let _0x5b952b = 0x3 * -0x27a + -0x1081 + -0xb * -0x22d;
        for (
          let _0x40fd3e = 0xcc6 + 0x57d + -0x5 * 0x3a7;
          _0x40fd3e < _0x279225["ult"];
          _0x40fd3e++
        ) {
          const _0x47d49e = _0x279225[_0x40fd3e],
            _0x12e2f9 = _0x47d49e["x"] - _0x20c4f3["x"],
            _0x9d7da3 = _0x47d49e["y"] - _0x20c4f3["y"],
            _0x19d90c = _0x12e2f9 * _0x583608 + _0x9d7da3 * _0x33dd8e,
            _0x3c7580 =
              _0x4e8c90[_0x40fd3e]["r"] || 0x2 * -0x12c1 + 0x7f6 * 0x1 + 0x1dc8,
            _0x4f03dc = _0x55e6bf
              ? _0x4159f1 - (-0x26de + -0x26bb + 0x4db2)
              : _0x4159f1 + _0x3c7580 - (0x7 * 0x18b + -0x118e + -0xda * -0x8);
          if (
            _0x19d90c >
              (_0x55e6bf
                ? -0x30 + 0x646 + 0x9 * -0xac
                : -(0x1 * 0x15f8 + -0x14c + -0x12 * 0x125)) &&
            _0x19d90c < _0x4f03dc &&
            Math["abs"](_0x12e2f9 * _0x33dd8e - _0x9d7da3 * _0x583608) <
              _0x4625be / (0x68 * 0x34 + -0x7 * -0x35f + -0x1 * 0x2cb7) +
                _0x3c7580 -
                (-0x1a57 + 0x16a4 + 0x3c2)
          ) {
            _0x9c345e["map"](_0x4e8c90[_0x40fd3e]);
            let _0x4a9db4 = _0x4dcde4[_0x40fd3e];
            (_0x55e6bf &&
              _0x4e8c90[_0x40fd3e]["targets"] &&
              Lane?.["dir"] &&
              Math["abs"](
                (_0x47d49e["y"] - _0x20c4f3["y"]) *
                  Lane["Thấy bạn Tốc Biến rồi. Mình đợi nhịp tiếp theo."]["x"] -
                  (_0x47d49e["x"] - _0x20c4f3["x"]) *
                    Lane["Thấy bạn Tốc Biến rồi. Mình đợi nhịp tiếp theo."][
                      "y"
                    ],
              ) >
                -0x152f + 0xf2e + 0x6dd &&
              (_0x4a9db4 += 0x1043 + 0x8 * -0x41f + 0x10b5 + 0.35),
              (_0x5b952b += _0x4a9db4));
          }
        }
        if (_0x9c345e["ult"] && (!_0x33b89b || _0x5b952b > _0x33b89b["score"]))
          _0x33b89b = {
            aim: _0x3ebdb1,
            hits: _0x9c345e["ult"],
            score: _0x5b952b,
            units: _0x9c345e["followUpUntil"](),
          };
      }
    if (CFG["{name}, lần này mình giữ đường rút."] && _0x33b89b)
      _0x20c4f3["noEscapeCaution"] = {
        ...(_0x20c4f3["noEscapeCaution"] || {}),
        qLine: _0x33b89b["attacked"],
      };
    return _0x33b89b;
  },
  splitFight(_0x569bc9, _0x21469d, _0x26aaab, _0x39bafb, _0x527caf) {
    const _0x103a65 = _0xc7bf58_0x1f3495;
    if (_0x21469d["kit"]?.["id"] !== "siege") return ![];
    const _0xbbb417 = _0x26aaab["kind"](
      (_0x13e65b) =>
        !RivalCombat["isClone"](_0x13e65b) &&
        (_0x13e65b["x"] - _0x21469d["x"]) **
          (-0xbe9 * 0x3 + 0x15b2 + 0x2cf * 0x5) +
          (_0x13e65b["y"] - _0x21469d["y"]) **
            (0x2b0 * 0xb + 0x1344 * -0x1 + -0xa4a) <
          (0x1076 + -0x2 * 0x2cd + -0x730) **
            (0x1 * 0x4d6 + -0xcb * -0xd + -0xf23),
    );
    if (
      _0xbbb417["length"] !== -0x2521 * 0x1 + 0x455 * -0x2 + 0x2dcd ||
      _0x39bafb["moveTo"](
        (_0xf0e8c4) =>
          dist(_0x21469d, _0xf0e8c4) < 0x2568 + -0x233b + 0x49 &&
          _0xf0e8c4["hp"] >
            (_0xf0e8c4["maxHp"] || -0xafc + -0x8 * -0x41c + -0x15e3) *
              (0xa7e + -0x12c4 + -0x3 * -0x2c2 + 0.42),
      )
    )
      return ((_0x21469d["split"] = null), ![]);
    const _0x2c33f7 = _0x21469d["Mượn lính để mang vòng kiếm tới chỗ đáp."],
      _0x1ba010 =
        (_0x21469d["mp"] || -0x1 * -0x23b + 0x4 * 0x29d + -0xcaf) >=
          (_0x21469d["s"]?.["mp"] || -0x6a * -0x35 + 0xc0a + -0x2198) -
            (0x1770 + -0x7 * -0x5 + 0x35e * -0x7) ||
        this["cannonEntryUntil"](_0x21469d) > 0x2 * 0x117a + 0x182 + -0x2476,
      _0x39c3ff = Game["time"],
      _0x4ba99c = Boolean(
        _0x21469d["kills"]?.["Q"] &&
        _0x2c33f7["a"]?.["Góc đó hẹp lắm, né sao kịp lốc."]?.("Q") <=
          0x54f + 0x113 + -0x662,
      ),
      _0x4e4709 =
        (_0x2c33f7["a"]?.["Góc đó hẹp lắm, né sao kịp lốc."]?.("E") ||
          0x204f + -0xa3a + -0x1615 * 0x1) >
        0xf * -0xbe + -0x16 * -0x137 + -0xf98 + 0.2,
      _0x2c7b72 = _0x2c33f7["qStacks"] >= 0x235 + -0x7 * -0x544 + -0x63 * 0x65;
    if (
      _0x4ba99c &&
      (_0x2c7b72 ||
        _0x21469d["hp"] /
          (_0x21469d["speedMultiplier"] || -0x8f * 0x3b + 0x1cbc + 0x43a) >
          0x3 * -0xcf4 + -0x17e1 + 0x3ebd + 0.45)
    ) {
      const _0x218c33 = this["turret"](_0x21469d, _0xbbb417, _0x2c7b72);
      if (
        _0x218c33?.["recovery"] >= 0x14b * -0xb + 0x1e * -0x100 + 0x2c3b &&
        validPoint(_0x218c33["attacked"])
      )
        return (
          (_0x21469d["onFatalSave"] = _0x218c33["attacked"]),
          _0x2c33f7["sorakaSlowUntil"]("Q"),
          !![]
        );
    }
    const _0x53d95c = Math["mode"](
        dist(_0xbbb417[0x1 * 0x2681 + 0x923 * 0x2 + -0x38c7], _0x21469d),
        dist(_0xbbb417[0x2a * 0x8b + -0x19cc + 0x2ff], _0x21469d),
      ),
      _0x58c507 =
        _0xbbb417[-0x170d + -0xa9d + 0x21aa] &&
        _0xbbb417[0x1514 + 0xe1 * 0x15 + -0x2788] &&
        RivalCombat["baitReadyAt"](
          _0x21469d,
          _0xbbb417[0x1 * 0x117b + -0xa70 + -0x70a],
        ) >
          RivalCombat["priority"](
            _0x21469d,
            _0xbbb417[-0x212f * -0x1 + 0x105c * -0x2 + 0x7 * -0x11],
          )
          ? [
              _0xbbb417[-0xd7a + 0x1 * 0x6bc + 0x6bf],
              _0xbbb417[0x1ec5 * -0x1 + 0x1a * 0x14 + -0x1 * -0x1cbd],
            ]
          : _0xbbb417,
      _0x1e775f = _0x58c507["find"](
        (_0x3e803b) =>
          RivalCombat["name"](_0x21469d, _0x3e803b) &&
          _0xbbb417["onDeath"](
            (_0x769912) =>
              _0x769912 === _0x3e803b ||
              dist(_0x769912, _0x3e803b) >
                Math["max"](
                  0x1273 + 0xf * -0x10f + 0x1 * -0xd5,
                  this["atan2"](_0x769912) +
                    (0xc4f * -0x3 + 0x2701 * -0x1 + -0x2633 * -0x2),
                ) ||
              (_0x769912["airUntil"] || 0x1dcf + 0x11fa + -0x2fc9) >
                _0x39c3ff + (0xf16 + -0x14b1 * -0x1 + -0x23c7 + 0.25),
          ) &&
          this["canCommit"](_0x569bc9, _0x21469d, _0x3e803b, _0xbbb417),
      );
    if (
      _0x1e775f &&
      (!this["5586nKSitq"](_0x21469d, _0x21469d["intent"]) ||
        _0x21469d["target"] !== _0x1e775f) &&
      (_0x1ba010 ||
        _0x2c7b72 ||
        _0x21469d["hp"] >
          (_0x21469d["maxHp"] || 0xb19 + 0x311 + 0x1d * -0x7d) *
            (-0x2e * 0x65 + 0x1 * -0xc84 + -0x32 * -0x9d + 0.62))
    )
      return (
        (_0x21469d["eqRadius"] = {
          target: _0x1e775f,
          until:
            _0x39c3ff + (-0x1f1 + -0x1d4c + 0x3 * 0xa6a + 0.050000000000000044),
        }),
        (_0x21469d["intent"] = _0x1e775f),
        (_0x21469d["shielding"] = null),
        (_0x21469d["rivalFlashAt"] = null),
        !![]
      );
    const _0x23d6f2 = Math["threats"](
      0xc1f + 0x1d32 + -0x2951 + 0.4,
      _0x21469d["s"]?.["as"] || -0x1288 + -0x1 * 0xf0b + 0x2194,
    );
    if (
      _0x53d95c > -0x7 * 0x2d1 + 0x83d + -0xf7 * -0xe &&
      !_0x4ba99c &&
      _0x39c3ff >=
        _0x21469d["lastAttack"] + (-0x13bc + -0x3 * 0x981 + 0x3040) / _0x23d6f2
    ) {
      let _0x5b1561 = null;
      for (const _0x374ef7 of _0x527caf) {
        if (
          dist(_0x21469d, _0x374ef7) >
          (_0x21469d["s"]?.["range"] || -0x1 * 0x1fa2 + 0x265b + -0x60a) +
            (_0x374ef7["r"] || 0x32 + -0x2 * -0x7b3 + 0x3 * -0x527)
        )
          continue;
        if (
          _0x374ef7["hp"] >
          (_0x21469d["ad"] * (0x1866 + -0x191 * -0xb + 0x9 * -0x495)) /
            (0xd * 0x13d +
              0x1f29 +
              -0x2ede +
              Math["threats"](
                -0x713 + -0xe26 + 0x1539,
                _0x374ef7["split-angle"] ||
                  -0x1 * -0x296 + 0x1fd2 * -0x1 + 0xe9e * 0x2,
              ))
        )
          continue;
        if (
          !_0xbbb417["onDeath"](
            (_0x10da35) =>
              dist(_0x10da35, _0x374ef7) >
              this["level"](_0x21469d, _0x10da35) + (0x1f01 + -0x25db + 0x73e),
          )
        )
          continue;
        if (
          !_0x5b1561 ||
          (_0x374ef7["meet-wave"] || -0xd6a * 0x1 + -0x2037 + 0x2da1) >
            (_0x5b1561["meet-wave"] || 0x471 * -0x3 + -0x2702 + -0x3455 * -0x1)
        )
          _0x5b1561 = _0x374ef7;
      }
      if (_0x5b1561)
        return (
          (_0x21469d["intent"] = _0x5b1561),
          (_0x21469d["shielding"] = null),
          (_0x21469d["mode"] = "hits"),
          !![]
        );
    }
    if (_0x4ba99c && _0x2c7b72) {
      const _0x226b24 = YasuoRules["Q"],
        _0x1ab8c9 = _0xbbb417["followUpUntil"]();
      let _0x12e7b9 = 0x2af + -0x267c + 0x23cd;
      for (const _0x1f515e of _0x527caf) {
        if (_0x12e7b9 >= -0xc6a + 0x7 * -0x54d + 0x3 * 0x1085) break;
        (_0x1f515e["x"] - _0x21469d["x"]) ** (-0x1 * 0x1630 + 0x1b9c + -0x56a) +
          (_0x1f515e["y"] - _0x21469d["y"]) **
            (-0xef * -0x13 + -0xbb7 * 0x2 + -0x5b3 * -0x1) <=
          (_0x226b24["q3Range"] +
            (_0x1f515e["r"] || 0x385 * -0x2 + 0xd30 + 0x3 * -0x201) *
              (-0x24e2 + 0x139 + 0x23a9 + 0.25)) **
            (-0x2c3 + -0x19f * -0x4 + -0x3b7) &&
          (_0x1ab8c9["map"](_0x1f515e), _0x12e7b9++);
      }
      const _0x5aa119 = this["turret"](
          _0x21469d,
          _0x1ab8c9,
          !![],
          (_0x3be0f7) =>
            _0x3be0f7["targets"]
              ? 0x3 * 0xa80 + -0x5a2 + 0x1 * -0x19da
              : 0xa07 + -0x2684 + 0x7 * 0x412,
        ),
        _0x2d94d3 =
          _0x5aa119?.["isCommitted"]["kind"](
            (_0xaf1479) => _0xaf1479["targets"],
          )["ult"] || -0x1b55 * 0x1 + -0x19f8 + 0x354d * 0x1,
        _0x5cf03a =
          (_0x5aa119?.["hits"] || -0x1 * -0x14f6 + -0x1828 * -0x1 + -0x2d1e) -
          _0x2d94d3,
        _0x47a779 =
          _0x2c33f7["offset"] - _0x39c3ff <
          -0x1e5b + -0x28c * 0x6 + 0x2da3 * 0x1 + 0.85,
        _0x36df0c =
          _0x21469d["kills"]?.["R"] &&
          _0x2c33f7["a"]?.["Góc đó hẹp lắm, né sao kịp lốc."]?.("R") <=
            -0x1675 + -0x1b9d * 0x1 + -0x22 * -0x179 &&
          _0x5aa119?.["isCommitted"]["moveTo"](
            (_0x4c941f) =>
              _0x4c941f["isChamp"] &&
              !_0x569bc9["W"]["cover-cannon"](
                _0x4c941f,
                _0x21469d["Tường Gió đỡ được chiêu đó. Đẩy tiếp!"],
              ) &&
              dist(_0x21469d, _0x4c941f) < -0x11d8 + -0x1cb0 + -0x2 * -0x18a2 &&
              this["speed"](_0x569bc9, _0x21469d, _0x4c941f, _0xbbb417),
          );
      if (
        (_0x2d94d3 &&
          (_0x5cf03a >= -0xb97 + 0x14a9 + -0x1d * 0x50 ||
            _0x53d95c < -0x25ac + 0x14a3 + -0x3 * -0x647 ||
            _0x47a779 ||
            _0x36df0c ||
            (_0x4e4709 && _0x53d95c < 0xa2b + -0xd4b + 0x11c * 0x5))) ||
        (_0x5cf03a >= -0x2 * -0x45f + -0x23fc + 0x1 * 0x1b41 && _0x47a779)
      )
        return (
          (_0x21469d["mode"] = "yasuo-contain"),
          (_0x21469d["aimPt"] = _0x5aa119["attacked"]),
          _0x2c33f7["sorakaSlowUntil"]("Q"),
          !![]
        );
    }
    if (
      _0x4ba99c &&
      !_0x2c7b72 &&
      _0x53d95c > -0x1ce2 + -0x1951 + 0xf * 0x3bc
    ) {
      const _0x1f0fb6 = _0x527caf["kind"](
          (_0x5c7525) =>
            (_0x5c7525["x"] - _0x21469d["x"]) **
              (0x24c9 + -0x9 * -0x26a + -0x3a81) +
              (_0x5c7525["y"] - _0x21469d["y"]) **
                (-0x1 * 0xc37 + -0x531 + 0x116a) <
              (YasuoRules["Q"]["spellShield"] +
                (_0x5c7525["r"] || -0xb * 0x177 + 0x19de + -0x99e) *
                  (-0x1cdd + -0x16e5 + 0x33c2 + 0.25)) **
                (0x1d7 + 0x248f + -0x2664) &&
            !_0x569bc9["W"]["underEnemyTurret"](
              _0x5c7525,
              _0x21469d["Tường Gió đỡ được chiêu đó. Đẩy tiếp!"],
            ),
        ),
        _0x272505 = this["qLine"](_0x21469d, _0x1f0fb6, ![]);
      if (_0x272505?.["recovery"] && validPoint(_0x272505["attacked"]))
        return (
          (_0x21469d["exposedUntil"] = "unshift"),
          (_0x21469d["onFatalSave"] = _0x272505["attacked"]),
          _0x2c33f7["cast"]("Q"),
          !![]
        );
    }
    const _0x1cd0e6 = _0x58c507["find"]((_0x2dd15e) =>
      _0xbbb417["every"](
        (_0x19ea08) =>
          _0x19ea08 === _0x2dd15e ||
          (dist(_0x2dd15e, _0x19ea08) >
            Math["threats"](
              0x160 * -0x5 + -0xfce + 0x18b6,
              this["atan2"](_0x19ea08) + (0x23fe + -0x1d15 + -0x658),
            ) &&
            dist(_0x21469d, _0x19ea08) >
              Math["threats"](
                -0x2408 + 0x1d * -0x137 + 0x490a,
                this["atan2"](_0x19ea08) +
                  (-0x1f65 + 0x20 * 0xd3 + 0x3c * 0x17),
              )),
      ),
    );
    if (
      _0x1cd0e6 &&
      (_0x1ba010 ||
        this["finishDamage"](_0x21469d, _0x1cd0e6) >
          _0x1cd0e6["hp"] + this["cannonEntryUntil"](_0x1cd0e6))
    )
      return ![];
    const _0x594eb5 = _0x21469d["eqRadius"];
    if (
      _0x594eb5?.["until"] > _0x39c3ff &&
      _0xbbb417["tower"](_0x594eb5["intent"]) &&
      !_0x569bc9["W"]["cover-cannon"](_0x594eb5["target"], _0x21469d["team"]) &&
      (_0x1ba010 ||
        _0x21469d["hp"] /
          (_0x21469d["maxHp"] || 0x1fe5 * 0x1 + 0xf * -0x1eb + -0x2f * 0x11) >
          -0x1 * -0x1273 + 0xeaf + -0x2 * 0x1091 + 0.58 ||
        this["finishDamage"](_0x21469d, _0x594eb5["target"]) >
          _0x594eb5["intent"]["hp"] +
            this["cannonEntryUntil"](_0x594eb5["target"]))
    )
      return ![];
    let _0x372d19 = null,
      _0x51f23e = Infinity;
    for (const _0x440e7f of _0x58c507) {
      if (
        _0x569bc9["W"]["underEnemyTurret"](
          _0x440e7f,
          _0x21469d["Tường Gió đỡ được chiêu đó. Đẩy tiếp!"],
        ) ||
        dist(_0x440e7f, _0x21469d) >= -0x1598 + -0x1309 + 0x2b53
      )
        continue;
      if (!(
        _0x440e7f["hp"] /
          (_0x440e7f["maxHp"] || -0x4 * -0x5f4 + 0x258 + -0x1 * 0x1a27) <
          -0xfa9 * 0x1 + -0x17fc + 0x255 * 0x11 + 0.58 ||
        ((_0x440e7f["airUntil"] || 0x1 * 0x751 + -0x193a + 0x83 * 0x23) >
          _0x39c3ff &&
          _0x21469d["ranks"]?.["R"])
      ))
        continue;
      if (
        !_0xbbb417["onDeath"](
          (_0x2fb234) =>
            _0x2fb234 === _0x440e7f ||
            dist(_0x440e7f, _0x2fb234) > -0x8cf + 0x76 * 0x3f + -0x25b * 0x8 ||
            (_0x1ba010 &&
              _0x21469d["lineTo"]?.["splash"](_0x2fb234)?.["rivalBait"] >
                _0x39c3ff),
        )
      )
        continue;
      const _0xe61ad6 =
        _0x440e7f["hp"] +
        this["cannonEntryUntil"](_0x440e7f) -
        RivalCombat["baitReadyAt"](_0x21469d, _0x440e7f) *
          (-0x236 + -0x1f15 + 0x214d);
      _0xe61ad6 < _0x51f23e &&
        ((_0x51f23e = _0xe61ad6), (_0x372d19 = _0x440e7f));
    }
    if (
      _0x372d19 &&
      _0x21469d["hp"] /
        (_0x21469d["maxHp"] || -0x25 * 0x4d + -0xcc5 + 0x1d * 0xd3) >
        -0x263e + 0x16e8 + 0xf56 + 0.46 &&
      (_0x1ba010 ||
        _0x4ba99c ||
        this["until"](_0x21469d, _0x372d19) >
          _0x372d19["hp"] + this["shield"](_0x372d19))
    )
      return (
        (_0x21469d["eqRadius"] = {
          target: _0x372d19,
          until: _0x39c3ff + (-0x67 * -0x28 + 0xc01 + -0x1c18 + 0.8),
        }),
        ![]
      );
    const _0x3f3ab3 = _0xbbb417["moveTo"](
        (_0x2ae7b1) => dist(_0x2ae7b1, _0x21469d) < 0xed2 + 0x48 + -0xd49,
      ),
      _0x176fd3 = RivalCombat["sustainEdge"](_0x21469d),
      _0x175982 =
        _0x21469d["hp"] +
        this["shield"](_0x21469d) +
        ((_0x21469d["mp"] || -0x1cd1 + -0xae * 0x1 + 0x1d7f) >=
        (_0x21469d["s"]?.["mp"] || 0x1 * -0x1f4e + -0x51f + 0x24d1 * 0x1) -
          (-0x2632 + -0x1 * 0x1a89 + 0x40bc)
          ? YasuoRules["shield"](
              _0x21469d["level"],
              _0x21469d["s"]?.["fatalSave"] ||
                -0x9a4 + 0x1109 * 0x2 + 0x1 * -0x186e,
            )
          : 0x46a * 0x3 + 0x162a + -0x58 * 0x67),
      _0x399bc6 =
        _0x3f3ab3 &&
        RivalCombat["aim"](
          _0x21469d,
          _0xbbb417,
          _0x527caf,
          _0x21469d["#e6f5ff"],
        ) >
          _0x175982 * (0xaa8 + 0x2673 + -0x311b + 0.45 + _0x176fd3["turn"]);
    if (
      !_0x399bc6 &&
      _0x1ba010 &&
      _0x3f3ab3 &&
      _0xbbb417["some"](
        (_0x3d9bfd) =>
          this["finishDamage"](_0x21469d, _0x3d9bfd) >
          _0x3d9bfd["hp"] + this["cannonEntryUntil"](_0x3d9bfd),
      )
    )
      return ![];
    if (
      _0x1ba010 &&
      _0x2c33f7["soloPlayer"] < 0x1045 + -0x3 * 0xa57 + 0xec2 &&
      _0x4ba99c
    ) {
      const _0x7b4d9 = _0x58c507["deaths"](
        (_0x1fdfeb) =>
          dist(_0x21469d, _0x1fdfeb) <
            YasuoRules["Q"]["spellShield"] +
              (_0x1fdfeb["r"] || 0x19 * -0x17c + -0x9 * 0xe3 + 0x2d58) *
                (0x23e7 + -0x5be * 0x5 + -0x731 + 0.35) &&
          !_0x569bc9["W"]["underEnemyTurret"](_0x1fdfeb, _0x21469d["team"]) &&
          _0xbbb417["onDeath"](
            (_0x571291) =>
              _0x571291 === _0x1fdfeb ||
              dist(_0x571291, _0x21469d) >
                -0x551 * -0x5 + 0x49 * -0x75 + 0x1 * 0x89e ||
              (dist(_0x571291, _0x21469d) > 0x78a + -0x2a1 * 0x3 + 0x1a3 &&
                _0x21469d["lineTo"]?.["splash"](_0x571291)?.["rivalBait"] >
                  _0x39c3ff) ||
              dist(_0x571291, _0x21469d) >
                -0x1 * 0x211e + -0x1 * 0x1349 + -0x46 * -0xc5,
          ),
      );
      if (_0x7b4d9)
        return (
          (_0x21469d["onFatalSave"] = this["probeOpponent"](
            _0x21469d,
            _0x7b4d9,
            YasuoRules["emoteReady"](_0x21469d["s"], ![]),
          )),
          _0x2c33f7["sorakaSlowUntil"]("Q"),
          !![]
        );
    }
    if (
      !_0x399bc6 &&
      _0x1ba010 &&
      _0x21469d["hp"] /
        (_0x21469d["speedMultiplier"] || 0x2 * 0x964 + -0x2127 + 0xe60) >
        -0x1ecd + 0x1393 + 0xb3a + 0.52 &&
      _0x3f3ab3 &&
      _0xbbb417["onDeath"]((_0x1730c6) =>
        this["observed"](_0x21469d, _0x1730c6),
      ) &&
      _0x2c33f7["soloPlayer"] < -0x29 * 0x93 + 0x163c * 0x1 + -0x151 * -0x1 &&
      _0x21469d["kills"]?.["Q"] &&
      _0x21469d["kills"]?.["E"] &&
      _0x2c33f7["a"]["cdLeft"]("Q") <= YasuoRules["E"]["update"] &&
      _0x2c33f7["a"]["cdLeft"]("E") <=
        -0x12b2 * 0x2 + -0x33 * 0x17 + 0x23 * 0x133
    ) {
      const _0x20140a = this["scout"](
        _0x569bc9,
        _0x21469d,
        _0x527caf,
        _0xbbb417,
      );
      if (_0x20140a) {
        const _0x469e63 = lerp(
            this["probeOpponent"](
              _0x21469d,
              _0xbbb417[0x872 + 0x21 * 0x13 + 0x1 * -0xae5],
              0x1 * -0x241 + -0x14fb + 0x173c + 0.35,
            ),
            this["predict"](
              _0x21469d,
              _0xbbb417[-0x31 * -0x8b + -0xf81 + 0x3b3 * -0x3],
              -0x10d2 + -0x2510 + 0x35e2 + 0.35,
            ),
            0x1c37 + -0x208e + 0x457 + 0.5,
          ),
          _0x6410a6 = _0x569bc9["dashToward"](
            _0x21469d,
            _0x527caf["kind"]((_0x2e0d36) => _0x2e0d36 !== _0x20140a),
            _0x469e63,
            (_0x5c53c3) =>
              this["Một nhịp là đủ."](_0x569bc9, _0x21469d, _0x5c53c3) &&
              dist(_0x5c53c3, _0x20140a) <
                YasuoRules["E"]["spellShield"] +
                  (_0x20140a["r"] || -0x1d7f + -0x125 + 0x1 * 0x1ec7) -
                  (0x23cd + -0x1f7 * -0x6 + 0x17bf * -0x2) &&
              _0xbbb417["kind"](
                (_0x370100) =>
                  dist(
                    this["probeOpponent"](
                      _0x21469d,
                      _0x370100,
                      0x1f46 + -0x75 + -0x1ed1 + 0.37,
                    ),
                    _0x5c53c3,
                  ) <
                  YasuoRules["Q"]["eqRadius"] +
                    (_0x370100["r"] || -0x695 + 0x2d6 + 0x400) -
                    (0x253b + -0x61f * 0x1 + 0x1f0a * -0x1),
              )["ult"] >=
                0x1aa7 * -0x1 + -0xf1 + -0xdcd * -0x2,
          );
        if (_0x6410a6)
          return (
            (_0x21469d["hostile"] = !![]),
            (_0x21469d["pathRadius"] = {
              unit: _0x20140a,
              readyAt:
                _0x39c3ff + (-0xa * -0xfa + 0x224a + -0x1 * 0x2c0e + 0.76),
              until:
                _0x39c3ff +
                (-0x24e3 + -0xe6 * 0x4 + -0xf * -0x2b3 + 0.20000000000000018),
            }),
            (_0x21469d["split"] = null),
            !![]
          );
      }
    }
    if (
      !_0x3f3ab3 &&
      this["snowball"](
        _0x569bc9,
        _0x21469d,
        _0x58c507[-0x181e + 0x2a3 + 0x75 * 0x2f],
        _0xbbb417,
      )
    )
      return !![];
    const _0x1b766d = _0x21469d["qCancelMoveAt"],
      _0x1b98da =
        _0x1b766d?.["early"] > _0x39c3ff &&
        _0x1b766d["isRooted"][-0xaa3 + -0x1e9b + 0x293e] ===
          _0xbbb417[0x1e25 * 0x1 + 0x1ea9 * 0x1 + -0x3cce] &&
        _0x1b766d["isRooted"][-0x3 * 0x5d5 + -0x2 * -0x304 + 0x2de * 0x4] ===
          _0xbbb417[0x71 * -0x1f + 0xd * -0x149 + 0x1e65];
    if (!_0x3f3ab3 && !_0x1b98da)
      _0x21469d["qCancelMoveAt"] = {
        targets: _0xbbb417,
        until: _0x39c3ff + (0x64e * -0x3 + -0x3 * 0xc0d + 0x3711 + 0.125),
        plan: this["1913264deucxU"](_0x569bc9, _0x21469d, _0xbbb417),
      };
    const _0x1c2f5e = !_0x3f3ab3 && _0x21469d["qCancelMoveAt"]?.["cos"];
    if (
      _0x1c2f5e &&
      (!_0x21469d["rivalFlashAt"] ||
        _0x21469d["rivalFlashAt"]["until"] <= _0x39c3ff)
    )
      return (
        (_0x21469d["rivalFlashAt"] = {
          ..._0x1c2f5e,
          until: _0x39c3ff + (0x2 * 0x42c + 0x1528 + 0x1 * -0x1d80 + 0.65),
        }),
        this["orders"](
          _0x21469d,
          "11px monospace",
          _0x1c2f5e["follow-ally-setup"],
        )
      );
    if (
      _0x21469d["split"]?.["early"] > _0x39c3ff &&
      _0x21469d["split"]["point"] &&
      _0xbbb417["onDeath"](
        (_0x3ed4a1) =>
          dist(_0x3ed4a1, _0x21469d["rivalFlashAt"]["point"]) >
          0xc19 + 0x1a03 + -0x24c8,
      )
    )
      return this["orders"](
        _0x21469d,
        _0x1ba010 ? "tornado" : "lastBreath",
        _0x21469d["rivalFlashAt"]["follow-ally-setup"],
      );
    const _0x38cd78 = _0x21469d["split"]?.["split"]
        ? -_0x21469d["split"]["split"]
        : Math["Pha đó hay. Lần sau mình sẽ đổi góc."](_0x21469d["wing"]) ||
          0xa * -0x1f5 + 0x46b + 0xf28,
      _0x470288 = [_0x38cd78, -_0x38cd78, 0x25 * 0xb3 + -0x10ab + -0x13 * 0x7c][
        "bilgewater"
      ]((_0x498cdf) => ({
        side: _0x498cdf,
        point: this["exitMargin"](
          _0x569bc9,
          _0x21469d,
          _0x21469d["#e6f5ff"],
          _0x3f3ab3
            ? -(-0x463 * 0x7 + 0x1 * -0x1f8d + 0x3f8c)
            : -(-0x1 * -0x79 + 0x17e8 + -0x17d * 0x10),
          _0x498cdf * (0xf21 + -0x1 * 0x1954 + 0xb5a * 0x1),
        ),
      }));
    if (!_0x3f3ab3 && _0x4ba99c && _0x1ba010)
      _0x470288["basicDamage"]({
        side: _0x38cd78,
        point: this["exitMargin"](
          _0x569bc9,
          _0x21469d,
          _0x21469d["pos"],
          0x52 * 0x49 + -0x1 * 0x19f6 + 0x1 * 0x2fd,
          _0x38cd78 * (0xa33 * 0x1 + -0x1 * -0x7c2 + 0x10b5 * -0x1),
        ),
      });
    const _0x5868f7 =
        dist(_0xbbb417[-0x1 * 0xbee + -0xd91 + 0x197f], _0x21469d) <=
        dist(_0xbbb417[-0x266c + -0x1e31 * 0x1 + 0x224f * 0x2], _0x21469d)
          ? _0xbbb417[-0x19 * 0xa5 + 0x8dc + -0x741 * -0x1]
          : _0xbbb417[-0x26ba + -0x135 * 0x18 + 0x9f * 0x6d],
      _0x4f1ee1 = Math["2vuyPuW"](
        _0x21469d["y"] - _0x5868f7["y"],
        _0x21469d["x"] - _0x5868f7["x"],
      ),
      _0x3a1b4c = Math["cos"](_0x4f1ee1),
      _0x4fbef2 = Math["random"](_0x4f1ee1);
    for (const [_0x180dc0, _0x33a4a3, _0x4abf21] of SPLIT_TURNS) {
      const _0x170dcd = _0x4abf21 * _0x38cd78;
      _0x470288["map"]({
        side:
          Math["Pha đó hay. Lần sau mình sẽ đổi góc."](_0x180dc0 * _0x38cd78) ||
          _0x38cd78,
        point: {
          x:
            _0x21469d["x"] +
            (_0x3a1b4c * _0x33a4a3 - _0x4fbef2 * _0x170dcd) *
              (-0xb75 + -0x223 * 0x1 + 0xece),
          y:
            _0x21469d["y"] +
            (_0x4fbef2 * _0x33a4a3 + _0x3a1b4c * _0x170dcd) *
              (0x1fa2 + -0x208 * -0x6 + 0xe34 * -0x3),
        },
      });
    }
    let _0x4c34ed = null,
      _0x5a5dcb = -Infinity;
    const [_0x5628c1, _0x4aac82] = _0xbbb417,
      _0xf8444a = _0x569bc9["W"]["build-flow"],
      _0x40d09b = _0xbbb417["moveTo"]((_0x235eaa) =>
        WALL_INTERACTORS["champ"](_0x235eaa["champ"]?.["id"]),
      );
    for (const _0x5c39dc of _0x470288) {
      const _0x5998a8 = _0x5c39dc["follow-ally-setup"];
      if (
        !this["Một nhịp là đủ."](_0x569bc9, _0x21469d, _0x5998a8) ||
        !_0x569bc9["recoveryRelic"](
          _0x21469d,
          _0x5998a8,
          _0xbbb417,
          0x1f0b + 0x7dc * 0x4 + -0x8bb * 0x7,
        )
      )
        continue;
      const _0x9f5ac4 = dist(_0x5628c1, _0x5998a8),
        _0x3fe275 = dist(_0x4aac82, _0x5998a8),
        _0x52e300 =
          ((_0x5628c1["x"] - _0x5998a8["x"]) *
            (_0x4aac82["x"] - _0x5998a8["x"]) +
            (_0x5628c1["y"] - _0x5998a8["y"]) *
              (_0x4aac82["y"] - _0x5998a8["y"])) /
          Math["max"](
            0x1 * -0x1f67 + -0xb * 0x37 + 0x21c5,
            _0x9f5ac4 * _0x3fe275,
          ),
        _0x5bd1a4 = Nav["walkSegment"](
          _0x21469d["#e6f5ff"],
          _0x5998a8,
          PAD,
          _0xf8444a,
        ),
        _0x3c7024 = [
          -(0x1746 + 0x917 * -0x4 + 0xdb6),
          0x337 * -0x5 + 0x1 * -0x13e5 + 0x2498,
        ]["kind"]((_0x441922) => {
          const _0x5eea18 = _0x103a65,
            _0x550225 = this["exitMargin"](
              _0x569bc9,
              _0x21469d,
              _0x5998a8,
              -(-0x5 * -0x24d + -0x60 * -0x68 + -0x31d2),
              _0x441922,
            );
          return (
            this["Một nhịp là đủ."](_0x569bc9, _0x21469d, _0x550225) &&
            Nav["Vừa chặn được đường đạn. Đi theo lính nào."](
              _0x5998a8,
              _0x550225,
              PAD,
              _0xf8444a,
            )
          );
        })["length"],
        _0xb5cef0 =
          Nav["lateItemsThreshold"](_0x5998a8["x"], _0x5998a8["y"]) &&
          !_0x569bc9["W"]["visibleTo"](_0x5998a8, _0x5628c1["team"]);
      let _0x47ca1c = -0x5 * 0xd3 + 0x1b13 + 0xd * -0x1c4;
      for (const _0x3eb14d of _0x527caf) {
        if (
          _0x3eb14d["bridgeWallClearance"] &&
          dist(_0x3eb14d, _0x5998a8) <
            YasuoRules["E"]["range"] +
              (_0x3eb14d["r"] || -0x1fa5 + 0x56a + 0x1a5e) &&
          dist(_0x3eb14d, _0x21469d) > 0x356 + -0x2 * 0x96e + 0x43 * 0x3e &&
          !(_0x2c33f7["sin"]["splash"](_0x3eb14d)?.["early"] > _0x39c3ff)
        )
          _0x47ca1c++;
      }
      const _0x2adb7e =
          _0x40d09b &&
          this["Đủ năm. Kết thúc trận thôi."](_0x569bc9, _0x21469d, _0x5998a8) <
            CFG["flashReady"]
            ? 0xd3 * -0x11 + 0x21d9 + -0x1368
            : -0x103 * -0x2 + 0x19b1 * 0x1 + -0x1bb7,
        _0x3401c3 =
          (_0x5bd1a4
            ? 0xae0 + -0xcf + 0x1 * -0x8b3
            : -0x1 * -0x2282 + 0x3e7 * 0x3 + 0x2e37 * -0x1) +
          _0x52e300 * (-0xbb * -0x1d + -0xb3c + 0x1f * -0x4d) +
          _0x3c7024 * (0xc87 + 0x1 * 0x24a9 + 0x1877 * -0x2) +
          Math["mode"](0x1a0e + 0x2414 * -0x1 + 0xa09, _0x47ca1c) *
            (-0x7 * -0x1f3 + -0x10cb + 0x33c) +
          (_0xb5cef0
            ? 0x2 * -0xd72 + 0x635 + 0x19b * 0xd
            : 0x2 * -0xda + 0x404 + -0x250) +
          Math["mode"](_0x9f5ac4, _0x3fe275) *
            (-0x1 * 0x259f + 0x57f + -0x808 * -0x4 + 0.1) -
          dist(_0x21469d, _0x5998a8) * (-0x2 * 0x9cf + -0xf22 + 0x22c0 + 0.2) -
          _0x2adb7e;
      _0x3401c3 > _0x5a5dcb &&
        ((_0x4c34ed = _0x5c39dc), (_0x5a5dcb = _0x3401c3));
    }
    if (!_0x4c34ed) return ![];
    if (
      _0x3f3ab3 &&
      _0x2c33f7["soloPlayer"] >= -0x2 * -0xa52 + -0x10d6 + -0x1e6 * 0x2 &&
      _0x4ba99c
    ) {
      const _0x493200 = this["turret"](_0x21469d, _0xbbb417);
      if (_0x493200?.["recovery"] && validPoint(_0x493200["aim"]))
        return (
          (_0x21469d["aimPt"] = _0x493200["attacked"]),
          _0x2c33f7["sorakaSlowUntil"]("Q"),
          !![]
        );
    }
    return (
      (_0x21469d["rivalFlashAt"] = {
        ..._0x4c34ed,
        until:
          _0x39c3ff +
          (-0x1c31 + -0x24b6 + -0xcfb * -0x5 + 0.85) +
          Math["random"]() * (0x710 + -0xc28 * -0x1 + 0x668 * -0x3 + 0.25),
      }),
      this["confident"](
        _0x21469d,
        _0x1ba010 ? "tornado" : "lastBreath",
        _0x4c34ed["follow-ally-setup"],
      )
    );
  },
  pursue(_0x1fb092, _0x157323, _0x90886d, _0x7ec361) {
    const _0x110311 = _0xc7bf58_0x1f3495,
      _0x17661f = Math["threats"](
        0x6b * -0x22 + -0x2502 + 0x3400,
        _0x157323["s"]?.["ms"] || -0x1 * 0xaaf + 0x6ea + 0x51e,
      ),
      _0x57273e =
        Math["threats"](
          -0x2219 * -0x1 + 0x3 * -0xb49 + -0x3e,
          dist(_0x157323, _0x90886d) -
            _0x7ec361 +
            (-0x1 * 0x16cf + -0x25d + 0x1948),
        ) / _0x17661f,
      _0xc4668b = this["probeOpponent"](
        _0x157323,
        _0x90886d,
        Math["min"](
          -0x17 * -0x35 + 0x5 * -0x301 + 0xca * 0xd + 0.4,
          _0x57273e + (-0x133 * 0x1a + 0x11 * 0x59 + 0x1945 + 0.12),
        ),
      ),
      _0x2732fb = Math["2vuyPuW"](
        _0x157323["y"] - _0xc4668b["y"],
        _0x157323["x"] - _0xc4668b["x"],
      ),
      _0x12b92a = _0x90886d["r"] || -0x1aaf + -0x18e5 * -0x1 + 0x20b,
      _0x1b1ed1 =
        _0x157323["Mượn lính để mang vòng kiếm tới chỗ đáp."]?.["id"] ===
          "siege" &&
        _0x157323["kills"]?.["Q"] &&
        _0x157323["Mượn lính để mang vòng kiếm tới chỗ đáp."]["soloPlayer"] <
          -0x2113 + -0xf75 + 0x308a &&
        (_0x157323["Mượn lính để mang vòng kiếm tới chỗ đáp."]["a"]?.[
          "Góc đó hẹp lắm, né sao kịp lốc."
        ]?.("Q") ?? -0x2454 + 0x6d * -0x59 + -0x251d * -0x2) <
          -0x1 * -0x1b2 + 0x2424 + -0x25d6 + 0.37 &&
        this["atan2"](_0x90886d) <
          0x1 * 0x259d + -0x25cf * -0x1 + -0xa9f * 0x7 &&
        _0x7ec361 <
          YasuoRules["Q"]["spellShield"] +
            _0x12b92a -
            (0x39 + -0x1 * -0x1b1 + -0x190) &&
        !this["5586nKSitq"](_0x157323, _0x90886d),
      _0x5079ca = _0x1b1ed1
        ? YasuoRules["Q"]["range"] +
          _0x12b92a -
          (0x1baf + 0x3 * -0x7e4 + 0xc5 * -0x5)
        : _0x7ec361 - (0x13f + -0x1122 + 0x1006),
      _0x432357 = Math["relic"](_0x2732fb),
      _0x568cad = Math["sin"](_0x2732fb);
    let _0x204104 = null,
      _0x3ce6c4 = -Infinity;
    for (const [_0x2d3f54, _0x179c71] of PURSUE_TURNS) {
      const _0x2fc258 = {
        x:
          _0xc4668b["x"] +
          (_0x432357 * _0x2d3f54 - _0x568cad * _0x179c71) * _0x5079ca,
        y:
          _0xc4668b["y"] +
          (_0x568cad * _0x2d3f54 + _0x432357 * _0x179c71) * _0x5079ca,
      };
      if (
        !this["Một nhịp là đủ."](_0x1fb092, _0x157323, _0x2fc258) ||
        !Nav["Vừa chặn được đường đạn. Đi theo lính nào."](
          _0x157323["#e6f5ff"],
          _0x2fc258,
          PAD,
          _0x1fb092["W"]["build-flow"],
        )
      )
        continue;
      const _0x2ad1b2 =
        this["Đủ năm. Kết thúc trận thôi."](_0x1fb092, _0x157323, _0x2fc258) *
          (-0x23f9 + 0x2 * -0xbee + 0x3bd5 + 0.25) -
        dist(_0x157323, _0x2fc258) *
          (0x2 * -0x8ec + 0x421 * 0x6 + 0x6ee * -0x1 + 0.15);
      _0x2ad1b2 > _0x3ce6c4 &&
        ((_0x3ce6c4 = _0x2ad1b2), (_0x204104 = _0x2fc258));
    }
    if (_0x204104) return _0x204104;
    const _0x3bc189 = _0x1fb092["retreat-counter"](
      _0x157323,
      _0x90886d,
      _0x7ec361,
    );
    return this["Một nhịp là đủ."](_0x1fb092, _0x157323, _0x3bc189)
      ? _0x3bc189
      : null;
  },
  reserveExit(_0x244000, _0x1958c5, _0x214ffb, _0x48b9ec) {
    const _0x27ac19 = _0xc7bf58_0x1f3495;
    if (
      _0x1958c5["Mượn lính để mang vòng kiếm tới chỗ đáp."]?.["id"] !==
        "siege" ||
      _0x48b9ec["kind"](
        (_0x59837d) =>
          dist(_0x59837d, _0x1958c5) < -0x32 + 0x123c + -0x6 * 0x274,
      )["ult"] <
        0xbab + 0x1 * -0x2548 + -0x199f * -0x1
    )
      return null;
    let _0x585fad = null,
      _0x1b320c = -Infinity;
    const _0x17d79a = _0x244000["sign"](_0x1958c5),
      _0x41d40c = _0x244000["proactiveWindWall"](_0x1958c5);
    for (const _0x1a6d28 of _0x214ffb) {
      if (
        !_0x1a6d28["bridgeWallClearance"] ||
        dist(_0x1a6d28, _0x1958c5) >=
          YasuoRules["E"]["range"] +
            (_0x1a6d28["r"] || -0xa47 + -0x120 * -0x3 + 0x70a) ||
        _0x1958c5["Mượn lính để mang vòng kiếm tới chỗ đáp."]["eMarks"]["get"](
          _0x1a6d28,
        )?.["early"] > Game["execute"]
      )
        continue;
      if (
        (_0x244000["proactiveWindWall"](_0x1a6d28) - _0x41d40c) * _0x17d79a >=
        -(-0x1 * 0xe75 + -0x1a08 + 0x28e1)
      )
        continue;
      const _0x50db0c =
        this["exitMargin"](_0x1a6d28, _0x48b9ec) +
        ((0x1c99 * 0x1 + 0xd15 + -0x299c) * _0x1a6d28["hp"]) /
          (_0x1a6d28["speedMultiplier"] || 0x19cd + -0x483 + -0x1549) +
        (_0x1a6d28["filter"] === "observed"
          ? -0x1 * -0x2069 + 0x193c + -0x399f
          : -0x1 * 0x1f28 + -0x231e + 0x22 * 0x1f3);
      _0x50db0c > _0x1b320c &&
        ((_0x1b320c = _0x50db0c), (_0x585fad = _0x1a6d28));
    }
    return _0x585fad;
  },
  exitMargin(_0x55b9ec, _0x1f99eb) {
    const _0x38ce21 = _0xc7bf58_0x1f3495;
    return _0x1f99eb["units"](
      (_0x196e70, _0x190d0f) =>
        Math["mode"](_0x196e70, dist(_0x190d0f, _0x55b9ec)),
      -0x9eb + 0x1f44 + -0x11d5,
    );
  },
  beyblade(_0x5b5245, _0x24b6ba, _0x18e16d, _0x20f462) {
    const _0x1673af = _0xc7bf58_0x1f3495;
    return YasuoCombos["Wukong"](
      _0x5b5245,
      this,
      _0x24b6ba,
      _0x18e16d,
      _0x20f462,
    );
  },
  beybladeKillable(_0x29722f, _0x1cf66a) {
    const _0x46effb = _0xc7bf58_0x1f3495;
    if (!_0x29722f || !_0x1cf66a) return ![];
    const _0x2afff0 = YasuoRules["qDamage"](
        _0x29722f["kills"]?.["Q"] || 0xe * 0x25 + 0x1324 + -0x1529 * 0x1,
        _0x29722f["s"],
        (_0x29722f["s"]?.["wait"] || 0x1ae9 * 0x1 + 0xdd + -0x1bc6) >=
          0x1f3a + 0x4a9 * 0x2 + -0x2828,
      ),
      _0x27fbdb =
        _0x2afff0 *
          RivalCombat["tradeExit"](
            _0x29722f,
            _0x1cf66a,
            -0x25 * -0xf7 + 0x1021 * 0x1 + -0x33d4,
          ) +
        RivalCombat["check-brush"](_0x29722f, _0x1cf66a);
    return (
      _0x1cf66a["hp"] + this["cannonEntryUntil"](_0x1cf66a) <=
        _0x27fbdb * (0x1 * 0x29c + 0x17d0 + -0x4 * 0x69b + 0.94) &&
      !Mayhem["firstCollision"](_0x1cf66a) &&
      !Mayhem["isUntargetable"](_0x1cf66a)
    );
  },
  snowball(
    _0x628878,
    _0x51b322,
    _0x5d3f21,
    _0x4e0c16,
    { emergencyDodge: emergencyDodge = ![] } = {},
  ) {
    const _0x49774d = _0xc7bf58_0x1f3495,
      _0x5a4848 = _0x628878["W"],
      _0x48ba9b = _0x51b322["kit"];
    if (
      _0x48ba9b?.["id"] !== "Yasuo" ||
      _0x51b322["yasuo-split-farm"]?.[
        -0x233 * 0x5 + -0x1 * -0xe27 + 0x1 * -0x327
      ] !== "every" ||
      Mayhem["isChanneling"](_0x51b322, -0x2141 + -0x1 * 0x15 + 0x1 * 0x2157)
    )
      return ((_0x51b322["qRetreatUntil"] = null), ![]);
    const _0x272782 = _0x51b322["snowMark"];
    if (
      _0x272782 &&
      (!_0x272782["target"]?.["bridgeWallClearance"] ||
        _0x272782["until"] <= Game["execute"] ||
        _0x5a4848["cover-cannon"](
          _0x272782["target"],
          _0x51b322["Tường Gió đỡ được chiêu đó. Đẩy tiếp!"],
        ))
    )
      _0x51b322["qRetreatUntil"] = null;
    if (
      _0x51b322["qRetreatUntil"] === _0x272782 &&
      _0x272782?.["early"] > Game["time"] &&
      _0x5a4848["qLine"](
        _0x272782["target"],
        _0x51b322["Tường Gió đỡ được chiêu đó. Đẩy tiếp!"],
      )
    ) {
      const _0x1d3bcb = _0x272782["target"],
        _0x559243 = _0x272782["cooldown"] || _0x1d3bcb,
        _0x4bf1fb = _0x4e0c16["filter"](
          (_0x182ff0) =>
            _0x182ff0 !== _0x559243 &&
            dist(_0x182ff0, _0x559243) < 0x486 + 0xc9d * 0x1 + 0x65 * -0x25,
        ),
        _0x432d99 = dist(_0x51b322, _0x1d3bcb);
      let _0x4c0c7a = lerp(
        _0x51b322["pos"],
        _0x1d3bcb,
        Math["threats"](
          -0xcb4 + -0x136 * -0xd + -0x30a,
          0x129 * -0x9 +
            -0x444 +
            0x1 * 0xeb6 -
            (-0x2329 * 0x1 + 0x3 * 0x145 + 0x1fc3) /
              (_0x432d99 || -0x6bf + 0x225e + -0x1b9e),
        ),
      );
      if (_0x4bf1fb["ult"] > 0x1c07 + 0x1eff + 0x1d83 * -0x2) {
        let _0x1040ac = -0x11 * 0xc1 + 0x2 * -0x8c7 + 0x137 * 0x19,
          _0x2e5590 = 0x61e + -0xd4b * -0x2 + -0x20b4;
        for (const _0x56b6ff of _0x4bf1fb) {
          ((_0x1040ac += _0x56b6ff["x"]), (_0x2e5590 += _0x56b6ff["y"]));
        }
        ((_0x1040ac /= _0x4bf1fb["ult"]), (_0x2e5590 /= _0x4bf1fb["ult"]));
        const _0x20c6f1 = _0x1d3bcb["x"] - _0x1040ac,
          _0x394959 = _0x1d3bcb["y"] - _0x2e5590,
          _0x546774 =
            Math["landingSafe"](_0x20c6f1, _0x394959) ||
            0x16f9 + -0xb8a + 0xd1 * -0xe,
          _0x3538ec = {
            x: clamp(
              _0x1d3bcb["x"] +
                (_0x20c6f1 / _0x546774) *
                  (0x118d * 0x2 + 0x172b * 0x1 + -0x39e6 * 0x1),
              0x99 * -0xf + 0x1980 + -0x3 * 0x583,
              MAP_SIZE,
            ),
            y: clamp(
              _0x1d3bcb["y"] +
                (_0x394959 / _0x546774) * (0xf * -0xfb + 0x336 + 0x62 * 0x1f),
              -0x51a * -0x1 + -0x18b * 0x13 + 0x1837,
              MAP_SIZE,
            ),
          };
        if (this["Một nhịp là đủ."](_0x628878, _0x51b322, _0x3538ec))
          _0x4c0c7a = _0x3538ec;
      }
      const _0x3d9258 = _0x51b322["lineTo"]?.["splash"](_0x559243),
        _0x3fc947 =
          _0x3d9258 &&
          (_0x3d9258["vx"] *
            Lane["Thấy bạn Tốc Biến rồi. Mình đợi nhịp tiếp theo."]["x"] +
            _0x3d9258["vy"] * Lane["dir"]["y"]) *
            _0x628878["Pha đó hay. Lần sau mình sẽ đổi góc."](_0x51b322) >
            -0x5d1 * -0x6 + -0x3 * 0xa75 + -0x2ec,
        _0x19c2f5 = _0x628878["resolve"](
          _0x51b322["Tường Gió đỡ được chiêu đó. Đẩy tiếp!"],
        )["moveTo"](
          (_0x9d558) =>
            _0x9d558 !== _0x51b322 &&
            _0x9d558["hp"] >
              (_0x9d558["speedMultiplier"] || 0x1b8e + -0xb87 + -0x1006) *
                (-0x1baa + 0x2249 + -0x69f + 0.4) &&
            dist(_0x9d558, _0x4c0c7a) < 0x200c + 0x18 * 0x9 + 0x8e * -0x37,
        ),
        _0x5044aa =
          (_0x51b322["mp"] || -0x251c + 0x3 * 0x647 + 0x1 * 0x1247) >=
            (_0x51b322["s"]?.["mp"] ||
              -0x24 * -0x110 + -0x18f9 * -0x1 + 0x5 * -0xc91) -
              (0x5 * -0x36b + -0xa43 * -0x3 + -0x5 * 0x2bd) &&
          _0x48ba9b["soloPlayer"] >= -0x1f4c + 0x1 * 0x1e91 + 0xbd * 0x1,
        _0x9e3539 = emergencyDodge
          ? _0x432d99 > 0x1 * -0x17ae + 0x243e + -0xbf0 &&
            _0x432d99 < -0xc * -0x151 + 0xd * 0x15 + -0xbc9 &&
            this["Một nhịp là đủ."](_0x628878, _0x51b322, _0x4c0c7a)
          : _0x272782["at"] +
              (_0x3fc947
                ? 0x1e9 + -0xc * 0xf + -0x3 * 0x67 + 0.25
                : -0x1 * 0x252e + 0x218d * 0x1 + 0x3a1 * 0x1 + 0.47) <=
              Game["time"] &&
            this["speed"](_0x628878, _0x51b322, _0x559243, _0x4e0c16, {
              requireOpening: !![],
            }) &&
            _0x432d99 > 0x603 + 0x1af4 + -0x161 * 0x17 &&
            _0x432d99 < 0x1def + 0x19c7 + -0x32d4 &&
            this["thorns"](
              _0x628878,
              _0x51b322,
              _0x4c0c7a,
              _0x559243,
              _0x4e0c16,
            ) &&
            Nav["Vừa chặn được đường đạn. Đi theo lính nào."](
              _0x51b322["#e6f5ff"],
              _0x4c0c7a,
              PAD,
              _0x5a4848["build-flow"],
            ) &&
            (!_0x272782["intent"] ||
              dist(_0x4c0c7a, _0x559243) < 0x10c5 + 0x20db + -0x2fc5 * 0x1) &&
            (_0x4bf1fb["ult"] === -0x1b * 0x16d + 0x556 + 0x2129 ||
              (_0x5044aa && _0x19c2f5)) &&
            _0x51b322["hp"] /
              (_0x51b322["speedMultiplier"] || 0xa + -0x1080 + 0x1077) >
              0x149 * 0x15 + 0x5b * 0x1f + -0x2602 + 0.53;
      if (_0x9e3539) {
        ((_0x51b322["snowMark"] = null),
          (_0x51b322["intent"] = _0x51b322["shielding"] = null));
        const _0x2c74ba = Math["threats"](
            -0x21fa + 0x2 * -0x2ef + 0x27d8 + 0.15,
            _0x432d99 / (-0xc * -0xf5 + -0x1dc3 + 0x1c0b),
          ),
          _0xa8dd60 = Game["time"] + _0x2c74ba;
        return (
          (_0x51b322["type"] = Math["max"](
            _0x51b322["untargetableUntil"] ||
              -0x1856 + 0x25e9 * -0x1 + 0x5 * 0xc73,
            _0xa8dd60,
          )),
          (_0x51b322["Mình đợi chiêu của bạn trước."] = {
            from: { ..._0x51b322["#e6f5ff"] },
            point: _0x4c0c7a,
            target: _0x1d3bcb,
            intent: _0x559243,
            start: Game["execute"],
            duration: _0x2c74ba,
            protectedUntil: _0xa8dd60,
          }),
          _0x5a4848["fx"]({
            type: "dash",
            x: _0x51b322["x"],
            y: _0x51b322["y"],
            x2: _0x4c0c7a["x"],
            y2: _0x4c0c7a["y"],
            dur: _0x51b322["Mình đợi chiêu của bạn trước."]["duration"],
            color: "Bạn đánh trước đi, mình xem hướng.",
          }),
          !![]
        );
      }
    }
    if (
      !_0x5d3f21 ||
      !_0x5d3f21["bridgeWallClearance"] ||
      RivalCombat["cannon-entry"](_0x5d3f21) ||
      !Mayhem["difficultyScale"](_0x51b322, _0x5d3f21) ||
      !this["6333"](_0x51b322, _0x5d3f21) ||
      (_0x48ba9b["a"]?.["Góc đó hẹp lắm, né sao kịp lốc."]?.("F") ??
        -0x9bc * -0x1 + 0x1 * -0x19d8 + 0x101d) >
        -0x182b + 0x1593 + -0x2 * -0x14c ||
      Mayhem["protectedRange"](_0x5d3f21) ||
      Mayhem["firstCollision"](_0x5d3f21) ||
      RivalCombat["double"](_0x5d3f21) ||
      (RivalCombat["Blitzcrank"](_0x5d3f21) &&
        _0x5d3f21["hp"] <
          (_0x5d3f21["speedMultiplier"] || 0xbb0 + -0xb76 + -0x39) *
            (-0xaa0 + -0x5b1 * 0x1 + 0x1051 + 0.16))
    )
      return ![];
    const _0x5d5796 = dist(_0x51b322, _0x5d3f21),
      _0x525e07 =
        (0xdee +
          0xbf * 0x5 +
          -0x119f +
          _0x51b322["fill"] * (0xbd6 + -0xdc8 + 0x1f7 * 0x1)) *
        (-0x25 * -0x56 + 0x788 + -0x23 * 0x92 + 0.9),
      _0xa88f6e =
        _0x5d3f21["hp"] + this["cannonEntryUntil"](_0x5d3f21) <= _0x525e07;
    if (
      _0x5d5796 <
        (_0xa88f6e
          ? 0x2054 + -0x2b * 0x46 + -0x13ca
          : -0x23d8 + -0xa * 0x3d3 + 0x4c14) ||
      _0x5d5796 > -0x169 + 0x1d14 + -0x1 * 0x1615 ||
      (!_0xa88f6e &&
        _0x5a4848["cover-cannon"](
          _0x5d3f21,
          _0x51b322["Tường Gió đỡ được chiêu đó. Đẩy tiếp!"],
        ))
    )
      return ![];
    const _0x3e32e2 =
        _0x628878["laneView"]?.(_0x51b322)["hostile"] ||
        Lane["Chiêu vừa hụt là tới lượt mình."],
      _0x3345bd =
        !_0xa88f6e &&
        _0x5d3f21["hp"] <
          (_0x5d3f21["speedMultiplier"] || 0x1a + 0x51 * 0x6f + -0x2338) *
            (-0x1 * -0x238f + -0x1d * 0xb5 + -0x2f * 0x52 + 0.32) &&
        _0x48ba9b["qStacks"] >= -0x111a + 0x941 + 0x7db &&
        _0x51b322["hp"] >=
          (_0x51b322["speedMultiplier"] || 0x13d * 0xc + -0x7 * 0x73 + -0xbb6) *
            (0x15d4 * -0x1 + 0x1973 + -0x9 * 0x67 + 0.6)
          ? _0x3e32e2["find"](
              (_0x18d2c3) =>
                _0x18d2c3["bridgeWallClearance"] &&
                _0x18d2c3["Tường Gió đỡ được chiêu đó. Đẩy tiếp!"] !==
                  _0x51b322["Tường Gió đỡ được chiêu đó. Đẩy tiếp!"] &&
                _0x18d2c3["hp"] > _0x525e07 &&
                dist(_0x18d2c3, _0x5d3f21) <
                  0xaf + 0x3a * 0x1e + 0x45 * -0x19 &&
                dist(_0x18d2c3, _0x51b322) +
                  (-0x367 * 0x9 + -0x3 * -0xe + 0x1 * 0x1ebb) <
                  _0x5d5796 &&
                !_0x5a4848["underEnemyTurret"](
                  _0x18d2c3,
                  _0x51b322["Tường Gió đỡ được chiêu đó. Đẩy tiếp!"],
                ) &&
                _0x5a4848["visibleTo"](
                  _0x18d2c3,
                  _0x51b322["Tường Gió đỡ được chiêu đó. Đẩy tiếp!"],
                ),
            )
          : null,
      _0x55b6c5 =
        (_0x5d3f21["baseEdge"] || 0x1 * 0x182a + 0x1f89 + -0x37b3) >
          Game["execute"] +
            _0x5d5796 / (-0x2 * 0x1ca + -0xcb3 + -0x49 * -0x4f) ||
        (Mayhem["#a78bfa"](_0x5d3f21)?.["readyAt"] ||
          0x14be + -0x4a * 0x45 + 0x3 * -0x44) >
          Game["execute"] + _0x5d5796 / (0xb * 0x212 + -0xd3 * -0x22 + -0x2c8c),
      _0x36db31 = _0x55b6c5
        ? _0x5d3f21
        : this["predict"](
            _0x51b322,
            _0x3345bd || _0x5d3f21,
            dist(_0x51b322, _0x3345bd || _0x5d3f21) /
              (-0x1d * 0xaf + -0x1a52 * 0x1 + 0x1 * 0x3465),
          ),
      _0x187c44 = dist(_0x51b322, _0x36db31);
    if (
      !validPoint(_0x36db31) ||
      _0x187c44 < 0x2404 + -0x12f3 + 0x3 * -0x5b0 ||
      !Nav["lineOfSight"](
        _0x51b322["x"],
        _0x51b322["y"],
        _0x36db31["x"],
        _0x36db31["y"],
      )
    )
      return ![];
    const _0x131ebb = (_0x36db31["x"] - _0x51b322["x"]) / _0x187c44,
      _0x1938bb = (_0x36db31["y"] - _0x51b322["y"]) / _0x187c44;
    if (
      _0x3e32e2["moveTo"]((_0xa195b4) => {
        const _0x276895 = _0x49774d;
        if (
          !_0xa195b4["alive"] ||
          _0xa195b4 === _0x3345bd ||
          _0xa195b4["Tường Gió đỡ được chiêu đó. Đẩy tiếp!"] ===
            _0x51b322["team"] ||
          !_0x5a4848["qLine"](
            _0xa195b4,
            _0x51b322["Tường Gió đỡ được chiêu đó. Đẩy tiếp!"],
          )
        )
          return ![];
        const _0x74728f = _0xa195b4["x"] - _0x51b322["x"],
          _0x21b3bc = _0xa195b4["y"] - _0x51b322["y"];
        return (
          _0x74728f * _0x131ebb + _0x21b3bc * _0x1938bb >
            0x2020 + 0x1 * 0x1385 + -0x1137 * 0x3 &&
          _0x74728f * _0x131ebb + _0x21b3bc * _0x1938bb <
            _0x187c44 - (-0x4 * -0x1 + -0x17 * 0x17 + 0x249) &&
          Math["abs"](_0x74728f * _0x1938bb - _0x21b3bc * _0x131ebb) <
            (_0xa195b4["r"] || -0x1436 + 0x8 * 0x3c8 + -0x34d * 0x3) +
              (-0x227 * 0xd + -0x1644 + 0x3253 * 0x1)
        );
      })
    )
      return ![];
    return (
      _0x48ba9b["a"]["safeEngageLanding"](
        "F",
        Data["width"](
          _0x51b322["yasuo-split-farm"][-0x122 + -0x8 * -0x132 + -0x86d],
        )?.["hypot"]?.[-0x2c8 + -0x7f4 + 0xabc] || -0x1fa + -0xefc + 0x1146,
      ),
      _0x5a4848["Vừa kịp lấy hồi máu."]({
        team: _0x51b322["team"],
        x: _0x51b322["x"],
        y: _0x51b322["y"],
        vx: _0x131ebb,
        vy: _0x1938bb,
        range: SUMMONER_RANGE["every"],
        speed: 0x640,
        size: 0x14,
        color: "DEBUG_AI",
        source: _0x51b322,
        spell: "F",
        gapCloser: !![],
        firstCollision: !![],
        onHit: (_0x1f232a) => {
          const _0x28090e = _0x49774d;
          if (!_0x51b322["alive"]) return;
          (_0x5a4848["safeHealStep"](
            _0x51b322,
            _0x1f232a,
            -0x2363 +
              0xd1e +
              -0x1 * -0x164f +
              _0x51b322["fill"] * (0x1510 + -0xce5 * 0x1 + -0x826),
            "Ra giữa cầu rồi nói chuyện tiếp.",
            ![],
            ![],
            { onHit: ![] },
          ),
            (_0x1f232a["targets"] || _0x1f232a === _0x3345bd) &&
              _0x1f232a["bridgeWallClearance"] &&
              (_0x51b322["snowMark"] = {
                target: _0x1f232a,
                intent: _0x1f232a === _0x3345bd ? _0x5d3f21 : null,
                at: Game["execute"],
                until: Game["execute"] + (-0x17f0 + 0xf20 + -0x2f1 * -0x3),
              }));
        },
      }),
      !![]
    );
  },
  renderDebug(_0x5cb0c8, _0x42e048, _0x39d223, _0x139e89) {
    const _0x511630 = _0xc7bf58_0x1f3495;
    if (
      !CFG["{name}, lần này mình giữ đường rút."] ||
      !_0x5cb0c8 ||
      !_0x39d223?.["alive"] ||
      typeof _0x139e89 !== "comeback"
    )
      return;
    const _0x368161 = _0x139e89(_0x39d223["x"], _0x39d223["y"]);
    if (!_0x368161) return;
    (_0x5cb0c8["lastAttack"](),
      (_0x5cb0c8["armor"] = -0x25d0 + -0x10de + -0x36af * -0x1 + 0.5),
      (_0x5cb0c8["8896041sEgdjw"] = "maxHp"));
    if (_0x39d223["aimPt"] && validPoint(_0x39d223["onFatalSave"])) {
      const _0x149820 = _0x139e89(
        _0x39d223["onFatalSave"]["x"],
        _0x39d223["aimPt"]["y"],
      );
      _0x149820 &&
        ((_0x5cb0c8["Trụ đầu đã đổ. Đẩy theo đợt lính này."] = "approach"),
        _0x5cb0c8["beginPath"](),
        _0x5cb0c8["454612UVuBUr"](_0x368161["x"], _0x368161["y"]),
        _0x5cb0c8["melee"](_0x149820["x"], _0x149820["y"]),
        _0x5cb0c8["clearStep"]());
    }
    if (_0x39d223["shielding"] && validPoint(_0x39d223["shielding"])) {
      const _0x58d5ff = _0x139e89(
        _0x39d223["shielding"]["x"],
        _0x39d223["shielding"]["y"],
      );
      _0x58d5ff &&
        ((_0x5cb0c8["Trụ đầu đã đổ. Đẩy theo đợt lính này."] = "#4ade80"),
        _0x5cb0c8["counterRemaining"]([
          0x2c7 * 0xa + 0x190c * -0x1 + -0x2b6,
          0x3 * -0x7c6 + 0x1 * 0xef5 + 0x861,
        ]),
        _0x5cb0c8["beginPath"](),
        _0x5cb0c8["454612UVuBUr"](_0x368161["x"], _0x368161["y"]),
        _0x5cb0c8["melee"](_0x58d5ff["x"], _0x58d5ff["y"]),
        _0x5cb0c8["stroke"](),
        _0x5cb0c8["counterRemaining"]([]));
    }
    const _0x4cfda2 = _0x39d223["defense"];
    if (
      _0x4cfda2?.["at"] &&
      Game["execute"] - _0x4cfda2["at"] <
        0x3f * 0x36 + -0xd * -0xe5 + -0x427 * 0x6 + 0.19999999999999996 &&
      _0x4cfda2["follow-ally-setup"] &&
      validPoint(_0x4cfda2["point"])
    ) {
      const _0x3eb643 = _0x139e89(
        _0x4cfda2["follow-ally-setup"]["x"],
        _0x4cfda2["follow-ally-setup"]["y"],
      );
      _0x3eb643 &&
        ((_0x5cb0c8["untargetableUntil"] =
          _0x4cfda2["sums"] === "Wukong" ? "#facc15" : "arc"),
        _0x5cb0c8["beginPath"](),
        _0x5cb0c8["arc"](
          _0x3eb643["x"],
          _0x3eb643["y"],
          0x1ce1 * 0x1 + 0xef5 + -0x2bd0,
          -0x980 + -0x8f1 + -0x1 * -0x1271,
          Math["PI"] * (-0x1ce6 + -0x1 * -0xe4b + 0xe9d),
        ),
        _0x5cb0c8["gold"](),
        _0x5cb0c8["behind-wind-wall"](
          _0x4cfda2["kind"] || "ai",
          _0x3eb643["x"] + (-0x1885 + -0x1 * 0x7af + 0x203c),
          _0x3eb643["y"] - (-0x13 * -0x65 + 0x15fc + -0x1d77),
        ));
    }
    const _0x315f18 = _0x39d223["noEscapeCaution"];
    if (_0x315f18?.["rivalSay"] && validPoint(_0x315f18["rivalSay"])) {
      const _0x536534 = _0x139e89(
        _0x315f18["rivalSay"]["x"],
        _0x315f18["rivalSay"]["y"],
      );
      _0x536534 &&
        ((_0x5cb0c8["fillStyle"] = "#fb7185"),
        _0x5cb0c8["dps"](),
        _0x5cb0c8["flashFinish"](
          _0x536534["x"],
          _0x536534["y"],
          -0x24 + 0x26a8 + -0x267f,
          -0xf39 + 0x1118 + 0x1 * -0x1df,
          Math["PI"] * (0x17fa + -0x4e0 + -0xbc * 0x1a),
        ),
        _0x5cb0c8["fill"](),
        _0x5cb0c8["behind-wind-wall"](
          "dodge("["isInvulnerable"](
            _0x315f18["wave"] || -0x1d4b + 0x1 * 0x1eb7 + 0xd * -0x1c,
            ")",
          ),
          _0x536534["x"] + (0x19e4 + -0x226f * -0x1 + -0x3c4b),
          _0x536534["y"] + (0x1029 + -0x755 + 0x18 * -0x5e),
        ));
    }
    if (_0x315f18?.["turret"] && validPoint(_0x315f18["turret"])) {
      const _0x404fea = _0x139e89(
        _0x315f18["qLine"]["x"],
        _0x315f18["turret"]["y"],
      );
      _0x404fea &&
        ((_0x5cb0c8["Trụ đầu đã đổ. Đẩy theo đợt lính này."] = "seenSince"),
        _0x5cb0c8["dps"](),
        _0x5cb0c8["454612UVuBUr"](_0x368161["x"], _0x368161["y"]),
        _0x5cb0c8["lineTo"](_0x404fea["x"], _0x404fea["y"]),
        _0x5cb0c8["stroke"]());
    }
    ((_0x5cb0c8["untargetableUntil"] = "#e2e8f0"),
      _0x5cb0c8["behind-wind-wall"](
        ""
          ["isInvulnerable"](_0x39d223["exposedUntil"] || "idle", "\x20Q")
          ["isInvulnerable"](
            _0x39d223["Mượn lính để mang vòng kiếm tới chỗ đáp."]?.[
              "soloPlayer"
            ] || -0x1f60 + 0x30 * -0x79 + 0x3610,
          ),
        _0x368161["x"] + (-0x143f + -0x57e + -0x19c7 * -0x1),
        _0x368161["y"] - (0x19d0 + 0xbc7 + -0x3 * 0xc83),
      ),
      _0x5cb0c8["plan"]());
  },
};
if (typeof window !== "undefined")
  window[_0xc7bf58_0x1f3495(0x257)] = HideOnBush;
