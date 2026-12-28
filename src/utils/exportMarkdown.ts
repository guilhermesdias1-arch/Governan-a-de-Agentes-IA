import {
  AGENT_PERMISSIONS,
  AGENT_ROLES,
  ASCII_ARCHITECTURE_DIAGRAM,
  AUDIT_CHECKLIST_ITEMS,
  AUTONOMY_LEVELS,
  CONTROL_PLANE_LAYERS,
  DELIVERABLES,
  DISCOVERY_QUESTIONS,
  FLOW_PATTERNS,
  INCIDENT_SEVERITIES,
  OBSERVABILITY_ALERTS,
  OPEN_ASSUMPTIONS,
  PROGRAM_DEPENDENCIES,
  RESIDUAL_RISKS,
  RISK_CONTROLS,
  ROADMAP_PHASES,
} from '../data/blueprintData';
import { CompanyContext, DpiaProfile, MetricRow } from '../types/blueprint';

export function buildMarkdownDossier(params: {
  context: CompanyContext;
  dpiaProfiles: DpiaProfile[];
  metrics: MetricRow[];
  checkedAuditIds: Record<string, boolean>;
  checkedGoIds: Record<string, boolean>;
}): string {
  const { context, dpiaProfiles, metrics, checkedAuditIds, checkedGoIds } = params;

  const lines: string[] = [];
  const pushMeta = (idx: number) => {
    const d = DELIVERABLES[idx];
    lines.push(`# ${d.number}. ${d.title}`);
    lines.push(
      `> **Responsável sugerido:** ${d.responsavel} · **Prazo relativo:** ${d.prazoRelativo} · **Critério de aceite:** ${d.criterioAceite}`
    );
    lines.push('');
  };

  lines.push('# Programa Corporativo de Liderança e Orquestração de Agentes de IA');
  lines.push('');
  lines.push('## Contexto Adotado');
  lines.push(`- **Empresa:** ${context.empresa}`);
  lines.push(`- **Setor:** ${context.setor}`);
  lines.push(`- **Porte:** ${context.porte}`);
  lines.push(`- **Unidades/países:** ${context.unidades}`);
  lines.push(`- **Maturidade:** IA (${context.maturidadeIA}) · Segurança (${context.maturidadeSeguranca}) · LGPD (${context.maturidadeLGPD})`);
  lines.push(`- **Stack atual:** ${context.stack}`);
  lines.push(`- **Casos de uso prioritários:** ${context.casosDeUso}`);
  lines.push(`- **Orçamento aproximado:** ${context.orcamento}`);
  lines.push(`- **Prazo desejado:** ${context.prazo}`);
  lines.push('');
  lines.push('---');
  lines.push('');

  // 01
  pushMeta(0);
  lines.push('### Diagnóstico e Proposta de Valor');
  lines.push(
    `Este programa estabelece um plano de controle determinístico para operar agentes de IA em larga escala em **${context.empresa}** (${context.setor}), garantindo conformidade integral com a LGPD, controles de segurança fora do loop do LLM e retorno financeiro auditável.`
  );
  lines.push('');
  lines.push('### Prioridade Obrigatória de Decisão');
  lines.push('1. Conformidade LGPD e segurança');
  lines.push('2. Auditabilidade e explicabilidade');
  lines.push('3. Resultado de negócio mensurável');
  lines.push('4. Escalabilidade governada');
  lines.push('');
  lines.push('### Referências de Ambição de ROI (não são promessas)');
  lines.push('- Suítes de engajamento com clientes (Forrester): ROI de 207% em 3 anos e payback inferior a 6 meses.');
  lines.push('- Automação em serviços financeiros (120 mil tickets/mês): redução de 90,3% no tempo mediano de tratamento e 83,2% no custo por ticket concluído.');
  lines.push('');

  // 02
  pushMeta(1);
  lines.push('```text');
  lines.push(ASCII_ARCHITECTURE_DIAGRAM);
  lines.push('```');
  lines.push('');
  lines.push('### Seis Camadas do Plano de Controle');
  CONTROL_PLANE_LAYERS.forEach((l) => {
    lines.push(`- **Camada ${l.id} — ${l.name}:** ${l.role} *(Protocolo: ${l.protocol} · Métrica: ${l.metric})*`);
  });
  lines.push('');
  lines.push('### Padrões de Fluxo Obrigatórios');
  FLOW_PATTERNS.forEach((f) => {
    lines.push(`- **${f.name}:** ${f.mechanism} *Fallback:* ${f.fallback}`);
  });
  lines.push('');
  lines.push('### Limites de Autonomia');
  lines.push('| Nível | Classificação | Aprovação | Exemplos |');
  lines.push('|---|---|---|---|');
  AUTONOMY_LEVELS.forEach((a) => {
    lines.push(`| ${a.level} | ${a.classification} | ${a.approval} | ${a.examples} |`);
  });
  lines.push('');
  lines.push('### Hierarquia de Agentes');
  AGENT_ROLES.forEach((r) => {
    lines.push(`- **${r.name}:** ${r.mandate} *Vedado:* ${r.forbidden}`);
  });
  lines.push('');

  // 03
  pushMeta(2);
  lines.push('| ID | Categoria | Referência | Risco Endereçado | Camada Responsável | Evidência de Auditoria | Métrica de Verificação |');
  lines.push('|---|---|---|---|---|---|---|');
  RISK_CONTROLS.forEach((r) => {
    lines.push(
      `| ${r.id} | ${r.category} | ${r.frameworkRef} | ${r.riskName} | ${r.layer} | ${r.auditEvidence} | ${r.verificationMetric} |`
    );
  });
  lines.push('');

  // 04
  pushMeta(3);
  dpiaProfiles.forEach((p) => {
    lines.push(`### ${p.agentName}`);
    lines.push(`- **Caso de uso:** ${p.useCase}`);
    lines.push(`- **Nível de autonomia:** ${p.autonomyLevel} · **Dados sensíveis:** ${p.sensitiveData ? 'Sim' : 'Não'}`);
    lines.push(`- **Base legal:** ${p.legalBasis}`);
    lines.push(`- **Finalidade e bloqueio de desvio:** ${p.purpose} / ${p.purposeDeviationBlock}`);
    lines.push(`- **Minimização:** ${p.minimizationFields}`);
    lines.push(`- **Anonimização/Pseudonimização:** ${p.anonymizationMethod} (Reversão: ${p.reversibilityCriteria})`);
    lines.push(`- **Retenção e expurgo:** ${p.retentionAndPurge}`);
    lines.push(`- **Direito à explicação:** ${p.explanationRight}`);
    lines.push(`- **Transferência internacional:** ${p.internationalTransfer}`);
    lines.push(`- **LIA (Necessidade / Proporcionalidade / Salvaguardas):** ${p.liaNecessity} | ${p.liaProportionality} | ${p.liaSafeguards}`);
    lines.push(`- **Status DPO:** ${p.dpoStatus} · **Decisão do Comitê:** ${p.committeeDecision}`);
    lines.push('');
  });

  // 05
  pushMeta(4);
  lines.push('| Agente | Patrocinador Humano | Ferramenta / Ação | Protocolo | Autonomia | Escopo OAuth (RFC 8693) | Condição ABAC | Aprovação |');
  lines.push('|---|---|---|---|---|---|---|---|');
  AGENT_PERMISSIONS.forEach((p) => {
    lines.push(
      `| ${p.agent} | ${p.humanSponsor} | ${p.toolOrAction} | ${p.protocol} | ${p.autonomyLevel} | ${p.oauthScope} | ${p.abacCondition} | ${p.approvalGate} |`
    );
  });
  lines.push('');

  // 06
  pushMeta(5);
  lines.push('| ID | Alerta | Sinal | Limiar | Severidade | Ação Automática | Responsável |');
  lines.push('|---|---|---|---|---|---|---|');
  OBSERVABILITY_ALERTS.forEach((a) => {
    lines.push(`| ${a.id} | ${a.alertName} | ${a.signal} | ${a.threshold} | ${a.severity} | ${a.automatedAction} | ${a.owner} |`);
  });
  lines.push('');

  // 07
  pushMeta(6);
  lines.push('| Grupo | Métrica | Unidade | Linha de Base | Meta | Fonte de Medição | Frequência |');
  lines.push('|---|---|---|---|---|---|---|');
  metrics.forEach((m) => {
    lines.push(`| ${m.group} | ${m.name} | ${m.unit} | ${m.baseline} | ${m.target} | ${m.source} | ${m.frequency} |`);
  });
  lines.push('');

  // 08
  pushMeta(7);
  lines.push('| Severidade | Critérios | SLA Contenção | Avaliação ANPD | Titulares | Ações Imediatas |');
  lines.push('|---|---|---|---|---|---|');
  INCIDENT_SEVERITIES.forEach((s) => {
    lines.push(`| ${s.level} | ${s.criteria} | ${s.containmentSla} | ${s.anpdAssessment} | ${s.subjectNotification} | ${s.immediateActions} |`);
  });
  lines.push('');

  // 09
  pushMeta(8);
  ROADMAP_PHASES.forEach((ph) => {
    lines.push(`### ${ph.phaseLabel} — ${ph.title} (${ph.timeline})`);
    lines.push(ph.scope);
    lines.push('');
    lines.push('**Critérios Go:**');
    ph.goCriteria.forEach((g) => {
      lines.push(`- [${checkedGoIds[g.id] ? 'x' : ' '}] ${g.text}`);
    });
    lines.push('');
    lines.push(`**Gatilhos No-Go:** ${ph.noGoTriggers.join('; ')}`);
    lines.push('');
  });

  // 10
  pushMeta(9);
  lines.push('| Status | Domínio | Ref | Item de Auditoria | Método de Teste | Evidência Esperada |');
  lines.push('|---|---|---|---|---|---|');
  AUDIT_CHECKLIST_ITEMS.forEach((item) => {
    lines.push(
      `| [${checkedAuditIds[item.id] ? 'x' : ' '}] | ${item.domain} | ${item.controlRef} | ${item.item} | ${item.testMethod} | ${item.expectedEvidence} |`
    );
  });
  lines.push('');

  // 11
  pushMeta(10);
  lines.push('| ID | Risco Residual | Exposição | Plano de Mitigação | Gatilho | Dono | Autoridade de Aceite |');
  lines.push('|---|---|---|---|---|---|---|');
  RESIDUAL_RISKS.forEach((r) => {
    lines.push(`| ${r.id} | ${r.risk} | ${r.exposure} | ${r.mitigationPlan} | ${r.trigger} | ${r.owner} | ${r.acceptanceAuthority} |`);
  });
  lines.push('');

  // 12
  pushMeta(11);
  lines.push('### Premissas Explícitas');
  OPEN_ASSUMPTIONS.forEach((a) => lines.push(`- ${a}`));
  lines.push('');
  lines.push('### Dependências');
  PROGRAM_DEPENDENCIES.forEach((d) => lines.push(`- ${d}`));
  lines.push('');
  lines.push('### Perguntas em Aberto');
  DISCOVERY_QUESTIONS.forEach((q) => lines.push(`- ${q}`));

  return lines.join('\n');
}

export function downloadTextFile(filename: string, content: string, mime = 'text/markdown;charset=utf-8') {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
