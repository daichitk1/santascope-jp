import { k as B } from "./shared-YXNIYRUC.js";
var U = [
    [
      [-4.94, 19.3],
      [-4.06, 16.25],
      [-4.75, 13.42],
      [-4.07, 10.72],
    ],
    [
      [-4.55, 6.93],
      [-4.65, 5.02],
      [-4.12, 3.27],
      [4.25, 2.83],
    ],
    [
      [4.43, -4.7],
      [4.71, -10.44],
      [4.16, -15.72],
      [4.62, -21],
    ],
    [
      [4.54, -25.42],
      [4.25, -27.15],
      [4.06, -29.09],
      [-4.25, -29.33],
    ],
    [
      [-4.66, -27.34],
      [-4.15, -21.76],
      [-4.65, -16.47],
      [-4.44, -10.81],
    ],
  ],
  W = (e) =>
    Math.abs(e - 0.5) <= 0.085
      ? "PERFECT"
      : Math.abs(e - 0.5) <= 0.22
        ? "GREAT"
        : "GOOD";
function D() {
  return {
    score: 0,
    bellScore: 0,
    clears: 0,
    strikes: 0,
    beatPerfect: 0,
    stars: 0,
    combo: 0,
    bestCombo: 0,
    perfect: 0,
    errors: 0,
    crossings: 0,
    clean: !0,
    picked: new Set(),
    crossed: !1,
    jobs: [],
  };
}
function M(e, t) {
  return e.picked.has(t) || e.jobs.length >= 5
    ? 0
    : (e.picked.add(t), e.stars++, (e.score += 100), 100);
}
function G(e) {
  return e.crossed || ![1, 3].includes(e.jobs.length)
    ? 0
    : (e.crossings++, (e.crossed = !0), (e.score += 250), 250);
}
function J(e) {
  (e.combo = 0), (e.clean = !1), e.errors++;
}
function F(e, t) {
  let r = e.picked.size === 4;
  e.clean && e.combo++,
    t === "PERFECT" && e.perfect++,
    (e.bestCombo = Math.max(e.bestCombo, e.combo));
  let s =
    (1e3 + { PERFECT: 500, GREAT: 250, GOOD: 0 }[t]) * (r ? 2 : 1) +
    Math.max(0, e.combo - 1) * 100;
  e.score += s;
  let n = {
    points: s,
    result: t,
    fever: r,
    clean: e.clean,
    stars: e.picked.size,
    crossed: e.crossed,
  };
  return e.jobs.push(n), e.picked.clear(), (e.crossed = !1), (e.clean = !0), n;
}
function $(e) {
  return e >= 18500
    ? "SSS"
    : e >= 17e3
      ? "SS"
      : e >= 15e3
        ? "S"
        : e >= 11500
          ? "A"
          : e >= 8500
            ? "B"
            : "C";
}
var Y = 60,
  k = (e, t) => t.points - e.points || e.centis - t.centis,
  N = (e) => (e / 100).toFixed(2);
