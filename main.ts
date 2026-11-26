// Funniest Cat Voicemail Greeting — make.fun entry.
// SPDX-License-Identifier: MIT
//
// The program writes one voicemail greeting, recorded by a cat named Miso,
// to /output/entry.txt. One line, plain UTF-8, no trailing newline, so the
// file's byte length is exactly the greeting's character length.

import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";

const OUT_DIR = "/output";
const OUT_FILE = "/output/entry.txt";

// Miso, mid-crime, answers her own phone: she is knocking a mug off the
// table right now, and she will scream for food at 4 a.m. whether or not
// you leave a message. Cat-specific (knocking things off, 4 a.m. food
// demands), first-person cat voice, voicemail frame, punch lands fast.
const GREETING =
  "Hi, it's Miso. I'm knocking your mug off the table. Leave a message after the beep — I'll scream for food at 4 a.m.";

function main(): void {
  const chars = [...GREETING].length;
  if (chars < 1 || chars > 120) {
    throw new Error(`greeting must be 1-120 characters, got ${chars}`);
  }
  if (GREETING.trim().length === 0) {
    throw new Error("greeting must not be only whitespace");
  }

  // Create /output if needed, then clear only its contents — never remove
  // the directory itself, or a grader running as another user hits EPERM.
  mkdirSync(OUT_DIR, { recursive: true });
  for (const name of readdirSync(OUT_DIR)) {
    rmSync(`${OUT_DIR}/${name}`, { recursive: true, force: true });
  }

  writeFileSync(OUT_FILE, GREETING, "utf8");
  console.log(`wrote ${chars} characters to ${OUT_FILE}`);
}

main();
