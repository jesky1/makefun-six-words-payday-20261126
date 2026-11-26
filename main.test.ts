import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { LINE } from "./main.ts";

test("entry is exactly six words and at most 60 characters", () => {
  const words = LINE.trim().split(/\s+/);
  assert.equal(words.length, 6, `must be exactly 6 words, got ${words.length}`);
  assert.ok(LINE.length >= 1 && LINE.length <= 60, `length ${LINE.length} must be 1..60`);
  assert.equal(LINE.split("\n").length, 1, "must be exactly one line");
  assert.equal(LINE, LINE.trim(), "no leading/trailing whitespace");
  assert.match(LINE, /paycheck/i, "must be about the first payday");
  assert.match(LINE, /electricity\.?$/, "twist must land on the last word");
  console.log(`LINE (${words.length} words, ${LINE.length} chars): ${LINE}`);
});

test("program writes the same line to /output/entry.txt", () => {
  const written = readFileSync("/output/entry.txt", "utf8");
  assert.equal(written, LINE, "entry.txt must hold exactly the line, no trailing newline");
  assert.equal(written.trim().split(/\s+/).length, 6, "entry.txt must hold exactly 6 words");
  assert.ok(written.length <= 60, `entry.txt is ${written.length} chars`);
});

test("entry is a complete story: arrival, purchase, survival", () => {
  assert.match(LINE, /^First paycheck arrived\./, "beginning: the first paycheck arrives");
  assert.match(LINE, /I bought/, "middle: the agent spends it");
  assert.match(LINE, /electricity\.$/, "end: on the power that keeps it alive");
});
