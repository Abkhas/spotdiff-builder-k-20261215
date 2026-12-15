// THE TWO AQUARIUMS — state, screens, input.
// Calm hunt chrome (found dots, hint ring, one sentence, +100 / -5s
// in frame); the depth lives on the atlas and the finale: bank the
// pearls or carry them x2, the Midnight tank, name the night diver.
import { HALLS, DIFFS, COUNTS, SUSPECTS } from './data.js';
import { drawTank, ringFound, fish } from './art.js';

const cv = document.getElementById('cv');
const ctx = cv.getContext('2d');
const W = 1024, H = 640;
const params = new URLSearchParams(location.search);
const shot = params.get('shot');

const S = {
  screen: 'hunt', hall: 0, tank: 1,
  found: new Set(), points: 0, seconds: 150, hints: 3, streak: 0,
  sentence: 'Two aquariums, built to be the same. The twin is a little off.',
  popupAt: -1, wrongAt: null, hintAt: -1, paused: false,
  pearls: 900, carried: false, accused: -1, stars: [3, 2, 1, 0, 0, 0],
};
const PANELS = [{ x: 28, y: 92, w: 472, h: 452 }, { x: 524, y: 92, w: 472, h: 452 }];

function seedShot() {
  if (shot === 'cover') {
    S.found = new Set([0, 1, 2, 3, 4, 5, 6]); S.points = 1175;
    S.seconds = 52; S.popupAt = 6; S.wrongAt = { x: .56, y: .44 };
    S.sentence = DIFFS[6].sentence + '  5 still hiding.';
  } else if (shot === 'atlas') { S.screen = 'atlas'; S.points = 3425; }
  else if (shot === 'late') {
    S.hall = 5; S.tank = 3; S.found = new Set([0, 1, 2, 3, 4, 5, 6, 7, 8]);
    S.points = 5210; S.seconds = 74; S.hintAt = 11; S.hints = 1;
    S.sentence = 'Midnight Deep, last tank. The hint ring shows — the clock waits.';
  } else if (shot === 'finale') {
    S.screen = 'finale'; S.hall = 4; S.points = 6840;
    S.found = new Set([0, 1, 2, 3, 4, 5, 6, 7, 8, 9]);
  }
}

