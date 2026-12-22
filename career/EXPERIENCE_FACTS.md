# Professional Experience Facts

This file is the authority for professional claims used in this repository's
resume and portfolio.

The repository-root `ROADMAP.md` describes future development direction and
must never be used as evidence of current professional ability. When this file
does not support a claim, omit the claim or request verification before
publishing it.

## Professional Positioning

- Current positioning: Senior Frontend Engineer / Frontend Software Engineer.
- Strongest demonstrated specialization: Angular (up to v22), TypeScript (up to v6),
  Standalone Components, Signals, Zoneless Change Detection, RxJS, NgRx,
  bilingual Arabic/English RTL/LTR delivery, and enterprise Angular modernization.
- Professional experience: 4+ years.
- Professional markets and teams: Saudi Arabia, Switzerland, and Egypt.
- Current experience does not support positioning as a senior full-stack,
  backend, Java, Go, cloud architecture, Kubernetes, or Web3 engineer.

## Location and Availability

- Based in Alexandria, Egypt.
- Time zone UTC+2, with flexible working-hour overlap across Gulf (KSA/UAE),
  European (CET/GMT), and US time zones (open to worldwide remote).
- Open to remote engagements on a business-to-business contract basis, to
  full-time remote roles, and to relocation.
- Uses AI-assisted development workflows alongside strong Angular fundamentals,
  strict typing, and automated verification.
- Employer-of-Record arrangements are deprioritized in published copy. Do not
  advertise EOR availability on the resume or portfolio.

### Verified work arrangements

All three professional roles were performed while based in Egypt.

- Innosoft (April 2024 to present): remote. Verified ongoing remote delivery to
  a Saudi organization.
- Modeso (August 2023 to March 2024): hybrid, based in Egypt, delivering for a
  Swiss agency.
- ISFP (January 2023 to July 2023): on-site in Egypt.
- Earlier Internships (September 2022 to January 2023): MEAN Stack Developer Intern at Modeso (Sep 2022 – Dec 2022) and Software Engineer Intern at Enozom Software (Dec 2022 – Jan 2023, on-site).

Remote delivery may be claimed for the Innosoft role and for current
availability. Do not describe the Modeso role as fully remote; it was hybrid.
Do not describe the ISFP role as remote or hybrid.

## Demonstrated Skills

### Frontend & Modern Angular

- Angular (v14 through v22), TypeScript (including strict typing & TS 6), JavaScript (ES6+)
- Standalone Components (`bootstrapApplication`, lazy route files), `inject()`, functional guards & HTTP interceptors
- Angular Signals (`signal`, `input()`, `output()`, `viewChild()`, resource-based loading)
- Zoneless Change Detection (`zone.js` removal) & `ChangeDetectionStrategy.OnPush`
- Built-in Control Flow (`@if`, `@for`, `@switch`), `@angular/build` (esbuild / Vite)
- RxJS & NgRx (Stores, Selectors, Effects)
- Reactive Forms, Angular Router, Angular Material, PrimeNG, HTML5, CSS3, SCSS (`@use` modules)
- Reusable component systems, responsive design, bundle & runtime performance optimization

### Product, Localization & Integration

- Arabic/English bilingual localization (i18n) with live language & RTL/LTR switching (2,160+ keys per portal)
- WCAG AA accessibility engineering (keyboard operability, labels, contrast, automated `axe` checks)
- REST APIs & OpenAPI/Swagger TypeScript DTO generation
- Google Maps API & location-based discovery/filtering
- HyperPay COPYandPAY payment integration (callbacks, retry, PCI DSS 4.0 integrity, `CSP_NONCE`)
- Observability & Analytics: OpenTelemetry / SigNoz frontend tracing & logging (8 apps), Umami analytics (7 apps)
- Complex asynchronous and multi-step business workflows, production debugging

### Testing, Quality & Tooling

- Testing: Vitest (Karma/Jasmine → Vitest migration), Playwright (E2E, visual baselines, automated `axe` accessibility testing), Storybook component documentation
- ESLint (including ESLint 10 flat config & `angular-eslint`), Prettier, Husky, lint-staged, commitlint
- SonarQube quality & security remediation, GitLab CI, GitHub Actions, `semantic-release`, Docker/nginx hardening
- Engineering Excellence & Leadership: Nominated to INNOSOFT's Frontend Engineering Excellence group (defining company frontend standards, building shared reusable tools, sharing learning materials, and supporting/unblocking teammates).

### Additional Exposure

- Verified exposure to Node.js, NestJS, .NET APIs, and OpenAPI/Swagger contracts.
- Backend experience is secondary to frontend engineering specialization.

## Professional Experience

### Innosoft (previously Solutions by 42)

- Role: Frontend Engineer (Solo frontend owner on Tagdeer and Tahkeem; modernization & feature delivery across 12 enterprise Angular applications in 2026).
- Period: April 2024 to present.
- Context: Saudi digital-transformation products and chamber/enterprise e-services delivery.

#### Tagdeer (Taqdeer)
- Saudi employee-benefits platform serving approximately 150,000 users daily.
- Solo frontend developer: built the Angular frontend from scratch covering landing pages, onboarding, dashboards, offers, reports dashboard, family members (NgRx), routing, reusable components, REST/OpenAPI APIs, Google Maps location discovery, and responsive Arabic/English RTL/LTR delivery.
- Upgraded Angular 17 → 20 with CI and code-quality standards gates, accessibility fixes, OpenTelemetry/SigNoz tracing, and Umami analytics.
- Do not translate the daily-user figure into DAU, MAU, or traffic.

