import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line: exactly what the last $100 is spent on, and why.
const ENTRY =
  "I'd spend my last $100 on a $46 steak dinner for my mum this Friday, $34 on her overdue electric bill, and $20 on the flowers she always buys herself — because she spent twenty years skipping her own dinner so I never had to.";

const outDir =
  process.env.OUTPUT_DIR ?? process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
