(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory();
  } else {
    root.SamajhMatcher = factory();
  }
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  /**
   * SamajhMatcher — Stage 3.2
   *
   * Independent transcript-to-phrase matching. No DOM, no storage, no network.
   * Scores are internal ranking values, not real-world accuracy/confidence.
   */

  var DEFAULT_OPTIONS = {
    minScore: 0.35,
    maxResults: 3,
    selectedLanguageWeight: 1.0,
    otherLanguageWeight: 0.25,
    aliasWeight: 1.0
  };

  function normalizeText(text) {
    if (typeof text !== "string") {
      return "";
    }
    // Lowercase for Latin scripts; preserve Telugu/Hindi/other Unicode letters.
    var lowered = text.toLowerCase();
    // Replace punctuation/symbols with spaces, keep letters, marks, numbers, whitespace.
    var cleaned = lowered.replace(/[^\p{L}\p{M}\p{N}\s]+/gu, " ");
    return cleaned.replace(/\s+/g, " ").trim();
  }

  function tokenize(text) {
    var normalized = normalizeText(text);
    if (!normalized) {
      return [];
    }
    return normalized.split(" ").filter(Boolean);
  }

  function uniqueTokens(tokens) {
    var seen = Object.create(null);
    var out = [];
    for (var i = 0; i < tokens.length; i += 1) {
      var t = tokens[i];
      if (!seen[t]) {
        seen[t] = true;
        out.push(t);
      }
    }
    return out;
  }

  // English function words carry little meaning for phrase intent. We downweight
  // them for partial scoring, but keep them in exact normalized full-phrase checks.
  // This set is intentionally English-only; Telugu/Hindi tokens keep full weight.
  var ENGLISH_STOPWORDS = {
    i: 1, want: 1, to: 1, my: 1, the: 1, a: 1, is: 1, am: 1,
    please: 1, me: 1, im: 1, "i'm": 1, we: 1, us: 1, you: 1,
    it: 1, this: 1, that: 1, for: 1, of: 1, do: 1, can: 1,
    would: 1, like: 1, some: 1, have: 1, need: 1, give: 1
  };
  // "want", "need", "give", "like", "have" can carry intent in some phrases, but
  // they are very common in this phrase bank. We treat them as soft stopwords
  // with a small weight rather than ignoring them entirely.
  var ENGLISH_SOFT_STOPWORDS = {
    want: 1, need: 1, give: 1, like: 1, have: 1, can: 1, would: 1, please: 1
  };

  function isLatinToken(token) {
    return /^[a-z0-9]+$/.test(token);
  }

  function tokenWeight(token) {
    if (!isLatinToken(token)) {
      return 1;
    }
    if (ENGLISH_SOFT_STOPWORDS[token]) {
      return 0.35;
    }
    if (ENGLISH_STOPWORDS[token]) {
      return 0.15;
    }
    return 1;
  }

  function levenshtein(a, b) {
    if (a === b) return 0;
    if (!a.length) return b.length;
    if (!b.length) return a.length;
    // Small strings only; phrases are short.
    var prev = new Array(b.length + 1);
    var curr = new Array(b.length + 1);
    for (var j = 0; j <= b.length; j += 1) prev[j] = j;
    for (var i = 1; i <= a.length; i += 1) {
      curr[0] = i;
      var ai = a.charAt(i - 1);
      for (var k = 1; k <= b.length; k += 1) {
        var cost = ai === b.charAt(k - 1) ? 0 : 1;
        curr[k] = Math.min(prev[k] + 1, curr[k - 1] + 1, prev[k - 1] + cost);
      }
      var tmp = prev; prev = curr; curr = tmp;
    }
    return prev[b.length];
  }

  function tokenSimilarity(a, b) {
    if (!a || !b) return 0;
    if (a === b) return 1;
    // Partial: one contains the other (helpful for short/inflected forms).
    if (a.length >= 3 && b.length >= 3) {
      if (a.indexOf(b) !== -1 || b.indexOf(a) !== -1) {
        var shorter = Math.min(a.length, b.length);
        var longer = Math.max(a.length, b.length);
        return shorter / longer;
      }
    }
    // Edit-distance similarity for reasonably close words.
    var maxLen = Math.max(a.length, b.length);
    if (maxLen === 0) return 1;
    if (Math.abs(a.length - b.length) > 2) return 0;
    var dist = levenshtein(a, b);
    var sim = 1 - dist / maxLen;
    return sim >= 0.75 ? sim : 0;
  }

  function bestTokenMatch(token, candidateTokens) {
    var best = { score: 0, match: null, kind: "none" };
    for (var i = 0; i < candidateTokens.length; i += 1) {
      var c = candidateTokens[i];
      if (token === c) {
        return { score: 1, match: c, kind: "exact" };
      }
      var sim = tokenSimilarity(token, c);
      if (sim > best.score) {
        best = { score: sim, match: c, kind: sim === 1 ? "exact" : "partial" };
      }
    }
    return best;
  }

  function scoreTextAgainstTranscript(transcriptTokens, text) {
    var candidateTokens = uniqueTokens(tokenize(text));
    if (transcriptTokens.length === 0 || candidateTokens.length === 0) {
      return { score: 0, exact: 0, partial: 0, matched: [], candidateTokens: candidateTokens, contentScore: 0 };
    }

    var normTranscript = transcriptTokens.join(" ");
    var normCandidate = candidateTokens.join(" ");
    var exactPhrase = normTranscript && normTranscript === normCandidate;

    var matched = [];
    var exact = 0;
    var partial = 0;
    var weightedSum = 0;
    var transcriptWeightTotal = 0;
    var phraseWeightTotal = 0;
    var contentSum = 0;
    var contentWeightTotal = 0;

    for (var i = 0; i < transcriptTokens.length; i += 1) {
      transcriptWeightTotal += tokenWeight(transcriptTokens[i]);
    }
    for (var j = 0; j < candidateTokens.length; j += 1) {
      phraseWeightTotal += tokenWeight(candidateTokens[j]);
    }

    for (var k = 0; k < transcriptTokens.length; k += 1) {
      var t = transcriptTokens[k];
      var best = bestTokenMatch(t, candidateTokens);
      var tw = tokenWeight(t);
      if (best.score > 0) {
        weightedSum += best.score * tw;
        matched.push({
          transcriptToken: t,
          phraseToken: best.match,
          similarity: round(best.score),
          kind: best.kind,
          weight: round(tw)
        });
        if (best.kind === "exact") exact += 1;
        else partial += 1;
        if (tw >= 0.5) {
          contentSum += best.score * tw;
          contentWeightTotal += tw;
        }
      } else if (tw >= 0.5) {
        contentWeightTotal += tw;
      }
    }

    var transcriptCoverage = transcriptWeightTotal > 0 ? weightedSum / transcriptWeightTotal : 0;
    var phraseCoverage = phraseWeightTotal > 0 ? weightedSum / phraseWeightTotal : 0;
    var score = transcriptCoverage * 0.75 + phraseCoverage * 0.25;
    var contentScore = contentWeightTotal > 0 ? contentSum / contentWeightTotal : 0;

    // If there is no meaningful content-token overlap, downweight heavily to avoid
    // false positives from function words like "I want to my...".
    if (!exactPhrase && contentWeightTotal > 0 && contentScore < 0.34) {
      score *= 0.35;
    }

    if (exactPhrase) {
      score = 1;
      contentScore = 1;
    }

    return {
      score: clamp(score),
      exact: exact,
      partial: partial,
      matched: matched,
      candidateTokens: candidateTokens,
      contentScore: clamp(contentScore)
    };
  }

  function scoreAlias(transcriptTokens, alias) {
    var aliasTokens = uniqueTokens(tokenize(alias));
    if (!aliasTokens.length || !transcriptTokens.length) {
      return { score: 0, exact: 0, partial: 0, matched: [] };
    }
    var normTranscript = transcriptTokens.join(" ");
    var normAlias = aliasTokens.join(" ");
    if (normTranscript === normAlias) {
      return {
        score: 1,
        exact: aliasTokens.length,
        partial: 0,
        matched: aliasTokens.map(function (t) {
          return { transcriptToken: t, phraseToken: t, similarity: 1, kind: "exact" };
        }),
        contentScore: 1
      };
    }

    var aliasHasContent = aliasTokens.some(function (t) { return tokenWeight(t) >= 0.5; });
    var result = scoreTextAgainstTranscript(transcriptTokens, alias);

    var aliasContainedAsTokens =
      (" " + normTranscript + " ").indexOf(" " + normAlias + " ") !== -1;
    if (aliasContainedAsTokens) {
      var coverage = aliasTokens.length / Math.max(transcriptTokens.length, aliasTokens.length);
      // Only let containment give a strong boost when the alias carries content
      // or represents a large part of the transcript.
      var containmentScore = aliasHasContent
        ? 0.55 + 0.45 * coverage
        : 0.25 + 0.35 * coverage;
      if (containmentScore > result.score) {
        result.score = containmentScore;
        result.exact = Math.max(result.exact, aliasTokens.length);
        result.matched = aliasTokens.map(function (t) {
          return { transcriptToken: t, phraseToken: t, similarity: 1, kind: "exact" };
        });
      }
    } else if (result.score > 0) {
      var reverseCoverage = result.exact + result.partial * 0.7;
      var proportional = reverseCoverage / Math.max(aliasTokens.length, transcriptTokens.length);
      result.score = Math.max(result.score, proportional);
    }

    if (!aliasHasContent && !aliasContainedAsTokens) {
      result.score *= 0.5;
    }

    return result;
  }

  function clamp(n) {
    if (n < 0) return 0;
    if (n > 1) return 1;
    return n;
  }

  function round(n) {
    return Math.round(n * 1000) / 1000;
  }

  function normalizeLang(lang) {
    return lang === "en" || lang === "te" || lang === "hi" ? lang : "en";
  }

  function buildReason(bestField, aliasHit, selectedLang) {
    var parts = [];
    if (aliasHit && aliasHit.score >= 0.75) {
      parts.push("alias match: \"" + aliasHit.alias + "\"");
    }
    if (bestField && bestField.score > 0) {
      var fieldName = bestField.lang === selectedLang ? "selected " + bestField.lang : bestField.lang;
      var detail = [];
      if (bestField.exact) detail.push(bestField.exact + " exact");
      if (bestField.partial) detail.push(bestField.partial + " partial");
      parts.push(fieldName + " overlap" + (detail.length ? " (" + detail.join(", ") + ")" : ""));
    }
    if (!parts.length) {
      parts.push("no meaningful overlap");
    }
    return parts.join("; ");
  }

  function matchPhrases(transcript, phrases, options) {
    var opts = options || {};
    var minScore = typeof opts.minScore === "number" ? opts.minScore : DEFAULT_OPTIONS.minScore;
    var maxResults = typeof opts.maxResults === "number" ? opts.maxResults : DEFAULT_OPTIONS.maxResults;
    var selectedLanguage = normalizeLang(opts.selectedLanguage);
    var selectedWeight = typeof opts.selectedLanguageWeight === "number" ? opts.selectedLanguageWeight : DEFAULT_OPTIONS.selectedLanguageWeight;
    var otherWeight = typeof opts.otherLanguageWeight === "number" ? opts.otherLanguageWeight : DEFAULT_OPTIONS.otherLanguageWeight;
    var aliasWeight = typeof opts.aliasWeight === "number" ? opts.aliasWeight : DEFAULT_OPTIONS.aliasWeight;

    var transcriptTokens = uniqueTokens(tokenize(transcript));
    if (!transcriptTokens.length || !Array.isArray(phrases) || phrases.length === 0) {
      return [];
    }

    var scored = [];
    for (var i = 0; i < phrases.length; i += 1) {
      var phrase = phrases[i];
      if (!phrase || typeof phrase !== "object") continue;
      var translations = phrase.translations && typeof phrase.translations === "object" ? phrase.translations : {};

      var langScores = [];
      var langs = ["en", "te", "hi"];
      for (var l = 0; l < langs.length; l += 1) {
        var lang = langs[l];
        var text = typeof translations[lang] === "string" ? translations[lang] : "";
        var fieldResult = scoreTextAgainstTranscript(transcriptTokens, text);
        var weight = lang === selectedLanguage ? selectedWeight : otherWeight;
        langScores.push({
          lang: lang,
          rawScore: fieldResult.score,
          weightedScore: fieldResult.score * weight,
          weight: weight,
          exact: fieldResult.exact,
          partial: fieldResult.partial,
          matched: fieldResult.matched
        });
      }

      var bestField = langScores[0];
      for (var b = 1; b < langScores.length; b += 1) {
        if (langScores[b].weightedScore > bestField.weightedScore) bestField = langScores[b];
      }

      var bestAlias = { score: 0, alias: null, exact: 0, partial: 0, matched: [] };
      var aliases = Array.isArray(phrase.aliases) ? phrase.aliases : [];
      for (var a = 0; a < aliases.length; a += 1) {
        var aliasResult = scoreAlias(transcriptTokens, aliases[a]);
        if (aliasResult.score > bestAlias.score) {
          bestAlias = {
            score: aliasResult.score,
            alias: aliases[a],
            exact: aliasResult.exact,
            partial: aliasResult.partial,
            matched: aliasResult.matched
          };
        }
      }

      var aliasWeighted = bestAlias.score * aliasWeight;
      // Combine: take strongest signal, add a small secondary contribution.
      var primary = Math.max(bestField.weightedScore, aliasWeighted);
      var secondaryCandidates = [bestField.weightedScore, aliasWeighted].filter(function (v) { return v < primary; });
      var secondary = secondaryCandidates.length ? Math.max.apply(null, secondaryCandidates) : 0;
      var combined = primary + secondary * 0.15;
      combined = clamp(combined);

      var reason = buildReason(
        { lang: bestField.lang, score: bestField.rawScore, exact: bestField.exact, partial: bestField.partial },
        bestAlias.score > 0 ? bestAlias : null,
        selectedLanguage
      );

      if (combined >= minScore) {
        scored.push({
          phraseId: phrase.id,
          score: round(combined),
          reason: reason,
          match: {
            selectedLanguage: selectedLanguage,
            bestField: bestField.lang,
            bestFieldScore: round(bestField.rawScore),
            aliasScore: round(bestAlias.score),
            alias: bestAlias.alias,
            exactWordMatches: bestField.exact + (bestAlias.exact || 0),
            partialMatches: bestField.partial + (bestAlias.partial || 0)
          },
          phrase: phrase
        });
      }
    }

    scored.sort(function (x, y) {
      if (y.score !== x.score) return y.score - x.score;
      // Stable-ish tie breakers: selected-language field, then fewer tokens (more specific), then id.
      var xSelected = x.match.bestField === selectedLanguage ? 1 : 0;
      var ySelected = y.match.bestField === selectedLanguage ? 1 : 0;
      if (ySelected !== xSelected) return ySelected - xSelected;
      var xId = String(x.phraseId || "");
      var yId = String(y.phraseId || "");
      if (xId < yId) return -1;
      if (xId > yId) return 1;
      return 0;
    });

    return scored.slice(0, Math.max(0, maxResults)).map(function (item, index) {
      return {
        rank: index + 1,
        phraseId: item.phraseId,
        score: item.score,
        scoreType: "internal-ranking",
        reason: item.reason,
        match: item.match,
        phrase: item.phrase
      };
    });
  }

  return {
    DEFAULT_OPTIONS: DEFAULT_OPTIONS,
    normalizeText: normalizeText,
    tokenize: tokenize,
    matchPhrases: matchPhrases
  };
});