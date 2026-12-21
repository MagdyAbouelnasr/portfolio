# Mohamed Abouelnasr — Portfolio & Resume Repository

Personal portfolio website, case studies, and ATS resume source for **Mohamed Abouelnasr**, Senior Frontend Engineer specializing in Angular (v14–v22), TypeScript, Standalone/Signals/Zoneless, NgRx, RxJS, and bilingual RTL/LTR delivery.

## Design & Architecture

- **Stack:** React 19, TypeScript, Vite 7, Tailwind CSS v4, React Router 7, Lucide icons, `@fontsource/space-grotesk`.
- **Visual direction:** Clean, warm architectural light editorial layout (`#f6f5f1` canvas, `#ffffff` cards, `#141518` ink, `#0f766e` teal accent) with zero background animations and a studio-lit isometric 3D developer desk visual (`public/desk-setup-3d.jpg`).
- **Content authority:** All professional claims, metrics, and skills are governed by `career/EXPERIENCE_FACTS.md` and `RESUME_RULES.md`.

## Routes & Static Entrypoints

- `/` — Main portfolio (Hero + 3D Workspace Study, Selected Work, About & Setup, Experience & Education, Skills, Contact)
- `/projects/angular-modernization` — Enterprise Angular 14 → 22 Modernization Program
- `/projects/commerce-platform` (alias `/projects/tagdeer`) — Tagdeer Employee Benefits Platform
- `/projects/workflow-operations-platform` (alias `/projects/tahkeem`) — Tahkeem Arbitration Workflow Platform
- `/projects/ngx-hyperpay` — `ngx-hyperpay` Open-Source Angular Library

## Resume Generation

`resume-source.html` is the single editable source for both identical, 1-page A4 ATS PDFs:

- `cv-mohamed-abouelnasr.pdf`
- `public/mohamed-abouelnasr-resume.pdf`

## Local Development

```bash
npm ci
npm run dev
npm run lint
npm run build
```

## Notes

- Deployed on Vercel (`mmabouelnasr-portifolio.vercel.app`; rename to `mmabouelnasr-portfolio.vercel.app` or attach a custom domain in Vercel Project Settings → Domains when ready).