function P(e) {
  let t = [...e].sort((s, n) => k(s, n) || s.finished - n.finished),
    r = 0;
  return t.map(
    (s, n) => ((!n || k(s, t[n - 1])) && (r = n + 1), { ...s, place: r }),
  );
}
function z(e) {
  let { jobs: t, centis: r } = e || {};
  if (!Array.isArray(t) || t.length !== 5 || !j(r, 2e3, Y * 100)) return null;
  let s = D();
  for (let [n, o] of t.entries()) {
    if (!o || typeof o != "object") return null;
    let {
      stars: a,
      result: l,
      clean: m,
      crossed: h,
      beats: p,
      perfect: b,
      taps: d,
    } = o;
    if (
      !j(a, 0, 4) ||
      typeof m != "boolean" ||
      typeof h != "boolean" ||
      !["GOOD", "GREAT", "PERFECT"].includes(l) ||
      (h && n !== 1 && n !== 3) ||
      !j(p, 0, 4) ||
      !j(b, 0, p) ||
      !j(d, 0, 12) ||
      (d && p !== 4)
    )
      return null;
    for (let c = 0; c < a; c++) M(s, c);
    h && G(s),
      m || J(s),
      F(s, l),
      (s.score += (p + b + d) * 100 + (d === 12 ? 500 : 0));
  }
  return { points: s.score, centis: r };
}
function j(e, t, r) {
  return Number.isSafeInteger(e) && e >= t && e <= r;
}
var O = null;
function ne(e) {
  O = e;
}
async function v(e, t) {
  let r = new AbortController(),
    s = setTimeout(() => r.abort(), 8500);
  try {
    let n = await fetch("/api/" + e, {
        method: t ? "POST" : "GET",
        headers: {
          Accept: "application/json",
          ...(e === "finish" ? { Prefer: "return=minimal" } : {}),
          ...(t
            ? { "Content-Type": "application/json", "X-Yukimicho": "1" }
            : {}),
        },
        credentials: "same-origin",
        cache: "no-store",
        body: t ? JSON.stringify(t) : void 0,
        signal: r.signal,
      }),
      o = await n.json();
    if (!n.ok) throw Object.assign(new Error(o.error), { status: n.status });
    return o;
  } finally {
    clearTimeout(s);
  }
}
function se(e) {
  if (e?.message === "daily-limit")
    return "\u672C\u65E5\u5206\u306E\u53D7\u4ED8\u306F\u7D42\u4E86\u3057\u307E\u3057\u305F\u3002\u65E5\u672C\u6642\u9593\u306E\u671D9\u6642\u306B\u518D\u958B\u3057\u307E\u3059\u3002";
  if (e?.message === "storage-limit")
    return "\u73FE\u5728\u3001\u30AA\u30F3\u30E9\u30A4\u30F3\u306E\u65B0\u898F\u53D7\u4ED8\u3092\u4F11\u6B62\u3057\u3066\u3044\u307E\u3059\u3002";
  switch (e?.status) {
    case 400:
      return "\u4F7F\u3048\u306A\u3044\u6587\u5B57\u304C\u542B\u307E\u308C\u3066\u3044\u307E\u3059\u3002\u5225\u306E\u540D\u524D\u3092\u304A\u8A66\u3057\u304F\u3060\u3055\u3044\u3002";
    case 429:
      return "\u64CD\u4F5C\u304C\u7D9A\u3044\u3066\u3044\u307E\u3059\u30021\u5206\u307B\u3069\u5F85\u3063\u3066\u3082\u3046\u4E00\u5EA6\u304A\u8A66\u3057\u304F\u3060\u3055\u3044\u3002";
    case 401:
      return "\u767B\u9332\u306E\u6709\u52B9\u671F\u9650\u304C\u5207\u308C\u307E\u3057\u305F\u3002\u518D\u8AAD\u307F\u8FBC\u307F\u3057\u3066\u304F\u3060\u3055\u3044\u3002";
    case 409:
      return "\u5225\u306E\u753B\u9762\u3067\u66F4\u65B0\u3055\u308C\u307E\u3057\u305F\u3002\u518D\u8AAD\u307F\u8FBC\u307F\u3057\u3066\u304F\u3060\u3055\u3044\u3002";
    default:
      return "\u901A\u4FE1\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F\u3002\u63A5\u7D9A\u3092\u78BA\u8A8D\u3057\u3066\u518D\u5EA6\u304A\u8A66\u3057\u304F\u3060\u3055\u3044\u3002";
  }
}
var I = () => "yukimicho-scores-v2-" + (O?.tag || "offline"),
  g = [],
  i = null,
  S = null,
  x = null;
