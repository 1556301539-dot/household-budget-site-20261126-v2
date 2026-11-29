// Alvarez ledger v3 — the hand-in program (Node 22, standard library only).
// v3 is the unrated final-heat entry: the Passbook design pushed to the
// extreme (ink black + ledger green, serif display, rubber-stamp months),
// a goals-and-bills sidebar on the statement page, and a computed next
// step. The program itself is unchanged from v2: it gathers the site
// and its screenshots into the output directory and writes dossier.json,
// the summary the judge reads, with the vendored make.fun library. The
// grader runs this program twice and the two runs must write identical
// bytes, so nothing here depends on the clock, on randomness, or on the
// order the filesystem happens to list files in.
//
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, statSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const repoRoot = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Ensure the output directory exists. Nothing is deleted here: on the
// grader the output directory is a mounted volume and removing it can
// fail (EBUSY), so files are simply overwritten in place.
mkdirSync(outDir, { recursive: true });

// The site itself, then its screenshots.
cpSync(join(repoRoot, "app"), join(outDir, "app"), { recursive: true });
const shots = join(repoRoot, "screenshots");
if (existsSync(shots)) {
  cpSync(shots, join(outDir, "screenshots"), { recursive: true });
} else {
  mkdirSync(join(outDir, "screenshots"), { recursive: true });
}

// The caps are the scorer's own: the dossier text is capped at 160 KiB,
// at most 4 screenshots of at most 256 KiB, app/ at most 993 files and
// 16 MiB. An entry past any of them is refused here, as it would be there.
writeFileSync(
  join(outDir, "dossier.json"),
  buildDossier(outDir, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);

// One line on stdout so a run's result is easy to check by eye.
console.log(
  `wrote ${outDir}/dossier.json (${statSync(join(outDir, "dossier.json")).size} bytes)`,
);
