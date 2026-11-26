import { Incident, SeverityLevel } from '../types';

export interface SecurityAlertSettings {
  emailAlertsEnabled: boolean;
  recipientEmail: string;
}

export interface SecurityAlertNotification {
  id: string;
  incidentId: string;
  title: string;
  severity: SeverityLevel;
  affectedAsset: string;
  emailDispatched: boolean;
  recipientEmail: string;
  message: string;
  triggeredAt: string;
}

type AlertListener = (alert: SecurityAlertNotification) => void;

const SETTINGS_STORAGE_KEY = 'memoryforge_security_alert_settings_v1';

const DEFAULT_SETTINGS: SecurityAlertSettings = {
  emailAlertsEnabled: true,
  recipientEmail: 'secops-alerts@memoryforge.io'
};

export function isHighSeverityIncident(severity?: SeverityLevel): boolean {
  return severity === 'HIGH' || severity === 'CRITICAL';
}

class SecurityAlertsServiceImpl {
  private listeners = new Set<AlertListener>();
  private recentAlerts: SecurityAlertNotification[] = [];

  getSettings(): SecurityAlertSettings {
    if (typeof window === 'undefined' || !window.localStorage) {
      return { ...DEFAULT_SETTINGS };
    }
    try {
      const raw = window.localStorage.getItem(SETTINGS_STORAGE_KEY);
      if (!raw) return { ...DEFAULT_SETTINGS };
      const parsed = JSON.parse(raw);
      return {
        emailAlertsEnabled:
          typeof parsed.emailAlertsEnabled === 'boolean'
            ? parsed.emailAlertsEnabled
            : DEFAULT_SETTINGS.emailAlertsEnabled,
        recipientEmail:
          typeof parsed.recipientEmail === 'string' && parsed.recipientEmail.trim()
            ? parsed.recipientEmail
            : DEFAULT_SETTINGS.recipientEmail
      };
    } catch {
      return { ...DEFAULT_SETTINGS };
    }
  }

  saveSettings(settings: SecurityAlertSettings): SecurityAlertSettings {
    const normalized: SecurityAlertSettings = {
      emailAlertsEnabled: Boolean(settings.emailAlertsEnabled),
      recipientEmail: settings.recipientEmail?.trim() || DEFAULT_SETTINGS.recipientEmail
    };

    if (typeof window !== 'undefined' && window.localStorage) {
      try {
        window.localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(normalized));
      } catch {
        // Ignore storage quota / private mode errors
      }
    }
    return normalized;
  }

  subscribe(listener: AlertListener): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  getRecentAlerts(): SecurityAlertNotification[] {
    return [...this.recentAlerts];
  }

  /**
   * Evaluates a newly ingested incident and triggers a UI notification
   * (plus mock email dispatch if Email Alerts are enabled) for HIGH or CRITICAL severity.
   */
  processIngestedIncident(
    incident: Partial<Incident>,
    overrideSettings?: SecurityAlertSettings
  ): SecurityAlertNotification | null {
    const severity = incident.severity;
    if (!isHighSeverityIncident(severity)) {
      return null;
    }

    const settings = overrideSettings || this.getSettings();
    const incidentId = incident.id || 'INC-NEW';
    const title = incident.title || 'High Severity Security Incident';
    const affectedAsset = incident.affectedAsset || 'production-asset';

    const notification: SecurityAlertNotification = {
      id: `ALT-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      incidentId,
      title,
      severity: severity!,
      affectedAsset,
      emailDispatched: settings.emailAlertsEnabled,
      recipientEmail: settings.recipientEmail,
      message: settings.emailAlertsEnabled
        ? `High-severity alert triggered for ${incidentId} (${title}). Mock email alert dispatched to ${settings.recipientEmail}.`
        : `High-severity alert triggered for ${incidentId} (${title}). Email alerts are currently disabled.`,
      triggeredAt: new Date().toISOString()
    };

    this.recentAlerts = [notification, ...this.recentAlerts].slice(0, 20);
    this.listeners.forEach(listener => listener(notification));
    return notification;
  }
}

export const SecurityAlertsService = new SecurityAlertsServiceImpl();