function ae() {
  g = [];
  try {
    let e = JSON.parse(localStorage.getItem(I()) || "[]");
    Array.isArray(e) &&
      (g = P(
        e.filter(
          (t) =>
            t &&
            Number.isSafeInteger(t.centis) &&
            Number.isSafeInteger(t.points) &&
            Number.isFinite(t.finished),
        ),
      ).slice(0, 10));
  } catch {}
}
function ce() {
  try {
    localStorage.removeItem(I());
  } catch {}
  g = [];
}
var le = () => g[0] || null;
function ue() {
  (x = null), (i = null), (S = null);
}
function pe(e) {
  if (x || !O) return;
  let t = { ticket: null, sent: 0, queue: [], sync: null, stopped: !1 };
  (x = t),
    (t.sync = v("start", {})
      .then((r) => {
        t.ticket = r.ticket;
      })
      .catch((r) => {
        (t.stopped = !0),
          (t.limited = r.message === "daily-limit"),
          x === t &&
            e?.(
              t.limited
                ? "\u672C\u65E5\u306E\u53D7\u4ED8\u7D42\u4E86\u3000\u4ECA\u56DE\u306F\u7AEF\u672B\u306B\u4FDD\u5B58\u3057\u307E\u3059"
                : "\u4ECA\u56DE\u306F\u7AEF\u672B\u306B\u3060\u3051\u4FDD\u5B58\u3057\u307E\u3059",
              4,
            );
      }));
}
var _ = async (e) => {
  if (!e || !e.ticket || e.stopped) return null;
  for (; e.sent < e.queue.length; ) {
    let t = e.queue[e.sent],
      r;
    for (let s = 0; s <= 1; s++)
      try {
        r = await v(t.step === 5 ? "finish" : "stamp", {
          ...t,
          ticket: e.ticket,
        });
        break;
      } catch (n) {
        if ([400, 401, 403, 409].includes(n.status))
          return (e.stopped = !0), null;
        if (s || n.status === 429) return null;
        await new Promise((o) => setTimeout(o, 550));
      }
    if ((e.sent++, t.step === 5)) return r;
  }
  return null;
};
function L(e) {
  return (
    (e.sync = e.sync
      .then((t) => (t?.saved || t?.history ? t : _(e)))
      .catch(() => null)),
    e.sync
  );
}
function de(e, t) {
  let r = e.jobs.at(-1),
    s = e.jobs.length,
    {
      stars: n,
      crossed: o,
      clean: a,
      result: l,
      beats: m,
      perfect: h,
      taps: p,
    } = r,
    b = Math.round(t.used * 100);
  if (
    (x &&
      x.queue.length === s - 1 &&
      (x.queue.push({
        step: s,
        centis: b,
        job: {
          stars: n,
          crossed: o,
          clean: a,
          result: l,
          beats: m,
          perfect: h,
          taps: p,
        },
      }),
      s < 5 && L(x)),
    s !== 5 || i || !t.done || t.expired)
  )
    return;
  let d = z({ centis: b, jobs: e.jobs });
  if (!d || d.points !== e.score) return;
  let c = x,
    f = (i = { ...d, finished: Date.now(), best: !g.length || k(d, g[0]) < 0 });
  g = P([...g, { ...d, finished: f.finished }]).slice(0, 10);
  try {
    localStorage.setItem(I(), JSON.stringify(g));
  } catch {}
  (f.submit = async () => {
    let y = c ? await L(c) : null;
    return (
      (f.localOnly = !c || c.stopped),
      (f.limited = c?.limited),
      (f.synced = !!y),
      y
    );
  }),
    (S = f.submit());
}
function H() {
  return i && (S = i.submit()), S;
}
var E = (e) => Number(e).toLocaleString("ja-JP"),
  A = (e) => document.getElementById(e);
