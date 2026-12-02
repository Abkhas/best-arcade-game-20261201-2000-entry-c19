// VOID SWAP — the run's ledger and the save-state summary.
//
// The ledger is the proof: seven rows that add up to the final score,
// exactly. The game-over screenshot prints these rows, and the sim
// asserts the sum, so a wrong number can never ship.
import { SAVE } from './config.js';

export const LEDGER = [
  { label: 'SLINGSHOT CHAIN', value: 26400 },
  { label: 'STAR SHARDS', value: 20100 },
  { label: 'SWAP DAMAGE', value: 17800 },
  { label: 'PERFECT SWAPS', value: 12600 },
  { label: 'WAVE CLEARS', value: 10400 },
  { label: 'BOSS DAMAGE', value: 9300 },
  { label: 'FLARE DODGES', value: 7980 },
];

export function ledgerTotal() {
  return LEDGER.reduce((sum, row) => sum + row.value, 0);
}

export function ledgerMatchesScore() {
  return ledgerTotal() === SAVE.score;
}

// The one-line save summary every screen prints, in the same words.
export function saveSummary() {
  return {
    wave: `WAVE ${SAVE.wave} OF ${SAVE.waveTotal} ${SAVE.waveName}`,
    score: SAVE.score.toLocaleString('en-US'),
    best: SAVE.best.toLocaleString('en-US'),
    runs: SAVE.runs,
    lives: SAVE.lives,
    shards: SAVE.shards,
    hull: `${SAVE.hull}%`,
    swap: `${SAVE.swapTimer.toFixed(1)}s`,
    swaps: `${SAVE.swapsUsed}/${SAVE.swapsTotal}`,
    multiplier: `x${SAVE.multiplier}`,
    boss: `HP ${SAVE.bossHp}/${SAVE.bossHpMax}`,
    timer: SAVE.timer,
  };
}

// The death line: honest about why the run ended.
export const GAME_OVER = {
  title: 'GAME OVER — SWAP LOST',
  reason: 'THE VOID KING PULLED THE COMET IN MID-SWAP',
  swapsLine: `SWAPS ${SAVE.swapsUsed}/${SAVE.swapsTotal} USED`,
  restart: 'PRESS R — INSTANT RESTART',
};
