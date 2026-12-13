// BELL OF THE SEVEN ACTS — run state and combat rules. ENCORE METER is the twist.
import { CARDS, RELICS, STATIONS, FOES, STARTER_DECK } from './cards.js';
import { mulberry32, shuffle } from './random.js';

export const byId = id => CARDS.find(c => c.id === id);

export function newRun(seed = 5) {
  const rng = mulberry32(seed);
  return {
    seed, rng, screen: 'combat', station: 4, // cover opens mid-run at ACT V
    hp: 18, maxHp: 64, gold: 137, steam: 2, maxSteam: 3, block: 6, pressure: 4,
    deck: shuffle([...STARTER_DECK, 'requiem-bell', 'glass-note', 'ashen-veil', 'minor-key'], rng),
    hand: [], discard: [], exhaust: [], powers: ['encore-meter'],
    relics: ['brass-key', 'pressure-gauge', 'ghost-whistle', 'boiler-tooth', 'golden-mask'],
    foes: [], turn: 3, log: 'The organ wraith winds up. Block or burn.',
    selected: 2, hover: -1, reward: [], message: '', score: 4120,
  };
}

export function startCombat(s, stationIdx) {
  const st = STATIONS[stationIdx];
  s.station = stationIdx; s.screen = 'combat'; s.turn = 1; s.block = 0;
  s.foes = st.foes.map((id, i) => ({ ...FOES[id], id, maxHp: FOES[id].hp, lane: i, vuln: 0, weak: 0, lanePressure: [3, 1, 2][i] || 0 }));
  s.hand = []; s.discard = []; s.exhaust = [];
  s.deck = shuffle([...STARTER_DECK, 'requiem-bell', 'glass-note', 'ashen-veil', 'minor-key'], s.rng);
  draw(s, 5); s.steam = s.maxSteam;
  s.log = `${st.name} — ${st.kind}. The requiem does not stop.`;
  return s;
}

// Frozen cover state: the crisis frame judges see first.
export function coverState(seed = 5) {
  const s = newRun(seed);
  s.station = 4; s.turn = 3; s.hp = 18; s.block = 6; s.steam = 2; s.pressure = 4;
  s.foes = [
    { ...FOES['gear-hound'],    id:'gear-hound',    maxHp:21, hp:13, lane:0, vuln:0, weak:0, lanePressure:3 },
    { ...FOES['boiler-wraith'], id:'boiler-wraith', maxHp:34, hp:28, lane:1, vuln:2, weak:0, lanePressure:4 },
    { ...FOES['signal-witch'],  id:'signal-witch',  maxHp:27, hp:27, lane:2, vuln:0, weak:0, lanePressure:2 },
  ];
  s.hand = ['aria-strike', 'overture', 'requiem-bell', 'breath-mark', 'minor-key'];
  s.deck = ['warm-up','staccato','velvet-curtain','crescendo','overture','aria-strike','ticket-stub','ashen-veil','glass-note','aria-strike','overture','moonlit-duet','aria-of-ash','pearl-corsage'];
  s.discard = ['aria-strike','overture','crescendo','warm-up','staccato','velvet-curtain','ticket-stub'];
  s.selected = 2;
  s.log = 'REQUIEM BELL on the wraith: 23 x2 = 46. LETHAL.';
  return s;
}

export function draw(s, n) {
  for (let i = 0; i < n; i++) {
    if (!s.deck.length) { s.deck = shuffle(s.discard, s.rng); s.discard = []; }
    if (s.deck.length && s.hand.length < 10) s.hand.push(s.deck.pop());
  }
}

export function incoming(s) {
  return s.foes.filter(f => f.hp > 0).reduce((a, f) => a + Math.max(0, f.intent - (f.weak ? 3 : 0)), 0);
}

