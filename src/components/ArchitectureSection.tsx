import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import {
  AGENT_ROLES,
  ASCII_ARCHITECTURE_DIAGRAM,
  AUTONOMY_LEVELS,
  CONTROL_PLANE_LAYERS,
  DELIVERABLES,
  FLOW_PATTERNS,
} from '../data/blueprintData';
import { GlossaryTerm } from './GlossaryTerm';
import { SectionHeader } from './SectionHeader';

export function ArchitectureSection() {
  const [selectedLayerId, setSelectedLayerId] = useState<number>(1);
  const [activeTab, setActiveTab] = useState<'diagrama' | 'fluxos' | 'autonomia' | 'hierarquia'>('diagrama');
  const [copiedAscii, setCopiedAscii] = useState(false);

  const selectedLayer =
    CONTROL_PLANE_LAYERS.find((layer) => layer.id === selectedLayerId) ?? CONTROL_PLANE_LAYERS[0];

  const handleCopyAscii = async () => {
    try {
      await navigator.clipboard.writeText(ASCII_ARCHITECTURE_DIAGRAM);
      setCopiedAscii(true);
      setTimeout(() => setCopiedAscii(false), 2000);
    } catch {
      // Fallback silent
    }
  };

  return (
    <section id="d02" className="print-break">
      <SectionHeader
        meta={DELIVERABLES[1]}
        subtitle="Plano de controle empresarial com seis camadas determinísticas fora do loop probabilístico do modelo, utilizando protocolos abertos MCP e A2A com autenticação mútua e auditoria integral."
      />

      {/* Interactive View Switch */}
      <div className="no-print mb-6 inline-flex flex-wrap gap-1 rounded-lg bg-slate-100 p-1">
        {(
          [
            { id: 'diagrama', label: 'Plano de Controle (6 Camadas)' },
            { id: 'fluxos', label: 'Padrões de Fluxo' },
            { id: 'autonomia', label: 'Limites de Autonomia' },
            { id: 'hierarquia', label: 'Hierarquia de Agentes' },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={`whitespace-nowrap rounded-md px-3.5 py-2 text-xs font-medium transition-colors ${
              activeTab === tab.id
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* 6-Layer Control Plane Diagram */}
      <div className={activeTab === 'diagrama' ? 'block' : 'hidden print:block'}>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Interactive Stack */}
          <div className="space-y-2.5 lg:col-span-5">
            <p className="mb-3 text-xs text-slate-500">
              Selecione uma camada para inspecionar protocolos, controles, evidências e modo de falha.
            </p>
            {CONTROL_PLANE_LAYERS.map((layer) => {
              const isSelected = layer.id === selectedLayerId;
              return (
                <button
                  key={layer.id}
                  type="button"
                  onClick={() => setSelectedLayerId(layer.id)}
                  className={`flex w-full items-start gap-3.5 rounded-md border p-3.5 text-left transition-colors ${
                    isSelected
                      ? 'border-[#1E3A8A] bg-[#1E3A8A]/[0.03]'
                      : 'border-slate-200 bg-white hover:border-slate-300'
                  }`}
                >
                  <span className="mt-0.5 font-mono-num text-xs font-medium text-slate-400">
                    C{layer.id}
                  </span>
                  <div className="min-w-0 flex-1">
                    <span
                      className={`block text-sm font-semibold ${
                        isSelected ? 'text-[#1E3A8A]' : 'text-slate-900'
                      }`}
                    >
                      {layer.name}
                    </span>
                    <span className="mt-0.5 block truncate text-xs text-slate-500">
                      {layer.protocol}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Layer Specification Panel */}
          <div className="rounded-md border border-slate-200 bg-white p-6 lg:col-span-7">
            <div className="mb-1 text-xs font-medium text-slate-500">
              Camada {selectedLayer.id} de 6 · Especificação técnica
            </div>
            <h3 className="font-editorial text-xl font-medium text-slate-900">
              {selectedLayer.name}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-700">
              {selectedLayer.role}
            </p>

            <div className="mt-5 border-t border-slate-100 pt-4">
              <div className="text-xs font-medium text-slate-500">Protocolo e interface</div>
              <div className="mt-1 font-mono-num text-xs text-slate-800">
                {selectedLayer.protocol}
              </div>
            </div>

            <div className="mt-5 border-t border-slate-100 pt-4">
              <div className="mb-2 text-xs font-medium text-slate-500">Controles obrigatórios</div>
              <ul className="space-y-1.5 text-sm text-slate-700">
                {selectedLayer.controls.map((control) => (
                  <li key={control} className="flex gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-300" aria-hidden="true" />
                    <span>{control}</span>
                  </li>
                ))}
              </ul>
            </div>

            <dl className="mt-5 grid grid-cols-1 gap-4 border-t border-slate-100 pt-4 text-xs sm:grid-cols-2">
              <div>
                <dt className="font-medium text-slate-500">Modo de falha principal</dt>
                <dd className="mt-1 leading-relaxed text-slate-700">{selectedLayer.failureMode}</dd>
              </div>
              <div>
                <dt className="font-medium text-slate-500">Métrica de verificação</dt>
                <dd className="mt-1 leading-relaxed text-slate-700">{selectedLayer.metric}</dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="font-medium text-slate-500">Evidência de auditoria</dt>
                <dd className="mt-1 leading-relaxed text-slate-700">{selectedLayer.evidence}</dd>
              </div>
            </dl>
          </div>
        </div>

        {/* Protocol Summary */}
        <div className="mt-8 grid grid-cols-1 gap-6 border-y border-slate-200 py-5 md:grid-cols-2">
          <div>
            <h4 className="text-sm font-semibold text-slate-900">
              <GlossaryTerm term="MCP" /> — Agente para ferramenta
            </h4>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
              Padroniza acesso a APIs, bancos, arquivos e sistemas legados exclusivamente através do Gateway de Ferramentas (Camada 3), com versão pinada, manifesto assinado, inspeção de payload e auditoria de cada invocação.
            </p>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-slate-900">
              <GlossaryTerm term="A2A" /> — Agente para agente
            </h4>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
              Regula a delegação entre Orquestrador, Especialistas, Avaliador de Qualidade e Agente de Política com autenticação mútua (mTLS), versionamento de contrato e registro de todas as mensagens trocadas.
            </p>
          </div>
        </div>

        {/* Copyable Textual Diagram */}
        <div className="mt-8 print-avoid-break">
          <div className="mb-2 flex items-center justify-between gap-4">
            <h3 className="text-sm font-semibold text-slate-900">
              Diagrama textual da arquitetura de referência
            </h3>
            <button
              type="button"
              onClick={handleCopyAscii}
              className="no-print inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50"
            >
              {copiedAscii ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-700" />
                  Copiado
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  Copiar diagrama
                </>
              )}
            </button>
          </div>
          <div className="overflow-x-auto rounded-md border border-slate-200 bg-slate-950 p-4">
            <pre className="font-mono-num text-[11px] leading-[1.45] text-slate-100">
              {ASCII_ARCHITECTURE_DIAGRAM}
            </pre>
          </div>
        </div>
      </div>

      {/* Mandatory Flow Patterns */}
      <div className={activeTab === 'fluxos' ? 'mt-2 block' : 'mt-10 hidden print:block'}>
        <h3 className="mb-4 text-sm font-semibold text-slate-900">
          Padrões de fluxo obrigatórios
        </h3>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {FLOW_PATTERNS.map((flow) => (
            <article key={flow.id} className="rounded-md border border-slate-200 bg-white p-5 print-avoid-break">
              <h4 className="text-sm font-semibold text-slate-900">{flow.name}</h4>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">{flow.whenToUse}</p>
              <dl className="mt-4 space-y-2.5 border-t border-slate-100 pt-3 text-xs">
                <div>
                  <dt className="font-medium text-slate-500">Mecanismo de execução</dt>
                  <dd className="mt-0.5 text-slate-700">{flow.mechanism}</dd>
                </div>
                <div>
                  <dt className="font-medium text-slate-500">Degradação graciosa / fallback</dt>
                  <dd className="mt-0.5 text-slate-700">{flow.fallback}</dd>
                </div>
                <div>
                  <dt className="font-medium text-slate-500">Teto de autonomia</dt>
                  <dd className="mt-0.5 font-medium text-[#1E3A8A]">{flow.autonomyCeiling}</dd>
                </div>
              </dl>
            </article>
          ))}
        </div>
      </div>

      {/* Autonomy Levels */}
      <div className={activeTab === 'autonomia' ? 'mt-2 block' : 'mt-10 hidden print:block'}>
        <h3 className="mb-4 text-sm font-semibold text-slate-900">
          Limites de autonomia por ação
        </h3>
        <div className="overflow-x-auto rounded-md border border-slate-200 bg-white">
          <table className="w-full min-w-[680px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-slate-600">
                <th className="px-4 py-3 font-semibold">Nível</th>
                <th className="px-4 py-3 font-semibold">Classificação</th>
                <th className="px-4 py-3 font-semibold">Exemplos típicos</th>
                <th className="px-4 py-3 font-semibold">Aprovação exigida</th>
                <th className="px-4 py-3 font-semibold">Controles determinísticos</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {AUTONOMY_LEVELS.map((item) => (
                <tr key={item.level} className="align-top hover:bg-slate-50/70">
                  <td className="whitespace-nowrap px-4 py-3.5 font-mono-num font-semibold text-slate-900">
                    {item.level}
                  </td>
                  <td className="px-4 py-3.5 font-medium text-slate-800">
                    {item.classification}
                  </td>
                  <td className="px-4 py-3.5 leading-relaxed text-slate-600">{item.examples}</td>
                  <td className="px-4 py-3.5 leading-relaxed text-slate-700">{item.approval}</td>
                  <td className="px-4 py-3.5 leading-relaxed text-slate-600">{item.controls}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Agent Hierarchy */}
      <div className={activeTab === 'hierarquia' ? 'mt-2 block' : 'mt-10 hidden print:block'}>
        <h3 className="mb-2 text-sm font-semibold text-slate-900">
          Hierarquia de agentes e princípio de liderança
        </h3>
        <p className="mb-5 max-w-[72ch] text-xs leading-relaxed text-slate-600">
          A liderança é exercida por regras de delegação, limites de autonomia e checkpoints de aprovação codificados no orquestrador — nunca confiada a um modelo supostamente &ldquo;mais inteligente&rdquo;.
        </p>
        <div className="divide-y divide-slate-200 rounded-md border border-slate-200 bg-white">
          {AGENT_ROLES.map((role) => (
            <div key={role.name} className="grid grid-cols-1 gap-4 p-5 md:grid-cols-12 print-avoid-break">
              <div className="md:col-span-3">
                <h4 className="text-sm font-semibold text-slate-900">{role.name}</h4>
                <p className="mt-1 text-xs text-slate-500">{role.modelPolicy}</p>
              </div>
              <div className="text-xs leading-relaxed text-slate-700 md:col-span-5">
                <span className="font-medium text-slate-500">Mandato: </span>
                {role.mandate}
                <div className="mt-2">
                  <span className="font-medium text-slate-500">Autoridade: </span>
                  {role.authority}
                </div>
              </div>
              <div className="text-xs leading-relaxed text-slate-700 md:col-span-4">
                <span className="font-medium text-slate-900">Vedado: </span>
                {role.forbidden}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
