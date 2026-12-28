import { useState } from 'react';
import { AGENT_PERMISSIONS, DELIVERABLES } from '../data/blueprintData';
import { AgentPermissionRow } from '../types/blueprint';
import { GlossaryTerm } from './GlossaryTerm';
import { SectionHeader } from './SectionHeader';

const NHI_RULES = [
  {
    title: 'Credenciais efêmeras e rotação automática',
    detail: 'Nenhum agente utiliza chave de API estática, senha fixa ou token de longa duração. As identidades de workload emitem tokens com TTL de 5 a 15 minutos e rotação automática.',
  },
  {
    title: 'OAuth 2.0 Token Exchange (RFC 8693)',
    detail: 'Ao delegar subtarefas ou invocar ferramentas MCP, o orquestrador realiza troca de token com redução estrita de escopo (downscoping), carregando apenas a permissão necessária àquela ação.',
  },
  {
    title: 'Vínculo obrigatório ao humano responsável',
    detail: 'Toda identidade não humana registra um patrocinador nominal (human_sponsor_id) ativo no diretório corporativo. O desligamento do patrocinador suspende ou transfere automaticamente o agente.',
  },
  {
    title: 'Proibição de delegação ampla',
    detail: 'É proibido repassar diretamente o token JWT integral do usuário final para agentes ou servidores MCP. Ações Nível 2 exigem token de uso único emitido após aprovação HITL com MFA.',
  },
  {
    title: 'Registro imutável de atribuição',
    detail: 'Cada execução grava obrigatoriamente: agent_id, human_sponsor_id/approver_id, dados acessados (referência mascarada), operação, resultado do PDP (Allow/Deny) e timestamp UTC.',
  },
  {
    title: 'Revisão trimestral e revogação instantânea',
    detail: 'A equipe de IAM e o DPO auditam escopos de todos os agentes a cada 90 dias. Em incidente S1 ou S2, a revogação global de tokens ocorre em menos de 30 segundos.',
  },
];

export function NhiSection() {
  const [levelFilter, setLevelFilter] = useState<'Todos' | AgentPermissionRow['autonomyLevel']>('Todos');

  const rows = AGENT_PERMISSIONS.filter(
    (row) => levelFilter === 'Todos' || row.autonomyLevel === levelFilter
  );

  return (
    <section id="d05" className="print-break">
      <SectionHeader
        meta={DELIVERABLES[4]}
        subtitle="Diretrizes obrigatórias de identidade não humana (NHI) baseadas em OAuth 2.0 Token Exchange (RFC 8693), credenciais efêmeras e matriz de permissões por agente sob política ABAC."
      />

      {/* Policy Grid */}
      <div className="mb-8 grid grid-cols-1 gap-x-8 gap-y-5 border-y border-slate-200 py-6 md:grid-cols-2 lg:grid-cols-3">
        {NHI_RULES.map((rule, idx) => (
          <div key={rule.title} className="print-avoid-break">
            <div className="font-mono-num text-[11px] font-medium text-slate-400">
              0{idx + 1}
            </div>
            <h3 className="mt-1 text-sm font-semibold text-slate-900">{rule.title}</h3>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{rule.detail}</p>
          </div>
        ))}
      </div>

      {/* Claims Sample */}
      <div className="mb-8 print-avoid-break">
        <h3 className="mb-2 text-sm font-semibold text-slate-900">
          Exemplo de claims mínimas no token <GlossaryTerm term="RFC 8693" />
        </h3>
        <div className="overflow-x-auto rounded-md border border-slate-200 bg-slate-950 p-4">
          <pre className="font-mono-num text-[11px] leading-relaxed text-slate-100">
{`{
  "sub": "spiffe://empresa.interno/agents/triagem-fase1",
  "act": { "sub": "human_sponsor:emp_4821", "delegation": "rfc8693_downscoped" },
  "tenant_id": "br-matriz",
  "purpose_id": "triagem_interna",
  "autonomy_level": "N1",
  "scope": "ticket:read:minimized ticket:draft:write",
  "legal_basis_ref": "LGPD-ROPA-014",
  "exp_seconds": 300
}`}
          </pre>
        </div>
      </div>

      {/* Permission Matrix */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <h3 className="text-sm font-semibold text-slate-900">
          Matriz de permissões por agente (<GlossaryTerm term="ABAC" /> / MCP / A2A)
        </h3>
        <div className="no-print flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1">
          {(['Todos', 'Nível 0', 'Nível 1', 'Nível 2', 'Nível 3'] as const).map((lvl) => (
            <button
              key={lvl}
              type="button"
              onClick={() => setLevelFilter(lvl)}
              className={`whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                levelFilter === lvl
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {lvl}
            </button>
          ))}
        </div>
      </div>

      <div className="overflow-x-auto rounded-md border border-slate-200 bg-white">
        <table className="w-full min-w-[920px] border-collapse text-left text-xs">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50 text-slate-600">
              <th className="px-3.5 py-3 font-semibold">Agente / Patrocinador</th>
              <th className="px-3.5 py-3 font-semibold">Ferramenta ou ação</th>
              <th className="px-3.5 py-3 font-semibold">Protocolo</th>
              <th className="px-3.5 py-3 font-semibold">Autonomia</th>
              <th className="px-3.5 py-3 font-semibold">Escopo OAuth</th>
              <th className="px-3.5 py-3 font-semibold">Condição ABAC</th>
              <th className="px-3.5 py-3 font-semibold">Rate limit / Aprovação</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {rows.map((row) => (
              <tr key={row.id} className="align-top hover:bg-slate-50/70">
                <td className="px-3.5 py-3.5">
                  <div className="font-semibold text-slate-900">{row.agent}</div>
                  <div className="mt-0.5 text-[11px] text-slate-500">
                    Resp.: {row.humanSponsor}
                  </div>
                </td>
                <td className="px-3.5 py-3.5 leading-relaxed text-slate-700">{row.toolOrAction}</td>
                <td className="whitespace-nowrap px-3.5 py-3.5 font-mono-num text-slate-700">
                  {row.protocol}
                </td>
                <td
                  className={`whitespace-nowrap px-3.5 py-3.5 font-mono-num font-semibold ${
                    row.autonomyLevel === 'Nível 3'
                      ? 'text-red-700'
                      : row.autonomyLevel === 'Nível 2'
                      ? 'text-amber-700'
                      : 'text-slate-800'
                  }`}
                >
                  {row.autonomyLevel}
                </td>
                <td className="px-3.5 py-3.5 font-mono-num text-[11px] text-slate-700">
                  {row.oauthScope}
                </td>
                <td className="px-3.5 py-3.5 font-mono-num text-[11px] text-slate-600">
                  {row.abacCondition}
                </td>
                <td className="px-3.5 py-3.5 text-slate-700">
                  <div>{row.approvalGate}</div>
                  <div className="mt-0.5 text-[11px] text-slate-500">{row.rateLimit}</div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
