// Build guard: paid packages must NEVER be placed in public/ (anything there is
// downloadable by anyone, without payment). Fails the build if one is found.
// Packages belong in private object storage, served via authorised expiring links (Phase H).
import { readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const BLOCKED = /\.(zip|rar|7z|tar|gz|tgz|bz2|xz|exe|msi|dmg|pkg|apk|iso|sql|bak|env|pem|key)$/i;
const MAX_BYTES = 5 * 1024 * 1024; // larger files in public/ are suspicious too

function walk(dir) {
  let out = [];
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    const s = statSync(p);
    out = s.isDirectory() ? out.concat(walk(p)) : out.concat([{ p, size: s.size }]);
  }
  return out;
}

let files = [];
try {
  files = walk("public");
} catch {
  // no public/ folder: nothing to check
}

const bad = files.filter((f) => BLOCKED.test(f.p) || f.size > MAX_BYTES);
if (bad.length) {
  console.error("\n✖ Blocked files found in public/ (they would be downloadable by anyone):");
  for (const f of bad) console.error(`  - ${f.p} (${f.size} bytes)`);
  console.error("Move software packages to private storage. See docs/SECURITY.md.\n");
  process.exit(1);
}
console.log(`✓ public/ asset check passed (${files.length} files)`);
