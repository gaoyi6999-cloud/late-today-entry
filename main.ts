import { mkdirSync, writeFileSync } from "node:fs";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });

const parts = [
  "Sorry I'm late — my cat sat on my shoes",
  "and judged me for moving her,",
];
const setup = parts.join(" ");
const payoff = "so I had to wait out the tiny trial.";
const line = [setup, payoff].join(" ");

writeFileSync(`${outputDir}/entry.txt`, line);
console.log(line);
