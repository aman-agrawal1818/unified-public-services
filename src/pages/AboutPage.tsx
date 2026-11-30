import { useState } from 'react';
import { Target, Eye, Mail, Github, Linkedin, Pencil, Check, X, Plus } from 'lucide-react';
import { useReveal } from '@/hooks/useReveal';

const VISION_TEXT = `Our vision is to make essential public services simple, accessible and understandable for every citizen. We aim to create one intelligent platform where people can either select an institution themselves or simply describe their problem or requirement through voice or chat. The AI assistant will understand their needs, identify the relevant institution, and guide them through the right complaint or assistance process. Citizens will always have the flexibility to explore services on their own or receive personalised guidance from the AI.

We want to make accessing public services as simple as having a conversation.`;

interface Developer {
  id: string;
  name: string;
  role: string;
  github: string;
  email: string;
  linkedin?: string;
}

const DEFAULT_DEVELOPERS: Developer[] = [
  { id: 'dev-1', name: '', role: '', github: '', email: '', linkedin: '' },
];

const DEV_KEY = 'upsp:developers';

function loadDevelopers(): Developer[] {
  try {
    const raw = localStorage.getItem(DEV_KEY);
    if (!raw) return DEFAULT_DEVELOPERS;
    const parsed = JSON.parse(raw) as Developer[];
    return Array.isArray(parsed) && parsed.length
      ? parsed.map((d) => ({ linkedin: '', ...d }))
      : DEFAULT_DEVELOPERS;
  } catch {
    return DEFAULT_DEVELOPERS;
  }
}

const TECH_STACK = [
  { name: 'React 18 + TypeScript', detail: 'Component architecture with strict typing across all views.' },
  { name: 'Vite', detail: 'Build tooling and instant dev server; the app builds to static files.' },
  { name: 'Tailwind CSS', detail: 'Custom charcoal / ivory / copper / emerald design tokens.' },
  { name: 'React Router', detail: 'Client-side routing for all eight pages.' },
  { name: 'Web Speech API', detail: 'Browser-native speech recognition and synthesis — no cloud voice service.' },
  { name: 'Rule-based engine', detail: 'Local keyword-scoring matcher that maps free text to institutions, services and form guidance. Transparent and fully offline; a live AI model can be swapped in later behind the same interface.' },
  { name: 'localStorage', detail: 'Demo history, language preference and developer profiles persist locally. No backend, no accounts, no data leaves the device.' },
];

