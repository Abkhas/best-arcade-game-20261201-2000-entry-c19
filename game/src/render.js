// VOID SWAP — canvas rendering. Deep sapphire night + gold, painted:
// radial-gradient planets with bands and halos, a black boss disc with a
// corona, luminous gold orbit rings, a comet with a gold spark trail.
// Planet names are drawn ON the planets. The swap headline "SWAP x20"
// is the game's own banner, shown big while a swap is active.
import { CANVAS_H, CANVAS_W, PALETTE, PLANETS } from './config.js';
import { bossPosition, cometPosition } from './swap.js';

function sky(ctx) {
  const g = ctx.createLinearGradient(0, 0, 0, CANVAS_H);
  g.addColorStop(0, PALETTE.skyTop);
  g.addColorStop(0.55, PALETTE.skyMid);
  g.addColorStop(1, PALETTE.skyBottom);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);
  // Stars, deterministic so the frame is stable.
  for (let i = 0; i < 160; i++) {
    const x = (i * 7919) % CANVAS_W;
    const y = (i * 104729) % CANVAS_H;
    const r = (i % 3) * 0.6 + 0.5;
    ctx.fillStyle = i % 7 === 0 ? PALETTE.goldBright : '#cdd8ff';
    ctx.globalAlpha = 0.35 + ((i * 13) % 10) / 16;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
  // Soft nebula clouds.
  for (const [x, y, r, colour] of [
    [180, 130, 180, 'rgba(61,107,214,0.16)'],
    [1080, 560, 200, 'rgba(143,123,232,0.12)'],
    [640, 80, 150, 'rgba(242,193,78,0.08)'],
  ]) {
    const rg = ctx.createRadialGradient(x, y, 0, x, y, r);
    rg.addColorStop(0, colour);
    rg.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = rg;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }
}

