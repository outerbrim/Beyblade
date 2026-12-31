// Live match rules, run on the server so neither phone can see the other's secret order.
// Mirrors the scorer in app.js: decks of 3, orders per cycle of 3 rounds, launch errors, −1, sets.
export const PTS = { spin: 1, burst: 2, over: 2, xtreme: 3 };
export const emptyLU = () => ({ kind: "", name: "", combos: [], orders: [], pick: "" });
const isDeck = (l) => l.kind === "deck" || l.kind === "quick";
export const realRounds = (m) => m.rounds.filter((r) => r.t !== "fault" && r.t !== "minus" && r.t !== "penalty").length;
export const cyclePos = (m) => { const r = realRounds(m); return { r, c: Math.floor(r / 3), pos: r % 3 }; };
export function orderNow(m, i) {
  const l = m.lu[i]; if (!isDeck(l) || m.set.om === "pick") return null;
  const { c } = cyclePos(m); return m.set.om === "fixed" ? l.orders[0] || null : l.orders[c] || null;
}
const snapOf = (l, id) => l.combos.find((c) => c.id === id) || null;
export function live(m, i) {
  const l = m.lu[i];
  if (l.kind === "combo") return l.combos[0] || null;
  if (!isDeck(l)) return null;
  if (m.set.om === "pick") return snapOf(l, l.pick);
  const o = orderNow(m, i); return o ? snapOf(l, o[cyclePos(m).pos]) : null;
}
export function needs(m, i) {
  const l = m.lu[i];
  if (!l.kind) return "deck";
  if (l.kind === "combo") return l.combos[0] ? "" : "deck";
  if (!isDeck(l)) return "";
  if (m.set.om === "pick") return l.pick ? "" : "pick";
  if (!l.orders[0]) return "order";
  if (m.set.om === "cycle" && !orderNow(m, i)) return "reshuffle";
  return "";
}
export function replay(m) {
  const st = { score: [0, 0], faults: [0, 0], sets: [0, 0], setLog: [], pts: [0, 0] };
  const need = m.set.sets > 1 ? m.set.sets : 1;
  for (const r of m.rounds) {
    if (r.t === "fault") { st.faults[r.s]++; continue; }
    if (r.t === "minus") { st.score[r.s] = Math.max(0, st.score[r.s] - 1); st.pts[r.s] = Math.max(0, st.pts[r.s] - 1); continue; }
    st.score[r.s] += r.pts; st.pts[r.s] += r.pts; st.faults = [0, 0];
    if (need > 1 && st.score[r.s] >= m.set.ptw) { st.sets[r.s]++; st.setLog.push([...st.score]); if (st.sets[r.s] < need) st.score = [0, 0]; }
  }
  return st;
}
function checkWin(m) {
  const st = replay(m), need = m.set.sets > 1 ? m.set.sets : 1;
  const w = need > 1 ? (st.sets[0] >= need ? 0 : st.sets[1] >= need ? 1 : -1) : st.score[0] >= m.set.ptw ? 0 : st.score[1] >= m.set.ptw ? 1 : -1;
  m.done = w >= 0; m.winner = w;
}
const cleanSnap = (c) => ({ id: String(c.id || "").slice(0, 60), label: String(c.label || "").slice(0, 80), b: String(c.b || ""), o: String(c.o || ""), a: String(c.a || ""), r: String(c.r || ""), t: String(c.t || "") });
// Apply one action from player `side` (0 = host, 1 = guest). Throws a message string if it isn't allowed.
export function apply(m, side, b) {
  const l = m.lu[side], started = m.rounds.length > 0 && !m.done;
  switch (b.op) {
    case "lineup": {
      if (started) throw "Decks are locked once scoring starts";
      const kind = ["deck", "quick", "combo", "none"].includes(b.kind) ? b.kind : "";
      const combos = (Array.isArray(b.combos) ? b.combos : []).slice(0, kind === "combo" ? 1 : 3).map(cleanSnap);
      if ((kind === "deck" || kind === "quick") && combos.length !== 3) throw "A deck needs 3 beys";
      m.lu[side] = { ...emptyLU(), kind, name: String(b.name || "").slice(0, 60), combos };
      break;
    }
    case "order": {
      if (m.done) throw "The match is over";
      const { r, c, pos } = cyclePos(m);
      if (pos !== 0 || (m.set.om === "fixed" && r > 0)) throw "You can only change your order between cycles";
      const ids = (Array.isArray(b.order) ? b.order : []).map(String);
      if (ids.length !== l.combos.length || new Set(ids).size !== ids.length || !ids.every((id) => snapOf(l, id))) throw "Pick each bey once";
      const slot = m.set.om === "fixed" ? 0 : c;
      l.orders = [...l.orders]; l.orders[slot] = ids; if (r === 0) l.orders.length = 1;
      break;
    }
    // (there is no "keep": after every 3 rounds each player must submit their order again, even if it's the same)
    case "pick": { if (m.set.om !== "pick") throw "Not a pick-each-round match"; l.pick = snapOf(l, b.id) ? String(b.id) : ""; break; }
    case "score": {
      if (m.done) throw "The match is over";
      const s = b.side === 1 ? 1 : 0, type = PTS[b.type] ? b.type : null; if (!type) throw "Unknown point";
      const k = [0, 1].findIndex((i) => needs(m, i)); if (k >= 0) throw "Both players need to be ready first";
      m.rounds.push({ s, t: type, pts: PTS[type], c: [live(m, 0), live(m, 1)], at: Date.now() });
      if (m.set.om === "pick") m.lu.forEach((x) => { x.pick = ""; });
      checkWin(m); break;
    }
    case "fault": {
      if (m.done) throw "The match is over";
      const s = b.side === 1 ? 1 : 0, st = replay(m);
      m.rounds.push({ s, t: "fault", pts: 0, at: Date.now() });
      if (st.faults[s] + 1 >= m.set.fl) m.rounds.push({ s: 1 - s, t: "penalty", pts: 1, c: [live(m, 0), live(m, 1)], at: Date.now() });
      checkWin(m); break;
    }
    case "minus": {
      if (m.done) throw "The match is over";
      const s = b.side === 1 ? 1 : 0; if (!replay(m).score[s]) throw "Already on 0";
      m.rounds.push({ s, t: "minus", pts: -1, at: Date.now() }); break;
    }
    case "undo": { if (!m.rounds.length) throw "Nothing to undo"; m.rounds.pop(); checkWin(m); break; }
    case "stadium": { if (m.rounds.length && !m.done) throw "Change the stadium before scoring starts"; m.set.stadium = String(b.stadium || "").slice(0, 40); break; }
    case "rematch": { m.rounds = []; m.done = false; m.winner = -1; m.game = (m.game || 1) + 1; m.lu.forEach((x) => { x.orders = []; x.pick = ""; }); break; }
    default: throw "Unknown action";
  }
}
// What player `side` is allowed to see: their own order in full; of the opponent, only beys already played
// and the current one once both are ready.
export function view(m, side) {
  const st = replay(m), { pos } = cyclePos(m), nd = [needs(m, 0), needs(m, 1)], ready = !nd[0] && !nd[1];
  const cards = (i) => {
    const l = m.lu[i];
    if (m.set.om === "pick" && isDeck(l)) return [{ k: 0, state: "now", ready: !!l.pick, combo: i === side || ready ? snapOf(l, l.pick) : null }];
    const o = orderNow(m, i); if (!o) return [];
    return o.map((id, k) => ({ k, state: k < pos ? "done" : k === pos ? "now" : "later", combo: i === side || k < pos || (k === pos && ready) ? snapOf(l, id) : null }));
  };
  const pub = (i) => {
    const l = m.lu[i], base = { kind: l.kind, name: l.name, count: l.combos.length, cards: cards(i) };
    return i === side ? { ...base, combos: l.combos, orders: l.orders, pick: l.pick } : base;
  };
  return {
    code: m.code, v: m.v, side, game: m.game || 1, set: m.set, closed: !!m.closed, tp: m.tp || null,
    players: [m.host, m.guest].map((p) => (p ? { name: p.name, avatar: p.avatar, uid: p.uid } : null)),
    st, rounds: m.rounds, done: m.done, winner: m.winner, needs: nd, cycle: cyclePos(m), lu: [pub(0), pub(1)],
  };
}