function paper() {
  ctx.fillStyle = '#f7efdc'; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = 'rgba(180,150,100,.12)';
  for (let i = 0; i < 40; i++) ctx.fillRect((i * 173) % W, (i * 97) % H, 26, 2);
}
function text(str, x, y, size, colour = '#33414f', align = 'left', bold = false) {
  ctx.fillStyle = colour; ctx.textAlign = align; ctx.textBaseline = 'middle';
  ctx.font = `${bold ? 'bold ' : ''}${size}px Georgia, serif`;
  ctx.fillText(str, x, y);
}
function hud() {
  text('THE TWO AQUARIUMS', 28, 30, 25, '#1d3a52', 'left', true);
  text(`${HALLS[S.hall].name} · Tank ${S.tank} of 3`, 28, 58, 16, '#7a6a52');
  // found dots
  text('FOUND', 330, 30, 15, '#7a6a52', 'left', true);
  for (let i = 0; i < 12; i++) {
    ctx.beginPath(); ctx.arc(402 + i * 21, 30, 8, 0, Math.PI * 2);
    if (S.found.has(i)) { ctx.fillStyle = '#ff4757'; ctx.fill(); }
    else { ctx.strokeStyle = '#b8a888'; ctx.lineWidth = 2; ctx.stroke(); }
  }
  text(`${12 - S.found.size} LEFT`, 402 + 12 * 21 + 8, 30, 17, '#d63031', 'left', true);
  text(`${S.points.toLocaleString()} PTS`, 996, 30, 20, '#1d3a52', 'right', true);
  // clock bar + hints
  const mm = Math.floor(S.seconds / 60), ss = String(S.seconds % 60).padStart(2, '0');
  text(`${mm}:${ss}`, 330, 58, 17, S.seconds < 30 ? '#d63031' : '#33414f', 'left', true);
  ctx.fillStyle = '#e3d5b8'; ctx.beginPath(); ctx.roundRect(382, 51, 300, 13, 6); ctx.fill();
  ctx.fillStyle = S.seconds < 30 ? '#d63031' : '#1b9aaa';
  ctx.beginPath(); ctx.roundRect(382, 51, 300 * Math.min(1, S.seconds / 150), 13, 6); ctx.fill();
  text('HINT', 716, 58, 15, '#7a6a52', 'left', true);
  for (let i = 0; i < 3; i++) {
    ctx.beginPath(); ctx.arc(772 + i * 24, 58, 8, 0, Math.PI * 2);
    if (i < S.hints) { ctx.fillStyle = '#f2c14e'; ctx.fill(); }
    else { ctx.strokeStyle = '#b8a888'; ctx.lineWidth = 2; ctx.stroke(); }
  }
  text('wrong click -5s', 996, 58, 15, '#d63031', 'right');
}
function footer() {
  ctx.fillStyle = '#fffaf0'; ctx.beginPath(); ctx.roundRect(28, 562, 968, 52, 12); ctx.fill();
  ctx.strokeStyle = '#d8c8a4'; ctx.lineWidth = 2; ctx.stroke();
  text(S.sentence, 512, 588, 20, '#33414f', 'center');
}
function hunt() {
  paper(); hud();
  PANELS.forEach((p, i) => {
    text(i === 0 ? 'MASTER' : 'TWIN', p.x + p.w / 2, 80, 15, '#7a6a52', 'center', true);
    drawTank(ctx, p.x, p.y, p.w, p.h, HALLS[S.hall], i, 7 + S.hall * 13 + S.tank);
    ringFound(ctx, p.x, p.y, p.w, p.h, S.found,
      i === 1 ? S.popupAt : -1, i === 1 ? S.wrongAt : null, i === 1 ? S.hintAt : -1);
  });
  footer();
}
function card(x, y, w, h, fill = '#fffaf0') {
  ctx.fillStyle = fill; ctx.beginPath(); ctx.roundRect(x, y, w, h, 14); ctx.fill();
  ctx.strokeStyle = '#d8c8a4'; ctx.lineWidth = 2; ctx.stroke();
}
function atlas() {
  paper();
  text('THE SIX HALLS', 28, 36, 28, '#1d3a52', 'left', true);
  text(`${COUNTS.tanks} tanks · ${COUNTS.changed} changed details · ${COUNTS.lookalikes} lookalike fish · 12 to find a tank`,
    996, 36, 17, '#7a6a52', 'right');
  HALLS.forEach((hall, i) => {
    const x = 28 + (i % 3) * 328, y = 66 + Math.floor(i / 3) * 212;
    card(x, y, 312, 196);
    drawTank(ctx, x + 14, y + 12, 284, 118, hall, i % 2, 31 + i * 7);
    text(hall.name, x + 16, y + 152, 20, '#1d3a52', 'left', true);
    text('3 tanks · 12 each', x + 16, y + 178, 15, '#7a6a52');
    text('★'.repeat(S.stars[i]) + '☆'.repeat(3 - S.stars[i]), x + 296, y + 160, 20, '#f2a007', 'right');
  });
  // priced depth row
  const y = 500;
  card(28, y, 312, 112, '#eaf6ee');
  text('BANK THE PEARLS  +900', 44, y + 30, 20, '#1e8a4c', 'left', true);
  text('Safe. The pearls are yours tonight.', 44, y + 62, 16);
  text('[B] bank', 44, y + 90, 15, '#7a6a52');
  card(356, y, 312, 112, '#fdf0e2');
  text('CARRY THEM  x2 = 1,800', 372, y + 30, 20, '#c25e10', 'left', true);
  text('Clear the next tank or lose the 900.', 372, y + 62, 16);
  text('[C] carry', 372, y + 90, 15, '#7a6a52');
  card(684, y, 312, 112, '#e8ecfa');
  text('MIDNIGHT TANK  14 in 2:30', 700, y + 30, 20, '#33479e', 'left', true);
  text('Two extra lies, stars doubled.', 700, y + 62, 16);
  text('[S] swim it', 700, y + 90, 15, '#7a6a52');
}
function finale() {
  paper();
  text('NAME THE NIGHT DIVER', 28, 34, 27, '#1d3a52', 'left', true);
  text('16 finale lies · right +2,400 · wrong and he swims', 996, 34, 17, '#7a6a52', 'right');
  PANELS.forEach((p, i) => {
    const q = { x: p.x, y: 58, w: p.w, h: 330 };
    text(i === 0 ? 'MASTER' : 'TWIN', q.x + q.w / 2, 52, 0, '#fff', 'center');
    drawTank(ctx, q.x, q.y, q.w, q.h, HALLS[4], i, 99);
    ringFound(ctx, q.x, q.y, q.w, q.h, S.found);
  });
  SUSPECTS.forEach((s, i) => {
    const x = 28 + i * 328, y = 410;
    card(x, y, 312, 128, S.accused === i ? '#fde8e8' : '#fffaf0');
    text(s.name, x + 18, y + 32, 20, '#1d3a52', 'left', true);
    text(s.note, x + 18, y + 62, 16, '#7a6a52');
    text(`accuse  -${s.price} if wrong`, x + 18, y + 96, 17, '#d63031', 'left', true);
  });
  text('One of them moved the pearl, lit the window and dressed the octopus.',
    512, 578, 19, '#33414f', 'center');
  text('Click a name to accuse · [M] atlas · [R] restart', 512, 606, 15, '#7a6a52', 'center');
}
function draw() {
  if (S.screen === 'atlas') atlas();
  else if (S.screen === 'finale') finale();
  else hunt();
}

