import { useEffect, useState } from 'react';
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Download,
  Menu,
  Pencil,
  Printer,
  X,
} from 'lucide-react';
import { ArchitectureSection } from './components/ArchitectureSection';
import {
  AssumptionsSection,
  ExecutiveSummarySection,
  ResidualRisksSection,
} from './components/ClosingSections';
import { ContextModal } from './components/ContextModal';
import { DpiaSection } from './components/DpiaSection';
import { GlossaryModal } from './components/GlossaryModal';
import { IncidentSection } from './components/IncidentSection';
import { NhiSection } from './components/NhiSection';
import { ObservabilitySection } from './components/ObservabilitySection';
import { RisksMatrixSection } from './components/RisksMatrixSection';
import {
  AuditChecklistSection,
  RoadmapSection,
} from './components/RoadmapAuditSection';
import { RoiSection } from './components/RoiSection';
import {
  AUDIT_CHECKLIST_ITEMS,
  DEFAULT_COMPANY_CONTEXT,
  DELIVERABLES,
  INITIAL_DPIA_PROFILES,
  INITIAL_METRICS,
} from './data/blueprintData';
import {
  CompanyContext,
  DeliverableId,
  DpiaProfile,
  MetricRow,
} from './types/blueprint';
import { buildMarkdownDossier, downloadTextFile } from './utils/exportMarkdown';

const STORAGE_KEY = 'ai_agent_governance_dossier_v1';

interface PersistedState {
  context: CompanyContext;
  dpiaProfiles: DpiaProfile[];
  metrics: MetricRow[];
  checkedAuditIds: Record<string, boolean>;
  checkedGoIds: Record<string, boolean>;
}

function loadInitialState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) throw new Error('empty');
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    return {
      context: { ...DEFAULT_COMPANY_CONTEXT, ...(parsed.context ?? {}) },
      dpiaProfiles:
        Array.isArray(parsed.dpiaProfiles) && parsed.dpiaProfiles.length > 0
          ? parsed.dpiaProfiles
          : INITIAL_DPIA_PROFILES,
      metrics:
        Array.isArray(parsed.metrics) && parsed.metrics.length > 0
          ? parsed.metrics
          : INITIAL_METRICS,
      checkedAuditIds: parsed.checkedAuditIds ?? {},
      checkedGoIds: parsed.checkedGoIds ?? {},
    };
  } catch {
    return {
      context: DEFAULT_COMPANY_CONTEXT,
      dpiaProfiles: INITIAL_DPIA_PROFILES,
      metrics: INITIAL_METRICS,
      checkedAuditIds: {},
      checkedGoIds: {},
    };
  }
}

