// Live tournaments: players join with a code on their own phones, rounds are paired on the server and
// everyone's screen follows along.
//   POST /api/ltourney {op:"create", name, format, nSwiss, cut, ptw, om}   → organiser starts one, gets a code
//   GET  /api/ltourney?code=ABCDE&since=v                               → current view (anyone with the code can watch)
//   POST /api/ltourney {code, op, ...}  join · addguest · remove · start · next · undo · drop · report · clear · end
import { getStore } from "@netlify/blobs";
import { verify } from "../lib/auth.mjs";
import { view, settle, pairNext, isLatest, latestStage, latestRound } from "../lib/tourney.mjs";
export const config = { path: "/api/ltourney" };
const ALPHA = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
const newCode = () => Array.from({ length: 5 }, () => ALPHA[Math.floor(Math.random() * ALPHA.length)]).join("");
const json = (o, status = 200) => Response.json(o, { status });
const err = (msg, status = 400) => json({ error: msg }, status);
const clean = (s, n) => String(s || "").replace(/\s+/g, " ").trim().slice(0, n);

export default async (req) => {
  if (!Netlify.env.get("SESSION_SECRET")) return err("SESSION_SECRET is not set in Netlify", 500);
  const me = verify((req.headers.get("authorization") || "").replace("Bearer ", ""));
  if (!me) return err("unauthorized", 401);
  const store = getStore({ name: "beyx-live", consistency: "strong" });
  const who = { id: "u" + me.uid, uid: me.uid, name: clean(me.name, 40) || "Player", avatar: me.avatar || "" };

  if (req.method === "GET") {
    const u = new URL(req.url), code = (u.searchParams.get("code") || "").toUpperCase();
    const r = await store.getWithMetadata("t/" + code, { type: "json" });
    if (!r) return err("No tournament with that code", 404);
    if (u.searchParams.get("since") === String(r.data.v)) return new Response(null, { status: 204 });
    return json(view(r.data, me.uid));
  }
  if (req.method !== "POST") return err("method not allowed", 405);
  let b; try { b = await req.json(); } catch { return err("bad request"); }

  if (b.op === "create") {
    const format = ["swiss", "elim", "swisscut"].includes(b.format) ? b.format : "swiss";
    const t = { code: "", v: 1, created: Date.now(), organizer: { uid: me.uid, name: who.name }, name: clean(b.name, 60) || "Live tournament", format,
      nSwiss: Math.min(12, Math.max(0, +b.nSwiss || 0)), cut: [2, 4, 8, 16].includes(+b.cut) ? +b.cut : 4, ptw: Math.min(12, Math.max(1, +b.ptw || 4)),
      om: ["cycle", "fixed", "pick"].includes(b.om) ? b.om : "cycle", stadium: clean(b.stadium, 40), status: "open", players: b.play === false ? [] : [who], dropped: [], pairs: [], auto: true };
    for (let k = 0; k < 8; k++) {
      t.code = newCode();
      const w = await store.setJSON("t/" + t.code, t, { onlyIfNew: true });
      if (w?.modified !== false) return json(view(t, me.uid));
    }
    return err("Couldn't make a code, try again", 500);
  }

  const code = String(b.code || "").toUpperCase().trim();
  for (let attempt = 0; attempt < 6; attempt++) {
    const r = await store.getWithMetadata("t/" + code, { type: "json" });
    if (!r) return err("No tournament with that code", 404);
    const t = r.data, org = t.organizer.uid === me.uid, mine = t.players.find((p) => p.uid === me.uid);
    const pr = b.pair ? t.pairs.find((p) => p.id === b.pair) : null;
    const inPair = pr && mine && (pr.a === mine.id || pr.b === mine.id);
    const fail = (m) => json({ error: m, view: view(t, me.uid) }, 400);
    if (t.status === "closed" && b.op !== "join") return fail("This tournament has ended");
    switch (b.op) {
      case "join":
        if (mine) break;
        if (t.status !== "open") return fail("This tournament has already started. Ask the organiser to add you as a guest, or watch with the code.");
        if (t.players.length >= 128) return fail("The tournament is full");
        t.players.push(who); break;
      case "leave":
        if (!mine) break;
        if (t.status === "open") t.players = t.players.filter((p) => p.uid !== me.uid);
        else if (!t.dropped.includes(mine.id)) t.dropped.push(mine.id);
        break;
      case "addguest": {
        if (!org) return fail("Only the organiser can add guests");
        if (t.status !== "open") return fail("Players can't be added once it has started");
        const name = clean(b.name, 40); if (!name) return fail("Type a name");
        t.players.push({ id: "g" + Math.random().toString(36).slice(2, 9), name }); break;
      }
      case "remove":
        if (!org) return fail("Only the organiser can remove players");
        if (t.status !== "open") return fail("Once it has started, drop players instead");
        t.players = t.players.filter((p) => p.id !== b.pid); break;
      case "start":
        if (!org) return fail("Only the organiser can start it");
        if (t.status !== "open") return fail("It has already started");
        if (t.players.length < 2) return fail("You need at least 2 players");
        if (!t.nSwiss) t.nSwiss = Math.max(1, Math.ceil(Math.log2(t.players.length)));
        t.status = "running"; pairNext(t); break;
      case "next":
        if (!org) return fail("Only the organiser can pair rounds");
        if (!pairNext(t)) return fail("The current round isn't finished");
        t.auto = true; // later rounds pair themselves again
        break;
      case "undo": {
        if (!org) return fail("Only the organiser can undo a pairing");
        const s = latestStage(t), rr = latestRound(t);
        if (!rr) return fail("Nothing to undo");
        if (t.pairs.some((p) => p.stage === s && p.round === rr && p.b && p.result)) return fail("Clear that round's results first");
        t.pairs = t.pairs.filter((p) => !(p.stage === s && p.round === rr));
        t.auto = false; // re-pairing is the organiser's call now
        if (t.status === "done") t.status = "running";
        break;
      }
      case "auto": if (!org) return fail("Only the organiser can change this"); t.auto = !!b.on; settle(t); break;
      case "drop": {
        const pid = b.pid || mine?.id;
        if (!org && pid !== mine?.id) return fail("Only the organiser can drop other players");
        t.dropped = b.undrop ? t.dropped.filter((x) => x !== pid) : [...new Set([...t.dropped, pid])]; break;
      }
      case "report": {
        if (!pr || !pr.b) return fail("No such match");
        if (!org && !inPair) return fail("Only the organiser or the two players can report this result");
        const sa = Math.max(0, Math.min(99, +b.sa || 0)), sb = Math.max(0, Math.min(99, +b.sb || 0));
        if (sa === sb) return fail("There has to be a winner");
        pr.result = { w: sa > sb ? pr.a : pr.b, score: [sa, sb], by: who.name, at: Date.now() };
        settle(t); break;
      }
      case "clear":
        if (!pr) return fail("No such match");
        if (!org && !inPair) return fail("Only the organiser or the two players can clear this result");
        if (!isLatest(t, pr)) return fail("Only results in the current round can be cleared");
        delete pr.result; delete pr.live; if (t.status === "done") t.status = "running"; break;
      case "end": if (!org) return fail("Only the organiser can end it"); t.status = "closed"; break;
      default: return fail("Unknown action");
    }
    t.v++; t.updated = Date.now();
    const w = await store.setJSON("t/" + code, t, { onlyIfMatch: r.etag });
    if (w?.modified === false) continue;
    return json(view(t, me.uid));
  }
  return err("Busy, try again", 503);
};
