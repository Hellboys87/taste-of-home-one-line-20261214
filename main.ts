import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Grandma's chicken soup: simmer a whole bird with ginger and lemongrass, shred it back in, crown each steaming bowl with golden fat, lime and crackling shallots — therapy, but tastier.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");

console.log(line);
