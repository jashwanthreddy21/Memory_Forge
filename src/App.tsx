/**
 * Memory Forge - Main Application Component
 * AI Security Operations & Compliance Memory Agent
 */

import React, { useState, useEffect } from 'react';
import { Sidebar, NavItem } from './components/Sidebar';
import { Header } from './components/Header';
import { CreateIncidentModal } from './components/CreateIncidentModal';
import { DashboardView } from './views/DashboardView';
import { IncidentsView } from './views/IncidentsView';
import { InvestigationDetailView } from './views/InvestigationDetailView';
import { HindsightMemoryView } from './views/HindsightMemoryView';
import { FindingsView } from './views/FindingsView';
import { RemediationView } from './views/RemediationView';
import { EvidenceView } from './views/EvidenceView';
import { ComplianceView } from './views/ComplianceView';
import { AuditAssistantView } from './views/AuditAssistantView';
import { KnowledgeTimelineView } from './views/KnowledgeTimelineView';
import { AIAssistantView } from './views/AIAssistantView';
import { DatasetsView } from './views/DatasetsView';
import { SystemSettingsView } from './views/SystemSettingsView';
import { api } from './services/api';
import {
  SecurityAlertsService,
  SecurityAlertNotification,
  SecurityAlertSettings
} from './services/securityAlerts';
import {
  Incident,
  HindsightMemory,
  Finding,
  SecurityControl,
  RemediationItem,
  EvidenceRecord,
  TimelineEvent,
  InvestigationResult,
  RemediationStatus
} from './types';

