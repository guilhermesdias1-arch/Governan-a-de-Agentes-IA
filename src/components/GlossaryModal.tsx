import { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import { GLOSSARY_TERMS } from '../data/blueprintData';

interface GlossaryModalProps {
  open: boolean;
  onClose: () => void;
}

export function GlossaryModal({ open, onClose }: GlossaryModalProps) {
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return GLOSSARY_TERMS;
    return GLOSSARY_TERMS.filter(
      (item) =>
        item.term.toLowerCase().includes(q) ||
        (item.acronym?.toLowerCase().includes(q) ?? false) ||
        item.definition.toLowerCase().includes(q)
    );
  }, [query]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-[1px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Glossário técnico do programa"
    >
      <div
        className="flex max-h-[85vh] w-full max-w-2xl flex-col overflow-hidden rounded-lg border border-slate-200 bg-white shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
          <div>
            <h3 className="font-editorial text-xl font-medium text-slate-900">
              Glossário Técnico
            </h3>
            <p className="mt-0.5 text-xs text-slate-500">
              Definições de siglas e protocolos utilizados nos 12 entregáveis.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-md p-2 text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A8A]/40"
            aria-label="Fechar glossário"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="border-b border-slate-100 px-6 py-3">
          <div className="relative">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar termo ou sigla (ex.: RFC 8693, ABAC, LGPD, MCP)..."
              className="w-full rounded-md border border-slate-200 bg-slate-50 py-2 pr-3 pl-9 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#1E3A8A] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/15"
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-2">
          {filtered.length === 0 ? (
            <p className="py-10 text-center text-sm text-slate-500">
              Nenhum termo encontrado para &ldquo;{query}&rdquo;.
            </p>
          ) : (
            <dl className="divide-y divide-slate-100">
              {filtered.map((item) => (
                <div key={item.term} className="py-4">
                  <dt className="text-sm font-semibold text-slate-900">
                    {item.term}
                    {item.acronym && (
                      <span className="font-normal text-slate-500">
                        {' '}
                        · {item.acronym}
                      </span>
                    )}
                  </dt>
                  <dd className="mt-1 text-sm leading-relaxed text-slate-700">
                    {item.definition}
                  </dd>
                  <dd className="mt-1.5 text-xs text-slate-500">
                    Aplicação no programa: {item.contextInProgram}
                  </dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      </div>
    </div>
  );
}
