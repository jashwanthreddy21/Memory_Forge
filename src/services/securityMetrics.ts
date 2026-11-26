import { Incident } from '../types';

export type MaturityTier = 'OPTIMIZED' | 'MANAGED' | 'DEVELOPING' | 'REACTIVE';

export interface SecurityMaturityMetrics {
  /** Percentage score from 0 to 100 derived from remediated vs. open incidents */
  score: number;
  remediatedCount: number;
  openCount: number;
  totalCount: number;
  /** Ratio of remediated incidents to open incidents */
  ratio: number;
  tier: MaturityTier;
}

/**
 * Calculates a dynamic Organizational Security Maturity Score (0-100%)
 * based on the ratio of remediated incidents (RESOLVED / CLOSED) versus open ones.
 */
export function calculateOrganizationalSecurityMaturityScore(
  incidents: Incident[]
): SecurityMaturityMetrics {
  if (!incidents || incidents.length === 0) {
    return {
      score: 0,
      remediatedCount: 0,
      openCount: 0,
      totalCount: 0,
      ratio: 0,
      tier: 'REACTIVE'
    };
  }

  let remediatedCount = 0;
  let openCount = 0;

  for (const inc of incidents) {
    if (inc.status === 'RESOLVED' || inc.status === 'CLOSED') {
      remediatedCount++;
    } else {
      openCount++;
    }
  }

  const totalCount = remediatedCount + openCount;
  const ratio = openCount === 0 ? remediatedCount : Number((remediatedCount / openCount).toFixed(2));

  // Convert remediated-to-open ratio into a bounded 0-100% maturity percentage:
  // R / (R + O) == (R / O) / (1 + R / O)
  const score =
    totalCount === 0
      ? 0
      : Math.max(0, Math.min(100, Math.round((remediatedCount / totalCount) * 100)));

  const tier: MaturityTier =
    score >= 85
      ? 'OPTIMIZED'
      : score >= 65
      ? 'MANAGED'
      : score >= 40
      ? 'DEVELOPING'
      : 'REACTIVE';

  return {
    score,
    remediatedCount,
    openCount,
    totalCount,
    ratio,
    tier
  };
}
