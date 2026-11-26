import React, { useState, useMemo, useRef, useEffect } from 'react';
import {
  Play,
  RotateCcw,
  User,
  Plus,
  Menu,
  Search,
  ShieldAlert,
  Layers,
  Lock,
  X,
  ArrowRight
} from 'lucide-react';
import { Incident, Finding, EvidenceRecord } from '../types';
import { NavItem } from './Sidebar';
import { searchAcrossSecurityData } from '../services/globalSearch';

interface HeaderProps {
  onOpenCreate: () => void;
  onRunDemoLoop: () => void;
  onResetDemo: () => void;
  currentRole: string;
  onChangeRole: (role: string) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onToggleMobileMenu?: () => void;
  incidents?: Incident[];
  findings?: Finding[];
  evidence?: EvidenceRecord[];
  onSelectIncident?: (incidentId: string) => void;
  onNavigateTab?: (tab: NavItem) => void;
}

type SearchCategoryFilter = 'ALL' | 'INCIDENTS' | 'FINDINGS' | 'EVIDENCE';

export const Header: React.FC<HeaderProps> = ({
  onOpenCreate,
  onRunDemoLoop,
  onResetDemo,
  currentRole,
  onChangeRole,
  searchQuery,
  onSearchChange,
  onToggleMobileMenu,
  incidents = [],
  findings = [],
  evidence = [],
  onSelectIncident,
  onNavigateTab
}) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState<boolean>(false);
  const [activeCategory, setActiveCategory] = useState<SearchCategoryFilter>('ALL');
  const searchContainerRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const searchResults = useMemo(
    () =>
      searchAcrossSecurityData(searchQuery, {
        incidents,
        findings,
        evidence
      }),
    [searchQuery, incidents, findings, evidence]
  );

  const hasQuery = searchQuery.trim().length > 0;
  const showModal = isDropdownOpen && hasQuery;

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        searchContainerRef.current &&
        !searchContainerRef.current.contains(event.target as Node)
      ) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Keyboard shortcuts: Cmd/Ctrl+K focuses global search, Escape closes dropdown
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        searchInputRef.current?.focus();
        if (searchQuery.trim().length > 0) {
          setIsDropdownOpen(true);
        }
      } else if (event.key === 'Escape' && isDropdownOpen) {
        setIsDropdownOpen(false);
        searchInputRef.current?.blur();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isDropdownOpen, searchQuery]);

  const handleInputChange = (value: string) => {
    onSearchChange(value);
    setIsDropdownOpen(value.trim().length > 0);
  };

  const handleClearSearch = () => {
    onSearchChange('');
    setIsDropdownOpen(false);
    setActiveCategory('ALL');
  };

  const handleSelectIncidentResult = (incidentId: string) => {
    setIsDropdownOpen(false);
    if (onSelectIncident) {
      onSelectIncident(incidentId);
    }
  };

  const handleSelectFindingResult = () => {
    setIsDropdownOpen(false);
    if (onNavigateTab) {
      onNavigateTab('findings');
    }
  };

  const handleSelectEvidenceResult = () => {
    setIsDropdownOpen(false);
    if (onNavigateTab) {
      onNavigateTab('evidence');
    }
  };

  const visibleIncidents =
    activeCategory === 'ALL'
      ? searchResults.incidents.slice(0, 5)
      : activeCategory === 'INCIDENTS'
      ? searchResults.incidents
      : [];

  const visibleFindings =
    activeCategory === 'ALL'
      ? searchResults.findings.slice(0, 4)
      : activeCategory === 'FINDINGS'
      ? searchResults.findings
      : [];

  const visibleEvidence =
    activeCategory === 'ALL'
      ? searchResults.evidence.slice(0, 4)
      : activeCategory === 'EVIDENCE'
      ? searchResults.evidence
      : [];

  return (
    <header className="min-h-14 py-2 bg-slate-950/95 border-b border-slate-800/80 px-3 sm:px-4 flex flex-wrap items-center justify-between gap-2.5 sticky top-0 z-30 backdrop-blur-md">
      {/* Left: Mobile Menu Toggle + Title / Tagline */}
      <div className="flex items-center gap-2.5">
        {onToggleMobileMenu && (
          <button
            onClick={onToggleMobileMenu}
            className="md:hidden p-2 rounded-lg text-slate-300 hover:text-white bg-slate-900 border border-slate-800 hover:border-slate-700 transition-colors focus:outline-none cursor-pointer"
            aria-label="Open navigation menu"
          >
            <Menu className="w-4 h-4 text-cyan-400" />
          </button>
        )}

        {/* Mobile Mini Brand Badge */}
        <div className="flex items-center gap-2 md:hidden">
          <div className="w-7 h-7 rounded-md bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-slate-950 font-black text-xs shadow-sm shadow-cyan-500/20">
            MF
          </div>
          <span className="font-bold text-slate-200 text-xs tracking-wider">MEMORY FORGE</span>
        </div>

        {/* Desktop Tagline */}
        <span className="text-xs text-slate-300 hidden lg:inline">
          <span className="text-slate-400 font-medium">Memory Forge:</span> "Turn Security Incidents Into Organizational Memory."
        </span>
      </div>

      {/* Center Global Search + Dropdown Results Modal */}
      <div ref={searchContainerRef} className="order-3 sm:order-2 w-full sm:w-auto flex-1 max-w-md relative">
        <div className="relative flex items-center">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 pointer-events-none" />
          <input
            ref={searchInputRef}
            type="text"
            value={searchQuery}
            onChange={(e) => handleInputChange(e.target.value)}
            onFocus={() => {
              if (hasQuery) setIsDropdownOpen(true);
            }}
            placeholder="Search incidents, findings, or evidence records..."
            aria-label="Global search across incidents, findings, and evidence records"
            data-testid="global-search-input"
            className="w-full bg-slate-900/90 border border-slate-800 rounded-md py-1.5 pl-8 pr-16 text-xs text-slate-200 placeholder-slate-400 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all font-mono"
          />
          {hasQuery ? (
            <button
              type="button"
              onClick={handleClearSearch}
              aria-label="Clear search"
              className="absolute right-2.5 text-slate-400 hover:text-slate-200 p-0.5 rounded hover:bg-slate-800 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          ) : (
            <span className="hidden md:inline-flex items-center px-1.5 py-0.5 rounded text-[9px] font-mono text-slate-500 bg-slate-950 border border-slate-800 absolute right-2 pointer-events-none">
              ⌘K
            </span>
          )}
        </div>

        {/* Real-Time Global Search Dropdown Modal */}
        {showModal && (
          <div
            data-testid="global-search-dropdown"
            role="dialog"
            aria-label="Global search results"
            className="absolute left-0 right-0 sm:w-[540px] sm:max-w-[90vw] mt-2 bg-slate-950 border border-slate-700/90 rounded-xl shadow-2xl shadow-black/80 z-50 overflow-hidden"
          >
            {/* Dropdown Header & Category Filter Tabs */}
            <div className="px-3.5 py-2.5 bg-slate-900/90 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2">
              <div className="text-[11px] font-mono text-slate-300">
                <span className="text-cyan-400 font-bold">{searchResults.totalMatches}</span>{' '}
                {searchResults.totalMatches === 1 ? 'result' : 'results'} across workspace
              </div>

              <div className="flex items-center gap-1 text-[10px] font-mono">
                {[
                  { id: 'ALL', label: `All (${searchResults.totalMatches})` },
                  { id: 'INCIDENTS', label: `Incidents (${searchResults.incidents.length})` },
                  { id: 'FINDINGS', label: `Findings (${searchResults.findings.length})` },
                  { id: 'EVIDENCE', label: `Evidence (${searchResults.evidence.length})` }
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveCategory(tab.id as SearchCategoryFilter)}
                    className={`px-2 py-0.5 rounded transition-colors cursor-pointer ${
                      activeCategory === tab.id
                        ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-semibold'
                        : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800 border border-transparent'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Results Body */}
            <div className="max-h-[420px] overflow-y-auto divide-y divide-slate-800/70">
              {searchResults.totalMatches === 0 ? (
                <div className="py-8 px-4 text-center space-y-1">
                  <div className="text-xs font-semibold text-slate-300">
                    No matching records found
                  </div>
                  <p className="text-[11px] text-slate-500 font-mono">
                    No incidents, findings, or evidence records matched "{searchQuery.trim()}".
                  </p>
                </div>
              ) : (
                <>
                  {/* Incidents Group */}
                  {visibleIncidents.length > 0 && (
                    <div className="p-2.5 space-y-1.5">
                      <div className="px-2 flex items-center justify-between text-[10px] font-mono uppercase tracking-wider text-cyan-400 font-bold">
                        <span className="flex items-center gap-1.5">
                          <ShieldAlert className="w-3 h-3" />
                          Incidents ({searchResults.incidents.length})
                        </span>
                        {activeCategory === 'ALL' && searchResults.incidents.length > 5 && (
                          <button
                            type="button"
                            onClick={() => setActiveCategory('INCIDENTS')}
                            className="text-slate-400 hover:text-cyan-300 lowercase font-normal cursor-pointer"
                          >
                            view all
                          </button>
                        )}
                      </div>

                      {visibleIncidents.map((inc) => (
                        <button
                          key={inc.id}
                          type="button"
                          onClick={() => handleSelectIncidentResult(inc.id)}
                          className="w-full text-left px-2.5 py-2 rounded-lg hover:bg-slate-900 border border-transparent hover:border-slate-800 transition-colors flex items-center justify-between gap-3 cursor-pointer group"
                        >
                          <div className="min-w-0 space-y-0.5">
                            <div className="flex items-center gap-2 text-[11px] font-mono">
                              <span className="text-cyan-400 font-bold">{inc.id}</span>
                              <span className={`px-1.5 py-0.2 rounded text-[9px] font-bold ${
                                inc.severity === 'CRITICAL' ? 'bg-rose-500/20 text-rose-300' :
                                inc.severity === 'HIGH' ? 'bg-amber-500/20 text-amber-300' :
                                'bg-blue-500/20 text-blue-300'
                              }`}>
                                {inc.severity}
                              </span>
                              <span className="text-slate-500">{inc.status}</span>
                            </div>
                            <div className="text-xs font-medium text-slate-200 truncate group-hover:text-cyan-300">
                              {inc.title}
                            </div>
                            <div className="text-[10px] font-mono text-slate-400 truncate">
                              Asset: {inc.affectedAsset} · {inc.category}
                            </div>
                          </div>
                          <ArrowRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-cyan-400 shrink-0" />
                        </button>
                      ))}
                    </div>
                  )}

                  {/* Findings Group */}
                  {visibleFindings.length > 0 && (
                    <div className="p-2.5 space-y-1.5">
                      <div className="px-2 flex items-center justify-between text-[10px] font-mono uppercase tracking-wider text-amber-400 font-bold">
                        <span className="flex items-center gap-1.5">
                          <Layers className="w-3 h-3" />
                          Findings ({searchResults.findings.length})
                        </span>
                        {activeCategory === 'ALL' && searchResults.findings.length > 4 && (
                          <button
                            type="button"
                            onClick={() => setActiveCategory('FINDINGS')}
                            className="text-slate-400 hover:text-amber-300 lowercase font-normal cursor-pointer"
                          >
                            view all
                          </button>
                        )}
                      </div>

                      {visibleFindings.map((fnd) => (
                        <button
                          key={fnd.id}
                          type="button"
                          onClick={handleSelectFindingResult}
                          className="w-full text-left px-2.5 py-2 rounded-lg hover:bg-slate-900 border border-transparent hover:border-slate-800 transition-colors flex items-center justify-between gap-3 cursor-pointer group"
                        >
                          <div className="min-w-0 space-y-0.5">
                            <div className="flex items-center gap-2 text-[11px] font-mono">
                              <span className="text-amber-400 font-bold">{fnd.id}</span>
                              <span className="text-slate-400">· {fnd.incidentId}</span>
                              <span className="text-[9px] px-1.5 py-0.2 rounded bg-slate-800 text-slate-300">
                                {fnd.status}
                              </span>
                            </div>
                            <div className="text-xs font-medium text-slate-200 truncate group-hover:text-amber-300">
                              {fnd.title}
                            </div>
                            <div className="text-[10px] font-mono text-slate-400 truncate">
                              Control: {fnd.securityControl} · {fnd.rootCause}
                            </div>
                          </div>
                          <ArrowRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-amber-400 shrink-0" />
                        </button>
                      ))}
                    </div>
                  )}

                  {/* Evidence Group */}
                  {visibleEvidence.length > 0 && (
                    <div className="p-2.5 space-y-1.5">
                      <div className="px-2 flex items-center justify-between text-[10px] font-mono uppercase tracking-wider text-emerald-400 font-bold">
                        <span className="flex items-center gap-1.5">
                          <Lock className="w-3 h-3" />
                          Evidence Records ({searchResults.evidence.length})
                        </span>
                        {activeCategory === 'ALL' && searchResults.evidence.length > 4 && (
                          <button
                            type="button"
                            onClick={() => setActiveCategory('EVIDENCE')}
                            className="text-slate-400 hover:text-emerald-300 lowercase font-normal cursor-pointer"
                          >
                            view all
                          </button>
                        )}
                      </div>

                      {visibleEvidence.map((evd) => (
                        <button
                          key={evd.id}
                          type="button"
                          onClick={handleSelectEvidenceResult}
                          className="w-full text-left px-2.5 py-2 rounded-lg hover:bg-slate-900 border border-transparent hover:border-slate-800 transition-colors flex items-center justify-between gap-3 cursor-pointer group"
                        >
                          <div className="min-w-0 space-y-0.5">
                            <div className="flex items-center gap-2 text-[11px] font-mono">
                              <span className="text-emerald-400 font-bold">{evd.id}</span>
                              <span className="text-slate-400">· {evd.relatedIncidentId}</span>
                              <span className={`text-[9px] px-1.5 py-0.2 rounded ${
                                evd.status === 'VERIFIED' ? 'bg-emerald-500/15 text-emerald-300' : 'bg-amber-500/15 text-amber-300'
                              }`}>
                                {evd.status}
                              </span>
                            </div>
                            <div className="text-xs font-medium text-slate-200 truncate group-hover:text-emerald-300">
                              {evd.title}
                            </div>
                            <div className="text-[10px] font-mono text-slate-400 truncate">
                              {evd.type} · Source: {evd.source}
                            </div>
                          </div>
                          <ArrowRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-emerald-400 shrink-0" />
                        </button>
                      ))}
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Right Action Bar */}
      <div className="order-2 sm:order-3 flex items-center gap-1.5 sm:gap-2 ml-auto sm:ml-0">
        {/* Role Selector (hidden on smallest screens to preserve space, visible sm+) */}
        <div className="hidden sm:flex items-center gap-1.5 bg-slate-900 border border-slate-800 rounded-md px-2 py-1 text-xs">
          <User className="w-3.5 h-3.5 text-slate-400" />
          <select
            value={currentRole}
            onChange={(e) => onChangeRole(e.target.value)}
            aria-label="Select security role"
            className="bg-transparent text-slate-200 text-xs focus:outline-none cursor-pointer"
          >
            <option value="Security Analyst" className="bg-slate-900 text-slate-200">Security Analyst</option>
            <option value="Security Engineer" className="bg-slate-900 text-slate-200">Security Engineer</option>
            <option value="Security Lead" className="bg-slate-900 text-slate-200">Security Lead</option>
            <option value="Compliance Analyst" className="bg-slate-900 text-slate-200">Compliance Analyst</option>
            <option value="Auditor" className="bg-slate-900 text-slate-200">Auditor</option>
          </select>
        </div>

        {/* Demo Preset Trigger */}
        <button
          onClick={onRunDemoLoop}
          className="flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-md text-xs font-medium bg-cyan-500/10 text-cyan-300 border border-cyan-500/30 hover:bg-cyan-500/20 hover:border-cyan-400 transition-all cursor-pointer"
          title="Executes the full showcase script: INC-1024 commit, then INC-1038 recall"
        >
          <Play className="w-3 h-3 text-cyan-400 fill-cyan-400/20" />
          <span className="hidden xs:inline">Demo</span>
        </button>

        {/* Reset Demo Button */}
        <button
          onClick={onResetDemo}
          className="p-1.5 rounded-md text-slate-400 hover:text-slate-200 hover:bg-slate-900 border border-transparent hover:border-slate-800 transition-all cursor-pointer"
          title="Reset to clean initial baseline"
        >
          <RotateCcw className="w-3.5 h-3.5" />
        </button>

        {/* Create Incident CTA */}
        <button
          onClick={onOpenCreate}
          className="flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-md text-xs font-semibold bg-gradient-to-r from-blue-600 to-cyan-600 text-white hover:from-blue-500 hover:to-cyan-500 shadow-md shadow-blue-900/30 transition-all cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" />
          <span className="hidden xs:inline">New</span>
          <span className="hidden md:inline">Incident</span>
        </button>
      </div>
    </header>
  );
};
