// Blader code accounts: a nickname plus a secret code, for players without Discord (for example kids).
// No email, real name or age is stored. A signed-in player can add bladers to their Family and see or reset
// their codes, so a lost code can be recovered.
//   POST /api/blader {op:"create", name}                 → new account (anyone)          → {token, code, name}
//   POST /api/blader {op:"login", code}                  → sign in with a code            → {token, name}
//   POST /api/blader {op:"mycode"}            (signed in as a blader)                     → {code}
//   GET  /api/blader                          (signed in)  → the bladers in my Family     → {family:[{uid,name,code}]}
//   POST /api/blader {op:"family-add", name}  (signed in)  → new blader linked to me      → {uid, name, code}
//   POST /api/blader {op:"family-reset", uid} (their guardian) → new code, old one stops working
//   POST /api/blader {op:"family-link", code} (signed in)  → add an existing blader to my Family
//   POST /api/blader {op:"family-remove", uid} (their guardian) → unlink (their account and data stay)
import { getStore } from "@netlify/blobs";
import { createHash, randomInt } from "node:crypto";
import { sign, verify } from "../lib/auth.mjs";
export const config = { path: "/api/blader" };
const ALPHA = "ABCDEFGHJKMNPQRSTUVWXYZ23456789"; // no 0/O, 1/I/L
const newCode = () => Array.from({ length: 8 }, () => ALPHA[randomInt(ALPHA.length)]).join("");
const tidy = (c) => String(c || "").toUpperCase().replace(/[^A-Z0-9]/g, "");
const hash = (c) => createHash("sha256").update("bxt-blader:" + tidy(c)).digest("hex");
const fmt = (c) => c.slice(0, 4) + "-" + c.slice(4);
const json = (o, status = 200) => Response.json(o, { status });
const err = (msg, status = 400) => json({ error: msg }, status);
const nick = (n) => String(n || "").replace(/[<>]/g, "").replace(/\s+/g, " ").trim().slice(0, 24);
const token = (a) => sign({ uid: a.uid, name: a.name, avatar: "", blader: true, exp: Date.now() + 365 * 864e5 });

export default async (req) => {
  if (!Netlify.env.get("SESSION_SECRET")) return err("SESSION_SECRET is not set in Netlify", 500);
  const store = getStore({ name: "beyx-accounts", consistency: "strong" });
  const me = verify((req.headers.get("authorization") || "").replace("Bearer ", ""));
  const make = async (name, guardian) => {
    for (let k = 0; k < 6; k++) {
      const code = newCode(), uid = "b" + newCode().toLowerCase() + newCode().toLowerCase().slice(0, 4);
      const w = await store.setJSON("code/" + hash(code), { uid }, { onlyIfNew: true });
      if (w?.modified === false) continue;
      const a = { uid, name, code, guardian: guardian || "", created: Date.now() };
      await store.setJSON("acct/" + uid, a);
      if (guardian) await store.setJSON(`fam/${guardian}/${uid}`, { uid });
      return a;
    }
    throw new Error("Couldn't make a code");
  };
  const acctByCode = async (code) => { const c = await store.get("code/" + hash(code), { type: "json" }); return c ? store.get("acct/" + c.uid, { type: "json" }) : null; };
  const mineOnly = async (uid) => { const a = await store.get("acct/" + uid, { type: "json" }); return a && me && a.guardian === me.uid ? a : null; };

  if (req.method === "GET") {
    if (!me) return err("unauthorized", 401);
    const family = [];
    for await (const page of store.list({ prefix: `fam/${me.uid}/`, paginate: true }))
      for (const b of page.blobs) { const a = await store.get("acct/" + b.key.split("/").pop(), { type: "json" }); if (a && a.guardian === me.uid) family.push({ uid: a.uid, name: a.name, code: fmt(a.code), created: a.created }); }
    return json({ family: family.sort((x, y) => x.created - y.created) });
  }
  if (req.method !== "POST") return err("method not allowed", 405);
  let b; try { b = await req.json(); } catch { return err("bad request"); }

  switch (b.op) {
    case "create": {
      const name = nick(b.name); if (!name) return err("Pick a nickname");
      const a = await make(name, "");
      return json({ token: token(a), code: fmt(a.code), name: a.name });
    }
    case "login": {
      if (tidy(b.code).length !== 8) return err("Blader codes have 8 letters and numbers");
      const a = await acctByCode(b.code);
      if (!a) return err("That code doesn't match an account. Check it and try again.", 404);
      return json({ token: token(a), name: a.name });
    }
    case "mycode": {
      if (!me?.blader) return err("unauthorized", 401);
      const a = await store.get("acct/" + me.uid, { type: "json" });
      return a ? json({ code: fmt(a.code), name: a.name, guardian: !!a.guardian }) : err("Account not found", 404);
    }
  }
  if (!me) return err("unauthorized", 401);
  switch (b.op) {
    case "family-add": {
      const name = nick(b.name); if (!name) return err("Pick a nickname");
      const a = await make(name, me.uid);
      return json({ uid: a.uid, name: a.name, code: fmt(a.code) });
    }
    case "family-link": {
      const a = await acctByCode(b.code);
      if (!a) return err("That code doesn't match an account", 404);
      if (a.uid === me.uid) return err("That's your own code");
      if (a.guardian && a.guardian !== me.uid) return err("That blader is already in someone else's family");
      a.guardian = me.uid; await store.setJSON("acct/" + a.uid, a); await store.setJSON(`fam/${me.uid}/${a.uid}`, { uid: a.uid });
      return json({ uid: a.uid, name: a.name, code: fmt(a.code) });
    }
    case "family-reset": {
      const a = await mineOnly(b.uid); if (!a) return err("Not in your family", 403);
      let code = "";
      for (let k = 0; k < 6 && !code; k++) { const c = newCode(); const w = await store.setJSON("code/" + hash(c), { uid: a.uid }, { onlyIfNew: true }); if (w?.modified !== false) code = c; }
      if (!code) return err("Couldn't make a code, try again", 500);
      await store.delete("code/" + hash(a.code));
      a.code = code; await store.setJSON("acct/" + a.uid, a);
      return json({ uid: a.uid, name: a.name, code: fmt(code) });
    }
    case "family-remove": {
      const a = await mineOnly(b.uid); if (!a) return err("Not in your family", 403);
      a.guardian = ""; await store.setJSON("acct/" + a.uid, a); await store.delete(`fam/${me.uid}/${a.uid}`);
      return json({ ok: true });
    }
  }
  return err("Unknown action");
};
