import { useState } from 'react';
import { Download, Plus } from 'lucide-react';
import { DELIVERABLES } from '../data/blueprintData';
import { DpiaProfile } from '../types/blueprint';
import { downloadTextFile } from '../utils/exportMarkdown';
import { GlossaryTerm } from './GlossaryTerm';
import { SectionHeader } from './SectionHeader';

interface DpiaSectionProps {
  profiles: DpiaProfile[];
  onChange: (next: DpiaProfile[]) => void;
}

export function DpiaSection({ profiles, onChange }: DpiaSectionProps) {
  const [selectedId, setSelectedId] = useState<string>(profiles[0]?.id ?? '');
  const active = profiles.find((p) => p.id === selectedId) ?? profiles[0];

  const updateField = <K extends keyof DpiaProfile>(key: K, value: DpiaProfile[K]) => {
    if (!active) return;
    onChange(profiles.map((p) => (p.id === active.id ? { ...p, [key]: value } : p)));
  };

  const handleAddProfile = () => {
    const id = `dpia-${Date.now()}`;
    const created: DpiaProfile = {
      id,
      agentName: `Novo Agente ${profiles.length + 1}`,
      useCase: '[DESCREVER CASO DE USO E PROCESSO]',
      autonomyLevel: 'Nível 1',
      dataCategories: '[CATEGORIAS DE DADOS PESSOAIS TRATADOS]',
      sensitiveData: false,
      legalBasis: '[INDICAR ART. 7º OU ART. 11 DA LGPD]',
      purpose: '[FINALIDADE ESPECÍFICA E EXCLUSIVA DO AGENTE]',
      purposeDeviationBlock: '[REGRA CEDAR/ABAC QUE BLOQUEIA DESVIO DE FINALIDADE]',
      minimizationFields: '[LISTAR APENAS CAMPOS INDISPENSÁVEIS]',
      anonymizationMethod: '[TÉCNICA DE ANONIMIZAÇÃO OU PSEUDONIMIZAÇÃO]',
      reversibilityCriteria: '[MEIOS RAZOAVELMENTE DISPONÍVEIS PARA REVERSÃO]',
      retentionAndPurge: '[PRAZO DE RETENÇÃO E MECANISMO DE EXPURGO AUTOMÁTICO]',
      explanationRight: '[LÓGICA, FATORES RELEVANTES E REVISÃO HUMANA ART. 20]',
      dataSubjectChannel: '[CANAL DO TITULAR PARA OPOSIÇÃO, CORREÇÃO E REVISÃO]',
      auditTrailElements: 'trace_id, agent_id, human_sponsor_id, modelo, políticas, ferramentas, saída, timestamp_utc',
      internationalTransfer: '[AVALIAÇÃO ART. 33 LGPD / DPA / SCC]',
      liaNecessity: '[PREENCHER SE BASE LEGAL FOR LEGÍTIMO INTERESSE]',
      liaProportionality: '[PREENCHER SE BASE LEGAL FOR LEGÍTIMO INTERESSE]',
      liaSafeguards: '[PREENCHER SE BASE LEGAL FOR LEGÍTIMO INTERESSE]',
      residualRisk: 'Médio',
      dpoStatus: 'Pendente de revisão',
      committeeDecision: 'Aguardando parecer',
      notes: '',
    };
    onChange([...profiles, created]);
    setSelectedId(id);
  };

  const handleExportDpia = () => {
    if (!active) return;
    const content = [
      `# DPIA — ${active.agentName}`,
      '',
      `- **Caso de uso:** ${active.useCase}`,
      `- **Nível de autonomia:** ${active.autonomyLevel}`,
      `- **Dados sensíveis (Art. 5º, II):** ${active.sensitiveData ? 'Sim' : 'Não'}`,
      `- **Categorias de dados:** ${active.dataCategories}`,
      `- **Base legal:** ${active.legalBasis}`,
      `- **Finalidade específica:** ${active.purpose}`,
      `- **Bloqueio de desvio de finalidade:** ${active.purposeDeviationBlock}`,
      `- **Minimização de campos:** ${active.minimizationFields}`,
      `- **Anonimização / pseudonimização:** ${active.anonymizationMethod}`,
      `- **Critério de reversibilidade:** ${active.reversibilityCriteria}`,
      `- **Retenção mínima e expurgo:** ${active.retentionAndPurge}`,
      `- **Direito à explicação (Art. 20):** ${active.explanationRight}`,
      `- **Canal do titular:** ${active.dataSubjectChannel}`,
      `- **Elementos da trilha de auditoria:** ${active.auditTrailElements}`,
      `- **Transferência internacional (Art. 33):** ${active.internationalTransfer}`,
      '',
      '## Teste de Balanceamento (LIA — Legítimo Interesse)',
      `- **Necessidade:** ${active.liaNecessity}`,
      `- **Proporcionalidade:** ${active.liaProportionality}`,
      `- **Salvaguardas:** ${active.liaSafeguards}`,
      '',
      '## Deliberação e Aprovação',
      `- **Risco residual:** ${active.residualRisk}`,
      `- **Parecer do DPO:** ${active.dpoStatus}`,
      `- **Decisão do Comitê de Governança de IA:** ${active.committeeDecision}`,
      `- **Observações:** ${active.notes || 'Nenhuma.'}`,
    ].join('\n');
    downloadTextFile(`dpia-${active.id}.md`, content);
  };

  if (!active) return null;

  return (
    <section id="d04" className="print-break">
      <SectionHeader
        meta={DELIVERABLES[3]}
        subtitle="Modelo editável de Relatório de Impacto à Proteção de Dados (DPIA/RIPD) obrigatório antes do go-live de cada agente que trate dados sensíveis ou apoie decisões relevantes, incluindo teste de balanceamento (LIA)."
      />

      {/* Profile Selector */}
      <div className="no-print mb-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1">
          {profiles.map((profile) => (
            <button
              key={profile.id}
              type="button"
              onClick={() => setSelectedId(profile.id)}
              className={`max-w-[260px] truncate rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                profile.id === active.id
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {profile.agentName}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleAddProfile}
            className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50"
          >
            <Plus className="h-3.5 w-3.5" />
            Novo agente
          </button>
          <button
            type="button"
            onClick={handleExportDpia}
            className="inline-flex items-center gap-1.5 rounded-md bg-[#1E3A8A] px-3 py-2 text-xs font-medium text-white transition-colors hover:bg-[#172E6E]"
          >
            <Download className="h-3.5 w-3.5" />
            Exportar DPIA (.md)
          </button>
        </div>
      </div>

      {/* Form Sheet */}
      <div className="space-y-6 rounded-md border border-slate-200 bg-white p-6">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="md:col-span-2">
            <label className="mb-1 block text-xs font-medium text-slate-600">Nome do agente</label>
            <input
              type="text"
              value={active.agentName}
              onChange={(e) => updateField('agentName', e.target.value)}
              className="w-full rounded-md border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-[#1E3A8A] focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/15"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-600">Nível de autonomia</label>
            <select
              value={active.autonomyLevel}
              onChange={(e) => updateField('autonomyLevel', e.target.value as DpiaProfile['autonomyLevel'])}
              className="w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-[#1E3A8A] focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/15"
            >
              <option value="Nível 0">Nível 0 — Somente leitura</option>
              <option value="Nível 1">Nível 1 — Reversível c/ log</option>
              <option value="Nível 2">Nível 2 — Irreversível c/ HITL</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-600">Caso de uso</label>
            <textarea
              rows={2}
              value={active.useCase}
              onChange={(e) => updateField('useCase', e.target.value)}
              className="w-full rounded-md border border-slate-200 px-3 py-2 text-xs leading-relaxed text-slate-800 focus:border-[#1E3A8A] focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/15"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-600">
              Base legal mapeada (Arts. 7º / 11 LGPD)
            </label>
            <textarea
              rows={2}
              value={active.legalBasis}
              onChange={(e) => updateField('legalBasis', e.target.value)}
              className="w-full rounded-md border border-slate-200 px-3 py-2 text-xs leading-relaxed text-slate-800 focus:border-[#1E3A8A] focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/15"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-600">
              Finalidade específica
            </label>
            <textarea
              rows={2}
              value={active.purpose}
              onChange={(e) => updateField('purpose', e.target.value)}
              className="w-full rounded-md border border-slate-200 px-3 py-2 text-xs leading-relaxed text-slate-800 focus:border-[#1E3A8A] focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/15"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-600">
              Bloqueio técnico de desvio de finalidade
            </label>
            <textarea
              rows={2}
              value={active.purposeDeviationBlock}
              onChange={(e) => updateField('purposeDeviationBlock', e.target.value)}
              className="w-full rounded-md border border-slate-200 px-3 py-2 text-xs leading-relaxed text-slate-800 focus:border-[#1E3A8A] focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/15"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-600">
              Minimização (campos estritamente necessários)
            </label>
            <textarea
              rows={2}
              value={active.minimizationFields}
              onChange={(e) => updateField('minimizationFields', e.target.value)}
              className="w-full rounded-md border border-slate-200 px-3 py-2 text-xs leading-relaxed text-slate-800 focus:border-[#1E3A8A] focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/15"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-600">
              Retenção mínima e expurgo automático
            </label>
            <textarea
              rows={2}
              value={active.retentionAndPurge}
              onChange={(e) => updateField('retentionAndPurge', e.target.value)}
              className="w-full rounded-md border border-slate-200 px-3 py-2 text-xs leading-relaxed text-slate-800 focus:border-[#1E3A8A] focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/15"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-600">
              Anonimização ou pseudonimização
            </label>
            <textarea
              rows={2}
              value={active.anonymizationMethod}
              onChange={(e) => updateField('anonymizationMethod', e.target.value)}
              className="w-full rounded-md border border-slate-200 px-3 py-2 text-xs leading-relaxed text-slate-800 focus:border-[#1E3A8A] focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/15"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-600">
              Critério de meios razoavelmente disponíveis para reversão
            </label>
            <textarea
              rows={2}
              value={active.reversibilityCriteria}
              onChange={(e) => updateField('reversibilityCriteria', e.target.value)}
              className="w-full rounded-md border border-slate-200 px-3 py-2 text-xs leading-relaxed text-slate-800 focus:border-[#1E3A8A] focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/15"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-600">
              Direito à explicação e revisão humana (Art. 20 LGPD)
            </label>
            <textarea
              rows={2}
              value={active.explanationRight}
              onChange={(e) => updateField('explanationRight', e.target.value)}
              className="w-full rounded-md border border-slate-200 px-3 py-2 text-xs leading-relaxed text-slate-800 focus:border-[#1E3A8A] focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/15"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-600">
              Transferência internacional (Art. 33 LGPD / DPA)
            </label>
            <textarea
              rows={2}
              value={active.internationalTransfer}
              onChange={(e) => updateField('internationalTransfer', e.target.value)}
              className="w-full rounded-md border border-slate-200 px-3 py-2 text-xs leading-relaxed text-slate-800 focus:border-[#1E3A8A] focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/15"
            />
          </div>
        </div>

        {/* LIA Block */}
        <div className="border-t border-slate-200 pt-5">
          <h4 className="mb-3 text-sm font-semibold text-slate-900">
            Teste de Balanceamento (<GlossaryTerm term="LIA" />) — obrigatório para Legítimo Interesse
          </h4>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-600">Necessidade</label>
              <textarea
                rows={3}
                value={active.liaNecessity}
                onChange={(e) => updateField('liaNecessity', e.target.value)}
                className="w-full rounded-md border border-slate-200 px-3 py-2 text-xs leading-relaxed text-slate-800 focus:border-[#1E3A8A] focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/15"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-600">Proporcionalidade</label>
              <textarea
                rows={3}
                value={active.liaProportionality}
                onChange={(e) => updateField('liaProportionality', e.target.value)}
                className="w-full rounded-md border border-slate-200 px-3 py-2 text-xs leading-relaxed text-slate-800 focus:border-[#1E3A8A] focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/15"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-600">Salvaguardas</label>
              <textarea
                rows={3}
                value={active.liaSafeguards}
                onChange={(e) => updateField('liaSafeguards', e.target.value)}
                className="w-full rounded-md border border-slate-200 px-3 py-2 text-xs leading-relaxed text-slate-800 focus:border-[#1E3A8A] focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/15"
              />
            </div>
          </div>
        </div>

        {/* Approvals Gate */}
        <div className="grid grid-cols-1 gap-4 border-t border-slate-200 pt-5 sm:grid-cols-3">
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-600">Risco residual</label>
            <select
              value={active.residualRisk}
              onChange={(e) => updateField('residualRisk', e.target.value as DpiaProfile['residualRisk'])}
              className="w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-xs text-slate-900 focus:border-[#1E3A8A] focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/15"
            >
              <option value="Baixo">Baixo</option>
              <option value="Médio">Médio</option>
              <option value="Alto">Alto (exige bloqueio/mitigação)</option>
            </select>
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-600">
              Aprovação obrigatória do <GlossaryTerm term="DPO" />
            </label>
            <select
              value={active.dpoStatus}
              onChange={(e) => updateField('dpoStatus', e.target.value as DpiaProfile['dpoStatus'])}
              className="w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-xs text-slate-900 focus:border-[#1E3A8A] focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/15"
            >
              <option value="Pendente de revisão">Pendente de revisão</option>
              <option value="Aprovado com ressalvas">Aprovado com ressalvas</option>
              <option value="Aprovado">Aprovado</option>
              <option value="Bloqueado">Bloqueado</option>
            </select>
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-600">
              Deliberação do Comitê de IA
            </label>
            <select
              value={active.committeeDecision}
              onChange={(e) =>
                updateField('committeeDecision', e.target.value as DpiaProfile['committeeDecision'])
              }
              className="w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-xs text-slate-900 focus:border-[#1E3A8A] focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/15"
            >
              <option value="Aguardando parecer">Aguardando parecer</option>
              <option value="Aprovado para piloto">Aprovado para piloto</option>
              <option value="Aprovado para escala">Aprovado para escala</option>
              <option value="Suspenso">Suspenso</option>
            </select>
          </div>
        </div>

        <label className="inline-flex items-center gap-2 text-xs text-slate-700">
          <input
            type="checkbox"
            checked={active.sensitiveData}
            onChange={(e) => updateField('sensitiveData', e.target.checked)}
            className="h-4 w-4 rounded border-slate-300 text-[#1E3A8A] focus:ring-[#1E3A8A]"
          />
          Este agente trata dados pessoais sensíveis (Art. 5º, II da LGPD — exige base legal específica do Art. 11).
        </label>
      </div>
    </section>
  );
}
