/**
 * Hindsight Cloud API Client
 * Connects to https://api.hindsight.vectorize.io
 * Bank ID: memory-forge-secops
 */

export interface HindsightCloudRecallResult {
  id: string;
  text: string;
  type: string;
  entities: string[];
  document_id: string | null;
  tags: string[];
  scores: {
    final: number;
    semantic?: number;
    keyword?: number;
    reranker?: number;
  };
}

export interface HindsightCloudRecallResponse {
  results: HindsightCloudRecallResult[];
  entities: Record<string, any>;
}

export class HindsightCloudClient {
  private bankId: string = 'memory-forge-secops';
  private initialized: boolean = false;
  private remoteDisabled: boolean = false;
  private loggedFallback: boolean = false;

  getBankId(): string {
    return this.bankId;
  }

  getApiUrl(): string {
    return (process.env.HINDSIGHT_API_URL || 'https://api.hindsight.vectorize.io').replace(/\/$/, '');
  }

  private getApiKey(): string {
    return (process.env.HINDSIGHT_API_KEY || '').trim();
  }

  isCloudActive(): boolean {
    return Boolean(this.getApiKey()) && !this.remoteDisabled;
  }

  private disableRemoteWithNotice(reason: string): void {
    this.remoteDisabled = true;
    if (!this.loggedFallback) {
      this.loggedFallback = true;
      console.log(`[Hindsight Cloud] ${reason} Using local semantic memory engine.`);
    }
  }

  /**
   * Ensure memory bank exists on Hindsight Cloud
   */
  async ensureBank(): Promise<boolean> {
    const apiKey = this.getApiKey();
    if (this.remoteDisabled || !apiKey) return false;
    if (this.initialized) return true;
    try {
      const apiUrl = this.getApiUrl();
      const res = await fetch(`${apiUrl}/v1/default/banks/${this.bankId}`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${apiKey}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          name: 'Memory Forge SecOps Bank',
          retain_mission: 'Retain security incidents, root causes, IAM permissions, cloud storage access policies, affected assets, and remediation steps.'
        })
      });

      if (res.ok) {
        this.initialized = true;
        console.log(`[Hindsight Cloud] Bank "${this.bankId}" connected successfully at ${apiUrl}`);
        return true;
      }

      if (res.status === 401 || res.status === 403) {
        this.disableRemoteWithNotice(`Remote authentication unavailable (HTTP ${res.status}).`);
        return false;
      }

      console.log(`[Hindsight Cloud] Bank ensure returned status ${res.status}; using local semantic memory engine.`);
    } catch {
      console.log('[Hindsight Cloud] Remote endpoint unreachable; using local semantic memory engine.');
    }
    return false;
  }

  /**
   * Retain an incident memory into Hindsight Cloud
   */
  async retainMemory(params: {
    incidentId: string;
    title: string;
    summary: string;
    rootCause: string;
    securityControl: string;
    affectedAsset: string;
    remediation: string[];
    tags: string[];
  }): Promise<{ success: boolean; data?: any }> {
    const apiKey = this.getApiKey();
    if (this.remoteDisabled || !apiKey) {
      return { success: false };
    }

    const bankReady = await this.ensureBank();
    if (!bankReady && this.remoteDisabled) {
      return { success: false };
    }

    try {
      const apiUrl = this.getApiUrl();
      const content = `${params.incidentId}: ${params.title}. Asset: ${params.affectedAsset}. Root Cause: ${params.rootCause}. Control: ${params.securityControl}. Remediation: ${params.remediation.join('; ')}. Summary: ${params.summary}`;

      const res = await fetch(`${apiUrl}/v1/default/banks/${this.bankId}/memories`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${apiKey}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          async: false,
          items: [
            {
              content,
              context: 'incident_investigation',
              document_id: params.incidentId,
              tags: [...params.tags, params.securityControl, params.incidentId]
            }
          ]
        })
      });

      if (res.ok) {
        const json = await res.json();
        console.log(`[Hindsight Cloud] Retained memory for ${params.incidentId}:`, json);
        return { success: true, data: json };
      }

      if (res.status === 401 || res.status === 403) {
        this.disableRemoteWithNotice(`Remote authentication unavailable (HTTP ${res.status}).`);
        return { success: false };
      }

      console.log(`[Hindsight Cloud] Retain returned status ${res.status}; retained in local persistent database.`);
    } catch {
      console.log('[Hindsight Cloud] Remote retain skipped; retained in local persistent database.');
    }
    return { success: false };
  }

  private recallCache: Map<string, { data: HindsightCloudRecallResponse; ts: number }> = new Map();

  /**
   * Recall memories from Hindsight Cloud (with fast timeout and in-memory cache)
   */
  async recallMemories(query: string): Promise<HindsightCloudRecallResponse | null> {
    const apiKey = this.getApiKey();
    if (this.remoteDisabled || !apiKey) {
      return null;
    }

    const cacheKey = query.trim().toLowerCase();
    const cached = this.recallCache.get(cacheKey);
    if (cached && Date.now() - cached.ts < 300000) { // 5-minute cache
      return cached.data;
    }

    try {
      const apiUrl = this.getApiUrl();
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 2000); // 2-second fast timeout

      const res = await fetch(`${apiUrl}/v1/default/banks/${this.bankId}/memories/recall`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${apiKey}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          query,
          budget: 'mid'
        }),
        signal: controller.signal
      });
      clearTimeout(timeoutId);

      if (res.ok) {
        const json: HindsightCloudRecallResponse = await res.json();
        console.log(`[Hindsight Cloud] Recalled ${json.results?.length || 0} memories for query: "${query.slice(0, 40)}..."`);
        this.recallCache.set(cacheKey, { data: json, ts: Date.now() });
        return json;
      }

      if (res.status === 401 || res.status === 403) {
        this.disableRemoteWithNotice(`Remote authentication unavailable (HTTP ${res.status}).`);
        return null;
      }

      console.log(`[Hindsight Cloud] Recall returned status ${res.status}; using fast local memory engine.`);
    } catch (err: any) {
      if (err.name === 'AbortError') {
        console.log('[Hindsight Cloud] Recall timed out after 2000ms; using fast local memory engine.');
      } else {
        console.log('[Hindsight Cloud] Recall unavailable; using fast local memory engine.');
      }
    }
    return null;
  }
}

export const hindsightCloud = new HindsightCloudClient();
