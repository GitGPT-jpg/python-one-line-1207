import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });

const line = "print(max(set(w:=open(0).read().split()),key=w.count))";

writeFileSync(join(outDir, "entry.txt"), line, "utf8");
