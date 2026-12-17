import * as fs from "node:fs";
import * as path from "node:path";

// The Pillow's Alibi: one funny line, up to 160 characters, spoken by
// the pillow defending itself for making you late.
//
// Drafting notes: an alibi wants a courtroom, so the pillow opens
// with "Your Honor" and pleads self-defense by treaty law. The real
// culprit is the snooze button - the alarm kept negotiating - and the
// pillow merely enforced the original agreement. That flips the blame
// onto the sleeper's own snoozing while keeping the pillow's voice
// soft, smug and legally precise.
const line =
  "Your Honor, I only held his head hostage because the alarm kept negotiating in snooze; somebody had to enforce the treaty.";

function validate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 160) throw new Error(`line is ${chars} characters, cap is 160`);
  if (text.includes("\n")) throw new Error("line must be one line");
  for (const need of ["Your Honor", "alarm", "snooze", "treaty"]) {
    if (!text.includes(need)) throw new Error(`line lost: ${need}`);
  }
  if (!/^[ -~]+$/.test(text)) throw new Error("line must be plain ASCII");
  if (!text.startsWith("Your Honor,")) throw new Error("alibi must open in court");
}

validate(line);
const dest = process.env.OUTPUT_DIR ?? "/output";
fs.mkdirSync(dest, { recursive: true });
fs.writeFileSync(path.join(dest, "entry.txt"), line + "\n", "utf8");
console.log(line);
console.log(`(${[...line].length} characters)`);
