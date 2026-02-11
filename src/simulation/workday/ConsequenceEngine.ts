// SHADOWXLAB - Consequence & Scoring Engine
// Analyzes player decisions, generates scores, and produces work artifacts

import { WorkdayState, WorkdayScenario, DecisionPoint } from './types';

export interface ScoreBreakdown {
  detectionScore: number;      // 0-30: Did they spot anomalies?
  decisionScore: number;       // 0-30: Were decisions correct?
  timelinessScore: number;     // 0-20: How fast did they act?
  thoroughnessScore: number;   // 0-20: Did they check everything?
  totalScore: number;
  grade: 'A' | 'B' | 'C' | 'D' | 'F';
  analystRating: string;
}

export interface IncidentReport {
  reportId: string;
  title: string;
  severity: 'Critical' | 'High' | 'Medium' | 'Low';
  timeline: { time: string; event: string; attribution: 'analyst' | 'system' | 'attacker' }[];
  summary: string;
  rootCause: string;
  impact: string;
  lessonsLearned: string[];
  recommendations: string[];
}

export interface BoardSummary {
  headline: string;
  financialImpact: string;
  reputationalRisk: string;
  regulatoryExposure: string;
  responseGrade: string;
  keyDecisions: { decision: string; outcome: string; impact: string }[];
  executiveSummary: string;
}

export const calculateScore = (
  state: WorkdayState,
  scenario: WorkdayScenario
): ScoreBreakdown => {
  const anomalousItems = scenario.timeline.filter(e => e.isAnomalous);
  const totalAnomalies = anomalousItems.length;
  const detectedCount = state.detectedAnomalies.length;

  // Detection: how many anomalies were flagged
  const detectionScore = totalAnomalies > 0
    ? Math.round((detectedCount / totalAnomalies) * 30)
    : 30;

  // Decision quality
  const correctDecisions = state.decisionsLog.filter(d => d.outcome === 'correct').length;
  const totalDecisions = state.decisionsLog.length;
  const expectedDecisions = scenario.decisionPoints.length;
  const decisionScore = expectedDecisions > 0
    ? Math.round((correctDecisions / expectedDecisions) * 30)
    : 0;

  // Timeliness: how quickly first anomaly was detected relative to expected window
  const firstDetectionTime = state.decisionsLog.length > 0
    ? state.decisionsLog[0].timestamp
    : state.elapsedSeconds;
  const expectedWindow = scenario.expectedDetectionWindow;
  const timelinessScore = firstDetectionTime <= expectedWindow
    ? 20
    : firstDetectionTime <= expectedWindow * 1.5
    ? 14
    : firstDetectionTime <= expectedWindow * 2
    ? 8
    : 3;

  // Thoroughness: did they explore multiple views and read items?
  const readEmails = state.emails.filter(e => e.isRead).length;
  const totalEmails = state.emails.length;
  const emailReadRatio = totalEmails > 0 ? readEmails / totalEmails : 0;
  const thoroughnessScore = Math.round(emailReadRatio * 20);

  const totalScore = detectionScore + decisionScore + timelinessScore + thoroughnessScore;

  const grade: ScoreBreakdown['grade'] =
    totalScore >= 85 ? 'A' :
    totalScore >= 70 ? 'B' :
    totalScore >= 55 ? 'C' :
    totalScore >= 40 ? 'D' : 'F';

  const analystRating =
    grade === 'A' ? 'Sharp Analyst — detected and responded with precision' :
    grade === 'B' ? 'Competent Analyst — caught the key threats, room for speed' :
    grade === 'C' ? 'Developing Analyst — partial detection, decision gaps observed' :
    grade === 'D' ? 'At Risk — significant threats were missed or mishandled' :
    'Critical Gap — the attack succeeded without meaningful resistance';

  return { detectionScore, decisionScore, timelinessScore, thoroughnessScore, totalScore, grade, analystRating };
};

