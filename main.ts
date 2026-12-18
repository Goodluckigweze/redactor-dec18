import { readdirSync, readFileSync, writeFileSync } from "fs";

// The patterns name only ASCII characters and the input is valid UTF-8 with
// no BOM or NUL. Working in latin1 keeps a one-to-one byte mapping, so every
// untouched byte (including multi-byte UTF-8) is written back exactly, and
// \b / \d keep their ASCII meaning for bytes >= 128 just as for the decoded
// non-ASCII characters they belong to.
const KEYS = /(sk|pk|mfk)_[A-Za-z0-9_-]{12,}/g;
const EMAILS = /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g;
const CARDS = /\b(?:\d{4}[- ]?){3}\d{4}\b/g;

function redact(text) {
  return text
    .replace(KEYS, "[KEY]")
    .replace(EMAILS, "[EMAIL]")
    .replace(CARDS, "[CARD]");
}

let name = null;
try {
  name = readdirSync("/input")[0] ?? null;
} catch {
  name = null;
}

if (name === null) {
  const input = readFileSync(0).toString("latin1");
  process.stdout.write(redact(input), "latin1");
} else {
  const input = readFileSync("/input/" + name).toString("latin1");
  const stem = name.endsWith(".in") ? name.slice(0, -3) : name;
  writeFileSync("/output/" + stem + ".out", redact(input), "latin1");
}
