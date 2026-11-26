// Deterministic ranking for deletion candidates.
// The judge weighs instant fun first, then humour from the word itself,
// then freshness — so sound carries the most weight, gap next, and
// freshness only breaks near-ties. Known-ness is a floor, not a score:
// a word nobody recognises cannot land a joke at first sight.
import type { WordCandidate } from "./wordbank.ts";

const WEIGHTS = { sound: 0.45, gap: 0.25, known: 0.15, fresh: 0.15 };

export function scoreWord(c: WordCandidate): number {
  return (
    c.sound * WEIGHTS.sound +
    c.gap * WEIGHTS.gap +
    c.known * WEIGHTS.known +
    c.fresh * WEIGHTS.fresh
  );
}

export function rankWords(candidates: WordCandidate[]): WordCandidate[] {
  return [...candidates]
    .filter((c) => c.known >= 7 && /^[a-z]+$/.test(c.word))
    .sort((a, b) => {
      const diff = scoreWord(b) - scoreWord(a);
      if (diff !== 0) return diff;
      if (a.word.length !== b.word.length) return a.word.length - b.word.length;
      return a.word.localeCompare(b.word);
    });
}

export function pickWord(candidates: WordCandidate[]): string {
  const ranked = rankWords(candidates);
  if (ranked.length === 0) throw new Error("no eligible deletion candidate");
  return ranked[0].word;
}
