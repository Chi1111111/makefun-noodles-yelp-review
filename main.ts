// Your Instant Noodles' One-Line Yelp Review of Your Life Choices — one-line entry for make.fun.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = `★★☆☆☆ Third packet this week at 2am, boiled in the unwashed mug again — I was dinner, then breakfast, and somehow still his five-year plan.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, entry, "utf8");
if (readFileSync(outPath, "utf8") !== entry) {
  throw new Error("entry.txt read-back mismatch");
}
console.log(entry); // noodles yelp review
