(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.SamajhLearning = factory();
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";
  var MAX_RECORDS = 100;
  var MAX_BONUS = 0.12;

  function normalize(value) {
    return typeof value === "string"
      ? value.toLowerCase().replace(/[^\p{L}\p{M}\p{N}\s]+/gu, " ").replace(/\s+/g, " ").trim()
      : "";
  }

  function similarity(a, b) {
    var left = new Set(normalize(a).split(" ").filter(Boolean));
    var right = new Set(normalize(b).split(" ").filter(Boolean));
    if (!left.size || !right.size) return 0;
    var intersection = 0;
    left.forEach(function (token) { if (right.has(token)) intersection += 1; });
    return intersection / (left.size + right.size - intersection);
  }

  function sanitize(records) {
    if (!Array.isArray(records)) return [];
    return records.filter(function (record) {
      return record && typeof record.transcript === "string" && normalize(record.transcript) &&
        typeof record.phraseId === "string" && record.phraseId &&
        Number.isFinite(record.count) && record.count > 0;
    }).slice(-MAX_RECORDS).map(function (record) {
      return { transcript: record.transcript.slice(0, 300), phraseId: record.phraseId,
        count: Math.min(1000, Math.floor(record.count)), updatedAt: Number(record.updatedAt) || 0 };
    });
  }

  function recordConfirmation(records, transcript, phraseId, now) {
    var cleanTranscript = typeof transcript === "string" ? transcript.trim().slice(0, 300) : "";
    if (!normalize(cleanTranscript) || typeof phraseId !== "string" || !phraseId) return sanitize(records);
    var next = sanitize(records);
    var key = normalize(cleanTranscript);
    var existing = next.find(function (item) {
      return normalize(item.transcript) === key && item.phraseId === phraseId;
    });
    if (existing) {
      existing.count = Math.min(1000, existing.count + 1);
      existing.updatedAt = Number(now) || Date.now();
    } else {
      next.push({ transcript: cleanTranscript, phraseId: phraseId, count: 1, updatedAt: Number(now) || Date.now() });
    }
    return next.slice(-MAX_RECORDS);
  }

  function rankWithLearning(results, transcript, records) {
    var safeResults = Array.isArray(results) ? results.slice() : [];
    var history = sanitize(records);
    if (!normalize(transcript) || !history.length || !safeResults.length) return safeResults;

    var boosts = Object.create(null);
    history.forEach(function (record) {
      var similarityScore = similarity(transcript, record.transcript);
      if (similarityScore < 0.5) return;
      var bonus = Math.min(MAX_BONUS, 0.035 + Math.log2(record.count) * 0.02) * similarityScore;
      boosts[record.phraseId] = Math.max(boosts[record.phraseId] || 0, bonus);
    });

    var strongestRaw = safeResults.reduce(function (best, item) { return Math.max(best, Number(item.score) || 0); }, 0);
    var adjusted = safeResults.map(function (item) {
      var bonus = boosts[item.phraseId] || 0;
      // Never let learned preference overturn a clearly stronger current lexical match.
      if (strongestRaw - (Number(item.score) || 0) >= 0.2) bonus = 0;
      return Object.assign({}, item, { score: Math.min(1, (Number(item.score) || 0) + bonus), learningBonus: bonus });
    });
    return adjusted.sort(function (a, b) {
      return b.score - a.score || (a.rank || 0) - (b.rank || 0);
    }).map(function (item, index) { return Object.assign({}, item, { rank: index + 1 }); });
  }

  return { sanitize: sanitize, recordConfirmation: recordConfirmation, rankWithLearning: rankWithLearning, similarity: similarity };
});
