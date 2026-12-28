import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { DELIVERABLES, INCIDENT_SEVERITIES } from '../data/blueprintData';
import { CompanyContext } from '../types/blueprint';
import { SectionHeader } from './SectionHeader';

interface IncidentSectionProps {
  context: CompanyContext;
}

export function IncidentSection({ context }: IncidentSectionProps) {
  const [copiedTemplate, setCopiedTemplate] = useState(false);

  const notificationTemplate = `ASSUNTO: Comunicação de Incidente de Segurança envolvendo Dados Pessoais — ${context.empresa}

1. Identificação do Controlador e Encarregado (DPO):
   - Organização: ${context.empresa}
   - DPO / Canal de contato: [INSERIR NOME, E-MAIL E TELEFONE DO DPO]

2. Natureza do Incidente (preenchimento factual):
   - Data/hora da detecção: [DD/MM/AAAA HH:MM UTC]
   - Agente(s) / trace_id afetado(s): [LISTAR IDs]
   - Categorias de dados pessoais envolvidos: [DETALHAR — indicar se há dados sensíveis]
   - Número estimado de titulares afetados: [INSERIR MÉTRICA]

3. Riscos e Consequências Prováveis:
   - [Descrever de forma objetiva os riscos potenciais aos titulares afetados]

4. Medidas Técnicas e Organizacionais Adotadas:
   - Contenção: revogação de tokens RFC 8693, suspensão do agente afetado e isolamento do Gateway MCP.
   - Preservação forense: snapshot imutável (WORM) mantido para auditoria.
   - Remediação e prevenção: [DESCREVER AÇÕES CORRETIVAS E RETESTE].

5. Orientações aos Titulares (quando aplicável):
   - Linguagem clara sobre medidas de proteção recomendadas e canal dedicado de atendimento.`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(notificationTemplate);
      setCopiedTemplate(true);
      setTimeout(() => setCopiedTemplate(false), 2000);
    } catch {
      // ignore
    }
  };

  return (
    <section id="d08" className="print-break">
      <SectionHeader
        meta={DELIVERABLES[7]}
        subtitle="Procedimento operacional para detecção, contenção rápida de agentes, preservação forense e comunicação de incidentes com risco relevante à ANPD e aos titulares afetados."
      />

      {/* Timeline Strip */}
      <div className="mb-8 grid grid-cols-1 gap-4 border-y border-slate-200 py-5 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="font-mono-num text-xs font-semibold text-[#1E3A8A]">T + 0 a 15 min</div>
          <div className="mt-1 text-sm font-semibold text-slate-900">Detectar e classificar</div>
          <p className="mt-1 text-xs leading-relaxed text-slate-600">
            Alerta automático no SIEM/OpenTelemetry abre chamado e classifica severidade S1–S4.
          </p>
        </div>
        <div>
          <div className="font-mono-num text-xs font-semibold text-[#1E3A8A]">T + 15 a 30 min</div>
          <div className="mt-1 text-sm font-semibold text-slate-900">Conter (Kill Switch)</div>
          <p className="mt-1 text-xs leading-relaxed text-slate-600">
            Suspender agente, revogar credenciais RFC 8693, ativar fallback humano e preservar trilha WORM.
          </p>
        </div>
        <div>
          <div className="font-mono-num text-xs font-semibold text-[#1E3A8A]">Até 24h</div>
          <div className="mt-1 text-sm font-semibold text-slate-900">Parecer DPO e Jurídico</div>
          <p className="mt-1 text-xs leading-relaxed text-slate-600">
            Avaliar materialidade, dados afetados e existência de risco ou dano relevante aos titulares.
          </p>
        </div>
        <div>
          <div className="font-mono-num text-xs font-semibold text-[#1E3A8A]">Ref. 3 dias úteis*</div>
          <div className="mt-1 text-sm font-semibold text-slate-900">ANPD e Titulares</div>
          <p className="mt-1 text-xs leading-relaxed text-slate-600">
            Havendo risco relevante, notificar ANPD e titulares. *Validar prazo vigente (Res. CD/ANPD nº 15/2024) com Jurídico.
          </p>
        </div>
      </div>

      {/* Severity Matrix */}
      <h3 className="mb-3 text-sm font-semibold text-slate-900">
        Classificação de severidade e obrigações de comunicação
      </h3>
      <div className="mb-8 overflow-x-auto rounded-md border border-slate-200 bg-white">
        <table className="w-full min-w-[880px] border-collapse text-left text-xs">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50 text-slate-600">
              <th className="px-3.5 py-3 font-semibold">Severidade</th>
              <th className="px-3.5 py-3 font-semibold">Critérios de enquadramento</th>
              <th className="px-3.5 py-3 font-semibold">SLA contenção</th>
              <th className="px-3.5 py-3 font-semibold">Avaliação ANPD</th>
              <th className="px-3.5 py-3 font-semibold">Titulares</th>
              <th className="px-3.5 py-3 font-semibold">Ações imediatas</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {INCIDENT_SEVERITIES.map((sev) => (
              <tr key={sev.level} className="align-top hover:bg-slate-50/70">
                <td
                  className={`whitespace-nowrap px-3.5 py-3.5 font-semibold ${
                    sev.level.startsWith('S1')
                      ? 'text-red-700'
                      : sev.level.startsWith('S2')
                      ? 'text-amber-700'
                      : 'text-slate-700'
                  }`}
                >
                  {sev.level}
                </td>
                <td className="px-3.5 py-3.5 leading-relaxed text-slate-700">{sev.criteria}</td>
                <td className="whitespace-nowrap px-3.5 py-3.5 font-mono-num text-slate-800">
                  {sev.containmentSla}
                </td>
                <td className="px-3.5 py-3.5 leading-relaxed text-slate-600">
                  {sev.anpdAssessment}
                </td>
                <td className="px-3.5 py-3.5 leading-relaxed text-slate-600">
                  {sev.subjectNotification}
                </td>
                <td className="px-3.5 py-3.5 leading-relaxed text-slate-700">
                  {sev.immediateActions}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Communication Template */}
      <div className="print-avoid-break">
        <div className="mb-2 flex items-center justify-between gap-4">
          <h3 className="text-sm font-semibold text-slate-900">
            Modelo base de notificação (ANPD / registro interno de incidente)
          </h3>
          <button
            type="button"
            onClick={handleCopy}
            className="no-print inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50"
          >
            {copiedTemplate ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-700" />
                Copiado
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                Copiar modelo
              </>
            )}
          </button>
        </div>
        <div className="overflow-x-auto rounded-md border border-slate-200 bg-slate-50 p-4">
          <pre className="whitespace-pre-wrap font-mono-num text-[11px] leading-relaxed text-slate-800">
            {notificationTemplate}
          </pre>
        </div>
      </div>
    </section>
  );
}
