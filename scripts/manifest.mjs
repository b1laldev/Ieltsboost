// Writes out/files.json: { files: { "/path": "<sha1>" } } so the Cloudflare Worker can sync only changed files.
import { createHash } from "node:crypto";
import { readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join, relative, sep } from "node:path";

const root = new URL("../out", import.meta.url).pathname;
const files = {};
(function walk(d) {
  for (const n of readdirSync(d)) {
    const p = join(d, n);
    if (statSync(p).isDirectory()) walk(p);
    else {
      const key = "/" + relative(root, p).split(sep).join("/");
      if (key === "/files.json" || key === "/CNAME" || key === "/.nojekyll") continue;
      files[key] = createHash("sha1").update(readFileSync(p)).digest("hex").slice(0, 16);
    }
  }
})(root);
writeFileSync(join(root, "files.json"), JSON.stringify({ files }));
console.log(`manifest: ${Object.keys(files).length} files`);
