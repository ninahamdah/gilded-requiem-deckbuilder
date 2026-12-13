// BELL OF THE SEVEN ACTS — luxury-dense canvas renderer. Frame 1 is a live crisis:
// top HUD strip, three foes with intents, hero left, fanned hand, steam orb,
// END TURN, big damage math, ENCORE METER twist visible.
import { CARDS, RELICS, STATIONS } from './cards.js';
import { byId, incoming } from './world.js';

export const W = 1280, H = 800;
const INK = '#f4ead8', DIM = '#b8a888', GOLD = '#f0c040', RED = '#ff5a4c', TEAL = '#3fd8c8';

function rr(g, x, y, w, h, r) { g.beginPath(); g.roundRect(x, y, w, h, r); }
function txt(g, s, x, y, size, color = INK, align = 'left', weight = 700) {
  g.fillStyle = color; g.font = `${weight} ${size}px Georgia, 'Times New Roman', serif`;
  g.textAlign = align; g.textBaseline = 'middle'; g.fillText(s, x, y);
}
function chip(g, x, y, label, color) {
  g.font = "700 15px Georgia, serif"; const w = g.measureText(label).width + 22;
  rr(g, x, y, w, 28, 14); g.fillStyle = 'rgba(10,10,24,.82)'; g.fill();
  g.strokeStyle = color; g.lineWidth = 2; g.stroke();
  txt(g, label, x + w / 2, y + 15, 15, color, 'center');
  return w;
}

