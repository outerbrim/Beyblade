// Each saved item (player, combo, match, photo, settings…) is its own blob at "<discord id>/<item id>".
//   GET  /api/sync                      → {items: [{id, etag}]}  what the server holds, cheap to compare
//   POST /api/sync {get: [ids]}         → {docs: {id: data}, etags: {id: etag}, more: [ids not sent yet]}
//   PUT  /api/sync {put: [{id, data}], del: [ids]} → {etags: {id: etag}}
// Every request needs the session token from discord-callback.
import { getStore } from "@netlify/blobs";
import { verify } from "../lib/auth.mjs";
export const config = { path: "/api/sync" };
const MAX_OUT = 4.5e6, MAX_ITEM = 1e6, MAX_BATCH = 300;
const key = (uid, id) => uid + "/" + encodeURIComponent(id);
const json = (o, status = 200) => Response.json(o, { status });

export default async (req) => {
  if (!Netlify.env.get("SESSION_SECRET")) return new Response("SESSION_SECRET is not set in Netlify", { status: 500 });
  const s = verify((req.headers.get("authorization") || "").replace("Bearer ", ""));
  if (!s) return new Response("unauthorized", { status: 401 });
  const store = getStore({ name: "beyx", consistency: "strong" });
  const prefix = s.uid + "/";

  if (req.method === "GET") {
    const items = [];
    for await (const page of store.list({ prefix, paginate: true }))
      for (const b of page.blobs) items.push({ id: decodeURIComponent(b.key.slice(prefix.length)), etag: b.etag });
    return json({ items });
  }

  let body;
  try { body = await req.json(); } catch { return new Response("bad request", { status: 400 }); }

  if (req.method === "POST") {
    const ids = (Array.isArray(body.get) ? body.get : []).filter(x => typeof x === "string");
    const docs = {}, etags = {}, more = [];
    let size = 0;
    for (const id of ids) {
      if (size > MAX_OUT) { more.push(id); continue; }
      const r = await store.getWithMetadata(key(s.uid, id), { type: "text" });
      if (!r) continue;
      docs[id] = JSON.parse(r.data); etags[id] = r.etag; size += r.data.length;
    }
    return json({ docs, etags, more });
  }

  if (req.method === "PUT") {
    const put = (Array.isArray(body.put) ? body.put : []).slice(0, MAX_BATCH);
    const del = (Array.isArray(body.del) ? body.del : []).slice(0, MAX_BATCH);
    const etags = {};
    for (const it of put) {
      if (!it || typeof it.id !== "string" || !it.id || it.id.length > 200) continue;
      const text = JSON.stringify(it.data ?? null);
      if (text.length > MAX_ITEM) return new Response("item too big: " + it.id, { status: 413 });
      const w = await store.set(key(s.uid, it.id), text);
      etags[it.id] = w?.etag || (await store.getMetadata(key(s.uid, it.id)))?.etag || "";
    }
    for (const id of del) if (typeof id === "string") await store.delete(key(s.uid, id));
    return json({ etags });
  }
  return new Response("method not allowed", { status: 405 });
};
