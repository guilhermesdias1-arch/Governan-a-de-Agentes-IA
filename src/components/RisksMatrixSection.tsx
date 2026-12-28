import { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import { DELIVERABLES, RISK_CONTROLS } from '../data/blueprintData';
import { RiskControl } from '../types/blueprint';
import { SectionHeader } from './SectionHeader';

export function RisksMatrixSection() {
  const [categoryFilter, setCategoryFilter] = useState<'Todos' | RiskControl['category']>('Todos');
  const [severityFilter, setSeverityFilter] = useState<'Todas' | RiskControl['severity']>('Todas');
  const [query, setQuery] = useState('');
  const [selectedRisk, setSelectedRisk] = useState<RiskControl | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return RISK_CONTROLS.filter((item) => {
      if (categoryFilter !== 'Todos' && item.category !== categoryFilter) return false;
      if (severityFilter !== 'Todas' && item.severity !== severityFilter) return false;
      if (!q) return true;
      return (
        item.id.toLowerCase().includes(q) ||
        item.riskName.toLowerCase().includes(q) ||
        item.frameworkRef.toLowerCase().includes(q) ||
        item.controlDescription.toLowerCase().includes(q) ||
        item.layer.toLowerCase().includes(q)
      );
    });
  }, [categoryFilter, severityFilter, query]);

  const severityTextClass = (severity: RiskControl['severity']) => {
    if (severity === 'Crítica') return 'text-red-700 font-semibold';
    if (severity === 'Alta') return 'text-amber-700 font-semibold';
    return 'text-slate-600 font-medium';
  };

  return (
    <section id="d03" className="print-break">
      <SectionHeader
        meta={DELIVERABLES[2]}
        subtitle="Controles determinísticos posicionados fora do loop do LLM, mapeados ao OWASP Top 10 para Aplicações Agentic, à LGPD/ANPD e ao NIST AI RMF / CSF 2.0."
      />

      {/* Filter Toolbar */}
      <div className="no-print mb-5 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1">
          {(['Todos', 'OWASP Agentic', 'LGPD', 'Segurança de Infraestrutura'] as const).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategoryFilter(cat)}
              className={`whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                categoryFilter === cat
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            value={severityFilter}
            onChange={(e) => setSeverityFilter(e.target.value as typeof severityFilter)}
            aria-label="Filtrar por severidade"
            className="rounded-md border border-slate-200 bg-white px-3 py-2 text-xs text-slate-700 focus:border-[#1E3A8A] focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/15"
          >
            <option value="Todas">Todas severidades</option>
            <option value="Crítica">Crítica</option>
            <option value="Alta">Alta</option>
            <option value="Média">Média</option>
          </select>

          <div className="relative min-w-[220px] flex-1 sm:flex-none">
            <Search className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar risco, OWASP, LGPD..."
              className="w-full rounded-md border border-slate-200 bg-white py-2 pr-3 pl-8 text-xs text-slate-900 placeholder:text-slate-400 focus:border-[#1E3A8A] focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/15"
            />
          </div>
        </div>
      </div>

      <p className="no-print mb-3 text-xs text-slate-500">
        Exibindo {filtered.length} de {RISK_CONTROLS.length} controles · Clique em uma linha para inspecionar o mecanismo determinístico completo.
      </p>

      {/* Matrix Table */}
      <div className="overflow-x-auto rounded-md border border-slate-200 bg-white">
        <table className="w-full min-w-[920px] border-collapse text-left text-xs">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50 text-slate-600">
              <th className="px-3.5 py-3 font-semibold">ID</th>
              <th className="px-3.5 py-3 font-semibold">Risco endereçado / Referência</th>
              <th className="px-3.5 py-3 font-semibold">Severidade</th>
              <th className="px-3.5 py-3 font-semibold">Camada responsável</th>
              <th className="px-3.5 py-3 font-semibold">Evidência de auditoria</th>
              <th className="px-3.5 py-3 font-semibold">Métrica de verificação</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-4 py-10 text-center text-sm text-slate-500">
                  Nenhum risco corresponde aos filtros aplicados.
                </td>
              </tr>
            ) : (
              filtered.map((item) => (
                <tr
                  key={item.id}
                  onClick={() => setSelectedRisk(item)}
                  className="cursor-pointer align-top transition-colors hover:bg-slate-50"
                >
                  <td className="whitespace-nowrap px-3.5 py-3.5 font-mono-num font-medium text-slate-500">
                    {item.id}
                  </td>
                  <td className="px-3.5 py-3.5">
                    <div className="font-semibold text-slate-900">{item.riskName}</div>
                    <div className="mt-1 text-[11px] text-slate-500">
                      {item.category} · {item.frameworkRef}
                    </div>
                  </td>
                  <td className={`whitespace-nowrap px-3.5 py-3.5 ${severityTextClass(item.severity)}`}>
                    {item.severity}
                  </td>
                  <td className="px-3.5 py-3.5 text-slate-700">{item.layer}</td>
                  <td className="px-3.5 py-3.5 leading-relaxed text-slate-600">
                    {item.auditEvidence}
                  </td>
                  <td className="px-3.5 py-3.5 leading-relaxed text-slate-700">
                    {item.verificationMetric}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Detail Drawer */}
      {selectedRisk && (
        <div
          className="no-print fixed inset-0 z-50 flex justify-end bg-slate-900/35 backdrop-blur-[1px]"
          onClick={() => setSelectedRisk(null)}
          role="dialog"
          aria-modal="true"
          aria-label={`Detalhes do controle ${selectedRisk.id}`}
        >
          <div
            className="flex h-full w-full max-w-md flex-col border-l border-slate-200 bg-white shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between border-b border-slate-200 px-6 py-4">
              <div>
                <div className="text-xs font-medium text-slate-500">
                  {selectedRisk.id} · {selectedRisk.category} · {selectedRisk.severity}
                </div>
                <h3 className="mt-1 font-editorial text-lg font-medium text-slate-900">
                  {selectedRisk.riskName}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedRisk(null)}
                className="rounded-md p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
                aria-label="Fechar detalhes"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="flex-1 space-y-5 overflow-y-auto px-6 py-5 text-sm">
              <div>
                <div className="text-xs font-medium text-slate-500">Referência normativa</div>
                <p className="mt-1 font-mono-num text-xs text-slate-800">
                  {selectedRisk.frameworkRef}
                </p>
              </div>
              <div>
                <div className="text-xs font-medium text-slate-500">Descrição do controle</div>
                <p className="mt-1 leading-relaxed text-slate-700">
                  {selectedRisk.controlDescription}
                </p>
              </div>
              <div>
                <div className="text-xs font-medium text-slate-500">
                  Mecanismo determinístico (fora do loop do LLM)
                </div>
                <p className="mt-1 rounded-md border border-slate-200 bg-slate-50 p-3 text-xs leading-relaxed text-slate-800">
                  {selectedRisk.deterministicMechanism}
                </p>
              </div>
              <div>
                <div className="text-xs font-medium text-slate-500">Camada responsável</div>
                <p className="mt-1 text-slate-800">{selectedRisk.layer}</p>
              </div>
              <div>
                <div className="text-xs font-medium text-slate-500">Evidência de auditoria</div>
                <p className="mt-1 leading-relaxed text-slate-700">{selectedRisk.auditEvidence}</p>
              </div>
              <div>
                <div className="text-xs font-medium text-slate-500">Métrica de verificação</div>
                <p className="mt-1 leading-relaxed text-slate-700">
                  {selectedRisk.verificationMetric}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
