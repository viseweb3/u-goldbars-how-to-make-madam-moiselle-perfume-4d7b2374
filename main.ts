import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Inspired-by 30ml: 4.5ml oils+25.5ml perfumer alcohol. Top 25% orange/mandarin/bergamot/orange-blossom; heart 40% Turkish rose/jasmine/ylang-ylang/mimosa; base 35% patchouli/white musk/vanilla/vetiver/tonka/opoponax. Rest dark 4wks, shake wk1. Patch-test; flammable, avoid eyes.";

const dir = process.env.OUTPUT_DIR || "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(`${dir}/entry.txt`, entry, "utf8");
