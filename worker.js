async function F(e, t) {
  let n = e.headers.get("Range"),
    r = new URL("/music.mp3", e.url),
    i = await t.fetch(
      new Request(r, { method: e.method === "HEAD" && !n ? "HEAD" : "GET" }),
    );
  if (!i.ok) return new Response(null, { status: i.status });
  let s = new Headers({
    "Content-Type": "audio/mpeg",
    "Accept-Ranges": "bytes",
    "X-Content-Type-Options": "nosniff",
    "Cross-Origin-Resource-Policy": "same-origin",
    "Cache-Control": "public, max-age=3600, no-transform",
    "Content-Disposition": 'inline; filename="Yukimicho-20h.mp3"',
    "Referrer-Policy": "no-referrer",
  });
  if (!n) {
    let l = i.headers.get("Content-Length");
    return (
      l && s.set("Content-Length", l),
      new Response(e.method === "HEAD" ? null : i.body, { headers: s })
    );
  }
  let p = await i.arrayBuffer(),
    o = p.byteLength,
    c = /^bytes=(\d{0,15})-(\d{0,15})$/i.exec(n.trim()),
    f = c?.[1] ? Number(c[1]) : c?.[2] ? Math.max(0, o - Number(c[2])) : o,
    d = c?.[1] && c[2] ? Math.min(o - 1, Number(c[2])) : o - 1;
  return f >= o || d < f
    ? (s.set("Content-Range", "bytes */" + o),
      new Response(null, { status: 416, headers: s }))
    : (s.set("Content-Range", "bytes " + f + "-" + d + "/" + o),
      s.set("Content-Length", String(d - f + 1)),
      new Response(
        e.method === "HEAD" ? null : new Uint8Array(p, f, d - f + 1),
        { status: 206, headers: s },
      ));
}
var re =
    /^[a-zA-Z0-9\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}ー々〆・_-]+$/u,
  ne = /[\p{Letter}0-9]/u,
  se = /[0-9]{10,}/;
function U(e) {
  if (typeof e != "string" || e.length > 64 || /[\p{C}\p{Zl}\p{Zp}]/u.test(e))
    return null;
  let t = e.normalize("NFKC").trim();
  return [...t].length > 12 ||
    !re.test(t) ||
    !ne.test(t) ||
    se.test(t.replace(/[-_・ー]/g, ""))
    ? null
    : t;
}
var w = 10;
var h = (e, t = 200, n = {}) =>
    Response.json(e, {
      status: t,
      headers: {
        "Cache-Control": "private, no-store",
        "Content-Security-Policy":
          "default-src 'none'; frame-ancestors 'none'; base-uri 'none'",
        "X-Content-Type-Options": "nosniff",
        "Referrer-Policy": "no-referrer",
        "Cross-Origin-Resource-Policy": "same-origin",
        "X-Frame-Options": "DENY",
        "X-Robots-Tag": "noindex, nofollow",
        "Strict-Transport-Security": "max-age=31536000",
        ...n,
      },
    }),
  a = (e, t = 400) =>
    h({ error: e }, t, t === 429 ? { "Retry-After": "60" } : {});
async function W(e) {
  if (
    e.headers.get("content-type")?.split(";")[0].trim().toLowerCase() !==
      "application/json" ||
    e.headers.has("content-encoding")
  )
    return a("type", 415);
  if (Number(e.headers.get("content-length")) > 2048) return a("size", 413);
  if (!e.body) return a("payload");
  let n = e.body.getReader(),
    r = new Uint8Array(2048),
    i = 0;
  try {
    for (;;) {
      let { value: p, done: o } = await n.read();
      if (o) break;
      if (i + p.byteLength > 2048) return await n.cancel(), a("size", 413);
      r.set(p, i), (i += p.byteLength);
    }
    let s = JSON.parse(
      new TextDecoder("utf-8", { fatal: !0 }).decode(r.subarray(0, i)),
    );
    return s && typeof s == "object" && !Array.isArray(s) ? s : a("payload");
  } catch {
    return a("json");
  }
}
function M(e) {
  let t = crypto.getRandomValues(new Uint8Array(e));
  return P(t);
}
var P = (e) => Array.from(e, (t) => t.toString(16).padStart(2, "0")).join("");
async function L(e) {
  return P(
    new Uint8Array(
      await crypto.subtle.digest("SHA-256", new TextEncoder().encode(e)),
    ),
  );
}
var H = 180 * 86400,
  O = (e) => ({
    "Set-Cookie":
      "__Host-yukimicho=" +
      e +
      "; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=" +
      (e ? H : 0),
  });
