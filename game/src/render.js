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
  sky.addColorStop(0, '#8a6ad0'); sky.addColorStop(.55, '#d47aa8'); sky.addColorStop(.78, '#ffb060'); sky.addColorStop(1, '#a85a7e');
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
  g.fillStyle = '#4a3272';
  g.beginPath(); g.moveTo(0, 520);
  [[140,400],[300,490],[470,380],[640,480],[820,390],[990,480],[1280,420]].forEach(p => g.lineTo(p[0], p[1]));
  g.lineTo(W, 560); g.lineTo(0, 560); g.fill();
  // bright center-stage wash so figures pop at thumbnail size
  const wash = g.createRadialGradient(640, 392, 60, 640, 392, 620);
  wash.addColorStop(0, 'rgba(255,240,200,.62)'); wash.addColorStop(.55, 'rgba(255,210,140,.34)');
  wash.addColorStop(1, 'rgba(255,190,120,0)');
  g.fillStyle = wash; g.fillRect(120, 180, 1040, 410);
  // opera boxes + organ pipes behind the fight
  g.fillStyle = '#3a2052'; g.fillRect(60, 452, 1160, 92);
  g.strokeStyle = GOLD; g.lineWidth = 3; g.strokeRect(60, 452, 1160, 92);
  for (let i = 0; i < 14; i++) {
    g.fillStyle = i % 3 ? '#5e2e7a' : '#8a1e3e'; g.fillRect(84 + i * 82, 470, 58, 56);
    g.strokeStyle = 'rgba(240,192,64,.7)'; g.lineWidth = 2; g.strokeRect(84 + i * 82, 470, 58, 56);
    g.fillStyle = '#ffd98a'; g.beginPath(); g.arc(113 + i * 82, 492, 9, 0, 7); g.fill();
  }
  for (let i = 0; i < 9; i++) {
    const h = 90 + Math.sin(i * .8) * 46;
    g.fillStyle = 'rgba(245,214,150,.95)'; g.fillRect(430 + i * 52, 452 - h, 26, h);
    g.fillStyle = GOLD; g.fillRect(430 + i * 52, 452 - h, 26, 8);
  }
  // stage boards
  g.fillStyle = '#6a4a86'; g.fillRect(0, 566, W, 234);
  const floorGlow = g.createLinearGradient(0, 566, 0, H);
  floorGlow.addColorStop(0, 'rgba(255,214,150,.55)'); floorGlow.addColorStop(1, 'rgba(255,170,110,.18)');
  g.fillStyle = floorGlow; g.fillRect(0, 566, W, 234);
  g.strokeStyle = '#c8a86a'; g.lineWidth = 4;
  g.beginPath(); g.moveTo(0, 586); g.lineTo(W, 586); g.stroke();
  g.strokeStyle = 'rgba(200,168,106,.35)'; g.lineWidth = 3;
  for (let i = 0; i < 22; i++) { g.beginPath(); g.moveTo(i * 62, 592); g.lineTo(i * 62 - 18, 622); g.stroke(); }
  // velvet curtains with gold trim, both sides
  for (const side of [0, 1]) {
    const bx = side ? W : 0, dir = side ? -1 : 1;
    for (let i = 0; i < 6; i++) {
      g.fillStyle = i % 2 ? '#8a1e3e' : '#b02a4c';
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
  const stageGlow = g.createRadialGradient(640, 380, 60, 640, 380, 560);
  stageGlow.addColorStop(0, 'rgba(255,244,210,.78)'); stageGlow.addColorStop(.6, 'rgba(255,205,130,.42)'); stageGlow.addColorStop(1, 'rgba(255,170,90,0)');
  g.fillStyle = stageGlow; g.fillRect(60, 90, 1160, 520);
  // giant requiem bell center-stage + banners + footlights (fill the middle)
  const bx = 640, by = 244; g.save(); g.translate(bx,by); g.scale(.5,.5); g.translate(-bx,-by);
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
    g.fillStyle = 'rgba(94,18,38,.6)'; g.beginPath(); g.moveTo(sx - 44, 150); g.lineTo(sx + 44, 150); g.lineTo(sx + 44, 330); g.lineTo(sx, 292); g.lineTo(sx - 44, 330); g.fill();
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
  g.fillStyle = 'rgba(30,16,44,.55)';
  for (let i = 0; i < 26; i++) { const x = 30 + i * 49; g.beginPath(); g.arc(x, 796, 17, Math.PI, 0); g.fill(); }
}

// ---- rich illustrated figures (local box roughly x[-112,112] y[-100,104]) ----
function poly(g, pts, fill, stroke, lw) {
  g.beginPath(); g.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) g.lineTo(pts[i][0], pts[i][1]);
  g.closePath(); if (fill) { g.fillStyle = fill; g.fill(); }
  if (stroke) { g.strokeStyle = stroke; g.lineWidth = lw || 3; g.lineJoin = 'round'; g.stroke(); }
}
function ell(g, x, y, rx, ry, fill, stroke, lw) {
  g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, 7);
  if (fill) { g.fillStyle = fill; g.fill(); }
  if (stroke) { g.strokeStyle = stroke; g.lineWidth = lw || 3; g.stroke(); }
}
function curve(g, pts, fill, stroke, lw) { // smooth closed blob through pts
  g.beginPath(); const n = pts.length;
  g.moveTo((pts[0][0] + pts[n-1][0]) / 2, (pts[0][1] + pts[n-1][1]) / 2);
  for (let i = 0; i < n; i++) { const p = pts[i], q = pts[(i + 1) % n];
    g.quadraticCurveTo(p[0], p[1], (p[0] + q[0]) / 2, (p[1] + q[1]) / 2); }
  g.closePath(); if (fill) { g.fillStyle = fill; g.fill(); }
  if (stroke) { g.strokeStyle = stroke; g.lineWidth = lw || 3; g.lineJoin = 'round'; g.stroke(); }
}
function limb(g, x1, y1, x2, y2, x3, y3, w, color) {
  g.strokeStyle = color; g.lineWidth = w; g.lineCap = 'round';
  g.beginPath(); g.moveTo(x1, y1); g.quadraticCurveTo(x2, y2, x3, y3); g.stroke();
}
function grad(g, x0, y0, x1, y1, stops) {
  const gr = g.createLinearGradient(x0, y0, x1, y1);
  stops.forEach(s => gr.addColorStop(s[0], s[1])); return gr;
}
function faceEye(g, x, y, iris, s = 1) {
  ell(g, x, y, 7.5 * s, 9 * s, '#fff8ec');
  ell(g, x, y + 1, 4.2 * s, 5.5 * s, iris);
  ell(g, x, y + 1, 2 * s, 3 * s, '#160d18');
  ell(g, x - 1.6 * s, y - 2.4 * s, 1.5 * s, 1.5 * s, '#ffffff');
  g.strokeStyle = '#241226'; g.lineWidth = 2.4 * s; g.lineCap = 'round';
  g.beginPath(); g.arc(x, y - 1, 7.6 * s, Math.PI * 1.08, Math.PI * 1.92); g.stroke();
  for (const d of [-1, 0, 1]) { g.beginPath();
    g.moveTo(x + d * 6 * s, y - 7.5 * s); g.lineTo(x + d * 8.4 * s, y - 12 * s); g.stroke(); }
}
function sparkles(g, pts, color = '#ffe9a8', s = 1) {
  g.fillStyle = color;
  for (const [x, y] of pts) { g.beginPath();
    g.moveTo(x, y - 7 * s); g.quadraticCurveTo(x, y, x + 7 * s, y);
    g.quadraticCurveTo(x, y, x, y + 7 * s); g.quadraticCurveTo(x, y, x - 7 * s, y);
    g.quadraticCurveTo(x, y, x, y - 7 * s); g.fill(); }
}