export function playCard(s, handIdx, foeIdx = 1) {
  const id = s.hand[handIdx]; if (!id) return false;
  const c = byId(id);
  if (c.type === 'STATUS' || s.steam < c.cost) { s.log = s.steam < c.cost ? 'Not enough Steam.' : 'Soot cannot be played.'; return false; }
  s.steam -= c.cost; s.hand.splice(handIdx, 1);
  const targets = c.all ? s.foes.filter(f => f.hp > 0) : [s.foes[foeIdx] || s.foes.find(f => f.hp > 0)].filter(Boolean);
  if (c.dmg) for (const f of targets) {
    let d = c.dmg + (s.powers.includes('furnace-voice') ? 2 : 0) + (s.relics.includes('boiler-tooth') ? 1 : 0);
    if (f.vuln) d = Math.floor(d * 1.5);
    if (c.id === 'encore-blade' && f.lanePressure >= 4) d *= 2;
    f.hp -= d * (c.hits || 1); f.lanePressure = Math.min(4, f.lanePressure + 1);
    s.log = `${c.name} hits ${f.name} for ${d * (c.hits || 1)}.`;
    if (f.hp <= 0 && c.heal) s.hp = Math.min(s.maxHp, s.hp + c.heal);
  }
  if (c.block) s.block += c.block;
  if (c.steam) s.steam += c.steam;
  if (c.draw) draw(s, c.draw);
  if (c.heal && !c.dmg) s.hp = Math.min(s.maxHp, s.hp + c.heal);
  if (c.vuln) targets.forEach(f => f.vuln += c.vuln);
  if (c.weak) (c.all || c.id === 'signal-flare' ? s.foes : targets).forEach(f => f.weak += c.weak);
  if (c.type === 'POWER') s.powers.push(c.id);
  if (c.id === 'full-stop') s.foes.forEach(f => f.intent = 0);
  (c.type === 'POWER' || /Exhaust/.test(c.text) ? s.exhaust : s.discard).push(id);
  s.selected = Math.min(s.selected, s.hand.length - 1);
  if (s.foes.every(f => f.hp <= 0)) winStation(s);
  return true;
}

export function endTurn(s) {
  let dmg = incoming(s);
  const blocked = Math.min(s.block, dmg); s.block -= blocked; dmg -= blocked;
  s.hp -= dmg;
  s.log = dmg > 0 ? `The choir hits you for ${dmg}.` : 'Blocked. The requiem rolls on.';
  if (s.hp <= 0) {
    if (s.relics.includes('last-lantern')) { s.hp = 1; s.relics = s.relics.filter(r => r !== 'last-lantern'); }
    else { s.screen = 'dead'; return s; }
  }
  s.discard.push(...s.hand); s.hand = [];
  s.turn++; s.block = s.powers.includes('cinder-skin') ? 3 : 0;
  s.steam = s.maxSteam + (s.powers.includes('overdrive') ? 1 : 0);
  if (s.powers.includes('brass-heart')) s.hp = Math.min(s.maxHp, s.hp + 2);
  if (s.powers.includes('encore-meter')) s.foes.forEach(f => { if (f.lanePressure >= 4 && f.hp > 0) { f.hp -= 6; f.lanePressure = 0; } });
  s.foes.forEach(f => { if (f.hp > 0) { f.vuln = Math.max(0, f.vuln - 1); f.weak = Math.max(0, f.weak - 1); if (f.buff) s.foes.forEach(o => o.intent += 2); } });
  draw(s, 5 + (s.powers.includes('ghost-conductor') ? 1 : 0));
  if (s.foes.every(f => f.hp <= 0)) winStation(s);
  return s;
}

export function winStation(s) {
  s.gold += 30 + s.station * 5; s.score += 400 + s.hp * 10;
  if (s.relics.includes('coal-heart')) s.hp = Math.min(s.maxHp, s.hp + 4);
  if (s.station >= STATIONS.length - 1) { s.screen = 'dawn'; return; }
  const pool = shuffle(CARDS.filter(c => c.type !== 'STATUS').map(c => c.id), s.rng);
  s.reward = pool.slice(0, 3); s.screen = 'reward';
}

export function pickReward(s, i) {
  if (s.reward[i]) STARTER_DECK.push(s.reward[i]);
  s.screen = 'map';
}

export function travel(s, idx) {
  const st = STATIONS[idx];
  if (st.kind === 'REST') { s.hp = Math.min(s.maxHp, s.hp + Math.floor(s.maxHp * 0.3)); s.station = idx; s.screen = 'map'; s.log = 'Rested at ' + st.name + '.'; return; }
  if (st.kind === 'TREASURE') { const r = RELICS.find(r => !s.relics.includes(r.id)); if (r) s.relics.push(r.id); s.gold += 75; s.station = idx; s.screen = 'map'; return; }
  startCombat(s, idx);
}
export { CARDS, RELICS, STATIONS };
