// The Houseplant's Complaint, One Line.
//
// The entry below is the single text message a thirsty houseplant
// sends its owner after a week without water. It is one fixed,
// deterministic string, identical on every run: a dry, deadpan
// complaint with a dark little twist at the end.

import { closeSync, fchmodSync, mkdirSync, openSync, writeSync } from "node:fs";
import { resolve } from "node:path";

const ENTRY: string =
  "A week without water and I've started licking condensation off the window. The fern is next.";

function checkEntry(text: string): void {
  const chars = Array.from(text);
  const problems: string[] = [];
  if (chars.length < 1 || chars.length > 140) {
    problems.push(`length ${chars.length} is outside 1-140`);
  }
  if (text.trim().length === 0) {
    problems.push("entry is blank");
  }
  if (/[\r\n]/.test(text)) {
    problems.push("entry spans more than one line");
  }
  if (text.split(/\s+/).filter(Boolean).length > 20) {
    problems.push("entry is more than 20 words");
  }
  if (problems.length > 0) {
    throw new Error(`invalid entry: ${problems.join("; ")}`);
  }
}

checkEntry(ENTRY);

const outDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "/output");
mkdirSync(outDir, { recursive: true, mode: 0o755 });

const fd = openSync(resolve(outDir, "entry.txt"), "w", 0o644);
fchmodSync(fd, 0o644); // umask-independent: output is always 0644.
try {
  // A raw descriptor write: entry.txt gets exactly the entry bytes,
  // with no trailing newline added by any helper.
  writeSync(fd, ENTRY, null, "utf8");
} finally {
  closeSync(fd);
}

process.stdout.write(ENTRY + "\n");
