// VOID SWAP — the game loop. Wires state, world, boss, input, physics
// and rendering into one frame: read input, tick the world, draw it.
// Runs in the browser; the sim reuses the same modules headlessly.
import { CANVAS_H, CANVAS_W } from './config.js';
import { freshState, tickSwap } from './state.js';
import { makeWorld, tickWorld } from './world.js';
import { makeBoss, tickBoss } from './boss.js';
import { handleKey, makeInput, tickInput } from './input.js';
import { applyRockHit, rockHitsComet } from './physics.js';
import { tickSwapDamage } from './swap.js';
import { renderGame } from './render.js';

export function startGame(canvas) {
  const ctx = canvas.getContext('2d');
  const state = freshState();
  const world = makeWorld(20261201);
  const boss = makeBoss();
  const input = makeInput();
  let last = performance.now();

  window.addEventListener('keydown', (event) => {
    handleKey(input, state, event.key);
    if (event.key.toLowerCase() === 'r' && state.over) {
      // Instant restart: a fresh run, same frozen start.
      const next = freshState();
      Object.assign(state, next);
    }
  });

  function frame(now) {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    if (!state.paused && !state.over) {
      state.elapsedMs += dt * 1000;
      state.timerSeconds = Math.max(0, state.timerSeconds - dt);
      state.cometAngle += dt * 0.9;
      state.bossAngle += dt * 0.5;
      tickWorld(world, dt);
      tickBoss(boss, dt);
      tickSwap(state, dt);
      tickSwapDamage(state, world);
      tickInput(input, dt);
      // Burst clears rocks near the comet.
      if (input.burstQueued) {
        input.burstQueued = false;
        world.rocks = world.rocks.filter((rock) => {
          const dx = rock.x - 640;
          const dy = rock.y - 360;
          return Math.sqrt(dx * dx + dy * dy) > 260;
        });
        state.score += 500;
      }
      // Rocks that reach the comet cost hull.
      for (const rock of world.rocks) {
        if (rockHitsComet(state, rock)) {
          applyRockHit(state);
          rock.x = -40;
          rock.y = -40;
        }
      }
      // Shards on the rings are collected on a pass.
      for (const shard of world.shards) {
        if (shard.taken) continue;
        const dx = shard.x - 640;
        const dy = shard.y - 360;
        if (Math.sqrt(dx * dx + dy * dy) < 320) {
          shard.taken = true;
          state.shards += 1;
          state.score += shard.value * state.multiplier;
        }
      }
      if (state.timerSeconds <= 0 && !state.over) {
        state.over = true;
        state.overReason = 'GAME OVER — SWAP LOST';
      }
    }
    renderGame(ctx, state, world, input, now / 1000);
    if (state.over) {
      ctx.fillStyle = 'rgba(6,10,28,0.82)';
      ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);
      ctx.fillStyle = '#f2c14e';
      ctx.font = 'bold 54px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('GAME OVER — SWAP LOST', CANVAS_W / 2, 300);
      ctx.fillStyle = '#f5edd8';
      ctx.font = 'bold 40px system-ui, sans-serif';
      ctx.fillText(state.score.toLocaleString('en-US'), CANVAS_W / 2, 360);
      ctx.font = '18px system-ui, sans-serif';
      ctx.fillText('PRESS R — INSTANT RESTART', CANVAS_W / 2, 400);
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
  return { state, world, boss, input };
}