function foeFigure(g, f, cx, cy, scale) {
  const c = f.color;
  g.save(); g.translate(cx, cy); g.scale(scale, scale);
  g.shadowColor = 'rgba(0,0,0,.55)'; g.shadowBlur = 14; g.shadowOffsetY = 6;
  ell(g, 0, 100, 88, 13, 'rgba(0,0,0,.5)');
  g.shadowBlur = 0; g.shadowOffsetY = 0;
  if (f.kind === 'hound') {
    // plume tail
    curve(g, [[-70,6],[-108,-26],[-104,-72],[-82,-92],[-66,-58],[-52,-30],[-46,-2]],
      grad(g,-110,-90,-40,10,[[0,'#f0a04c'],[.6,'#b85e24'],[1,'#7a3a16']]), '#4a2410', 3);
    curve(g, [[-92,-66],[-84,-88],[-70,-62],[-76,-40]], '#ffe9c8');
    // far legs
    for (const x of [-52, 30]) { limb(g, x, 34, x - 4, 66, x - 2, 92, 17, '#6a3418');
      ell(g, x + 3, 96, 15, 8, '#4a2410'); }
    // body
    curve(g, [[-78,-6],[-58,-38],[-6,-50],[44,-40],[66,-12],[56,30],[8,48],[-46,42],[-76,24]],
      grad(g,-70,-50,60,50,[[0,'#e89a4c'],[.55,'#c06a28'],[1,'#7a3a16']]), '#4a2410', 3.5);
    curve(g, [[-40,30],[6,44],[46,28],[30,46],[-16,52],[-44,44]], '#f7dfae'); // belly
    // saddle blanket + fringe + bell emblem
    poly(g, [[-44,-42],[26,-44],[38,6],[-32,12]], '#8a1832', GOLD, 3);
    poly(g, [[-44,-42],[26,-44],[30,-24],[-40,-20]], '#c02a4c');
    g.strokeStyle = GOLD; g.lineWidth = 3;
    for (let i = 0; i < 7; i++) { const x = -28 + i * 10;
      g.beginPath(); g.moveTo(x, 10); g.lineTo(x + 2, 24); g.stroke();
      ell(g, x + 2, 27, 3.4, 3.4, GOLD); }
    ell(g, -6, -16, 15, 15, 'rgba(20,8,20,.35)', GOLD, 2.5);
    txt(g, '♪', -6, -15, 20, '#ffe9a8', 'center');
    // harness straps
    g.strokeStyle = '#3a1c0e'; g.lineWidth = 7;
    g.beginPath(); g.moveTo(38,-38); g.quadraticCurveTo(52,-4,44,34); g.stroke();
    g.strokeStyle = GOLD; g.lineWidth = 2.5;
    g.beginPath(); g.moveTo(38,-38); g.quadraticCurveTo(52,-4,44,34); g.stroke();
    // near legs with paws + claws
    for (const x of [-34, 48]) { limb(g, x, 36, x + 4, 68, x + 2, 92, 19, '#a85420');
      limb(g, x - 4, 44, x, 70, x - 2, 88, 6, '#e89a4c');
      ell(g, x + 8, 96, 17, 8.5, '#5e2c12');
      g.strokeStyle = '#f7e8c8'; g.lineWidth = 2.6;
      for (const d of [-6, 2, 10]) { g.beginPath();
        g.moveTo(x + 14 + d, 92); g.lineTo(x + 20 + d, 99); g.stroke(); } }
    // neck ruff (cream fur spikes)
    g.fillStyle = '#f7dfae';
    for (let i = 0; i < 8; i++) { const a = -2.4 + i * .42;
      const x = 56 + Math.cos(a) * 30, y = -34 + Math.sin(a) * 34;
      poly(g, [[56,-34],[x - 9, y],[x + 12, y + 6]], i % 2 ? '#f7dfae' : '#e8c88e'); }
    // ears
    poly(g, [[44,-72],[52,-102],[74,-76]], '#8a4a1e', '#4a2410', 3);
    poly(g, [[52,-76],[56,-94],[66,-78]], '#f2a0a8');
    poly(g, [[76,-78],[96,-98],[94,-64]], '#a85420', '#4a2410', 3);
    poly(g, [[82,-76],[92,-90],[90,-68]], '#f2a0a8');
    ell(g, 96, -58, 5, 7, GOLD, '#8a5c10', 2); // earring
    // head + long snout
    curve(g, [[34,-66],[62,-86],[92,-72],[96,-38],[76,-14],[44,-16],[30,-40]],
      grad(g,30,-86,96,-10,[[0,'#f2b264'],[1,'#c06a28']]), '#4a2410', 3.5);
    curve(g, [[70,-44],[104,-38],[112,-22],[96,-8],[68,-12],[60,-30]], '#f7dfae', '#4a2410', 3);
    ell(g, 106, -30, 10, 8, '#241226'); ell(g, 102, -34, 3.5, 2.6, '#8a7a9a'); // nose
    g.strokeStyle = '#4a2410'; g.lineWidth = 3; g.lineCap = 'round';
    g.beginPath(); g.moveTo(66,-14); g.quadraticCurveTo(88,-6,104,-16); g.stroke();
    poly(g, [[76,-12],[84,-12],[80,2]], '#fff8ec', '#c8b490', 1.5); // fang
    poly(g, [[92,-13],[99,-14],[96,-2]], '#fff8ec', '#c8b490', 1.5);
    curve(g, [[84,-8],[96,-4],[94,8],[82,6]], '#e06a7a'); // tongue
    // gold domino mask over both eyes
    curve(g, [[36,-64],[58,-76],[88,-68],[92,-50],[74,-40],[52,-42],[38,-50]],
      grad(g,36,-76,92,-40,[[0,'#ffe9a8'],[.6,'#e8a83c'],[1,'#a86e14']]), '#6a4408', 3);
    sparkles(g, [[44,-66],[86,-62]], '#fff2c8', .8);
    ell(g, 54, -56, 9, 7, '#241226'); ell(g, 78, -56, 9, 7, '#241226');
    ell(g, 54, -56, 4.6, 4.6, '#ffb03c'); ell(g, 78, -56, 4.6, 4.6, '#ffb03c');
    ell(g, 54, -56, 2, 2.6, '#160d18'); ell(g, 78, -56, 2, 2.6, '#160d18');
    ell(g, 52, -59, 1.6, 1.6, '#fff'); ell(g, 76, -59, 1.6, 1.6, '#fff');
    g.strokeStyle = '#6a4408'; g.lineWidth = 3;
    g.beginPath(); g.moveTo(44,-70); g.quadraticCurveTo(54,-76,64,-70); g.stroke();
    g.beginPath(); g.moveTo(70,-70); g.quadraticCurveTo(80,-76,88,-68); g.stroke();
    ell(g, 66, -70, 5, 5, RED, GOLD, 2); // mask jewel
    // collar with bells
    g.strokeStyle = '#8a1832'; g.lineWidth = 11;
    g.beginPath(); g.arc(52, -22, 27, .5, 2.5); g.stroke();
    for (const [x, y] of [[34,2],[52,8],[70,0]]) {
      ell(g, x, y, 8, 8, grad(g,x-8,y-8,x+8,y+8,[[0,'#ffe9a8'],[1,'#a86e14']]), '#6a4408', 2);
      g.strokeStyle = '#6a4408'; g.lineWidth = 2;
      g.beginPath(); g.moveTo(x - 6, y + 3); g.lineTo(x + 6, y + 3); g.stroke(); }
  } else if (f.kind === 'witch') {
    // cape
    curve(g, [[-30,-40],[-86,10],[-78,96],[-40,104],[-18,40]],
      grad(g,-86,0,-18,104,[[0,'#5e2a8a'],[1,'#2c1448']]), '#1c0c30', 3);
    curve(g, [[34,-40],[82,6],[74,92],[42,100],[24,36]],
      grad(g,82,0,24,100,[[0,'#6a34a0'],[1,'#341856']]), '#1c0c30', 3);
    // layered skirt
    curve(g, [[-30,6],[30,6],[62,96],[30,104],[-34,104],[-60,92]],
      grad(g,0,0,0,104,[[0,'#7a34b0'],[.6,'#4a1e78'],[1,'#2c1448']]), '#1c0c30', 3.5);
    curve(g, [[-52,78],[0,94],[54,76],[62,96],[30,104],[-34,104],[-60,92]], '#8a1832');
    g.strokeStyle = 'rgba(255,233,168,.65)'; g.lineWidth = 2.5;
    for (const dx of [-34, -12, 12, 34]) { g.beginPath();
      g.moveTo(dx * .5, 16); g.quadraticCurveTo(dx, 56, dx * 1.35, 92); g.stroke(); }
    sparkles(g, [[-30,44],[16,58],[-6,80],[36,34],[-44,70]], '#ffe9a8', .9);
    txt(g, '☾', 28, 80, 22, '#ffe9a8', 'center');
    // boots
    poly(g, [[-30,100],[-12,100],[-10,108],[-34,108]], '#241226');
    poly(g, [[16,100],[34,100],[40,108],[14,108]], '#241226');
    // bodice + corset lacing
    curve(g, [[-30,-38],[30,-38],[34,12],[0,22],[-34,12]],
      grad(g,-30,-38,30,20,[[0,'#a04ad0'],[1,'#5e2a8a']]), '#2c1448', 3);
    poly(g, [[-16,-36],[16,-36],[10,14],[-10,14]], '#2c1448');
    g.strokeStyle = GOLD; g.lineWidth = 2.6;
    for (let i = 0; i < 4; i++) { const y = -28 + i * 11;
      g.beginPath(); g.moveTo(-11, y); g.lineTo(11, y + 8);
      g.moveTo(11, y); g.lineTo(-11, y + 8); g.stroke(); }
    ell(g, 0, -40, 8, 9, RED, GOLD, 2.5); // brooch
    // belt
    g.fillStyle = '#241226'; g.fillRect(-32, 8, 64, 11);
    rr(g, -11, 6, 22, 15, 4); g.strokeStyle = GOLD; g.lineWidth = 3; g.stroke();
    // arms: left holds spellbook, right raised with orb
    limb(g, -28, -28, -58, -6, -62, 26, 15, '#6a34a0');
    limb(g, 28, -28, 62, -44, 78, -70, 15, '#6a34a0');
    ell(g, 80, -74, 9, 9, '#f2c8a0', '#a86a44', 2);
    const orb = g.createRadialGradient(84, -96, 3, 84, -96, 30);
    orb.addColorStop(0, '#eaffea'); orb.addColorStop(.45, '#7dffb0'); orb.addColorStop(1, 'rgba(80,255,160,0)');
    g.fillStyle = orb; g.beginPath(); g.arc(84, -96, 30, 0, 7); g.fill();
    ell(g, 84, -96, 12, 12, '#b8ffd0', '#2c8a5e', 2.5);
    sparkles(g, [[58,-96],[104,-78],[96,-112]], '#b8ffd0', .9);
    // spellbook
    g.save(); g.translate(-70, 40); g.rotate(-.18);
    rr(g, -24, -30, 48, 60, 5); g.fillStyle = '#8a1832'; g.fill();
    g.strokeStyle = GOLD; g.lineWidth = 3; g.stroke();
    rr(g, -18, -24, 36, 48, 3); g.strokeStyle = 'rgba(240,192,64,.8)'; g.lineWidth = 2; g.stroke();
    txt(g, '✦', 0, -8, 26, GOLD, 'center'); txt(g, '☾', 0, 16, 20, '#ffe9a8', 'center');
    g.fillStyle = '#f2e4c4'; g.fillRect(20, -26, 5, 52);
    g.restore();
    ell(g, -56, 22, 9, 9, '#f2c8a0', '#a86a44', 2);
    // hair waves behind face
    curve(g, [[-34,-84],[-52,-40],[-44,16],[-30,34],[-24,-8],[-26,-56]],
      grad(g,-52,-84,-24,34,[[0,'#8a4ad0'],[1,'#3a1c66']]), '#241040', 3);
    curve(g, [[36,-84],[54,-38],[46,14],[32,32],[26,-10],[28,-56]],
      grad(g,54,-84,26,32,[[0,'#8a4ad0'],[1,'#3a1c66']]), '#241040', 3);
    // face
    curve(g, [[-26,-88],[26,-88],[30,-52],[14,-30],[-14,-30],[-30,-52]],
      grad(g,-26,-88,26,-30,[[0,'#ffd8b0'],[1,'#e8a878']]), '#a86a44', 2.5);
    faceEye(g, -12, -60, '#7a34b0'); faceEye(g, 13, -60, '#7a34b0');
    g.strokeStyle = '#5e2a6a'; g.lineWidth = 3; g.lineCap = 'round';
    g.beginPath(); g.moveTo(-20,-74); g.quadraticCurveTo(-12,-78,-4,-74); g.stroke();
    g.beginPath(); g.moveTo(5,-74); g.quadraticCurveTo(13,-78,21,-74); g.stroke();
    ell(g, -20, -46, 7, 4.5, 'rgba(255,120,150,.55)'); ell(g, 21, -46, 7, 4.5, 'rgba(255,120,150,.55)');
    curve(g, [[-8,-38],[0,-34],[9,-38],[4,-30],[-4,-30]], '#c02a4c'); // lips
    ell(g, -31, -44, 4, 7, GOLD); ell(g, 32, -44, 4, 7, GOLD); // earrings
    // tall bent hat
    curve(g, [[-30,-84],[-16,-128],[14,-138],[44,-122],[30,-104],[34,-84]],
      grad(g,-30,-138,44,-84,[[0,'#8a4ad0'],[.6,'#5e2a8a'],[1,'#341856']]), '#1c0c30', 3.5);
    curve(g, [[44,-122],[66,-116],[58,-100],[30,-104]], '#5e2a8a', '#1c0c30', 3); // bent tip
    ell(g, 62, -108, 6, 6, GOLD, '#8a5c10', 2);
    sparkles(g, [[-8,-116],[16,-98],[2,-128]], '#ffe9a8', .85);
    txt(g, '☾', -16, -98, 20, '#ffe9a8', 'center');
    ell(g, 0, -82, 52, 12, '#341856', GOLD, 3); // brim
    g.fillStyle = '#c02a4c'; g.fillRect(-32, -92, 64, 10); // hat band
    ell(g, 18, -87, 6, 6, '#7dffb0', GOLD, 2);
    // necklace
    g.strokeStyle = GOLD; g.lineWidth = 2.5;
    g.beginPath(); g.arc(0, -34, 15, .35, Math.PI - .35); g.stroke();
    txt(g, '✦', 0, -16, 15, GOLD, 'center');
  } else if (f.kind === 'golem' || f.kind === 'warden') {
    // organ-pipe cape
    for (let i = 0; i < 7; i++) { const x = -78 + i * 26, h = 120 - Math.abs(i - 3) * 16;
      g.fillStyle = grad(g, x, -h, x + 18, 60, [[0,'#ffe9a8'],[1,'#8a5c10']]);
      rr(g, x, 60 - h, 18, h, 7); g.fill(); g.strokeStyle = '#5e3c08'; g.lineWidth = 2; g.stroke();
      ell(g, x + 9, 66 - h, 5, 4, '#3a2408'); }
    // coat
    curve(g, [[-42,-34],[42,-34],[56,100],[24,104],[-26,104],[-56,98]],
      grad(g,-42,-34,42,104,[[0,'#3a4a66'],[1,'#182238']]), '#0c1424', 3.5);
    poly(g, [[-18,-34],[18,-34],[12,60],[-12,60]], '#f2e4c4');
    g.strokeStyle = GOLD; g.lineWidth = 3;
    g.beginPath(); g.moveTo(-18,-34); g.lineTo(-12,60); g.moveTo(18,-34); g.lineTo(12,60); g.stroke();
    for (let i = 0; i < 4; i++) ell(g, 0, -16 + i * 20, 4.5, 4.5, GOLD, '#8a5c10', 1.5);
    ell(g, 0, 78, 17, 17, grad(g,-17,61,17,95,[[0,'#ffe9a8'],[1,'#c8922c']]), '#6a4408', 3);
    txt(g, '☀', 0, 79, 22, '#6a4408', 'center');
    // arms: baton raised, other conducting
    limb(g, 40, -24, 74, -48, 88, -84, 17, '#2c3a52');
    ell(g, 89, -87, 9, 9, '#f2c8a0', '#a86a44', 2);
    g.strokeStyle = '#f7e8c8'; g.lineWidth = 4; g.lineCap = 'round';
    g.beginPath(); g.moveTo(89,-87); g.lineTo(108,-118); g.stroke();
    sparkles(g, [[108,-120]], '#ffe9a8', 1);
    limb(g, -40, -24, -72, -2, -84, 30, 17, '#2c3a52');
    ell(g, -85, 34, 9, 9, '#f2c8a0', '#a86a44', 2);
    txt(g, '♪', -92, -30, 26, GOLD, 'center'); txt(g, '♫', 70, -116, 22, TEAL, 'center');
    // face + beard + crown hat
    curve(g, [[-25,-86],[25,-86],[28,-50],[12,-32],[-12,-32],[-28,-50]],
      grad(g,-25,-86,25,-32,[[0,'#ffd8b0'],[1,'#e0a070']]), '#a86a44', 2.5);
    curve(g, [[-24,-48],[24,-48],[16,-18],[0,-8],[-16,-18]], '#e8e0d0', '#b8a888', 2);
    curve(g, [[-9,-40],[0,-36],[9,-40],[4,-32],[-4,-32]], '#a8543c');
    faceEye(g, -11, -62, '#3a5a8a', .95); faceEye(g, 12, -62, '#3a5a8a', .95);
    g.strokeStyle = '#e8e0d0'; g.lineWidth = 5; g.lineCap = 'round';
    g.beginPath(); g.moveTo(-19,-74); g.lineTo(-4,-72); g.moveTo(5,-72); g.lineTo(20,-74); g.stroke();
    poly(g, [[-28,-84],[-28,-112],[-14,-96],[0,-118],[14,-96],[28,-112],[28,-84]],
      grad(g,-28,-118,28,-84,[[0,'#ffe9a8'],[1,'#c8922c']]), '#6a4408', 3);
    ell(g, 0, -94, 6, 6, RED, GOLD, 2);
    ell(g, -18, -90, 4, 4, TEAL); ell(g, 18, -90, 4, 4, TEAL);
  } else { // ORGAN WRAITH / CINDER CHORISTER: hooded organ ghost, singing
    const robe = f.kind === 'imp' ? ['#e07a3c', '#8a2a1e'] : ['#e04c6a', '#5e1226'];
    // organ pipes halo behind shoulders
    for (let i = 0; i < 9; i++) { const x = -92 + i * 23, h = 132 - Math.abs(i - 4) * 15;
      g.fillStyle = grad(g, x, -h + 40, x + 16, 70, [[0,'#ffe9a8'],[.6,'#d8a84c'],[1,'#8a5c10']]);
      rr(g, x, 70 - h, 16, h, 7); g.fill(); g.strokeStyle = '#5e3c08'; g.lineWidth = 2; g.stroke();
      ell(g, x + 8, 78 - h, 4.6, 3.6, '#3a2408'); }
    // raised arms with long sleeves + claw hands
    limb(g, -36, -18, -76, -44, -88, -84, 21, robe[1]);
    limb(g, 36, -18, 76, -44, 88, -84, 21, robe[1]);
    limb(g, -40, -24, -74, -48, -84, -78, 8, robe[0]);
    limb(g, 40, -24, 74, -48, 84, -78, 8, robe[0]);
    for (const sx of [-1, 1]) { ell(g, sx * 89, -88, 10, 11, '#f7e4d0', '#b88a6a', 2);
      g.strokeStyle = '#f7e4d0'; g.lineWidth = 4.4; g.lineCap = 'round';
      for (const d of [-8, 0, 8]) { g.beginPath();
        g.moveTo(sx * 89 + d * .7, -96); g.quadraticCurveTo(sx * 89 + d, -108, sx * 89 + d * 1.25, -112); g.stroke(); } }
    // flowing robe, tattered hem
    curve(g, [[-40,-52],[40,-52],[58,30],[48,96],[30,78],[14,102],[-2,80],[-18,102],[-34,78],[-50,98],[-58,28]],
      grad(g,0,-52,0,102,[[0,robe[0]],[.55,robe[1]],[1,'#2c0a1c']]), '#2c0a1c', 3.5);
    g.strokeStyle = 'rgba(255,217,138,.55)'; g.lineWidth = 2.6;
    for (const dx of [-34, -16, 16, 34]) { g.beginPath();
      g.moveTo(dx * .7, -6); g.quadraticCurveTo(dx, 44, dx * 1.15, 84); g.stroke(); }
    // sash + bells
    poly(g, [[-46,44],[46,30],[50,48],[-42,62]], '#2c1448', GOLD, 2.5);
    for (const [x, y] of [[-30,60],[-8,56],[16,52],[36,48]]) {
      ell(g, x, y, 7, 7, grad(g,x-7,y-7,x+7,y+7,[[0,'#ffe9a8'],[1,'#a86e14']]), '#6a4408', 2); }
    // organ keyboard across the chest (curved panel, white + black keys)
    g.save(); g.translate(0, 8); g.rotate(-.04);
    rr(g, -44, -16, 88, 40, 10); g.fillStyle = '#3a1c10'; g.fill();
    g.strokeStyle = GOLD; g.lineWidth = 3; g.stroke();
    for (let i = 0; i < 10; i++) { g.fillStyle = i % 2 ? '#f7ecd2' : '#fff8ec';
      g.fillRect(-40 + i * 8.2, -11, 7.4, 30); }
    g.fillStyle = '#1c1024';
    for (let i = 0; i < 10; i++) if (![2, 6].includes(i % 7)) g.fillRect(-36.5 + i * 8.2, -11, 4.6, 18);
    g.restore();
    // glowing core above keys
    const core = g.createRadialGradient(0, -30, 2, 0, -30, 26);
    core.addColorStop(0, '#fff0c8'); core.addColorStop(.5, '#ffb03c'); core.addColorStop(1, 'rgba(255,120,60,0)');
    g.fillStyle = core; g.beginPath(); g.arc(0, -30, 26, 0, 7); g.fill();
    ell(g, 0, -30, 11, 11, '#ffd98a', '#a85410', 2.5);
    txt(g, '♪', 0, -29, 16, '#7a3408', 'center');
    txt(g, '♫', -62, -66, 24, '#ffe9a8', 'center'); txt(g, '♪', 64, -58, 22, TEAL, 'center');
    // hood + pale singing mask face
    curve(g, [[-38,-44],[-40,-92],[0,-112],[40,-92],[38,-44],[22,-58],[-22,-58]],
      grad(g,-40,-112,40,-44,[[0,robe[0]],[1,robe[1]]]), '#2c0a1c', 3.5);
    curve(g, [[-26,-96],[26,-96],[30,-62],[14,-42],[-14,-42],[-30,-62]],
      grad(g,-26,-96,26,-42,[[0,'#fff4e0'],[1,'#e8c8a8']]), '#b88a6a', 2.5);
    // hollow glowing eyes
    ell(g, -12, -74, 8, 10, '#2c0a1c'); ell(g, 12, -74, 8, 10, '#2c0a1c');
    ell(g, -12, -73, 3.6, 4.6, '#ffb03c'); ell(g, 12, -73, 3.6, 4.6, '#ffb03c');
    ell(g, -13.4, -76, 1.4, 1.4, '#fff'); ell(g, 10.6, -76, 1.4, 1.4, '#fff');
    g.strokeStyle = '#8a5a44'; g.lineWidth = 3; g.lineCap = 'round';
    g.beginPath(); g.moveTo(-20,-88); g.quadraticCurveTo(-12,-92,-4,-88); g.stroke();
    g.beginPath(); g.moveTo(4,-88); g.quadraticCurveTo(12,-92,20,-88); g.stroke();
    ell(g, -20, -58, 6, 4, 'rgba(224,76,106,.5)'); ell(g, 20, -58, 6, 4, 'rgba(224,76,106,.5)');
    ell(g, 0, -52, 8, 10.5, '#5e1226', '#8a2a3a', 2.5); // open singing mouth
    ell(g, 0, -47, 5, 4, '#e06a7a');
    // tiara + jewel
    poly(g, [[-24,-98],[-24,-114],[-12,-103],[0,-118],[12,-103],[24,-114],[24,-98]],
      grad(g,-24,-118,24,-98,[[0,'#ffe9a8'],[1,'#c8922c']]), '#6a4408', 2.5);
    ell(g, 0, -104, 5, 5, RED, GOLD, 2);
    sparkles(g, [[-46,-30],[48,-24],[-30,74],[34,80]], '#ffe9a8', .85);
  }
  g.restore();
}

