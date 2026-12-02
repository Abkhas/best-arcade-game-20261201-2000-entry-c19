// VOID SWAP — orbit physics, gravity and collisions.
//
// The comet flies an orbit around the nearest planet; a slingshot impulse
// trades speed for score. While swapped, the comet rides the boss's orbit
// and the boss rides the comet's — so the boss's own rocks can hit it.
import { BOSS, PLANETS } from './config.js';

export const GRAVITY = 260; // pull toward the orbited planet, px/s^2
export const SLINGSHOT_IMPULSE = 340; // speed gained on a slingshot, px/s
export const ROCK_SPEED = 55; // rocks drift at 55 px/s
export const COMET_RADIUS = 10;
export const ROCK_RADIUS = 12;
export const BOSS_RADIUS = 46;

// Angle of a body on its orbit after t seconds.
export function orbitAngle(angle0, periodS, t) {
  return angle0 + ((Math.PI * 2) / periodS) * t;
}

export function pointOnOrbit(cx, cy, radius, angle) {
  return { x: cx + Math.cos(angle) * radius, y: cy + Math.sin(angle) * radius };
}

// The centre the comet orbits: its planet normally, the boss's ring while
// swapped. The swap is visible because the orbit itself changes.
export function cometOrbitCentre(state) {
  if (state.swapped) return { x: 640, y: 360, r: BOSS.orbitR };
  const planet = PLANETS[0];
  return { x: planet.x, y: planet.y, r: planet.orbitR };
}

export function bossOrbitCentre(state) {
  if (state.swapped) {
    const planet = PLANETS[0];
    return { x: planet.x, y: planet.y, r: planet.orbitR };
  }
  return { x: 640, y: 360, r: BOSS.orbitR };
}

// A slingshot pass: speed along the orbit converts to score at the current
// multiplier. The arithmetic is on screen ("SLINGSHOT! x20"), so the code
// must pay exactly what the screen promises.
export function slingshotScore(speed, multiplier) {
  return Math.round(speed * multiplier);
}

export function dist(a, b) {
  const dx = a.x - b.x;
  const dy = a.y - b.y;
  return Math.sqrt(dx * dx + dy * dy);
}

export function circlesHit(a, ra, b, rb) {
  return dist(a, b) < ra + rb;
}

// A rock hitting the boss while the boss rides the comet's orbit: the
// boss takes its own rock's damage. This is the whole swap economy.
export function rockHitsBoss(state, rock) {
  if (!state.swapped) return false;
  const centre = bossOrbitCentre(state);
  const bossPos = pointOnOrbit(centre.x, centre.y, centre.r, state.bossAngle);
  return circlesHit(rock, ROCK_RADIUS, bossPos, BOSS_RADIUS);
}

export function rockHitsComet(state, rock) {
  const centre = cometOrbitCentre(state);
  const cometPos = pointOnOrbit(centre.x, centre.y, centre.r, state.cometAngle);
  return circlesHit(rock, ROCK_RADIUS, cometPos, COMET_RADIUS);
}

// Hull damage from one rock hit. A hit also resets the multiplier —
// safety costs growth, which is the risk the swap prices.
export function applyRockHit(state) {
  state.hull -= 15;
  state.multiplier = 1;
  state.rocksHit += 1;
  if (state.hull <= 0) {
    state.hull = 0;
    state.lives -= 1;
    if (state.lives <= 0) {
      state.over = true;
      state.overReason = 'GAME OVER — SWAP LOST';
    } else {
      state.hull = 100;
    }
  }
}

export function applyBossDamage(state, amount) {
  state.bossHp = Math.max(0, state.bossHp - amount);
  state.bossDamage += amount;
  state.score += amount * 100;
}