export default function App() {
  const [activeTab, setActiveTab] = useState<NavItem>('dashboard');
  const [incidents, setIncidents] = useState<Incident[]>([]);
  const [memories, setMemories] = useState<HindsightMemory[]>([]);
  const [findings, setFindings] = useState<Finding[]>([]);
  const [recurringFindings, setRecurringFindings] = useState<any[]>([]);
  const [controls, setControls] = useState<SecurityControl[]>([]);
  const [remediations, setRemediations] = useState<RemediationItem[]>([]);
  const [evidence, setEvidence] = useState<EvidenceRecord[]>([]);
  const [timeline, setTimeline] = useState<TimelineEvent[]>([]);

  const [selectedIncidentId, setSelectedIncidentId] = useState<string>('INC-1038');
  const [currentInvestigation, setCurrentInvestigation] = useState<InvestigationResult | null>(null);

  const [isCreateModalOpen, setIsCreateModalOpen] = useState<boolean>(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);
  const [currentRole, setCurrentRole] = useState<string>('Security Analyst');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [alertSettings, setAlertSettings] = useState<SecurityAlertSettings>(() =>
    SecurityAlertsService.getSettings()
  );
  const [activeSecurityAlerts, setActiveSecurityAlerts] = useState<SecurityAlertNotification[]>([]);

  // Load initial datasets
  const loadData = async () => {
    try {
      const [
        incList,
        memList,
        fndList,
        recList,
        ctrlList,
        remList,
        evList,
        tlList
      ] = await Promise.all([
        api.getIncidents(),
        api.getMemories(),
        api.getFindings(),
        api.getRecurringFindings(),
        api.getControls(),
        api.getRemediations(),
        api.getEvidence(),
        api.getTimeline()
      ]);

      setIncidents(incList);
      setMemories(memList);
      setFindings(fndList);
      setRecurringFindings(recList);
      setControls(ctrlList);
      setRemediations(remList);
      setEvidence(evList);
      setTimeline(tlList);

      // Initialize investigation for INC-1038
      const inv = await api.investigateIncident('INC-1038');
      setCurrentInvestigation(inv);
    } catch (err) {
      console.error('Error loading data:', err);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  useEffect(() => {
    const unsubscribe = SecurityAlertsService.subscribe((alert) => {
      setActiveSecurityAlerts(prev => [alert, ...prev].slice(0, 3));
      setTimeout(() => {
        setActiveSecurityAlerts(prev => prev.filter(a => a.id !== alert.id));
      }, 7000);
    });
    return unsubscribe;
  }, []);

  const handleToggleEmailAlerts = (enabled: boolean) => {
    const updated = SecurityAlertsService.saveSettings({
      ...alertSettings,
      emailAlertsEnabled: enabled
    });
    setAlertSettings(updated);
    showToast(`Email Alerts ${enabled ? 'enabled' : 'disabled'} (${updated.recipientEmail}).`);
  };

  const handleChangeAlertRecipientEmail = (email: string) => {
    const updated = SecurityAlertsService.saveSettings({
      ...alertSettings,
      recipientEmail: email
    });
    setAlertSettings(updated);
  };

  const handleSendTestAlert = () => {
    SecurityAlertsService.processIngestedIncident(
      {
        id: 'INC-TEST',
        title: 'Simulated High-Severity Intrusion Test Alert',
        severity: 'HIGH',
        affectedAsset: 'prod-security-gateway'
      },
      alertSettings
    );
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  // Select incident for detailed investigation
  const handleSelectIncident = async (id: string) => {
    setSelectedIncidentId(id);
    setActiveTab('investigations');
    try {
      const inv = await api.investigateIncident(id);
      setCurrentInvestigation(inv);
    } catch (e) {
      console.error(e);
    }
  };

  // Create & Ingest New Incident (Saves persistently + recalls solutions + ML impact prediction)
  const handleCreateIncident = async (data: Partial<Incident>) => {
    const created = await api.createIncident(data);
    setIncidents(prev => [created, ...prev.filter(i => i.id !== created.id)]);
    setSelectedIncidentId(created.id);
    setActiveTab('investigations');
    SecurityAlertsService.processIngestedIncident(created, alertSettings);
    const inv = await api.investigateIncident(created.id);
    setCurrentInvestigation(inv);
    const impact = inv.mlPrediction ? ` · ML Impact ${inv.mlPrediction.predictedImpactScore}/100 (${inv.mlPrediction.dataLossProbability}% data-loss risk)` : '';
    showToast(`Incident ${created.id} saved to DB & matched ${inv.similarHistoricalIncidents?.length || 1} solution(s)${impact}`);
  };

  // Commit Investigation to Hindsight
  const handleCommitMemory = async (incidentId: string, payload: any) => {
    try {
      const newMem = await api.commitToMemory(incidentId, payload);
      setMemories(prev => [newMem, ...prev]);
      setIncidents(prev => prev.map(i => i.id === incidentId ? { ...i, status: 'RESOLVED', memoryCommitted: true } : i));
      const tl = await api.getTimeline();
      setTimeline(tl);
      showToast(`Investigation committed to Hindsight as ${newMem.id}. Future incidents will recall this knowledge!`);
    } catch (err) {
      console.error(err);
    }
  };

  // Update remediation task status
  const handleUpdateRemediationStatus = async (id: string, status: RemediationStatus) => {
    try {
      const updated = await api.updateRemediation(id, { status });
      setRemediations(prev => prev.map(r => r.id === id ? updated : r));
      showToast(`Remediation ${id} updated to ${status}.`);
    } catch (err) {
      console.error(err);
    }
  };

  // Add evidence record
  const handleAddEvidence = async (record: Partial<EvidenceRecord>) => {
    const created = await api.addEvidence(record);
    setEvidence(prev => [created, ...prev]);
    showToast(`Forensic evidence ${created.id} attached with SHA-256 integrity hash.`);
  };

  // Reset Demo to Baseline
  const handleResetDemo = async () => {
    await api.resetDemo();
    await loadData();
    setSelectedIncidentId('INC-1038');
    setActiveTab('dashboard');
    showToast('Demo environment reset to pristine baseline state.');
  };

  // Execute 5-Minute Live Showcase Demo Script
  const handleRunDemoLoop = async () => {
    showToast('Executing Showcase Script: Ingesting INC-1038 to test Hindsight historical recall...');
    setSelectedIncidentId('INC-1038');
    setActiveTab('investigations');
    const inv = await api.investigateIncident('INC-1038');
    setCurrentInvestigation(inv);
  };

  const currentIncident = incidents.find(i => i.id === selectedIncidentId) || incidents[0] || {
    id: 'INC-1038',
    title: 'Public Cloud Storage Exposure on Customer Reports',
    description: 'A production storage bucket customer-reports-bucket was discovered with public read access enabled.',
    severity: 'HIGH',
    category: 'Cloud Security',
    affectedAsset: 'customer-reports-bucket',
    environment: 'production',
    detectionSource: 'Cloud Security Scanner',
    detectedAt: '2026-09-28T21:10:00Z',
    assignedAnalyst: 'Alex Rivera, Incident Responder',
    status: 'OPEN',
    evidence: 'Automated policy validator flagged AllUsers read permission on bucket root ACL.',
    tags: ['Cloud Storage', 'Public Exposure'],
    memoryCommitted: false
  };

  return (
    <div className="flex h-screen bg-slate-950 text-slate-100 font-sans overflow-hidden antialiased">
      {/* Security Alerts UI Notifications */}
      {activeSecurityAlerts.length > 0 && (
        <div
          data-testid="security-alert-notifications"
          className="fixed top-16 right-5 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none"
        >
          {activeSecurityAlerts.map((alert) => (
            <div
              key={alert.id}
              role="alert"
              className="pointer-events-auto bg-slate-950/95 border border-rose-500/60 rounded-xl p-3.5 shadow-2xl shadow-rose-950/50 space-y-1.5 backdrop-blur-md"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-[11px] font-mono">
                  <span className={`px-1.5 py-0.5 rounded font-bold ${
                    alert.severity === 'CRITICAL'
                      ? 'bg-rose-500/25 text-rose-300 border border-rose-500/40'
                      : 'bg-amber-500/25 text-amber-300 border border-amber-500/40'
                  }`}>
                    {alert.severity} ALERT
                  </span>
                  <span className="text-cyan-400 font-bold">{alert.incidentId}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveSecurityAlerts(prev => prev.filter(a => a.id !== alert.id))}
                  aria-label="Dismiss security alert"
                  className="text-slate-400 hover:text-slate-200 text-xs px-1 cursor-pointer"
                >
                  ×
                </button>
              </div>
              <div className="text-xs font-semibold text-slate-100 leading-snug">
                {alert.title}
              </div>
              <div className="text-[10px] font-mono text-slate-300">
                Asset: <span className="text-cyan-300">{alert.affectedAsset}</span>
              </div>
              <div className={`text-[10px] font-mono pt-1 border-t border-slate-800 ${
                alert.emailDispatched ? 'text-emerald-400' : 'text-slate-400'
              }`}>
                {alert.emailDispatched
                  ? `Email alert dispatched → ${alert.recipientEmail}`
                  : 'UI notification only (Email Alerts disabled)'}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-5 right-5 z-50 bg-gradient-to-r from-slate-900 to-cyan-950 border border-cyan-500/50 rounded-lg px-4 py-3 shadow-2xl text-xs font-mono text-cyan-300 flex items-center gap-2.5 animate-bounce">
          <span className="w-2 h-2 rounded-full bg-cyan-400"></span>
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Navigation Sidebar */}
      <Sidebar
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        openIncidentsCount={incidents.filter(i => i.status !== 'RESOLVED' && i.status !== 'CLOSED').length}
        recurringFindingsCount={recurringFindings.length}
        isMobileOpen={isMobileMenuOpen}
        onCloseMobile={() => setIsMobileMenuOpen(false)}
      />

      {/* Main Canvas Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Global Header */}
        <Header
          onOpenCreate={() => setIsCreateModalOpen(true)}
          onRunDemoLoop={handleRunDemoLoop}
          onResetDemo={handleResetDemo}
          currentRole={currentRole}
          onChangeRole={setCurrentRole}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onToggleMobileMenu={() => setIsMobileMenuOpen(prev => !prev)}
          incidents={incidents}
          findings={findings}
          evidence={evidence}
          onSelectIncident={handleSelectIncident}
          onNavigateTab={setActiveTab}
        />

        {/* Viewport Content */}
        <main className="flex-1 overflow-y-auto p-3 sm:p-4 md:p-6 bg-slate-950">
          <div className="max-w-7xl mx-auto">
            {activeTab === 'dashboard' && (
              <DashboardView
                incidents={incidents}
                memories={memories}
                remediations={remediations}
                controls={controls}
                onSelectIncident={handleSelectIncident}
                onNavigateTab={setActiveTab}
                onOpenCreate={() => setIsCreateModalOpen(true)}
              />
            )}

            {activeTab === 'incidents' && (
              <IncidentsView
                incidents={incidents}
                onSelectIncident={handleSelectIncident}
                onOpenCreate={() => setIsCreateModalOpen(true)}
              />
            )}

            {activeTab === 'investigations' && (
              <InvestigationDetailView
                incident={currentIncident}
                investigation={currentInvestigation}
                findings={findings}
                remediations={remediations}
                evidence={evidence}
                onInvestigate={async (id) => {
                  const inv = await api.investigateIncident(id);
                  setCurrentInvestigation(inv);
                }}
                onCommitMemory={handleCommitMemory}
                onSelectMemory={(memId) => {
                  setActiveTab('memories');
                }}
                onNavigateTab={setActiveTab}
              />
            )}

            {activeTab === 'memories' && (
              <HindsightMemoryView
                memories={memories}
                onSelectMemory={(memId) => {
                  // Can filter or view memory
                }}
              />
            )}

            {activeTab === 'datasets' && (
              <DatasetsView
                onSimulateIncident={handleCreateIncident}
              />
            )}

            {activeTab === 'findings' && (
              <FindingsView
                findings={findings}
                recurringFindings={recurringFindings}
                onSelectIncident={handleSelectIncident}
                onNavigateTab={setActiveTab}
              />
            )}

            {activeTab === 'remediation' && (
              <RemediationView
                remediations={remediations}
                onUpdateStatus={handleUpdateRemediationStatus}
                onSelectIncident={handleSelectIncident}
              />
            )}

            {activeTab === 'evidence' && (
              <EvidenceView
                evidence={evidence}
                onAddEvidence={handleAddEvidence}
                onSelectIncident={handleSelectIncident}
              />
            )}

            {activeTab === 'compliance' && (
              <ComplianceView
                controls={controls}
                onSelectIncident={handleSelectIncident}
                onNavigateTab={setActiveTab}
              />
            )}

            {activeTab === 'audit' && (
              <AuditAssistantView
                onSelectIncident={handleSelectIncident}
                onNavigateTab={setActiveTab}
              />
            )}

            {activeTab === 'timeline' && (
              <KnowledgeTimelineView
                timeline={timeline}
                onSelectIncident={handleSelectIncident}
              />
            )}

            {activeTab === 'assistant' && (
              <AIAssistantView />
            )}

            {activeTab === 'settings' && (
              <SystemSettingsView
                onResetDemo={handleResetDemo}
                emailAlertsEnabled={alertSettings.emailAlertsEnabled}
                onToggleEmailAlerts={handleToggleEmailAlerts}
                alertRecipientEmail={alertSettings.recipientEmail}
                onChangeAlertRecipientEmail={handleChangeAlertRecipientEmail}
                onSendTestAlert={handleSendTestAlert}
              />
            )}
          </div>
        </main>
      </div>

      {/* Ingestion Modal */}
      <CreateIncidentModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onSubmit={handleCreateIncident}
        memories={memories}
      />
    </div>
  );
}
