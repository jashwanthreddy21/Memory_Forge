import { Incident, Finding, EvidenceRecord } from '../types';

export interface GlobalSearchResults {
  incidents: Incident[];
  findings: Finding[];
  evidence: EvidenceRecord[];
  totalMatches: number;
}

function scoreMatch(query: string, primaryFields: Array<string | undefined>, secondaryFields: Array<string | undefined>): number {
  let best = 0;
  for (const field of primaryFields) {
    if (!field) continue;
    const lower = field.toLowerCase();
    if (lower === query) best = Math.max(best, 100);
    else if (lower.startsWith(query)) best = Math.max(best, 80);
    else if (lower.includes(query)) best = Math.max(best, 60);
  }
  if (best > 0) return best;

  for (const field of secondaryFields) {
    if (!field) continue;
    if (field.toLowerCase().includes(query)) {
      return 30;
    }
  }
  return 0;
}

/**
 * Filters incidents, findings, and evidence records in real-time by query string.
 */
export function searchAcrossSecurityData(
  query: string,
  data: {
    incidents: Incident[];
    findings: Finding[];
    evidence: EvidenceRecord[];
  }
): GlobalSearchResults {
  const q = query.trim().toLowerCase();
  if (!q) {
    return { incidents: [], findings: [], evidence: [], totalMatches: 0 };
  }

  const matchedIncidents = data.incidents
    .map(inc => ({
      item: inc,
      score: scoreMatch(
        q,
        [inc.id, inc.title, inc.affectedAsset],
        [
          inc.description,
          inc.category,
          inc.severity,
          inc.status,
          inc.detectionSource,
          inc.environment,
          inc.mlPrediction?.matchedArchetype,
          inc.mlPrediction?.eurepocOperationType,
          ...(inc.tags || [])
        ]
      )
    }))
    .filter(entry => entry.score > 0)
    .sort((a, b) => b.score - a.score)
    .map(entry => entry.item);

  const matchedFindings = data.findings
    .map(fnd => ({
      item: fnd,
      score: scoreMatch(
        q,
        [fnd.id, fnd.title, fnd.incidentId],
        [fnd.rootCause, fnd.securityControl, fnd.severity, fnd.status]
      )
    }))
    .filter(entry => entry.score > 0)
    .sort((a, b) => b.score - a.score)
    .map(entry => entry.item);

  const matchedEvidence = data.evidence
    .map(evd => ({
      item: evd,
      score: scoreMatch(
        q,
        [evd.id, evd.title, evd.relatedIncidentId, evd.sha256Hash],
        [evd.description, evd.source, evd.type, evd.relatedControl, evd.status]
      )
    }))
    .filter(entry => entry.score > 0)
    .sort((a, b) => b.score - a.score)
    .map(entry => entry.item);

  return {
    incidents: matchedIncidents,
    findings: matchedFindings,
    evidence: matchedEvidence,
    totalMatches: matchedIncidents.length + matchedFindings.length + matchedEvidence.length
  };
}