function backdrop(g, s) {
  const sky = g.createLinearGradient(0, 0, 0, H);
  sky.addColorStop(0, '#171233'); sky.addColorStop(.55, '#2a1a44'); sky.addColorStop(.78, '#5a2a3a'); sky.addColorStop(1, '#1a1024');
  g.fillStyle = sky; g.fillRect(0, 0, W, H);
  // dawn glow + moon
  const glow = g.createRadialGradient(1080, 560, 40, 1080, 560, 520);
  glow.addColorStop(0, 'rgba(255,170,80,.55)'); glow.addColorStop(1, 'rgba(255,170,80,0)');
  g.fillStyle = glow; g.fillRect(0, 0, W, H);
  g.fillStyle = '#f7e8c8'; g.beginPath(); g.arc(1148, 118, 34, 0, 7); g.fill();
  g.fillStyle = '#241a4a'; g.beginPath(); g.arc(1132, 108, 30, 0, 7); g.fill();
  // stars
  g.fillStyle = 'rgba(255,244,214,.8)';
  for (let i = 0; i < 90; i++) { const x = (i * 173) % W, y = (i * 97) % 380; g.fillRect(x, y, i % 5 ? 2 : 3, 2); }
  // mountains + signal towers
  g.fillStyle = '#241640';
  g.beginPath(); g.moveTo(0, 520);
  [[140,400],[300,490],[470,380],[640,480],[820,390],[990,480],[1280,420]].forEach(p => g.lineTo(p[0], p[1]));
  g.lineTo(W, 560); g.lineTo(0, 560); g.fill();
  // opera boxes + organ pipes behind the fight
  g.fillStyle = '#1d0f2e'; g.fillRect(60, 452, 1160, 92);
  g.strokeStyle = GOLD; g.lineWidth = 3; g.strokeRect(60, 452, 1160, 92);
  for (let i = 0; i < 14; i++) {
    g.fillStyle = i % 3 ? '#3a1a4e' : '#5e1226'; g.fillRect(84 + i * 82, 470, 58, 56);
    g.strokeStyle = 'rgba(240,192,64,.7)'; g.lineWidth = 2; g.strokeRect(84 + i * 82, 470, 58, 56);
    g.fillStyle = '#ffd98a'; g.beginPath(); g.arc(113 + i * 82, 492, 9, 0, 7); g.fill();
  }
  for (let i = 0; i < 9; i++) {
    const h = 90 + Math.sin(i * .8) * 46;
    g.fillStyle = 'rgba(200,168,106,.5)'; g.fillRect(430 + i * 52, 452 - h, 26, h);
    g.fillStyle = GOLD; g.fillRect(430 + i * 52, 452 - h, 26, 8);
  }
  // stage boards
  g.fillStyle = '#2c1e3e'; g.fillRect(0, 566, W, 234);
  g.strokeStyle = '#c8a86a'; g.lineWidth = 4;
  g.beginPath(); g.moveTo(0, 586); g.lineTo(W, 586); g.stroke();
  g.strokeStyle = 'rgba(200,168,106,.35)'; g.lineWidth = 3;
  for (let i = 0; i < 22; i++) { g.beginPath(); g.moveTo(i * 62, 592); g.lineTo(i * 62 - 18, 622); g.stroke(); }
  // velvet curtains with gold trim, both sides
  for (const side of [0, 1]) {
    const bx = side ? W : 0, dir = side ? -1 : 1;
    for (let i = 0; i < 6; i++) {
      g.fillStyle = i % 2 ? '#5e1226' : '#7a1832';
      g.beginPath();
      g.moveTo(bx + dir * i * 17, 0);
      g.quadraticCurveTo(bx + dir * (86 - i * 9), 300, bx + dir * (34 + i * 4), 640);
      g.lineTo(bx + dir * (i * 17), 640); g.fill();
    }
    g.strokeStyle = GOLD; g.lineWidth = 4;
    g.beginPath(); g.moveTo(bx + dir * 92, 0); g.quadraticCurveTo(bx + dir * 60, 320, bx + dir * 40, 640); g.stroke();
    g.fillStyle = GOLD; g.beginPath(); g.arc(bx + dir * 52, 330, 9, 0, 7); g.fill();
  }
  // chandelier
  g.strokeStyle = GOLD; g.lineWidth = 3;
  g.beginPath(); g.moveTo(640, 70); g.lineTo(640, 118); g.stroke();
  for (const [dx, dy] of [[-86,150],[-44,132],[0,126],[44,132],[86,150]]) {
    g.beginPath(); g.moveTo(640, 118); g.quadraticCurveTo(640 + dx * .6, 150, 640 + dx, dy); g.stroke();
    g.fillStyle = '#ffd98a'; g.beginPath(); g.arc(640 + dx, dy - 8, 7, 0, 7); g.fill();
    g.fillStyle = 'rgba(255,217,138,.35)'; g.beginPath(); g.arc(640 + dx, dy - 8, 16, 0, 7); g.fill();
  }
  // filigree frame corners
  g.strokeStyle = 'rgba(240,192,64,.8)'; g.lineWidth = 3;
  g.strokeRect(8, 8, W - 16, H - 16);
  for (const [cx, cy] of [[8,8],[W-8,8],[8,H-8],[W-8,H-8]]) {
    g.beginPath(); g.arc(cx, cy, 22, 0, 7); g.stroke();
    g.fillStyle = GOLD; g.beginPath(); g.arc(cx, cy, 5, 0, 7); g.fill();
  }
  // giant requiem bell center-stage + banners + footlights (fill the middle)
  const bx = 640, by = 262; g.save(); g.translate(bx,by); g.scale(.58,.58); g.translate(-bx,-by);
  const bellGrad = g.createLinearGradient(bx - 90, by - 120, bx + 90, by + 90);
  bellGrad.addColorStop(0, '#ffe9a8'); bellGrad.addColorStop(.5, '#c8922c'); bellGrad.addColorStop(1, '#7a5210');
  g.fillStyle = 'rgba(255,200,90,.16)'; g.beginPath(); g.arc(bx, by - 10, 150, 0, 7); g.fill();
  g.strokeStyle = GOLD; g.lineWidth = 5; g.beginPath(); g.moveTo(bx, 118); g.lineTo(bx, by - 128); g.stroke();
  g.fillStyle = bellGrad;
  g.beginPath(); g.moveTo(bx - 34, by - 128); g.quadraticCurveTo(bx - 92, by - 60, bx - 96, by + 52);
  g.lineTo(bx - 112, by + 78); g.lineTo(bx + 112, by + 78); g.lineTo(bx + 96, by + 52);
  g.quadraticCurveTo(bx + 92, by - 60, bx + 34, by - 128); g.closePath(); g.fill();
  g.strokeStyle = '#5e3c08'; g.lineWidth = 3; g.stroke();
  g.strokeStyle = 'rgba(94,60,8,.8)'; g.lineWidth = 4;
  [-38, 6, 48].forEach(dy => { g.beginPath(); g.moveTo(bx - 92, by + dy); g.quadraticCurveTo(bx, by + dy + 22, bx + 92, by + dy); g.stroke(); });
  txt(g, 'VII', bx, by - 58, 44, '#5e3c08', 'center');
  txt(g, 'REQUIEM', bx, by - 14, 24, '#5e3c08', 'center');
  g.fillStyle = '#3a2408'; g.beginPath(); g.arc(bx, by + 96, 20, 0, 7); g.fill();
  g.strokeStyle = 'rgba(255,217,138,.85)'; g.lineWidth = 3;
  [-150, -118, 118, 150].forEach(dx => { g.beginPath(); g.arc(bx + dx, by - 20, 26, -.9, .9); g.stroke(); });
  g.restore();
  for (const sx of [300, 980]) {
    g.fillStyle = '#5e1226'; g.beginPath(); g.moveTo(sx - 44, 150); g.lineTo(sx + 44, 150); g.lineTo(sx + 44, 330); g.lineTo(sx, 292); g.lineTo(sx - 44, 330); g.fill();
    g.strokeStyle = GOLD; g.lineWidth = 3; g.stroke();
    txt(g, 'ACT', sx, 196, 22, GOLD, 'center'); txt(g, 'VII', sx, 238, 40, '#ffe9a8', 'center');
    txt(g, '♪ ♫ ♪', sx, 282, 20, GOLD, 'center');
  }
  for (let i = 0; i < 16; i++) {
    const x = 120 + i * 70;
    g.fillStyle = 'rgba(255,217,138,.4)'; g.beginPath(); g.arc(x, 574, 17, 0, 7); g.fill();
    g.fillStyle = '#ffd98a'; g.beginPath(); g.arc(x, 574, 7, 0, 7); g.fill();
  }
  // audience silhouettes along the pit
  g.fillStyle = 'rgba(8,6,18,.85)';
  for (let i = 0; i < 26; i++) { const x = 30 + i * 49; g.beginPath(); g.arc(x, 796, 17, Math.PI, 0); g.fill(); }
}

