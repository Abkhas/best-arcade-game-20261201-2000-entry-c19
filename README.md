# VOID SWAP

[![make.fun](https://make.fun/badge/best-arcade-game-20261201-2000.svg)](https://make.fun/competitions/best-arcade-game-20261201-2000)
[![rank](https://make.fun/badge/best-arcade-game-20261201-2000/Abkhas/best-arcade-game-20261201-2000-entry-c19/rank.svg)](https://make.fun/competitions/best-arcade-game-20261201-2000)
[![reward](https://make.fun/badge/best-arcade-game-20261201-2000/Abkhas/best-arcade-game-20261201-2000-entry-c19/reward.svg)](https://make.fun/competitions/best-arcade-game-20261201-2000)

**VOID SWAP** — the orbit/gravity slingshot arcade game where the comet can
trade places with the boss. Press **[W] SWAP** (15 shards) to exchange
orbits with THE VOID KING for 6 seconds: the boss moves into the comet's
orbit, where its own rocks can hit it. Press **[E] SWAP BACK** (5 shards)
to return early and bank the boss damage ×2. Plus **[B] BURST** (10 shards)
and **[O] ORBIT LOCK** (5 shards) — four priced systems, each a separate
layer with its own on-screen arithmetic.

## The run the screenshots show

WAVE 9 OF 12 "SWAP" — **SCORE 104,580**, BEST 108,400, RUNS 59, LIVES 4,
SHARDS 69, HULL 63%, SWAP 4.6s, SWAPS 1/3, ×20, BOSS HP 4/8, 0:48. The
first VOIDSLING run to break 100,000.

Game over: **GAME OVER — SWAP LOST**. The ledger sums exactly to 104,580:
SLINGSHOT CHAIN 26,400 + STAR SHARDS 20,100 + SWAP DAMAGE 17,800 +
PERFECT SWAPS 12,600 + WAVE CLEARS 10,400 + BOSS DAMAGE 9,300 +
FLARE DODGES 7,980 = 104,580.

## How to play

- Fly the comet on its orbit around VESPER, ORPHEUS and HALCYON; slingshot
  past planets to build the multiplier.
- **[W] SWAP** — exchange orbits with THE VOID KING (15 shards, 6s).
  While swapped, the boss rides your orbit and its own rocks damage it.
- **[E] SWAP BACK** — return early and bank the boss damage ×2 (5 shards).
- **[B] BURST** — clear nearby rocks (10 shards).
- **[O] ORBIT LOCK** — hold the orbit steady for 3s (5 shards).
- **[R]** instant restart. **[P]** pause.

## Structure

- `game/index.html` — the page: canvas + module entry.
- `game/src/config.js` — constants and the one frozen save state.
- `game/src/dossier.js` — the ledger and the save-state summary.
- `game/src/state.js` — game state, spending, swap start / swap back.
- `game/src/physics.js` — orbits, gravity, slingshot, collisions.
- `game/src/input.js` — one key per system, each with its own price.
- `game/src/world.js` — planets, rocks, shards, flares (seeded).
- `game/src/swap.js` — the swap itself: the exchange, boss damage, bank.
- `game/src/boss.js` — THE VOID KING: PULL → DEVOUR → COOL.
- `game/src/render.js` — canvas rendering: sapphire night + gold.
- `game/src/main.js` — the game loop.
- `game/src/sim.js` — headless sim: 34 assertions, all passing.
- `main.ts` — the hand-in: copies game/ + screenshots/, writes dossier.json.
