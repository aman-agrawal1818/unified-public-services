import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Mic, FileText, AlertCircle, ChevronRight, BookOpen } from 'lucide-react';
import { getInstitution, CATEGORY_LABELS } from '@/data/institutions';
import { InstitutionIcon } from '@/components/InstitutionIcon';
import { useReveal } from '@/hooks/useReveal';

export default function InstitutionDetailPage() {
  const { id } = useParams<{ id: string }>();
  const inst = getInstitution(id);
  const revealRef = useReveal<HTMLElement>();

  if (!inst) {
    return (
      <div className="container-page py-24 text-center">
        <AlertCircle className="mx-auto h-10 w-10 text-copper-400" />
        <h1 className="display-heading mt-4 text-2xl text-ivory-50">Institution not found</h1>
        <p className="mt-2 text-sm text-ivory-300/70">The page you are looking for does not exist.</p>
        <Link to="/explore" className="btn-copper mt-8">Back to Explore</Link>
      </div>
    );
  }

  return (
    <article ref={revealRef} className="container-page py-10">
      <Link to="/explore" className="inline-flex items-center gap-2 text-xs text-ivory-300/70 transition-colors hover:text-ivory-100">
        <ArrowLeft className="h-3.5 w-3.5" /> All institutions
      </Link>

      {/* Header */}
      <header className="reveal mt-6 flex flex-col gap-6 border-b border-charcoal-700/50 pb-10 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex items-start gap-5">
          <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-3xl border border-charcoal-600/70 bg-charcoal-850">
            <InstitutionIcon name={inst.icon} className={`h-7 w-7 ${inst.accent}`} />
          </span>
          <div>
            <p className="eyebrow mb-1.5">{CATEGORY_LABELS[inst.categoryId]}</p>
            <h1 className="display-heading text-3xl text-ivory-50 sm:text-4xl">{inst.name}</h1>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-ivory-300/80">{inst.description}</p>
          </div>
        </div>
        <div className="flex shrink-0 flex-col gap-2.5 sm:min-w-[220px]">
          <Link to="/get-help" state={{ institutionId: inst.id }} className="btn-primary !py-2.5 !text-[13px]">
            <Mic className="h-4 w-4" /> Get Help with {inst.shortName}
          </Link>
          <Link to="/complaint" state={{ institutionId: inst.id }} className="btn-copper !py-2.5 !text-[13px]">
            <FileText className="h-4 w-4" /> Raise a Complaint
          </Link>
        </div>
      </header>

      <div className="mt-12 grid gap-12 lg:grid-cols-[1.5fr_1fr]">
        {/* Services */}
        <section>
          <p className="eyebrow reveal mb-6">Services & procedures</p>
          <div className="space-y-5">
            {inst.services.map((svc, i) => (
              <div key={svc.name} className="reveal surface rounded-3xl p-6 transition-colors duration-300 hover:border-copper-600/40" style={{ transitionDelay: `${i * 60}ms` }}>
                <div className="flex items-start justify-between gap-4">
                  <h2 className="font-display text-lg text-ivory-50">{svc.name}</h2>
                  <BookOpen className="h-4 w-4 shrink-0 text-copper-400/70" />
                </div>
                <p className="mt-2.5 text-sm leading-[1.7] text-ivory-300/85">{svc.summary}</p>

                {svc.doc && (
                  <div className="mt-4 space-y-4 border-t border-charcoal-700/50 pt-4">
                    <div>
                      <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.2em] text-copper-400">
                        How to fill: {svc.doc.name}
                      </p>
                      <ol className="space-y-2">
                        {svc.doc.steps.map((s, si) => (
                          <li key={si} className="flex gap-3 text-[13px] leading-relaxed text-ivory-200/90">
                            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-600/25 text-[10px] font-semibold text-emerald-300">
                              {si + 1}
                            </span>
                            {s}
                          </li>
                        ))}
                      </ol>
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <p className="mb-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-copper-400">Documents</p>
                        <ul className="space-y-1">
                          {svc.doc.documents.map((d, di) => (
                            <li key={di} className="flex items-center gap-2 text-[13px] text-ivory-200/90">
                              <span className="h-1 w-1 rounded-full bg-copper-400" /> {d}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <p className="mb-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-emerald-400">Eligibility</p>
                        <p className="text-[13px] leading-relaxed text-ivory-200/90">{svc.doc.eligibility}</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Side column */}
        <aside className="space-y-6">
          <section className="reveal surface rounded-3xl p-6">
            <h2 className="font-display text-lg text-ivory-50">Common problems</h2>
            <ul className="mt-4 space-y-4">
              {inst.commonProblems.map((p) => (
                <li key={p.title} className="border-l-2 border-copper-700/60 pl-4">
                  <p className="text-sm font-medium text-ivory-100">{p.title}</p>
                  <p className="mt-1 text-[13px] leading-relaxed text-ivory-300/75">{p.description}</p>
                </li>
              ))}
            </ul>
            <Link to="/complaint" state={{ institutionId: inst.id }} className="mt-5 inline-flex items-center gap-1.5 text-xs font-medium text-emerald-300 hover:text-emerald-200">
              Facing one of these? Raise a complaint <ChevronRight className="h-3.5 w-3.5" />
            </Link>
          </section>

          <section className="reveal rounded-3xl border border-emerald-800/40 bg-emerald-900/15 p-6">
            <h2 className="font-display text-lg text-ivory-50">Prefer to just talk?</h2>
            <p className="mt-2 text-[13px] leading-relaxed text-ivory-300/80">
              Describe your {inst.shortName.toLowerCase()} question in plain words — the assistant identifies the exact
              service and walks you through it.
            </p>
            <Link to="/get-help" state={{ institutionId: inst.id }} className="btn-primary mt-5 !py-2.5 !text-[13px]">
              <Mic className="h-4 w-4" /> Open Get Help
            </Link>
          </section>
        </aside>
      </div>
    </article>
  );
}