export default function App() {
  const [state, setState] = useState<PersistedState>(loadInitialState);
  const [activeId, setActiveId] = useState<DeliverableId>('d01');
  const [viewMode, setViewMode] = useState<'single' | 'all'>('single');
  const [contextOpen, setContextOpen] = useState(false);
  const [glossaryOpen, setGlossaryOpen] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage quota errors
    }
  }, [state]);

  const navigateTo = (id: DeliverableId) => {
    setActiveId(id);
    setMobileNavOpen(false);
    if (viewMode === 'all') {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentIndex = DELIVERABLES.findIndex((d) => d.id === activeId);
  const prevDeliverable = currentIndex > 0 ? DELIVERABLES[currentIndex - 1] : null;
  const nextDeliverable =
    currentIndex < DELIVERABLES.length - 1 ? DELIVERABLES[currentIndex + 1] : null;

  const checkedAuditCount = AUDIT_CHECKLIST_ITEMS.filter(
    (item) => state.checkedAuditIds[item.id]
  ).length;

  const handleExportMarkdown = () => {
    const md = buildMarkdownDossier(state);
    downloadTextFile('dossie-governanca-agentes-ia.md', md);
  };

  const renderSection = (id: DeliverableId) => {
    switch (id) {
      case 'd01':
        return (
          <ExecutiveSummarySection
            context={state.context}
            onEditContext={() => setContextOpen(true)}
            onNavigate={navigateTo}
          />
        );
      case 'd02':
        return <ArchitectureSection />;
      case 'd03':
        return <RisksMatrixSection />;
      case 'd04':
        return (
          <DpiaSection
            profiles={state.dpiaProfiles}
            onChange={(dpiaProfiles) => setState((prev) => ({ ...prev, dpiaProfiles }))}
          />
        );
      case 'd05':
        return <NhiSection />;
      case 'd06':
        return <ObservabilitySection />;
      case 'd07':
        return (
          <RoiSection
            metrics={state.metrics}
            onChangeMetrics={(metrics) => setState((prev) => ({ ...prev, metrics }))}
          />
        );
      case 'd08':
        return <IncidentSection context={state.context} />;
      case 'd09':
        return (
          <RoadmapSection
            checkedGoIds={state.checkedGoIds}
            onToggleGo={(goId) =>
              setState((prev) => ({
                ...prev,
                checkedGoIds: { ...prev.checkedGoIds, [goId]: !prev.checkedGoIds[goId] },
              }))
            }
          />
        );
      case 'd10':
        return (
          <AuditChecklistSection
            checkedAuditIds={state.checkedAuditIds}
            onToggleAudit={(audId) =>
              setState((prev) => ({
                ...prev,
                checkedAuditIds: {
                  ...prev.checkedAuditIds,
                  [audId]: !prev.checkedAuditIds[audId],
                },
              }))
            }
            onResetAudit={() => setState((prev) => ({ ...prev, checkedAuditIds: {} }))}
          />
        );
      case 'd11':
        return <ResidualRisksSection />;
      case 'd12':
        return <AssumptionsSection />;
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F9FB] text-[#0F172A]">
      {/* Strict 3-zone Top Bar */}
      <header className="no-print sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
          {/* Zone 1: Single-line brand wordmark */}
          <a
            href="#d01"
            onClick={(e) => {
              e.preventDefault();
              navigateTo('d01');
            }}
            className="font-editorial shrink-0 whitespace-nowrap text-lg font-medium tracking-tight text-slate-900"
          >
            Governança IA
          </a>

          {/* Zone 2: 4 concise single-line nav links */}
          <nav className="hidden items-center gap-6 text-sm font-medium text-slate-600 md:flex">
            <button
              type="button"
              onClick={() => navigateTo('d01')}
              className={`shrink-0 whitespace-nowrap transition-colors hover:text-slate-900 ${
                activeId === 'd01' ? 'text-[#1E3A8A]' : ''
              }`}
            >
              Sumário
            </button>
            <button
              type="button"
              onClick={() => navigateTo('d02')}
              className={`shrink-0 whitespace-nowrap transition-colors hover:text-slate-900 ${
                activeId === 'd02' ? 'text-[#1E3A8A]' : ''
              }`}
            >
              Arquitetura
            </button>
            <button
              type="button"
              onClick={() => navigateTo('d03')}
              className={`shrink-0 whitespace-nowrap transition-colors hover:text-slate-900 ${
                activeId === 'd03' || activeId === 'd04' ? 'text-[#1E3A8A]' : ''
              }`}
            >
              Riscos e LGPD
            </button>
            <button
              type="button"
              onClick={() => navigateTo('d07')}
              className={`shrink-0 whitespace-nowrap transition-colors hover:text-slate-900 ${
                activeId === 'd07' || activeId === 'd09' ? 'text-[#1E3A8A]' : ''
              }`}
            >
              ROI e Roadmap
            </button>
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={handleExportMarkdown}
              className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md bg-[#1E3A8A] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#172E6E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A8A]/40"
            >
              <Download className="h-3.5 w-3.5" />
              Exportar Dossiê
            </button>
          </div>
        </div>
      </header>

      {/* Main Layout */}
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        {/* Workspace Utility Strip below Top Bar */}
        <div className="no-print flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 py-3">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileNavOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 lg:hidden"
            >
              <Menu className="h-3.5 w-3.5" />
              Índice (12)
            </button>
            <div className="inline-flex gap-1 rounded-lg bg-slate-200/70 p-0.5">
              <button
                type="button"
                onClick={() => setViewMode('single')}
                className={`whitespace-nowrap rounded-md px-3 py-1 text-xs font-medium transition-colors ${
                  viewMode === 'single'
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Por entregável
              </button>
              <button
                type="button"
                onClick={() => setViewMode('all')}
                className={`whitespace-nowrap rounded-md px-3 py-1 text-xs font-medium transition-colors ${
                  viewMode === 'all'
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Dossiê completo (1–12)
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setContextOpen(true)}
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-md border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50"
            >
              <Pencil className="h-3.5 w-3.5" />
              Contexto da empresa
            </button>
            <button
              type="button"
              onClick={() => setGlossaryOpen(true)}
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-md border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50"
            >
              <BookOpen className="h-3.5 w-3.5" />
              Glossário
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-md border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50"
            >
              <Printer className="h-3.5 w-3.5" />
              Imprimir / PDF
            </button>
          </div>
        </div>

        <div className="flex gap-10 py-8 lg:py-10">
          {/* Desktop Sticky Sidebar: 12 Mandatory Deliverables */}
          <aside className="no-print hidden w-[264px] shrink-0 lg:block">
            <nav
              aria-label="Índice dos 12 entregáveis"
              className="sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto pr-2"
            >
              <div className="mb-3 text-xs font-semibold text-slate-500">
                Entregáveis obrigatórios
              </div>
              <ol className="space-y-0.5">
                {DELIVERABLES.map((item) => {
                  const active = activeId === item.id;
                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => navigateTo(item.id)}
                        className={`flex w-full items-baseline gap-2.5 rounded-md px-2.5 py-2 text-left text-xs transition-colors ${
                          active
                            ? 'bg-white font-semibold text-[#1E3A8A] shadow-[0_1px_2px_rgba(15,23,42,0.06)]'
                            : 'text-slate-600 hover:bg-slate-200/50 hover:text-slate-900'
                        }`}
                      >
                        <span className="shrink-0 font-mono-num text-[11px] text-slate-400">
                          {item.number}
                        </span>
                        <span className="truncate">{item.shortTitle}</span>
                      </button>
                    </li>
                  );
                })}
              </ol>

              <div className="mt-6 border-t border-slate-200 pt-4 text-[11px] leading-relaxed text-slate-500">
                <div className="flex justify-between">
                  <span>Auditoria piloto</span>
                  <span className="font-mono-num font-medium text-slate-700">
                    {checkedAuditCount}/{AUDIT_CHECKLIST_ITEMS.length}
                  </span>
                </div>
                <p className="mt-2">
                  Alterações no contexto, DPIA, baselines e checklists ficam salvas neste navegador.
                </p>
              </div>
            </nav>
          </aside>

          {/* Main Document Canvas */}
          <main className="min-w-0 flex-1">
            {viewMode === 'single' ? (
              <div>
                {renderSection(activeId)}

                {/* Previous / Next Deliverable Footer Nav */}
                <div className="no-print mt-12 flex items-center justify-between gap-4 border-t border-slate-200 pt-6">
                  {prevDeliverable ? (
                    <button
                      type="button"
                      onClick={() => navigateTo(prevDeliverable.id)}
                      className="inline-flex items-center gap-2 text-left text-xs text-slate-600 transition-colors hover:text-slate-900"
                    >
                      <ChevronLeft className="h-4 w-4 shrink-0" />
                      <span>
                        <span className="block text-[11px] text-slate-400">Anterior</span>
                        <span className="font-medium text-slate-900">
                          {prevDeliverable.number}. {prevDeliverable.shortTitle}
                        </span>
                      </span>
                    </button>
                  ) : (
                    <div />
                  )}

                  {nextDeliverable ? (
                    <button
                      type="button"
                      onClick={() => navigateTo(nextDeliverable.id)}
                      className="inline-flex items-center gap-2 text-right text-xs text-slate-600 transition-colors hover:text-slate-900"
                    >
                      <span>
                        <span className="block text-[11px] text-slate-400">Próximo</span>
                        <span className="font-medium text-slate-900">
                          {nextDeliverable.number}. {nextDeliverable.shortTitle}
                        </span>
                      </span>
                      <ChevronRight className="h-4 w-4 shrink-0" />
                    </button>
                  ) : (
                    <div />
                  )}
                </div>
              </div>
            ) : (
              <div className="space-y-20">
                {DELIVERABLES.map((item) => (
                  <div key={item.id}>{renderSection(item.id)}</div>
                ))}
              </div>
            )}

            <footer className="mt-16 border-t border-slate-200 py-6 text-xs text-slate-500">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span>
                  Programa de Liderança e Orquestração de Agentes de IA · Referências: LGPD, ANPD, OWASP Agentic Top 10, NIST AI RMF e CSF 2.0
                </span>
                <span>Valores não informados mantidos como [INSERIR MÉTRICA]</span>
              </div>
            </footer>
          </main>
        </div>
      </div>

      {/* Mobile Deliverable Drawer */}
      {mobileNavOpen && (
        <div
          className="fixed inset-0 z-50 flex bg-slate-900/40 backdrop-blur-[1px] lg:hidden"
          onClick={() => setMobileNavOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Índice dos 12 entregáveis"
        >
          <div
            className="flex h-full w-72 flex-col bg-white shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
              <span className="text-sm font-semibold text-slate-900">12 Entregáveis</span>
              <button
                type="button"
                onClick={() => setMobileNavOpen(false)}
                className="rounded-md p-1.5 text-slate-500 hover:bg-slate-100"
                aria-label="Fechar índice"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <ol className="flex-1 space-y-0.5 overflow-y-auto p-3">
              {DELIVERABLES.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => navigateTo(item.id)}
                    className={`flex w-full items-baseline gap-2.5 rounded-md px-3 py-2.5 text-left text-xs ${
                      activeId === item.id
                        ? 'bg-slate-100 font-semibold text-[#1E3A8A]'
                        : 'text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <span className="font-mono-num text-[11px] text-slate-400">
                      {item.number}
                    </span>
                    <span>{item.title}</span>
                  </button>
                </li>
              ))}
            </ol>
          </div>
        </div>
      )}

      <ContextModal
        open={contextOpen}
        onClose={() => setContextOpen(false)}
        context={state.context}
        onChange={(context) => setState((prev) => ({ ...prev, context }))}
      />
      <GlossaryModal open={glossaryOpen} onClose={() => setGlossaryOpen(false)} />
    </div>
  );
}
