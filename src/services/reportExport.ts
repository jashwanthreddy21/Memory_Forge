import {
  Incident,
  InvestigationResult,
  Finding,
  RemediationItem,
  EvidenceRecord,
  MLImpactPrediction
} from '../types';

export interface IncidentSummaryReport {
  reportMetadata: {
    reportType: 'INCIDENT_SUMMARY_REPORT';
    schemaVersion: string;
    generatedAt: string;
    incidentId: string;
  };
  incident: {
    id: string;
    title: string;
    description: string;
    severity: Incident['severity'];
    status: Incident['status'];
    category: string;
    affectedAsset: string;
    environment: Incident['environment'];
    detectionSource: string;
    detectedAt: string;
    assignedAnalyst: string;
    memoryCommitted: boolean;
    tags: string[];
    initialEvidenceNote: string;
  };
  investigation: {
    investigationId: string | null;
    confidence: number | null;
    executiveSummary: string | null;
    probableRootCause: string | null;
    securityControl: string | null;
    relatedControls: string[];
    attackFailurePath: string[];
    recalledHistoricalIncidents: Array<{
      memoryId: string;
      sourceIncidentId: string;
      title: string;
      similarity: number;
      control: string;
    }>;
    mlAssessment: MLImpactPrediction | null;
  };
  findings: {
    totalCount: number;
    openCount: number;
    resolvedCount: number;
    items: Finding[];
  };
  remediationStatus: {
    overallStatus: 'NO_TASKS' | 'VERIFIED' | 'COMPLETED' | 'IN_PROGRESS' | 'OPEN';
    totalTasks: number;
    completedOrVerifiedCount: number;
    pendingCount: number;
    completionPercentage: number;
    recommendedActions: string[];
    tasks: RemediationItem[];
  };
  attachedEvidence: {
    totalRecords: number;
    verifiedCount: number;
    pendingReviewCount: number;
    requiredEvidenceChecklist: string[];
    records: EvidenceRecord[];
  };
}

export interface IncidentSummaryReportInput {
  incident: Incident;
  investigation?: InvestigationResult | null;
  findings?: Finding[];
  remediations?: RemediationItem[];
  evidence?: EvidenceRecord[];
}

/**
 * Generates a structured JSON summary report object for a security incident,
 * including linked findings, remediation status, and attached forensic evidence.
 */
export function generateIncidentSummaryReport({
  incident,
  investigation = null,
  findings = [],
  remediations = [],
  evidence = []
}: IncidentSummaryReportInput): IncidentSummaryReport {
  const incidentFindings = findings.filter(f => f.incidentId === incident.id);
  const openFindingsCount = incidentFindings.filter(f => f.status !== 'RESOLVED').length;
  const resolvedFindingsCount = incidentFindings.filter(f => f.status === 'RESOLVED').length;

  const incidentRemediations = remediations.filter(r => r.incidentId === incident.id);
  const completedOrVerifiedCount = incidentRemediations.filter(
    r => r.status === 'COMPLETED' || r.status === 'VERIFIED'
  ).length;
  const pendingRemediationsCount = incidentRemediations.length - completedOrVerifiedCount;
  const completionPercentage =
    incidentRemediations.length > 0
      ? Math.round((completedOrVerifiedCount / incidentRemediations.length) * 100)
      : incident.status === 'RESOLVED' || incident.status === 'CLOSED'
      ? 100
      : 0;

  let overallRemediationStatus: IncidentSummaryReport['remediationStatus']['overallStatus'] = 'NO_TASKS';
  if (incidentRemediations.length > 0) {
    if (incidentRemediations.every(r => r.status === 'VERIFIED')) {
      overallRemediationStatus = 'VERIFIED';
    } else if (incidentRemediations.every(r => r.status === 'COMPLETED' || r.status === 'VERIFIED')) {
      overallRemediationStatus = 'COMPLETED';
    } else if (incidentRemediations.some(r => r.status === 'IN_PROGRESS' || r.status === 'COMPLETED' || r.status === 'VERIFIED')) {
      overallRemediationStatus = 'IN_PROGRESS';
    } else {
      overallRemediationStatus = 'OPEN';
    }
  }

  const attachedEvidenceRecords = evidence.filter(e => e.relatedIncidentId === incident.id);
  const verifiedEvidenceCount = attachedEvidenceRecords.filter(e => e.status === 'VERIFIED').length;
  const pendingReviewEvidenceCount = attachedEvidenceRecords.length - verifiedEvidenceCount;

  return {
    reportMetadata: {
      reportType: 'INCIDENT_SUMMARY_REPORT',
      schemaVersion: '1.0',
      generatedAt: new Date().toISOString(),
      incidentId: incident.id
    },
    incident: {
      id: incident.id,
      title: incident.title,
      description: incident.description,
      severity: incident.severity,
      status: incident.status,
      category: incident.category,
      affectedAsset: incident.affectedAsset,
      environment: incident.environment,
      detectionSource: incident.detectionSource,
      detectedAt: incident.detectedAt,
      assignedAnalyst: incident.assignedAnalyst,
      memoryCommitted: Boolean(incident.memoryCommitted),
      tags: incident.tags || [],
      initialEvidenceNote: incident.evidence
    },
    investigation: {
      investigationId: investigation?.id || incident.investigationId || null,
      confidence: investigation?.confidence ?? null,
      executiveSummary: investigation?.executiveSummary ?? null,
      probableRootCause: investigation?.probableRootCause ?? null,
      securityControl: investigation?.securityControl ?? null,
      relatedControls: investigation?.relatedControls ?? [],
      attackFailurePath: investigation?.attackFailurePath ?? [],
      recalledHistoricalIncidents: (investigation?.similarHistoricalIncidents || []).map(m => ({
        memoryId: m.memoryId,
        sourceIncidentId: m.sourceIncidentId,
        title: m.title,
        similarity: m.similarity,
        control: m.control
      })),
      mlAssessment: investigation?.mlPrediction || incident.mlPrediction || null
    },
    findings: {
      totalCount: incidentFindings.length,
      openCount: openFindingsCount,
      resolvedCount: resolvedFindingsCount,
      items: incidentFindings
    },
    remediationStatus: {
      overallStatus: overallRemediationStatus,
      totalTasks: incidentRemediations.length,
      completedOrVerifiedCount,
      pendingCount: pendingRemediationsCount,
      completionPercentage,
      recommendedActions: investigation?.recommendedRemediation || [],
      tasks: incidentRemediations
    },
    attachedEvidence: {
      totalRecords: attachedEvidenceRecords.length,
      verifiedCount: verifiedEvidenceCount,
      pendingReviewCount: pendingReviewEvidenceCount,
      requiredEvidenceChecklist: investigation?.evidenceRequirements || [],
      records: attachedEvidenceRecords
    }
  };
}

/**
 * Generates and triggers a browser JSON file download for an incident summary report.
 */
export function downloadIncidentSummaryReport(
  input: IncidentSummaryReportInput
): IncidentSummaryReport {
  const report = generateIncidentSummaryReport(input);
  const jsonContent = JSON.stringify(report, null, 2);
  const blob = new Blob([jsonContent], { type: 'application/json;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  const dateStr = new Date().toISOString().split('T')[0];
  const safeId = input.incident.id.replace(/[^a-zA-Z0-9_-]/g, '_');

  link.href = url;
  link.setAttribute('download', `${safeId}-summary-report-${dateStr}.json`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);

  return report;
}
