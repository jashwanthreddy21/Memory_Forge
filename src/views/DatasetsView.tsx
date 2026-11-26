import React, { useState, useMemo } from 'react';
import {
  Database,
  Search,
  ExternalLink,
  Play,
  ShieldAlert,
  Cpu,
  Gauge,
  Layers,
  CheckCircle2,
  Filter
} from 'lucide-react';
import { CYBER_DATASETS } from '../data/cyberDatasets';
import { CyberDataset, Incident } from '../types';
import { predictImpactAndDataLoss } from '../services/mlPredictor';

interface DatasetsViewProps {
  onSimulateIncident: (incident: Partial<Incident>) => Promise<void>;
}

const DOMAIN_FILTERS: Array<'ALL' | CyberDataset['domain']> = [
  'ALL',
  'Network & Traffic',
  'Malware & PE/Kernel',
  'Cloud & CloudTrail',
  'Botnet & Ransomware',
  'Host & Enterprise IDS',
  'ICS / SCADA',
  'Phishing & Threat Intel',
  'State-Sponsored & EuRePoC'
];

export const DatasetsView: React.FC<DatasetsViewProps> = ({ onSimulateIncident }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDomain, setSelectedDomain] = useState<'ALL' | CyberDataset['domain']>('ALL');
  const [simulatingId, setSimulatingId] = useState<string | null>(null);

  const enrichedDatasets = useMemo(() => {
    return CYBER_DATASETS.map(ds => ({
      dataset: ds,
      prediction: predictImpactAndDataLoss(ds.sampleIncident)
    }));
  }, []);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return enrichedDatasets.filter(({ dataset }) => {
      const domainMatch = selectedDomain === 'ALL' || dataset.domain === selectedDomain;
      if (!domainMatch) return false;
      if (!q) return true;
      return (
        dataset.name.toLowerCase().includes(q) ||
        dataset.description.toLowerCase().includes(q) ||
        dataset.domain.toLowerCase().includes(q) ||
        dataset.mappedArchetype.toLowerCase().includes(q) ||
        dataset.mlFeatures.some(f => f.toLowerCase().includes(q))
      );
    });
  }, [enrichedDatasets, searchQuery, selectedDomain]);

  const handleSimulate = async (dataset: CyberDataset, index: number) => {
    setSimulatingId(dataset.id);
    try {
      const uniqueNum = 1200 + index * 10 + (Math.floor(Date.now() / 1000) % 90);
      await onSimulateIncident({
        ...dataset.sampleIncident,
        id: `INC-${uniqueNum}`,
        detectedAt: new Date().toISOString(),
        assignedAnalyst: 'ML Benchmark Simulator',
        status: 'OPEN'
      });
    } finally {
      setSimulatingId(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-slate-950 border border-slate-800 rounded-xl p-5 shadow-lg">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-cyan-400 text-xs font-mono uppercase tracking-wider font-semibold">
              <Database className="w-4 h-4" />
              <span>Real-CyberSecurity-Datasets Catalog &amp; ML Calibration</span>
            </div>
            <h1 className="text-xl font-bold text-slate-100">
              ML Training Datasets &amp; Threat Benchmarks
            </h1>
            <p className="text-xs text-slate-400 max-w-3xl leading-relaxed">
              Memory Forge calibrates its Multi-Class Averaged Perceptron + BM25/TF-IDF Cosine Ensemble (v3.0) across 15,293 labeled incidents (EuRePoC v1.3 + Comprehensive Attack Corpus) and 22 cybersecurity benchmark datasets with 87.1% Top-1 / 97.8% Top-3 accuracy.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-2.5 shrink-0 font-mono text-xs">
            <div className="bg-slate-900/90 border border-slate-800 rounded-lg px-3.5 py-2.5">
              <div className="text-[10px] text-slate-400 uppercase">Datasets</div>
              <div className="text-lg font-bold text-cyan-400">22</div>
            </div>
            <div className="bg-slate-900/90 border border-slate-800 rounded-lg px-3.5 py-2.5">
              <div className="text-[10px] text-slate-400 uppercase">ML Archetypes</div>
              <div className="text-lg font-bold text-indigo-400">22</div>
            </div>
            <div className="bg-slate-900/90 border border-slate-800 rounded-lg px-3.5 py-2.5">
              <div className="text-[10px] text-slate-400 uppercase">Pre-Installed DB</div>
              <div className="text-lg font-bold text-emerald-400">33 / 32</div>
            </div>
          </div>
        </div>

        {/* Search & Domain Filter Bar */}
        <div className="mt-5 pt-4 border-t border-slate-800/80 space-y-3">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter datasets by name, ML feature (e.g. JA3, Modbus, PE, CloudTrail, PCAP), or archetype..."
              className="w-full bg-slate-900 border border-slate-800 rounded-lg pl-9 pr-4 py-2 text-xs text-slate-200 font-mono focus:border-cyan-500 focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[10px] font-mono uppercase text-slate-400 flex items-center gap-1 mr-1">
              <Filter className="w-3 h-3" />
              Domain:
            </span>
            {DOMAIN_FILTERS.map((domain) => {
              const active = selectedDomain === domain;
              const count = domain === 'ALL'
                ? CYBER_DATASETS.length
                : CYBER_DATASETS.filter(d => d.domain === domain).length;
              return (
                <button
                  key={domain}
                  onClick={() => setSelectedDomain(domain)}
                  className={`px-2.5 py-1 rounded-md text-[11px] font-mono transition-colors cursor-pointer border ${
                    active
                      ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40 font-semibold'
                      : 'bg-slate-900 text-slate-400 border-slate-800 hover:text-slate-200 hover:border-slate-700'
                  }`}
                >
                  {domain} ({count})
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Dataset Cards Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {filtered.map(({ dataset, prediction }, idx) => {
          const isSimulating = simulatingId === dataset.id;
          return (
            <div
              key={dataset.id}
              className="bg-slate-950 border border-slate-800 hover:border-cyan-500/40 rounded-xl p-5 shadow-md flex flex-col justify-between gap-4 transition-colors"
            >
              <div className="space-y-3">
                {/* Top Meta Row */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/30">
                      {dataset.id}
                    </span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-900 text-slate-300 border border-slate-700">
                      {dataset.domain}
                    </span>
                  </div>

                  <a
                    href={dataset.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[11px] font-mono text-cyan-400 hover:text-cyan-300 flex items-center gap-1 px-2 py-0.5 rounded hover:bg-slate-900 border border-transparent hover:border-slate-800 transition-colors"
                  >
                    <span>Source</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>

                {/* Title & Description */}
                <div>
                  <h2 className="text-sm font-bold text-slate-100 leading-snug">
                    {dataset.name}
                  </h2>
                  <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                    {dataset.description}
                  </p>
                </div>

                {/* ML Feature Vectors */}
                <div className="space-y-1.5">
                  <div className="text-[10px] font-mono uppercase tracking-wider text-slate-400 flex items-center gap-1">
                    <Layers className="w-3 h-3 text-indigo-400" />
                    <span>Extracted ML Features</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {dataset.mlFeatures.map((feat) => (
                      <span
                        key={feat}
                        className="text-[10px] font-mono px-2 py-0.5 rounded bg-indigo-500/10 text-indigo-300 border border-indigo-500/30"
                      >
                        {feat}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Live ML Prediction Preview */}
                <div className="bg-slate-900/70 border border-slate-800 rounded-lg p-3 space-y-2 text-[11px] font-mono">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-slate-400 flex items-center gap-1.5">
                      <Cpu className="w-3.5 h-3.5 text-cyan-400" />
                      <span>Archetype: <strong className="text-slate-200">{prediction.matchedArchetype}</strong></span>
                    </span>
                    <div className="flex items-center gap-1.5">
                      {prediction.eurepocIntensityScore !== undefined && (
                        <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-amber-950/60 text-amber-300 border border-amber-500/30">
                          EuRePoC {prediction.eurepocIntensityScore}/15
                        </span>
                      )}
                      <span className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${
                        prediction.impactLevel === 'CATASTROPHIC' ? 'bg-rose-500/20 text-rose-300' :
                        prediction.impactLevel === 'SEVERE' ? 'bg-amber-500/20 text-amber-300' :
                        'bg-blue-500/20 text-blue-300'
                      }`}>
                        Impact {prediction.predictedImpactScore}/100
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] text-slate-400">
                    <span className="flex items-center gap-1">
                      <Gauge className="w-3 h-3 text-rose-400" />
                      Data-Loss Risk: <strong className="text-rose-300">{prediction.dataLossProbability}%</strong>
                      <span className="text-slate-500">·</span>
                      Conf: <strong className="text-cyan-300">{prediction.modelConfidence}%</strong>
                    </span>
                    <span>Exposure: <strong className="text-amber-300">{prediction.estimatedFinancialImpact}</strong></span>
                  </div>

                  <div className="text-[10px] text-slate-400 truncate">
                    At-Risk Data: <span className="text-slate-300">{prediction.predictedDataLossTypes.slice(0, 3).join(' · ')}</span>
                  </div>

                  {prediction.recommendedSolutions?.[0] && (
                    <div className="text-[10px] text-emerald-300 truncate pt-1 border-t border-slate-800/70">
                      [{prediction.recommendedSolutions[0].phase}] {prediction.recommendedSolutions[0].action}
                    </div>
                  )}
                </div>
              </div>

              {/* Action Footer */}
              <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between gap-3">
                <div className="text-[10px] font-mono text-slate-400 truncate">
                  <ShieldAlert className="w-3 h-3 inline mr-1 text-amber-400" />
                  Scenario: <span className="text-slate-300">{dataset.sampleIncident.title}</span>
                </div>

                <button
                  onClick={() => handleSimulate(dataset, idx)}
                  disabled={isSimulating}
                  className="px-3 py-1.5 rounded-lg bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white text-xs font-bold shadow-md shadow-cyan-950/40 flex items-center gap-1.5 transition-all cursor-pointer shrink-0 disabled:opacity-50"
                >
                  {isSimulating ? (
                    <>
                      <CheckCircle2 className="w-3.5 h-3.5 animate-pulse" />
                      <span>Ingesting...</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5" />
                      <span>Simulate Incident &amp; Run ML</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <div className="bg-slate-950 border border-slate-800 rounded-xl p-10 text-center space-y-2">
          <p className="text-sm font-semibold text-slate-200">No datasets match your current filter</p>
          <p className="text-xs text-slate-400 font-mono">Try clearing the search query or selecting ALL domains.</p>
        </div>
      )}
    </div>
  );
};
