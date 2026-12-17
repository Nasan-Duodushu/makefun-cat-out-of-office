// Cat's Out-of-Office: the deputy nobody appointed, filing replies
// on a schedule only a cat would keep.
import { mkdirSync, writeFileSync } from "node:fs";

const reply =
  "This is the cat, covering the inbox while my human is on vacation. " +
  "Your email has been received, sat on, and scheduled for reply " +
  "at 3 a.m., at full volume, from the hallway. Do not snooze me.";

const lines = reply.split("\n").length;
if (lines !== 1 || reply.length < 1 || reply.length > 200) {
  throw new Error(`auto-reply must be one line of 1-200 chars, got ${lines} line(s), ${reply.length} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", reply + "\n", "utf8");
console.log(`${reply.length} characters`);
