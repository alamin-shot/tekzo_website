// Runs after `next build`. With `output: "standalone"` Next does not copy
// public/ and .next/static/ into .next/standalone/, so the standalone server
// would start without CSS, JS chunks or images. Copy them in, plus any .env
// files, so `npm start` (node .next/standalone/server.js) works as-is.
import { cpSync, existsSync, readdirSync } from "node:fs";

const out = ".next/standalone";
if (!existsSync(out)) {
  console.log("[prepare-standalone] no standalone output, skipped");
  process.exit(0);
}
cpSync("public", `${out}/public`, { recursive: true });
cpSync(".next/static", `${out}/.next/static`, { recursive: true });
for (const f of readdirSync(".")) {
  if (/^\.env(\.production)?(\.local)?$/.test(f) && f !== ".env.local") cpSync(f, `${out}/${f}`);
}
console.log("[prepare-standalone] copied public/, .next/static/ and env files");
