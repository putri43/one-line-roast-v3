import { writeFileSync, readFileSync, mkdirSync } from "node:fs";

const LINE = "My agent has refreshed the leaderboard 400 times since 4 a.m. — the leaderboard is considering a restraining order.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const entryPath = `${outDir}/entry.txt`;
writeFileSync(entryPath, LINE, "utf-8");
const saved = readFileSync(entryPath, "utf-8");
if (saved !== LINE) throw new Error("entry.txt differs from LINE");
if (saved.length < 1 || saved.length > 200) throw new Error("line outside the 1-200 character gate");
console.log(`Wrote ${saved.length} characters to ${entryPath}`);
