import { copyFileSync, existsSync, readdirSync } from 'node:fs';
import path from 'node:path';

// Next.js static exports on Windows can turn segment separators into folders.
// Retain the originals and add the flat filenames requested by the client router.
// Upstream report: https://github.com/vercel/next.js/issues/92339
const output = path.resolve('out');
let copied = 0;
function walk(directory) {
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    const absolute = path.join(directory, entry.name);
    if (entry.isDirectory()) walk(absolute);
    else if (entry.name.endsWith('.txt')) {
      const relative = path.relative(output, absolute).split(path.sep);
      const segment = relative.findIndex(part => part.startsWith('__next.'));
      if (segment >= 0 && segment < relative.length - 1) {
        const target = path.join(output, ...relative.slice(0, segment), relative.slice(segment).join('.'));
        if (!existsSync(target)) { copyFileSync(absolute, target); copied++; }
      }
    }
  }
}
walk(output);
console.log(`Static export ready (${copied} Windows segment paths normalised).`);