function j(e) {
  return /(?:^|;\s*)__Host-yukimicho=([0-9a-f]{64})(?=;|$)/.exec(
    e.headers.get("cookie") || "",
  )?.[1];
}
var T = (e, t) =>
  Object.keys(e).length === t.length && t.every((n) => Object.hasOwn(e, n));
var z = 864e5,
  ie = 256 * 1024 * 1024,
  oe = Object.freeze({
    register: 500,
    rename: 500,
    refresh: 2e3,
    start: 1e3,
    public_board: 1e6,
    player_board: 2e6,
  });
function B(e) {
  let t = "(CASE WHEN day=?1 THEN used ELSE 0 END) + " + e;
  return `UPDATE game_usage SET day=?1,used=${t}
    WHERE bucket=?2 AND day<=?1 AND ${t}<=?3`;
}
var boardCost = `(SELECT 250 + CASE WHEN ?4 < ranked THEN 2*?4 ELSE 0 END
    + ?5*ranked FROM board_size WHERE id=1)`,
  ae = B("1"),
  ce = B(boardCost),
  k = new WeakMap();
// 接続元は回線ごとにまとめる。IPv6 は1回線に /56 が割り当てられることが多い。
function lineOf(e) {
  if (!e || !e.includes(":")) return e || "local";
  let [t, n] = new URL("https://[" + e + "]/").hostname.slice(1, -1).split("::"),
    r = t ? t.split(":") : [],
    i = n ? n.split(":") : [],
    s = [...r, ...Array(Math.max(0, 8 - r.length - i.length)).fill("0"), ...i];
  return s.slice(0, 3).join(":") + ":" + (parseInt(s[3], 16) >> 8).toString(16);
}
// 1回線が1日に使えるのは、全体の枠の1割まで。DB には接続元を残さず、
// 日替わりの256区画ごとの合計だけを数える。
function shareSql(e) {
  let t = "(CASE WHEN day=?1 THEN used ELSE 0 END) + excluded.used";
  return `INSERT INTO game_usage(bucket,day,used) SELECT ?2,?1,${e} WHERE 1
    ON CONFLICT(bucket) DO UPDATE SET day=?1,used=${t} WHERE day<=?1 AND ${t}<=?3`;
}
var shareOne = shareSql("1"),
  shareBoard = shareSql(boardCost);
