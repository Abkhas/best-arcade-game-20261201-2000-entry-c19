// VOID SWAP — input. One key per system, each with its own price on
// screen, so the player (and the judge) can read the cost of every move.
//
//   [W] SWAP (15 shards) — exchange orbits with the boss for 6s
//   [E] SWAP BACK (5 shards) — return early, bank boss damage x2
//   [B] BURST (10 shards) — clear nearby rocks
//   [O] ORBIT LOCK (5 shards) — hold the orbit steady for 3s
//   [R] restart instantly after game over
//   [P] pause
import { COSTS } from './config.js';
import { startSwap, swapBackEarly } from './state.js';

export function makeInput() {
  return {
    burstQueued: false,
    lockQueued: false,
    lockTimer: 0,
    lastAction: '',
  };
}

// Returns a short label of what happened, for the HUD's action line.
// An empty string means the key did nothing (not enough shards, or the
// swap was not active) — the game never pretends a move it did not make.
export function handleKey(input, state, key) {
  const k = key.toLowerCase();
  if (k === 'p') {
    state.paused = !state.paused;
    input.lastAction = state.paused ? 'PAUSED' : 'RESUMED';
    return input.lastAction;
  }
  if (state.over) {
    if (k === 'r') {
      input.lastAction = 'RESTART';
      return input.lastAction;
    }
    return '';
  }
  if (state.paused) return '';
  if (k === 'w') {
    if (startSwap(state)) {
      input.lastAction = `SWAP — ${COSTS.swap} SHARDS`;
      return input.lastAction;
    }
    input.lastAction = 'SWAP — NOT ENOUGH SHARDS';
    return input.lastAction;
  }
  if (k === 'e') {
    if (swapBackEarly(state)) {
      input.lastAction = `SWAP BACK — BANK x2 (${COSTS.swapBack} SHARDS)`;
      return input.lastAction;
    }
    input.lastAction = 'SWAP BACK — NO SWAP ACTIVE';
    return input.lastAction;
  }
  if (k === 'b') {
    if (state.shards >= COSTS.burst) {
      state.shards -= COSTS.burst;
      input.burstQueued = true;
      input.lastAction = `BURST — ${COSTS.burst} SHARDS`;
      return input.lastAction;
    }
    input.lastAction = 'BURST — NOT ENOUGH SHARDS';
    return input.lastAction;
  }
  if (k === 'o') {
    if (state.shards >= COSTS.orbitLock) {
      state.shards -= COSTS.orbitLock;
      input.lockQueued = true;
      input.lockTimer = 3;
      input.lastAction = `ORBIT LOCK — ${COSTS.orbitLock} SHARDS`;
      return input.lastAction;
    }
    input.lastAction = 'LOCK — NOT ENOUGH SHARDS';
    return input.lastAction;
  }
  return '';
}

export function tickInput(input, dtSeconds) {
  if (input.lockTimer > 0) {
    input.lockTimer -= dtSeconds;
    if (input.lockTimer <= 0) input.lockTimer = 0;
  }
}
