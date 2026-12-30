import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

import { buildFiles } from '../dist-ssr/index.js';

const outDir = process.argv[2] ?? 'dist';
const template = await readFile(path.join(outDir, 'index.html'), 'utf8');
const files = await buildFiles(template);

for (const [name, content] of Object.entries(files)) {
  const file = path.join(outDir, name);
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(file, content);
}

process.stdout.write(`Wrote ${Object.keys(files).length} files\n`);
process.exit();
