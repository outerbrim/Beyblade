import { createHmac, timingSafeEqual } from "node:crypto";
const mac = (p) => createHmac("sha256", Netlify.env.get("SESSION_SECRET")).update(p).digest("base64url");
export const sign = (o) => { const p = Buffer.from(JSON.stringify(o)).toString("base64url"); return p + "." + mac(p); };
export const verify = (t) => {
  try {
    const [p, s] = String(t).split(".");
    const e = mac(p);
    if (!s || s.length !== e.length || !timingSafeEqual(Buffer.from(s), Buffer.from(e))) return null;
    const o = JSON.parse(Buffer.from(p, "base64url").toString());
    return o.exp > Date.now() ? o : null;
  } catch { return null; }
};
// If a Netlify environment variable is missing, show a page saying which one, instead of crashing.
export const missingSetup = (names) => {
  const missing = names.filter((n) => !Netlify.env.get(n));
  if (!missing.length) return null;
  const list = missing.map((n) => `<li><code>${n}</code></li>`).join("");
  return new Response(`<!doctype html><meta name="viewport" content="width=device-width,initial-scale=1"><title>Sign-in isn't set up yet</title>
<body style="font-family:system-ui,sans-serif;max-width:560px;margin:40px auto;padding:0 20px;line-height:1.5">
<h1 style="font-size:1.4rem">Discord sign-in isn't set up yet</h1>
<p>Netlify didn't pass these settings to the sign-in function:</p><ul>${list}</ul>
<ol><li>In Netlify, open this site, then <b>Site configuration → Environment variables</b>.</li>
<li>Check each one above is there, spelled exactly like that, with <b>Functions</b> in its scopes and a value for <b>Production</b>.</li>
<li>Go to <b>Deploys → Trigger deploy → Deploy site</b>. Variables only reach the functions after a new deploy.</li></ol>
<p><a href="/">Back to the app</a></p></body>`, { status: 500, headers: { "Content-Type": "text/html; charset=utf-8" } });
};
