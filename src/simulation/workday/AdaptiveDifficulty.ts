// SHADOWXLAB - Adaptive Difficulty Engine
// Adjusts scenario parameters based on past performance

import { ScoreBreakdown } from './ConsequenceEngine';
import { PressureMessage } from './components/PressureSystem';

export interface DifficultyModifiers {
  noiseMultiplier: number;       // 1.0 = normal, 1.5 = 50% more routine items
  decisionTimeMultiplier: number; // 1.0 = normal, 0.7 = 30% less time
  extraPressureMessages: PressureMessage[];
  phaseAcceleration: number;     // seconds to subtract from phase transitions
  label: 'Standard' | 'Elevated' | 'Expert';
}

export const getAdaptiveDifficulty = (
  previousScores: ScoreBreakdown[]
): DifficultyModifiers => {
  if (previousScores.length === 0) {
    return {
      noiseMultiplier: 1.0,
      decisionTimeMultiplier: 1.0,
      extraPressureMessages: [],
      phaseAcceleration: 0,
      label: 'Standard',
    };
  }

  const avgScore = previousScores.reduce((sum, s) => sum + s.totalScore, 0) / previousScores.length;
  const bestGrade = previousScores.some(s => s.grade === 'A');
  const consecutiveHigh = previousScores.length >= 2 && previousScores.slice(-2).every(s => s.totalScore >= 70);

  if (bestGrade && consecutiveHigh) {
    return {
      noiseMultiplier: 1.8,
      decisionTimeMultiplier: 0.6,
      extraPressureMessages: getExpertPressure(),
      phaseAcceleration: 10,
      label: 'Expert',
    };
  }

  if (avgScore >= 70) {
    return {
      noiseMultiplier: 1.4,
      decisionTimeMultiplier: 0.8,
      extraPressureMessages: getElevatedPressure(),
      phaseAcceleration: 5,
      label: 'Elevated',
    };
  }

  return {
    noiseMultiplier: 1.0,
    decisionTimeMultiplier: 1.0,
    extraPressureMessages: [],
    phaseAcceleration: 0,
    label: 'Standard',
  };
};

const getElevatedPressure = (): PressureMessage[] => [
  {
    id: 'adp-1', type: 'executive_demand', from: 'CEO Office',
    title: 'Board visibility',
    message: 'The board has been briefed that our security posture is strong. Any incident that reaches the press will be on your team. Act accordingly.',
    urgency: 'critical', timestamp: 50, requiresAcknowledge: true, distractionLevel: 5,
  },
  {
    id: 'adp-2', type: 'colleague_ping', from: 'Legal',
    title: 'Compliance reminder',
    message: 'CERT-In reporting window is 6 hours. If this is real, the clock started when you first saw evidence. Document everything.',
    urgency: 'high', timestamp: 90, requiresAcknowledge: false, distractionLevel: 3,
  },
];

const getExpertPressure = (): PressureMessage[] => [
  ...getElevatedPressure(),
  {
    id: 'adp-3', type: 'war_room', from: 'CISO',
    title: 'Parallel incident',
    message: 'We have a concurrent DDoS attempt on the customer portal. SOC L2 is handling it but resources are split. You are on your own for this one.',
    urgency: 'critical', timestamp: 30, requiresAcknowledge: true, distractionLevel: 5,
  },
  {
    id: 'adp-4', type: 'manager_message', from: 'SOC Manager',
    title: 'Conflicting intel',
    message: 'Threat intel feed says CloudMatrix domain is clean. But our internal logs disagree. Trust your own analysis. Or don\'t. Your call.',
    urgency: 'high', timestamp: 70, requiresAcknowledge: true, distractionLevel: 4,
  },
];
