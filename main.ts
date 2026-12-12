// Contest: Your Instant Noodles' One-Line Yelp Review of Your Life Choices
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = "★★☆☆☆ He calls this dinner again, yet somehow my broth has seen more ambition than his retirement plan.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, entry);
if (readFileSync(outPath, "utf8") !== entry) {
  throw new Error("Read-back verification failed");
}
console.log(entry);
