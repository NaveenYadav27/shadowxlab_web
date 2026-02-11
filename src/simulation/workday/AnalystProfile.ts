// SHADOWXLAB - Cross-Scenario Analyst Profile
// Persistent profile tracking decisions, strengths, and readiness across all scenarios

import { ScoreBreakdown } from './ConsequenceEngine';

export interface ScenarioResult {
  scenarioId: string;
  scenarioTitle: string;
  score: ScoreBreakdown;
  completedAt: string;
  decisionsCorrect: number;
  decisionsTotal: number;
  anomaliesDetected: number;
  timeElapsed: number;
}

export interface AnalystStrength {
  area: string;
  rating: 'strong' | 'developing' | 'weak';
  evidence: string;
}

export interface AnalystProfile {
  totalScenariosCompleted: number;
  averageScore: number;
  overallGrade: ScoreBreakdown['grade'];
  readinessScore: number; // 0-100
  readinessLevel: 'Not Ready' | 'Foundation' | 'Developing' | 'Competent' | 'Job Ready';
  strengths: AnalystStrength[];
  improvementAreas: string[];
  scenarioResults: ScenarioResult[];
  careerInsight: string;
}

const STORAGE_KEY = 'shadowxlab_analyst_profile';

export const loadScenarioResults = (): ScenarioResult[] => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
};

export const saveScenarioResult = (result: ScenarioResult): void => {
  const existing = loadScenarioResults();
  // Replace if same scenario exists, otherwise append
  const idx = existing.findIndex(r => r.scenarioId === result.scenarioId);
  if (idx >= 0) {
    existing[idx] = result;
  } else {
    existing.push(result);
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(existing));
};

export const generateAnalystProfile = (results: ScenarioResult[]): AnalystProfile => {
  if (results.length === 0) {
    return {
      totalScenariosCompleted: 0,
      averageScore: 0,
      overallGrade: 'F',
      readinessScore: 0,
      readinessLevel: 'Not Ready',
      strengths: [],
      improvementAreas: ['Complete at least one scenario to generate your profile.'],
      scenarioResults: [],
      careerInsight: 'Begin your first scenario to start building your analyst profile.',
    };
  }

  const avgScore = Math.round(results.reduce((s, r) => s + r.score.totalScore, 0) / results.length);
  const avgDetection = results.reduce((s, r) => s + r.score.detectionScore, 0) / results.length;
  const avgDecision = results.reduce((s, r) => s + r.score.decisionScore, 0) / results.length;
  const avgTimeliness = results.reduce((s, r) => s + r.score.timelinessScore, 0) / results.length;
  const avgThoroughness = results.reduce((s, r) => s + r.score.thoroughnessScore, 0) / results.length;

  const overallGrade: ScoreBreakdown['grade'] =
    avgScore >= 85 ? 'A' : avgScore >= 70 ? 'B' : avgScore >= 55 ? 'C' : avgScore >= 40 ? 'D' : 'F';

  // Readiness factors in scenario count + score
  const completionBonus = Math.min(results.length * 10, 30);
  const readinessScore = Math.min(100, Math.round(avgScore * 0.7 + completionBonus));
  const readinessLevel: AnalystProfile['readinessLevel'] =
    readinessScore >= 85 ? 'Job Ready' :
    readinessScore >= 70 ? 'Competent' :
    readinessScore >= 50 ? 'Developing' :
    readinessScore >= 25 ? 'Foundation' : 'Not Ready';

  // Strengths analysis
  const strengths: AnalystStrength[] = [
    {
      area: 'Anomaly Detection',
      rating: avgDetection >= 22 ? 'strong' : avgDetection >= 15 ? 'developing' : 'weak',
      evidence: avgDetection >= 22
        ? 'Consistently identifies threats across email, ticket, and approval channels.'
        : avgDetection >= 15
        ? 'Detects some anomalies but misses cross-channel correlation opportunities.'
        : 'Significant gaps in identifying anomalous patterns within routine operations.',
    },
    {
      area: 'Decision Quality',
      rating: avgDecision >= 22 ? 'strong' : avgDecision >= 15 ? 'developing' : 'weak',
      evidence: avgDecision >= 22
        ? 'Makes evidence-based decisions under pressure. Resists authority bias.'
        : avgDecision >= 15
        ? 'Generally sound decisions but susceptible to pressure from authority figures.'
        : 'Decisions are reactive rather than evidence-driven. Needs structured escalation training.',
    },
    {
      area: 'Response Speed',
      rating: avgTimeliness >= 15 ? 'strong' : avgTimeliness >= 10 ? 'developing' : 'weak',
      evidence: avgTimeliness >= 15
        ? 'First detection within expected window. Strong initial triage instincts.'
        : avgTimeliness >= 10
        ? 'Detection is delayed but eventually effective. Needs faster initial scan patterns.'
        : 'Slow to recognize threats. Routine tasks consume attention before anomalies are noticed.',
    },
    {
      area: 'Evidence Review',
      rating: avgThoroughness >= 15 ? 'strong' : avgThoroughness >= 10 ? 'developing' : 'weak',
      evidence: avgThoroughness >= 15
        ? 'Reviews all available evidence before making decisions. Thorough analyst.'
        : avgThoroughness >= 10
        ? 'Partial evidence review. Some items are skipped, increasing false negative risk.'
        : 'Incomplete evidence review is a consistent pattern. Train on systematic triage workflows.',
    },
  ];

  const improvementAreas: string[] = [];
  if (avgDetection < 20) improvementAreas.push('Cross-channel anomaly correlation — practice connecting indicators across inbox, tickets, and approvals.');
  if (avgDecision < 20) improvementAreas.push('Decision-making under pressure — practice separating evidence from authority influence.');
  if (avgTimeliness < 12) improvementAreas.push('Initial triage speed — develop a systematic "first 5 minutes" scan pattern.');
  if (avgThoroughness < 12) improvementAreas.push('Evidence completeness — read all available items before flagging or escalating.');
  if (results.length < 3) improvementAreas.push('Complete all 3 scenarios for a comprehensive analyst assessment.');

  const careerInsight =
    readinessLevel === 'Job Ready'
      ? 'You demonstrate the analytical judgment, speed, and thoroughness expected of a SOC L1 analyst. You resist authority pressure and make evidence-based decisions. Continue with advanced scenarios to maintain your edge.'
      : readinessLevel === 'Competent'
      ? 'You show solid fundamentals with room for refinement. Focus on the specific improvement areas identified. Real SOC environments will test these exact skills daily.'
      : readinessLevel === 'Developing'
      ? 'You are building the right instincts but need more practice with cross-system correlation and pressure management. Replay scenarios with different strategies.'
      : 'Enterprise threat detection requires systematic evidence review and resistance to social pressure. Focus on the fundamentals: read everything, correlate across channels, decide based on evidence.';

  return {
    totalScenariosCompleted: results.length,
    averageScore: avgScore,
    overallGrade,
    readinessScore,
    readinessLevel,
    strengths,
    improvementAreas,
    scenarioResults: results,
    careerInsight,
  };
};
