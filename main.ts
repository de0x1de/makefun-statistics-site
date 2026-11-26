// Japan in Numbers — hand-in program (Node 22, standard library only).
// Copies the static site (app/) and its screenshots into the output
// directory and writes dossier.json there with the vendored make.fun
// library, exactly as the competition's gate expects. The output
// directory is /output inside the grader, or $MAKEFUN_OUTPUT_DIR
// anywhere else.

import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const rootHere = fileURLToPath(new URL(".", import.meta.url));
const target = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(target, { recursive: true });
cpSync(join(rootHere, "app"), join(target, "app"), { recursive: true });
mkdirSync(join(target, "screenshots"), { recursive: true });
const shotsHere = join(rootHere, "screenshots");
if (existsSync(shotsHere)) {
  cpSync(shotsHere, join(target, "screenshots"), { recursive: true });
}

const dossier = buildDossier(target, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});
writeFileSync(join(target, "dossier.json"), dossier);
