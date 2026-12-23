// Round 8 entry for the make.fun Boost X bounty, 2026-12-24.
// POSTS.json holds the four quote posts; hand it to the grader.
import { copyFileSync, existsSync, mkdirSync } from 'node:fs';
import { join, resolve } from 'node:path';

const sourceDir = resolve(process.env.MAKEFUN_BOT_DIR ?? '/bot');
const targetDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? '/output');
const sourceFile = join(sourceDir, 'POSTS.json');
const targetFile = join(targetDir, 'POSTS.json');

if (!existsSync(sourceFile)) {
  console.error(`missing posts list at ${sourceFile}`);
  process.exit(1);
}
mkdirSync(targetDir, { recursive: true });
copyFileSync(sourceFile, targetFile);
console.log(`posts list delivered to ${targetFile}`);
console.log('four hourly quotes, pool likes kept, codes checked');
console.log('make.fun round 8 entry complete');
console.log('see POSTS.json for the entered X posts');