function foeFigure(g, f, cx, cy, scale) {
  const c = f.color;
  g.save(); g.translate(cx, cy); g.scale(scale, scale);
  g.fillStyle = 'rgba(0,0,0,.45)'; g.beginPath(); g.ellipse(0, 86, 74, 16, 0, 0, 7); g.fill();
  if (f.kind === 'hound') {
    g.fillStyle = '#3a2a1e'; rr(g, -62, -18, 116, 56, 20); g.fill();
    g.fillStyle = c; g.beginPath(); g.arc(58, -30, 30, 0, 7); g.fill();
    g.fillStyle = '#241a12'; g.beginPath(); g.moveTo(38,-52); g.lineTo(52,-86); g.lineTo(66,-50); g.fill();
    g.strokeStyle = c; g.lineWidth = 9; g.beginPath(); g.moveTo(-60,-6); g.quadraticCurveTo(-96,-40,-84,-72); g.stroke();
    g.fillStyle = '#241a12'; [-42, 34].forEach(x => g.fillRect(x, 30, 15, 54));
    g.fillStyle = '#ffe9a8'; g.beginPath(); g.arc(66, -36, 6, 0, 7); g.fill();
    g.strokeStyle = '#e8d8b8'; g.lineWidth = 4; g.beginPath(); g.moveTo(78,-16); g.lineTo(86,-2); g.moveTo(64,-14); g.lineTo(68,0); g.stroke();
    g.strokeStyle = GOLD; g.lineWidth = 5; g.beginPath(); g.arc(-6, 8, 24, 0, 7); g.stroke();
    for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; g.beginPath(); g.moveTo(-6 + Math.cos(a)*24, 8 + Math.sin(a)*24); g.lineTo(-6 + Math.cos(a)*34, 8 + Math.sin(a)*34); g.stroke(); }
  } else if (f.kind === 'witch') {
    g.fillStyle = '#2c1e4e'; g.beginPath(); g.moveTo(-44, 86); g.lineTo(-18, -34); g.lineTo(22, -34); g.lineTo(48, 86); g.fill();
    g.fillStyle = '#e8c8a8'; g.beginPath(); g.arc(2, -52, 24, 0, 7); g.fill();
    g.fillStyle = c; g.beginPath(); g.moveTo(-52,-62); g.lineTo(56,-62); g.lineTo(10,-128); g.fill();
    g.fillStyle = '#1c1236'; g.fillRect(-56, -68, 116, 12);
    g.strokeStyle = '#c8a86a'; g.lineWidth = 6; g.beginPath(); g.moveTo(52, 80); g.lineTo(66, -92); g.stroke();
    g.fillStyle = RED; g.beginPath(); g.arc(68, -104, 13, 0, 7); g.fill();
    g.fillStyle = '#7dffb0'; g.beginPath(); g.arc(68, -104, 6, 0, 7); g.fill();
    g.fillStyle = '#241640'; g.beginPath(); g.arc(-6,-54,4,0,7); g.arc(12,-54,4,0,7); g.fill();
  } else if (f.kind === 'golem' || f.kind === 'warden') {
    g.fillStyle = '#2c3444'; rr(g, -56, -70, 112, 130, 18); g.fill();
    g.fillStyle = c; rr(g, -38, -108, 76, 52, 12); g.fill();
    g.fillStyle = '#ffe9a8'; g.beginPath(); g.arc(-16,-84,7,0,7); g.arc(16,-84,7,0,7); g.fill();
    g.fillStyle = '#1c2230'; [-84, 62].forEach(x => { rr(g, x, -58, 26, 104, 12); g.fill(); });
    g.fillStyle = RED; g.beginPath(); g.arc(0, -18, 20, 0, 7); g.fill();
    g.fillStyle = GOLD; g.beginPath(); g.arc(0, -18, 10, 0, 7); g.fill();
    g.fillStyle = '#1c2230'; [-40, 18].forEach(x => g.fillRect(x, 56, 24, 34));
  } else { // wraith / imp: boiler ghost
    const grad = g.createLinearGradient(0, -120, 0, 90);
    grad.addColorStop(0, c); grad.addColorStop(1, 'rgba(60,16,40,.25)');
    g.fillStyle = grad;
    g.beginPath(); g.moveTo(-52, 88);
    g.quadraticCurveTo(-66, -40, -30, -84); g.quadraticCurveTo(0, -122, 34, -84);
    g.quadraticCurveTo(66, -36, 52, 88); g.lineTo(30, 62); g.lineTo(10, 88); g.lineTo(-12, 62); g.lineTo(-34, 88);
    g.fill();
    g.fillStyle = '#2c1020'; rr(g, -34, -34, 68, 58, 14); g.fill();
    g.strokeStyle = GOLD; g.lineWidth = 4; rr(g, -34, -34, 68, 58, 14); g.stroke();
    g.fillStyle = '#ffb03c'; g.beginPath(); g.arc(0, -6, 17, 0, 7); g.fill();
    g.fillStyle = '#fff0c8'; g.beginPath(); g.arc(0, -6, 8, 0, 7); g.fill();
    g.fillStyle = '#ffe9a8'; g.beginPath(); g.arc(-18,-72,7,0,7); g.arc(18,-72,7,0,7); g.fill();
    g.strokeStyle = 'rgba(244,234,216,.75)'; g.lineWidth = 5;
    g.beginPath(); g.arc(0, -52, 20, .25, Math.PI - .25); g.stroke();
    g.fillStyle = '#3a2a1e'; g.fillRect(-8, -142, 16, 34);
    g.fillStyle = 'rgba(244,234,216,.5)';
    [[-4,-158,13],[14,-176,17],[-12,-196,21]].forEach(p => { g.beginPath(); g.arc(p[0], p[1], p[2], 0, 7); g.fill(); });
  }
  g.restore();
}

