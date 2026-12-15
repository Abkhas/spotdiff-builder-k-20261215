// Canvas art for THE TWO AQUARIUMS. One scene painter, two variants:
// variant 0 = MASTER, variant 1 = TWIN with the 12 details changed.
// Everything is drawn from primitives; identical lookalike fish and
// bubbles come from a fixed seed so both panels share them exactly.
import { DIFFS } from './data.js';

function rng(seed) { let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
const FISH_COLOURS = ['#ff9f43', '#ffd93d', '#6bcbef', '#ff6b9d', '#95e06c', '#c39bff'];

export function fish(ctx, x, y, s, colour, flip = 1, stripe = '#ffffff') {
  ctx.save(); ctx.translate(x, y); ctx.scale(flip * s, s);
  ctx.fillStyle = colour;
  ctx.beginPath(); ctx.ellipse(0, 0, 16, 9, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.moveTo(-14, 0); ctx.lineTo(-26, -9); ctx.lineTo(-26, 9); ctx.closePath(); ctx.fill();
  ctx.fillStyle = stripe; ctx.fillRect(-2, -8, 5, 16);
  ctx.fillStyle = '#17324a'; ctx.beginPath(); ctx.arc(9, -2, 2.2, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}
function coral(ctx, x, y, s, colour) {
  ctx.strokeStyle = colour; ctx.lineWidth = 5 * s; ctx.lineCap = 'round';
  const branch = (bx, by, ang, len, d) => {
    if (!d) return;
    const ex = bx + Math.cos(ang) * len, ey = by + Math.sin(ang) * len;
    ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(ex, ey); ctx.stroke();
    branch(ex, ey, ang - .45, len * .72, d - 1);
    branch(ex, ey, ang + .4, len * .72, d - 1);
  };
  branch(x, y, -Math.PI / 2, 26 * s, 3);
}
function plant(ctx, x, y, h, colour) {
  ctx.strokeStyle = colour; ctx.lineWidth = 4; ctx.lineCap = 'round';
  for (let i = -1; i <= 1; i++) {
    ctx.beginPath(); ctx.moveTo(x + i * 6, y);
    ctx.quadraticCurveTo(x + i * 12, y - h * .6, x + i * 8 + (i ? 6 : -4), y - h); ctx.stroke();
  }
}
function star(ctx, x, y, r, colour) {
  ctx.fillStyle = colour; ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + i * Math.PI / 5, rad = i % 2 ? r * .45 : r;
    ctx[i ? 'lineTo' : 'moveTo'](x + Math.cos(a) * rad, y + Math.sin(a) * rad);
  }
  ctx.closePath(); ctx.fill();
}
function jelly(ctx, x, y, s, colour, glow) {
  if (glow) { const g = ctx.createRadialGradient(x, y, 2, x, y, 34 * s);
    g.addColorStop(0, 'rgba(255,220,250,.85)'); g.addColorStop(1, 'rgba(255,220,250,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, 34 * s, 0, Math.PI * 2); ctx.fill(); }
  ctx.fillStyle = colour;
  ctx.beginPath(); ctx.arc(x, y, 16 * s, Math.PI, 0); ctx.quadraticCurveTo(x, y + 8 * s, x - 16 * s, y); ctx.fill();
  ctx.strokeStyle = colour; ctx.lineWidth = 2.5 * s;
  for (let i = -2; i <= 2; i++) { ctx.beginPath(); ctx.moveTo(x + i * 6 * s, y + 4 * s);
    ctx.quadraticCurveTo(x + i * 8 * s, y + 20 * s, x + i * 5 * s, y + 34 * s); ctx.stroke(); }
}
function turtle(ctx, x, y, s, withStar) {
  ctx.fillStyle = '#3f9e63';
  for (const [dx, dy] of [[-26, 12], [22, 14], [-24, -12], [24, -10]]) {
    ctx.beginPath(); ctx.ellipse(x + dx * s, y + dy * s, 13 * s, 7 * s, dx > 0 ? .6 : -.6, 0, Math.PI * 2); ctx.fill(); }
  ctx.beginPath(); ctx.arc(x + 40 * s, y - 4 * s, 10 * s, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#17324a'; ctx.beginPath(); ctx.arc(x + 44 * s, y - 7 * s, 2 * s, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#2e7d4f'; ctx.beginPath(); ctx.ellipse(x, y, 36 * s, 24 * s, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#57b877'; ctx.lineWidth = 2.5 * s;
  for (const dx of [-18, 0, 18]) { ctx.beginPath(); ctx.ellipse(x + dx * s, y, 11 * s, 15 * s, 0, 0, Math.PI * 2); ctx.stroke(); }
  if (withStar) star(ctx, x, y - 2 * s, 9 * s, '#ffd93d');
}
function diver(ctx, x, y, s, lampOn) {
  ctx.strokeStyle = '#24425e'; ctx.lineWidth = 8 * s; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 18 * s, y + 26 * s); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 8 * s, y + 30 * s); ctx.stroke();
  ctx.fillStyle = '#e4572e'; ctx.beginPath(); ctx.ellipse(x, y - 12 * s, 13 * s, 20 * s, .35, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#c8d6e0'; ctx.fillRect(x - 20 * s, y - 30 * s, 9 * s, 26 * s);
  ctx.fillStyle = '#f2c99a'; ctx.beginPath(); ctx.arc(x + 12 * s, y - 30 * s, 10 * s, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#17324a'; ctx.lineWidth = 3 * s;
  ctx.beginPath(); ctx.arc(x + 14 * s, y - 30 * s, 8 * s, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = '#24425e'; ctx.lineWidth = 7 * s;
  ctx.beginPath(); ctx.moveTo(x + 6 * s, y - 16 * s); ctx.lineTo(x + 30 * s, y - 8 * s); ctx.stroke();
  if (lampOn) { const g = ctx.createRadialGradient(x + 38 * s, y - 6 * s, 2, x + 38 * s, y - 6 * s, 42 * s);
    g.addColorStop(0, 'rgba(255,240,170,.95)'); g.addColorStop(1, 'rgba(255,240,170,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x + 38 * s, y - 6 * s, 42 * s, 0, Math.PI * 2); ctx.fill(); }
  ctx.fillStyle = lampOn ? '#ffd93d' : '#5a6b7a';
  ctx.beginPath(); ctx.arc(x + 36 * s, y - 7 * s, 6 * s, 0, Math.PI * 2); ctx.fill();
}
function octopus(ctx, x, y, s, hat) {
  ctx.strokeStyle = '#b565d8'; ctx.lineWidth = 7 * s; ctx.lineCap = 'round';
  for (let i = 0; i < 5; i++) { const dx = (i - 2) * 12 * s;
    ctx.beginPath(); ctx.moveTo(x + dx, y + 16 * s);
    ctx.quadraticCurveTo(x + dx * 1.5, y + 34 * s, x + dx * 1.2 + (i % 2 ? 8 : -8) * s, y + 40 * s); ctx.stroke(); }
  ctx.fillStyle = '#c77fe0'; ctx.beginPath(); ctx.arc(x, y, 24 * s, Math.PI, 0);
  ctx.quadraticCurveTo(x, y + 22 * s, x - 24 * s, y); ctx.fill();
  ctx.fillStyle = '#fff';
  for (const dx of [-9, 9]) { ctx.beginPath(); ctx.arc(x + dx * s, y + 2 * s, 5 * s, 0, Math.PI * 2); ctx.fill(); }
  ctx.fillStyle = '#17324a';
  for (const dx of [-9, 9]) { ctx.beginPath(); ctx.arc(x + dx * s, y + 3 * s, 2.4 * s, 0, Math.PI * 2); ctx.fill(); }
  if (hat) { ctx.fillStyle = '#ffffff'; ctx.fillRect(x - 15 * s, y - 34 * s, 30 * s, 9 * s);
    ctx.beginPath(); ctx.ellipse(x, y - 34 * s, 13 * s, 7 * s, 0, Math.PI, 0); ctx.fill();
    ctx.fillStyle = '#e4572e'; ctx.fillRect(x - 15 * s, y - 27 * s, 30 * s, 3 * s); }
}
function seahorse(ctx, x, y, s, colour) {
  ctx.strokeStyle = colour; ctx.lineWidth = 9 * s; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x, y - 26 * s);
  ctx.quadraticCurveTo(x + 16 * s, y - 8 * s, x + 4 * s, y + 10 * s);
  ctx.quadraticCurveTo(x - 8 * s, y + 26 * s, x + 8 * s, y + 30 * s); ctx.stroke();
  ctx.fillStyle = colour; ctx.beginPath(); ctx.arc(x + 2 * s, y - 30 * s, 9 * s, 0, Math.PI * 2); ctx.fill();
  ctx.fillRect(x + 8 * s, y - 33 * s, 14 * s, 5 * s);
  ctx.fillStyle = '#17324a'; ctx.beginPath(); ctx.arc(x + 4 * s, y - 32 * s, 2 * s, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,.55)';
  ctx.beginPath(); ctx.ellipse(x - 10 * s, y - 6 * s, 6 * s, 13 * s, -.5, 0, Math.PI * 2); ctx.fill();
}
function crab(ctx, x, y, s, raised) {
  ctx.strokeStyle = '#d94f30'; ctx.lineWidth = 4 * s; ctx.lineCap = 'round';
  for (const side of [-1, 1]) for (let i = 0; i < 3; i++) {
    ctx.beginPath(); ctx.moveTo(x + side * 14 * s, y + 4 * s);
    ctx.lineTo(x + side * (26 + i * 4) * s, y + (12 + i * 3) * s); ctx.stroke(); }
  ctx.fillStyle = '#e4572e'; ctx.beginPath(); ctx.ellipse(x, y, 19 * s, 12 * s, 0, 0, Math.PI * 2); ctx.fill();
  for (const side of [-1, 1]) {
    const cy = (raised && side > 0) ? y - 26 * s : y - 10 * s;
    ctx.strokeStyle = '#d94f30'; ctx.lineWidth = 5 * s;
    ctx.beginPath(); ctx.moveTo(x + side * 14 * s, y - 4 * s); ctx.lineTo(x + side * 26 * s, cy + 6 * s); ctx.stroke();
    ctx.fillStyle = '#e4572e'; ctx.beginPath(); ctx.arc(x + side * 28 * s, cy, 8 * s, 0, Math.PI * 2); ctx.fill(); }
  ctx.fillStyle = '#17324a';
  for (const dx of [-6, 6]) { ctx.beginPath(); ctx.arc(x + dx * s, y - 13 * s, 2.4 * s, 0, Math.PI * 2); ctx.fill(); }
}

export function drawTank(ctx, X, Y, W, H, hall, variant, seed = 7) {
  // Paint in a fixed 472x452 design space, scaled to the panel, so
  // atlas mini-tanks and the finale keep the cover's proportions.
  ctx.save();
  ctx.translate(X, Y);
  ctx.scale(W / 472, H / 452);
  X = 0; Y = 0; W = 472; H = 452;
  const twin = variant === 1;
  const px = u => X + u * W, py = v => Y + v * H;
  ctx.save();
  ctx.beginPath(); ctx.roundRect(X, Y, W, H, 18); ctx.clip();
  const g = ctx.createLinearGradient(0, Y, 0, Y + H);
  g.addColorStop(0, hall.water[0]); g.addColorStop(1, hall.water[1]);
  ctx.fillStyle = g; ctx.fillRect(X, Y, W, H);
  // light rays + back arches
  ctx.fillStyle = 'rgba(255,255,255,.13)';
  for (let i = 0; i < 4; i++) { ctx.beginPath();
    ctx.moveTo(px(.08 + i * .26), Y); ctx.lineTo(px(.2 + i * .26), Y);
    ctx.lineTo(px(.1 + i * .26), py(.85)); ctx.lineTo(px(-.02 + i * .26), py(.85)); ctx.closePath(); ctx.fill(); }
  ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.lineWidth = 3;
  for (let i = 0; i < 3; i++) { ctx.beginPath();
    ctx.arc(px(.2 + i * .3), py(.98), W * .17, Math.PI, 0); ctx.stroke(); }
  // sand + rocks
  ctx.fillStyle = hall.sand; ctx.beginPath(); ctx.moveTo(X, py(.88));
  ctx.quadraticCurveTo(px(.3), py(.82), px(.55), py(.88));
  ctx.quadraticCurveTo(px(.8), py(.93), X + W, py(.87));
  ctx.lineTo(X + W, Y + H); ctx.lineTo(X, Y + H); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#8a97a5';
  for (const [u, v, r] of [[.06, .9, 26], [.42, .93, 20], [.9, .92, 30], [.68, .95, 16]]) {
    ctx.beginPath(); ctx.ellipse(px(u), py(v), r, r * .55, 0, Math.PI, 0); ctx.fill(); }
  // lookalike fish school + bubbles (identical in both panels)
  const rand = rng(seed);
  for (let i = 0; i < 26; i++) {
    const u = .05 + rand() * .9, v = .14 + rand() * .62, s = .45 + rand() * .55;
    fish(ctx, px(u), py(v), s, FISH_COLOURS[i % 6], rand() > .5 ? 1 : -1);
  }
  ctx.strokeStyle = 'rgba(255,255,255,.75)'; ctx.lineWidth = 1.6;
  for (let i = 0; i < 34; i++) { const u = rand(), v = rand();
    ctx.beginPath(); ctx.arc(px(u), py(v), 2 + rand() * 4, 0, Math.PI * 2); ctx.stroke(); }
  // manta ray gliding mid-water + a neat school arc (same in both)
  ctx.fillStyle = 'rgba(38,70,110,.8)';
  ctx.beginPath();
  ctx.moveTo(px(.52), py(.4));
  ctx.quadraticCurveTo(px(.63), py(.32), px(.74), py(.4));
  ctx.quadraticCurveTo(px(.63), py(.46), px(.52), py(.4));
  ctx.fill();
  ctx.strokeStyle = 'rgba(38,70,110,.8)'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(px(.52), py(.4));
  ctx.quadraticCurveTo(px(.45), py(.46), px(.42), py(.54)); ctx.stroke();
  ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(px(.7), py(.395), 2.6, 0, Math.PI * 2); ctx.fill();
  for (let i = 0; i < 8; i++) {
    const a = i / 7 * Math.PI;
    fish(ctx, px(.3 + Math.cos(a) * .13), py(.46 - Math.sin(a) * .07), .5, '#ffd93d', 1);
  }
  // plants, coral, starfish
  plant(ctx, px(.05), py(.92), 74, '#2e9e6b'); plant(ctx, px(.95), py(.92), 88, '#2e9e6b');
  plant(ctx, px(.36), py(.94), 52, '#57b877'); plant(ctx, px(.6), py(.94), 60, '#57b877');
  coral(ctx, px(.16), py(.93), 1, '#ff7a59'); coral(ctx, px(.84), py(.94), .8, '#ff9fd0');
  coral(ctx, px(.46), py(.95), .65, '#ffb84d');
  star(ctx, px(.2), py(.94), 11, '#ff9f43'); star(ctx, px(.76), py(.95), 9, '#ff6b9d');
  // sign (diff 1)
  ctx.fillStyle = '#7a4a2b'; ctx.beginPath(); ctx.roundRect(px(.36), py(.045), W * .28, H * .1, 8); ctx.fill();
  ctx.fillStyle = '#ffe9b8'; ctx.font = `bold ${Math.round(H * .052)}px Georgia, serif`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(twin ? 'CORAL COVRT' : 'CORAL COURT', px(.5), py(.097));
  // hanging lanterns
  for (const u of [.12, .88]) { ctx.strokeStyle = '#5a4632'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(px(u), Y); ctx.lineTo(px(u), py(.09)); ctx.stroke();
    ctx.fillStyle = '#ffd93d'; ctx.beginPath(); ctx.arc(px(u), py(.13), 9, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#7a4a2b'; ctx.stroke(); }
  // jellyfish (diff 7: centre one glows only in MASTER)
  jelly(ctx, px(.4), py(.2), 1, '#ff9fd0', !twin);
  jelly(ctx, px(.58), py(.16), .7, '#c39bff', true);
  jelly(ctx, px(.14), py(.34), .6, '#8fe3ff', true);
  // turtle (diff 2), diver (diff 3), seahorse (diff 6)
  turtle(ctx, px(.24), py(.3), 1, !twin);
  diver(ctx, px(.78), py(.27), 1, !twin);
  seahorse(ctx, px(.12), py(.58), 1, twin ? '#ff6b9d' : '#f2c14e');
  // sand castle (diff 8 window)
  ctx.fillStyle = '#e8cf96';
  ctx.fillRect(px(.43), py(.62), W * .14, H * .24);
  for (const u of [.43, .53]) { ctx.fillRect(px(u), py(.54), W * .045, H * .32);
    ctx.fillStyle = '#e4572e'; ctx.beginPath();
    ctx.moveTo(px(u) - 3, py(.54)); ctx.lineTo(px(u) + W * .022, py(.47)); ctx.lineTo(px(u) + W * .045 + 3, py(.54));
    ctx.closePath(); ctx.fill(); ctx.fillStyle = '#e8cf96'; }
  ctx.fillStyle = twin ? '#ffd93d' : '#6b7c8c';
  ctx.beginPath(); ctx.roundRect(px(.482), py(.66), W * .036, H * .09, 6); ctx.fill();
  ctx.fillStyle = '#8a6b42'; ctx.beginPath(); ctx.arc(px(.5), py(.86), W * .03, Math.PI, 0); ctx.fill();
  // wreck (diff 9 flag)
  ctx.save(); ctx.translate(px(.3), py(.8)); ctx.rotate(-.12);
  ctx.fillStyle = '#7a4a2b'; ctx.beginPath();
  ctx.moveTo(-52, 0); ctx.lineTo(52, 0); ctx.lineTo(36, 26); ctx.lineTo(-36, 26); ctx.closePath(); ctx.fill();
  ctx.fillRect(-3, -58, 6, 58);
  ctx.fillStyle = '#fff6e0'; ctx.beginPath();
  ctx.moveTo(3, -56); ctx.lineTo(38, -22); ctx.lineTo(3, -22); ctx.closePath(); ctx.fill();
  ctx.fillStyle = twin ? '#1b9aaa' : '#e4572e';
  ctx.beginPath(); ctx.moveTo(3, -58); ctx.lineTo(30, -50); ctx.lineTo(3, -42); ctx.closePath(); ctx.fill();
  ctx.restore();
  // chest (diff 5)
  ctx.fillStyle = '#8a5a33'; ctx.fillRect(px(.58), py(.82), W * .09, H * .09);
  ctx.save(); ctx.translate(px(.58), py(.82)); ctx.rotate(twin ? -.7 : 0);
  ctx.fillStyle = '#a06a3a'; ctx.beginPath(); ctx.arc(W * .045, 0, W * .045, Math.PI, 0); ctx.fill(); ctx.restore();
  if (twin) { ctx.fillStyle = '#fff3d6';
    for (let i = 0; i < 7; i++) { ctx.beginPath();
      ctx.arc(px(.6) + i * 7, py(.815) - (i % 3) * 4, 4, 0, Math.PI * 2); ctx.fill(); } }
  ctx.fillStyle = '#f2c14e'; ctx.fillRect(px(.618), py(.845), 8, 10);
  // oyster (diff 12)
  ctx.fillStyle = '#b8c4ce'; ctx.beginPath(); ctx.ellipse(px(.7), py(.56), 20, 9, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(px(.7), py(.535), 19, 8, -.35, Math.PI, 0); ctx.fill();
  if (!twin) { ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(px(.7), py(.545), 6, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = 'rgba(255,200,230,.8)'; ctx.beginPath(); ctx.arc(px(.695), py(.538), 2.4, 0, Math.PI * 2); ctx.fill(); }
  // octopus (diff 4), crab (diff 10)
  octopus(ctx, px(.86), py(.72), 1, twin);
  crab(ctx, px(.08), py(.86), .9, twin);
  // gauge (diff 11)
  ctx.fillStyle = '#fffaf0'; ctx.beginPath(); ctx.arc(px(.93), py(.42), 21, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#7a4a2b'; ctx.lineWidth = 3; ctx.stroke();
  ctx.fillStyle = '#17324a'; ctx.font = `bold ${Math.round(H * .045)}px Georgia, serif`;
  ctx.fillText(twin ? '23°' : '18°', px(.93), py(.425));
  // anchor + rope, visitor silhouettes along the glass
  ctx.strokeStyle = '#5a6b7a'; ctx.lineWidth = 5; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(px(.66), py(.3)); ctx.lineTo(px(.66), py(.42)); ctx.stroke();
  ctx.beginPath(); ctx.arc(px(.66), py(.42), 14, .15 * Math.PI, .85 * Math.PI); ctx.stroke();
  ctx.fillStyle = 'rgba(20,38,58,.55)';
  for (const [u, s] of [[.18, 1], [.3, .75], [.72, .85], [.84, 1.05]]) {
    ctx.beginPath(); ctx.arc(px(u), py(1.0), 13 * s, Math.PI, 0); ctx.fill();
    ctx.beginPath(); ctx.arc(px(u), py(.955), 8 * s, 0, Math.PI * 2); ctx.fill(); }
  ctx.restore();
  // stone frame
  ctx.strokeStyle = '#8a6b42'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.roundRect(X, Y, W, H, 18); ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,.5)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.roundRect(X + 5, Y + 5, W - 10, H - 10, 14); ctx.stroke();
  ctx.restore();
}

export function ringFound(ctx, X, Y, W, H, found, popupAt = -1, wrongAt = null, hintAt = -1) {
  DIFFS.forEach((d, i) => {
    if (!found.has(i)) return;
    const x = X + d.x * W, y = Y + d.y * H;
    ctx.strokeStyle = '#ff4757'; ctx.lineWidth = 3.5;
    ctx.beginPath(); ctx.arc(x, y, d.r * W * .62, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = '#ff4757'; ctx.beginPath();
    ctx.arc(x + d.r * W * .55, y - d.r * W * .55, 11, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#fff'; ctx.font = 'bold 13px Georgia, serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(String(i + 1), x + d.r * W * .55, y - d.r * W * .55 + 1);
    if (i === popupAt) {
      ctx.fillStyle = '#eaf6ee'; ctx.beginPath();
      ctx.roundRect(x - 104, y + 26, 76, 34, 10); ctx.fill();
      ctx.strokeStyle = '#1e8a4c'; ctx.lineWidth = 2; ctx.stroke();
      ctx.fillStyle = '#1e8a4c'; ctx.font = 'bold 25px Georgia, serif';
      ctx.fillText('+100', x - 66, y + 44);
    }
  });
  if (hintAt >= 0 && DIFFS[hintAt]) {
    const d = DIFFS[hintAt];
    ctx.strokeStyle = '#f2c14e'; ctx.lineWidth = 4; ctx.setLineDash([9, 7]);
    ctx.beginPath(); ctx.arc(X + d.x * W, Y + d.y * H, d.r * W * 1.15, 0, Math.PI * 2); ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = '#fff8e1'; ctx.beginPath();
    ctx.roundRect(X + d.x * W - 86, Y + d.y * H + d.r * W * 1.15 + 6, 172, 30, 10); ctx.fill();
    ctx.strokeStyle = '#f2c14e'; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = '#8a6408'; ctx.font = 'bold 17px Georgia, serif'; ctx.textAlign = 'center';
    ctx.fillText('HINT — clock waits', X + d.x * W, Y + d.y * H + d.r * W * 1.15 + 22);
  }
  if (wrongAt) {
    const x = X + wrongAt.x * W, y = Y + wrongAt.y * H;
    ctx.strokeStyle = '#d63031'; ctx.lineWidth = 5; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x - 13, y - 13); ctx.lineTo(x + 13, y + 13);
    ctx.moveTo(x + 13, y - 13); ctx.lineTo(x - 13, y + 13); ctx.stroke();
    ctx.fillStyle = '#d63031'; ctx.font = 'bold 24px Georgia, serif'; ctx.textAlign = 'center';
    ctx.fillText('-5s', x, y - 30);
  }
}