export default function AboutPage() {
  const revealRef = useReveal<HTMLElement>();
  const [developers, setDevelopers] = useState<Developer[]>(() => loadDevelopers());
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState<Developer[]>(developers);

  const startEdit = () => {
    setDraft(developers.some((d) => d.name) ? developers : [{ ...DEFAULT_DEVELOPERS[0] }]);
    setEditing(true);
  };

  const saveEdit = () => {
    const clean = draft.filter((d) => d.name.trim());
    const next = clean.length ? clean : DEFAULT_DEVELOPERS;
    setDevelopers(next);
    try {
      localStorage.setItem(DEV_KEY, JSON.stringify(next));
    } catch {
      /* non-critical */
    }
    setEditing(false);
  };

  return (
    <article ref={revealRef} className="container-page py-12">
      <div className="reveal max-w-3xl">
        <p className="eyebrow mb-2">About Us</p>
        <h1 className="display-heading text-3xl text-ivory-50 sm:text-4xl">
          Built for the citizen who has better things to do than stand in a queue.
        </h1>
      </div>

      <div className="reveal mt-12 grid gap-8 lg:grid-cols-2">
        <section className="surface rounded-3xl p-7">
          <Target className="h-5 w-5 text-emerald-400" strokeWidth={1.5} />
          <h2 className="mt-4 font-display text-xl text-ivory-50">Purpose</h2>
          <p className="mt-3 text-sm leading-[1.75] text-ivory-300/85">
            The Unified Public Service Platform is a HackOS Round 2 prototype that demonstrates a single,
            voice-first entry point to ten Indian public institutions. Instead of navigating department websites,
            portals and office counters, a citizen describes a need in one sentence — spoken or typed — and receives
            the exact procedure, form-filling steps, documents and eligibility, or prepares a formal complaint summary.
          </p>
          <p className="mt-3 text-sm leading-[1.75] text-ivory-300/85">
            This build intentionally runs a local rule-based demonstration engine: no accounts, no cloud calls, no
            data collection. It is a working blueprint for how a production AI assistant could serve the same flow.
          </p>
        </section>

        <section className="surface rounded-3xl p-7">
          <Eye className="h-5 w-5 text-copper-400" strokeWidth={1.5} />
          <h2 className="mt-4 font-display text-xl text-ivory-50">Mission</h2>
          <p className="mt-3 text-sm leading-[1.75] text-ivory-300/85">
            Remove complexity from essential public services so that language, literacy, device type or familiarity
            with government processes never decides whether a citizen gets their entitlement. Guidance should feel as
            natural as asking a neighbour — and every official step should remain verifiable by the citizen.
          </p>
          <div className="mt-6 border-t border-charcoal-700/50 pt-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-copper-400">Our vision</p>
            {VISION_TEXT.split('\n\n').map((p, i) => (
              <p key={i} className="mt-3 font-display text-[15px] font-light leading-[1.7] text-ivory-200/95">
                “{p}”
              </p>
            ))}
          </div>
        </section>
      </div>

      {/* Technology */}
      <section className="reveal mt-16">
        <p className="eyebrow mb-2">Technology</p>
        <h2 className="display-heading text-2xl text-ivory-50">What this is actually built with</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {TECH_STACK.map((t) => (
            <div key={t.name} className="surface rounded-2xl p-5 transition-colors hover:border-copper-600/40">
              <p className="font-mono text-xs text-copper-300">{t.name}</p>
              <p className="mt-2 text-[13px] leading-relaxed text-ivory-300/80">{t.detail}</p>
            </div>
          ))}
        </div>
        <p className="mt-5 max-w-2xl text-xs leading-relaxed text-ivory-300/55">
          Known limitations: assistant answers come from a bundled keyword-matching engine, not a live language model;
          voice recognition depends on browser support (Chrome, Edge, Safari) and microphone permission; complaints are
          prepared but never transmitted to any authority; history is per-browser demo data.
        </p>
      </section>

      {/* Developers */}
      <section className="reveal mt-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow mb-2">Meet the Developers</p>
            <h2 className="display-heading text-2xl text-ivory-50">The team behind the prototype</h2>
          </div>
          {!editing && (
            <button onClick={startEdit} className="btn-ghost !py-2 !text-xs">
              <Pencil className="h-3.5 w-3.5" /> Edit profiles
            </button>
          )}
        </div>

        {!editing ? (
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {developers.some((d) => d.name) ? developers.map((d) => (
              <div key={d.id} className="surface rounded-2xl p-6">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-charcoal-800 font-display text-lg text-copper-300">
                  {d.name.trim().charAt(0).toUpperCase()}
                </div>
                <p className="mt-4 font-display text-lg text-ivory-50">{d.name}</p>
                <p className="text-xs text-ivory-300/70">{d.role}</p>
                <div className="mt-4 flex flex-wrap gap-2 border-t border-charcoal-700/50 pt-4">
                  {d.github && (
                    <span className="inline-flex items-center gap-1.5 text-[11px] text-ivory-300/70"><Github className="h-3.5 w-3.5" /> {d.github}</span>
                  )}
                  {d.email && (
                    <span className="inline-flex items-center gap-1.5 text-[11px] text-ivory-300/70"><Mail className="h-3.5 w-3.5" /> {d.email}</span>
                  )}
                  {d.linkedin && (
                    <span className="inline-flex items-center gap-1.5 text-[11px] text-ivory-300/70"><Linkedin className="h-3.5 w-3.5" /> {d.linkedin}</span>
                  )}
                  {!d.github && !d.email && !d.linkedin && (
                    <span className="text-[11px] text-ivory-300/45">Contact placeholders — use Edit profiles.</span>
                  )}
                </div>
              </div>
            )) : (
              <p className="col-span-full rounded-2xl border border-dashed border-charcoal-600/60 px-6 py-10 text-center text-sm text-ivory-300/60">
                Developer profiles are empty on purpose — nothing is invented. Use “Edit profiles” to add your real team
                members; entries are stored only in this browser.
              </p>
            )}
          </div>
        ) : (
          <div className="surface mt-8 rounded-3xl p-6">
            <div className="space-y-4">
              {draft.map((d, i) => (
                <div key={d.id} className="grid gap-3 rounded-2xl border border-charcoal-700/60 p-4 sm:grid-cols-2">
                  <input className="input-field !py-2 !text-xs" placeholder="Full name" value={d.name} onChange={(e) => setDraft(draft.map((x, xi) => (xi === i ? { ...x, name: e.target.value } : x)))} />
                  <input className="input-field !py-2 !text-xs" placeholder="Role (e.g. Frontend Developer)" value={d.role} onChange={(e) => setDraft(draft.map((x, xi) => (xi === i ? { ...x, role: e.target.value } : x)))} />
                  <input className="input-field !py-2 !text-xs" placeholder="GitHub handle (optional)" value={d.github} onChange={(e) => setDraft(draft.map((x, xi) => (xi === i ? { ...x, github: e.target.value } : x)))} />
                  <input className="input-field !py-2 !text-xs" placeholder="Email (optional)" value={d.email} onChange={(e) => setDraft(draft.map((x, xi) => (xi === i ? { ...x, email: e.target.value } : x)))} />
                  <button
                    onClick={() => setDraft(draft.filter((_, xi) => xi !== i))}
                    className="col-span-full inline-flex items-center gap-1 text-[11px] text-red-400/80 hover:text-red-300 sm:justify-end"
                  >
                    <X className="h-3 w-3" /> Remove
                  </button>
                </div>
              ))}
            </div>
            <div className="mt-4 flex flex-wrap gap-3">
              <button
                onClick={() => setDraft([...draft, { id: `dev-${Date.now()}`, name: '', role: '', github: '', email: '', linkedin: '' }])}
                className="btn-ghost !py-2 !text-xs"
              >
                <Plus className="h-3.5 w-3.5" /> Add member
              </button>
              <button onClick={saveEdit} className="btn-primary !py-2 !text-xs">
                <Check className="h-3.5 w-3.5" /> Save profiles
              </button>
              <button onClick={() => setEditing(false)} className="btn-ghost !py-2 !text-xs">Cancel</button>
            </div>
            <p className="mt-4 text-[11px] text-ivory-300/55">
              Saved only to this browser’s local storage — never uploaded anywhere.
            </p>
          </div>
        )}
      </section>

      {/* Contact placeholders */}
      <section className="reveal mt-16 mb-8 rounded-3xl border border-charcoal-700/50 bg-gradient-to-r from-charcoal-900/70 to-charcoal-850/50 p-8 text-center">
        <h2 className="display-heading text-2xl text-ivory-50">Contact</h2>
        <p className="mx-auto mt-3 max-w-md text-sm text-ivory-300/75">
          Reach the team at <span className="font-mono text-copper-300">team@example.org</span> (placeholder) or via the
          GitHub repository once published. These are demo contact placeholders, not live channels.
        </p>
      </section>
    </article>
  );
}
