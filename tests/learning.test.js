"use strict";
const assert = require("assert");
const learning = require("../src/learning.js");
let passed = 0;
function test(name, fn) { fn(); passed += 1; console.log("PASS - " + name); }

test("records a confirmed transcript and phrase", () => {
  const records = learning.recordConfirmation([], "waa ter", "water", 100);
  assert.strictEqual(records.length, 1);
  assert.strictEqual(records[0].phraseId, "water");
  assert.strictEqual(records[0].count, 1);
});
test("increments repeated confirmation count", () => {
  const first = learning.recordConfirmation([], "waa ter", "water", 100);
  const second = learning.recordConfirmation(first, "WAA TER", "water", 200);
  assert.strictEqual(second.length, 1);
  assert.strictEqual(second[0].count, 2);
});
test("does not store empty or invalid confirmations", () => {
  assert.deepStrictEqual(learning.recordConfirmation([], "   ", "water"), []);
  assert.deepStrictEqual(learning.recordConfirmation([], "water", ""), []);
});
test("similar confirmed transcript receives a controlled ranking bonus", () => {
  const history = learning.recordConfirmation([], "waa ter please", "water", 100);
  const ranked = learning.rankWithLearning([
    { phraseId: "help", score: 0.50, rank: 1 },
    { phraseId: "water", score: 0.48, rank: 2 }
  ], "waa ter", history);
  assert.strictEqual(ranked[0].phraseId, "water");
  assert(ranked[0].learningBonus > 0 && ranked[0].learningBonus <= 0.12);
});
test("learning cannot override a clearly stronger lexical match", () => {
  const history = learning.recordConfirmation([], "water", "water", 100);
  const ranked = learning.rankWithLearning([
    { phraseId: "help", score: 0.95, rank: 1 },
    { phraseId: "water", score: 0.60, rank: 2 }
  ], "water", history);
  assert.strictEqual(ranked[0].phraseId, "help");
  assert.strictEqual(ranked[1].learningBonus, 0);
});
test("history is capped and sanitized", () => {
  const records = Array.from({ length: 120 }, (_, i) => ({ transcript: "phrase " + i, phraseId: "p" + i, count: 1 }));
  assert.strictEqual(learning.sanitize(records).length, 100);
  assert.strictEqual(learning.sanitize([{ transcript: "", phraseId: "x", count: 1 }]).length, 0);
});
console.log("\\n" + passed + " learning tests passed");