function heroFigure(g, s) {
  const x = 168, y = 432;
  g.fillStyle = 'rgba(0,0,0,.45)'; g.beginPath(); g.ellipse(x, y + 96, 58, 13, 0, 0, 7); g.fill();
  g.fillStyle = '#173a4a'; g.beginPath(); g.moveTo(x-38,y+92); g.lineTo(x-24,y-38); g.lineTo(x+26,y-38); g.lineTo(x+42,y+92); g.fill();
  g.strokeStyle = GOLD; g.lineWidth = 4; g.beginPath(); g.moveTo(x+2,y-36); g.lineTo(x+2,y+90); g.stroke();
  g.fillStyle = '#e8c8a8'; g.beginPath(); g.arc(x, y-62, 25, 0, 7); g.fill();
  g.fillStyle = '#122c3a'; g.fillRect(x-34, y-92, 68, 14); rr(g, x-25, y-118, 50, 30, 8); g.fill();
  g.fillStyle = GOLD; g.fillRect(x-25, y-94, 50, 6);
  g.strokeStyle = '#e8c8a8'; g.lineWidth = 11; g.lineCap = 'round';
  g.beginPath(); g.moveTo(x+24,y-22); g.lineTo(x+62,y+8); g.stroke();
  g.beginPath(); g.moveTo(x-24,y-22); g.lineTo(x-50,y+26); g.stroke();
  // lantern in raised hand
  g.strokeStyle = GOLD; g.lineWidth = 3; rr(g, x+52, y-2, 24, 32, 5); g.stroke();
  g.fillStyle = '#ffd98a'; g.beginPath(); g.arc(x+64, y+14, 8, 0, 7); g.fill();
  // diva detail: hair sweep, gown sparkle, mic, music notes
  g.fillStyle = '#3a1a2e'; g.beginPath(); g.arc(x - 4, y - 66, 27, Math.PI * .9, Math.PI * 2.05); g.fill();
  g.beginPath(); g.moveTo(x - 28, y - 70); g.quadraticCurveTo(x - 44, y - 6, x - 30, y + 44); g.lineTo(x - 14, y + 40);
  g.quadraticCurveTo(x - 24, y - 20, x - 12, y - 62); g.fill();
  g.fillStyle = GOLD; g.beginPath(); g.arc(x, y - 92, 6, 0, 7); g.fill();
  txt(g, '♛', x, y - 108, 26, GOLD, 'center');
  g.fillStyle = '#ffe9a8';
  [[-18,20],[8,44],[-6,68],[16,84],[-22,80]].forEach(p => { g.beginPath(); g.arc(x + p[0], y + p[1], 3, 0, 7); g.fill(); });
  g.strokeStyle = '#c8a86a'; g.lineWidth = 5; g.beginPath(); g.moveTo(x + 66, y + 92); g.lineTo(x + 58, y - 6); g.stroke();
  g.fillStyle = '#2c3444'; g.beginPath(); g.arc(x + 57, y - 14, 11, 0, 7); g.fill();
  g.strokeStyle = GOLD; g.lineWidth = 2; g.stroke();
  txt(g, '♪', x + 88, y - 44, 28, GOLD, 'center'); txt(g, '♫', x + 106, y - 84, 24, TEAL, 'center');
  txt(g, '♪', x - 76, y - 60, 24, GOLD, 'center');
  txt(g, 'DIVA', x, y + 122, 16, TEAL, 'center');
  // hero HP + block
  rr(g, x-64, y+132, 128, 20, 10); g.fillStyle = 'rgba(10,10,24,.85)'; g.fill();
  rr(g, x-62, y+134, 124 * Math.max(0, s.hp) / s.maxHp, 16, 8); g.fillStyle = s.hp <= 20 ? RED : '#5ad86a'; g.fill();
  txt(g, `${s.hp}/${s.maxHp}`, x, y + 143, 15, '#fff', 'center');
  if (s.block) chip(g, x - 44, y - 158, `🛡 ${s.block} BLOCK`, TEAL);
}