function heroFigure(g, s) {
  const x = 270, y = 384; // whole Diva, clear of log rail (ends x204) and cards
  g.save(); g.translate(x, y); g.scale(.92, .92);
  g.shadowColor = 'rgba(0,0,0,.55)'; g.shadowBlur = 14; g.shadowOffsetY = 6;
  ell(g, 0, 100, 62, 11, 'rgba(0,0,0,.5)');
  g.shadowBlur = 0; g.shadowOffsetY = 0;
  // hair mass behind
  curve(g, [[-30,-88],[-56,-40],[-50,34],[-34,62],[-26,6],[-28,-52]],
    grad(g,-56,-88,-26,62,[[0,'#5e2440'],[1,'#2c1024']]), '#1c0a18', 3);
  curve(g, [[32,-88],[54,-36],[46,30],[34,54],[28,0],[30,-52]],
    grad(g,54,-88,28,54,[[0,'#5e2440'],[1,'#2c1024']]), '#1c0a18', 3);
  // layered gown skirt
  curve(g, [[-26,2],[26,2],[58,96],[28,104],[-30,104],[-56,94]],
    grad(g,0,0,0,104,[[0,'#1e7a8a'],[.55,'#14505e'],[1,'#0c2c3a']]), '#081c26', 3.5);
  curve(g, [[-50,72],[0,90],[52,70],[58,96],[28,104],[-30,104],[-56,94]], '#8a1832');
  g.strokeStyle = 'rgba(255,233,168,.7)'; g.lineWidth = 2.6;
  for (const dx of [-32, -11, 11, 32]) { g.beginPath();
    g.moveTo(dx * .55, 12); g.quadraticCurveTo(dx, 52, dx * 1.4, 90); g.stroke(); }
  sparkles(g, [[-28,40],[14,54],[-8,76],[34,30],[-42,66]], '#ffe9a8', .9);
  txt(g, '♪', -34, 58, 20, GOLD, 'center'); txt(g, '♫', 26, 82, 18, TEAL, 'center');
  poly(g, [[-26,100],[-8,100],[-6,108],[-30,108]], '#241226');
  poly(g, [[14,100],[32,100],[38,108],[12,108]], '#241226');
  // bodice
  curve(g, [[-27,-40],[27,-40],[30,8],[0,18],[-30,8]],
    grad(g,-27,-40,27,16,[[0,'#2a9ab0'],[1,'#14505e']]), '#081c26', 3);
  poly(g, [[-13,-38],[13,-38],[8,12],[-8,12]], '#0c2c3a');
  g.strokeStyle = GOLD; g.lineWidth = 2.6;
  for (let i = 0; i < 4; i++) { const yy = -30 + i * 11;
    g.beginPath(); g.moveTo(-9, yy); g.lineTo(9, yy + 8);
    g.moveTo(9, yy); g.lineTo(-9, yy + 8); g.stroke(); }
  ell(g, 0, -42, 7.5, 8.5, TEAL, GOLD, 2.5);
  g.fillStyle = GOLD; g.fillRect(-29, 4, 58, 9);
  // arms: left out with notes, right raised to mic
  limb(g, -26, -30, -54, -14, -66, 12, 14, '#1e7a8a');
  ell(g, -67, 16, 8.5, 8.5, '#f2c8a0', '#a86a44', 2);
  limb(g, 26, -30, 52, -46, 62, -70, 14, '#1e7a8a');
  ell(g, 63, -74, 8.5, 8.5, '#f2c8a0', '#a86a44', 2);
  txt(g, '♪', -80, -26, 26, GOLD, 'center'); txt(g, '♫', -70, -58, 22, TEAL, 'center');
  // mic stand in front right
  g.strokeStyle = '#c8a86a'; g.lineWidth = 5; g.lineCap = 'round';
  g.beginPath(); g.moveTo(76, 100); g.lineTo(66, -62); g.stroke();
  g.beginPath(); g.moveTo(56, 102); g.lineTo(96, 102); g.stroke();
  ell(g, 65, -74, 12, 14, '#2c3444', GOLD, 3);
  g.strokeStyle = 'rgba(240,192,64,.8)'; g.lineWidth = 2;
  for (const dy of [-80, -74, -68]) { g.beginPath(); g.moveTo(55, dy); g.lineTo(75, dy); g.stroke(); }
  txt(g, '♪', 92, -96, 24, GOLD, 'center');
  // face
  curve(g, [[-25,-90],[25,-90],[29,-54],[13,-32],[-13,-32],[-29,-54]],
    grad(g,-25,-90,25,-32,[[0,'#ffd8b0'],[1,'#e8a878']]), '#a86a44', 2.5);
  // hair sweep over forehead + side locks
  curve(g, [[-27,-86],[-10,-102],[22,-98],[28,-80],[12,-88],[-8,-86],[-22,-76]], '#3a1830');
  curve(g, [[-28,-78],[-34,-40],[-26,-8],[-18,-38],[-20,-70]], '#3a1830');
  curve(g, [[28,-78],[34,-42],[27,-12],[19,-40],[21,-70]], '#3a1830');
  faceEye(g, -11, -62, '#14505e'); faceEye(g, 12, -62, '#14505e');
  g.strokeStyle = '#3a1830'; g.lineWidth = 3; g.lineCap = 'round';
  g.beginPath(); g.moveTo(-19,-76); g.quadraticCurveTo(-11,-80,-3,-76); g.stroke();
  g.beginPath(); g.moveTo(4,-76); g.quadraticCurveTo(12,-80,20,-76); g.stroke();
  ell(g, -19, -48, 7, 4.5, 'rgba(255,120,150,.55)'); ell(g, 20, -48, 7, 4.5, 'rgba(255,120,150,.55)');
  curve(g, [[-8,-40],[0,-36],[9,-40],[4,-31],[-4,-31]], '#c02a4c'); // singing lips
  ell(g, 0, -36, 4.6, 3.4, '#7a1832');
  ell(g, -30, -46, 4, 7, GOLD); ell(g, 31, -46, 4, 7, GOLD);
  // tiara
  poly(g, [[-22,-94],[-22,-112],[-11,-100],[0,-116],[11,-100],[22,-112],[22,-94]],
    grad(g,-22,-116,22,-94,[[0,'#ffe9a8'],[1,'#c8922c']]), '#6a4408', 2.5);
  ell(g, 0, -102, 5, 5, TEAL, GOLD, 2);
  sparkles(g, [[-30,-104],[32,-98]], '#ffe9a8', .8);
  // necklace
  g.strokeStyle = GOLD; g.lineWidth = 2.5;
  g.beginPath(); g.arc(0, -36, 14, .35, Math.PI - .35); g.stroke();
  txt(g, '♪', 0, -18, 15, GOLD, 'center');
  g.restore();
  // DIVA label + HP below her feet, above the hand
  rr(g, x - 78, 484, 156, 52, 12); g.fillStyle = 'rgba(10,10,24,.9)'; g.fill();
  g.strokeStyle = 'rgba(63,216,200,.8)'; g.lineWidth = 2; g.stroke();
  txt(g, 'DIVA', x, 498, 16, TEAL, 'center');
  rr(g, x - 68, 510, 136, 19, 9); g.fillStyle = 'rgba(10,10,24,.9)'; g.fill();
  rr(g, x - 66, 512, 132 * Math.max(0, s.hp) / s.maxHp, 15, 7);
  g.fillStyle = s.hp <= 20 ? RED : '#5ad86a'; g.fill();
  txt(g, `${s.hp}/${s.maxHp}`, x, 520, 15, '#fff', 'center');
  if (s.block) chip(g, 28, 352, `🛡 ${s.block} BLOCK`, TEAL);
}

