import { RotateCcw, X } from 'lucide-react';
import { DEFAULT_COMPANY_CONTEXT } from '../data/blueprintData';
import { CompanyContext } from '../types/blueprint';

interface ContextModalProps {
  open: boolean;
  onClose: () => void;
  context: CompanyContext;
  onChange: (next: CompanyContext) => void;
}

export function ContextModal({ open, onClose, context, onChange }: ContextModalProps) {
  if (!open) return null;

  const update = <K extends keyof CompanyContext>(key: K, value: CompanyContext[K]) => {
    onChange({ ...context, [key]: value });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-slate-900/40 backdrop-blur-[1px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Editar contexto da empresa"
    >
      <div
        className="flex h-full w-full max-w-lg flex-col border-l border-slate-200 bg-white shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
          <div>
            <h3 className="font-editorial text-xl font-medium text-slate-900">
              Contexto da Empresa
            </h3>
            <p className="mt-0.5 text-xs text-slate-500">
              Os valores preenchidos atualizam os 12 entregáveis e o arquivo exportado.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-md p-2 text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A8A]/40"
            aria-label="Fechar painel"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 space-y-4 overflow-y-auto px-6 py-5 text-sm">
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-600" htmlFor="ctx-empresa">
              Nome da empresa
            </label>
            <input
              id="ctx-empresa"
              type="text"
              value={context.empresa}
              onChange={(e) => update('empresa', e.target.value)}
              className="w-full rounded-md border border-slate-200 px-3 py-2 text-slate-900 focus:border-[#1E3A8A] focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/15"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-600" htmlFor="ctx-setor">
                Setor
              </label>
              <input
                id="ctx-setor"
                type="text"
                value={context.setor}
                onChange={(e) => update('setor', e.target.value)}
                className="w-full rounded-md border border-slate-200 px-3 py-2 text-slate-900 focus:border-[#1E3A8A] focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/15"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-600" htmlFor="ctx-unidades">
                Unidades / países
              </label>
              <input
                id="ctx-unidades"
                type="text"
                value={context.unidades}
                onChange={(e) => update('unidades', e.target.value)}
                className="w-full rounded-md border border-slate-200 px-3 py-2 text-slate-900 focus:border-[#1E3A8A] focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/15"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-slate-600" htmlFor="ctx-porte">
              Porte (número de funcionários / faturamento)
            </label>
            <input
              id="ctx-porte"
              type="text"
              value={context.porte}
              onChange={(e) => update('porte', e.target.value)}
              className="w-full rounded-md border border-slate-200 px-3 py-2 text-slate-900 focus:border-[#1E3A8A] focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/15"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-600" htmlFor="ctx-ia">
                Maturidade em IA
              </label>
              <select
                id="ctx-ia"
                value={context.maturidadeIA}
                onChange={(e) => update('maturidadeIA', e.target.value as CompanyContext['maturidadeIA'])}
                className="w-full rounded-md border border-slate-200 bg-white px-2.5 py-2 text-slate-900 focus:border-[#1E3A8A] focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/15"
              >
                <option value="Nenhuma">Nenhuma</option>
                <option value="Piloto">Piloto</option>
                <option value="Escala">Escala</option>
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-600" htmlFor="ctx-seg">
                Segurança
              </label>
              <select
                id="ctx-seg"
                value={context.maturidadeSeguranca}
                onChange={(e) =>
                  update('maturidadeSeguranca', e.target.value as CompanyContext['maturidadeSeguranca'])
                }
                className="w-full rounded-md border border-slate-200 bg-white px-2.5 py-2 text-slate-900 focus:border-[#1E3A8A] focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/15"
              >
                <option value="Nenhuma">Nenhuma</option>
                <option value="Básica">Básica</option>
                <option value="Avançada">Avançada</option>
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-600" htmlFor="ctx-lgpd">
                LGPD
              </label>
              <select
                id="ctx-lgpd"
                value={context.maturidadeLGPD}
                onChange={(e) => update('maturidadeLGPD', e.target.value as CompanyContext['maturidadeLGPD'])}
                className="w-full rounded-md border border-slate-200 bg-white px-2.5 py-2 text-slate-900 focus:border-[#1E3A8A] focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/15"
              >
                <option value="Nenhuma">Nenhuma</option>
                <option value="Em implantação">Em implantação</option>
                <option value="Consolidada">Consolidada</option>
              </select>
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-slate-600" htmlFor="ctx-stack">
              Stack atual (Cloud, BD, Identity Provider, ferramentas)
            </label>
            <textarea
              id="ctx-stack"
              rows={2}
              value={context.stack}
              onChange={(e) => update('stack', e.target.value)}
              className="w-full rounded-md border border-slate-200 px-3 py-2 text-slate-900 focus:border-[#1E3A8A] focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/15"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-slate-600" htmlFor="ctx-casos">
              Casos de uso prioritários (2 a 5)
            </label>
            <textarea
              id="ctx-casos"
              rows={3}
              value={context.casosDeUso}
              onChange={(e) => update('casosDeUso', e.target.value)}
              className="w-full rounded-md border border-slate-200 px-3 py-2 text-slate-900 focus:border-[#1E3A8A] focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/15"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-600" htmlFor="ctx-orc">
                Orçamento aproximado
              </label>
              <input
                id="ctx-orc"
                type="text"
                value={context.orcamento}
                onChange={(e) => update('orcamento', e.target.value)}
                className="w-full rounded-md border border-slate-200 px-3 py-2 text-slate-900 focus:border-[#1E3A8A] focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/15"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-600" htmlFor="ctx-prazo">
                Prazo para 1º resultado
              </label>
              <input
                id="ctx-prazo"
                type="text"
                value={context.prazo}
                onChange={(e) => update('prazo', e.target.value)}
                className="w-full rounded-md border border-slate-200 px-3 py-2 text-slate-900 focus:border-[#1E3A8A] focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/15"
              />
            </div>
          </div>

          <p className="border-t border-slate-100 pt-3 text-xs leading-relaxed text-slate-500">
            Campos mantidos entre colchetes permanecem explicitamente sinalizados como premissas pendentes de preenchimento.
          </p>
        </div>

        <div className="flex items-center justify-between border-t border-slate-200 bg-slate-50 px-6 py-3.5">
          <button
            type="button"
            onClick={() => onChange(DEFAULT_COMPANY_CONTEXT)}
            className="inline-flex items-center gap-1.5 rounded-md px-3 py-2 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-200/70 hover:text-slate-900"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Restaurar padrão
          </button>
          <button
            type="button"
            onClick={onClose}
            className="rounded-md bg-[#1E3A8A] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#172E6E]"
          >
            Concluir
          </button>
        </div>
      </div>
    </div>
  );
}