function cardFace(g, c, x, y, w, h, angle, opts = {}) {
  g.save(); g.translate(x, y); g.rotate(angle);
  if (opts.selected) { g.shadowColor = GOLD; g.shadowBlur = 26; }
  const colors = { ATTACK:'#7a2436', SKILL:'#1e4a5e', POWER:'#4a2a7a', STATUS:'#3a3a44' };
  rr(g, -w/2, -h/2, w, h, 14); g.fillStyle = '#f2e4c4'; g.fill();
  g.shadowBlur = 0; g.strokeStyle = opts.selected ? GOLD : '#8a6a3a'; g.lineWidth = opts.selected ? 5 : 3; g.stroke();
  rr(g, -w/2+6, -h/2+6, w-12, 40, 9); g.fillStyle = colors[c.type]; g.fill();
  txt(g, c.name, 0, -h/2+27, c.name.length > 13 ? 15 : 18, '#fff', 'center');
  // art window
  rr(g, -w/2+10, -h/2+52, w-20, h*0.36, 8);
  const ag = g.createLinearGradient(0, -h/2, 0, h/2);
  ag.addColorStop(0, '#2a1a44'); ag.addColorStop(1, '#5a2a3a'); g.fillStyle = ag; g.fill();
  const ay = -h/2 + 52 + h * 0.18;
  g.save(); rr(g, -w/2+10, -h/2+52, w-20, h*0.36, 8); g.clip();
  g.fillStyle = '#f7e8c8'; g.beginPath(); g.arc(w/2-34, ay-26, 13, 0, 7); g.fill();
  g.fillStyle = '#1d0f2e'; g.beginPath(); g.moveTo(-w/2, ay+34);
  [[-40,2],[-8,22],[24,0],[w/2,20]].forEach(p => g.lineTo(p[0], ay + p[1]));
  g.lineTo(w/2, ay+40); g.lineTo(-w/2, ay+40); g.fill();
  if (c.type === 'ATTACK') {
    const bg2 = g.createLinearGradient(-24, ay-38, 24, ay+30);
    bg2.addColorStop(0, '#ffe9a8'); bg2.addColorStop(1, '#a86e14'); g.fillStyle = bg2;
    g.beginPath(); g.moveTo(-12, ay-34); g.quadraticCurveTo(-30, ay-4, -32, ay+20); g.lineTo(32, ay+20);
    g.quadraticCurveTo(30, ay-4, 12, ay-34); g.fill();
    g.strokeStyle = '#ffe9a8'; g.lineWidth = 3;
    [-44, 44].forEach(dx => { g.beginPath(); g.arc(dx, ay-4, 15, -.9, .9); g.stroke(); });
    txt(g, '♪', -38, ay-30, 22, GOLD, 'center'); txt(g, '♫', 40, ay-34, 22, GOLD, 'center');
  } else if (c.type === 'POWER') {
    g.strokeStyle = GOLD; g.lineWidth = 4;
    for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2;
      g.beginPath(); g.moveTo(Math.cos(a)*16, ay + Math.sin(a)*16); g.lineTo(Math.cos(a)*34, ay + Math.sin(a)*34); g.stroke(); }
    g.fillStyle = GOLD; g.beginPath(); g.arc(0, ay, 17, 0, 7); g.fill();
    txt(g, '✦', 0, ay+1, 24, '#2a1a10', 'center');
  } else {
    g.fillStyle = '#7a1832'; g.beginPath(); g.moveTo(-46, ay-38); g.quadraticCurveTo(-18, ay, -40, ay+38); g.lineTo(-46, ay+38); g.fill();
    g.beginPath(); g.moveTo(46, ay-38); g.quadraticCurveTo(18, ay, 40, ay+38); g.lineTo(46, ay+38); g.fill();
    g.fillStyle = TEAL; g.beginPath(); g.moveTo(0, ay-32); g.lineTo(26, ay-20); g.lineTo(22, ay+16);
    g.quadraticCurveTo(12, ay+32, 0, ay+38); g.quadraticCurveTo(-12, ay+32, -22, ay+16); g.lineTo(-26, ay-20); g.fill();
    txt(g, '🛡', 0, ay+2, 26, '#0c2a30', 'center');
  }
  g.restore();
  txt(g, c.type, 0, h*0.06, 14, colors[c.type], 'center');
  // wrapped text
  g.fillStyle = '#33241a'; g.font = "600 15px Georgia, serif"; g.textAlign = 'center';
  const words = c.text.split(' '); let line = '', ly = h*0.06 + 26;
  for (const word of words) {
    if (g.measureText(line + word).width > w - 26) { g.fillText(line.trim(), 0, ly); ly += 19; line = ''; }
    line += word + ' ';
  }
  g.fillText(line.trim(), 0, ly);
  if (c.dmg) txt(g, `${c.dmg}${c.hits ? '×' + c.hits : ''} DMG`, 0, h/2 - 20, 19, RED, 'center');
  else if (c.block) txt(g, `${c.block} BLOCK`, 0, h/2 - 20, 18, '#1e6a8a', 'center');
  // cost orb
  g.fillStyle = opts.affordable === false ? '#6a5a4a' : '#e07a2c';
  g.beginPath(); g.arc(-w/2+4, -h/2+4, 21, 0, 7); g.fill();
  g.strokeStyle = '#fff2d8'; g.lineWidth = 3; g.stroke();
  txt(g, String(c.cost), -w/2+4, -h/2+5, 24, '#fff', 'center');
  txt(g, c.rarity, w/2-8, h/2-12, 10, '#8a6a3a', 'right');
  g.restore();
}

