import { Link } from 'react-router-dom';
import { ArrowRight, FileText, UserRound } from 'lucide-react';
import type { ReactNode } from 'react';
import { getInstitution } from '@/data/institutions';
import { InstitutionIcon } from './InstitutionIcon';

/** Renders assistant text with **bold** segments and structured panels. */
export function AssistantMessage({
  text,
  meta,
  onQuickReply,
}: {
  text: string;
  meta?: { steps?: string[]; documents?: string[]; eligibility?: string; institutionId?: string; quickReplies?: string[] };
  onQuickReply?: (q: string) => void;
}) {
  const inst = getInstitution(meta?.institutionId);
  const parts = text.split(/\*\*(.+?)\*\*/g);

  return (
    <div className="max-w-2xl">
      <p className="text-[15px] leading-[1.65] text-ivory-100/95">
        {parts.map((p, i) => (i % 2 === 1 ? <strong key={i} className="font-semibold text-copper-300">{p}</strong> : p))}
      </p>

      {meta?.steps && meta.steps.length > 0 && (
        <div className="mt-4 rounded-2xl border border-charcoal-600/60 bg-charcoal-900/70 p-4">
          <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.22em] text-copper-400">Step by step</p>
          <ol className="space-y-2.5">
            {meta.steps.map((s, i) => (
              <li key={i} className="flex gap-3 text-sm leading-relaxed text-ivory-200/90">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-600/25 text-[10px] font-semibold text-emerald-300">
                  {i + 1}
                </span>
                {s}
              </li>
            ))}
          </ol>
        </div>
      )}

      {meta?.documents && meta.documents.length > 0 && (
        <div className="mt-3 rounded-2xl border border-charcoal-600/60 bg-charcoal-900/70 p-4">
          <p className="mb-2.5 font-mono text-[10px] uppercase tracking-[0.22em] text-copper-400">Documents to carry</p>
          <ul className="grid gap-1.5 sm:grid-cols-2">
            {meta.documents.map((d, i) => (
              <li key={i} className="flex items-center gap-2 text-sm text-ivory-200/90">
                <span className="h-1 w-1 rounded-full bg-copper-400" /> {d}
              </li>
            ))}
          </ul>
        </div>
      )}

      {meta?.eligibility && (
        <div className="mt-3 rounded-2xl border border-emerald-700/40 bg-emerald-900/15 p-4">
          <p className="mb-1.5 font-mono text-[10px] uppercase tracking-[0.22em] text-emerald-400">Eligibility</p>
          <p className="text-sm leading-relaxed text-ivory-200/90">{meta.eligibility}</p>
        </div>
      )}

      {inst && (
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <Link
            to={`/explore/${inst.id}`}
            className="inline-flex items-center gap-2 rounded-full border border-charcoal-600 px-3.5 py-1.5 text-xs text-ivory-200 transition-colors hover:border-copper-500/70 hover:text-copper-300"
          >
            <InstitutionIcon name={inst.icon} className="h-3.5 w-3.5" />
            {inst.name} <ArrowRight className="h-3 w-3" />
          </Link>
          <Link
            to="/complaint"
            className="inline-flex items-center gap-2 rounded-full border border-charcoal-600 px-3.5 py-1.5 text-xs text-ivory-200 transition-colors hover:border-emerald-500/70 hover:text-emerald-300"
          >
            <FileText className="h-3.5 w-3.5" /> Raise a complaint
          </Link>
        </div>
      )}

      {meta?.quickReplies && meta.quickReplies.length > 0 && onQuickReply && (
        <div className="mt-4 flex flex-wrap gap-2">
          {meta.quickReplies.map((q) => (
            <button
              key={q}
              onClick={() => onQuickReply(q)}
              className="rounded-full border border-charcoal-600/80 bg-charcoal-800/60 px-3.5 py-1.5 text-xs text-ivory-300 transition-all hover:border-emerald-500/60 hover:text-emerald-300"
            >
              {q}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export function UserMessage({ text }: { text: string }) {
  return (
    <p className="max-w-xl text-[15px] leading-[1.65] text-ivory-100">{text}</p>
  );
}

export function MessageRow({
  role,
  children,
}: {
  role: 'user' | 'assistant';
  children: ReactNode;
}) {
  const isUser = role === 'user';
  return (
    <div className={`flex gap-4 animate-fade-up ${isUser ? 'justify-end' : ''}`}>
      {!isUser && (
        <span className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-600/20 border border-emerald-600/40">
          <UserCircle />
        </span>
      )}
      <div
        className={
          isUser
            ? 'rounded-2xl rounded-tr-sm bg-copper-600/15 border border-copper-700/40 px-4 py-3'
            : 'rounded-2xl rounded-tl-sm bg-charcoal-850/80 border border-charcoal-700/60 px-4 py-3'
        }
      >
        {children}
      </div>
    </div>
  );
}

function UserCircle() {
  return (
    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-600/20 border border-emerald-600/40">
      <UserRound className="h-3.5 w-3.5 text-emerald-300" strokeWidth={1.75} />
    </span>
  );
}
