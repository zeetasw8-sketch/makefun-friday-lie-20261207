// One-line Friday shipping lie entry (90 characters).
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
const line = "It's only a config change, the tests are green, and Monday-me has always loved a surprise.";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), line + '\n');
