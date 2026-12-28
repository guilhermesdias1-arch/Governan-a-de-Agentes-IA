import { Pencil } from 'lucide-react';
import {
  DELIVERABLES,
  DISCOVERY_QUESTIONS,
  OPEN_ASSUMPTIONS,
  PROGRAM_DEPENDENCIES,
  RESIDUAL_RISKS,
} from '../data/blueprintData';
import { CompanyContext, DeliverableId } from '../types/blueprint';
import { GlossaryTerm } from './GlossaryTerm';
import { SectionHeader } from './SectionHeader';

interface ExecutiveSummaryProps {
  context: CompanyContext;
  onEditContext: () => void;
  onNavigate: (id: DeliverableId) => void;
}

const DECISION_PRINCIPLES = [
  {
    rank: '1',
    title: 'Conformidade LGPD e segurança',
    desc: 'Nenhum ganho de eficiência justifica tratamento sem base legal ou ação de agente sem controle determinístico fora do modelo.',
  },
  {
    rank: '2',
    title: 'Auditabilidade e explicabilidade',
    desc: 'Toda decisão automatizada deve ser reconstruível ponta a ponta e explicável em linguagem simples ao titular de dados.',
  },
  {
    rank: '3',
    title: 'Resultado de negócio mensurável',
    desc: 'Cada agente precisa possuir métrica auditável de tempo de ciclo, custo total por tarefa, qualidade ou redução de retrabalho.',
  },
  {
    rank: '4',
    title: 'Escalabilidade governada',
    desc: 'A expansão para mais casos de uso e autonomia só acontece após validação formal dos critérios Go/No-Go da fase anterior.',
  },
];

