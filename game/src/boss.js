// VOID SWAP — THE VOID KING. A black hole with a corona, orbiting on its
// own ring, with a named state machine the player can read in advance.
//
// States: PULL (dragging the comet toward it) → DEVOUR (a lunge at the
// comet's orbit) → COOL (drifting, vulnerable). The HUD names the next
// state — "NEXT: PULL" — so the boss is a telegraphed threat, not a
// surprise.
import { BOSS } from './config.js';

export const BOSS_STATES = ['PULL', 'DEVOUR', 'COOL'];

export function makeBoss() {
  return {
    name: BOSS.name,
    hp: BOSS.hp,
    hpMax: BOSS.hpMax,
    state: 'PULL',
    stateTimer: 8, // seconds left in the current state
    angle: 2.4,
    orbitR: BOSS.orbitR,
    periodS: BOSS.periodS,
  };
}

export function bossStateLine(boss) {
  const next = BOSS_STATES[(BOSS_STATES.indexOf(boss.state) + 1) % BOSS_STATES.length];
  return `${boss.name} — NOW: ${boss.state} · NEXT: ${next} · HP ${boss.hp}/${boss.hpMax}`;
}

export function tickBoss(boss, dtSeconds) {
  boss.angle += ((Math.PI * 2) / boss.periodS) * dtSeconds;
  boss.stateTimer -= dtSeconds;
  if (boss.stateTimer <= 0) {
    const i = BOSS_STATES.indexOf(boss.state);
    boss.state = BOSS_STATES[(i + 1) % BOSS_STATES.length];
    // PULL lasts 8s, DEVOUR 4s, COOL 6s — the player learns the rhythm.
    boss.stateTimer = boss.state === 'PULL' ? 8 : boss.state === 'DEVOUR' ? 4 : 6;
  }
  return boss.state;
}

// The DEVOUR lunge: while the boss lunges, its pull doubles — the comet
// must slingshot away or burn a BURST. The pull is a number on screen.
export function bossPull(boss) {
  return boss.state === 'DEVOUR' ? 2.0 : 1.0;
}

export function bossIsDown(boss) {
  return boss.hp <= 0;
}
