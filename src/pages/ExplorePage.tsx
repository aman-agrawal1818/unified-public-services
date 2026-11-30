import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, ArrowRight, Mic, FileText } from 'lucide-react';
import { INSTITUTIONS, CATEGORY_LABELS } from '@/data/institutions';
import type { InstitutionCategoryId } from '@/data/types';
import { InstitutionIcon } from '@/components/InstitutionIcon';
import { useReveal } from '@/hooks/useReveal';
import { cn } from '@/lib/utils';

type CatFilter = InstitutionCategoryId | 'all';

export default function ExplorePage() {
  const [query, setQuery] = useState('');
  const [cat, setCat] = useState<CatFilter>('all');
  const revealRef = useReveal<HTMLElement>();

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return INSTITUTIONS.filter((inst) => {
      if (cat !== 'all' && inst.categoryId !== cat) return false;
      if (!q) return true;
      return (
        inst.name.toLowerCase().includes(q) ||
        inst.tagline.toLowerCase().includes(q) ||
        inst.description.toLowerCase().includes(q) ||
        inst.services.some((s) => s.name.toLowerCase().includes(q) || s.keywords.some((k) => k.includes(q)))
      );
    });
  }, [query, cat]);

  const cats: CatFilter[] = ['all', ...(Object.keys(CATEGORY_LABELS) as InstitutionCategoryId[])];

  return (
    <article ref={revealRef} className="container-page py-12">
      <div className="reveal">
        <p className="eyebrow mb-2">Explore Institutions</p>
        <h1 className="display-heading text-3xl text-ivory-50 sm:text-4xl">Know your desk before you go.</h1>
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-ivory-300/75">
          Browse the institutions this platform covers, see what each one handles, and jump straight into Get Help or a
          complaint for that desk.
        </p>
      </div>

      {/* Search + filters */}
      <div className="reveal mt-8 flex flex-col gap-4">
        <div className="relative max-w-md">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-charcoal-400" />
          <input
            className="input-field pl-11"
            placeholder="Search institutions or services…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search institutions"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {cats.map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={cn(
                'rounded-full border px-4 py-1.5 text-xs font-medium transition-colors',
                cat === c
                  ? 'border-copper-500/70 bg-copper-600/20 text-copper-300'
                  : 'border-charcoal-600/70 text-ivory-300/70 hover:border-ivory-400/40 hover:text-ivory-100',
              )}
            >
              {c === 'all' ? 'All' : CATEGORY_LABELS[c]}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <p className="mt-14 rounded-3xl border border-dashed border-charcoal-600/70 px-8 py-16 text-center text-sm text-ivory-300/60">
          No institutions match “{query}”. Try a broader term like “tax”, “licence” or “bill”.
        </p>
      ) : (
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((inst, i) => (
            <Link
              key={inst.id}
              to={`/explore/${inst.id}`}
              className="reveal surface group flex flex-col rounded-3xl p-6 transition-all duration-400 hover:-translate-y-1 hover:border-copper-600/50 hover:shadow-[0_16px_50px_-16px_rgba(0,0,0,0.8)]"
              style={{ transitionDelay: `${(i % 3) * 80}ms` }}
            >
              <div className="flex items-center justify-between">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-charcoal-600/70 bg-charcoal-850">
                  <InstitutionIcon name={inst.icon} className={`h-5 w-5 ${inst.accent}`} />
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-ivory-300/50">
                  {CATEGORY_LABELS[inst.categoryId]}
                </span>
              </div>
              <h2 className="mt-5 font-display text-xl text-ivory-50">{inst.name}</h2>
              <p className="mt-2 flex-1 text-[13px] leading-relaxed text-ivory-300/75">{inst.tagline}</p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {inst.services.slice(0, 3).map((s) => (
                  <span key={s.name} className="rounded-full bg-charcoal-800/80 px-2.5 py-1 text-[10px] text-ivory-300/70">
                    {s.name}
                  </span>
                ))}
                {inst.services.length > 3 && (
                  <span className="rounded-full bg-charcoal-800/80 px-2.5 py-1 text-[10px] text-copper-300">
                    +{inst.services.length - 3} more
                  </span>
                )}
              </div>
              <span className="mt-5 inline-flex items-center gap-2 text-xs font-medium text-emerald-300 opacity-70 transition-opacity group-hover:opacity-100">
                View details <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      )}

      {/* Bottom guidance */}
      <div className="reveal mt-16 flex flex-col items-center gap-4 rounded-3xl border border-charcoal-700/50 bg-gradient-to-r from-charcoal-900/80 to-charcoal-850/60 px-8 py-10 text-center">
        <h3 className="display-heading text-2xl text-ivory-50">Not sure which office you need?</h3>
        <p className="max-w-md text-sm text-ivory-300/75">
          Describe your situation to the assistant and it will point you to the right institution automatically.
        </p>
        <div className="mt-2 flex flex-wrap justify-center gap-3">
          <Link to="/assistant" className="btn-primary"><Mic className="h-4 w-4" /> Ask Anything</Link>
          <Link to="/complaint" className="btn-ghost"><FileText className="h-4 w-4" /> Raise a Complaint</Link>
        </div>
      </div>
    </article>
  );
}
