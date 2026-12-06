// One office-life sentence for /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const joke =
  "HR's open-door policy lets anyone speak up, so my feedback session " +
  "was booked in a soundproof room with the door locked from the outside.";

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), `${joke}\n`, "utf8");
