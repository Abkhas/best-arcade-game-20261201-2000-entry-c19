// VOID SWAP — the world: planets, rocks, shards and flares.
//
// Spawning is deterministic from a seed, so the sim and the screenshots
// show the same field. Rocks drift inward from the edges; shards sit on
// the orbit rings where a slingshot pass collects them.
import { PLANETS } from './config.js';

export function mulberry32(seed) {
  let a = seed >>> 0;
  return function next() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function makeWorld(seed = 20261201) {
  const rand = mulberry32(seed);
  const rocks = [];
  for (let i = 0; i < 14; i++) {
    const edge = Math.floor(rand() * 4);
    const pos =
      edge === 0
        ? { x: rand() * 1280, y: -20 }
        : edge === 1
          ? { x: rand() * 1280, y: 740 }
          : edge === 2
            ? { x: -20, y: rand() * 720 }
            : { x: 1300, y: rand() * 720 };
    rocks.push({
      ...pos,
      vx: (rand() - 0.5) * 90,
      vy: (rand() - 0.5) * 90,
      r: 9 + rand() * 8,
      spin: rand() * Math.PI * 2,
    });
  }
  const shards = [];
  for (let i = 0; i < 24; i++) {
    const planet = PLANETS[i % PLANETS.length];
    const angle = rand() * Math.PI * 2;
    shards.push({
      x: planet.x + Math.cos(angle) * planet.orbitR,
      y: planet.y + Math.sin(angle) * planet.orbitR,
      taken: false,
      value: 100,
    });
  }
  return { rocks, shards, seed };
}

// Rocks drift; ones that leave the field wrap to the opposite edge so the
// field never empties. The sim calls this once per frame.
export function tickWorld(world, dtSeconds) {
  for (const rock of world.rocks) {
    rock.x += rock.vx * dtSeconds;
    rock.y += rock.vy * dtSeconds;
    rock.spin += dtSeconds * 0.5;
    if (rock.x < -30) rock.x = 1310;
    if (rock.x > 1310) rock.x = -30;
    if (rock.y < -30) rock.y = 750;
    if (rock.y > 750) rock.y = -30;
  }
}

// What is coming next, with its own number — the telegraphed escalation
// the SOLAR ANVIL leg rewards. Flares arrive on a timer, named in advance.
export function nextThreat(state) {
  return {
    flares: state.flaresIncoming,
    inSeconds: state.flareInSeconds,
    bossNext: state.bossHp > 0 ? 'VOID KING — PULL' : 'VOID KING — DOWN',
    waveNext: `WAVE ${state.wave + 1} — THE PILE-UP`,
  };
}