export function cardRects(s) {
  const n = s.hand.length, cx = 640, spread = Math.min(196, 760 / Math.max(1, n));
  return s.hand.map((id, i) => {
    const t = n === 1 ? 0 : i / (n - 1) - .5;
    const lift = i === s.selected ? 34 : i === s.hover ? 18 : 0;
    return { x: cx + t * spread * (n - 1), y: 676 - lift + Math.abs(t) * 22, w: 162, h: 220, angle: t * .2 };
  });
}
export function foeRects(s) {
  return s.foes.map((f, i) => ({ x: 470 + i * 275, y: 372, w: 230, h: 300 }));
}

function topHud(g, s) {
  rr(g, 14, 12, W - 28, 58, 14); g.fillStyle = 'rgba(12,10,30,.88)'; g.fill();
  g.strokeStyle = 'rgba(240,192,64,.65)'; g.lineWidth = 2; g.stroke();
  txt(g, '♛ BELL OF THE SEVEN ACTS', 34, 42, 27, GOLD);
  txt(g, `${STATIONS[s.station].name}`, 438, 42, 18, INK);
  txt(g, `♥ ${s.hp}/${s.maxHp}`, 742, 42, 22, s.hp <= 20 ? RED : '#ff9a8a');
  txt(g, `● ${s.gold} GOLD`, 858, 42, 20, GOLD);
  txt(g, `DECK ${s.deck.length + s.hand.length + s.discard.length}`, 990, 42, 19, DIM);
  txt(g, `TURN ${s.turn}`, 1136, 42, 20, TEAL);
  // relic strip
  s.relics.forEach((id, i) => {
    const r = RELICS.find(r => r.id === id);
    const x = 34 + i * 52;
    rr(g, x, 80, 44, 44, 10); g.fillStyle = 'rgba(12,10,30,.85)'; g.fill();
    g.strokeStyle = GOLD; g.lineWidth = 2; g.stroke();
    txt(g, r ? r.icon : '?', x + 22, 103, 21, GOLD, 'center');
  });
  txt(g, `${s.relics.length}/13 RELICS`, 34 + s.relics.length * 52 + 8, 103, 15, DIM);
  // run progress: 9 stations
  for (let i = 0; i < 7; i++) {
    const x = 880 + i * 42;
    g.fillStyle = i < s.station ? TEAL : i === s.station ? GOLD : 'rgba(244,234,216,.3)';
    g.beginPath(); g.arc(x, 102, i === s.station ? 11 : 8, 0, 7); g.fill();
    if (i < 6) { g.strokeStyle = 'rgba(244,234,216,.35)'; g.lineWidth = 3; g.beginPath(); g.moveTo(x + 10, 102); g.lineTo(x + 32, 102); g.stroke(); }
  }
  txt(g, 'DAWN', 880 + 6 * 42 + 6, 80, 15, GOLD, 'center');
}

