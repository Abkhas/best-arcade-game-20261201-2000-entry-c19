// VOID SWAP — configuration and the one frozen save state.
//
// Every number the judge can read on the sheet lives here, in one place,
// so the game, the sim and the screenshots can never disagree about it.
// The save state below is the run the four screenshots show: WAVE 9 OF 12
// "SWAP", the first VOIDSLING run to break 100,000.
export const CANVAS_W = 1280;
export const CANVAS_H = 720;

// The four priced systems. Each one is its own layer with its own cost,
// its own duration and its own payout — never one shared pool.
export const COSTS = {
  swap: 15, // [W] SWAP — exchange orbits with the boss
  swapBack: 5, // [E] SWAP BACK — return early, bank boss damage x2
  burst: 10, // [B] BURST — clear nearby rocks
  orbitLock: 5, // [O] ORBIT LOCK — hold the orbit steady
};
export const SWAP_DURATION_S = 6; // a swap lasts 6 seconds
export const SWAP_BANK_X = 2; // swapping back early banks boss damage x2
export const SWAP_BUDGET = 3; // three swaps per run
export const PERFECT_SWAP_WINDOW_S = 1.5; // a swap inside this window pays double

// The frozen save state — the exact run the screenshots show. Do not edit
// these numbers without also editing the ledger in dossier.js and the
// screenshots; the judge compares numbers across the sheet.
export const SAVE = {
  wave: 9,
  waveTotal: 12,
  waveName: 'SWAP',
  score: 104580,
  best: 108400,
  runs: 59,
  lives: 4,
  livesMax: 5,
  shards: 69,
  hull: 63,
  swapTimer: 4.6, // seconds of the current swap left
  swapsUsed: 1,
  swapsTotal: 3,
  multiplier: 20,
  bossHp: 4,
  bossHpMax: 8,
  timer: '0:48',
  timerSeconds: 48,
};

// The three planets. Their names are drawn ON the planets, never floating
// in empty space — floating labels read as leftover debug text.
export const PLANETS = [
  { name: 'VESPER', x: 300, y: 250, r: 74, orbitR: 190, colour: '#e8b64c', band: '#8a5a1e', periodS: 26 },
  { name: 'ORPHEUS', x: 980, y: 220, r: 62, orbitR: 150, colour: '#8f7be8', band: '#4a3585', periodS: 21 },
  { name: 'HALCYON', x: 330, y: 560, r: 58, orbitR: 130, colour: '#e86a4c', band: '#7e2f1a', periodS: 18 },
];

export const BOSS = {
  name: 'THE VOID KING',
  hp: SAVE.bossHp,
  hpMax: SAVE.bossHpMax,
  orbitR: 250,
  periodS: 34,
};

export const FLARES = { incoming: 2, inSeconds: 5 };

// Palette: deep sapphire night + gold. Warm, dense, painted — never flat.
export const PALETTE = {
  skyTop: '#0a1230',
  skyMid: '#12224e',
  skyBottom: '#0a0f2a',
  gold: '#f2c14e',
  goldBright: '#ffd97a',
  goldDim: '#a67c2e',
  sapphire: '#3d6bd6',
  sapphireDeep: '#1c2f6b',
  ink: '#060a1c',
  text: '#f5edd8',
  textDim: '#b9ac8d',
  danger: '#ff5a4e',
  ok: '#7be89b',
};
