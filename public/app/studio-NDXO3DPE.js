import {
  a as h,
  b as C,
  d as u,
  e as E,
  h as g,
  i as L,
  k as d,
  l as T,
  m as P,
  o as q,
  p as B,
  q as w,
  r as H,
  s as I,
  u as N,
} from "./shared-GYQ2C5OQ.js";
import { c as a } from "./shared-YXNIYRUC.js";
var e = (t) => document.getElementById(t),
  c = e("play"),
  y = !1,
  i = !1,
  k = "charge",
  V = 0,
  j = (a.beats * 60) / a.bpm,
  U = (t) => "00:" + String(Math.floor(t)).padStart(2, "0");
function v() {
  y || d("pause"), (y = !0), P(!0), (e("gain").value = Math.round(h() * 100));
}
function m() {
  let t = i ? g() : 0,
    o = Math.floor(t / j) % a.loopBars,
    n = Math.floor(o / 8);
  (V !== n || !e("caption").textContent) &&
    ((V = n),
    (e("caption").textContent = a.phrases[n][1]),
    Array.from(e("steps").children).forEach((l, f) =>
      l.classList.toggle("current", f === n),
    ));
  let r = a.chords[o][0].replaceAll("#", "\u266F");
  e("chord").textContent !== r && (e("chord").textContent = r);
  let s = U(t) + " / 01:00";
  e("time").textContent !== s && (e("time").textContent = s);
}
function p(t) {
  v(), (i = !0), L(t), d(k), A(u()), m();
}
function M() {
  (i = !1),
    d("pause"),
    A(u()),
    c.setAttribute("aria-pressed", "false"),
    c.setAttribute("aria-label", "\u518D\u751F"),
    m();
}
function A(t) {
  let o = i && ["native", "playing"].includes(t),
    n = i && ["blocked", "quiet"].includes(t);
  c.setAttribute("aria-pressed", String(o)),
    c.setAttribute(
      "aria-label",
      o ? "\u505C\u6B62" : n ? "\u97F3\u3092\u518D\u958B" : "\u518D\u751F",
    ),
    (c.dataset.audio = t),
    (e("audioStatus").textContent = i
      ? {
          playing: "\u518D\u751F\u4E2D",
          native: "MP3\u3092\u518D\u751F\u4E2D",
          loading: "\u97F3\u3092\u6E96\u5099\u4E2D\u2026",
          blocked:
            "\u3082\u3046\u4E00\u5EA6\u3001\u518D\u751F\u3092\u62BC\u3057\u3066\u304F\u3060\u3055\u3044\u3002",
          quiet:
            "\u97F3\u91CF\u304C0\u3067\u3059\u3002\u518D\u751F\u3067\u97F3\u91CF\u3092\u623B\u3057\u307E\u3059\u3002",
        }[t] || "\u505C\u6B62\u4E2D"
      : "\u518D\u751F\u30DC\u30BF\u30F3\u3067\u66F2\u304C\u59CB\u307E\u308A\u307E\u3059\u3002");
}
E(A);
e("directAudio").href = T();
e("directAudio").onclick = M;
c.onclick = () => {
  i ? (["blocked", "quiet", "loading"].includes(u()) ? p(g()) : M()) : p(0);
};
e("gain").value = Math.round(h() * 100);
e("gain").oninput = (t) => C(+t.target.value / 100);
for (let [t, [o]] of a.phrases.entries()) {
  let n = document.createElement("button"),
    r = t * 8 * j;
  (n.innerHTML = "<span>" + U(r) + "</span>" + o),
    (n.onclick = () => p(r)),
    e("steps").append(n);
}
for (let t of e("layers").children)
  t.onclick = () => {
    k = t.dataset.state;
    for (let o of e("layers").children)
      o.setAttribute("aria-pressed", String(t === o));
    i ? (v(), d(k)) : p(0);
  };
var Y = 0,
  $ = 0,
  z = [
    ["\u547C\u3073\u9234", "\u30D5\u30A1\u266F\u30FB\u30EC", a.door, q],
    ["\u96EA\u3092\u8E0F\u3080", "\u4E00\u6B69\u305A\u3064", [66, 68], B],
    [
      "\u661F\u3092\u62FE\u3046",
      "4\u56DE\u3067\u4E0A\u6607",
      a.star,
      () => w((Y++ % 4) + 1),
    ],
    [
      "\u9234\u3092\u9CF4\u3089\u3059",
      "\u62CD\u306B\u5408\u308F\u305B\u3066",
      a.ring,
      () => {
        let t = $++ % 4;
        I(t, t === 3, !0);
      },
    ],
    [
      "\u62BC\u5370",
      "\u7D19\u3068\u6728\u306E\u6253\u97F3",
      [66, 66, 77],
      () => H(!0),
    ],
    [
      "\u914D\u9054\u5B8C\u4E86",
      "\u4E3B\u984C\u306E\u7D50\u3073",
      a.cadence,
      () => N(!0),
    ],
  ];
for (let [t, o, n, r] of z) {
  let s = document.createElement("button"),
    l = document.createElement("div");
  l.className = "mark";
  let f = (Math.min(...n) + Math.max(...n)) / 2;
  for (let b of n) {
    let S = document.createElement("i");
    (S.style.transform = "translateY(" + Math.round((f - b) * 1.55) + "px)"),
      l.append(S);
  }
  (s.innerHTML = "<b>" + t + "</b><small>" + o + "</small>"), s.prepend(l);
  let x;
  (s.onclick = () => {
    let b = !y;
    v(),
      b ? setTimeout(r, 55) : r(),
      s.classList.add("on"),
      clearTimeout(x),
      (x = setTimeout(() => s.classList.remove("on"), 180));
  }),
    e("pads").append(s);
}
m();
setInterval(m, 77);
e("game").hidden = location.protocol === "file:";
document.addEventListener("visibilitychange", () => {
  document.hidden && M();
});