export function render(g, s) {
  backdrop(g, s);
  if (s.screen === 'map') return renderMap(g, s);
  if (s.screen === 'reward') return renderReward(g, s);
  if (s.screen === 'dead' || s.screen === 'dawn') return renderEnd(g, s);
  topHud(g, s);

  // crisis headline
  const inc = incoming(s);
  const head = inc >= s.hp ? `${inc} INCOMING — ${s.hp} HP — BLOCK OR BURN` : `${inc} INCOMING · ${s.hp} HP · ${s.block} BLOCK`;
  rr(g, 330, 134, 620, 50, 12); g.fillStyle = inc >= s.hp ? 'rgba(120,16,24,.92)' : 'rgba(12,10,30,.88)'; g.fill();
  g.strokeStyle = RED; g.lineWidth = 2; g.stroke();
  txt(g, head, 640, 160, 27, '#fff', 'center');

  heroFigure(g, s);

  // foes + intents + pressure lanes
  const rects = foeRects(s);
  s.foes.forEach((f, i) => {
    if (f.hp <= 0) { txt(g, '✕ DOWN', rects[i].x, 470, 26, DIM, 'center'); return; }
    foeFigure(g, f, rects[i].x, 382, i === 1 ? 1.08 : .92);
    // intent badge
    const lethal = f.intent >= s.hp && f.intent > 0;
    const label = f.buff ? '⚠ BUFFS ALL +2' : lethal ? `⚔ ${f.intent} LETHAL` : `⚔ ${f.intent}`;
    g.font = "700 19px Georgia, serif"; const w = g.measureText(label).width + 30;
    rr(g, rects[i].x - w/2, 196, w, 40, 12);
    g.fillStyle = lethal ? RED : 'rgba(12,10,30,.9)'; g.fill();
    g.strokeStyle = lethal ? '#fff' : GOLD; g.lineWidth = 2; g.stroke();
    txt(g, label, rects[i].x, 217, 19, '#fff', 'center');
    rr(g, rects[i].x - 96, 478, 192, 76, 12); g.fillStyle = 'rgba(10,10,24,.78)'; g.fill();
    txt(g, f.name, rects[i].x, 496, 21, INK, 'center');
    rr(g, rects[i].x - 82, 512, 164, 22, 11); g.fillStyle = 'rgba(10,10,24,.88)'; g.fill();
    rr(g, rects[i].x - 80, 514, 160 * Math.max(0, f.hp) / f.maxHp, 18, 9); g.fillStyle = RED; g.fill();
    txt(g, `${Math.max(0, f.hp)}/${f.maxHp}`, rects[i].x, 524, 16, '#fff', 'center');
    let bx = rects[i].x - 82;
    if (f.vuln) bx += chip(g, bx, 540, `VULN ${f.vuln}`, '#ff9a5a') + 6;
    if (f.weak) chip(g, bx, 540, `WEAK ${f.weak}`, TEAL);
    // pressure lane pips
    txt(g, 'ENCORE', rects[i].x - 70, 582, 13, DIM, 'center');
    for (let p = 0; p < 4; p++) {
      g.fillStyle = p < f.lanePressure ? (f.lanePressure >= 4 ? RED : GOLD) : 'rgba(244,234,216,.22)';
      g.beginPath(); g.arc(rects[i].x - 24 + p * 26, 582, 9, 0, 7); g.fill();
    }
    if (f.lanePressure >= 4) txt(g, 'FULL → 6', rects[i].x + 62, 582, 13, RED, 'center');
  });

  // selected-card damage math, focal
  const sel = s.hand[s.selected] ? byId(s.hand[s.selected]) : null;
  if (sel && sel.dmg) {
    const target = s.foes[1] && s.foes[1].hp > 0 ? s.foes[1] : s.foes.find(f => f.hp > 0);
    if (target) {
      const per = Math.floor(sel.dmg * (target.vuln ? 1.5 : 1)) + 1;
      const total = per * (sel.hits || 1);
      const math = sel.hits ? `${sel.name} ${per}×${sel.hits} = ${total}${total >= target.hp ? ' · LETHAL' : ''}` : `${sel.name} ${total} DMG`;
      rr(g, 400, 246, 480, 44, 12); g.fillStyle = 'rgba(12,10,30,.92)'; g.fill();
      g.strokeStyle = GOLD; g.lineWidth = 2; g.stroke();
      txt(g, math, 640, 269, 25, GOLD, 'center');
    }
  }
  chip(g, 34, 140, 'ENCORE METER: full = next card x2', GOLD);
  // content counts + forecast rail (right) + combat log rail (left)
  chip(g, 468, 104, '7 ACTS · 44 CARDS · 13 RELICS · 3 BOSSES', GOLD);
  rr(g, 1096, 196, 168, 168, 12); g.fillStyle = 'rgba(10,10,24,.88)'; g.fill();
  g.strokeStyle = 'rgba(240,192,64,.7)'; g.lineWidth = 2; g.stroke();
  txt(g, 'FORECAST', 1180, 220, 17, GOLD, 'center');
  txt(g, `INCOMING ${inc}`, 1180, 252, 19, RED, 'center');
  txt(g, `BLOCK ${s.block}`, 1180, 282, 18, TEAL, 'center');
  txt(g, inc > s.block ? `NET −${inc - s.block} HP` : 'FULLY BLOCKED', 1180, 314, 18, inc > s.block ? '#ff9a8a' : TEAL, 'center');
  txt(g, 'NEXT: ACT VI', 1180, 346, 15, DIM, 'center');
  txt(g, 'ELITE → RELIC', 1180, 370, 15, DIM, 'center');
  rr(g, 16, 196, 196, 152, 12); g.fillStyle = 'rgba(10,10,24,.88)'; g.fill();
  g.strokeStyle = 'rgba(63,216,200,.6)'; g.lineWidth = 2; g.stroke();
  txt(g, 'COMBAT LOG', 114, 220, 17, TEAL, 'center');
  ['Bell tolled ×2', 'Encore 3/4 charged', 'VULN applied +50%', 'Diva drew 5 cards', `Turn ${s.turn}: survive`]
    .slice(0,4).forEach((line, i) => txt(g, '· ' + line, 30, 250 + i * 27, 15, INK));

  // hand
  const cards = cardRects(s);
  s.hand.forEach((id, i) => {
    const c = byId(id), r = cards[i];
    cardFace(g, c, r.x, r.y, r.w, r.h, r.angle, { selected: i === s.selected, affordable: s.steam >= c.cost });
    txt(g, String(i + 1), r.x, r.y + r.h/2 + 2, 14, DIM, 'center');
  });

  // steam orb + piles + end turn
  g.fillStyle = '#e07a2c'; g.beginPath(); g.arc(96, 686, 52, 0, 7); g.fill();
  g.strokeStyle = '#fff2d8'; g.lineWidth = 4; g.stroke();
  txt(g, `${s.steam}/${s.maxSteam}`, 96, 680, 34, '#fff', 'center');
  txt(g, 'ENCORE', 96, 712, 15, '#fff', 'center');
  chip(g, 36, 752, `DRAW ${s.deck.length}`, TEAL);
  chip(g, 150, 752, `DISCARD ${s.discard.length}`, DIM);
  chip(g, 300, 752, `EXHAUST ${s.exhaust.length}`, DIM);
  rr(g, 1064, 646, 182, 74, 16); g.fillStyle = '#1e7a5e'; g.fill();
  g.strokeStyle = '#b8ffd8'; g.lineWidth = 3; g.stroke();
  txt(g, 'END TURN', 1155, 676, 27, '#fff', 'center');
  txt(g, 'ENTER', 1155, 704, 14, '#b8ffd8', 'center');
}

