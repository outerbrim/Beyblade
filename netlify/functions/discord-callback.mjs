// Discord sends the player back here. We swap the code for their Discord id, name and avatar,
// then hand the app a signed session token (valid 90 days) in the URL hash.
import { sign, verify, missingSetup } from "../lib/auth.mjs";
export const config = { path: "/api/discord-callback" };
const UA = { "User-Agent": "beyx-tracker (netlify, 1.0)" };
export default async (req) => {
  const bad = missingSetup(["DISCORD_CLIENT_ID", "DISCORD_CLIENT_SECRET", "SESSION_SECRET"]);
  if (bad) return bad;
  const u = new URL(req.url), origin = u.origin;
  const fail = () => Response.redirect(origin + "/#autherr=1", 302);
  const code = u.searchParams.get("code");
  if (!code || !verify(u.searchParams.get("state"))) return fail();
  try {
    const tr = await fetch("https://discord.com/api/oauth2/token", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded", ...UA },
      body: new URLSearchParams({
        client_id: Netlify.env.get("DISCORD_CLIENT_ID"),
        client_secret: Netlify.env.get("DISCORD_CLIENT_SECRET"),
        grant_type: "authorization_code",
        code,
        redirect_uri: origin + "/api/discord-callback",
      }),
    });
    if (!tr.ok) return fail();
    const { access_token } = await tr.json();
    const ur = await fetch("https://discord.com/api/users/@me", { headers: { Authorization: "Bearer " + access_token, ...UA } });
    if (!ur.ok) return fail();
    const d = await ur.json();
    const avatar = d.avatar ? `https://cdn.discordapp.com/avatars/${d.id}/${d.avatar}.png?size=96` : "";
    const token = sign({ uid: d.id, name: d.global_name || d.username, avatar, exp: Date.now() + 90 * 864e5 });
    return Response.redirect(origin + "/#auth=" + token, 302);
  } catch { return fail(); }
};
