import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mic, FileText, Trash2, FlaskConical, ChevronDown, AlertCircle } from 'lucide-react';
import { useApp } from '@/state/AppContext';
import { EmptyState } from '@/components/VoiceOrb';
import { formatTime, excerpt } from '@/lib/utils';
import { getInstitution } from '@/data/institutions';

export default function DashboardPage() {
  const { history, removeEntry, clearHistory } = useApp();
  const [expanded, setExpanded] = useState<string | null>(null);
  const [confirming, setConfirming] = useState(false);

  const helps = history.filter((h) => h.kind === 'help');
  const complaints = history.filter((h) => h.kind === 'complaint');

  return (
    <div className="container-page py-10">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow mb-2">Dashboard</p>
          <h1 className="display-heading text-3xl text-ivory-50 sm:text-4xl">Your activity</h1>
          <p className="mt-2 flex items-center gap-2 text-xs text-copper-300/90">
            <FlaskConical className="h-3.5 w-3.5" />
            Demo history only — stored locally in this browser, never on a server. Nothing here is an official record.
          </p>
        </div>
        {history.length > 0 && (
          <div className="flex gap-2">
            {confirming ? (
              <>
                <button
                  onClick={() => {
                    clearHistory();
                    setConfirming(false);
                  }}
                  className="rounded-full border border-red-500/60 bg-red-900/20 px-4 py-2 text-xs text-red-300 hover:bg-red-900/40"
                >
                  Yes, clear everything
                </button>
                <button onClick={() => setConfirming(false)} className="btn-ghost !py-2 !text-xs">Cancel</button>
              </>
            ) : (
              <button onClick={() => setConfirming(true)} className="btn-ghost !py-2 !text-xs">
                <Trash2 className="h-3.5 w-3.5" /> Clear history
              </button>
            )}
          </div>
        )}
      </div>

      {history.length === 0 ? (
        <EmptyState icon={<Mic className="h-8 w-8" strokeWidth={1.5} />} title="No activity yet">
          Conversations from Get Help and confirmed complaints will appear here as clearly-labelled demo history.
          <span className="mt-3 block">
            <Link to="/get-help" className="btn-primary mt-2 !py-2 !text-xs">Start with Get Help</Link>
          </span>
        </EmptyState>
      ) : (
        <div className="grid gap-8 lg:grid-cols-2">
          <section>
            <h2 className="mb-4 flex items-center gap-2 font-display text-lg text-ivory-100">
              <Mic className="h-4 w-4 text-emerald-400" /> Get Help sessions
              <span className="rounded-full bg-charcoal-800 px-2 py-0.5 font-mono text-[10px] text-ivory-300/70">{helps.length}</span>
            </h2>
            {helps.length === 0 ? (
              <p className="rounded-2xl border border-dashed border-charcoal-600/60 px-5 py-8 text-center text-xs text-ivory-300/55">
                No help sessions yet.
              </p>
            ) : (
              <ul className="space-y-3">
                {helps.map((e) => (
                  <li key={e.id} className="surface rounded-2xl">
                    <button
                      onClick={() => setExpanded(expanded === e.id ? null : e.id)}
                      className="flex w-full items-center justify-between gap-3 p-4 text-left"
                    >
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium text-ivory-100">{e.title}</p>
                        <p className="mt-0.5 text-[11px] text-ivory-300/60">
                          {e.institutionName} · {formatTime(e.ts)}
                        </p>
                      </div>
                      <ChevronDown className={`h-4 w-4 shrink-0 text-ivory-300/50 transition-transform ${expanded === e.id ? 'rotate-180' : ''}`} />
                    </button>
                    {expanded === e.id && (
                      <div className="border-t border-charcoal-700/50 p-4 pt-3">
                        <p className="text-[13px] leading-relaxed text-ivory-300/85">{e.excerpt}</p>
                        {e.messages && (
                          <div className="mt-3 space-y-2">
                            {e.messages.slice(0, 6).map((m) => (
                              <p key={m.id} className={`rounded-lg px-3 py-2 text-xs leading-relaxed ${m.role === 'user' ? 'bg-copper-600/10 text-copper-200' : 'bg-charcoal-800/70 text-ivory-200/90'}`}>
                                <span className="mr-2 font-mono text-[9px] uppercase tracking-widest opacity-60">{m.role}</span>
                                {excerpt(m.text, 160)}
                              </p>
                            ))}
                          </div>
                        )}
                        <button onClick={() => removeEntry(e.id)} className="mt-3 inline-flex items-center gap-1.5 text-[11px] text-red-400/80 hover:text-red-300">
                          <Trash2 className="h-3 w-3" /> Remove
                        </button>
                      </div>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </section>

          <section>
            <h2 className="mb-4 flex items-center gap-2 font-display text-lg text-ivory-100">
              <FileText className="h-4 w-4 text-copper-400" /> Prepared complaints
              <span className="rounded-full bg-charcoal-800 px-2 py-0.5 font-mono text-[10px] text-ivory-300/70">{complaints.length}</span>
            </h2>
            {complaints.length === 0 ? (
              <p className="rounded-2xl border border-dashed border-charcoal-600/60 px-5 py-8 text-center text-xs text-ivory-300/55">
                No complaints prepared yet.
              </p>
            ) : (
              <ul className="space-y-3">
                {complaints.map((e) => (
                  <li key={e.id} className="surface rounded-2xl p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium text-ivory-100">{e.title}</p>
                        <p className="mt-0.5 text-[11px] text-ivory-300/60">
                          {e.complaint?.department} · {formatTime(e.ts)}
                        </p>
                      </div>
                      <button onClick={() => removeEntry(e.id)} className="shrink-0 text-red-400/70 hover:text-red-300" aria-label="Remove">
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <p className="mt-2.5 text-[13px] leading-relaxed text-ivory-300/80">{e.complaint?.description}</p>
                    {e.complaint?.severity && (
                      <span className={`mt-3 inline-block rounded-full px-2.5 py-0.5 text-[10px] font-medium capitalize ${
                        e.complaint.severity === 'high'
                          ? 'bg-red-900/30 text-red-300'
                          : e.complaint.severity === 'medium'
                            ? 'bg-copper-600/20 text-copper-300'
                            : 'bg-charcoal-700 text-ivory-300'
                      }`}>
                        {e.complaint.severity} severity
                      </span>
                    )}
                    <p className="mt-3 flex items-start gap-1.5 border-t border-charcoal-700/50 pt-2.5 text-[10px] leading-relaxed text-ivory-300/50">
                      <AlertCircle className="mt-0.5 h-3 w-3 shrink-0" />
                      Demo record — not submitted or tracked on any official system.
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>
      )}
    </div>
  );
}
