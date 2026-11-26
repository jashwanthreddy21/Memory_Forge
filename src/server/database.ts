/**
 * Persistent Database Store for Memory Forge
 * Stores previous incidents, investigations, Hindsight memories, controls, and evidence
 * Path: data/memoryforge.db.json
 */

import fs from 'fs';
import path from 'path';
import {
  Incident,
  HindsightMemory,
  Finding,
  SecurityControl,
  RemediationItem,
  EvidenceRecord,
  TimelineEvent,
  PostMortem
} from '../types';
import {
  INITIAL_CONTROLS,
  INITIAL_INCIDENTS,
  INITIAL_MEMORIES,
  INITIAL_FINDINGS,
  INITIAL_REMEDIATIONS,
  INITIAL_EVIDENCE,
  INITIAL_TIMELINE,
  INITIAL_POSTMORTEMS
} from '../data/seedData';
import { predictImpactAndDataLoss, CURRENT_ML_ALGORITHM } from '../services/mlPredictor';

interface DatabaseSchema {
  version: string;
  lastUpdated: string;
  incidents: Incident[];
  memories: HindsightMemory[];
  findings: Finding[];
  controls: SecurityControl[];
  remediations: RemediationItem[];
  evidence: EvidenceRecord[];
  timeline: TimelineEvent[];
  postmortems: PostMortem[];
}

export class PersistentDatabase {
  private dbPath: string;
  private data: DatabaseSchema;

