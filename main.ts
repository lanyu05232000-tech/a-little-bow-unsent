// Revised v3: "still refusing" keeps the dispute live; the bow is
// the screenshot detail and the title.
import { mkdirSync, writeFileSync } from "node:fs";
const CHAR_CAP = 160;
const entry =
  "Sorry, I replied in the shower — full sentences, hand gestures, a little bow — and my phone is still refusing to count any of it as sent.";
function assertWithinCap(line: string, cap: number): void {
  if (line.length > cap) throw new Error(`entry runs ${line.length} chars; the cap allows ${cap}`);
  if (line.includes("\n")) throw new Error("entry must stay on a single line");
}
assertWithinCap(entry, CHAR_CAP);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
console.log(entry);
console.log(`chars used: ${entry.length} of ${CHAR_CAP}`);
