import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Mic, FileText, LayoutGrid, Sparkles, ShieldCheck, MessageSquareText } from 'lucide-react';
import { INSTITUTIONS } from '@/data/institutions';
import { InstitutionIcon } from '@/components/InstitutionIcon';
import { VoiceWave } from '@/components/VoiceWave';
import { useReveal, useScrollProgress } from '@/hooks/useReveal';

const VISION_TEXT = `Our vision is to make essential public services simple, accessible and understandable for every citizen. We aim to create one intelligent platform where people can either select an institution themselves or simply describe their problem or requirement through voice or chat. The AI assistant will understand their needs, identify the relevant institution, and guide them through the right complaint or assistance process. Citizens will always have the flexibility to explore services on their own or receive personalised guidance from the AI.

We want to make accessing public services as simple as having a conversation.`;

/** Orbital 3D institution constellation — CSS transforms with parallax tilt. */
function OrbitConstellation() {
  const orbitRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = orbitRef.current;
    if (!el) return;
    let raf = 0;
    const onMove = (e: MouseEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const { innerWidth: w, innerHeight: h } = window;
        const rx = ((e.clientY - h / 2) / h) * -8;
        const ry = ((e.clientX - w / 2) / w) * 10;
        el.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg)`;
      });
    };
    window.addEventListener('mousemove', onMove);
    return () => {
      window.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  const radius = 190;
  const shown = INSTITUTIONS.slice(0, 8);

  return (
    <div className="relative mx-auto aspect-square w-full max-w-[440px]" style={{ perspective: '1100px' }}>
      {/* glow core */}
      <div className="absolute left-1/2 top-1/2 h-52 w-52 -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-500/15 blur-3xl" />
      <div className="absolute left-1/2 top-1/2 h-36 w-36 -translate-x-1/2 -translate-y-1/2 rounded-full bg-copper-500/10 blur-2xl" />

      {/* orbit rings */}
      <div ref={orbitRef} className="absolute inset-0 transition-transform duration-300 ease-out [transform-style:preserve-3d]">
        {[0.62, 0.84, 1.04].map((s, i) => (
          <div
            key={i}
            className="absolute left-1/2 top-1/2 rounded-full border border-charcoal-600/40"
            style={{
              width: `${radius * 2 * s}px`,
              height: `${radius * 2 * s}px`,
              transform: `translate(-50%, -50%) rotateX(72deg) rotateZ(${i * 24}deg)`,
            }}
          />
        ))}

        {shown.map((inst, i) => {
          const angle = (i / shown.length) * Math.PI * 2;
          const r = radius * (i % 2 === 0 ? 1.02 : 0.72);
          const x = Math.cos(angle) * r;
          const y = Math.sin(angle) * r * 0.42;
          const z = Math.sin(angle) * r * 0.9;
          const depth = (z + radius) / (2 * radius);
          return (
            <Link
              key={inst.id}
              to={`/explore/${inst.id}`}
              className="group absolute left-1/2 top-1/2 flex flex-col items-center gap-1.5 animate-float-slow"
              style={{
                transform: `translate(-50%, -50%) translate3d(${x}px, ${y}px, ${z}px)`,
                zIndex: Math.round(depth * 10),
                animationDelay: `${i * 0.7}s`,
              }}
            >
              <span
                className="flex h-12 w-12 items-center justify-center rounded-2xl border bg-charcoal-850/90 backdrop-blur transition-all duration-300 group-hover:scale-110 group-hover:shadow-[0_0_30px_-6px_rgba(212,154,95,0.55)]"
                style={{
                  borderColor: depth > 0.5 ? 'rgba(212,154,95,0.35)' : 'rgba(60,66,67,0.7)',
                  filter: `brightness(${0.75 + depth * 0.5})`,
                }}
              >
                <InstitutionIcon name={inst.icon} className={`h-5 w-5 ${inst.accent}`} />
              </span>
              <span className="whitespace-nowrap rounded-full bg-charcoal-950/70 px-2 py-0.5 text-[9px] font-medium tracking-wide text-ivory-300/80 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                {inst.shortName}
              </span>
            </Link>
          );
        })}
      </div>

      {/* center voice orb */}
      <div className="absolute left-1/2 top-1/2 z-20 flex h-28 w-28 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border border-emerald-500/40 bg-charcoal-900/90 shadow-[0_0_70px_-12px_rgba(47,158,114,0.55)] backdrop-blur">
        <VoiceWave active className="h-6" />
        <span className="mt-2 font-mono text-[9px] uppercase tracking-[0.24em] text-emerald-300">Listening</span>
      </div>
    </div>
  );
}

const STORY = [
  {
    step: '01',
    title: 'Speak naturally',
    body: 'Describe any requirement in your own words, in Hindi or English. No menus to decode, no office jargon — just talk like you would to a helpful friend.',
    icon: Mic,
  },
  {
    step: '02',
    title: 'We find the right desk',
    body: 'The assistant identifies which institution owns your need — bank, post office, electricity board, SDM — and pulls up the exact procedure, documents and steps.',
    icon: Sparkles,
  },
  {
    step: '03',
    title: 'Get it done, or complain formally',
    body: 'Follow the guided steps to finish your task, or generate an editable complaint summary you can carry to the office or official portal.',
    icon: FileText,
  },
];

export default function HomePage() {
  const progress = useScrollProgress();
  const revealRef = useReveal<HTMLElement>();

  return (
    <article ref={revealRef} className="overflow-hidden">
      {/* reading progress */}
      <div
        className="fixed left-0 top-0 z-[60] h-[2px] bg-gradient-to-r from-copper-600 to-emerald-500 transition-[width] duration-150"
        style={{ width: `${progress * 100}%` }}
      />

      {/* ============ HERO ============ */}
      <section className="relative flex min-h-[calc(100vh-4rem)] items-center">
        <div className="container-page grid items-center gap-14 py-16 lg:grid-cols-2 lg:py-8">
          <div className="animate-fade-up">
            <p className="eyebrow mb-5">Unified Public Service Platform · India</p>
            <h1 className="display-heading text-[clamp(2.6rem,7vw,4.9rem)] leading-[1.04] text-ivory-50">
              Every Public Service.
              <br />
              <span className="bg-gradient-to-r from-copper-300 via-copper-400 to-emerald-400 bg-clip-text text-transparent">
                One Voice.
              </span>
            </h1>
            <p className="mt-6 max-w-md text-base leading-[1.65] text-ivory-300/85 sm:text-lg">
              Speak naturally. Get the help you need. Access essential services without complexity.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Link to="/assistant" className="btn-primary">
                <Mic className="h-4 w-4" /> Speak to the Assistant
              </Link>
              <Link to="/explore" className="btn-copper">
                <LayoutGrid className="h-4 w-4" /> Explore Services
              </Link>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-ivory-300/60">
              <span className="inline-flex items-center gap-1.5"><ShieldCheck className="h-3.5 w-3.5 text-emerald-400" /> Runs entirely offline</span>
              <span className="inline-flex items-center gap-1.5"><MessageSquareText className="h-3.5 w-3.5 text-copper-400" /> Hindi & English</span>
            </div>
          </div>

          <div className="hidden sm:block">
            <OrbitConstellation />
          </div>
        </div>
      </section>

      {/* ============ SCROLL STORY ============ */}
      <section className="relative border-t border-charcoal-700/40 py-24">
        <div className="container-page">
          <p className="eyebrow reveal mb-3">How it works</p>
          <h2 className="display-heading reveal max-w-xl text-3xl text-ivory-50 sm:text-4xl">
            A conversation, not a queue.
          </h2>
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {STORY.map((s, i) => (
              <div
                key={s.step}
                className="reveal surface group relative overflow-hidden rounded-3xl p-7 transition-all duration-500 hover:border-copper-600/50 hover:-translate-y-1"
                style={{ transitionDelay: `${i * 120}ms` }}
              >
                <span className="pointer-events-none absolute -right-4 -top-6 font-display text-[110px] font-light text-charcoal-700/40 transition-colors duration-500 group-hover:text-copper-800/40">
                  {s.step}
                </span>
                <s.icon className="h-6 w-6 text-emerald-400" strokeWidth={1.5} />
                <h3 className="mt-5 font-display text-xl text-ivory-50">{s.title}</h3>
                <p className="mt-3 text-sm leading-[1.7] text-ivory-300/80">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ INSTITUTIONS STRIP ============ */}
      <section className="border-t border-charcoal-700/40 bg-charcoal-900/30 py-24">
        <div className="container-page">
          <div className="reveal flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow mb-3">Coverage</p>
              <h2 className="display-heading text-3xl text-ivory-50 sm:text-4xl">Ten institutions. One desk.</h2>
            </div>
            <Link to="/explore" className="btn-ghost group">
              View all <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
          <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {INSTITUTIONS.map((inst, i) => (
              <Link
                key={inst.id}
                to={`/explore/${inst.id}`}
                className="reveal group flex flex-col items-start gap-3 rounded-2xl border border-charcoal-700/50 bg-charcoal-900/60 p-5 transition-all duration-400 hover:border-copper-600/60 hover:bg-charcoal-850 hover:-translate-y-1"
                style={{ transitionDelay: `${(i % 5) * 70}ms` }}
              >
                <InstitutionIcon name={inst.icon} className={`h-6 w-6 ${inst.accent}`} />
                <span className="text-sm font-medium text-ivory-100">{inst.shortName}</span>
                <span className="text-[11px] leading-snug text-ivory-300/60">{inst.tagline}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ============ VISION ============ */}
      <section className="relative border-t border-charcoal-700/40 py-28">
        <div className="container-page grid gap-12 lg:grid-cols-[1fr_1.6fr]">
          <div className="reveal">
            <p className="eyebrow mb-4">Our vision</p>
            <h2 className="display-heading text-3xl leading-snug text-ivory-50 sm:text-4xl">
              Services as simple as
              <span className="text-copper-300"> conversation.</span>
            </h2>
            <div className="mt-8 hidden lg:block">
              <Link to="/get-help" className="btn-primary">
                <Mic className="h-4 w-4" /> Try Get Help
              </Link>
            </div>
          </div>
          <div className="reveal space-y-6">
            {VISION_TEXT.split('\n\n').map((para, i) => (
              <p
                key={i}
                className="font-display text-lg font-light leading-[1.75] text-ivory-200/90 sm:text-xl"
              >
                {para}
              </p>
            ))}
            <div className="mt-6 lg:hidden">
              <Link to="/get-help" className="btn-primary">
                <Mic className="h-4 w-4" /> Try Get Help
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ============ CTA ============ */}
      <section className="border-t border-charcoal-700/40 bg-gradient-to-b from-charcoal-900/50 to-charcoal-950 py-24">
        <div className="container-page text-center">
          <h2 className="display-heading reveal mx-auto max-w-2xl text-3xl text-ivory-50 sm:text-4xl">
            The next time government feels confusing, start with a sentence.
          </h2>
          <div className="reveal mt-9 flex flex-wrap justify-center gap-3">
            <Link to="/assistant" className="btn-primary"><Mic className="h-4 w-4" /> Ask Anything</Link>
            <Link to="/complaint" className="btn-copper"><FileText className="h-4 w-4" /> Raise a Complaint</Link>
          </div>
        </div>
      </section>
    </article>
  );
}