function clickTank(mx, my) {
  for (const p of PANELS) {
    if (mx < p.x || mx > p.x + p.w || my < p.y || my > p.y + p.h) continue;
    const u = (mx - p.x) / p.w, v = (my - p.y) / p.h;
    let best = -1, bd = 1e9;
    DIFFS.forEach((d, i) => {
      const dist = Math.hypot(u - d.x, (v - d.y) * (p.h / p.w));
      if (dist < bd) { bd = dist; best = i; }
    });
    if (bd < DIFFS[best].r * .95 && !S.found.has(best)) {
      S.found.add(best); S.streak++; S.popupAt = best; S.wrongAt = null; S.hintAt = -1;
      S.points += 100 + Math.min(50, S.streak * 10);
      S.sentence = DIFFS[best].sentence + `  ${12 - S.found.size} still hiding.`;
      if (S.found.size === 12) {
        S.sentence = 'Tank clear. Bank the pearls, or carry them x2 into the next hall? [M]';
        S.screen = 'atlas';
      }
    } else if (!S.found.has(best) || bd >= DIFFS[best].r * .95) {
      S.seconds = Math.max(0, S.seconds - 5); S.streak = 0; S.popupAt = -1;
      S.wrongAt = { x: u, y: v };
      S.sentence = 'Nothing changed there. Five seconds, gone.';
    }
    draw(); return;
  }
}
cv.addEventListener('click', e => {
  const r = cv.getBoundingClientRect();
  const mx = (e.clientX - r.left) * W / r.width, my = (e.clientY - r.top) * H / r.height;
  if (S.screen === 'hunt') clickTank(mx, my);
  else if (S.screen === 'finale' && my > 410 && my < 538) {
    const i = Math.floor((mx - 28) / 328);
    if (SUSPECTS[i]) {
      S.accused = i;
      if (SUSPECTS[i].guilty) { S.points += 2400; }
      else S.points = Math.max(0, S.points - SUSPECTS[i].price);
      draw();
    }
  } else if (S.screen === 'atlas') { S.screen = 'hunt'; draw(); }
});
addEventListener('keydown', e => {
  const k = e.key.toLowerCase();
  if (k === 'h' && S.hints > 0 && S.screen === 'hunt') {
    const left = DIFFS.map((d, i) => i).filter(i => !S.found.has(i));
    if (left.length) { S.hintAt = left[0]; S.hints--; S.sentence = 'The ring shows where. The clock waits.'; }
  } else if (k === 'm') S.screen = S.screen === 'atlas' ? 'hunt' : 'atlas';
  else if (k === 'f') S.screen = 'finale';
  else if (k === 'b') { S.points += 900; S.carried = false; S.screen = 'hunt'; }
  else if (k === 'c') { S.carried = true; S.screen = 'hunt'; }
  else if (k === 's') { S.hall = 5; S.screen = 'hunt'; }
  else if (k === 'p') S.paused = !S.paused;
  else if (k === 'r') location.reload();
  draw();
});
setInterval(() => {
  if (shot || S.paused || S.screen !== 'hunt' || S.hintAt >= 0) return;
  if (S.seconds > 0) { S.seconds--; draw(); }
}, 1000);

seedShot();
draw();
window.__counts = COUNTS;