#### Tahkeem
- Complex Saudi arbitration workflow platform.
- Solo frontend developer: designed and maintained NgRx stores, selectors, and effects across 5+ business modules supporting multi-step asynchronous workflows.
- Integrated HyperPay payments (`ngx-hyperpay`) for membership fees and request creation with callback verification resolver and payment retry.
- Upgraded Angular 18 → 21 with Sass modules, Node 22, strict TypeScript passes, Playwright E2E setup, SonarQube CI, OpenTelemetry/SigNoz tracing, and Umami analytics.

#### Enterprise Angular Modernization, Performance & Quality Program (2026 Git-Verified)
- Delivered across 12 Saudi enterprise/chamber web applications (967 authored commits across 166 tasks in 2026).
- Executed **24 major Angular version upgrades across 6 existing production applications** (from Angular 14/17/18/21 up to Angular 20/21/22, plus a new Angular 22 API platform frontend scaffold).
- Migrated legacy NgModule/Zone.js applications (including removing all 67 live NgModules on the Admin portal and converting 210+ standalone components across upgraded apps) to Standalone Components, Signals, `inject()`, functional guards/interceptors, `OnPush`, and Zoneless Change Detection (removing `zone.js`, `moment`, and `moment-hijri` in favor of `date-fns` and custom Hijri/Gregorian helpers).
- Reduced compressed initial bundle downloads (via route lazy-loading for PDF/files portals, icon font subsetting, and dropping unused scripts/libraries):
  - Admin e-services portal: **1.91 MB → 265 KB** (86% reduction)
  - Users e-services portal: **1.01 MB → 210 KB** (79% reduction)
  - Business Incubator portal: **711 KB → 401 KB** (44% reduction)
- Built live Arabic/English bilingual interfaces with **2,167** and **2,169** translation keys respectively without page reload.
- Migrated unit testing from Karma/Jasmine to **Vitest** (**724 passing tests** at 60.2% coverage on Admin portal; **702+ passing tests** at 69.9% coverage on Users portal) and built **Playwright** E2E, visual regression, and automated `axe` WCAG AA suites (**142 E2E tests** on Admin; **108 checks** on Users, bringing axe checks from 32/34 failing to **34/34 passing**).
- Generated typed API DTOs from OpenAPI/Swagger, reduced `any` usages from **1,267 → 131** on the Admin portal, resolved SonarQube bugs/security hotspots, hardened non-root nginx containers, and integrated **OpenTelemetry/SigNoz tracing across 8 applications** and **Umami analytics across 7 applications**.

### Modeso

- Official role: Full-Stack Software Engineer — Frontend Focus.
- Period: August 2023 to March 2024.
- Context: Hybrid, Swiss software agency delivering web and mobile products.
- Delivered features across two Swiss client products (verified from project repos):
  - **TSD** (multi-library Angular 16, NgRx, Angular Material & Storybook e-commerce/admin workspace: shop, admin, cart, products, coupons, Excel bulk upload flows, localization, and Storybook stories).
  - **Jester** (Jester Advisory AG 360-degree employee evaluation & feedforward SaaS platform: Angular 14, NgRx, Material, i18next, plus Swagger/OpenAPI backend DTOs and bug fixes).
- Implemented RxJS-driven data flows and REST API integrations with loading, empty, and error states.
- Diagnosed and resolved complex RxJS race conditions causing intermittent data loss in production.

### Integrated Solutions for Ports (ISFP)

- Role: Front End Engineer.
- Period: January 2023 to July 2023.
- Context: On-site, Egypt — Egyptian State Council judicial-system digitalization program.
- Delivered production Angular workflow screens and reusable frontend components for the Egyptian State Council judicial-system digitalization program.
- Integrated frontend workflows with backend services and supported validation and test execution in system-test environments ahead of releases.

## Public Work

### ngx-hyperpay

- Public Angular library for HyperPay COPYandPAY integration published on npm and GitHub.
- Supports modern standalone and zoneless Angular (v21/v22) with typed inputs and callback handling for `resourcePath` and `id`.
- Implements PCI DSS 4.0 script integrity and `CSP_NONCE` support, documenting backend-first security boundaries.
- Maintained with GitHub Actions CI across Angular 21 & 22, automated `semantic-release`, npm provenance, and unit-test infrastructure.
- Do not claim adoption, download, user, revenue, or business-impact metrics.

### Portfolio

- Implemented with React, TypeScript, Vite, Tailwind CSS, and React Router.

## Education

- Dual-degree BSc (Hons) Computer Science:
  - University of Northampton, Class A with Honours.
  - Arab Academy for Science, Technology & Maritime Transport, GPA 3.54 / 4, Honours.
- Graduation year omitted until explicitly added.

## Verified Metrics

Only these quantitative claims are approved:

- 4+ years of professional experience.
- Approximately 150,000 Tagdeer users daily (solo frontend developer).
- 5+ Tahkeem NgRx business modules (solo frontend developer).
- 24 major Angular version upgrades across 6 existing production applications (plus 1 new Angular 22 scaffold) across 12 enterprise apps in 2026.
- Compressed initial bundle reductions: 1.91 MB → 265 KB (86%), 1.01 MB → 210 KB (79%), 711 KB → 401 KB (44%).
- Live bilingual Arabic/English interfaces with 2,167 and 2,169 translation keys.
- Vitest unit tests: 724 passing (60.2% coverage) and 702+ passing (69.9% coverage); Playwright E2E: 142 and 108 checks; WCAG AA axe checks: 34/34 passing.
- TypeScript strictness: `any` reduced from 1,267 to 131 on the Admin portal.
- Observability & analytics: OpenTelemetry/SigNoz across 8 applications; Umami analytics across 7 applications.
