// CSAT & Stakeholder Feedback — Mock data for SOC satisfaction tracking

export interface CSATEntry {
  id: string;
  department: string;
  rating: number; // 1-5
  timestamp: string;
  feedback: string;
  sentiment: 'positive' | 'neutral' | 'negative';
  incidentId?: string;
  responseTimeMinutes?: number;
}

export interface CSATTrend {
  period: string;
  avgRating: number;
  totalResponses: number;
}

export const csatEntries: CSATEntry[] = [
  { id: 'cs-01', department: 'Finance', rating: 5, timestamp: '2026-02-16T09:15:00Z', feedback: 'Phishing email was quarantined within 3 minutes of my report. Excellent response.', sentiment: 'positive', incidentId: 'INC-2026-142', responseTimeMinutes: 3 },
  { id: 'cs-02', department: 'HR', rating: 2, timestamp: '2026-02-15T14:30:00Z', feedback: 'Ransomware incident caused 4 hours of downtime. No proactive warning was given to the department.', sentiment: 'negative', incidentId: 'INC-2026-138', responseTimeMinutes: 45 },
  { id: 'cs-03', department: 'IT Operations', rating: 4, timestamp: '2026-02-15T11:00:00Z', feedback: 'Good coordination on cloud misconfiguration fix. Would appreciate faster initial notification.', sentiment: 'positive', incidentId: 'INC-2026-140', responseTimeMinutes: 12 },
  { id: 'cs-04', department: 'Legal', rating: 3, timestamp: '2026-02-14T16:45:00Z', feedback: 'Incident report was thorough but arrived 2 hours after the initial incident. Need faster communication for compliance matters.', sentiment: 'neutral', incidentId: 'INC-2026-135', responseTimeMinutes: 120 },
  { id: 'cs-05', department: 'Executive', rating: 4, timestamp: '2026-02-14T10:20:00Z', feedback: 'Executive briefing on threat landscape was informative. Continue weekly updates.', sentiment: 'positive' },
  { id: 'cs-06', department: 'IT Operations', rating: 5, timestamp: '2026-02-13T08:30:00Z', feedback: 'DNS tunneling was caught and blocked before any data exfiltration. Outstanding detection.', sentiment: 'positive', incidentId: 'INC-2026-131', responseTimeMinutes: 5 },
  { id: 'cs-07', department: 'Finance', rating: 3, timestamp: '2026-02-12T13:10:00Z', feedback: 'False positive on our quarterly upload to vendor portal. Caused unnecessary alarm.', sentiment: 'neutral', incidentId: 'INC-2026-128', responseTimeMinutes: 8 },
  { id: 'cs-08', department: 'HR', rating: 4, timestamp: '2026-02-11T15:45:00Z', feedback: 'Quick account lockout response when we reported suspicious login. Good work.', sentiment: 'positive', incidentId: 'INC-2026-125', responseTimeMinutes: 2 },
  { id: 'cs-09', department: 'Executive', rating: 2, timestamp: '2026-02-10T09:00:00Z', feedback: 'Board was not informed about the data exfiltration attempt for 6 hours. Unacceptable for critical incidents.', sentiment: 'negative', incidentId: 'INC-2026-120', responseTimeMinutes: 360 },
  { id: 'cs-10', department: 'Legal', rating: 5, timestamp: '2026-02-09T11:30:00Z', feedback: 'CERT-In notification was filed well within the 6-hour window. Compliance documentation was excellent.', sentiment: 'positive', incidentId: 'INC-2026-118', responseTimeMinutes: 180 },
];

export const csatTrends: CSATTrend[] = [
  { period: 'Week 1', avgRating: 3.8, totalResponses: 12 },
  { period: 'Week 2', avgRating: 3.5, totalResponses: 15 },
  { period: 'Week 3', avgRating: 4.1, totalResponses: 11 },
  { period: 'Week 4', avgRating: 3.9, totalResponses: 14 },
  { period: 'Week 5', avgRating: 4.2, totalResponses: 18 },
  { period: 'Week 6', avgRating: 3.7, totalResponses: 10 },
];

export const departmentScores: Record<string, { avg: number; count: number }> = {
  'Finance': { avg: 4.0, count: 2 },
  'HR': { avg: 3.0, count: 2 },
  'IT Operations': { avg: 4.5, count: 2 },
  'Legal': { avg: 4.0, count: 2 },
  'Executive': { avg: 3.0, count: 2 },
};
