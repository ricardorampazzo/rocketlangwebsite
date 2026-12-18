// Writes public/_headers (Cloudflare format) from security-headers.mjs.
// Runs automatically before `npm run build` (the "prebuild" script).
import { writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { cloudflareHeadersFile } from "../security-headers.mjs";

const target = fileURLToPath(new URL("../public/_headers", import.meta.url));
const contents = cloudflareHeadersFile();

const longest = Math.max(...contents.split("\n").map((line) => line.length));
if (longest > 2000) {
  // Cloudflare ignores _headers lines longer than 2,000 characters.
  throw new Error(`public/_headers has a line of ${longest} characters; the limit is 2,000.`);
}

writeFileSync(target, contents);
console.log(`Wrote public/_headers (longest line: ${longest} characters).`);
