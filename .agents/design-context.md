# Project Design Context — Mohamed Abouelnasr Portfolio

> Governs UI/UX decisions for `MagdyAbouelnasr/portfolio`. Must be read alongside `AGENTS.md`, `career/EXPERIENCE_FACTS.md`, and `RESUME_RULES.md`. Overrides generic aesthetic rules from `universal-ui-ux` without weakening accessibility, security, or verified factual boundaries.

## Identity & Product Profile

- **Product type:** Senior Engineering Portfolio (`profiles/portfolio.md`)
- **Owner:** Mohamed Abouelnasr — Senior Frontend Engineer (Angular v14–v22, TypeScript, Signals, Zoneless, NgRx, RxJS)
- **Target audience:** Technical recruiters (6-second scan), hiring managers, staff/principal frontend interviewers across Gulf (KSA/UAE), Europe, and US time zones
- **Brand tone:** Warm architectural light-editorial — direct, calm, credible, zero decorative noise or dark-mode neon clichés

## Technology Stack

- **Framework:** React 19 + TypeScript 5.9 + React Router 7 + Vite 7
- **Styling:** Tailwind CSS v4 + CSS custom properties in `src/index.css`
- **Typography:** Space Grotesk (`@fontsource/space-grotesk`, weights 400/500/700)
- **Icons:** Lucide React
- **Verification:** ESLint, TypeScript `tsc -b`, Playwright responsive & accessibility regression suite (`tests/responsive.spec.ts`)

## Design Tokens (Source of Truth: `src/index.css`)

| Role | Token | Value |
| :--- | :--- | :--- |
| Canvas background | `--bg` | `#f6f5f1` |
| Elevated surface | `--surface` | `#ffffff` |
| Muted surface | `--surface-muted` | `#eeece6` |
| Primary ink | `--text` | `#141518` |
| Secondary ink | `--text-muted` | `#4b5260` |
| Supporting ink | `--text-dim` | `#525967` |
| Brand accent | `--accent` | `#0f766e` |
| Accent hover | `--accent-hover` | `#0b5e58` |
| Accent tint | `--accent-soft` | `#e6f4f2` |
| Hairline border | `--border` | `#e3e0d8` |
| Strong border | `--border-strong` | `#cdc7ba` |

## Mandatory Standards

- **Accessibility:** WCAG 2.2 AA minimum; all interactive controls `>= 44×44px` (`min-h-11`); visible `2px` focus rings; Escape-dismissible mobile navigation drawer with focus return; full `prefers-reduced-motion` support.
- **Responsive coverage:** Verified across `320, 360, 375, 390, 414, 430, 768, 1024, 1280, 1440, 1920` px widths plus mobile landscape (`667×375`, `844×390`); `viewport-fit=cover`; `100dvh`; `env(safe-area-inset-*)`.
- **Performance budgets:** LCP <= 2.5s, INP <= 200ms, CLS <= 0.1; keep hero 3D render eager with `fetchPriority="high"` and explicit dimensions (`1024×1024`).
- **Localisation:** English (`lang="en"`, LTR). No RTL required on this portfolio (bilingual RTL/LTR expertise is demonstrated in case studies).

## Approved Interaction Patterns & Exceptions

- **Approved:** Single-row sticky header with animated slide-down navigation drawer below `1024px`; CLS-zero one-shot typewriter hero name with instant `prefers-reduced-motion` fallback; subtle `260ms` `IntersectionObserver` scroll reveals (`transform`/`opacity` only, never blocking Hero LCP); blurred icon crossfade on `Copy email` (`140ms`); pointer-gated card elevation (`@media (hover: hover) and (pointer: fine)`).
- **Disallowed:** Background particle/mesh animations, infinite blinking loops, dark-mode neon gradients, decorative badges, unverified metrics, or altering verified career facts from `career/EXPERIENCE_FACTS.md`.
