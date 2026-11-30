# Project memory

## Product intent & audience

- Unified Public Service Platform for India citizens accessing government/public services (Banks, Post Offices, Municipal Corporations, SDM Offices, Electricity Depts, Govt Hospitals/Schools, Water Supply, Transport, Gas Services).
- Voice-first experience prioritized; manual institution selection always available.
- Three modules: **Get Help** (primary, guided conversation), **Raise a Complaint** (secondary, editable summary, no false submission claims), **Explore Institutions** (search/categories/detail views).
- Universal AI Assistant routes users to Get Help or Complaint without pre-selecting an institution.
- HackOS Round 2 prototype — working end-to-end voice-first journey over breadth.

## Brand personality & voice

- Cinematic, sophisticated, professionally art-directed; premium government-tech feel.
- Honest and transparent: never claims complaint submission/tracking or live AI capabilities.
- Conversational, accessible tone; supports Hindi and English.

## Visual design & UX direction

- Palette: deep charcoal, warm ivory, muted copper, selective emerald accents. Avoid generic purple-blue AI gradients, cookie-cutter cards, basic dashboards.
- Homepage headline: "Every Public Service. One Voice." Supporting text: "Speak naturally. Get the help you need. Access essential services without complexity."
- 3D-inspired visuals: orbital institution constellation with mouse-tilt; floating institution objects; scroll-triggered storytelling; parallax; GSAP + CSS 3D + lightweight Three.js where appropriate.
- Voice UI: pulsing orb with Listening/Processing/Responding states; spoken reply playback; permission/unsupported-browser messaging.
- Responsive-first; optimized for iPad and mobile; lightweight fallbacks over heavy assets.
- Pages: Home, Explore, Institution Details, Get Help, Complaint, Universal Assistant, Dashboard (demo-labelled history), About (editable empty dev profiles — no invented identities).
- Tech stack: React + TypeScript + Vite, Tailwind, Lucide React icons, `@/` path alias to `src/`.
- State: localStorage for demo history and preferences; no mandatory Supabase/paid APIs/auth.

## Decisions, constraints & rationale

- Assistant is a transparent local keyword-matching rule engine, not a live AI model — isolated so a real model can drop in later.
- Real browser voice via Web Speech API; text fallback required. Hindi + English language options.
- Complaint flow generates editable summary, requires explicit confirmation, shows official submission guidance (incl. CPGRAMS escalation) — explicitly states nothing is submitted to any authority (page, dashboard, footer).
- About page includes exact vision verbatim, honest tech descriptions, editable developer profiles starting empty, contact placeholders.
- App starts without API keys or `.env`. Dockerfile + docker-compose on port 3000; `.env.example` provided; README with setup + candid limitations.
- Build priority order followed: design system → Get Help → voice → explorer → complaint → supporting pages/3D → Docker/docs.

## Open questions & assumptions

- Web Speech API browser support varies; text fallback covers unsupported cases but Hindi speech recognition quality is assumed adequate for demo.
- Future external AI integration is optional/out of scope for this round.
- No real complaint backend exists; submission guidance is informational only.