function Q(
  { place: e, centis: t, points: r, mine: s, nickname: n, tag: o, finished: a },
  l,
) {
  let m = document.createElement("li"),
    h = l && i && i.centis === t && i.points === r;
  (m.className = "standing" + (s || h ? " self" : "")),
    (m.dataset.rank = String(e));
  let p = document.createElement("b");
  p.textContent = String(e);
  let b = document.createElement("span");
  if (l) {
    let f = new Date(Number(a));
    b.textContent =
      f.toLocaleDateString("ja-JP", { month: "numeric", day: "numeric" }) +
      " " +
      f.toLocaleTimeString("ja-JP", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: !1,
      });
  } else {
    let f = document.createElement("bdi");
    f.textContent = n;
    let y = document.createElement("small");
    (y.textContent = (s ? "\u81EA\u5206\u3000" : "") + "#" + o), b.append(f, y);
  }
  let d = document.createElement("strong");
  d.textContent = E(r);
  let c = document.createElement("time");
  return (c.textContent = N(t) + "\u79D2"), m.append(p, b, d, c), m;
}
var V = `<section id="board" aria-label="\u96EA\u898B\u753A\u30E9\u30F3\u30AD\u30F3\u30B0">
 <div class="boardTitle"><div class="boardHeading"><h3>\u7DCF\u5408\u9806\u4F4D</h3><button class="reloadBoard" hidden aria-label="\u30E9\u30F3\u30AD\u30F3\u30B0\u3092\u66F4\u65B0">\u66F4\u65B0</button></div>
 <div class="rankTabs" hidden><button data-tab="all" aria-pressed="true">\u7DCF\u5408</button><button data-tab="mine">\u81EA\u5206\u306E\u8A18\u9332</button></div></div>
 <div role="status" class="placement">\u30E9\u30F3\u30AD\u30F3\u30B0\u3092\u53D6\u5F97\u4E2D\u2026</div>
 <div class="rankHead" hidden><span>\u9806\u4F4D</span><span class="who">\u30B5\u30F3\u30BF</span><span>\u5F97\u70B9</span><span>\u30BF\u30A4\u30E0</span></div>
 <ol class="rankList" hidden></ol><div class="noEntry" hidden></div>
 <nav class="pager" aria-label="\u9806\u4F4D\u306E\u30DA\u30FC\u30B8" hidden>
  <button class="prev" aria-label="\u524D\u306E\u30DA\u30FC\u30B8">\u2039 \u524D\u3078</button><span></span><button class="next" aria-label="\u6B21\u306E\u30DA\u30FC\u30B8">\u6B21\u3078 \u203A</button>
 </nav>
 <button class="jump" hidden>\u81EA\u5206\u306E\u9806\u4F4D\u3078</button>
 <div class="rankNote"></div></section>`;