export const generateIncidentReport = (
  state: WorkdayState,
  scenario: WorkdayScenario,
  score: ScoreBreakdown
): IncidentReport => {
  const timeline: IncidentReport['timeline'] = [];

  // Build timeline from scenario events and player actions
  scenario.timeline
    .filter(e => e.isAnomalous)
    .forEach(event => {
      timeline.push({
        time: `T+${Math.floor(event.triggerTime / 60)}:${String(event.triggerTime % 60).padStart(2, '0')}`,
        event: event.description,
        attribution: 'attacker'
      });
    });

  state.decisionsLog.forEach(d => {
    timeline.push({
      time: `T+${Math.floor(d.timestamp / 60)}:${String(d.timestamp % 60).padStart(2, '0')}`,
      event: `${d.action} — ${d.outcome === 'correct' ? 'Correct response' : 'Incorrect response'}`,
      attribution: 'analyst'
    });
  });

  timeline.sort((a, b) => a.time.localeCompare(b.time));

  const detected = state.detectedAnomalies.length > 0;
  const consequence = scenario.consequences[0];

  return {
    reportId: `IR-${Date.now().toString(36).toUpperCase()}`,
    title: `Incident Report: ${scenario.title}`,
    severity: score.totalScore < 50 ? 'Critical' : score.totalScore < 70 ? 'High' : 'Medium',
    timeline,
    summary: detected
      ? `The analyst detected anomalous activity during routine operations. ${state.detectedAnomalies.length} indicator(s) were flagged. Response was ${score.grade === 'A' ? 'swift and decisive' : 'delayed but eventually effective'}.`
      : `The threat progressed through the environment without detection by the on-shift analyst. ${consequence?.businessImpact || 'Significant business impact resulted.'}`,
    rootCause: scenario.description,
    impact: consequence?.businessImpact || 'Business impact assessment pending.',
    lessonsLearned: [
      score.detectionScore < 20 ? 'Improve cross-system correlation — anomalies appeared in multiple channels simultaneously.' : 'Anomaly detection was effective across available data sources.',
      score.timelinessScore < 12 ? 'Detection time exceeded the expected window. Prioritize anomaly triage during initial workday scan.' : 'Timeliness was within acceptable bounds.',
      score.decisionScore < 20 ? 'Decision accuracy needs improvement. Review escalation vs. containment criteria.' : 'Decisions were aligned with incident response procedures.',
      score.thoroughnessScore < 12 ? 'Not all available evidence was reviewed. Incomplete analysis increases false negative risk.' : 'Evidence review was thorough.',
    ],
    recommendations: [
      'Conduct cross-channel correlation training for inbox, tickets, and approval workflows.',
      'Implement automated red-flag detection for vendor payment anomalies.',
      'Review escalation thresholds for domain mismatch indicators.',
    ]
  };
};

export const generateBoardSummary = (
  state: WorkdayState,
  scenario: WorkdayScenario,
  score: ScoreBreakdown
): BoardSummary => {
  const detected = state.detectedAnomalies.length > 0;
  const correctDecisions = state.decisionsLog.filter(d => d.outcome === 'correct').length;
  const consequence = scenario.consequences[0];

  const keyDecisions = state.decisionsLog.map(d => {
    const dp = scenario.decisionPoints.find(p => p.id === d.action || p.triggerValue === d.itemId);
    const option = dp?.options.find(o => o.id === d.action);
    return {
      decision: option?.label || d.action,
      outcome: d.outcome === 'correct' ? 'Appropriate' : 'Inappropriate',
      impact: option?.consequence || 'Impact under review'
    };
  });

  return {
    headline: detected
      ? `Security Incident ${score.grade === 'A' ? 'Contained' : 'Detected'} — ${scenario.title}`
      : `Security Breach — ${scenario.title} — Analyst Response Failure`,
    financialImpact: detected
      ? 'Potential loss averted through analyst intervention.'
      : consequence?.businessImpact || '₹4.87L+ in direct financial loss. Additional indirect costs under assessment.',
    reputationalRisk: detected
      ? 'Minimal — incident contained before external exposure.'
      : 'High — vendor trust compromised, potential regulatory reporting required.',
    regulatoryExposure: score.totalScore >= 70
      ? 'Low — CERT-In reporting not required for contained incidents.'
      : 'Medium — incident may trigger CERT-In 6-hour reporting window under IT Rules 2022.',
    responseGrade: `${score.grade} (${score.totalScore}/100)`,
    keyDecisions,
    executiveSummary: detected
      ? `During routine operations on ${new Date().toLocaleDateString('en-IN')}, the SOC analyst identified anomalous indicators within ${Math.floor(state.elapsedSeconds / 60)} minutes of shift start. The threat was ${score.grade === 'A' ? 'neutralized before any business impact' : 'escalated after initial detection, with limited impact'}. ${correctDecisions} of ${state.decisionsLog.length} critical decisions were handled correctly.`
      : `A security incident progressed undetected during the analyst's shift on ${new Date().toLocaleDateString('en-IN')}. The threat exploited routine operational workflows and bypassed manual review. Post-incident analysis reveals ${scenario.decisionPoints.length} missed decision points. Immediate remediation and analyst retraining recommended.`
  };
};
