// Candidate words for deletion, each scored on four invented axes (0-10).
// sound: how funny the word feels in the mouth the instant you hear it.
// gap: how absurd the hole it leaves in everyday language would be.
// known: how instantly an ordinary reader recognises the word.
// fresh: how unlikely the rest of the field is to pick this exact word.
export interface WordCandidate {
  word: string;
  sound: number;
  gap: number;
  known: number;
  fresh: number;
}

export const CANDIDATES: WordCandidate[] = [
  { word: "moist", sound: 10, gap: 8, known: 10, fresh: 4 },
  { word: "phlegm", sound: 9, gap: 6, known: 9, fresh: 7 },
  { word: "homework", sound: 4, gap: 9, known: 10, fresh: 2 },
  { word: "monday", sound: 3, gap: 9, known: 10, fresh: 3 },
  { word: "squelch", sound: 9, gap: 5, known: 7, fresh: 8 },
  { word: "ointment", sound: 8, gap: 5, known: 8, fresh: 8 },
  { word: "queue", sound: 6, gap: 7, known: 10, fresh: 7 },
  { word: "colonel", sound: 7, gap: 6, known: 9, fresh: 8 },
  { word: "kerfuffle", sound: 8, gap: 4, known: 6, fresh: 8 },
  { word: "damp", sound: 6, gap: 5, known: 10, fresh: 6 },
];
