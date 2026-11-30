/* eslint-disable no-console */
"use strict";

const assert = require("assert");
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const matcher = require(path.join(__dirname, "..", "src", "matcher.js"));

function loadStarterPhrases() {
  const appPath = path.join(__dirname, "..", "src", "app.js");
  const src = fs.readFileSync(appPath, "utf8");
  const m = src.match(/const starterPhrases = (\[[\s\S]*?\n\]);/);
  if (!m) throw new Error("starterPhrases not found in src/app.js");
  return vm.runInNewContext("(" + m[1] + ")");
}

const phrases = loadStarterPhrases();

function ids(results) {
  return results.map((r) => r.phraseId);
}

function run(name, fn) {
  try {
    fn();
    console.log("PASS - " + name);
    return true;
  } catch (err) {
    console.error("FAIL - " + name);
    console.error(err && err.stack ? err.stack : err);
    return false;
  }
}

let ok = true;

// 1. Exact English phrase
ok = run("exact English phrase", () => {
  const r = matcher.matchPhrases("I want water.", phrases, { selectedLanguage: "en" });
  assert(r.length >= 1);
  assert.strictEqual(r[0].phraseId, "s-water-1");
  assert(r[0].score >= 0.99);
  assert.strictEqual(r[0].scoreType, "internal-ranking");
  console.log("  example:", JSON.stringify({ in: "I want water.", out: r[0] }));
}) && ok;

// 2. Exact Telugu phrase
ok = run("exact Telugu phrase", () => {
  const r = matcher.matchPhrases("నాకు నీళ్లు కావాలి.", phrases, { selectedLanguage: "te" });
  assert(r.length >= 1);
  assert.strictEqual(r[0].phraseId, "s-water-1");
  assert(r[0].score >= 0.99);
  console.log("  example:", JSON.stringify({ in: "నాకు నీళ్లు కావాలి.", out: { id: r[0].phraseId, score: r[0].score, reason: r[0].reason } }));
}) && ok;

// 3. Exact Hindi phrase
ok = run("exact Hindi phrase", () => {
  const r = matcher.matchPhrases("मुझे पानी चाहिए।", phrases, { selectedLanguage: "hi" });
  assert(r.length >= 1);
  assert.strictEqual(r[0].phraseId, "s-water-1");
  assert(r[0].score >= 0.99);
  console.log("  example:", JSON.stringify({ in: "मुझे पानी चाहिए।", out: { id: r[0].phraseId, score: r[0].score, reason: r[0].reason } }));
}) && ok;

// 4. Matching through an alias
ok = run("matching through an alias", () => {
  const r = matcher.matchPhrases("thirsty", phrases, { selectedLanguage: "en" });
  assert(r.length >= 1);
  assert.strictEqual(r[0].phraseId, "s-water-1");
  assert(/alias/i.test(r[0].reason));
  console.log("  example:", JSON.stringify({ in: "thirsty", out: { id: r[0].phraseId, score: r[0].score, reason: r[0].reason } }));
}) && ok;

// 5. Partial word overlap
ok = run("partial word overlap", () => {
  const r = matcher.matchPhrases("need medicine", phrases, { selectedLanguage: "en" });
  assert(r.length >= 1);
  assert.strictEqual(r[0].phraseId, "s-health-1");
  assert(r[0].score >= 0.35);
  console.log("  example:", JSON.stringify({ in: "need medicine", out: { id: r[0].phraseId, score: r[0].score, reason: r[0].reason } }));
}) && ok;

// 6. Unrelated transcript
ok = run("unrelated transcript returns no forced match", () => {
  const r = matcher.matchPhrases("purple elephant dancing", phrases, { selectedLanguage: "en" });
  assert.deepStrictEqual(r, []);
  console.log("  example:", JSON.stringify({ in: "purple elephant dancing", out: r }));
}) && ok;

// 7. Empty transcript
ok = run("empty transcript", () => {
  assert.deepStrictEqual(matcher.matchPhrases("", phrases, { selectedLanguage: "en" }), []);
  assert.deepStrictEqual(matcher.matchPhrases("   !!!  ", phrases, { selectedLanguage: "en" }), []);
}) && ok;

// 8. Empty phrase bank
ok = run("empty phrase bank", () => {
  assert.deepStrictEqual(matcher.matchPhrases("I want water", [], { selectedLanguage: "en" }), []);
  assert.deepStrictEqual(matcher.matchPhrases("I want water", null, { selectedLanguage: "en" }), []);
}) && ok;

// 9. Duplicate aliases
ok = run("duplicate aliases do not break or inflate oddly", () => {
  const dupPhrases = [
    { id: "d1", category: "water", translations: { en: "I want water.", te: "నీళ్లు", hi: "पानी" }, aliases: ["water", "water", "drink", "drink"] },
    { id: "d2", category: "food", translations: { en: "I want food.", te: "ఆహారం", hi: "खाना" }, aliases: ["food"] }
  ];
  const r = matcher.matchPhrases("water", dupPhrases, { selectedLanguage: "en" });
  assert(r.length >= 1);
  assert.strictEqual(r[0].phraseId, "d1");
  assert(r[0].score <= 1.001);
}) && ok;

