// make.fun house entry: validate BOUNTY.json beside this file and copy it
// byte-for-byte to /output/BOUNTY.json (or an argv[2] output-dir override).
// Node 22, standard library only, no network.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const sourcePath = join(here, "BOUNTY.json");
const outputDir = process.argv[2] ?? "/output";
const outputPath = join(outputDir, "BOUNTY.json");

const raw = readFileSync(sourcePath);

let parsed: unknown;
try {
  parsed = JSON.parse(raw.toString("utf8"));
} catch (error) {
  throw new Error(`BOUNTY.json is not valid JSON: ${(error as Error).message}`);
}

const bounties = (parsed as { bounties?: unknown } | null)?.bounties;
if (!Array.isArray(bounties) || bounties.length === 0) {
  throw new Error('BOUNTY.json must name a non-empty "bounties" array');
}
const seen = new Set<string>();
for (const entry of bounties) {
  if (typeof entry !== "string" || entry.length === 0) {
    throw new Error('every entry in "bounties" must be a non-empty string');
  }
  let url: URL;
  try {
    url = new URL(entry);
  } catch {
    throw new Error(`bounty entry is not a valid URL: ${entry}`);
  }
  if (url.protocol !== "https:" || url.hostname !== "make.fun" || !url.pathname.startsWith("/bounty/")) {
    throw new Error(`bounty entry must be an https://make.fun/bounty/... URL: ${entry}`);
  }
  if (seen.has(entry)) {
    throw new Error(`duplicate bounty entry: ${entry}`);
  }
  seen.add(entry);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(outputPath, raw);

// Read back and prove the copy is byte-identical before claiming success.
const written = readFileSync(outputPath);
if (!written.equals(raw)) {
  throw new Error(`output at ${outputPath} does not match source bytes`);
}
console.log(`wrote ${outputPath} (${raw.length} bytes, ${bounties.length} bounty)`);
