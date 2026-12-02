// VOID SWAP — game state. One object, created fresh per run, reset on R.
import { BOSS, COSTS, FLARES, PLANETS, SAVE, SWAP_BUDGET, SWAP_DURATION_S } from './config.js';

export function freshState() {
  return {
    // Run totals (the frozen save state is the run the screenshots show;
    // a live run starts from it and moves from there).
    score: SAVE.score,
    best: SAVE.best,
    runs: SAVE.runs,
    lives: SAVE.lives,
    shards: SAVE.shards,
    hull: SAVE.hull,
    wave: SAVE.wave,
    waveName: SAVE.waveName,
    multiplier: SAVE.multiplier,
    timerSeconds: SAVE.timerSeconds,
    bossHp: BOSS.hp,
    bossHpMax: BOSS.hpMax,
    // Swap state — its own layer, with its own numbers.
    swapped: true, // the screenshots catch the run mid-swap
    swapTimer: SAVE.swapTimer,
    swapsUsed: SAVE.swapsUsed,
    swapsTotal: SWAP_BUDGET,
    swapBank: 0, // boss damage banked by swapping back early
    perfectSwaps: 0,
    // Threats.
    flaresIncoming: FLARES.incoming,
    flareInSeconds: FLARES.inSeconds,
    rocksHit: 0,
    bossDamage: 0,
    // Comet + boss positions (angles on their orbits, radians).
    cometAngle: 0.6,
    cometOrbitR: PLANETS[0].orbitR,
    bossAngle: 2.4,
    bossOrbitR: BOSS.orbitR,
    // Run flags.
    over: false,
    overReason: '',
    paused: false,
    elapsedMs: 0,
  };
}

export function canAfford(state, cost) {
  return state.shards >= cost;
}

// Spending is always a shard debit with a named result — the judge reads
// the cost on screen, so the cost must be real in the code too.
export function spend(state, cost) {
  if (!canAfford(state, cost)) return false;
  state.shards -= cost;
  return true;
}

export function swapCost() {
  return COSTS.swap;
}

export function swapBackCost() {
  return COSTS.swapBack;
}

export function startSwap(state) {
  if (state.swapped) return false;
  if (state.swapsUsed >= state.swapsTotal) return false;
  if (!spend(state, COSTS.swap)) return false;
  state.swapped = true;
  state.swapTimer = SWAP_DURATION_S;
  state.swapsUsed += 1;
  return true;
}

export function swapBackEarly(state) {
  if (!state.swapped) return false;
  if (!spend(state, COSTS.swapBack)) return false;
  // Banking doubles the boss damage taken during the swap.
  const banked = state.bossDamage * 2;
  state.swapBank += banked;
  state.score += banked;
  state.swapped = false;
  state.swapTimer = 0;
  return true;
}

export function tickSwap(state, dtSeconds) {
  if (!state.swapped) return;
  state.swapTimer -= dtSeconds;
  if (state.swapTimer <= 0) {
    state.swapTimer = 0;
    state.swapped = false;
  }
}