function K(e, t, r, s) {
  let n = (u) => e.querySelector(u),
    o = t?.mine,
    a = !t || r === "mine",
    l = t ? (a ? t.history : t.top) : g,
    m = n(".placement"),
    h = n(".rankTabs");
  (h.hidden = !t || !t.mine),
    (n("h3").textContent = a
      ? t
        ? "\u81EA\u5DF1\u30D9\u30B9\u30C810"
        : "\u7AEF\u672B\u306E\u8A18\u9332"
      : "\u7DCF\u5408\u9806\u4F4D"),
    o
      ? (m.textContent =
          o.nickname +
          "\u3000\u7DCF\u5408 " +
          E(o.place) +
          " \u4F4D / " +
          E(t.total) +
          " \u4EBA")
      : t
        ? (m.textContent = t.total
            ? "\u30AF\u30EA\u30A2\u3057\u305F\u30B5\u30F3\u30BF\u3000" +
              E(t.total) +
              "\u4EBA"
            : "\u307E\u3060\u30AF\u30EA\u30A2\u3057\u305F\u30B5\u30F3\u30BF\u306F\u3044\u307E\u305B\u3093")
        : (m.textContent =
            s ||
            "\u901A\u4FE1\u3067\u304D\u306A\u3044\u305F\u3081\u3001\u3053\u306E\u7AEF\u672B\u306E\u8A18\u9332\u3092\u8868\u793A\u4E2D");
  for (let u of h.querySelectorAll("button"))
    u.setAttribute("aria-pressed", String(u.dataset.tab === r)),
      (u.onclick = () => K(e, t, u.dataset.tab));
  let p = n("ol");
  (n(".who").textContent = a
    ? "\u30D7\u30EC\u30A4\u65E5\u6642"
    : "\u30B5\u30F3\u30BF"),
    p.replaceChildren(...l.map((u) => Q(u, a))),
    (p.scrollTop = 0),
    (n(".noEntry").hidden = !!l.length),
    (n(".noEntry").textContent = t
      ? a
        ? "\u307E\u3060\u8A18\u9332\u304C\u3042\u308A\u307E\u305B\u3093"
        : "\u6700\u521D\u306E\u8A18\u9332\u3092\u76EE\u6307\u305D\u3046\uFF01"
      : "\u8868\u793A\u3067\u304D\u308B\u8A18\u9332\u306F\u3042\u308A\u307E\u305B\u3093"),
    (n(".rankHead").hidden = p.hidden = !l.length);
  let b = n(".rankNote");
  if (
    ((b.textContent = a
      ? "\u5F97\u70B9\u9806\u3001\u540C\u70B9\u306A\u3089\u30BF\u30A4\u30E0\u9806\u3002"
      : "1\u4EBA1\u67A0\u3002\u5F97\u70B9\u9806\u3001\u540C\u70B9\u306F\u30BF\u30A4\u30E0\u9806\u3002\u540C\u8A18\u9332\u306F\u540C\u9806\u4F4D\u3002"),
    t && o && i?.synced)
  ) {
    let u = t.history.find((w) => !k(w, i));
    u &&
      (b.textContent =
        "\u81EA\u5DF1\u8A18\u9332\u306E\u4E2D\u3067" +
        u.place +
        "\u4F4D\u3002" +
        (u.place === 1
          ? "\u30D9\u30B9\u30C8\u30B9\u30B3\u30A2\u3067\u7DCF\u5408\u306B\u63B2\u8F09\u4E2D\u3002"
          : "\u7DCF\u5408\u306B\u306F\u30D9\u30B9\u30C8\u30B9\u30B3\u30A2\u3092\u63B2\u8F09\u3002"));
  }
  i?.localOnly &&
    (b.textContent = i.limited
      ? "\u4ECA\u56DE\u306F\u7AEF\u672B\u306B\u4FDD\u5B58\u3057\u307E\u3057\u305F\u3002\u30AA\u30F3\u30E9\u30A4\u30F3\u53D7\u4ED8\u306F\u65E5\u672C\u6642\u9593\u306E\u671D9\u6642\u304B\u3089\u3002"
      : "\u4ECA\u56DE\u306E\u8A18\u9332\u306F\u7AEF\u672B\u306B\u3060\u3051\u4FDD\u5B58\u3057\u307E\u3057\u305F\u3002"),
    !t &&
      i?.synced &&
      (b.textContent =
        "\u4ECA\u56DE\u306E\u8A18\u9332\u306F\u30AA\u30F3\u30E9\u30A4\u30F3\u306B\u4FDD\u5B58\u6E08\u307F\u3067\u3059\u3002");
  let d = A("runCaption");
  d &&
    i &&
    (d.textContent = i.synced
      ? o && !k(i, o)
        ? "\u81EA\u5DF1\u30D9\u30B9\u30C8\uFF01"
        : "5 / 5 \u4EF6\u5B8C\u4E86"
      : i.best
        ? "\u7AEF\u672B\u30D9\u30B9\u30C8\uFF01"
        : "\u7AEF\u672B\u306B\u4FDD\u5B58");
  let c = t?.page || 1,
    f = Math.ceil((t?.total || 0) / (t?.pageSize || 10));
  (n(".pager").hidden = a || f <= 1),
    (n(".pager span").textContent = c + " / " + f);
  for (let [u, w] of [
    [".prev", c - 1],
    [".next", c + 1],
  ]) {
    let R = n(u);
    (R.disabled = w < 1 || w > f),
      (R.onclick = async () => {
        await T(e, w),
          e.closest(".scoreboard") && e.scrollIntoView({ block: "start" });
      });
  }
  let y = o ? Math.ceil(o.pos / t.pageSize) : null,
    q = n(".jump"),
    X = o && (o.pos - 1) % t.pageSize > 2;
  (q.hidden = a || !o || (y === c && !X)),
    (q.textContent = "\u81EA\u5206\u306E\u9806\u4F4D\u3078"),
    (q.onclick = async () => {
      y !== c && (await T(e, y));
      let u = n(".standing.self");
      u && u.scrollIntoView({ block: "center" });
    });
  let C = n(".reloadBoard");
  (C.hidden = !1),
    (C.textContent = t
      ? "\u66F4\u65B0"
      : i && !i.localOnly && !i.synced
        ? "\u518D\u9001\u3059\u308B"
        : "\u518D\u63A5\u7D9A"),
    C.setAttribute(
      "aria-label",
      t ? "\u30E9\u30F3\u30AD\u30F3\u30B0\u3092\u66F4\u65B0" : C.textContent,
    ),
    (C.onclick = () => T(e, c, !0, r));
}
async function T(e, t = 1, r = !1, s = "all") {
  if (e.getAttribute("aria-busy") === "true") return;
  e.setAttribute("aria-busy", "true");
  let n = i;
  e.querySelector(".placement").textContent =
    n && !n.synced && !n.localOnly
      ? "\u8A18\u9332\u3092\u9001\u4FE1\u4E2D\u2026"
      : "\u30E9\u30F3\u30AD\u30F3\u30B0\u3092\u53D6\u5F97\u4E2D\u2026";
  let o = null,
    a = "";
  try {
    n &&
      !n.synced &&
      !n.localOnly &&
      ((o = await (r ? H() : S)),
      !o &&
        !n.localOnly &&
        (a =
          "\u9001\u4FE1\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F\u3002\u518D\u9001\u3057\u3066\u304F\u3060\u3055\u3044\u3002"),
      o?.saved && (o = null)),
      !o && !a && (o = await v("ranking?page=" + t)),
      o && o.page > 1 && o.top.length === 0 && (o = await v("ranking"));
  } catch (l) {
    l.status === 429 &&
      (a =
        "1\u5206\u307B\u3069\u5F85\u3063\u3066\u304B\u3089\u3001\u3082\u3046\u4E00\u5EA6\u66F4\u65B0\u3057\u3066\u304F\u3060\u3055\u3044\u3002"),
      l.message === "daily-limit" &&
        (a =
          "\u672C\u65E5\u306E\u95B2\u89A7\u4E0A\u9650\u3067\u3059\u3002\u65E5\u672C\u6642\u9593\u306E\u671D9\u6642\u306B\u518D\u958B\u3057\u307E\u3059\u3002");
  }
  !e.isConnected || i !== n || (e.removeAttribute("aria-busy"), K(e, o, s, a));
}
function xe(e) {
  (e.innerHTML = V), T(A("board"));
}
function ke(
  e,
  t,
  { complete: r = !1, timeout: s = !1, run: n, index: o } = {},
) {
  let a = r
      ? "\u5168\u4EF6\u5BFE\u5FDC\uFF01"
      : s
        ? "\u30BF\u30A4\u30E0\u30A2\u30C3\u30D7\uFF01"
        : "\u96EA\u898B\u753A\u30E9\u30F3\u30AD\u30F3\u30B0",
    l = E(n.score),
    m = B(n.score, $(n.score)),
    h =
      r && i
        ? `<div class="scoreTicket">
 <div><b>${m}</b><span id="runCaption">5 / 5 \u4EF6\u5B8C\u4E86</span></div>
 <div><strong>${l}<small> pt</small></strong><span>${N(i.centis)} \u79D2</span></div></div>`
        : s
          ? `<div class="scoreTicket lost"><div><b>00:00</b><span>\u6642\u9593\u5207\u308C\u30FB\u8A18\u9332\u5BFE\u8C61\u5916</span></div><div><strong>${l}<small> pt</small></strong><span>${o} / 5 \u4EF6\u5BFE\u5FDC</span></div></div>`
          : '<a class="boardOut" href="/ranking" target="_blank" rel="noopener">\u30E9\u30F3\u30AD\u30F3\u30B0\u3092\u5225\u753B\u9762\u3067\u898B\u308B \u2197</a>';
  e(s ? "timeout" : r ? "results" : "ranking", a, h + V, t),
    s && (A("modal").querySelector(".close").hidden = !0);
  let p = A("board");
  p && T(p);
}
export {
  U as a,
  W as b,
  D as c,
  M as d,
  G as e,
  J as f,
  F as g,
  $ as h,
  Y as i,
  N as j,
  O as k,
  ne as l,
  v as m,
  se as n,
  ae as o,
  ce as p,
  le as q,
  ue as r,
  pe as s,
  de as t,
  xe as u,
  ke as v,
};