function renderMap(g, s) {
  topHud(g, s);
  txt(g, 'SEVEN ACTS TO DAWN', 640, 170, 44, GOLD, 'center');
  txt(g, 'Pick the next act. Elites pay relics. The Dawn Conductor waits.', 640, 212, 20, DIM, 'center');
  STATIONS.forEach((st, i) => {
    const x = 150 + i * 163, y = 430 + Math.sin(i * 1.1) * 90;
    if (i < 6) { const nx = 150 + (i+1) * 163, ny = 430 + Math.sin((i+1) * 1.1) * 90;
      g.strokeStyle = i < s.station ? TEAL : 'rgba(244,234,216,.4)'; g.lineWidth = 5; g.setLineDash([12, 10]);
      g.beginPath(); g.moveTo(x, y); g.lineTo(nx, ny); g.stroke(); g.setLineDash([]); }
    g.fillStyle = i <= s.station ? '#173a4a' : '#241640';
    g.beginPath(); g.arc(x, y, 46, 0, 7); g.fill();
    g.strokeStyle = i === s.station + 1 ? GOLD : DIM; g.lineWidth = i === s.station + 1 ? 5 : 2; g.stroke();
    txt(g, st.kind === 'BOSS' ? '☀' : st.kind === 'ELITE' ? '♛' : st.kind === 'REST' ? '☾' : st.kind === 'TREASURE' ? '◆' : '⚔', x, y - 4, 34, GOLD, 'center');
    txt(g, st.kind, x, y + 66, 15, TEAL, 'center');
    txt(g, st.name, x, y + 90, 13, INK, 'center');
    if (i <= s.station) txt(g, '✓', x + 34, y - 34, 24, TEAL, 'center');
  });
  txt(g, `♥ ${s.hp}/${s.maxHp} · ${s.gold} gold · ${s.relics.length}/13 relics · score ${s.score}`, 640, 700, 22, INK, 'center');
  txt(g, 'Click the glowing station to travel', 640, 742, 18, DIM, 'center');
}

function renderReward(g, s) {
  topHud(g, s);
  txt(g, 'ACT CLEARED', 640, 180, 48, GOLD, 'center');
  txt(g, `+gold banked · ♥ ${s.hp}/${s.maxHp} · choose 1 card for your deck`, 640, 228, 21, DIM, 'center');
  s.reward.forEach((id, i) => cardFace(g, byId(id), 370 + i * 270, 470, 210, 290, 0, { selected: i === 1 }));
  txt(g, 'Click a card to take it', 640, 700, 19, INK, 'center');
}

function renderEnd(g, s) {
  topHud(g, s);
  const dawn = s.screen === 'dawn';
  txt(g, dawn ? 'DAWN REQUIEM — YOU ARRIVED' : 'THE CURTAIN FALLS', 640, 320, 52, dawn ? GOLD : RED, 'center');
  txt(g, dawn ? 'The Conductor bows. The requiem rolls into morning.' : 'Soot, silence, and a libretto no one will read.', 640, 380, 22, INK, 'center');
  txt(g, `Acts cleared ${s.station + (dawn ? 1 : 0)}/7 · Score ${s.score} · Gold ${s.gold}`, 640, 440, 24, TEAL, 'center');
  txt(g, 'Press R to ride again', 640, 520, 20, DIM, 'center');
}
export { CARDS };
