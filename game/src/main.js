// BELL OF THE SEVEN ACTS — boot, input, screenshot states.
import { render, W, H, cardRects, foeRects } from './render.js';
import { coverState, startCombat, playCard, endTurn, pickReward, travel } from './world.js';
import { STATIONS } from './cards.js';

const canvas = document.getElementById('game');
const g = canvas.getContext('2d');
const params = new URLSearchParams(location.search);
const seed = Number(params.get('seed') || 5);
let s = coverState(seed);
const shot = params.get('shot');
if (shot === 'map') { s.screen = 'map'; s.station = 2; }
if (shot === 'reward') { s.screen = 'reward'; s.reward = ['requiem-bell', 'dawn-libretto', 'grand-pause']; }
if (shot === 'boss') { startCombat(s, 6); s.hp = 41; s.hand = ['requiem-bell', 'overture', 'dawn-libretto', 'minor-key', 'breath-mark']; s.foes[0].hp = 58; s.selected = 0; }
if (shot === 'play') { startCombat(s, 0); }

function fit() {
  const scale = Math.min(innerWidth / W, innerHeight / H);
  canvas.width = W; canvas.height = H;
  canvas.style.width = W * scale + 'px'; canvas.style.height = H * scale + 'px';
}
addEventListener('resize', fit); fit();

function frame() { render(g, s); requestAnimationFrame(frame); }
frame();

function toGame(e) {
  const r = canvas.getBoundingClientRect();
  return { x: (e.clientX - r.left) / r.width * W, y: (e.clientY - r.top) / r.height * H };
}
canvas.addEventListener('mousemove', e => {
  const p = toGame(e); s.hover = -1;
  cardRects(s).forEach((r, i) => { if (Math.abs(p.x - r.x) < r.w / 2 && Math.abs(p.y - r.y) < r.h / 2) s.hover = i; });
});
canvas.addEventListener('click', e => {
  const p = toGame(e);
  if (s.screen === 'reward') {
    s.reward.forEach((id, i) => { if (Math.abs(p.x - (370 + i * 270)) < 110 && Math.abs(p.y - 470) < 150) pickReward(s, i); });
    return;
  }
  if (s.screen === 'map') {
    const next = s.station + 1;
    if (next < STATIONS.length) {
      const x = 120 + next * 130, y = 430 + Math.sin(next * 1.1) * 90;
      if (Math.hypot(p.x - x, p.y - y) < 70) travel(s, next);
    }
    return;
  }
  if (s.screen !== 'combat') return;
  if (p.x > 1064 && p.x < 1246 && p.y > 646 && p.y < 720) { endTurn(s); return; }
  let hitCard = -1;
  cardRects(s).forEach((r, i) => { if (Math.abs(p.x - r.x) < r.w / 2 && Math.abs(p.y - r.y) < r.h / 2) hitCard = i; });
  if (hitCard >= 0) {
    if (s.selected === hitCard) playCard(s, hitCard, 1);
    else s.selected = hitCard;
    return;
  }
  foeRects(s).forEach((r, i) => {
    if (Math.abs(p.x - r.x) < 115 && p.y > 220 && p.y < 560 && s.selected >= 0) playCard(s, s.selected, i);
  });
});
addEventListener('keydown', e => {
  if (e.key >= '1' && e.key <= '9') { const i = Number(e.key) - 1; if (s.hand[i]) s.selected = i; }
  if (e.key === 'Enter' && s.screen === 'combat') endTurn(s);
  if ((e.key === 'r' || e.key === 'R') && (s.screen === 'dead' || s.screen === 'dawn')) s = coverState(seed);
  if (e.key === ' ') { e.preventDefault(); if (s.screen === 'combat' && s.selected >= 0) playCard(s, s.selected, 1); }
});
document.getElementById('status').textContent =
  'Bell of the Seven Acts: a roguelike deckbuilder. Click a card then a foe, Enter ends the turn, seven acts to dawn.';