export function ExecutiveSummarySection({
  context,
  onEditContext,
  onNavigate,
}: ExecutiveSummaryProps) {
  const hasPlaceholders = Object.values(context).some(
    (v) => typeof v === 'string' && v.includes('[')
  );

  return (
    <section id="d01">
      <SectionHeader
        meta={DELIVERABLES[0]}
        subtitle={`Programa corporativo de liderança, orquestração segura e governança LGPD de agentes de inteligência artificial em larga escala para ${context.empresa}.`}
      />

      {/* Active Company Context Summary */}
      <div className="mb-8 rounded-md border border-slate-200 bg-white p-5 print-avoid-break">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-sm font-semibold text-slate-900">
              Diagnóstico de entrada e premissas ativas
            </h3>
            <p className="mt-0.5 text-xs text-slate-500">
              {hasPlaceholders
                ? 'Existem campos entre colchetes adotando premissa conservadora explícita até preenchimento.'
                : 'Todos os campos de contexto da empresa foram preenchidos.'}
            </p>
          </div>
          <button
            type="button"
            onClick={onEditContext}
            className="no-print inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50"
          >
            <Pencil className="h-3.5 w-3.5" />
            Editar contexto
          </button>
        </div>

        <dl className="grid grid-cols-1 gap-x-6 gap-y-3 border-t border-slate-100 pt-4 text-xs sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <dt className="text-slate-500">Empresa / Setor</dt>
            <dd className="mt-0.5 font-medium text-slate-900">
              {context.empresa} · {context.setor}
            </dd>
          </div>
          <div>
            <dt className="text-slate-500">Porte / Unidades</dt>
            <dd className="mt-0.5 font-medium text-slate-900">
              {context.porte} · {context.unidades}
            </dd>
          </div>
          <div>
            <dt className="text-slate-500">Maturidade declarada</dt>
            <dd className="mt-0.5 font-medium text-slate-900">
              IA: {context.maturidadeIA} · Seg.: {context.maturidadeSeguranca} · LGPD:{' '}
              {context.maturidadeLGPD}
            </dd>
          </div>
          <div>
            <dt className="text-slate-500">Orçamento / Prazo</dt>
            <dd className="mt-0.5 font-medium text-slate-900">
              {context.orcamento} · {context.prazo}
            </dd>
          </div>
          <div className="sm:col-span-2">
            <dt className="text-slate-500">Stack atual</dt>
            <dd className="mt-0.5 text-slate-800">{context.stack}</dd>
          </div>
          <div className="sm:col-span-2">
            <dt className="text-slate-500">Casos de uso prioritários</dt>
            <dd className="mt-0.5 text-slate-800">{context.casosDeUso}</dd>
          </div>
        </dl>
      </div>

      {/* Narrative Thesis */}
      <div className="mb-8 max-w-[74ch] space-y-4 text-sm leading-relaxed text-slate-700">
        <p>
          Iniciativas corporativas de agentes autônomos falham quando tratam modelos de linguagem (<GlossaryTerm term="LLM" />) como se fossem camadas confiáveis de autorização, privacidade ou controle financeiro. Este programa inverte essa lógica: <strong>toda segurança, conformidade <GlossaryTerm term="LGPD" /> e gestão de custo residem em código determinístico fora do loop probabilístico do modelo</strong>, dentro de um plano de controle corporativo de seis camadas.
        </p>
        <p>
          A proposta de valor combina redução mensurável de tempo de ciclo e custo total por tarefa com trilha de auditoria imutável (<GlossaryTerm term="WORM" />), identidade não humana efêmera (<GlossaryTerm term="NHI" /> via <GlossaryTerm term="RFC 8693" />), supervisão humana obrigatória (<GlossaryTerm term="HITL" />) em ações irreversíveis e aprovação formal do encarregado de dados (<GlossaryTerm term="DPO" />) e do Comitê de Governança de IA antes da entrada em produção.
        </p>
      </div>

      {/* Mandatory Decision Priority */}
      <div className="mb-8">
        <h3 className="mb-4 text-sm font-semibold text-slate-900">
          Princípios de decisão (ordem de prioridade obrigatória e inviolável)
        </h3>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          {DECISION_PRINCIPLES.map((item) => (
            <div
              key={item.rank}
              className="rounded-md border border-slate-200 bg-white p-5 print-avoid-break"
            >
              <div className="font-mono-num text-xs font-semibold text-[#1E3A8A]">
                Prioridade {item.rank}
              </div>
              <h4 className="mt-1.5 text-sm font-semibold text-slate-900">{item.title}</h4>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Governance Bodies + Reference ROI */}
      <div className="grid grid-cols-1 gap-6 border-t border-slate-200 pt-6 md:grid-cols-2">
        <div>
          <h3 className="text-sm font-semibold text-slate-900">
            Governança institucional obrigatória
          </h3>
          <ul className="mt-3 space-y-2 text-xs leading-relaxed text-slate-700">
            <li>
              <strong>Comitê de Governança de IA:</strong> fórum multidisciplinar reunindo Segurança, Jurídico, Negócio, Dados e Tecnologia, com poder formal de aprovar, suspender ou descontinuar agentes.
            </li>
            <li>
              <strong>Encarregado de Dados (<GlossaryTerm term="DPO" />):</strong> participação obrigatória na aprovação de novos agentes (<GlossaryTerm term="DPIA" />), revisão de políticas no <GlossaryTerm term="PDP" /> e avaliação de incidentes com impacto à <GlossaryTerm term="ANPD" />.
            </li>
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-semibold text-slate-900">
            Referências de ambição de ROI (não são promessas)
          </h3>
          <ul className="mt-3 space-y-2 text-xs leading-relaxed text-slate-700">
            <li>
              <strong>Forrester (engajamento com clientes):</strong> ROI de 207% em três anos com payback inferior a seis meses.
            </li>
            <li>
              <strong>Serviços financeiros (120 mil tickets/mês):</strong> redução de 90,3% no tempo mediano de tratamento e 83,2% no custo por ticket concluído.
            </li>
            <li className="text-slate-500">
              Todas as metas da empresa devem ser calibradas com dados reais do piloto no{' '}
              <button
                type="button"
                onClick={() => onNavigate('d07')}
                className="font-medium text-[#1E3A8A] underline underline-offset-2 hover:text-[#172E6E]"
              >
                Painel de ROI (Entregável 07)
              </button>
              .
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}

export function ResidualRisksSection() {
  return (
    <section id="d11" className="print-break">
      <SectionHeader
        meta={DELIVERABLES[10]}
        subtitle="Riscos que permanecem após a implementação integral dos controles determinísticos, com gatilhos de escalonamento, donos nominais e autoridade formal de aceite."
      />

      <div className="overflow-x-auto rounded-md border border-slate-200 bg-white">
        <table className="w-full min-w-[900px] border-collapse text-left text-xs">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50 text-slate-600">
              <th className="px-3.5 py-3 font-semibold">ID</th>
              <th className="px-3.5 py-3 font-semibold">Risco residual / Razão</th>
              <th className="px-3.5 py-3 font-semibold">Exposição</th>
              <th className="px-3.5 py-3 font-semibold">Plano contínuo de mitigação</th>
              <th className="px-3.5 py-3 font-semibold">Gatilho / Dono</th>
              <th className="px-3.5 py-3 font-semibold">Aceite formal</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {RESIDUAL_RISKS.map((r) => (
              <tr key={r.id} className="align-top hover:bg-slate-50/70">
                <td className="whitespace-nowrap px-3.5 py-3.5 font-mono-num text-slate-500">
                  {r.id}
                </td>
                <td className="px-3.5 py-3.5">
                  <div className="font-semibold text-slate-900">{r.risk}</div>
                  <div className="mt-1 text-[11px] leading-relaxed text-slate-500">
                    {r.category} · {r.reasonResidual}
                  </div>
                </td>
                <td
                  className={`whitespace-nowrap px-3.5 py-3.5 font-semibold ${
                    r.exposure === 'Alta'
                      ? 'text-red-700'
                      : r.exposure === 'Média'
                      ? 'text-amber-700'
                      : 'text-slate-600'
                  }`}
                >
                  {r.exposure}
                </td>
                <td className="px-3.5 py-3.5 leading-relaxed text-slate-700">
                  {r.mitigationPlan}
                </td>
                <td className="px-3.5 py-3.5 leading-relaxed text-slate-600">
                  <div>{r.trigger}</div>
                  <div className="mt-1 font-medium text-slate-800">{r.owner}</div>
                </td>
                <td className="px-3.5 py-3.5 text-slate-700">{r.acceptanceAuthority}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export function AssumptionsSection() {
  return (
    <section id="d12" className="print-break">
      <SectionHeader
        meta={DELIVERABLES[11]}
        subtitle="Registro transparente de premissas adotadas para campos em aberto, dependências críticas de execução, perguntas para oficina de descoberta e matriz consolidada de responsáveis dos 12 entregáveis."
      />

      <div className="mb-10 grid grid-cols-1 gap-8 lg:grid-cols-3">
        <div>
          <h3 className="mb-3 text-sm font-semibold text-slate-900">
            Premissas explícitas adotadas
          </h3>
          <ul className="space-y-3 text-xs leading-relaxed text-slate-700">
            {OPEN_ASSUMPTIONS.map((item) => (
              <li key={item} className="flex gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="mb-3 text-sm font-semibold text-slate-900">
            Dependências estruturais
          </h3>
          <ul className="space-y-3 text-xs leading-relaxed text-slate-700">
            {PROGRAM_DEPENDENCIES.map((item) => (
              <li key={item} className="flex gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="mb-3 text-sm font-semibold text-slate-900">
            Perguntas em aberto (oficina)
          </h3>
          <ul className="space-y-3 text-xs leading-relaxed text-slate-700">
            {DISCOVERY_QUESTIONS.map((item) => (
              <li key={item} className="flex gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1E3A8A]" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Consolidated Deliverables Acceptance Matrix */}
      <h3 className="mb-3 text-sm font-semibold text-slate-900">
        Matriz consolidada de responsabilidade, prazo e critério de aceite (12 entregáveis)
      </h3>
      <div className="overflow-x-auto rounded-md border border-slate-200 bg-white">
        <table className="w-full min-w-[820px] border-collapse text-left text-xs">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50 text-slate-600">
              <th className="px-3.5 py-3 font-semibold">Nº</th>
              <th className="px-3.5 py-3 font-semibold">Entregável</th>
              <th className="px-3.5 py-3 font-semibold">Responsável sugerido</th>
              <th className="px-3.5 py-3 font-semibold">Prazo relativo</th>
              <th className="px-3.5 py-3 font-semibold">Critério de aceite</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {DELIVERABLES.map((d) => (
              <tr key={d.id} className="align-top hover:bg-slate-50/70">
                <td className="whitespace-nowrap px-3.5 py-3 font-mono-num font-medium text-slate-500">
                  {d.number}
                </td>
                <td className="px-3.5 py-3 font-semibold text-slate-900">{d.title}</td>
                <td className="px-3.5 py-3 text-slate-700">{d.responsavel}</td>
                <td className="whitespace-nowrap px-3.5 py-3 font-mono-num text-slate-700">
                  {d.prazoRelativo}
                </td>
                <td className="px-3.5 py-3 leading-relaxed text-slate-600">{d.criterioAceite}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
