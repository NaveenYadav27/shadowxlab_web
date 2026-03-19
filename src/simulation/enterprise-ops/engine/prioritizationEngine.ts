// Prioritization Engine — Calculates risk score with full explainability
// Inputs: CVSS, Asset Criticality, Exposure
// Output: Score + human-readable reasoning

import { PrioritizationBreakdown } from '@eops/types/vulnerable-item';

const CVSS_WEIGHT = 0.45;
const CRITICALITY_WEIGHT = 0.35;
const EXPOSURE_WEIGHT = 0.20;

const criticalityScores: Record<string, number> = {
  critical: 10,
  high: 7.5,
  medium: 5,
  low: 2.5,
};

const exposureScores: Record<string, number> = {
  internet: 10,
  internal: 5,
  isolated: 2,
};

export function calculatePriority(
  cvssScore: number,
  assetCriticality: string,
  exposure: string,
): PrioritizationBreakdown {
  const cvssNorm = Math.min(cvssScore, 10);
  const critScore = criticalityScores[assetCriticality] ?? 5;
  const expScore = exposureScores[exposure] ?? 5;

  const cvssContrib = cvssNorm * CVSS_WEIGHT;
  const critContrib = critScore * CRITICALITY_WEIGHT;
  const expContrib = expScore * EXPOSURE_WEIGHT;

  const finalScore = +(cvssContrib + critContrib + expContrib).toFixed(1);

  const reasons: string[] = [];

  // CVSS reasoning
  if (cvssNorm >= 9) reasons.push(`CVSS ${cvssNorm} → Exploitable RCE/Auth Bypass — immediate threat`);
  else if (cvssNorm >= 7) reasons.push(`CVSS ${cvssNorm} → High-severity exploit vector — patching required within SLA`);
  else if (cvssNorm >= 4) reasons.push(`CVSS ${cvssNorm} → Moderate risk — schedule for next patch cycle`);
  else reasons.push(`CVSS ${cvssNorm} → Low severity — track in backlog`);

  // Criticality reasoning
  if (assetCriticality === 'critical') reasons.push(`Asset is CRITICAL to business operations — outage directly impacts revenue`);
  else if (assetCriticality === 'high') reasons.push(`Asset supports key business service — degradation affects SLAs`);
  else reasons.push(`Asset criticality: ${assetCriticality} — limited blast radius`);

  // Exposure reasoning
  if (exposure === 'internet') reasons.push(`Internet-exposed — attackable from external networks without VPN`);
  else if (exposure === 'internal') reasons.push(`Internal network — requires lateral movement or compromised insider`);
  else reasons.push(`Isolated network segment — compensating controls reduce exposure`);

  // Combined assessment
  if (finalScore >= 8) reasons.push(`⚠ Combined risk is CRITICAL — prioritize above all other remediation`);
  else if (finalScore >= 6) reasons.push(`Combined risk is HIGH — schedule within current sprint`);

  return {
    cvssWeight: CVSS_WEIGHT,
    cvssContribution: +cvssContrib.toFixed(2),
    criticalityWeight: CRITICALITY_WEIGHT,
    criticalityContribution: +critContrib.toFixed(2),
    exposureWeight: EXPOSURE_WEIGHT,
    exposureContribution: +expContrib.toFixed(2),
    finalScore,
    reasons,
  };
}

export function scoreToPriority(score: number): 'Critical' | 'High' | 'Medium' | 'Low' {
  if (score >= 8) return 'Critical';
  if (score >= 6) return 'High';
  if (score >= 4) return 'Medium';
  return 'Low';
}
