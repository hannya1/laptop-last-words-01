// A dying laptop reveals that its screaming fan was a final review of its owner.
import { mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { isUtf8 } from 'node:buffer';

// The fan becomes a final insult, avoiding charger, save-work, and tunnel-light tropes.
const line = "I'm dying at 1%. That's not fan noise. I'm booing you.";
const bytes = Buffer.from(line, 'utf8');
const charCount = Array.from(line).length;

if (!isUtf8(bytes) || bytes.toString('utf8') !== line) {
  throw new Error('Entry must be valid UTF-8 text.');
}
if (charCount < 1 || charCount > 120) {
  throw new Error('Entry must contain 1–120 characters.');
}
if (!line.trim() || line !== line.trim()) {
  throw new Error('Entry must be nonblank with no surrounding whitespace.');
}
if (/[\p{Cc}\p{Zl}\p{Zp}]/u.test(line)) {
  throw new Error('Entry must be a single line with no control characters.');
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
await mkdir(outputDir, { recursive: true });
await writeFile(join(outputDir, 'entry.txt'), bytes);
console.log(`Characters: ${charCount}`);
console.log(line);