function cardArt(g, c, w, ay) {
  // distinct illustrated scene per card id (art window already clipped, center ay)
  const id = c.id;
  const sky = (a, b) => { const gr = g.createLinearGradient(0, ay - 44, 0, ay + 44);
    gr.addColorStop(0, a); gr.addColorStop(1, b); g.fillStyle = gr;
    g.fillRect(-w / 2, ay - 46, w, 92); };
  const moon = (x, y, r = 12) => { ell(g, x, y, r, r, '#f7e8c8');
    ell(g, x - r * .45, y - r * .3, r * .85, r * .85, 'rgba(42,26,68,.9)'); };
  const hills = col => { g.fillStyle = col; g.beginPath(); g.moveTo(-w / 2, ay + 44);
    g.lineTo(-w / 2, ay + 22); g.quadraticCurveTo(-24, ay + 2, 2, ay + 20);
    g.quadraticCurveTo(30, ay + 4, w / 2, ay + 24); g.lineTo(w / 2, ay + 44); g.fill(); };
  const curtain = col => { for (const sx of [-1, 1]) {
      curve(g, [[sx * 58, ay - 46],[sx * 30, ay - 6],[sx * 44, ay + 44],[sx * 58, ay + 44]], col);
      g.strokeStyle = GOLD; g.lineWidth = 2.5; g.beginPath();
      g.moveTo(sx * 44, ay - 44); g.quadraticCurveTo(sx * 28, ay, sx * 42, ay + 42); g.stroke(); } };
  const bell = (x, y, s, crack) => { g.save(); g.translate(x, y); g.scale(s, s);
    g.fillStyle = grad(g, -26, -34, 26, 26, [[0,'#ffe9a8'],[.55,'#d8a83c'],[1,'#8a5c10']]);
    g.beginPath(); g.moveTo(-9, -34); g.quadraticCurveTo(-27, -12, -28, 16);
    g.lineTo(-34, 24); g.lineTo(34, 24); g.lineTo(28, 16);
    g.quadraticCurveTo(27, -12, 9, -34); g.closePath(); g.fill();
    g.strokeStyle = '#5e3c08'; g.lineWidth = 2.5; g.stroke();
    g.beginPath(); g.moveTo(-27, 2); g.quadraticCurveTo(0, 12, 27, 2); g.stroke();
    txt(g, 'VII', 0, -14, 17, '#5e3c08', 'center');
    ell(g, 0, 31, 7, 7, '#3a2408');
    if (crack) { g.strokeStyle = '#3a2408'; g.lineWidth = 2.4; g.beginPath();
      g.moveTo(6, -30); g.lineTo(-2, -12); g.lineTo(8, 0); g.lineTo(0, 20); g.stroke(); }
    g.restore(); };
  const shield = (x, y, s, col = TEAL) => { g.save(); g.translate(x, y); g.scale(s, s);
    poly(g, [[0,-30],[24,-20],[20,12],[0,30],[-20,12],[-24,-20]],
      grad(g,-24,-30,24,30,[[0,'#b8fff2'],[.5,col],[1,'#14505e']]), '#0c2a30', 3);
    poly(g, [[0,-20],[15,-13],[12,8],[0,20],[-12,8],[-15,-13]], 'rgba(12,42,48,.55)');
    txt(g, '♪', 0, 1, 22, '#ffe9a8', 'center'); g.restore(); };
  const singer = (x, y, s, dress) => { g.save(); g.translate(x, y); g.scale(s, s);
    curve(g, [[-12,2],[12,2],[24,38],[-24,38]], dress, '#160d18', 2.5);
    curve(g, [[-10,-16],[10,-16],[12,4],[-12,4]], dress);
    ell(g, 0, -26, 11, 12, '#f2c8a0', '#a86a44', 2);
    curve(g, [[-12,-30],[0,-42],[13,-32],[8,-26],[-6,-27]], '#3a1830');
    ell(g, -4, -26, 1.8, 2.4, '#241226'); ell(g, 4, -26, 1.8, 2.4, '#241226');
    ell(g, 0, -19, 3.4, 2.6, '#c02a4c');
    limb(g, 10, -12, 24, -22, 30, -34, 6, dress); ell(g, 31, -36, 4, 4, '#f2c8a0');
    g.restore(); };
  const staff = (x, y, col = 'rgba(247,232,200,.85)') => { g.strokeStyle = col; g.lineWidth = 2;
    for (let i = 0; i < 5; i++) { g.beginPath(); g.moveTo(x - 44, y + i * 7);
      g.quadraticCurveTo(x, y + i * 7 - 5, x + 44, y + i * 7); g.stroke(); } };

  if (id === 'aria-strike') { sky('#3a1450', '#8a2436'); moon(38, ay - 28, 11); hills('#1d0f2e');
    singer(-16, ay + 2, 1, '#1e7a8a');
    g.strokeStyle = '#ffe9a8'; g.lineWidth = 5; g.lineCap = 'round';
    for (const r of [16, 27, 38]) { g.beginPath(); g.arc(14, ay - 26, r, -.8, .7); g.stroke(); }
    txt(g, '♪', 34, ay - 2, 24, GOLD, 'center'); txt(g, '♫', 46, ay + 20, 20, TEAL, 'center');
    g.strokeStyle = RED; g.lineWidth = 4; g.beginPath();
    g.moveTo(-44, ay + 34); g.lineTo(30, ay - 40); g.stroke();
  } else if (id === 'overture') { sky('#2a1a66', '#c86a3c');
    ell(g, 0, ay + 26, 27, 27, '#ffb03c'); ell(g, 0, ay + 26, 19, 19, '#ffd98a');
    g.strokeStyle = GOLD; g.lineWidth = 3.5; g.lineCap = 'round';
    for (let i = 0; i < 9; i++) { const a = Math.PI + i / 8 * Math.PI;
      g.beginPath(); g.moveTo(Math.cos(a) * 32, ay + 26 + Math.sin(a) * 32);
      g.lineTo(Math.cos(a) * 45, ay + 26 + Math.sin(a) * 45); g.stroke(); }
    curtain('#7a1832'); staff(0, ay - 34);
    txt(g, '♪', -22, ay - 22, 20, '#ffe9a8', 'center'); txt(g, '♫', 18, ay - 28, 20, '#ffe9a8', 'center');
    shield(0, ay + 18, .62);
  } else if (id === 'requiem-bell') { sky('#1c0f3a', '#5e1226');
    const halo = g.createRadialGradient(0, ay, 4, 0, ay, 52);
    halo.addColorStop(0, 'rgba(255,217,138,.75)'); halo.addColorStop(1, 'rgba(255,217,138,0)');
    g.fillStyle = halo; g.fillRect(-58, ay - 46, 116, 92);
    g.strokeStyle = GOLD; g.lineWidth = 4; g.beginPath();
    g.moveTo(0, ay - 46); g.lineTo(0, ay - 34); g.stroke();
    bell(0, ay - 2, 1.12, false);
    g.strokeStyle = '#ffe9a8'; g.lineWidth = 3.4; g.lineCap = 'round';
    for (const sx of [-1, 1]) for (const r of [20, 32]) { g.beginPath();
      g.arc(sx * 30, ay - 6, r, sx > 0 ? -.9 : Math.PI - .9, sx > 0 ? .9 : Math.PI + .9); g.stroke(); }
    txt(g, '♪', -44, ay + 30, 20, GOLD, 'center'); txt(g, '♫', 44, ay + 30, 20, GOLD, 'center');
  } else if (id === 'breath-mark') { sky('#10283e', '#2a5e6a'); moon(36, ay - 26, 13); hills('#0c1c2c');
    g.strokeStyle = '#b8fff2'; g.lineWidth = 4.4; g.lineCap = 'round';
    for (const dy of [-18, -2, 14]) { g.beginPath(); g.moveTo(-46, ay + dy);
      g.quadraticCurveTo(-14, ay + dy - 15, 14, ay + dy);
      g.quadraticCurveTo(36, ay + dy + 9, 27, ay + dy - 9); g.stroke(); }
    curve(g, [[-30,ay+34],[-8,ay+8],[16,ay+2],[4,ay+22],[-14,ay+36]], '#f7e8c8', '#c8a86a', 2); // feather
    g.strokeStyle = '#c8a86a'; g.lineWidth = 2.4; g.beginPath();
    g.moveTo(-28, ay + 34); g.quadraticCurveTo(-6, ay + 18, 14, ay + 4); g.stroke();
    txt(g, '𝄽', -38, ay - 28, 30, '#ffe9a8', 'center');
  } else if (id === 'minor-key') { sky('#241040', '#4a1e4e');
    for (let i = 0; i < 7; i++) { g.fillStyle = i % 2 ? '#e8dcc0' : '#fff8ec';
      g.fillRect(-49 + i * 14, ay + 8, 13, 36); g.strokeStyle = '#8a6a3a'; g.lineWidth = 1.6;
      g.strokeRect(-49 + i * 14, ay + 8, 13, 36); }
    g.fillStyle = '#1c1024';
    for (const i of [0, 1, 3, 4, 5]) g.fillRect(-42 + i * 14, ay + 8, 8, 22);
    g.strokeStyle = GOLD; g.lineWidth = 7; g.lineCap = 'round';
    g.beginPath(); g.arc(-24, ay - 20, 15, 0, 7); g.stroke();
    g.beginPath(); g.moveTo(-13, ay - 10); g.lineTo(34, ay + 6); g.stroke();
    g.lineWidth = 6; g.beginPath();
    g.moveTo(22, ay + 2); g.lineTo(30, ay - 10); g.moveTo(32, ay + 5); g.lineTo(41, ay - 6); g.stroke();
    txt(g, '♭', 40, ay - 28, 34, '#ffe9a8', 'center');
    txt(g, '♪', -44, ay - 30, 20, TEAL, 'center');
  } else if (id === 'dawn-libretto') { sky('#2a1a66', '#e08a3c');
    ell(g, 0, ay - 22, 20, 20, '#ffd98a'); ell(g, 0, ay - 22, 13, 13, '#fff0c8');
    g.strokeStyle = GOLD; g.lineWidth = 3; g.lineCap = 'round';
    for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2;
      g.beginPath(); g.moveTo(Math.cos(a) * 24, ay - 22 + Math.sin(a) * 24);
      g.lineTo(Math.cos(a) * 34, ay - 22 + Math.sin(a) * 34); g.stroke(); }
    poly(g, [[0,ay+2],[-44,ay-8],[-44,ay+34],[0,ay+42]], '#f7ecd2', '#8a6a3a', 2.5);
    poly(g, [[0,ay+2],[44,ay-8],[44,ay+34],[0,ay+42]], '#fff8ec', '#8a6a3a', 2.5);
    g.strokeStyle = '#8a6a3a'; g.lineWidth = 2;
    for (let i = 0; i < 4; i++) { g.beginPath();
      g.moveTo(-38, ay + 2 + i * 9); g.quadraticCurveTo(-20, ay - 2 + i * 9, -6, ay + 5 + i * 9);
      g.moveTo(6, ay + 5 + i * 9); g.quadraticCurveTo(20, ay - 2 + i * 9, 38, ay + 2 + i * 9); g.stroke(); }
    txt(g, '♪', -30, ay - 24, 20, '#ffe9a8', 'center'); txt(g, '♫', 32, ay - 20, 18, '#ffe9a8', 'center');
  } else if (id === 'grand-pause') { sky('#160f36', '#3a2a66'); curtain('#5e1226');
    ell(g, 0, ay - 4, 34, 34, 'rgba(255,217,138,.2)', GOLD, 3);
    g.fillStyle = '#ffe9a8'; g.fillRect(-16, ay - 26, 11, 46); g.fillRect(6, ay - 26, 11, 46);
    g.strokeStyle = '#ffe9a8'; g.lineWidth = 4; g.lineCap = 'round';
    g.beginPath(); g.arc(0, ay - 30, 20, Math.PI * 1.05, Math.PI * 1.95); g.stroke();
    ell(g, 0, ay - 36, 4.5, 4.5, '#ffe9a8'); // fermata
    shield(0, ay + 30, .55);
    txt(g, '☾', -40, ay - 30, 22, '#f7e8c8', 'center'); txt(g, '☾', 42, ay - 30, 18, '#f7e8c8', 'center');
  } else if (id === 'glass-note') { sky('#123a4e', '#2a7a8a'); moon(-38, ay - 28, 10);
    curve(g, [[-8,ay-38],[18,ay-30],[10,ay+6],[26,ay+34],[-6,ay+40],[-22,ay+8],[-26,ay-22]],
      'rgba(184,255,242,.75)', '#eafffa', 3);
    g.strokeStyle = '#0c2a30'; g.lineWidth = 2.4; g.beginPath();
    g.moveTo(2, ay - 34); g.lineTo(-6, ay - 8); g.lineTo(8, ay + 8); g.lineTo(0, ay + 34); g.stroke();
    txt(g, '♪', 0, ay + 2, 34, '#0c2a30', 'center');
    sparkles(g, [[-36,ay-10],[38,ay-22],[34,ay+24]], '#eafffa', .9);
  } else if (id === 'crescendo' || id === 'staccato' || id === 'soprano-scream') {
    sky('#3a1450', '#a83a2c'); hills('#1d0f2e'); singer(-30, ay + 4, .92, '#8a1832');
    g.fillStyle = GOLD;
    const bars = id === 'staccato' ? [14, 14, 14, 14] : [10, 20, 32, 46];
    bars.forEach((h, i) => { rr(g, -2 + i * 14, ay + 36 - h, 10, h, 3); g.fill(); });
    txt(g, '♪', 24, ay - 32, 26, '#ffe9a8', 'center'); txt(g, '♫', 44, ay - 16, 20, TEAL, 'center');
  } else if (id === 'velvet-curtain' || id === 'curtain-fall' || id === 'final-bow') {
    sky('#2a1040', '#5e1226'); curtain('#8a1832');
    if (id === 'final-bow') { singer(0, ay + 6, 1, '#14505e');
      txt(g, '✦', -30, ay - 30, 20, GOLD, 'center'); txt(g, '✦', 30, ay - 30, 20, GOLD, 'center'); }
    else shield(0, ay + 2, 1, id === 'curtain-fall' ? '#e05a4c' : TEAL);
    txt(g, '♪', 0, ay - 36, 22, GOLD, 'center');
  } else if (id === 'velvet-fang' || id === 'twin-masks') { sky('#2c0a24', '#6a1832'); moon(38, ay - 28, 11);
    if (id === 'velvet-fang') { curve(g, [[-34,ay-16],[34,ay-16],[24,ay+14],[0,ay+30],[-24,ay+14]], '#f7e4d0', '#a86a44', 3);
      poly(g, [[-20,ay-8],[-8,ay-8],[-15,ay+22]], '#fff8ec', '#c8b490', 2);
      poly(g, [[8,ay-8],[20,ay-8],[15,ay+22]], '#fff8ec', '#c8b490', 2);
      curve(g, [[-34,ay-16],[34,ay-16],[28,ay-4],[-28,ay-4]], '#c02a4c'); }
    else { for (const sx of [-1, 1]) { g.save(); g.translate(sx * 22, ay); g.rotate(sx * .16);
        curve(g, [[-20,-28],[20,-28],[16,16],[0,32],[-16,16]],
          sx < 0 ? '#f7e8c8' : '#2c1448', GOLD, 3);
        ell(g, -8, -8, 5, 4, sx < 0 ? '#241226' : '#ffe9a8');
        ell(g, 8, -8, 5, 4, sx < 0 ? '#241226' : '#ffe9a8');
        g.strokeStyle = sx < 0 ? '#8a2436' : GOLD; g.lineWidth = 3; g.beginPath();
        if (sx < 0) g.arc(0, 6, 10, .3, Math.PI - .3); else g.arc(0, 18, 10, Math.PI + .3, -.3);
        g.stroke(); g.restore(); } }
  } else if (id === 'chandelier-drop') { sky('#1c0f3a', '#4a2a66');
    g.strokeStyle = GOLD; g.lineWidth = 3; g.beginPath(); g.moveTo(0, ay - 46); g.lineTo(0, ay - 22); g.stroke();
    for (const dx of [-34, -17, 0, 17, 34]) { g.beginPath();
      g.moveTo(0, ay - 22); g.quadraticCurveTo(dx * .6, ay - 4, dx, ay - 12 + Math.abs(dx) * .3); g.stroke();
      ell(g, dx, ay - 18 + Math.abs(dx) * .3, 6, 8, '#ffd98a', GOLD, 2); }
    poly(g, [[-30,ay+2],[30,ay+2],[14,ay+30],[-14,ay+30]], 'rgba(184,255,242,.5)', GOLD, 2.5);
    g.strokeStyle = RED; g.lineWidth = 3.4; g.lineCap = 'round';
    for (const dx of [-24, 0, 24]) { g.beginPath(); g.moveTo(dx, ay + 34); g.lineTo(dx, ay + 42); g.stroke(); }
  } else if (id === 'encore-blade' || id === 'gilded-rapier' || id === 'mirror-duel') {
    sky('#241040', '#5e2a3a'); moon(-38, ay - 28, 10); hills('#160d24');
    for (const sx of (id === 'mirror-duel' ? [-1, 1] : [1])) {
      g.strokeStyle = '#f7ecd2'; g.lineWidth = 6; g.lineCap = 'round';
      g.beginPath(); g.moveTo(sx * -34, ay + 32); g.lineTo(sx * 30, ay - 34); g.stroke();
      g.strokeStyle = GOLD; g.lineWidth = 5; g.beginPath();
      g.moveTo(sx * -42, ay + 14); g.lineTo(sx * -20, ay + 38); g.stroke();
      ell(g, sx * -38, ay + 34, 6, 6, RED, GOLD, 2); }
    sparkles(g, [[0,ay-8],[36,ay+18]], '#ffe9a8', 1);
    txt(g, '♪', 40, ay - 30, 22, GOLD, 'center');
  } else if (id === 'read-score' || id === 'ticket-stub' || id === 'warm-up') {
    sky('#2a1a44', '#6a3a2c');
    g.save(); g.rotate(-.06); rr(g, -44, ay - 34, 88, 68, 6);
    g.fillStyle = '#f7ecd2'; g.fill(); g.strokeStyle = '#8a6a3a'; g.lineWidth = 3; g.stroke();
    staff(0, ay - 22, 'rgba(90,60,30,.8)'); staff(0, ay + 10, 'rgba(90,60,30,.8)');
    g.fillStyle = '#33241a';
    [[-30,-16],[-12,-10],[8,-18],[26,-8],[-22,16],[0,22],[22,14]].forEach(p =>
      ell(g, p[0], ay + p[1], 5, 4, '#33241a'));
    g.restore();
    txt(g, id === 'ticket-stub' ? '✦' : '♪', 38, ay - 32, 24, GOLD, 'center');
  } else if (id === 'hush' || id === 'ashen-veil' || id === 'moonlit-duet') {
    sky('#101c3a', '#2c3a66'); moon(0, ay - 24, 16); hills('#0c1424');
    if (id === 'moonlit-duet') { singer(-24, ay + 8, .85, '#14505e'); singer(24, ay + 8, .85, '#8a1832'); }
    else { curve(g, [[-40,ay+40],[-30,ay-16],[0,ay-34],[30,ay-16],[40,ay+40],[16,ay+26],[-16,ay+26]],
        'rgba(200,210,230,.55)', '#e8ecf7', 2.5);
      txt(g, id === 'hush' ? '𝄽' : '☾', 0, ay + 8, 32, '#ffe9a8', 'center'); }
  } else if (id === 'intermission' || id === 'stage-left' || id === 'pearl-corsage') {
    sky('#2a1a44', '#7a4a2c'); curtain('#5e2a6a');
    if (id === 'pearl-corsage') { for (let i = 0; i < 9; i++) { const a = i / 8 * Math.PI;
        ell(g, Math.cos(a) * 34, ay - 18 + Math.sin(a) * 30, 6.5, 6.5, '#fff4e8', '#c8a8b8', 1.6); }
      ell(g, 0, ay + 16, 10, 10, '#e06a8a', GOLD, 2.5); txt(g, '✿', 0, ay + 17, 18, '#ffe9a8', 'center'); }
    else { ell(g, 0, ay - 8, 24, 24, '#f7ecd2', GOLD, 3.5);
      g.strokeStyle = '#33241a'; g.lineWidth = 3.4; g.lineCap = 'round';
      g.beginPath(); g.moveTo(0, ay - 8); g.lineTo(0, ay - 24);
      g.moveTo(0, ay - 8); g.lineTo(13, ay - 2); g.stroke();
      txt(g, '☾', 0, ay + 30, 22, GOLD, 'center'); }
  } else if (id === 'golden-valve' || id === 'brass-heart') { sky('#2c1408', '#6a3408');
    ell(g, 0, ay, 30, 30, 'rgba(255,176,60,.25)', GOLD, 3);
    if (id === 'brass-heart') { curve(g, [[0,ay+30],[-30,ay+2],[-26,ay-24],[-8,ay-28],[0,ay-16],[8,ay-28],[26,ay-24],[30,ay+2]],
        grad(g,-30,ay-28,30,ay+30,[[0,'#ffb03c'],[1,'#a85410']]), '#6a3408', 3);
      txt(g, '♥', 0, ay + 2, 26, '#ffe9a8', 'center'); }
    else { g.strokeStyle = GOLD; g.lineWidth = 7; g.lineCap = 'round';
      for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2;
        g.beginPath(); g.moveTo(0, ay); g.lineTo(Math.cos(a) * 26, ay + Math.sin(a) * 26); g.stroke(); }
      ell(g, 0, ay, 10, 10, '#ffe9a8', '#8a5c10', 3); }
    sparkles(g, [[-40,ay-28],[42,ay+24]], '#ffd98a', .9);
  } else if (c.type === 'POWER') { sky('#2c1450', '#6a2a7a');
    const cols = { 'encore-meter': '#ffb03c', 'standing-ovation': GOLD, 'cinder-skin': '#e07a3c',
      'ghost-soprano': '#b8fff2', 'furnace-voice': '#e05a4c', 'requiem-choir': '#e8a8ff' };
    const col = cols[id] || GOLD;
    for (let i = 0; i < 5; i++) { const x = -40 + i * 20, h = 26 + (i % 3) * 12;
      g.fillStyle = grad(g, x, ay + 38 - h, x + 13, ay + 38, [[0,'#ffe9a8'],[1,'#8a5c10']]);
      rr(g, x, ay + 38 - h, 13, h, 5); g.fill(); }
    ell(g, 0, ay - 18, 21, 21, col, '#fff2d8', 3);
    txt(g, id === 'ghost-soprano' ? '☾' : id === 'standing-ovation' ? '♛' : '✦', 0, ay - 17, 24, '#2a1a10', 'center');
    txt(g, '♪', -38, ay - 30, 20, '#ffe9a8', 'center'); txt(g, '♫', 38, ay - 30, 20, '#ffe9a8', 'center');
  } else if (c.type === 'STATUS') { sky('#1c1c26', '#3a3a44');
    if (id === 'cracked-bell') bell(0, ay, 1, true);
    else { for (const [x, y, r] of [[-22,16,20],[4,4,26],[28,18,18],[0,28,22]])
        ell(g, x, ay + y, r, r * .7, 'rgba(90,90,105,.9)');
      txt(g, '✕', 0, ay - 24, 26, RED, 'center'); }
  } else { // remaining attacks: singer + motif by name
    sky('#33124a', '#7a2436'); moon(38, ay - 28, 11); hills('#1d0f2e');
    singer(-18, ay + 4, .95, c.type === 'ATTACK' ? '#8a1832' : '#14505e');
    txt(g, '♪', 26, ay - 24, 30, GOLD, 'center'); txt(g, '♫', 42, ay + 6, 24, TEAL, 'center');
    sparkles(g, [[14,ay+26],[44,ay-34]], '#ffe9a8', .9);
  }
}

