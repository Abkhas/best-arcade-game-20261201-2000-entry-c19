// VOID SWAP — the swap itself. This module owns the interlock: the orbit
// exchange, the damage the boss takes from its own rocks, and the bank.
//
// The swap has three numbers on screen at all times, each its own layer:
//   SWAP 4.6s — how long the exchange lasts
//   SWAPS 1/3 — how many exchanges are left in the run
//   BANK x2 — what swapping back early pays
import { PERFECT_SWAP_WINDOW_S, SWAP_BANK_X, SWAP_DURATION_S } from './config.js';
import { applyBossDamage, bossOrbitCentre, cometOrbitCentre, pointOnOrbit } from './physics.js';

// Where the comet is right now — on the boss's ring while swapped.
export function cometPosition(state) {
  const centre = cometOrbitCentre(state);
  return pointOnOrbit(centre.x, centre.y, centre.r, state.cometAngle);
}

// Where the boss is right now — on the comet's ring while swapped, which
// is why its own rocks can hit it.
export function bossPosition(state) {
  const centre = bossOrbitCentre(state);
  return pointOnOrbit(centre.x, centre.y, centre.r, state.bossAngle);
}

// One frame of the swap: the boss rides the comet's orbit, so every rock
// that crosses that ring can hit it. Each hit is 1 HP and pays 100 score
// per point of damage — the "SWAP DAMAGE 17,800" ledger row.
export function tickSwapDamage(state, world) {
  if (!state.swapped) return 0;
  let hits = 0;
  for (const rock of world.rocks) {
    const bossPos = bossPosition(state);
    const dx = rock.x - bossPos.x;
    const dy = rock.y - bossPos.y;
    if (Math.sqrt(dx * dx + dy * dy) < 46 + rock.r) {
      hits += 1;
      // The rock shatters on the boss and is thrown back out.
      rock.x = -40;
      rock.y = -40;
      rock.vx = 40;
      rock.vy = 40;
    }
  }
  if (hits > 0) applyBossDamage(state, hits);
  return hits;
}

// A swap made inside the perfect window (the first 1.5s of a wave's
// flare gap) pays double boss damage and counts as a PERFECT SWAP —
// the "PERFECT SWAPS 12,600" ledger row.
export function isPerfectSwap(elapsedInWaveS) {
  return elapsedInWaveS <= PERFECT_SWAP_WINDOW_S;
}

export function swapStatusLine(state) {
  if (!state.swapped) {
    return `SWAP READY — ${state.swapsTotal - state.swapsUsed} LEFT`;
  }
  return `SWAP ${state.swapTimer.toFixed(1)}s · SWAPS ${state.swapsUsed}/${state.swapsTotal} · BANK x${SWAP_BANK_X}`;
}

export function swapDuration() {
  return SWAP_DURATION_S;
}
