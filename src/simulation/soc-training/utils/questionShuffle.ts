// Seeded shuffle utility for interview question options
// Ensures correct answer position is randomized but deterministic per question

export interface ShuffledOption {
  id: string;       // display label (A, B, C, D)
  originalId: string; // original option id for answer tracking
  label: string;
  isCorrect: boolean;
}

// Simple seeded PRNG (mulberry32)
function seededRandom(seed: number): () => number {
  return () => {
    seed |= 0; seed = seed + 0x6D2B79F5 | 0;
    let t = Math.imul(seed ^ seed >>> 15, 1 | seed);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}

function hashString(str: string): number {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash |= 0;
  }
  return hash;
}

export function shuffleOptions(
  options: { id: string; label: string; isCorrect: boolean }[],
  questionId: string
): ShuffledOption[] {
  const seed = hashString(questionId);
  const rng = seededRandom(seed);
  
  // Fisher-Yates shuffle with seeded RNG
  const shuffled = [...options];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  
  const labels = ['A', 'B', 'C', 'D'];
  return shuffled.map((opt, idx) => ({
    id: labels[idx],
    originalId: opt.id,
    label: opt.label,
    isCorrect: opt.isCorrect,
  }));
}
