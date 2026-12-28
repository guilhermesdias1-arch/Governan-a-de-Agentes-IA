import { useMemo, useState } from 'react';
import { DELIVERABLES } from '../data/blueprintData';
import { MetricRow } from '../types/blueprint';
import { SectionHeader } from './SectionHeader';

interface RoiSectionProps {
  metrics: MetricRow[];
  onChangeMetrics: (next: MetricRow[]) => void;
}

export function RoiSection({ metrics, onChangeMetrics }: RoiSectionProps) {
  const [groupFilter, setGroupFilter] = useState<'Todas' | 'Negócio' | 'Técnica e Segurança'>('Todas');

  // Optional scenario calibration inputs (explicitly NOT company actuals)
  const [volumeMes, setVolumeMes] = useState<string>('');
  const [custoManualUnit, setCustoManualUnit] = useState<string>('');
  const [custoAgenteUnit, setCustoAgenteUnit] = useState<string>('');
  const [taxaSucessoPct, setTaxaSucessoPct] = useState<string>('70');
  const [investimentoInicial, setInvestimentoInicial] = useState<string>('');

  const updateBaseline = (id: string, value: string) => {
    onChangeMetrics(metrics.map((m) => (m.id === id ? { ...m, baseline: value } : m)));
  };

  const visibleMetrics = metrics.filter(
    (m) => groupFilter === 'Todas' || m.group === groupFilter
  );

  const simulation = useMemo(() => {
    const vol = Number(volumeMes);
    const manual = Number(custoManualUnit);
    const agente = Number(custoAgenteUnit);
    const taxa = Math.min(100, Math.max(0, Number(taxaSucessoPct))) / 100;
    const capex = Number(investimentoInicial);

    if (!vol || !manual || Number.isNaN(agente) || manual <= 0 || vol <= 0) {
      return null;
    }

    const custoAtualMes = vol * manual;
    const economiaUnit = Math.max(0, manual - agente);
    const economiaMensal = vol * taxa * economiaUnit;
    const economiaAnual = economiaMensal * 12;
    const paybackMeses = capex > 0 && economiaMensal > 0 ? capex / economiaMensal : null;
    const roi3Anos =
      capex > 0 ? (((economiaAnual * 3) - capex) / capex) * 100 : null;

    return { custoAtualMes, economiaMensal, economiaAnual, paybackMeses, roi3Anos };
  }, [volumeMes, custoManualUnit, custoAgenteUnit, taxaSucessoPct, investimentoInicial]);

  const fmtBRL = (val: number) =>
    val.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 });

  return (
    <section id="d07" className="print-break">
      <SectionHeader
        meta={DELIVERABLES[6]}
        subtitle="Indicadores de negócio, técnicos e de segurança. Linhas de base não informadas permanecem explicitamente como [INSERIR MÉTRICA] até coleta auditada no piloto — edite os campos abaixo para calibrar."
      />

      {/* Benchmarks Reference Strip */}
      <div className="mb-8 grid grid-cols-1 gap-6 border-y border-slate-200 py-5 md:grid-cols-2">
        <div>
          <div className="text-xs font-medium text-slate-500">
            Referência de ambição · Forrester (engajamento com clientes)
          </div>
          <div className="mt-1.5 flex flex-wrap items-baseline gap-x-6 gap-y-1">
            <span className="font-mono-num text-2xl font-medium text-slate-900">207%</span>
            <span className="text-xs text-slate-600">
              ROI em 3 anos · payback inferior a 6 meses
            </span>
          </div>
          <p className="mt-1.5 text-[11px] leading-relaxed text-slate-500">
            Referência externa de mercado — não constitui promessa de resultado. Calibrar obrigatoriamente com dados reais do piloto.
          </p>
        </div>
        <div>
          <div className="text-xs font-medium text-slate-500">
            Referência de ambição · Serviços financeiros (120 mil tickets/mês)
          </div>
          <div className="mt-1.5 flex flex-wrap items-baseline gap-x-6 gap-y-1">
            <span className="font-mono-num text-2xl font-medium text-slate-900">−90,3%</span>
            <span className="text-xs text-slate-600">
              tempo mediano · −83,2% no custo por ticket concluído
            </span>
          </div>
          <p className="mt-1.5 text-[11px] leading-relaxed text-slate-500">
            Benchmark para grandes volumes padronizados; resultados reais variam conforme maturidade de dados e nível de HITL exigido.
          </p>
        </div>
      </div>

      {/* Interactive Filter */}
      <div className="no-print mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex gap-1 rounded-lg bg-slate-100 p-1">
          {(['Todas', 'Negócio', 'Técnica e Segurança'] as const).map((grp) => (
            <button
              key={grp}
              type="button"
              onClick={() => setGroupFilter(grp)}
              className={`whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                groupFilter === grp
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {grp}
            </button>
          ))}
        </div>
        <span className="text-xs text-slate-500">
          Clique na coluna &ldquo;Linha de base&rdquo; para preencher métricas reais da empresa.
        </span>
      </div>

      {/* Metrics Table */}
      <div className="mb-10 overflow-x-auto rounded-md border border-slate-200 bg-white">
        <table className="w-full min-w-[920px] border-collapse text-left text-xs">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50 text-slate-600">
              <th className="px-3.5 py-3 font-semibold">Grupo / Métrica</th>
              <th className="px-3.5 py-3 font-semibold">Linha de base</th>
              <th className="px-3.5 py-3 font-semibold">Meta</th>
              <th className="px-3.5 py-3 font-semibold">Fonte de medição</th>
              <th className="px-3.5 py-3 font-semibold">Frequência</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {visibleMetrics.map((m) => (
              <tr key={m.id} className="align-top hover:bg-slate-50/60">
                <td className="px-3.5 py-3.5">
                  <div className="text-[11px] font-medium text-slate-500">
                    {m.group} · {m.unit}
                  </div>
                  <div className="mt-0.5 font-semibold text-slate-900">{m.name}</div>
                  <div className="mt-1 text-[11px] text-slate-500">{m.notes}</div>
                </td>
                <td className="px-3.5 py-3.5">
                  <input
                    type="text"
                    value={m.baseline}
                    onChange={(e) => updateBaseline(m.id, e.target.value)}
                    aria-label={`Linha de base de ${m.name}`}
                    className="w-40 rounded border border-slate-200 bg-slate-50 px-2 py-1 font-mono-num text-[11px] text-slate-800 focus:border-[#1E3A8A] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/15"
                  />
                </td>
                <td className="px-3.5 py-3.5 leading-relaxed text-slate-700">{m.target}</td>
                <td className="px-3.5 py-3.5 leading-relaxed text-slate-600">{m.source}</td>
                <td className="whitespace-nowrap px-3.5 py-3.5 font-medium text-slate-700">
                  {m.frequency}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Transparent Pilot Calibration Calculator */}
      <div className="no-print rounded-md border border-slate-200 bg-white p-6">
        <div className="mb-4">
          <h3 className="text-sm font-semibold text-slate-900">
            Simulador de calibração do piloto (insira apenas dados reais medidos)
          </h3>
          <p className="mt-1 text-xs text-slate-500">
            Nenhum valor é pré-preenchido com estimativas fictícias. Preencha os campos para calcular payback e economia anualizada usando a fórmula auditável do programa.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-600" htmlFor="sim-vol">
              Volume mensal (tarefas)
            </label>
            <input
              id="sim-vol"
              type="number"
              min={0}
              placeholder="Ex.: 5000"
              value={volumeMes}
              onChange={(e) => setVolumeMes(e.target.value)}
              className="w-full rounded-md border border-slate-200 px-3 py-2 font-mono-num text-xs text-slate-900 focus:border-[#1E3A8A] focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/15"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-600" htmlFor="sim-manual">
              Custo manual atual (R$)
            </label>
            <input
              id="sim-manual"
              type="number"
              min={0}
              step="0.01"
              placeholder="R$/tarefa"
              value={custoManualUnit}
              onChange={(e) => setCustoManualUnit(e.target.value)}
              className="w-full rounded-md border border-slate-200 px-3 py-2 font-mono-num text-xs text-slate-900 focus:border-[#1E3A8A] focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/15"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-600" htmlFor="sim-agente">
              Custo total c/ agente (R$)
            </label>
            <input
              id="sim-agente"
              type="number"
              min={0}
              step="0.01"
              placeholder="Tokens+infra+HITL"
              value={custoAgenteUnit}
              onChange={(e) => setCustoAgenteUnit(e.target.value)}
              className="w-full rounded-md border border-slate-200 px-3 py-2 font-mono-num text-xs text-slate-900 focus:border-[#1E3A8A] focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/15"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-600" htmlFor="sim-taxa">
              Taxa automação (%)
            </label>
            <input
              id="sim-taxa"
              type="number"
              min={0}
              max={100}
              value={taxaSucessoPct}
              onChange={(e) => setTaxaSucessoPct(e.target.value)}
              className="w-full rounded-md border border-slate-200 px-3 py-2 font-mono-num text-xs text-slate-900 focus:border-[#1E3A8A] focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/15"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-600" htmlFor="sim-capex">
              Investimento inicial (R$)
            </label>
            <input
              id="sim-capex"
              type="number"
              min={0}
              placeholder="Implantação+seg."
              value={investimentoInicial}
              onChange={(e) => setInvestimentoInicial(e.target.value)}
              className="w-full rounded-md border border-slate-200 px-3 py-2 font-mono-num text-xs text-slate-900 focus:border-[#1E3A8A] focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/15"
            />
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 border-t border-slate-100 pt-4 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="text-xs text-slate-500">Custo atual / mês</div>
            <div className="mt-1 font-mono-num text-lg font-medium text-slate-900">
              {simulation ? fmtBRL(simulation.custoAtualMes) : '[INSERIR DADOS]'}
            </div>
          </div>
          <div>
            <div className="text-xs text-slate-500">Economia anualizada</div>
            <div className="mt-1 font-mono-num text-lg font-medium text-[#1E3A8A]">
              {simulation ? fmtBRL(simulation.economiaAnual) : '[INSERIR DADOS]'}
            </div>
          </div>
          <div>
            <div className="text-xs text-slate-500">Payback estimado</div>
            <div className="mt-1 font-mono-num text-lg font-medium text-slate-900">
              {simulation && simulation.paybackMeses !== null
                ? `${simulation.paybackMeses.toFixed(1)} meses`
                : '[INSERIR INVEST.]'}
            </div>
          </div>
          <div>
            <div className="text-xs text-slate-500">ROI projetado (3 anos)</div>
            <div className="mt-1 font-mono-num text-lg font-medium text-slate-900">
              {simulation && simulation.roi3Anos !== null
                ? `${simulation.roi3Anos.toFixed(0)}%`
                : '[INSERIR INVEST.]'}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
