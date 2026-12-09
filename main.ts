// Fastest CSV Tally in Node 22 — counts rows by their first CSV field.
//
// Reads the single test document from /input/<id>.in and writes
// "value count" lines, sorted by the UTF-8 bytes of the value, to
// /output/<id>.out. No quoting: the first field is everything before
// the first comma. An LF ends a line; a CR right before an LF belongs
// to the line ending and a CR anywhere else is part of the text.
// An empty line is a row whose first field is empty; a last line
// with no LF is a row; a trailing LF starts no further row.
//
// Speed: one pass over the input Buffer with native indexOf scans.
// Values are kept as latin1 strings, which map bytes 1:1, so sorting
// them as strings IS sorting by byte, and re-encoding them as latin1
// reproduces the original bytes exactly. No per-row UTF-8 decode,
// no per-row allocation beyond the key string and the map entry.
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";

const inputDir = "/input";
const outputDir = "/output";

const inName = readdirSync(inputDir).filter((f) => f.endsWith(".in")).sort()[0];
const id = inName.slice(0, -3);
const buf = readFileSync(inputDir + "/" + inName);

// A leading byte-order mark is not part of the data.
let pos = 0;
if (buf.length >= 3 && buf[0] === 0xef && buf[1] === 0xbb && buf[2] === 0xbf) {
  pos = 3;
}

const counts = new Map();
const len = buf.length;
while (pos < len) {
  const lf = buf.indexOf(0x0a, pos);
  // End of this line's bytes, excluding the LF and a CR before it.
  const lineEnd = lf === -1 ? len : lf - (lf > pos && buf[lf - 1] === 0x0d ? 1 : 0);
  // Search for the comma only inside this line: a view costs nothing,
  // and a comma-less line must not make the scan run past its end.
  const comma = buf.subarray(pos, lineEnd).indexOf(0x2c);
  const fieldEnd = comma !== -1 ? pos + comma : lineEnd;
  const key = buf.toString("latin1", pos, fieldEnd);
  counts.set(key, (counts.get(key) || 0) + 1);
  if (lf === -1) break;
  pos = lf + 1;
}

const keys = [...counts.keys()].sort();
const parts = new Array(keys.length);
for (let i = 0; i < keys.length; i++) {
  parts[i] = keys[i] + " " + counts.get(keys[i]) + "\n";
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(outputDir + "/" + id + ".out", Buffer.from(parts.join(""), "latin1"));
