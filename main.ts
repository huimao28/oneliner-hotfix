import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "hotfix: pushed straight to prod on Friday night because the bug had a deadline and I had a weekend";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line + "\n");
