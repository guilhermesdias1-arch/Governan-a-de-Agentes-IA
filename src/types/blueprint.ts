export type DeliverableId =
  | 'd01'
  | 'd02'
  | 'd03'
  | 'd04'
  | 'd05'
  | 'd06'
  | 'd07'
  | 'd08'
  | 'd09'
  | 'd10'
  | 'd11'
  | 'd12';

export interface CompanyContext {
  empresa: string;
  setor: string;
  porte: string;
  unidades: string;
  maturidadeIA: 'Nenhuma' | 'Piloto' | 'Escala';
  maturidadeSeguranca: 'Nenhuma' | 'Básica' | 'Avançada';
  maturidadeLGPD: 'Nenhuma' | 'Em implantação' | 'Consolidada';
  stack: string;
  casosDeUso: string;
  orcamento: string;
  prazo: string;
}

export interface DeliverableMeta {
  id: DeliverableId;
  number: string;
  title: string;
  shortTitle: string;
  group: 'Fundação' | 'Arquitetura e Segurança' | 'Operação e Valor' | 'Execução';
  responsavel: string;
  prazoRelativo: string;
  criterioAceite: string;
}

export interface ControlPlaneLayer {
  id: number;
  name: string;
  role: string;
  protocol: string;
  controls: string[];
  failureMode: string;
  evidence: string;
  metric: string;
}

export interface FlowPattern {
  id: string;
  name: string;
  whenToUse: string;
  mechanism: string;
  fallback: string;
  autonomyCeiling: string;
}

export interface AutonomyLevel {
  level: 'Nível 0' | 'Nível 1' | 'Nível 2' | 'Nível 3';
  classification: string;
  examples: string;
  approval: string;
  controls: string;
}

export interface AgentRole {
  name: string;
  mandate: string;
  authority: string;
  forbidden: string;
  modelPolicy: string;
}

export interface RiskControl {
  id: string;
  category: 'OWASP Agentic' | 'LGPD' | 'Segurança de Infraestrutura';
  frameworkRef: string;
  riskName: string;
  severity: 'Crítica' | 'Alta' | 'Média';
  layer: string;
  controlDescription: string;
  deterministicMechanism: string;
  auditEvidence: string;
  verificationMetric: string;
}

export interface DpiaProfile {
  id: string;
  agentName: string;
  useCase: string;
  autonomyLevel: 'Nível 0' | 'Nível 1' | 'Nível 2';
  dataCategories: string;
  sensitiveData: boolean;
  legalBasis: string;
  purpose: string;
  purposeDeviationBlock: string;
  minimizationFields: string;
  anonymizationMethod: string;
  reversibilityCriteria: string;
  retentionAndPurge: string;
  explanationRight: string;
  dataSubjectChannel: string;
  auditTrailElements: string;
  internationalTransfer: string;
  liaNecessity: string;
  liaProportionality: string;
  liaSafeguards: string;
  residualRisk: 'Baixo' | 'Médio' | 'Alto';
  dpoStatus: 'Pendente de revisão' | 'Aprovado com ressalvas' | 'Aprovado' | 'Bloqueado';
  committeeDecision: 'Aguardando parecer' | 'Aprovado para piloto' | 'Aprovado para escala' | 'Suspenso';
  notes: string;
}

export interface AgentPermissionRow {
  id: string;
  agent: string;
  humanSponsor: string;
  toolOrAction: string;
  protocol: 'MCP' | 'A2A';
  autonomyLevel: 'Nível 0' | 'Nível 1' | 'Nível 2' | 'Nível 3';
  oauthScope: string;
  abacCondition: string;
  rateLimit: string;
  approvalGate: string;
}

export interface ObservabilityAlert {
  id: string;
  alertName: string;
  signal: string;
  threshold: string;
  severity: 'P1 Crítico' | 'P2 Alto' | 'P3 Médio';
  automatedAction: string;
  owner: string;
}

export interface MetricRow {
  id: string;
  group: 'Negócio' | 'Técnica e Segurança';
  name: string;
  unit: string;
  baseline: string;
  target: string;
  source: string;
  frequency: string;
  notes: string;
}

export interface IncidentSeverity {
  level: 'S1 — Crítico' | 'S2 — Alto' | 'S3 — Médio' | 'S4 — Baixo';
  criteria: string;
  containmentSla: string;
  anpdAssessment: string;
  subjectNotification: string;
  immediateActions: string;
}

export interface RoadmapPhase {
  id: 'fase-1' | 'fase-2' | 'fase-3';
  phaseLabel: string;
  title: string;
  timeline: string;
  scope: string;
  autonomyScope: string;
  dataPolicy: string;
  deliverables: string[];
  goCriteria: { id: string; text: string }[];
  noGoTriggers: string[];
  approvers: string;
}

export interface AuditChecklistItem {
  id: string;
  domain: 'LGPD' | 'Segurança e Red Team' | 'Arquitetura, NHI e Protocolos' | 'Explicabilidade' | 'Observabilidade e ROI';
  controlRef: string;
  item: string;
  testMethod: string;
  expectedEvidence: string;
}

export interface ResidualRisk {
  id: string;
  risk: string;
  category: string;
  exposure: 'Alta' | 'Média' | 'Baixa';
  reasonResidual: string;
  mitigationPlan: string;
  trigger: string;
  owner: string;
  acceptanceAuthority: string;
}

export interface GlossaryEntry {
  term: string;
  acronym?: string;
  definition: string;
  contextInProgram: string;
}
