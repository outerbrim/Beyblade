// Live tournament rules (Swiss, single elimination, Swiss + top cut), run on the server.
// Same rules as the tournaments in app.js, but results live on the pairing itself because the players are on
// different phones and accounts.
const rid = () => Math.random().toString(36).slice(2, 10);
const stagePairs = (t, s) => t.pairs.filter((p) => p.stage === s);
const lastRound = (t, s) => Math.max(0, ...stagePairs(t, s).map((p) => p.round));
export const resultOf = (pr) => (!pr.b ? (pr.a ? { w: pr.a, bye: true } : null) : pr.result || null);
const roundDone = (t, s, r) => stagePairs(t, s).filter((p) => p.round === r).every((p) => resultOf(p));
export const nameOf = (t, id) => t.players.find((p) => p.id === id)?.name || "?";

export function swissTable(t) {
  const rec = {};
  const R = (id) => (rec[id] = rec[id] || { id, name: nameOf(t, id), w: 0, l: 0, opps: [], bye: 0, pf: 0, pa: 0, dropped: t.dropped.includes(id) });
  t.players.forEach((p) => R(p.id));
  for (const pr of stagePairs(t, "swiss")) {
    const res = resultOf(pr); if (!res) continue;
    if (res.bye) { R(pr.a).w++; R(pr.a).bye++; continue; }
    const a = R(pr.a), b = R(pr.b); a.opps.push(pr.b); b.opps.push(pr.a);
    (res.w === pr.a ? a : b).w++; (res.w === pr.a ? b : a).l++;
    a.pf += res.score[0]; a.pa += res.score[1]; b.pf += res.score[1]; b.pa += res.score[0];
  }
  const rows = Object.values(rec);
  rows.forEach((r) => { r.buch = r.opps.reduce((n, o) => n + (rec[o]?.w || 0), 0); r.diff = r.pf - r.pa; delete r.opps; });
  return rows.sort((x, y) => y.w - x.w || y.buch - x.buch || y.diff - x.diff || x.name.localeCompare(y.name));
}
function pairSwiss(t) {
  const r = lastRound(t, "swiss") + 1, table = swissTable(t).filter((x) => !x.dropped);
  let order = table.map((x) => x.id);
  if (r === 1) for (let k = order.length - 1; k > 0; k--) { const j = Math.floor(Math.random() * (k + 1)); [order[k], order[j]] = [order[j], order[k]]; }
  const played = new Set(stagePairs(t, "swiss").filter((p) => p.b).flatMap((p) => [p.a + "|" + p.b, p.b + "|" + p.a]));
  const out = [];
  if (order.length % 2) {
    const rec = Object.fromEntries(table.map((x) => [x.id, x]));
    const k = [...order].reverse().find((id) => !rec[id].bye) || order[order.length - 1];
    order = order.filter((id) => id !== k); out.push([k, ""]);
  }
  const pairUp = (list) => { if (!list.length) return []; const [a, ...rest] = list;
    for (let j = 0; j < rest.length; j++) { if (played.has(a + "|" + rest[j])) continue; const sub = pairUp(rest.filter((_, k) => k !== j)); if (sub) return [[a, rest[j]], ...sub]; }
    return null; };
  let pairs = pairUp(order);
  if (!pairs) { pairs = []; for (let k = 0; k < order.length; k += 2) pairs.push([order[k], order[k + 1]]); }
  return [...pairs, ...out].map(([a, b], k) => ({ id: rid(), stage: "swiss", round: r, slot: k, a, b }));
}
function bracketOrder(size) { let a = [1]; while (a.length < size) { const n = a.length * 2 + 1; a = a.flatMap((x) => [x, n - x]); } return a; }
function startBracket(seeds) {
  let size = 2; while (size < seeds.length) size *= 2;
  const ord = bracketOrder(size), out = [];
  for (let k = 0; k < size / 2; k++) { let a = seeds[ord[2 * k] - 1] || "", b = seeds[ord[2 * k + 1] - 1] || ""; if (!a) [a, b] = [b, a]; out.push({ id: rid(), stage: "cut", round: 1, slot: k, a, b }); }
  return out;
}
function nextBracketRound(t) {
  const r = lastRound(t, "cut"), cur = stagePairs(t, "cut").filter((p) => p.round === r).sort((x, y) => x.slot - y.slot), out = [];
  for (let k = 0; k < cur.length / 2; k++) out.push({ id: rid(), stage: "cut", round: r + 1, slot: k, a: resultOf(cur[2 * k]).w, b: resultOf(cur[2 * k + 1]).w });
  return out;
}
export function state(t) {
  if (t.status === "open") return { msg: t.players.length < 2 ? "Waiting for players to join." : "Waiting for the organiser to start." };
  const f = t.format, sR = lastRound(t, "swiss"), cR = lastRound(t, "cut");
  if (f !== "elim" && cR === 0) {
    if (sR === 0) return { next: "swiss", label: "Pair round 1" };
    if (!roundDone(t, "swiss", sR)) return { msg: `Swiss round ${sR} of ${t.nSwiss} in progress.` };
    if (sR < t.nSwiss) return { next: "swiss", label: `Pair round ${sR + 1}` };
    if (f === "swiss") return { champ: swissTable(t)[0]?.id, msg: "Swiss rounds complete." };
    return { next: "cut", label: `Start top ${Math.min(t.cut, swissTable(t).filter((x) => !x.dropped).length)} cut` };
  }
  if (cR === 0) return { next: "cut", label: "Start bracket" };
  const cur = stagePairs(t, "cut").filter((p) => p.round === cR);
  if (!roundDone(t, "cut", cR)) return { msg: "Bracket in progress." };
  if (cur.length === 1) return { champ: resultOf(cur[0]).w };
  return { next: "bracket", label: "Next bracket round" };
}
// Pair whatever comes next. Returns false when there's nothing to pair.
export function pairNext(t) {
  const st = state(t); if (!st.next) return false;
  let add = [];
  if (st.next === "swiss") add = pairSwiss(t);
  else if (st.next === "cut") add = startBracket(t.format === "elim" ? t.players.map((p) => p.id).filter((id) => !t.dropped.includes(id)) : swissTable(t).filter((x) => !x.dropped).slice(0, t.cut).map((x) => x.id));
  else add = nextBracketRound(t);
  t.pairs.push(...add);
  return true;
}
// After a result: when a round is complete, the next one is paired straight away, and the tournament ends with a champion.
export function settle(t) {
  if (t.status !== "running") return;
  if (t.auto !== false) pairNext(t);
  if (state(t).champ) t.status = "done";
  else if (t.status === "done") t.status = "running";
}
export const latestStage = (t) => (lastRound(t, "cut") ? "cut" : "swiss");
export const latestRound = (t) => lastRound(t, latestStage(t));
export const isLatest = (t, pr) => pr.stage === latestStage(t) && pr.round === latestRound(t);
export function view(t, uid) {
  const me = t.players.find((p) => p.uid && p.uid === uid)?.id || "";
  return {
    code: t.code, v: t.v, name: t.name, format: t.format, nSwiss: t.nSwiss, cut: t.cut, ptw: t.ptw, om: t.om, stadium: t.stadium || "", status: t.status, created: t.created,
    organizer: { name: t.organizer.name }, isOrg: t.organizer.uid === uid, me,
    players: t.players.map((p) => ({ id: p.id, name: p.name, avatar: p.avatar || "", uid: p.uid || "", guest: !p.uid })),
    dropped: t.dropped, pairs: t.pairs, table: t.status === "open" || t.format === "elim" ? [] : swissTable(t), state: state(t),
  };
}
// Write a result from a live match (or clear it after an undo), with etag retries.
export async function recordResult(store, code, pairId, result) {
  for (let k = 0; k < 6; k++) {
    const r = await store.getWithMetadata("t/" + code, { type: "json" }); if (!r) return;
    const t = r.data, pr = t.pairs.find((p) => p.id === pairId); if (!pr) return;
    if (result) pr.result = result; else { if (!isLatest(t, pr)) return; delete pr.result; }
    settle(t); t.v++;
    const w = await store.setJSON("t/" + code, t, { onlyIfMatch: r.etag });
    if (w?.modified !== false) return;
  }
}
