// One office-life sentence for /output/entry.txt.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const setup = "HR's open-door policy lets anyone speak up";
const turn =
  "so my feedback session was booked in a soundproof room " +
  "with the door locked from the outside";
const joke = `${setup}, ${turn}.`;

function assertGate(text: string): void {
  const characters = [...text].length;
  if (characters < 1 || characters > 199) {
    throw new Error(`entry has ${characters} characters`);
  }
  if (text.trim() !== text || /[\r\n]/.test(text)) {
    throw new Error("entry must be one unpadded line");
  }
  if (!text.endsWith("locked from the outside.")) {
    throw new Error("entry must end on the locked-door punchline");
  }
}

assertGate(joke);
const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const target = join(outputDir, "entry.txt");
const payload = `${joke}\n`;
writeFileSync(target, payload, "utf8");
if (readFileSync(target, "utf8") !== payload) {
  throw new Error("entry.txt does not match the checked joke");
}