function cardFace(g, c, x, y, w, h, angle, opts = {}) {
  g.save(); g.translate(x, y); g.rotate(angle);
  if (opts.selected) { g.shadowColor = GOLD; g.shadowBlur = 26; }
  const colors = { ATTACK:'#7a2436', SKILL:'#1e4a5e', POWER:'#4a2a7a', STATUS:'#3a3a44' };
  rr(g, -w/2, -h/2, w, h, 14); g.fillStyle = '#f2e4c4'; g.fill();
  g.shadowBlur = 0; g.strokeStyle = opts.selected ? GOLD : '#8a6a3a'; g.lineWidth = opts.selected ? 5 : 3; g.stroke();
  rr(g, -w/2+6, -h/2+6, w-12, 40, 9); g.fillStyle = colors[c.type]; g.fill();
  txt(g, c.name, 0, -h/2+27, c.name.length > 13 ? 15 : 18, '#fff', 'center');
  // art window: distinct illustrated scene per card
  const artTop = -h/2 + 52, artH = h * 0.36, ay = artTop + artH / 2;
  rr(g, -w/2+10, artTop, w-20, artH, 8);
  const ag = g.createLinearGradient(0, artTop, 0, artTop + artH);
  ag.addColorStop(0, '#3a1e5e'); ag.addColorStop(1, '#7a2a44'); g.fillStyle = ag; g.fill();
  g.save(); rr(g, -w/2+10, artTop, w-20, artH, 8); g.clip();
  g.translate(0, ay); g.scale(.96, artH / 92); g.translate(0, -ay);
  cardArt(g, c, w, ay);
  g.restore();
  rr(g, -w/2+10, artTop, w-20, artH, 8);
  g.strokeStyle = 'rgba(138,106,58,.9)'; g.lineWidth = 2; g.stroke();
  txt(g, c.type, 0, artTop + artH + 15, 14, colors[c.type], 'center');
  // wrapped text
  g.fillStyle = '#33241a'; g.font = "600 14px Georgia, serif"; g.textAlign = 'center';
  const words = c.text.split(' '); let line = '', ly = artTop + artH + 37;
  for (const word of words) {
    if (g.measureText(line + word).width > w - 26) { g.fillText(line.trim(), 0, ly); ly += 17; line = ''; }
    line += word + ' ';
  }
  g.fillText(line.trim(), 0, ly);
  if (c.dmg) txt(g, `${c.dmg}${c.hits ? '×' + c.hits : ''} DMG`, 27, h/2 - 13, 19, RED, 'center');
  else if (c.block) txt(g, `${c.block} BLOCK`, 27, h/2 - 13, 18, '#1e6a8a', 'center');
  // cost orb
  g.fillStyle = opts.affordable === false ? '#6a5a4a' : '#e07a2c';
  g.beginPath(); g.arc(-w/2+4, -h/2+4, 21, 0, 7); g.fill();
  g.strokeStyle = '#fff2d8'; g.lineWidth = 3; g.stroke();
  txt(g, String(c.cost), -w/2+4, -h/2+5, 24, '#fff', 'center');
  txt(g, c.rarity, -w/2+10, h/2-12, 10, '#8a6a3a', 'left');
  g.restore();
}