// 10. Two phrases with similar wording
ok = run("similar wording ranks more specific/better overlap higher", () => {
  const r = matcher.matchPhrases("I want to talk to my daughter", phrases, { selectedLanguage: "en" });
  assert(r.length >= 1);
  assert.strictEqual(r[0].phraseId, "s-family-2");
  // son phrase may appear but should not outrank daughter
  const sonIdx = ids(r).indexOf("s-family-3");
  const dauIdx = ids(r).indexOf("s-family-2");
  assert(dauIdx !== -1);
  assert(sonIdx === -1 || dauIdx < sonIdx);
  console.log("  example:", JSON.stringify({ in: "I want to talk to my daughter", out: r.map(x => ({ id: x.phraseId, score: x.score })) }));
}) && ok;

// Stability / determinism
ok = run("ranking is stable across repeated runs", () => {
  const input = "need help please";
  const a = matcher.matchPhrases(input, phrases, { selectedLanguage: "en" });
  const b = matcher.matchPhrases(input, phrases, { selectedLanguage: "en" });
  assert.deepStrictEqual(a.map(idsEntry), b.map(idsEntry));
}) && ok;

function idsEntry(r) { return { id: r.phraseId, score: r.score, rank: r.rank }; }

// No forced match below threshold
ok = run("no forced match below threshold", () => {
  const r = matcher.matchPhrases("water", phrases, { selectedLanguage: "en", minScore: 0.9999 });
  // "water" alone should not equal a full exact phrase unless exact normalized; it may or may not pass depending on scoring
  for (const item of r) assert(item.score >= 0.9999);
}) && ok;

// Unrelated language should not be equally reliable
ok = run("selected language weighted over unrelated language", () => {
  const testPhrases = [
    { id: "en-only", category: "help", translations: { en: "I need help now.", te: "వేరే వాక్యం.", hi: "अलग वाक्य।" }, aliases: [] },
    { id: "te-only", category: "help", translations: { en: "Different sentence.", te: "నాకు సహాయం కావాలి.", hi: "अलग वाक्य।" }, aliases: [] }
  ];
  const r = matcher.matchPhrases("I need help now", testPhrases, { selectedLanguage: "en" });
  assert(r.length >= 1);
  assert.strictEqual(r[0].phraseId, "en-only");
}) && ok;

// Max 3 results
ok = run("returns at most 3 results", () => {
  const r = matcher.matchPhrases("need help", phrases, { selectedLanguage: "en", minScore: 0 });
  assert(r.length <= 3);
}) && ok;

// --- Regression tests requested for false-positive resistance ---
function printResults(label, transcript, results) {
  console.log("  " + label);
  console.log("  input:", JSON.stringify(transcript));
  if (!results.length) {
    console.log("  results: []");
    return;
  }
  results.forEach((r) => {
    console.log(
      "  - rank " + r.rank +
      " id=" + r.phraseId +
      " score=" + r.score +
      " reason=" + JSON.stringify(r.reason)
    );
  });
}

ok = run("regression: daughter must not suggest water", () => {
  const r = matcher.matchPhrases("I want to talk to my daughter", phrases, { selectedLanguage: "en" });
  printResults("daughter-case", "I want to talk to my daughter", r);
  assert(!ids(r).includes("s-water-1"));
  assert(ids(r).includes("s-family-2"));
}) && ok;

ok = run("regression: I want water still matches water", () => {
  const r = matcher.matchPhrases("I want water", phrases, { selectedLanguage: "en" });
  printResults("water-case", "I want water", r);
  assert(r.length >= 1);
  assert.strictEqual(r[0].phraseId, "s-water-1");
}) && ok;

ok = run("regression: thirsty still matches water", () => {
  const r = matcher.matchPhrases("thirsty", phrases, { selectedLanguage: "en" });
  printResults("thirsty-case", "thirsty", r);
  assert(r.length >= 1);
  assert.strictEqual(r[0].phraseId, "s-water-1");
}) && ok;

ok = run("regression: I need medicine still matches medicine", () => {
  const r = matcher.matchPhrases("I need medicine", phrases, { selectedLanguage: "en" });
  printResults("medicine-case", "I need medicine", r);
  assert(r.length >= 1);
  assert.strictEqual(r[0].phraseId, "s-health-1");
}) && ok;

ok = run("regression: unrelated transcript returns no results", () => {
  const r = matcher.matchPhrases("the weather is nice today", phrases, { selectedLanguage: "en" });
  printResults("unrelated-case", "the weather is nice today", r);
  assert.deepStrictEqual(r, []);
}) && ok;

ok = run("regression: Telugu exact match still works", () => {
  const input = "నాకు నీళ్లు కావాలి.";
  const r = matcher.matchPhrases(input, phrases, { selectedLanguage: "te" });
  printResults("telugu-exact", input, r);
  assert(r.length >= 1);
  assert.strictEqual(r[0].phraseId, "s-water-1");
  assert(r[0].score >= 0.99);
}) && ok;

ok = run("regression: Hindi exact match still works", () => {
  const input = "मुझे पानी चाहिए।";
  const r = matcher.matchPhrases(input, phrases, { selectedLanguage: "hi" });
  printResults("hindi-exact", input, r);
  assert(r.length >= 1);
  assert.strictEqual(r[0].phraseId, "s-water-1");
  assert(r[0].score >= 0.99);
}) && ok;

console.log(ok ? "\nALL_TESTS_PASSED" : "\nTESTS_FAILED");
process.exit(ok ? 0 : 1);