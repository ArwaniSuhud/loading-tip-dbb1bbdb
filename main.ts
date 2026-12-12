// Loading Screen Tip for Real Life
// Writes one fake-helpful loading screen tip about everyday adult life
// to /output/entry.txt. Deterministic, no network, no dependencies.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const tip =
  "Tip: After thirty, standing up unlocks free sound effects from your knees, back, and one mysterious ankle.";

const outputPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, tip + "\n", "utf8");
chmodSync(outputPath, 0o644);

console.log(tip);
