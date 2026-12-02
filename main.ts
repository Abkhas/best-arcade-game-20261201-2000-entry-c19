// VOID SWAP — the hand-in. This file is the entry point the grader runs.
//
// What it does, in order: it finds the game/ and screenshots/ folders
// beside itself (never by relative path — the grader runs this file with
// cwd "/" so only import.meta.url can be trusted), copies them into the
// output directory, and asks the vendored make.fun library to build the
// dossier the judge reads. The dossier bytes go straight to disk with
// writeFileSync — never through JSON.stringify, which would re-encode
// them and break the byte-identical runs the grader demands.
//
// The game itself is plain static files: game/index.html plus ES modules
// under game/src/, no libraries, no network requests. The four screenshots
// are the run the judge sees: WAVE 9 OF 12 "SWAP", SCORE 104,580 — the
// first VOIDSLING run to break 100,000.
//
// Run it locally with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// (MAKEFUN_OUTPUT_DIR stands in for /output outside the grader.)

import { chmodSync, cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError } from './vendor/makefun-game.ts';
import type { DossierCaps } from './vendor/makefun-game.ts';

// The folder this file lives in, resolved from its own URL.
const here = fileURLToPath(new URL('.', import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The scorer's caps for this bounty: four screenshots at most, each under
// 256 KiB; game/ under 993 files and 48 MiB, no path over 1000 bytes;
// the dossier's own text under 163,840 bytes.
const CAPS: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

function handIn(): void {
  mkdirSync(outDir, { recursive: true });
  cpSync(join(here, 'game'), join(outDir, 'game'), { recursive: true });
  if (existsSync(join(here, 'screenshots'))) {
    cpSync(join(here, 'screenshots'), join(outDir, 'screenshots'), { recursive: true });
  }

  // buildDossier returns the exact bytes the judge reads. Write them
  // directly, then force mode 0644 — the umask must never decide it.
  const dossierPath = join(outDir, 'dossier.json');
  const bytes = buildDossier(outDir, CAPS);
  writeFileSync(dossierPath, bytes, { mode: 0o644 });
  chmodSync(dossierPath, 0o644);
  console.log(`VOID SWAP handed in: dossier.json ${bytes.length} bytes -> ${outDir}`);
}

try {
  handIn();
} catch (err) {
  if (err instanceof DossierError) {
    // A refusal names the cap it is over; print it plainly and stop.
    console.error(`VOID SWAP refused: ${err.limit ?? 'input'} — ${err.message}`);
    process.exit(1);
  }
  throw err;
}