export function cardRects(s) {
  const n = s.hand.length, cx = 640, spread = Math.min(168, 840 / Math.max(1, n));
  return s.hand.map((id, i) => {
    const t = n === 1 ? 0 : i / (n - 1) - .5;
    const lift = i === s.selected ? 34 : i === s.hover ? 18 : 0;
    return { x: cx + t * spread * (n - 1), y: 664 - lift + Math.abs(t) * 20, w: 162, h: 212, angle: t * .2 };
  });
}
export function foeRects(s) {
  return s.foes.map((f, i) => ({ x: s.foes.length === 1 ? 640 : [468, 735, 982][i], y: 384, w: 230, h: 300 }));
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
  rr(g, 268, 122, 784, 74, 12); g.fillStyle = inc >= s.hp ? '#d81f30' : 'rgba(12,10,30,.88)'; g.fill();
  g.strokeStyle = '#ffe9a8'; g.lineWidth = 3; g.stroke();
  txt(g, head, 660, 160, 37, '#fff', 'center');

  heroFigure(g, s);

  // foes + intents + pressure lanes
  const rects = foeRects(s);
  s.foes.forEach((f, i) => {
    if (f.hp <= 0) { txt(g, '✕ DOWN', rects[i].x, 470, 26, DIM, 'center'); return; }
    const halo = g.createRadialGradient(rects[i].x, 384, 20, rects[i].x, 384, 168);
    halo.addColorStop(0, 'rgba(255,230,175,.58)'); halo.addColorStop(1, 'rgba(255,224,160,0)');
    g.fillStyle = halo; g.beginPath(); g.arc(rects[i].x, 384, 168, 0, 7); g.fill();
    // spotlight cone
    g.fillStyle = 'rgba(255,236,190,.09)'; g.beginPath();
    g.moveTo(rects[i].x - 26, 238); g.lineTo(rects[i].x + 26, 238);
    g.lineTo(rects[i].x + 104, 482); g.lineTo(rects[i].x - 104, 482); g.fill();
    foeFigure(g, f, rects[i].x, s.foes.length === 1 ? 392 : i === 1 ? 396 : 384, s.foes.length === 1 ? .9 : i === 1 ? .82 : .9);
    // intent badge
    const lethal = f.intent >= s.hp && f.intent > 0;
    const label = f.buff ? '⚠ BUFFS ALL +2' : lethal ? `⚔ ${f.intent} LETHAL` : `⚔ ${f.intent}`;
    g.font = "700 19px Georgia, serif"; const w = g.measureText(label).width + 30;
    rr(g, rects[i].x - w/2, 192, w, 40, 12);
    g.fillStyle = lethal ? RED : 'rgba(12,10,30,.9)'; g.fill();
    g.strokeStyle = lethal ? '#fff' : GOLD; g.lineWidth = 2; g.stroke();
    txt(g, label, rects[i].x, 213, 19, '#fff', 'center');
    rr(g, rects[i].x - 96, 482, 192, 76, 12); g.fillStyle = 'rgba(10,10,24,.88)'; g.fill(); g.strokeStyle = 'rgba(240,192,64,.8)'; g.lineWidth = 2; g.stroke();
    txt(g, f.name, rects[i].x, 500, 21, INK, 'center');
    rr(g, rects[i].x - 82, 512, 164, 22, 11); g.fillStyle = 'rgba(10,10,24,.88)'; g.fill();
    rr(g, rects[i].x - 80, 514, 160 * Math.max(0, f.hp) / f.maxHp, 18, 9); g.fillStyle = RED; g.fill();
    txt(g, `${Math.max(0, f.hp)}/${f.maxHp}`, rects[i].x, 524, 16, '#fff', 'center');
    // status chips beside the intent badge: clear of figures and hand
    let bx = rects[i].x - 176;
    if (f.vuln) bx += chip(g, bx, 198, `VULN ${f.vuln}`, '#ff9a5a') + 4;
    if (f.weak) chip(g, bx, 198, `WEAK ${f.weak}`, TEAL);
    // encore pressure pips inside the plate, right side
    txt(g, 'ENC', rects[i].x + 34, 548, 12, DIM, 'center');
    for (let p = 0; p < 4; p++) {
      g.fillStyle = p < f.lanePressure ? (f.lanePressure >= 4 ? RED : GOLD) : 'rgba(244,234,216,.25)';
      g.beginPath(); g.arc(rects[i].x + 56 + p * 17, 548, 7, 0, 7); g.fill();
    }
  });

  // selected-card damage math, focal
  const sel = s.hand[s.selected] ? byId(s.hand[s.selected]) : null;
  if (sel && sel.dmg) {
    const target = s.foes[1] && s.foes[1].hp > 0 ? s.foes[1] : s.foes.find(f => f.hp > 0);
    if (target) {
      const per = Math.floor(sel.dmg * (target.vuln ? 1.5 : 1)) + 1;
      const total = per * (sel.hits || 1);
      const math = sel.hits ? `${sel.name} ${per}×${sel.hits}=${total}${total >= target.hp ? ` LETHAL +${total - target.hp}` : ''}` : `${sel.name} ${total} DMG`;
      rr(g, 178, 228, 924, 78, 14); g.fillStyle = '#fff3cf'; g.fill();
      g.strokeStyle = '#d81f30'; g.lineWidth = 4; g.stroke();
      txt(g, math, 640, 268, 47, '#8a1220', 'center');
    }
  }
  chip(g, 34, 140, 'ENCORE full = next x2', GOLD);
  // content counts + forecast rail (right) + combat log rail (left)
  chip(g, 468, 104, '7 ACTS · 44 CARDS · 13 RELICS · 3 BOSSES', GOLD);
  rr(g, 1096, 244, 168, 160, 12); g.fillStyle = 'rgba(10,10,24,.88)'; g.fill();
  g.strokeStyle = 'rgba(240,192,64,.7)'; g.lineWidth = 2; g.stroke();
  txt(g, 'FORECAST', 1180, 268, 17, GOLD, 'center');
  txt(g, `INCOMING ${inc}`, 1180, 298, 23, RED, 'center');
  txt(g, `BLOCK ${s.block}`, 1180, 326, 18, TEAL, 'center');
  txt(g, inc > s.block ? `NET −${inc - s.block} HP` : 'FULLY BLOCKED', 1180, 352, 18, inc > s.block ? '#ff9a8a' : TEAL, 'center');
  txt(g, s.station >= 6 ? 'FINAL ACT' : 'NEXT: ACT VI', 1180, 374, 15, DIM, 'center');
  txt(g, s.station >= 6 ? 'DAWN OR BURN' : 'ELITE → RELIC', 1180, 392, 15, DIM, 'center');
  rr(g, 16, 190, 188, 146, 12); g.fillStyle = 'rgba(10,10,24,.88)'; g.fill();
  g.strokeStyle = 'rgba(63,216,200,.6)'; g.lineWidth = 2; g.stroke();
  txt(g, 'COMBAT LOG', 110, 212, 17, TEAL, 'center');
  ['Bell tolled ×2', 'Encore 3/4 charged', 'VULN applied +50%', 'Diva drew 5 cards', 'ENCORE full → next ×2']
    .forEach((line, i) => txt(g, '· ' + line, 28, 236 + i * 22, 15, INK));

  // hand
  const cards = cardRects(s);
  s.hand.forEach((id, i) => {
    const c = byId(id), r = cards[i];
    cardFace(g, c, r.x, r.y, r.w, r.h, r.angle, { selected: i === s.selected, affordable: s.steam >= c.cost });
  });

  // steam orb + piles + end turn
  g.fillStyle = '#e07a2c'; g.beginPath(); g.arc(96, 686, 52, 0, 7); g.fill();
  g.strokeStyle = '#fff2d8'; g.lineWidth = 4; g.stroke();
  txt(g, `${s.steam}/${s.maxSteam}`, 96, 680, 34, '#fff', 'center');
  txt(g, 'ENCORE', 96, 712, 15, '#fff', 'center');
  chip(g, 36, 752, `DRAW ${s.deck.length}`, TEAL);
  chip(g, 132, 752, `DISCARD ${s.discard.length}`, DIM);
  chip(g, 1078, 736, `EXHAUST ${s.exhaust.length}`, DIM);
  rr(g, 1064, 646, 182, 74, 16); g.fillStyle = '#1e7a5e'; g.fill();
  g.strokeStyle = '#b8ffd8'; g.lineWidth = 3; g.stroke();
  txt(g, 'END TURN', 1155, 676, 27, '#fff', 'center');
  txt(g, 'ENTER', 1155, 704, 14, '#b8ffd8', 'center');
}

