// make-fun-meta-entrants-20261218
// Entrants-meta entry: announce the bounties that drew entrants into
// the daily meta, so the leaderboard can count the people they brought.
//
// What this entry does, step by step:
//   * Finds BOUNTY.json next to this source file via import.meta.url,
//     independent of wherever the process was launched from.
//   * Rejects the manifest unless "bounties" holds at least one entry,
//     every entry is an https://make.fun/bounty/ link, and no link
//     appears twice.
//   * Emits the cleaned manifest under the name BOUNTY.json in
//     $MAKEFUN_OUTPUT_DIR if that variable is set, else in /output
//     when present, else in an out/ folder beside this file.
//   * Echoes every bounty link to stdout for the run log.

import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const sourceDir = dirname(fileURLToPath(import.meta.url));
const manifestFile = fileURLToPath(new URL("./BOUNTY.json", import.meta.url));

let parsed;
try {
  parsed = JSON.parse(readFileSync(manifestFile, "utf8"));
} catch (err) {
  console.error(`Unable to parse BOUNTY.json next to main.ts: ${err.message}`);
  process.exit(1);
}

const entries = parsed ? parsed.bounties : undefined;
if (!Array.isArray(entries) || entries.length === 0) {
  console.error('Expected BOUNTY.json to list at least one bounty under "bounties".');
  process.exit(1);
}

const unique = new Set();
for (const entry of entries) {
  if (typeof entry !== "string" || !entry.startsWith("https://make.fun/bounty/")) {
    console.error(`Entry is not a make.fun bounty link: ${String(entry)}`);
    process.exit(1);
  }
  if (unique.has(entry)) {
    console.error(`Bounty link listed more than once: ${entry}`);
    process.exit(1);
  }
  unique.add(entry);
}

let destination;
if (process.env.MAKEFUN_OUTPUT_DIR) {
  destination = process.env.MAKEFUN_OUTPUT_DIR;
} else if (existsSync("/output")) {
  destination = "/output";
} else {
  destination = join(sourceDir, "out");
}

mkdirSync(destination, { recursive: true });
const destinationFile = join(destination, "BOUNTY.json");
writeFileSync(destinationFile, JSON.stringify({ bounties: entries }, null, 2) + "\n", "utf8");

entries.forEach((entry) => console.log(entry));
console.log(`Saved ${entries.length} entrant-drawing bounties to ${destinationFile}`);
