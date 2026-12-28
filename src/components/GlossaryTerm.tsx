import { useEffect, useRef, useState } from 'react';
import { GLOSSARY_TERMS } from '../data/blueprintData';

interface GlossaryTermProps {
  term: string;
  label?: string;
}

export function GlossaryTerm({ term, label }: GlossaryTermProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLSpanElement>(null);

  const entry = GLOSSARY_TERMS.find(
    (item) => item.term.toLowerCase() === term.toLowerCase()
  );

  useEffect(() => {
    if (!open) return;
    const handleOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, [open]);

  if (!entry) {
    return <span>{label ?? term}</span>;
  }

  return (
    <span ref={containerRef} className="relative inline-block">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="cursor-pointer border-b border-dotted border-slate-400 text-inherit transition-colors hover:border-[#1E3A8A] hover:text-[#1E3A8A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A8A]/40"
        aria-expanded={open}
      >
        {label ?? term}
      </button>
      {open && (
        <span
          role="dialog"
          aria-label={`Definição de ${entry.term}`}
          className="no-print absolute bottom-full left-0 z-40 mb-2 block w-72 rounded-md border border-slate-200 bg-white p-3.5 text-left text-xs shadow-lg sm:w-80"
        >
          <span className="block font-semibold text-slate-900">
            {entry.term}
            {entry.acronym ? ` — ${entry.acronym}` : ''}
          </span>
          <span className="mt-1.5 block leading-relaxed text-slate-600">
            {entry.definition}
          </span>
          <span className="mt-2 block border-t border-slate-100 pt-2 text-[11px] leading-relaxed text-slate-500">
            No programa: {entry.contextInProgram}
          </span>
        </span>
      )}
    </span>
  );
}