function renderMap(g, s) {
  topHud(g, s);
  rr(g, 330, 128, 620, 104, 16); g.fillStyle = 'rgba(10,10,24,.82)'; g.fill();
  g.strokeStyle = 'rgba(240,192,64,.7)'; g.lineWidth = 2; g.stroke();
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
    rr(g, x - 84, y + 52, 168, 48, 10); g.fillStyle = 'rgba(10,10,24,.85)'; g.fill();
    txt(g, st.kind, x, y + 66, 15, TEAL, 'center');
    txt(g, st.name, x, y + 88, 13, INK, 'center');
    if (i <= s.station) txt(g, '✓', x + 34, y - 34, 24, TEAL, 'center');
  });
  txt(g, `♥ ${s.hp}/${s.maxHp} · ${s.gold} gold · ${s.relics.length}/13 relics · score ${s.score}`, 640, 700, 22, INK, 'center');
  txt(g, 'Click the glowing station to travel', 640, 742, 18, DIM, 'center');
}

function renderReward(g, s) {
  topHud(g, s);
  rr(g, 330, 138, 620, 108, 16); g.fillStyle = 'rgba(10,10,24,.82)'; g.fill();
  g.strokeStyle = 'rgba(240,192,64,.7)'; g.lineWidth = 2; g.stroke();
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
