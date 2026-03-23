// ShadowXLab Interview Ecology — Adaptive Skill Tracker

import { QuestionCategory, UserLevel } from '../data/questionBank';

export interface SkillProfile {
  level: UserLevel;
  scores: Record<QuestionCategory, number>;  // 0-100
  confidence: number;       // 0-100
  communication: number;    // 0-100
  totalQuestions: number;
  correctStreak: number;
  answeredIds: string[];
  weakAreas: QuestionCategory[];
  readiness: number;        // 0-100
  levelProgress: number;    // 0-100 toward next level
}

const STORAGE_KEY = 'sxl-interview-ecology-profile';

const defaultProfile: SkillProfile = {
  level: 'L1',
  scores: { SOC: 0, Networking: 0, Blockchain: 0, HR: 0 },
  confidence: 0,
  communication: 0,
  totalQuestions: 0,
  correctStreak: 0,
  answeredIds: [],
  weakAreas: [],
  readiness: 0,
  levelProgress: 0,
};

export const loadProfile = (): SkillProfile => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) return JSON.parse(stored);
  } catch {}
  return { ...defaultProfile };
};

export const saveProfile = (profile: SkillProfile): void => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
};

export const updateSkill = (
  profile: SkillProfile,
  category: QuestionCategory,
  score: number,
  questionId: string,
  communicationScore: number
): SkillProfile => {
  const updated = { ...profile };
  
  // Update category score with weighted moving average
  const oldScore = updated.scores[category];
  updated.scores[category] = Math.round(oldScore * 0.6 + score * 0.4);
  
  // Update communication
  updated.communication = Math.round(updated.communication * 0.7 + communicationScore * 0.3);
  
  // Update confidence based on streak
  if (score >= 60) {
    updated.correctStreak++;
    updated.confidence = Math.min(100, updated.confidence + 2);
  } else {
    updated.correctStreak = 0;
    updated.confidence = Math.max(0, updated.confidence - 3);
  }
  
  // Track answered
  if (!updated.answeredIds.includes(questionId)) {
    updated.answeredIds.push(questionId);
  }
  updated.totalQuestions++;
  
  // Calculate weak areas
  const entries = Object.entries(updated.scores) as [QuestionCategory, number][];
  updated.weakAreas = entries
    .filter(([, s]) => s < 55)
    .sort((a, b) => a[1] - b[1])
    .map(([cat]) => cat);
  
  // Calculate readiness
  const avgScore = entries.reduce((s, [, v]) => s + v, 0) / entries.length;
  updated.readiness = Math.round(
    (avgScore * 0.5) + (updated.confidence * 0.2) + (updated.communication * 0.3)
  );
  
  // Level progression
  updated.levelProgress = Math.min(100, Math.round(
    (updated.readiness - getLevelThreshold(updated.level)) / 
    (getLevelThreshold(getNextLevel(updated.level)) - getLevelThreshold(updated.level)) * 100
  ));
  if (updated.levelProgress < 0) updated.levelProgress = 0;
  
  saveProfile(updated);
  return updated;
};

export const shouldUpgradeLevel = (profile: SkillProfile): boolean => {
  return profile.readiness >= getLevelThreshold(getNextLevel(profile.level)) && 
         profile.totalQuestions >= getMinQuestions(profile.level);
};

export const upgradeLevel = (profile: SkillProfile): SkillProfile => {
  const next = getNextLevel(profile.level);
  if (next === profile.level) return profile;
  const updated = { ...profile, level: next, levelProgress: 0, correctStreak: 0 };
  saveProfile(updated);
  return updated;
};

export const getWeakCategory = (profile: SkillProfile): QuestionCategory | undefined => {
  return profile.weakAreas[0];
};

const getLevelThreshold = (level: UserLevel): number => {
  const thresholds: Record<UserLevel, number> = { L1: 0, L2: 55, L3: 70, L4: 82, IR: 75 };
  return thresholds[level];
};

const getMinQuestions = (level: UserLevel): number => {
  const mins: Record<UserLevel, number> = { L1: 5, L2: 10, L3: 15, L4: 20, IR: 15 };
  return mins[level];
};

const getNextLevel = (level: UserLevel): UserLevel => {
  const order: UserLevel[] = ['L1', 'L2', 'L3', 'L4'];
  const idx = order.indexOf(level);
  return idx >= 0 && idx < order.length - 1 ? order[idx + 1] : level;
};

export const resetProfile = (): SkillProfile => {
  const fresh = { ...defaultProfile, scores: { ...defaultProfile.scores } };
  saveProfile(fresh);
  // Clear all related interview ecology data
  localStorage.removeItem('sxl-interview-answer-memory');
  localStorage.removeItem('sxl-stage-interview-progress');
  return fresh;
};
