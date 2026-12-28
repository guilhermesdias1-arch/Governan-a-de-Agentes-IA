import { useState } from 'react';
import {
  AUDIT_CHECKLIST_ITEMS,
  DELIVERABLES,
  ROADMAP_PHASES,
} from '../data/blueprintData';
import { AuditChecklistItem } from '../types/blueprint';
import { SectionHeader } from './SectionHeader';

interface RoadmapSectionProps {
  checkedGoIds: Record<string, boolean>;
  onToggleGo: (id: string) => void;
}

export function RoadmapSection({ checkedGoIds, onToggleGo }: RoadmapSectionProps) {
  return (
    <section id="d09" className="print-break">
      <SectionHeader
        meta={DELIVERABLES[8]}
        subtitle="Expansão estritamente governada em três fases. A passagem para a etapa seguinte só ocorre mediante validação formal de todos os critérios Go e ausência de gatilhos No-Go."
      />

      <div className="space-y-6">
        {ROADMAP_PHASES.map((phase) => {
          const doneCount = phase.goCriteria.filter((c) => checkedGoIds[c.id]).length;
          const allDone = doneCount === phase.goCriteria.length;
          return (
            <article
              key={phase.id}
              className="rounded-md border border-slate-200 bg-white p-6 print-avoid-break"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-100 pb-4">
                <div>
                  <div className="text-xs font-medium text-slate-500">
                    {phase.phaseLabel} · {phase.timeline} · {phase.autonomyScope}
                  </div>
                  <h3 className="mt-1 font-editorial text-xl font-medium text-slate-900">
                    {phase.title}
                  </h3>
                </div>
                <div className="font-mono-num text-xs font-medium text-slate-600">
                  Critérios Go: {doneCount}/{phase.goCriteria.length}
                  {allDone ? ' · Pronta p/ avaliação' : ''}
                </div>
              </div>

              <p className="mt-4 max-w-[75ch] text-sm leading-relaxed text-slate-700">
                {phase.scope}
              </p>

              <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-3">
                <div>
                  <h4 className="mb-2 text-xs font-semibold text-slate-900">
                    Entregas principais
                  </h4>
                  <ul className="space-y-1.5 text-xs leading-relaxed text-slate-600">
                    {phase.deliverables.map((item) => (
                      <li key={item} className="flex gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-300" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="mb-2 text-xs font-semibold text-slate-900">
                    Critérios Go (marque ao comprovar)
                  </h4>
                  <div className="space-y-2">
                    {phase.goCriteria.map((criterion) => (
                      <label
                        key={criterion.id}
                        className="flex cursor-pointer items-start gap-2.5 text-xs leading-relaxed text-slate-700"
                      >
                        <input
                          type="checkbox"
                          checked={!!checkedGoIds[criterion.id]}
                          onChange={() => onToggleGo(criterion.id)}
                          className="mt-0.5 h-4 w-4 rounded border-slate-300 text-[#1E3A8A] focus:ring-[#1E3A8A]"
                        />
                        <span className={checkedGoIds[criterion.id] ? 'text-slate-900 font-medium' : ''}>
                          {criterion.text}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="mb-2 text-xs font-semibold text-red-800">
                    Gatilhos de bloqueio (No-Go)
                  </h4>
                  <ul className="space-y-1.5 text-xs leading-relaxed text-slate-600">
                    {phase.noGoTriggers.map((trigger) => (
                      <li key={trigger} className="flex gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-red-300" aria-hidden="true" />
                        <span>{trigger}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-5 border-t border-slate-100 pt-3 text-xs text-slate-500">
                <span className="font-medium text-slate-700">Política de dados:</span>{' '}
                {phase.dataPolicy} ·{' '}
                <span className="font-medium text-slate-700">Aprovadores:</span>{' '}
                {phase.approvers}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

interface AuditChecklistSectionProps {
  checkedAuditIds: Record<string, boolean>;
  onToggleAudit: (id: string) => void;
  onResetAudit: () => void;
}

export function AuditChecklistSection({
  checkedAuditIds,
  onToggleAudit,
  onResetAudit,
}: AuditChecklistSectionProps) {
  const [domainFilter, setDomainFilter] = useState<'Todos' | AuditChecklistItem['domain']>('Todos');

  const totalChecked = AUDIT_CHECKLIST_ITEMS.filter((i) => checkedAuditIds[i.id]).length;
  const visible = AUDIT_CHECKLIST_ITEMS.filter(
    (item) => domainFilter === 'Todos' || item.domain === domainFilter
  );

  return (
    <section id="d10" className="print-break">
      <SectionHeader
        meta={DELIVERABLES[9]}
        subtitle="Roteiro executável de auditoria pré-go-live da Fase 1 cobrindo conformidade LGPD, testes adversariais (Red Team), identidade não humana, MCP/A2A, explicabilidade e observabilidade."
      />

      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="no-print flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1">
          {(
            [
              'Todos',
              'LGPD',
              'Segurança e Red Team',
              'Arquitetura, NHI e Protocolos',
              'Explicabilidade',
              'Observabilidade e ROI',
            ] as const
          ).map((dom) => (
            <button
              key={dom}
              type="button"
              onClick={() => setDomainFilter(dom)}
              className={`whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                domainFilter === dom
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {dom}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3 text-xs">
          <span className="font-mono-num font-semibold text-slate-800">
            Progresso: {totalChecked}/{AUDIT_CHECKLIST_ITEMS.length} verificados
          </span>
          {totalChecked > 0 && (
            <button
              type="button"
              onClick={onResetAudit}
              className="no-print text-slate-500 underline-offset-2 hover:text-slate-900 hover:underline"
            >
              Limpar marcações
            </button>
          )}
        </div>
      </div>

      {/* Slim Progress Line */}
      <div className="mb-5 h-1.5 w-full overflow-hidden rounded-full bg-slate-200">
        <div
          className="h-full bg-[#1E3A8A] transition-transform duration-200 origin-left"
          style={{
            transform: `scaleX(${totalChecked / AUDIT_CHECKLIST_ITEMS.length})`,
          }}
        />
      </div>

      <div className="overflow-x-auto rounded-md border border-slate-200 bg-white">
        <table className="w-full min-w-[900px] border-collapse text-left text-xs">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50 text-slate-600">
              <th className="w-12 px-3.5 py-3 font-semibold">OK</th>
              <th className="px-3.5 py-3 font-semibold">Domínio / Ref.</th>
              <th className="px-3.5 py-3 font-semibold">Item de verificação</th>
              <th className="px-3.5 py-3 font-semibold">Método de teste</th>
              <th className="px-3.5 py-3 font-semibold">Evidência esperada</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {visible.map((item) => {
              const checked = !!checkedAuditIds[item.id];
              return (
                <tr
                  key={item.id}
                  onClick={() => onToggleAudit(item.id)}
                  className={`cursor-pointer align-top transition-colors hover:bg-slate-50 ${
                    checked ? 'bg-slate-50/60' : ''
                  }`}
                >
                  <td className="px-3.5 py-3.5">
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => onToggleAudit(item.id)}
                      onClick={(e) => e.stopPropagation()}
                      aria-label={`Marcar item ${item.id}`}
                      className="h-4 w-4 rounded border-slate-300 text-[#1E3A8A] focus:ring-[#1E3A8A]"
                    />
                  </td>
                  <td className="whitespace-nowrap px-3.5 py-3.5">
                    <div className="font-medium text-slate-900">{item.domain}</div>
                    <div className="mt-0.5 font-mono-num text-[11px] text-slate-500">
                      {item.controlRef}
                    </div>
                  </td>
                  <td className={`px-3.5 py-3.5 leading-relaxed ${checked ? 'text-slate-900 font-medium' : 'text-slate-800'}`}>
                    {item.item}
                  </td>
                  <td className="px-3.5 py-3.5 leading-relaxed text-slate-600">
                    {item.testMethod}
                  </td>
                  <td className="px-3.5 py-3.5 leading-relaxed text-slate-600">
                    {item.expectedEvidence}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}
