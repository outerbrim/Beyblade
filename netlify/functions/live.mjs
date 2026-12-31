// Live matches between two signed-in phones.
//   POST /api/live {op:"create", set}      → host starts a match, gets a join code
//   POST /api/live {op:"join", code}       → the other player joins as Player 2
//   GET  /api/live?code=ABCDE&since=v      → current view (204 if nothing changed since version v)
//   POST /api/live {code, op, v, ...}      → lineup / order / keep / pick / score / fault / minus / undo / rematch / leave
// Each match is one blob. Writes use the blob's etag, so two phones tapping at once can't overwrite each other.
import { getStore } from "@netlify/blobs";
import { verify } from "../lib/auth.mjs";
import { apply, view, emptyLU, replay } from "../lib/match.mjs";
import { recordResult } from "../lib/tourney.mjs";
export const config = { path: "/api/live" };
const ALPHA = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
const newCode = () => Array.from({ length: 5 }, () => ALPHA[Math.floor(Math.random() * ALPHA.length)]).join("");
const json = (o, status = 200) => Response.json(o, { status });
const err = (msg, status = 400) => json({ error: msg }, status);
const STRICT = new Set(["score", "fault", "minus", "undo", "rematch"]); // must be based on the latest version

export default async (req) => {
  if (!Netlify.env.get("SESSION_SECRET")) return err("SESSION_SECRET is not set in Netlify", 500);
  const me = verify((req.headers.get("authorization") || "").replace("Bearer ", ""));
  if (!me) return err("unauthorized", 401);
  const store = getStore({ name: "beyx-live", consistency: "strong" });
  const who = { uid: me.uid, name: String(me.name || "Player").slice(0, 40), avatar: me.avatar || "" };
  const sideOf = (m) => (m.host.uid === me.uid ? 0 : m.guest?.uid === me.uid ? 1 : -1);

  if (req.method === "GET") {
    const u = new URL(req.url), code = (u.searchParams.get("code") || "").toUpperCase();
    const r = await store.getWithMetadata("m/" + code, { type: "json" });
    if (!r) return err("No match with that code", 404);
    const side = sideOf(r.data); if (side < 0) return err("You're not in this match", 403);
    if (u.searchParams.get("since") === String(r.data.v)) return new Response(null, { status: 204 });
    return json(view(r.data, side));
  }
  if (req.method !== "POST") return err("method not allowed", 405);
  let b; try { b = await req.json(); } catch { return err("bad request"); }

  if (b.op === "create") {
    const s = b.set || {};
    const m = { code: "", v: 1, game: 1, created: Date.now(), host: who, guest: null, rounds: [], done: false, winner: -1, lu: [emptyLU(), emptyLU()],
      set: { ptw: Math.min(12, Math.max(1, +s.ptw || 4)), fl: Math.min(5, Math.max(1, +s.fl || 2)), sets: Math.min(5, Math.max(1, +s.sets || 1)),
             mode: s.mode === "competitive" ? "competitive" : "casual", om: ["cycle", "fixed", "pick"].includes(s.om) ? s.om : "cycle", stadium: String(s.stadium || "").slice(0, 40) } };
    for (let k = 0; k < 8; k++) {
      m.code = newCode();
      const w = await store.setJSON("m/" + m.code, m, { onlyIfNew: true });
      if (w?.modified !== false) return json(view(m, 0));
    }
    return err("Couldn't make a code, try again", 500);
  }

  // A live tournament pairing: either player opens (or reopens) the live match for it. Player A is always side 0.
  if (b.op === "tmatch") {
    const tcode = String(b.tcode || "").toUpperCase();
    const tr = await store.getWithMetadata("t/" + tcode, { type: "json" });
    if (!tr) return err("No tournament with that code", 404);
    const t = tr.data, pr = t.pairs.find((p) => p.id === b.pair);
    if (!pr || !pr.b) return err("No such match");
    if (pr.result) return err("That match already has a result");
    const pa = t.players.find((p) => p.id === pr.a), pb = t.players.find((p) => p.id === pr.b);
    if (pa?.uid !== me.uid && pb?.uid !== me.uid) return err("You're not in this match", 403);
    if (!pa?.uid || !pb?.uid) return err("Both players need the app for a live match. Use Report result instead.");
    if (pr.live) {
      const ex = await store.getWithMetadata("m/" + pr.live, { type: "json" });
      if (ex && !ex.data.closed) return json(view(ex.data, ex.data.host.uid === me.uid ? 0 : 1));
    }
    const m = { code: "", v: 1, game: 1, created: Date.now(), host: { uid: pa.uid, name: pa.name, avatar: pa.avatar || "" }, guest: { uid: pb.uid, name: pb.name, avatar: pb.avatar || "" },
      rounds: [], done: false, winner: -1, lu: [emptyLU(), emptyLU()], tp: { code: tcode, pair: pr.id, name: t.name },
      set: { ptw: t.ptw, fl: 2, sets: 1, mode: "competitive", om: t.om, stadium: t.stadium || "" } };
    for (let k = 0; k < 8 && !m.code; k++) { const c = newCode(); const w = await store.setJSON("m/" + c, { ...m, code: c }, { onlyIfNew: true }); if (w?.modified !== false) m.code = c; }
    if (!m.code) return err("Couldn't start the match, try again", 500);
    // remember the match on the pairing so the other player lands in the same one
    for (let k = 0; k < 6; k++) {
      const r2 = await store.getWithMetadata("t/" + tcode, { type: "json" }); const t2 = r2.data, p2 = t2.pairs.find((p) => p.id === pr.id);
      if (p2.live && p2.live !== m.code) { const ex = await store.getWithMetadata("m/" + p2.live, { type: "json" }); if (ex && !ex.data.closed) return json(view(ex.data, ex.data.host.uid === me.uid ? 0 : 1)); }
      p2.live = m.code; t2.v++;
      const w = await store.setJSON("t/" + tcode, t2, { onlyIfMatch: r2.etag }); if (w?.modified !== false) break;
    }
    return json(view(m, pa.uid === me.uid ? 0 : 1));
  }

  const code = String(b.code || "").toUpperCase().trim();
  for (let attempt = 0; attempt < 6; attempt++) {
    const r = await store.getWithMetadata("m/" + code, { type: "json" });
    if (!r) return err("No match with that code", 404);
    const m = r.data;
    let side = sideOf(m);
    const wasDone = !!m.done, wasWinner = m.winner;
    if (b.op === "join") {
      if (side === 0) return err("That's your own match. Share the code with your opponent.");
      if (side < 0) { if (m.guest) return err("That match already has two players"); m.guest = who; side = 1; }
    } else if (side < 0) return err("You're not in this match", 403);
    else if (b.op === "leave") { if (side === 1 && !m.rounds.length) m.guest = null; else m.closed = true; }
    else {
      if (m.closed) return err("This live match has ended");
      // a tap based on an out-of-date score (the other phone scored first) is refused, so a point is never counted twice
      if (b.op === "rematch" && m.tp) return err("Tournament matches don't have rematches");
      if (STRICT.has(b.op) && (b.n !== m.rounds.length || b.game !== (m.game || 1))) return json({ error: "stale", view: view(m, side) }, 409);
      try { apply(m, side, b); } catch (e) { if (typeof e === "string") return json({ error: e, view: view(m, side) }, 400); throw e; }
    }
    m.v++; m.updated = Date.now();
    const w = await store.setJSON("m/" + code, m, { onlyIfMatch: r.etag });
    if (w?.modified === false) continue; // the other phone wrote first: re-read and apply again
    // a tournament match that just ended (or was undone) updates the tournament
    if (m.tp && (m.done !== wasDone || (m.done && m.winner !== wasWinner))) {
      const st = replay(m), sc = m.set.sets > 1 ? st.sets : st.score;
      const tr = await store.getWithMetadata("t/" + m.tp.code, { type: "json" });
      const pr = tr?.data.pairs.find((p) => p.id === m.tp.pair);
      if (pr) await recordResult(store, m.tp.code, m.tp.pair, m.done ? { w: m.winner === 0 ? pr.a : pr.b, score: sc, by: "live", at: Date.now() } : null);
    }
    return json(view(m, side));
  }
  return err("Busy, try again", 503);
};