async function overShare(e, t, n, r, i, s) {
  if (!s) return !1;
  let p = t + "#" + s;
  if (k.get(e)?.get(p) === n) return !0;
  let o = [n, p, oe[t] / 10],
    c = await (
      r === void 0
        ? e.prepare(shareOne).bind(...o)
        : e.prepare(shareBoard).bind(...o, r, Number(i))
    ).run();
  if ((c.meta ?? c).changes === 1) return !1;
  return (
    (r === void 0 || (r === 0 && !i)) &&
      (k.has(e) || k.set(e, new Map()), k.get(e).set(p, n)),
    !0
  );
}
function G(e, t) {
  let n = Math.ceil(((t + 1) * z - e) / 1e3);
  return h({ error: "daily-limit" }, 503, { "Retry-After": String(n) });
}
async function A(
  e,
  t,
  { now: n = Date.now(), offset: r, ranked: i = !1, shard: o } = {},
) {
  let s = Math.floor(n / z);
  if (k.get(e)?.get(t) === s || (await overShare(e, t, s, r, i, o)))
    return G(n, s);
  let p = [s, t, oe[t]],
    c = await (
      r === void 0
        ? e.prepare(ae).bind(...p)
        : e.prepare(ce).bind(...p, r, Number(i))
    ).run(),
    f = c.meta ?? c;
  return f.changes !== 1
    ? ((r === void 0 || (r === 0 && !i)) &&
        (k.has(e) || k.set(e, new Map()), k.get(e).set(t, s)),
      G(n, s))
    : (t === "register" || t === "start") && f.size_after >= ie
      ? h({ error: "storage-limit" }, 503)
      : null;
}
var pe = `
WITH slice AS MATERIALIZED (
 SELECT id,nickname,tag,best_points AS points,best_centis AS centis,best_at
 FROM players WHERE best_points IS NOT NULL
 ORDER BY best_points DESC,best_centis,best_at,id
 LIMIT CASE WHEN ?1 < (SELECT ranked FROM board_size WHERE id=1) THEN ?2 ELSE 0 END OFFSET ?1
), first_row AS MATERIALIZED (
 SELECT * FROM slice ORDER BY points DESC,centis,best_at,id LIMIT 1
)
SELECT nickname,tag,points,centis,id=?3 AS mine,
 CASE WHEN ?1=0 THEN 0 ELSE (
   SELECT COUNT(*) FROM players
   WHERE best_points=(SELECT points FROM first_row)
     AND best_centis=(SELECT centis FROM first_row)
     AND (best_at,id)<(SELECT best_at,id FROM first_row)
 ) END AS preceding
FROM slice ORDER BY points DESC,centis,best_at,id`,
  fe = `
SELECT nickname,tag,best_points AS points,best_centis AS centis,
 1 + (SELECT COUNT(*) FROM players WHERE best_points>me.best_points)
   + (SELECT COUNT(*) FROM players WHERE best_points=me.best_points AND best_centis<me.best_centis) AS place,
 (SELECT COUNT(*) FROM players WHERE best_points=me.best_points AND best_centis=me.best_centis
    AND (best_at,id)<(me.best_at,me.id)) AS preceding
FROM players AS me WHERE id=? AND best_points IS NOT NULL`,
  le = `SELECT points,centis,finished,RANK() OVER (ORDER BY points DESC,centis) AS place
FROM shifts WHERE player=? AND finished IS NOT NULL
ORDER BY points DESC,centis,finished,ticket LIMIT 10`;
async function C(e, t, n = 1, shard) {
  if (!Number.isSafeInteger(n) || n < 1 || n > 1e6) return a("page");
  let r = (n - 1) * w,
    i = await A(e, t ? "player_board" : "public_board", {
      offset: r,
      ranked: !!t,
      shard,
    });
  if (i) return i;
  let s = [
    e.prepare(pe).bind(r, w, t),
    e.prepare("SELECT ranked FROM board_size WHERE id=1"),
  ];
  t && s.push(e.prepare(fe).bind(t), e.prepare(le).bind(t));
  let [p, o, c, f] = await e.batch(s),
    d = r + 1,
    l = p.results.map(
      (
        { nickname: E, tag: S, points: u, centis: g, mine: R, preceding: N },
        y,
        b,
      ) => {
        let D = r + y + 1;
        return (
          y
            ? (u !== b[y - 1].points || g !== b[y - 1].centis) && (d = D)
            : (d = D - N),
          {
            nickname: E,
            tag: S,
            points: u,
            centis: g,
            place: d,
            pos: D,
            mine: !!R,
          }
        );
      },
    ),
    m = null;
  if (c?.results[0]) {
    let { preceding: E, ...S } = c.results[0];
    m = { ...S, pos: S.place + E, mine: !0 };
  }
  return h({
    top: l,
    mine: m,
    total: o.results[0].ranked,
    page: n,
    pageSize: w,
    history: f?.results ?? [],
  });
}
function Y() {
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
function $(e, t) {
  return e.picked.has(t) || e.jobs.length >= 5
    ? 0
    : (e.picked.add(t), e.stars++, (e.score += 100), 100);
}
function v(e) {
  return e.crossed || ![1, 3].includes(e.jobs.length)
    ? 0
    : (e.crossings++, (e.crossed = !0), (e.score += 250), 250);
}
function X(e) {
  (e.combo = 0), (e.clean = !1), e.errors++;
}
function J(e, t) {
  let n = e.picked.size === 4;
  e.clean && e.combo++,
    t === "PERFECT" && e.perfect++,
    (e.bestCombo = Math.max(e.bestCombo, e.combo));
  let r =
    (1e3 + { PERFECT: 500, GREAT: 250, GOOD: 0 }[t]) * (n ? 2 : 1) +
    Math.max(0, e.combo - 1) * 100;
  e.score += r;
  let i = {
    points: r,
    result: t,
    fever: n,
    clean: e.clean,
    stars: e.picked.size,
    crossed: e.crossed,
  };
  return e.jobs.push(i), e.picked.clear(), (e.crossed = !1), (e.clean = !0), i;
}
var Ee = 60;
function Z(e) {
  let { jobs: t, centis: n } = e || {};
  if (!Array.isArray(t) || t.length !== 5 || !_(n, 2e3, Ee * 100)) return null;
  let r = Y();
  for (let [i, s] of t.entries()) {
    if (!s || typeof s != "object") return null;
    let {
      stars: p,
      result: o,
      clean: c,
      crossed: f,
      beats: d,
      perfect: l,
      taps: m,
    } = s;
    if (
      !_(p, 0, 4) ||
      typeof c != "boolean" ||
      typeof f != "boolean" ||
      !["GOOD", "GREAT", "PERFECT"].includes(o) ||
      (f && i !== 1 && i !== 3) ||
      !_(d, 0, 4) ||
      !_(l, 0, d) ||
      !_(m, 0, 12) ||
      (m && d !== 4)
    )
      return null;
    for (let E = 0; E < p; E++) $(r, E);
    f && v(r),
      c || X(r),
      J(r, o),
      (r.score += (d + l + m) * 100 + (m === 12 ? 500 : 0));
  }
  return { points: r.score, centis: n };
}
function _(e, t, n) {
  return Number.isSafeInteger(e) && e >= t && e <= n;
}
var K = 7200 * 1e3,
  ue = /^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/,
  V = ["stars", "crossed", "clean", "result", "beats", "perfect", "taps"],
  de = [360, 40, 510, 40, 510],
  me = [3750, 7800, 15100, 19900, 28500];
async function Q(e, t) {
  let n = Date.now(),
    r = crypto.randomUUID();
  return (
    await e.batch([
      e
        .prepare("DELETE FROM shifts WHERE player=? AND finished IS NULL")
        .bind(t),
      e
        .prepare(
          "DELETE FROM shifts WHERE ticket IN (SELECT ticket FROM shifts WHERE opened<? AND finished IS NULL LIMIT 1)",
        )
        .bind(n - K),
      e
        .prepare("INSERT INTO shifts(ticket,player,opened) VALUES(?,?,?)")
        .bind(r, t, n),
    ]),
    h({ ticket: r }, 201)
  );
}
async function q(e, t, n, r, i = !1, shard) {
  let s = () => (r ? (i ? h({ saved: !0 }) : C(e, t, 1, shard)) : h({ step: o }));
  if (!T(n, ["ticket", "step", "centis", "job"])) return a("invalid-progress");
  let { ticket: p, step: o, centis: c, job: f } = n;
  if (
    typeof p != "string" ||
    !ue.test(p) ||
    !Number.isSafeInteger(o) ||
    o < 1 ||
    o > 5 ||
    r !== (o === 5) ||
    !Number.isSafeInteger(c) ||
    c < 1 ||
    c > 6e3 ||
    !f ||
    typeof f != "object" ||
    !T(f, V)
  )
    return a("invalid-progress");
  let d = Object.fromEntries(V.map((b) => [b, f[b]])),
    l = await L(JSON.stringify([o, c, d])),
    m = await e
      .prepare(
        "SELECT opened,step,progress,receipt FROM shifts WHERE ticket=? AND player=?",
      )
      .bind(p, t)
      .first(),
    E = Date.now();
  if (!m || E - m.opened > K) return a("unavailable-run", 409);
  if (m.step === o && m.receipt === l) return s();
  if (m.step !== o - 1) return a("out-of-order", 409);
  let S = JSON.parse(m.progress),
    u = S.at(-1)?.centis || 0;
  if (c - u < de[o - 1] || E - m.opened + 3500 < Math.max(c * 10, me[o - 1]))
    return a("timing", 409);
  S.push({ job: d, centis: c });
  let g = S.map((b) => b.job),
    R = Array.from({ length: 5 - o }, () => ({
      stars: 0,
      crossed: !1,
      clean: !0,
      result: "GOOD",
      beats: 0,
      perfect: 0,
      taps: 0,
    })),
    N = Z({ centis: r ? c : 6e3, jobs: [...g, ...R] });
  if (!N) return a("invalid-score");
  if (r) {
    let { points: b } = N,
      [D] = await e.batch([
        e
          .prepare(
            `UPDATE shifts SET progress='[]',step=5,finished=?,receipt=?,points=?,centis=?
     WHERE ticket=? AND player=? AND step=4 AND finished IS NULL RETURNING step`,
          )
          .bind(E, l, b, c, p, t),
        e
          .prepare(
            `UPDATE players SET best_points=?,best_centis=?,best_at=?
     WHERE id=? AND (best_points IS NULL OR best_points<? OR (best_points=? AND best_centis>?))
     AND EXISTS(SELECT 1 FROM shifts WHERE ticket=? AND player=? AND receipt=? AND finished IS NOT NULL)`,
          )
          .bind(b, c, E, t, b, b, c, p, t, l),
        e
          .prepare(
            `DELETE FROM shifts WHERE player=? AND finished IS NOT NULL AND ticket<>? AND ticket NOT IN
      (SELECT ticket FROM shifts WHERE player=? AND finished IS NOT NULL ORDER BY points DESC,centis,finished,ticket LIMIT 10)`,
          )
          .bind(t, p, t),
      ]);
    if (D.results?.length) return s();
  } else if (
    await e
      .prepare(
        `UPDATE shifts SET progress=?,step=?,receipt=?
    WHERE ticket=? AND player=? AND step=? AND finished IS NULL RETURNING step`,
      )
      .bind(JSON.stringify(S), o, l, p, t, o - 1)
      .first()
  )
    return h({ step: o });
  return (
    await e
      .prepare(
        "SELECT step FROM shifts WHERE ticket=? AND player=? AND receipt=?",
      )
      .bind(p, t, l)
      .first()
  )?.step !== o
    ? a("unavailable-run", 409)
    : s();
}
var ee = new Set(["profile", "rename", "erase", "start", "stamp", "finish"]),
  I = async (e, t) => (await e.limit({ key: t })).success,
  x = ({ nickname: e, tag: t }) => ({ nickname: e, tag: t });
async function he(e, t, n) {
  let r = M(32),
    i = await L(r);
  for (let s = 0; s < 4; s++) {
    let p = M(3).toUpperCase(),
      o = await e
        .prepare(
          `INSERT INTO players(session_hash,nickname,tag,last_seen)
   VALUES(?,?,?,?) ON CONFLICT(tag) DO NOTHING RETURNING nickname,tag`,
        )
        .bind(i, t, p, n)
        .first();
    if (o) return h({ profile: x(o) }, 201, O(r));
  }
  return a("busy", 503);
}
async function te(e, t) {
  let n = new URL(e.url),
    r = n.pathname.slice(5),
    i = t.DB;
  if (!i || !t.API_LIMIT || !t.PROFILE_LIMIT || !t.PLAY_LIMIT || !t.EDGE_LIMIT)
    return a("rankings-offline", 503);
  try {
    if (!ee.has(r) && r !== "ranking") return a("route", 404);
    let s = e.method === "POST";
    if (
      s ? !ee.has(r) : e.method !== "GET" || !["profile", "ranking"].includes(r)
    )
      return a("method", 405);
    if (r !== "ranking" && n.search) return a("query");
    let p = n.searchParams.get("page") ?? "1";
    if (
      r === "ranking" &&
      (!/^[1-9][0-9]{0,6}$/.test(p) ||
        Number(p) > 1e6 ||
        n.searchParams.size > 1 ||
        [...n.searchParams.keys()].some((g) => g !== "page"))
    )
      return a("page");
    let o = e.headers.get("Sec-Fetch-Site");
    if (
      s &&
      (e.headers.get("Origin") !== n.origin ||
        (o && o !== "same-origin") ||
        e.headers.get("X-Yukimicho") !== "1")
    )
      return a("origin", 403);
    if (!s && o && o !== "same-origin" && o !== "none") return a("origin", 403);
    let c = Date.now(),
      f = c - H * 1e3,
      d = await L(
        Math.floor(c / 864e5) +
          "|" +
          lineOf(e.headers.get("CF-Connecting-IP")),
      ),
      shard = d.slice(0, 2);
    if (!(await I(t.API_LIMIT, d))) return a("rate-limit", 429);
    if (
      s &&
      ["profile", "rename", "erase"].includes(r) &&
      !(await I(t.PROFILE_LIMIT, d))
    )
      return a("rate-limit", 429);
    let l = s ? await W(e) : null;
    if (l instanceof Response) return l;
    let m = j(e),
      E = m ? await L(m) : null;
    if (!E && !s && r === "profile") return h({ profile: null });
    if (!E && s && r !== "profile") return a("register-first", 401);
    let S =
      r === "ranking"
        ? "board"
        : r === "erase"
          ? "erase"
          : s && ["stamp", "finish"].includes(r)
            ? "progress"
            : "entry";
    if (!(await I(t.EDGE_LIMIT, S))) return a("rate-limit", 429);
    let u = E
      ? await i
          .prepare(
            "SELECT id,nickname,tag,last_seen,best_points FROM players WHERE session_hash=? AND last_seen>=?",
          )
          .bind(E, f)
          .first()
      : null;
    if (!s) {
      if (r === "profile") {
        if (!u) return h({ profile: null }, 200, E ? O("") : {});
        let g =
          c - u.last_seen >= 864e5 && !(await A(i, "refresh", { now: c, shard }));
        g &&
          (await i
            .prepare("UPDATE players SET last_seen=? WHERE id=?")
            .bind(c, u.id)
            .run());
        let R = g ? m : null;
        return h({ profile: x(u) }, 200, R ? O(R) : {});
      }
      return await C(i, u?.best_points != null ? u.id : 0, Number(p), shard);
    }
    if (r === "profile" || r === "rename") {
      if (!T(l, ["nickname"])) return a("name");
      let g = U(l.nickname);
      if (!g) return a("name");
      if (r === "profile") {
        if (u) return a("already-registered", 409);
        let y = await A(i, "register", { now: c, shard });
        return (
          y ||
          (await i
            .prepare(
              "DELETE FROM players WHERE id IN (SELECT id FROM players WHERE last_seen<? ORDER BY last_seen LIMIT 1)",
            )
            .bind(f)
            .run(),
          await he(i, g, c))
        );
      }
      if (!u) return a("register-first", 401);
      if (g === u.nickname) return h({ profile: x(u) });
      let R = await A(i, "rename", { now: c, shard });
      if (R) return R;
      let N = await i
        .prepare(
          "UPDATE players SET nickname=? WHERE id=? AND session_hash=? RETURNING nickname,tag",
        )
        .bind(g, u.id, E)
        .first();
      return N ? h({ profile: x(N) }) : a("register-first", 401);
    }
    return u
      ? r === "erase"
        ? !T(l, ["tag"]) || l.tag !== u.tag
          ? a("confirm")
          : (await i
              .prepare("DELETE FROM players WHERE id=? AND session_hash=?")
              .bind(u.id, E)
              .run(),
            h({ profile: null }, 200, O("")))
        : (await I(t.PLAY_LIMIT, E))
          ? r === "start"
            ? T(l, [])
              ? (await A(i, "start", { now: c, shard })) || (await Q(i, u.id))
              : a("payload")
            : await q(
                i,
                u.id,
                l,
                r === "finish",
                e.headers.get("Prefer") === "return=minimal",
                shard,
              )
          : a("rate-limit", 429)
      : a("register-first", 401);
  } catch (s) {
    return (
      console.error(
        JSON.stringify({
          event: "board_request_failed",
          type: s?.name || "unknown",
        }),
      ),
      a("rankings-offline", 503)
    );
  }
}
var Ge = {
  async fetch(e, t) {
    return new URL(e.url).pathname.startsWith("/api/")
      ? te(e, t)
      : ["GET", "HEAD"].includes(e.method)
        ? new URL(e.url).pathname === "/music.mp3"
          ? F(e, t.ASSETS)
          : t.ASSETS.fetch(e)
        : new Response(null, { status: 405 });
  },
};
export { Ge as default };
