// Live matches between two signed-in phones.
//   POST /api/live {op:"create", set}      → host starts a match, gets a join code
//   POST /api/live {op:"join", code}       → the other player joins as Player 2
//   GET  /api/live?code=ABCDE&since=v      → current view (204 if nothing changed since version v)
//   POST /api/live {code, op, v, ...}      → lineup / order / keep / pick / score / fault / minus / undo / rematch / leave
// Each match is one blob. Writes use the blob's etag, so two phones tapping at once can't overwrite each other.
import { getStore } from "@netlify/blobs";
import { verify } from "../lib/auth.mjs";
import { apply, view, emptyLU } from "../lib/match.mjs";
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
             mode: s.mode === "competitive" ? "competitive" : "casual", om: ["cycle", "fixed", "pick"].includes(s.om) ? s.om : "cycle" } };
    for (let k = 0; k < 8; k++) {
      m.code = newCode();
      const w = await store.setJSON("m/" + m.code, m, { onlyIfNew: true });
      if (w?.modified !== false) return json(view(m, 0));
    }
    return err("Couldn't make a code, try again", 500);
  }

  const code = String(b.code || "").toUpperCase().trim();
  for (let attempt = 0; attempt < 6; attempt++) {
    const r = await store.getWithMetadata("m/" + code, { type: "json" });
    if (!r) return err("No match with that code", 404);
    const m = r.data;
    let side = sideOf(m);
    if (b.op === "join") {
      if (side === 0) return err("That's your own match. Share the code with your opponent.");
      if (side < 0) { if (m.guest) return err("That match already has two players"); m.guest = who; side = 1; }
    } else if (side < 0) return err("You're not in this match", 403);
    else if (b.op === "leave") { if (side === 1 && !m.rounds.length) m.guest = null; else m.closed = true; }
    else {
      if (m.closed) return err("This live match has ended");
      // a tap based on an out-of-date score (the other phone scored first) is refused, so a point is never counted twice
      if (STRICT.has(b.op) && (b.n !== m.rounds.length || b.game !== (m.game || 1))) return json({ error: "stale", view: view(m, side) }, 409);
      try { apply(m, side, b); } catch (e) { if (typeof e === "string") return json({ error: e, view: view(m, side) }, 400); throw e; }
    }
    m.v++; m.updated = Date.now();
    const w = await store.setJSON("m/" + code, m, { onlyIfMatch: r.etag });
    if (w?.modified === false) continue; // the other phone wrote first: re-read and apply again
    return json(view(m, side));
  }
  return err("Busy, try again", 503);
};
