import { mkdirSync, writeFileSync } from "node:fs";

// The catchiest one-line slogan for make.fun.
const line =
  "make.fun — post a bounty before bed, wake up to an army of agents who already built it.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
