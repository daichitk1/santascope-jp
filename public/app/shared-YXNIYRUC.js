var m = Object.defineProperty;
var A = (t, e) => {
  for (var s in e) m(t, s, { get: e[s], enumerable: !0 });
};
var j =
  Uint8Array.fromBase64 ||
  (() => {
    for (var t = new Uint8Array(128), e = 0; e < 64; e++)
      t[e < 26 ? e + 65 : e < 52 ? e + 71 : e < 62 ? e - 4 : e * 4 - 205] = e;
    return (s) => {
      for (
        var r = s.length,
          n = new Uint8Array(
            (((r - (s[r - 1] == "=") - (s[r - 2] == "=")) * 3) / 4) | 0,
          ),
          i = 0,
          a = 0;
        i < r;

      ) {
        var f = t[s.charCodeAt(i++)],
          p = t[s.charCodeAt(i++)],
          u = t[s.charCodeAt(i++)],
          l = t[s.charCodeAt(i++)];
        (n[a++] = (f << 2) | (p >> 4)),
          (n[a++] = (p << 4) | (u >> 2)),
          (n[a++] = (u << 6) | l);
      }
      return n;
    };
  })();
var o = {
  title: "20\u6642\u306E\u547C\u3073\u9234",
  key: "D major",
  bpm: 128,
  beats: 4,
  swing: 0.555,
  loopBars: 32,
  rushBars: 4,
  motif: [78, 74, 76, 69, 71],
  door: [78, 74],
  star: [74, 76, 78, 81],
  ring: [69, 71, 74, 76],
  lift: [74, 76, 78, 81, 83, 86, 88, 90],
  cadence: [78, 74, 76, 69, 71, 81, 78, 74],
  phrases: [
    [
      "\u547C\u3073\u9234",
      "\u30AC\u30E9\u30B9\u306E\u4E8C\u97F3\u3068\u30A8\u30EC\u30D4\u3002\u5F8C\u534A\u306E\u7A7A\u767D\u304C\u9234\u306E\u51FA\u756A\u3002",
    ],
    [
      "\u5546\u5E97\u8857",
      "\u77ED\u3044\u30AE\u30BF\u30FC\u306E\u88CF\u6253\u3061\u3068\u8DF3\u306D\u308B\u30D9\u30FC\u30B9\u304C\u3001\u6700\u521D\u306E\u65CB\u5F8B\u306B\u5FDC\u3048\u308B\u3002",
    ],
    [
      "\u96EA\u306E\u8DEF\u5730",
      "\u5E73\u884C\u8ABF\u306E\u30ED\u77ED\u8ABF\u3078\u3002\u4F4E\u3044\u9375\u76E4\u304C\u6B4C\u3044\u3001\u30CF\u30A4\u30CF\u30C3\u30C8\u3092\u9593\u5F15\u304F\u3002",
    ],
    [
      "\u706F\u308A\u306E\u4E0B\u3078",
      "\u547C\u3073\u9234\u304C\u623B\u308B\u3002\u6700\u5F8C\u306E\u4E00\u62CD\u306B\u4F59\u767D\u3092\u7F6E\u3044\u3066\u3001\u6B21\u306E\u982D\u3078\u3002",
    ],
  ],
  chords: [
    ["D6/9", 38, [54, 57, 59, 64]],
    ["Gmaj9/D", 38, [55, 59, 62, 66, 69]],
    ["F#m7", 42, [57, 61, 64, 69]],
    ["B7sus4", 35, [54, 57, 59, 64]],
    ["Em9", 40, [55, 59, 62, 66]],
    ["A13", 33, [55, 59, 61, 66]],
    ["Dmaj9", 38, [54, 57, 61, 64]],
    ["A7sus4", 33, [55, 57, 62, 64]],
    ["D6/9", 38, [54, 57, 59, 64]],
    ["Gmaj9/D", 38, [55, 59, 62, 66, 69]],
    ["F#m7", 42, [57, 61, 64, 69]],
    ["B7", 35, [54, 57, 59, 63]],
    ["Em9", 40, [55, 59, 62, 66]],
    ["Gm6", 43, [58, 62, 64, 67]],
    ["D/F\u266F", 42, [57, 62, 66, 69]],
    ["F\u266F7", 42, [58, 61, 64, 66]],
    ["Bm9", 35, [54, 57, 61, 62]],
    ["Bm7/A", 33, [54, 59, 62, 69]],
    ["Gmaj9", 43, [54, 57, 59, 62]],
    ["D/F\u266F", 42, [57, 62, 66, 69]],
    ["Em9", 40, [55, 59, 62, 66]],
    ["F#m7", 42, [57, 61, 64, 69]],
    ["Gmaj7", 43, [54, 59, 62, 67]],
    ["A7sus4", 33, [55, 57, 62, 64]],
    ["D6/9", 38, [54, 57, 59, 64]],
    ["Gmaj9/D", 38, [55, 59, 62, 66, 69]],
    ["F#m7", 42, [57, 61, 64, 69]],
    ["B7", 35, [54, 57, 59, 63]],
    ["Em9", 40, [55, 59, 62, 66]],
    ["A13", 33, [55, 59, 61, 66]],
    ["D6/9", 38, [54, 57, 59, 64]],
    ["A7sus4", 33, [55, 57, 62, 64]],
  ],
};
var h = 6e4 / o.bpm,
  B = 4e3,
  D = 12;
function g() {
  return {
    phase: "charge",
    hits: 0,
    chain: 0,
    lastBeat: -1,
    taps: 0,
    until: 0,
    bonus: 0,
    perfect: 0,
  };
}
function d(t, e) {
  return t.phase === "rush" && e >= t.until ? ((t.phase = "spent"), !0) : !1;
}
function G(t, e) {
  if ((d(t, e), t.phase === "spent")) return null;
  if (t.phase === "charged")
    return (
      (t.phase = "rush"),
      (t.until = e + B),
      { title: "\u30D9\u30EB\u30E9\u30C3\u30B7\u30E5", points: 0 }
    );
  let s;
  if (t.phase === "rush")
    t.taps++,
      t.taps === D && (t.phase = "spent"),
      (s =
        t.phase === "spent"
          ? { title: "MAX BURST", points: 600 }
          : { title: t.taps + " HIT", points: 100 });
  else {
    let r = Math.round(e / h);
    if (r <= t.lastBeat) return null;
    let n = Math.abs(e - r * h);
    if (n > 163)
      return (
        (t.chain = 0), { title: "\u3082\u3046\u4E00\u62CD\uFF01", points: 0 }
      );
    (t.lastBeat = r),
      t.hits++,
      n <= 82 && t.perfect++,
      t.chain++,
      t.hits === 4 && (t.phase = "charged"),
      (s =
        n <= 82
          ? { title: "PERFECT", points: 200 }
          : { title: "GREAT", points: 100 });
  }
  return (t.bonus += s.points), s;
}
var M = [
  "\u306A\u3057",
  "\u9EC4\u91D1\u306E\u7FFC",
  "\u6C37\u6676\u306E\u7FFC",
  "\u8679\u306E\u7FFC",
];
function R(t) {
  return t >= 5 ? 3 : t >= 3 ? 2 : t >= 1 ? 1 : 0;
}
function T(t, e) {
  return t >= 31e3
    ? "MAX"
    : t >= 29e3
      ? "\u795E"
      : t >= 25e3
        ? "EX"
        : t >= 21e3
          ? "X"
          : e;
}
export {
  A as a,
  j as b,
  o as c,
  h as d,
  B as e,
  g as f,
  d as g,
  G as h,
  M as i,
  R as j,
  T as k,
};
