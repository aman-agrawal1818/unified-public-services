# Unified Public Service Platform

**Every Public Service. One Voice.**

A premium, voice-first citizen assistance prototype for India, built for HackOS Round 2. Citizens describe any public-service need — spoken or typed, in Hindi or English — and a local rule-based assistant identifies the right institution, explains procedures step by step, and prepares formal complaint summaries.

> This is a demonstration prototype. Assistant replies come from a bundled rule-based engine, not a live AI model. Nothing is ever submitted to any authority from this app.

---

## What is inside

| Module | What it does |
| --- | --- |
| **Get Help** (primary) | Guided voice/text conversation. Example: *"I have a Sukanya Samriddhi Yojana form from the Post Office. How do I fill it?"* — the assistant identifies the Post Office, walks through the form section by section, lists documents and eligibility, and answers follow-ups. |
| **Raise a Complaint** (secondary) | Describe a problem by voice or text; the app identifies the likely department, generates an **editable complaint summary**, takes explicit confirmation, and shows official submission guidance. It never claims a complaint was submitted or tracked. |
| **Explore Institutions** | Searchable, category-filtered explorer for all ten institutions with detail views: services, form-filling steps, common problems, and one-tap Get Help / Complaint actions. |
| **Universal Assistant** | Central voice-first entry point: describe anything without picking an institution; manual selection always remains available. |
| **Dashboard** | Clearly-labelled **demo history** of help sessions and prepared complaints, stored only in the browser. |
| **About** | Purpose, mission, exact vision, real technology information, and **editable developer profiles** (nothing invented — add your own team via the editor). |

### Institutions covered

Banks · Post Office · Municipal Corporation · SDM Office · Electricity Department · Government Hospitals · Government Schools · Water Supply Department · Transport Department (RTO) · Gas Services (LPG)

### Highlights

- Real browser voice input via the **Web Speech API** with listening / processing / responding states, permission errors and unsupported-browser fallbacks (Chrome, Edge, Safari).
- Hindi and English interfaces, with Hindi speech recognition (`hi-IN`) and speech output.
- Text input fallback everywhere; conversation history and language preference persist via `localStorage`.
- Cinematic 3D hero — an orbital institution constellation with mouse parallax, scroll-triggered reveals, and a scroll progress indicator — built with pure CSS 3D transforms and IntersectionObserver (no heavy WebGL assets, tuned for tablets and phones).
- Original visual identity: deep charcoal, warm ivory, muted copper, selective emerald. Fraunces + Inter + IBM Plex Mono.

## Tech stack

React 18 · TypeScript · Vite · Tailwind CSS · React Router · Web Speech API · localStorage. No backend, no API keys, no accounts.

## Quick start

```bash
npm install
npm run dev          # dev server at http://localhost:5173
npm run build        # production build to dist/
npm run preview      # preview the production build
```

No `.env` file is needed. The app starts fully functional without any configuration.

## Docker

The container serves the production build through Nginx on **port 3000**, with SPA routing enabled.

```bash
docker compose up --build
# or
docker build -t upsp . && docker run -p 3000:3000 upsp
```

Open http://localhost:3000.

## Project structure

```
src/
  components/   Layout, voice orb, wave, message renderers, icon registry
  data/         Institution catalogue, service knowledge base, shared types
  engine/       Rule-based assistant (intent matching, bilingual responses)
  hooks/        Web Speech API hooks, scroll/reveal helpers
  lib/          localStorage persistence, small utilities
  pages/        Home, Explore, Institution Details, Get Help,
                Complaint, Assistant, Dashboard, About
  state/        App-wide context (language, speech, history)
```

## Known limitations

- The assistant is a transparent keyword-scoring engine, not a live language model; coverage is limited to the bundled knowledge base. The engine interface is isolated in `src/engine/` so a real AI backend can replace it later.
- Voice recognition availability depends on the browser and OS; iOS Safari requires user-gesture activation. All voice features degrade gracefully to text.
- Complaints are prepared and saved as **demo history only** — they are never transmitted to any government system.
- History, language and developer profiles live in `localStorage` per browser; clearing site data clears them.

## License & attribution

Original code written for the HackOS Round 2 submission. Public-sector guidance content in the knowledge base is illustrative and simplified — always verify procedures with the official office or portal.
