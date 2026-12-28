import { useState } from 'react';
import { DELIVERABLES, OBSERVABILITY_ALERTS } from '../data/blueprintData';
import { GlossaryTerm } from './GlossaryTerm';
import { SectionHeader } from './SectionHeader';

const TRACE_BEFORE = `{
  "trace_id": "tr_9f2a4c81e0b3",
  "span": "mcp.gateway.invoke",
  "agent_id": "agente-triagem-fase1",
  "input_payload": {
    "nome_titular": "Mariana Silva (EXEMPLO FICTÍCIO)",
    "cpf": "123.456.789-00",
    "email": "mariana@exemplo.invalid",
    "relato": "Contestação da fatura do cartão final 4912"
  }
}`;

const TRACE_AFTER = `{
  "trace_id": "tr_9f2a4c81e0b3",
  "span_id": "sp_44ab12c9",
  "agent_id": "agente-triagem-fase1",
  "human_sponsor_id": "emp_4821",
  "purpose_id": "triagem_interna",
  "legal_basis_ref": "LGPD-ROPA-014",
  "gen_ai.request.model": "modelo-pinado-v2",
  "gen_ai.usage.input_tokens": 642,
  "gen_ai.usage.output_tokens": 184,
  "pdp.verdict": "ALLOW",
  "pdp.policy_version": "cedar-2026.12.1",
  "pii_scrubbed": true,
  "input_payload_masked": {
    "nome_titular": "[NOME_MASCARADO]",
    "cpf": "[CPF_MASCARADO]",
    "email": "[EMAIL_MASCARADO]",
    "relato": "Contestação da fatura do cartão final [CARD_LAST4]"
  },
  "timestamp_utc": "2026-12-28T15:10:04.219Z",
  "worm_prev_hash": "sha256:88f1c3...a42d"
}`;

export function ObservabilitySection() {
  const [showRaw, setShowRaw] = useState(false);

  return (
    <section id="d06" className="print-break">
      <SectionHeader
        meta={DELIVERABLES[5]}
        subtitle="Telemetria unificada baseada em OpenTelemetry GenAI com trace_id correlacionado em todas as seis camadas, mascaramento obrigatório de PII antes da gravação e armazenamento imutável (WORM)."
      />

      {/* Core Pillars */}
      <div className="mb-8 grid grid-cols-1 gap-6 md:grid-cols-3">
        <div className="rounded-md border border-slate-200 bg-white p-5 print-avoid-break">
          <h3 className="text-sm font-semibold text-slate-900">
            Traces correlacionados (<GlossaryTerm term="OpenTelemetry GenAI" />)
          </h3>
          <p className="mt-2 text-xs leading-relaxed text-slate-600">
            Um único <span className="font-mono-num">trace_id</span> acompanha a requisição desde o canal de origem, passando pelo orquestrador, cada especialista (A2A), avaliação PDP (Cedar), chamada MCP, custo de tokens e eventual revisão HITL.
          </p>
        </div>
        <div className="rounded-md border border-slate-200 bg-white p-5 print-avoid-break">
          <h3 className="text-sm font-semibold text-slate-900">
            Mascaramento de <GlossaryTerm term="PII" /> na ingestão
          </h3>
          <p className="mt-2 text-xs leading-relaxed text-slate-600">
            Pipeline determinístico remove ou substitui CPF, CNPJ, nome, e-mail, telefone, conta e dados sensíveis antes da escrita em índices de log, traces ou métricas. Qualquer resíduo aciona alerta P1 imediato.
          </p>
        </div>
        <div className="rounded-md border border-slate-200 bg-white p-5 print-avoid-break">
          <h3 className="text-sm font-semibold text-slate-900">
            Trilha imutável (<GlossaryTerm term="WORM" />)
          </h3>
          <p className="mt-2 text-xs leading-relaxed text-slate-600">
            Logs de auditoria são gravados em armazenamento append-only com encadeamento SHA-256, permitindo reconstruir qualquer decisão automatizada para auditoria interna, titular ou ANPD sem risco de adulteração.
          </p>
        </div>
      </div>

      {/* Interactive PII Masking Example */}
      <div className="mb-8 print-avoid-break">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-sm font-semibold text-slate-900">
              Demonstração do registro de auditoria e mascaramento (dados fictícios ilustrativos)
            </h3>
            <p className="mt-0.5 text-xs text-slate-500">
              Compare o payload interceptado no Gateway MCP com o evento imutável efetivamente persistido.
            </p>
          </div>
          <div className="no-print inline-flex gap-1 rounded-lg bg-slate-100 p-1">
            <button
              type="button"
              onClick={() => setShowRaw(false)}
              className={`whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                !showRaw ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Persistido (mascarado + WORM)
            </button>
            <button
              type="button"
              onClick={() => setShowRaw(true)}
              className={`whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                showRaw ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Antes do mascaramento (descartado)
            </button>
          </div>
        </div>
        <div className="overflow-x-auto rounded-md border border-slate-200 bg-slate-950 p-4">
          <pre className="font-mono-num text-[11px] leading-relaxed text-slate-100">
            {showRaw ? TRACE_BEFORE : TRACE_AFTER}
          </pre>
        </div>
      </div>

      {/* Alert Matrix */}
      <h3 className="mb-3 text-sm font-semibold text-slate-900">
        Regras mínimas de alerta e ação automatizada
      </h3>
      <div className="overflow-x-auto rounded-md border border-slate-200 bg-white">
        <table className="w-full min-w-[820px] border-collapse text-left text-xs">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50 text-slate-600">
              <th className="px-3.5 py-3 font-semibold">ID</th>
              <th className="px-3.5 py-3 font-semibold">Alerta / Sinal</th>
              <th className="px-3.5 py-3 font-semibold">Limiar</th>
              <th className="px-3.5 py-3 font-semibold">Severidade</th>
              <th className="px-3.5 py-3 font-semibold">Ação automática</th>
              <th className="px-3.5 py-3 font-semibold">Responsável</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {OBSERVABILITY_ALERTS.map((alert) => (
              <tr key={alert.id} className="align-top hover:bg-slate-50/70">
                <td className="whitespace-nowrap px-3.5 py-3.5 font-mono-num text-slate-500">
                  {alert.id}
                </td>
                <td className="px-3.5 py-3.5">
                  <div className="font-semibold text-slate-900">{alert.alertName}</div>
                  <div className="mt-1 font-mono-num text-[11px] text-slate-500">
                    {alert.signal}
                  </div>
                </td>
                <td className="px-3.5 py-3.5 font-mono-num text-slate-700">{alert.threshold}</td>
                <td
                  className={`whitespace-nowrap px-3.5 py-3.5 font-semibold ${
                    alert.severity.startsWith('P1')
                      ? 'text-red-700'
                      : alert.severity.startsWith('P2')
                      ? 'text-amber-700'
                      : 'text-slate-600'
                  }`}
                >
                  {alert.severity}
                </td>
                <td className="px-3.5 py-3.5 leading-relaxed text-slate-700">
                  {alert.automatedAction}
                </td>
                <td className="whitespace-nowrap px-3.5 py-3.5 text-slate-600">{alert.owner}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
