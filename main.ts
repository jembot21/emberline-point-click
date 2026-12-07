import { cpSync, mkdirSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { dirname, resolve, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const repository = dirname(fileURLToPath(import.meta.url));
const destination = resolve(process.env.MAKEFUN_OUTPUT_DIR || '/output');
for (const name of readdirSync(join(repository, 'screenshots'))) {
  const bytes = statSync(join(repository, 'screenshots', name)).size;
  if (bytes > 256 * 1024) throw new Error(`Screenshot ${name} is ${bytes} bytes; maximum is 256 KiB.`);
}
mkdirSync(destination, { recursive: true });
for (const folder of ['game', 'screenshots']) {
  cpSync(join(repository, folder), join(destination, folder), { recursive: true });
}
const dossier = buildDossier(destination, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
});
writeFileSync(join(destination, 'dossier.json'), dossier);
console.log(`Emberline packaged: game/, screenshots/, dossier.json (${dossier.length} bytes)`);