  constructor() {
    const dataDir = path.resolve('data');
    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir, { recursive: true });
    }

    this.dbPath = path.join(dataDir, 'memoryforge.db.json');
    this.data = this.loadOrCreate();
  }

  private enrichIncidentsWithML(incidents: Incident[], memories: HindsightMemory[]): { updated: boolean; incidents: Incident[] } {
    let updated = false;
    const enriched = incidents.map(inc => {
      if (
        !inc.mlPrediction ||
        !Array.isArray(inc.mlPrediction.benchmarkDatasets) ||
        !Array.isArray(inc.mlPrediction.recommendedSolutions) ||
        typeof inc.mlPrediction.eurepocIntensityScore !== 'number' ||
        Number.isNaN(inc.mlPrediction.eurepocIntensityScore) ||
        inc.mlPrediction.modelAlgorithm !== CURRENT_ML_ALGORITHM
      ) {
        updated = true;
        return {
          ...inc,
          mlPrediction: predictImpactAndDataLoss(inc, memories)
        };
      }
      return inc;
    });
    return { updated, incidents: enriched };
  }

  private loadOrCreate(): DatabaseSchema {
    if (fs.existsSync(this.dbPath)) {
      try {
        const raw = fs.readFileSync(this.dbPath, 'utf-8');
        const parsed = JSON.parse(raw);
        let dirty = false;

        // Guarantee incident IDs are strictly unique across sessions
        if (!Array.isArray(parsed.incidents)) {
          parsed.incidents = [];
          dirty = true;
        }
        const seenInc = new Set<string>();
        parsed.incidents = parsed.incidents.filter((inc: Incident) => {
          if (!inc.id || seenInc.has(inc.id)) {
            dirty = true;
            return false;
          }
          seenInc.add(inc.id);
          return true;
        });

        // Guarantee memory IDs are strictly unique across sessions
        if (!Array.isArray(parsed.memories)) {
          parsed.memories = [];
          dirty = true;
        }
        const seenMem = new Set<string>();
        parsed.memories = parsed.memories.filter((mem: HindsightMemory) => {
          if (!mem.id || seenMem.has(mem.id)) {
            dirty = true;
            return false;
          }
          seenMem.add(mem.id);
          return true;
        });

        // Merge any pre-installed solution memories missing from persisted DB
        for (const seedMem of INITIAL_MEMORIES) {
          if (!seenMem.has(seedMem.id)) {
            parsed.memories.push(JSON.parse(JSON.stringify(seedMem)));
            seenMem.add(seedMem.id);
            dirty = true;
          }
        }

        // Merge any pre-installed incident types missing from persisted DB
        for (const seedInc of INITIAL_INCIDENTS) {
          if (!seenInc.has(seedInc.id)) {
            parsed.incidents.push(JSON.parse(JSON.stringify(seedInc)));
            seenInc.add(seedInc.id);
            dirty = true;
          }
        }

        // Helper to merge missing seed entities by unique ID
        const mergeMissingById = <T extends { id: string }>(target: T[] | undefined, seedList: T[]): T[] => {
          const list = Array.isArray(target) ? target : [];
          const seen = new Set(list.map(x => x.id));
          for (const item of seedList) {
            if (!seen.has(item.id)) {
              list.push(JSON.parse(JSON.stringify(item)));
              seen.add(item.id);
              dirty = true;
            }
          }
          return list;
        };

        parsed.findings = mergeMissingById(parsed.findings, INITIAL_FINDINGS);
        parsed.remediations = mergeMissingById(parsed.remediations, INITIAL_REMEDIATIONS);
        parsed.evidence = mergeMissingById(parsed.evidence, INITIAL_EVIDENCE);
        parsed.timeline = mergeMissingById(parsed.timeline, INITIAL_TIMELINE);

        // Compute / upgrade ML impact & data-loss predictions to v3.0 Ensemble
        const mlResult = this.enrichIncidentsWithML(parsed.incidents, parsed.memories);
        if (mlResult.updated) {
          parsed.incidents = mlResult.incidents;
          dirty = true;
        }

        if (dirty) {
          this.save(parsed);
        }

        console.log(`[Database] Loaded persistent database from ${this.dbPath} with ${parsed.incidents?.length || 0} incidents & ${parsed.memories?.length || 0} solution memories`);
        return parsed;
      } catch (err) {
        console.warn('[Database] Corrupted database file, re-initializing from seed data:', err);
      }
    }

    const memories: HindsightMemory[] = JSON.parse(JSON.stringify(INITIAL_MEMORIES));
    const seededIncidents: Incident[] = JSON.parse(JSON.stringify(INITIAL_INCIDENTS));
    const mlResult = this.enrichIncidentsWithML(seededIncidents, memories);

    const initialData: DatabaseSchema = {
      version: '1.1.0',
      lastUpdated: new Date().toISOString(),
      incidents: mlResult.incidents,
      memories,
      findings: JSON.parse(JSON.stringify(INITIAL_FINDINGS)),
      controls: JSON.parse(JSON.stringify(INITIAL_CONTROLS)),
      remediations: JSON.parse(JSON.stringify(INITIAL_REMEDIATIONS)),
      evidence: JSON.parse(JSON.stringify(INITIAL_EVIDENCE)),
      timeline: JSON.parse(JSON.stringify(INITIAL_TIMELINE)),
      postmortems: JSON.parse(JSON.stringify(INITIAL_POSTMORTEMS))
    };

    this.save(initialData);
    console.log(`[Database] Initialized new persistent database at ${this.dbPath}`);
    return initialData;
  }

  private save(dataToSave?: DatabaseSchema) {
    const d = dataToSave || this.data;
    d.lastUpdated = new Date().toISOString();
    try {
      fs.writeFileSync(this.dbPath, JSON.stringify(d, null, 2), 'utf-8');
    } catch (err) {
      console.error('[Database] Failed to write database to disk:', err);
    }
  }

  // --- Incidents ---
  getIncidents(): Incident[] {
    return this.data.incidents;
  }

  getIncidentById(id: string): Incident | undefined {
    return this.data.incidents.find(i => i.id === id);
  }

  addIncident(incident: Incident): Incident {
    const withMl: Incident = incident.mlPrediction
      ? incident
      : { ...incident, mlPrediction: predictImpactAndDataLoss(incident, this.data.memories) };

    const existingIndex = this.data.incidents.findIndex(i => i.id === withMl.id);
    if (existingIndex >= 0) {
      this.data.incidents[existingIndex] = { ...this.data.incidents[existingIndex], ...withMl };
      this.save();
      return this.data.incidents[existingIndex];
    }
    this.data.incidents.unshift(withMl);
    this.save();
    return withMl;
  }

  updateIncident(id: string, updates: Partial<Incident>): Incident | undefined {
    const inc = this.data.incidents.find(i => i.id === id);
    if (inc) {
      Object.assign(inc, updates);
      this.save();
      return inc;
    }
    return undefined;
  }

  // --- Memories ---
  getMemories(): HindsightMemory[] {
    return this.data.memories;
  }

  addMemory(memory: HindsightMemory): HindsightMemory {
    const existingIdx = this.data.memories.findIndex(m => m.id === memory.id);
    if (existingIdx >= 0) {
      this.data.memories[existingIdx] = memory;
    } else {
      this.data.memories.unshift(memory);
    }
    this.save();
    return memory;
  }

  // --- Findings ---
  getFindings(): Finding[] {
    return this.data.findings;
  }

  // --- Controls ---
  getControls(): SecurityControl[] {
    return this.data.controls;
  }

  // --- Remediations ---
  getRemediations(): RemediationItem[] {
    return this.data.remediations;
  }

  updateRemediation(id: string, updates: Partial<RemediationItem>): RemediationItem | undefined {
    const item = this.data.remediations.find(r => r.id === id);
    if (item) {
      Object.assign(item, updates);
      this.save();
      return item;
    }
    return undefined;
  }

  // --- Evidence ---
  getEvidence(): EvidenceRecord[] {
    return this.data.evidence;
  }

  addEvidence(ev: EvidenceRecord): EvidenceRecord {
    this.data.evidence.unshift(ev);
    this.save();
    return ev;
  }

  // --- Timeline ---
  getTimeline(): TimelineEvent[] {
    return this.data.timeline;
  }

  addTimelineEvent(event: TimelineEvent): TimelineEvent {
    this.data.timeline.unshift(event);
    this.save();
    return event;
  }

  // --- PostMortems ---
  getPostMortems(): PostMortem[] {
    return this.data.postmortems;
  }

  addPostMortem(pm: PostMortem): PostMortem {
    this.data.postmortems.unshift(pm);
    this.save();
    return pm;
  }

  // --- Database Stats ---
  getStats() {
    let sizeBytes = 0;
    try {
      if (fs.existsSync(this.dbPath)) {
        sizeBytes = fs.statSync(this.dbPath).size;
      }
    } catch (_) {}

    return {
      status: 'ONLINE',
      dbPath: this.dbPath,
      sizeBytes,
      sizeFormatted: `${(sizeBytes / 1024).toFixed(1)} KB`,
      totalIncidents: this.data.incidents.length,
      totalMemories: this.data.memories.length,
      totalRemediations: this.data.remediations.length,
      totalEvidence: this.data.evidence.length,
      lastUpdated: this.data.lastUpdated
    };
  }

  // --- Reset to Baseline ---
  resetBaseline() {
    const memories: HindsightMemory[] = JSON.parse(JSON.stringify(INITIAL_MEMORIES));
    const seededIncidents: Incident[] = JSON.parse(JSON.stringify(INITIAL_INCIDENTS));
    const mlResult = this.enrichIncidentsWithML(seededIncidents, memories);

    this.data = {
      version: '1.1.0',
      lastUpdated: new Date().toISOString(),
      incidents: mlResult.incidents,
      memories,
      findings: JSON.parse(JSON.stringify(INITIAL_FINDINGS)),
      controls: JSON.parse(JSON.stringify(INITIAL_CONTROLS)),
      remediations: JSON.parse(JSON.stringify(INITIAL_REMEDIATIONS)),
      evidence: JSON.parse(JSON.stringify(INITIAL_EVIDENCE)),
      timeline: JSON.parse(JSON.stringify(INITIAL_TIMELINE)),
      postmortems: JSON.parse(JSON.stringify(INITIAL_POSTMORTEMS))
    };
    this.save();
    return this.data;
  }

  exportJson(): string {
    return JSON.stringify(this.data, null, 2);
  }
}

export const db = new PersistentDatabase();
