import { DeliverableMeta } from '../types/blueprint';

interface SectionHeaderProps {
  meta: DeliverableMeta;
  subtitle?: string;
}

export function SectionHeader({ meta, subtitle }: SectionHeaderProps) {
  return (
    <header className="mb-8 border-b border-slate-200 pb-6 print-avoid-break">
      <div className="mb-2 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-slate-500">
        <span>Entregável {meta.number} de 12</span>
        <span aria-hidden="true">·</span>
        <span>{meta.group}</span>
      </div>
      <h2 className="font-editorial text-2xl font-medium tracking-tight text-slate-900 sm:text-3xl">
        {meta.number}. {meta.title}
      </h2>
      {subtitle && (
        <p className="mt-2 max-w-[70ch] text-sm leading-relaxed text-slate-600 sm:text-[15px]">
          {subtitle}
        </p>
      )}
      <dl className="mt-5 grid grid-cols-1 gap-4 border-t border-slate-100 pt-4 text-xs sm:grid-cols-3">
        <div>
          <dt className="font-medium text-slate-500">Responsável sugerido</dt>
          <dd className="mt-1 text-slate-800">{meta.responsavel}</dd>
        </div>
        <div>
          <dt className="font-medium text-slate-500">Prazo relativo</dt>
          <dd className="mt-1 font-mono-num text-slate-800">{meta.prazoRelativo}</dd>
        </div>
        <div>
          <dt className="font-medium text-slate-500">Critério de aceite</dt>
          <dd className="mt-1 text-slate-800">{meta.criterioAceite}</dd>
        </div>
      </dl>
    </header>
  );
}
