// ShadowXLab Interview Ecology — Rule-Based Evaluation Engine

export interface EvaluationResult {
  clarity: number;        // 0-100
  technicalAccuracy: number; // 0-100
  actionability: number;  // 0-100
  totalScore: number;     // 0-100
  matchedKeywords: string[];
  missingKeywords: string[];
  feedback: string;
  grade: 'Excellent' | 'Good' | 'Needs Improvement' | 'Weak';
}

export const evaluateAnswer = (
  userAnswer: string,
  keywords: string[],
  idealAnswer: string,
  strictness: number = 1.0 // 0.5 = lenient (L1), 1.5 = strict (L4)
): EvaluationResult => {
  const normalizedAnswer = userAnswer.toLowerCase().trim();
  const words = normalizedAnswer.split(/\s+/);
  const wordCount = words.length;

  // Keyword matching
  const matchedKeywords = keywords.filter(kw => normalizedAnswer.includes(kw.toLowerCase()));
  const missingKeywords = keywords.filter(kw => !normalizedAnswer.includes(kw.toLowerCase()));
  const keywordRatio = keywords.length > 0 ? matchedKeywords.length / keywords.length : 0;

  // Technical accuracy: weighted keyword match
  const technicalAccuracy = Math.min(100, Math.round(keywordRatio * 100 * strictness));

  // Clarity: based on answer structure and length
  let clarity = 50;
  if (wordCount >= 20 && wordCount <= 200) clarity += 20; // good length
  else if (wordCount < 10) clarity -= 20; // too short
  else if (wordCount > 300) clarity -= 10; // too verbose
  
  // Check for structured thinking indicators
  const structureIndicators = ['first', 'second', 'then', 'next', 'finally', 'because', 'therefore', 'specifically'];
  const structureMatches = structureIndicators.filter(s => normalizedAnswer.includes(s));
  clarity += Math.min(30, structureMatches.length * 10);
  clarity = Math.max(0, Math.min(100, clarity));

  // Actionability: does the answer describe concrete steps?
  let actionability = 30;
  const actionWords = ['check', 'verify', 'block', 'isolate', 'disable', 'escalate', 'monitor', 'investigate', 'analyze', 'review', 'implement', 'deploy', 'configure', 'contain', 'notify', 'document'];
  const actionMatches = actionWords.filter(a => normalizedAnswer.includes(a));
  actionability += Math.min(50, actionMatches.length * 10);
  
  // Bonus for specific examples
  if (normalizedAnswer.match(/\b(for example|e\.g\.|such as|like|specifically)\b/)) actionability += 10;
  actionability = Math.max(0, Math.min(100, actionability));

  // Total score
  const totalScore = Math.round(
    (technicalAccuracy * 0.45) + 
    (clarity * 0.25) + 
    (actionability * 0.30)
  );

  // Grade
  let grade: EvaluationResult['grade'];
  if (totalScore >= 80) grade = 'Excellent';
  else if (totalScore >= 60) grade = 'Good';
  else if (totalScore >= 40) grade = 'Needs Improvement';
  else grade = 'Weak';

  // Feedback
  let feedback = '';
  if (missingKeywords.length > 0 && missingKeywords.length <= 3) {
    feedback = `Consider addressing: ${missingKeywords.join(', ')}.`;
  } else if (missingKeywords.length > 3) {
    feedback = `Your answer is missing several key concepts. Review the ideal answer to fill gaps.`;
  }
  if (wordCount < 10) feedback += ' Your answer is too brief. Elaborate with specific details.';
  if (actionMatches.length === 0) feedback += ' Include specific actionable steps in your response.';
  if (structureMatches.length === 0) feedback += ' Structure your answer with clear sequence (First..., Then..., Finally...).';
  if (!feedback) feedback = 'Strong answer with good coverage of key concepts.';

  return { clarity, technicalAccuracy, actionability, totalScore, matchedKeywords, missingKeywords, feedback, grade };
};