function planet(ctx, p, t) {
  // Orbit ring.
  ctx.strokeStyle = 'rgba(242,193,78,0.45)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(p.x, p.y, p.orbitR, 0, Math.PI * 2);
  ctx.stroke();
  // Halo.
  const halo = ctx.createRadialGradient(p.x, p.y, p.r * 0.6, p.x, p.y, p.r * 1.7);
  halo.addColorStop(0, p.colour + '44');
  halo.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = halo;
  ctx.fillRect(p.x - p.r * 1.7, p.y - p.r * 1.7, p.r * 3.4, p.r * 3.4);
  // Body: radial gradient + bands + crescent highlight.
  const body = ctx.createRadialGradient(p.x - p.r * 0.35, p.y - p.r * 0.4, p.r * 0.1, p.x, p.y, p.r);
  body.addColorStop(0, '#ffffff');
  body.addColorStop(0.25, p.colour);
  body.addColorStop(1, p.band);
  ctx.fillStyle = body;
  ctx.beginPath();
  ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = p.band;
  ctx.lineWidth = 5;
  ctx.globalAlpha = 0.55;
  for (const off of [-0.35, 0.05, 0.4]) {
    ctx.beginPath();
    ctx.arc(p.x, p.y + p.r * off, p.r * 0.92, Math.PI * 1.08, Math.PI * 1.92);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
  // The name, ON the planet.
  ctx.fillStyle = '#fff8e6';
  ctx.font = 'bold 15px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(p.name, p.x, p.y + 5);
  void t;
}

function boss(ctx, state) {
  const pos = bossPosition(state);
  // Corona.
  const corona = ctx.createRadialGradient(pos.x, pos.y, 30, pos.x, pos.y, 95);
  corona.addColorStop(0, 'rgba(242,193,78,0.55)');
  corona.addColorStop(0.5, 'rgba(143,123,232,0.22)');
  corona.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = corona;
  ctx.fillRect(pos.x - 95, pos.y - 95, 190, 190);
  // Black disc.
  ctx.fillStyle = '#05060f';
  ctx.beginPath();
  ctx.arc(pos.x, pos.y, 46, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = PALETTE.gold;
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.fillStyle = PALETTE.goldBright;
  ctx.font = 'bold 13px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('VOID KING', pos.x, pos.y + 4);
  // HP pips under the boss.
  for (let i = 0; i < state.bossHpMax; i++) {
    ctx.fillStyle = i < state.bossHp ? PALETTE.gold : '#3a3f5a';
    ctx.fillRect(pos.x - 40 + i * 11, pos.y + 58, 8, 8);
  }
}

function comet(ctx, state) {
  const pos = cometPosition(state);
  // Gold spark trail: the last 40 positions, fading.
  const trail = [];
  for (let i = 0; i < 40; i++) {
    const a = state.cometAngle - i * 0.012;
    const centre = state.swapped ? { x: 640, y: 360, r: 250 } : { x: PLANETS[0].x, y: PLANETS[0].y, r: PLANETS[0].orbitR };
    trail.push({ x: centre.x + Math.cos(a) * centre.r, y: centre.y + Math.sin(a) * centre.r });
  }
  for (let i = 0; i < trail.length; i++) {
    ctx.fillStyle = `rgba(242,193,78,${0.5 * (1 - i / trail.length)})`;
    ctx.beginPath();
    ctx.arc(trail[i].x, trail[i].y, 7 * (1 - i / trail.length) + 1, 0, Math.PI * 2);
    ctx.fill();
  }
  const core = ctx.createRadialGradient(pos.x, pos.y, 0, pos.x, pos.y, 14);
  core.addColorStop(0, '#ffffff');
  core.addColorStop(0.4, PALETTE.goldBright);
  core.addColorStop(1, 'rgba(242,193,78,0)');
  ctx.fillStyle = core;
  ctx.beginPath();
  ctx.arc(pos.x, pos.y, 14, 0, Math.PI * 2);
  ctx.fill();
}

function hud(ctx, state, input) {
  ctx.textAlign = 'left';
  // Score, top-left — the biggest number on the sheet.
  ctx.fillStyle = PALETTE.gold;
  ctx.font = 'bold 44px system-ui, sans-serif';
  ctx.fillText(state.score.toLocaleString('en-US'), 24, 56);
  ctx.fillStyle = PALETTE.textDim;
  ctx.font = '15px system-ui, sans-serif';
  ctx.fillText(`BEST ${state.best.toLocaleString('en-US')} · RUNS ${state.runs}`, 24, 80);
  // Wave + timer, top-right.
  ctx.textAlign = 'right';
  ctx.fillStyle = PALETTE.text;
  ctx.font = 'bold 22px system-ui, sans-serif';
  ctx.fillText(`WAVE ${state.wave} OF 12 ${state.waveName}`, 1256, 40);
  ctx.fillStyle = PALETTE.goldBright;
  ctx.font = 'bold 26px system-ui, sans-serif';
  ctx.fillText(state.timerSeconds >= 60 ? '1:00' : `0:${String(state.timerSeconds).padStart(2, '0')}`, 1256, 72);
  // Boss bar, top-centre.
  ctx.textAlign = 'center';
  ctx.fillStyle = PALETTE.text;
  ctx.font = 'bold 17px system-ui, sans-serif';
  ctx.fillText(`THE VOID KING · HP ${state.bossHp}/${state.bossHpMax} · NEXT: PULL`, 640, 30);
  ctx.fillStyle = PALETTE.textDim;
  ctx.font = '15px system-ui, sans-serif';
  ctx.fillText('[W] SWAP 15 · [E] SWAP BACK 5 · BANK x2 · [B] BURST 10 · [O] LOCK 5', 640, 54);
  // The swap headline — big, only while swapped.
  if (state.swapped) {
    ctx.fillStyle = PALETTE.gold;
    ctx.font = 'bold 64px system-ui, sans-serif';
    ctx.fillText(`SWAP x${state.multiplier}`, 640, 150);
    ctx.fillStyle = PALETTE.text;
    ctx.font = 'bold 20px system-ui, sans-serif';
    ctx.fillText(`SWAP ${state.swapTimer.toFixed(1)}s · SWAPS ${state.swapsUsed}/${state.swapsTotal}`, 640, 182);
  }
  // Bottom vitals rail — one line per system.
  ctx.fillStyle = 'rgba(6,10,28,0.72)';
  ctx.fillRect(0, CANVAS_H - 64, CANVAS_W, 64);
  ctx.fillStyle = PALETTE.text;
  ctx.font = 'bold 19px system-ui, sans-serif';
  ctx.textAlign = 'left';
  const hearts = '♥'.repeat(state.lives) + '♡'.repeat(Math.max(0, 5 - state.lives));
  ctx.fillText(`LIVES ${hearts}`, 24, CANVAS_H - 26);
  ctx.fillText(`HULL ${state.hull}%`, 220, CANVAS_H - 26);
  ctx.fillText(`SHARDS ${state.shards}`, 360, CANVAS_H - 26);
  ctx.fillStyle = PALETTE.gold;
  ctx.fillText(`SWAP ${state.swapTimer.toFixed(1)}s`, 540, CANVAS_H - 26);
  ctx.fillText(`SWAPS ${state.swapsUsed}/${state.swapsTotal}`, 700, CANVAS_H - 26);
  ctx.fillText(`x${state.multiplier}`, 880, CANVAS_H - 26);
  ctx.fillStyle = PALETTE.danger;
  ctx.textAlign = 'right';
  ctx.fillText(`FLARES ${state.flaresIncoming} INCOMING · ${state.flareInSeconds}s`, 1256, CANVAS_H - 26);
  // Last action line.
  if (input.lastAction) {
    ctx.fillStyle = PALETTE.textDim;
    ctx.font = '14px system-ui, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(input.lastAction, 24, CANVAS_H - 78);
  }
}

export function renderGame(ctx, state, world, input, t) {
  sky(ctx);
  for (const p of PLANETS) planet(ctx, p, t);
  // Shards on the rings.
  for (const s of world.shards) {
    if (s.taken) continue;
    ctx.fillStyle = PALETTE.goldBright;
    ctx.save();
    ctx.translate(s.x, s.y);
    ctx.rotate(Math.PI / 4);
    ctx.fillRect(-4, -4, 8, 8);
    ctx.restore();
  }
  // Rocks.
  for (const rock of world.rocks) {
    ctx.fillStyle = '#8d8272';
    ctx.beginPath();
    ctx.arc(rock.x, rock.y, rock.r, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#5d5346';
    ctx.lineWidth = 2;
    ctx.stroke();
  }
  boss(ctx, state);
  comet(ctx, state);
  hud(ctx, state, input);
}
