export type ProjectVisualLayer = {
  name: string
  tag: string
  items: string[]
}

export type PortfolioProject = {
  slug: string
  name: string
  status: string
  role: string
  summary: string
  contribution: string
  outcome: string
  proofNote: string
  visualNote: string
  stack: string[]
  links?: {
    github?: string
    npm?: string
  }
  caseStudyIntro: string
  challenge: string
  context: string
  built: string[]
  decisions: string[]
  constraints: string[]
  impact: string[]
  visualLayers: ProjectVisualLayer[]
  snapshot: Array<{ label: string; value: string }>
}

export type ExperienceEntry = {
  company: string
  companyUrl: string
  period: string
  role: string
  workMode: string
  context: string
  highlights: string[]
}

export type CapabilityGroup = {
  title: string
  summary: string
  items: string[]
}

export type SetupItem = {
  category: string
  title: string
  detail: string
}

function withBase(path: string) {
  const base = import.meta.env.BASE_URL
  return `${base}${path.replace(/^\//, '')}`
}

export type OffTheClockItem = {
  id: string
  category: string
  title: string
  summary: string
  details: string[]
}

export type PortfolioData = {
  hero: {
    name: string
    role: string
    location: string
    availability: string
    valueStatement: string
    summary: string
    deskImage: string
    portraitImage: string
    signals: Array<{ label: string; value: string }>
  }
  offTheClock: {
    eyebrow: string
    title: string
    intro: string
    closingNote: string
    items: OffTheClockItem[]
  }
  about: {
    summary: string
    howIWork: string[]
    strengths: string[]
    productAreas: string[]
    setup: SetupItem[]
  }
  capabilities: CapabilityGroup[]
  experience: ExperienceEntry[]
  internships: {
    period: string
    items: Array<{
      role: string
      company: string
      period: string
      stack: string
    }>
  }
  projects: PortfolioProject[]
  education: Array<{
    degree: string
    institution: string
    detail: string
  }>
  resume: {
    downloadHref: string
  }
  contact: {
    email: string
    phone: string
    linkedin: string
    recommendationUrl: string
    github: string
    invitation: string
    preferences: string[]
  }
}

export const navigationItems = [
  { id: 'work', label: 'Work' },
  { id: 'setup', label: 'About & Setup' },
  { id: 'experience', label: 'Experience' },
  { id: 'capabilities', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
]

export const portfolioData: PortfolioData = {
  hero: {
    name: 'Mohamed Abouelnasr',
    role: 'Senior Frontend Engineer · Angular (v14–v22), Signals, Zoneless, NgRx & RxJS',
    location: 'Alexandria, Egypt · UTC+2',
    availability: 'Open to worldwide remote · Gulf (KSA/UAE), Europe & US overlap',
    valueStatement:
      'I build and modernize production Angular systems — from greenfield bilingual platforms serving ~150,000 daily users to multi-version enterprise Angular 14 → 22 upgrades.',
    summary:
      '4+ years delivering frontend architecture for teams in Saudi Arabia, Switzerland, and Egypt. Solo frontend owner on Tagdeer and Tahkeem, and executed 24 major Angular upgrades across 6 production applications with up to 86% bundle reductions.',
    deskImage: withBase('/desk-setup-3d.jpg'),
    portraitImage: withBase('/mohamed-portrait.jpg'),
    signals: [
      {
        label: 'Experience',
        value: '4+ years',
      },
      {
        label: 'Tagdeer scale',
        value: '~150K daily users',
      },
      {
        label: 'Upgrades shipped',
        value: '24 major versions',
      },
      {
        label: 'Peak bundle cut',
        value: '1.91 MB → 265 KB',
      },
    ],
  },
  offTheClock: {
    eyebrow: 'Off the clock',
    title: 'Music, creative experiments, and building outside the sprint.',
    intro:
      'Away from production Angular upgrades and enterprise sprints, I spend my time learning instruments, experimenting with AI and video editing, and tinkering with small tools and visual ideas.',
    closingNote:
      'Trying different mediums keeps engineering fresh — music trains patience and phrasing, video editing sharpens pacing and hierarchy, and side tinkering lets me explore new stacks without pressure.',
    items: [
      {
        id: 'music',
        category: 'Music & Instruments',
        title: 'Classical guitar & playing instruments',
        summary:
          'Studying classical guitar and picking up instruments to unplug, slow down, and work on something tactile.',
        details: [
          'Classical guitar practice — fingerstyle technique, dynamics, and learning pieces bar by bar.',
          'Exploring other instruments and musical arrangements for fun and ear training.',
          'Deep listening across genres while sketching or resetting after long coding sessions.',
        ],
      },
      {
        id: 'ai-video',
        category: 'Creative Tech',
        title: 'Dabbling with AI & video editing',
        summary:
          'Testing new AI workflows, cutting video edits, and trying out different creative tools whenever curiosity hits.',
        details: [
          'Experimenting with AI coding agents, custom skills, and structured verification workflows.',
          'Video editing — pacing, cuts, audio balance, and clean visual storytelling.',
          'Hands-on exploration of emerging tools to separate genuine utility from hype.',
        ],
      },
      {
        id: 'side-craft',
        category: 'Side Experiments',
        title: '3D desk craft, UI systems & small tools',
        summary:
          'Building side prototypes, personal developer tooling, and visual design experiments just to learn how everything connects.',
        details: [
          'Authoring open personal AI skills and design engineering systems (MagdyAbouelnasr/ai-skills).',
          'Tinkering with 3D workspace aesthetics, Blender-inspired renders, and clean interface motion.',
          'Exploring full-stack setups, edge deployments, and integrations end to end on personal experiments.',
        ],
      },
    ],
  },
  about: {
    summary:
      'I specialize in high-ownership Angular engineering: building greenfield products solo, modernizing legacy enterprise applications to Angular 22 (Standalone, Signals, Zoneless), and backing releases with Vitest, Playwright, and WCAG AA accessibility checks.',
    howIWork: [
      'Own complex Angular applications end-to-end — from initial architecture and NgRx/Signals state to production upgrades and performance tuning.',
      'Upgrade legacy Angular codebases methodically, one major version at a time, replacing NgModules, zone.js, moment.js, and Karma with modern standards.',
      'Back production changes with Vitest unit suites, Playwright E2E/visual baselines, OpenAPI-generated types, and automated axe accessibility checks.',
      'Combine deep Angular fundamentals with AI-assisted workflows to move fast without sacrificing strict typing, readability, or test coverage.',
    ],
    strengths: [
      'Solo frontend delivery across high-traffic bilingual portals, dashboards, onboarding flows, and multi-step workflows.',
      'Large-scale Angular 14 → 22 modernization: Standalone, Signals, inject(), OnPush, Zoneless, and bundle budgets.',
      'Bilingual Arabic/English interfaces with live RTL/LTR switching (2,160+ keys per portal) and WCAG AA compliance.',
      'Testing, observability, and tooling: Vitest, Playwright, OpenTelemetry/SigNoz, SonarQube, ESLint 10, and CI gates.',
    ],
    productAreas: [
      'Saudi enterprise e-services',
      'Employee-benefits platforms',
      'Arbitration workflows',
      'Angular 14 → 22 upgrades',
      'Swiss agency products',
      'Payment gateway tooling',
    ],
    setup: [
      {
        category: 'Workstation',
        title: 'Dual-display remote desk',
        detail:
          'MacBook Pro paired with an external display for side-by-side code, RTL/LTR verification, Playwright runs, and bundle inspection.',
      },
      {
        category: 'Modern Angular',
        title: 'Angular v22 · Signals · Zoneless · NgRx',
        detail:
          'Standalone architecture, inject(), input()/output(), OnPush, RxJS, strict TypeScript 6, and OpenAPI-generated DTOs.',
      },
      {
        category: 'Quality & Telemetry',
        title: 'Vitest · Playwright · axe · SigNoz',
        detail:
          'Unit & E2E suites, WCAG AA checks, ESLint 10 flat config, SonarQube remediation, and OpenTelemetry tracing.',
      },
      {
        category: 'Remote Rhythm',
        title: 'Alexandria, Egypt (UTC+2) · Flexible Overlap',
        detail:
          'Comfortable working across Gulf (Riyadh/Dubai), European (CET/GMT), and US time-zone overlaps — delivering remotely since Apr 2024.',
      },
    ],
  },
  capabilities: [
    {
      title: 'Modern Angular & Frontend Core',
      summary:
        'End-to-end Angular architecture from greenfield builds to Angular 14 → 22 migrations following current community best practices.',
      items: [
        'Angular (v14–v22)',
        'Standalone Components',
        'Angular Signals',
        'Zoneless Change Detection',
        'OnPush Optimization',
        'Control Flow (@if/@for)',
        'TypeScript (Strict / TS 6)',
        'Reactive Forms',
        'Angular Material / PrimeNG',
        'SCSS (@use)',
      ],
    },
    {
      title: 'State, Performance & Architecture',
      summary:
        'Predictable state boundaries, major bundle reductions, and clean typed API layers across large enterprise applications.',
      items: [
        'NgRx (Stores, Selectors, Effects)',
        'RxJS',
        'Bundle Optimization (up to 86% cut)',
        'Reusable Component Systems',
        'Multi-Library Workspaces',
        'Storybook',
        'OpenAPI / Swagger DTO Generation',
        'Multi-Step Async Workflows',
        'date-fns (Moment Migration)',
      ],
    },
    {
      title: 'Bilingual UI, Accessibility & Integrations',
      summary:
        'Live Arabic/English RTL/LTR portals, WCAG AA accessibility, maps discovery, and regional payment integrations.',
      items: [
        'Arabic / English i18n (2,160+ keys)',
        'Live RTL / LTR Switching',
        'WCAG AA Accessibility (axe)',
        'REST APIs (Node.js, NestJS, .NET Exposure)',
        'Google Maps API',
        'HyperPay COPYandPAY',
        'PCI DSS 4.0 / CSP_NONCE',
      ],
    },
    {
      title: 'Testing, Observability & Delivery',
      summary:
        'Automated verification, tracing, and release pipelines that make large refactors and upgrades safe to ship.',
      items: [
        'Vitest (Karma Migration)',
        'Playwright (E2E & Visual)',
        'OpenTelemetry / SigNoz',
        'Umami Analytics',
        'SonarQube Remediation',
        'ESLint 10 / Prettier / Husky',
        'GitLab CI & GitHub Actions',
        'Docker / Nginx Hardening',
      ],
    },
  ],
  experience: [
    {
      company: 'INNOSOFT (previously Solutions by 42)',
      companyUrl: 'https://is.sa',
      period: 'Apr 2024 – Present',
      role: 'Frontend Engineer',
      workMode: 'Remote · Saudi Arabia',
      context:
        'Solo frontend developer for Tagdeer and Tahkeem, plus modernization, features, and quality ownership across 12 Saudi enterprise Angular applications in 2026.',
      highlights: [
        'Solo frontend developer for Tagdeer (~150,000 users daily): built the Angular frontend from scratch (onboarding, dashboards, offers, reports dashboard, family members NgRx store, Google Maps discovery, bilingual Arabic/English RTL/LTR) and upgraded Angular 17 → 20.',
        'Solo frontend developer for Tahkeem: designed NgRx stores, selectors, and effects across 5+ arbitration workflow modules, integrated HyperPay payments with callback verification and retry, and upgraded Angular 18 → 21.',
        'Executed 24 major Angular version upgrades across 6 production applications (Angular 14/17/18 → 20/21/22 & TypeScript 6), migrating legacy NgModule/Zone.js codebases to Standalone Components, Signals, inject(), OnPush, Zoneless, and date-fns.',
        'Cut compressed initial bundle downloads on enterprise chamber portals from 1.91 MB → 265 KB (86%), 1.01 MB → 210 KB (79%), and 711 KB → 401 KB (44%); built live Arabic/English RTL/LTR switching (2,160+ keys/portal) and achieved 34/34 passing WCAG AA axe checks.',
        'Nominated to the Frontend Engineering Excellence group setting company frontend standards, building shared reusable tooling, and supporting teammates; migrated Karma → Vitest (724 & 702+ passing; up to 69.9% coverage), built Playwright E2E/visual suites (142 & 108 checks), generated OpenAPI DTOs (reducing any from 1,267 to 131), fixed SonarQube findings, and integrated OpenTelemetry/SigNoz tracing across 8 applications.',
      ],
    },
    {
      company: 'MODESO',
      companyUrl: 'https://modeso.ch',
      period: 'Aug 2023 – Mar 2024',
      role: 'Full-Stack Software Engineer — Frontend Focus',
      workMode: 'Hybrid · Swiss Agency',
      context:
        'Swiss agency building web and mobile products for startups and enterprises (TSD & Jester).',
      highlights: [
        'Delivered Angular, TypeScript, NgRx, and Storybook UI components across TSD (a multi-library Swiss e-commerce/admin workspace covering shop, cart, bulk Excel uploads, and coupons) and Jester (a 360-degree employee evaluation SaaS platform).',
        'Built RxJS-driven data flows with resilient loading, empty, and error states, and contributed Swagger/OpenAPI backend DTOs.',
        'Root-caused and resolved complex RxJS race conditions that were causing intermittent data loss in production.',
      ],
    },
    {
      company: 'Integrated Solutions for Ports (ISFP)',
      companyUrl: 'https://www.isfpegypt.com/',
      period: 'Jan 2023 – Jul 2023',
      role: 'Front End Engineer',
      workMode: 'On-site · Alexandria, Egypt',
      context:
        'Egyptian State Council judicial-system digitalization program.',
      highlights: [
        'Delivered production Angular workflow screens and reusable frontend components for the Egyptian State Council judicial-system digitalization program.',
        'Integrated frontend workflows with backend services and supported validation and test execution for critical flows in system test environments ahead of releases.',
      ],
    },
  ],
  internships: {
    period: 'Sep 2022 – Jan 2023',
    items: [
      {
        role: 'MEAN Stack Developer Intern',
        company: 'MODESO',
        period: 'Sep – Dec 2022',
        stack: 'Angular, Node.js, Express',
      },
      {
        role: 'Software Engineer Intern',
        company: 'Enozom Software',
        period: 'Dec 2022 – Jan 2023',
        stack: '.NET Web API, LINQ',
      },
    ],
  },
  projects: [
    {
      slug: 'angular-modernization',
      name: 'Enterprise Angular 14 → 22 Modernization Program',
      status: 'Production · 6 Enterprise Apps',
      role: 'Frontend Engineer',
      summary:
        'Executed 24 major Angular version upgrades across 6 production Saudi enterprise portals (up to Angular 22 & TypeScript 6), cutting compressed initial bundles by up to 86% while adding Vitest, Playwright, live bilingual i18n, and WCAG AA compliance.',
      contribution:
        'Migrated legacy NgModule/Zone.js/Karma/Moment codebases to Standalone Components, Signals, inject(), OnPush, Zoneless, Vitest, Playwright, ESLint 10, OpenAPI DTOs, and OpenTelemetry tracing.',
      outcome:
        'Reduced compressed first downloads from 1.91 MB → 265 KB and 1.01 MB → 210 KB, reached 724 & 702+ passing Vitest unit tests and 142 & 108 Playwright checks across the two main portals, and brought axe WCAG AA checks from 32/34 failing to 34/34 passing.',
      proofNote: '24 major Angular upgrades · 86% bundle cut',
      visualNote: 'Metrics verified from 2026 production Git history — proprietary portal UI omitted under NDA.',
      stack: ['Angular 14 → 22', 'Signals', 'Zoneless', 'Vitest', 'Playwright', 'WCAG AA', 'OpenTelemetry'],
      caseStudyIntro:
        'Upgrading six live enterprise Angular applications across 24 major versions without breaking business workflows required staged migrations, automated safety nets, and measurable performance and quality gates.',
      challenge:
        'Legacy chamber and enterprise portals ran on Angular 14–18 with NgModules, zone.js, Moment.js, Karma, loose any typing, large initial bundles (up to 1.91 MB compressed), and no E2E or accessibility gates.',
      context:
        'Executed across 6 production applications (plus a new Angular 22 API platform scaffold) while continuing feature delivery, security remediation, and observability rollouts across 12 total applications in 2026.',
      built: [
        'Staged Angular 14 → 20/21/22 upgrades: removed all 67 live NgModules on the Admin portal, converted 210+ standalone components across upgraded apps, and migrated to Signals, input()/output(), inject(), functional guards/interceptors, OnPush, and Zoneless (dropping zone.js).',
        'Performance engineering: lazy-loaded heavy PDF/portal routes, subsetted icon fonts, replaced Moment.js with date-fns, and cut compressed first downloads (1.91 MB → 265 KB, 1.01 MB → 210 KB, 711 KB → 401 KB).',
        'Quality & bilingual safety net: Karma → Vitest (724 & 702+ passing tests across the two main portals), Playwright E2E/visual suites (142 & 108 checks), live Arabic/English switching (2,167 & 2,169 keys), 34/34 WCAG AA axe checks, OpenAPI DTOs (any 1,267 → 131), and OpenTelemetry/SigNoz tracing across 8 apps.',
      ],
      decisions: [
        'Upgraded one major version at a time with dedicated verification gates and Playwright visual baselines before refactoring architecture.',
        'Replaced moment and moment-hijri with date-fns and custom linked Hijri/Gregorian helpers to eliminate bundle weight and date-parsing bugs.',
        'Moved template state to Signals and OnPush incrementally feature-by-feature before removing zone.js so production behavior stayed predictable.',
      ],
      constraints: [
        'Production Saudi enterprise portals could not afford regressions across complex forms, reports, Hijri date workflows, and role-based permissions.',
        'Upgrades had to run alongside live feature requests, SonarQube security remediation, and CI/Docker hardening.',
        'Bilingual Arabic/English parity had to hold across 2,160+ keys per portal without requiring page reloads.',
      ],
      impact: [
        'Completed 24 major Angular upgrades across 6 existing production applications plus a new Angular 22 frontend scaffold.',
        'Cut compressed initial downloads by 86% (1.91 MB → 265 KB), 79% (1.01 MB → 210 KB), and 44% (711 KB → 401 KB).',
        'Established 724 & 702+ passing Vitest unit tests (up to 69.9% coverage), 142 & 108 Playwright E2E/visual checks, 34/34 passing WCAG AA axe checks, and OpenTelemetry tracing across 8 apps.',
      ],
      visualLayers: [
        {
          name: 'Framework & Runtime',
          tag: 'Angular 22',
          items: ['24 major version upgrades', 'Standalone & Signals', 'Zoneless & OnPush'],
        },
        {
          name: 'Performance & Bilingual UX',
          tag: '86% Cut',
          items: ['1.91 MB → 265 KB bundle', '2,160+ AR/EN keys live', '34/34 WCAG AA axe'],
        },
        {
          name: 'Verification & Telemetry',
          tag: 'Safety Net',
          items: ['Vitest (724 / 702+ tests)', 'Playwright (142 / 108 E2E)', 'OpenTelemetry / SigNoz (8 apps)'],
        },
      ],
      snapshot: [
        {
          label: 'Scope',
          value: '24 major Angular version upgrades across 6 production applications (up to Angular 22 & TS 6).',
        },
        {
          label: 'Performance',
          value: 'Compressed initial downloads cut 1.91 MB → 265 KB (86%) and 1.01 MB → 210 KB (79%).',
        },
        {
          label: 'Verification',
          value: '724 & 702+ Vitest tests, 142 & 108 Playwright checks, 34/34 WCAG AA axe checks passing.',
        },
      ],
    },
    {
      slug: 'commerce-platform',
      name: 'Tagdeer Employee Benefits Platform',
      status: 'Production · Saudi Arabia',
      role: 'Solo Frontend Developer',
      summary:
        'Solo frontend developer for a Saudi employee-benefits platform serving approximately 150,000 users daily — built the Angular frontend from scratch and upgraded Angular 17 → 20.',
      contribution:
        'Owned onboarding, dashboards, offers, reports dashboard, family members (NgRx), reusable components, routing, REST integrations, Google Maps location discovery, and bilingual RTL/LTR.',
      outcome:
        'Delivered and evolved a high-traffic bilingual Angular platform end-to-end while upgrading it to Angular 20 with CI and code-quality gates.',
      proofNote: 'Solo FE · ~150,000 daily users',
      visualNote: 'System architecture view — proprietary client UI omitted under NDA.',
      stack: ['Angular 20', 'TypeScript', 'NgRx', 'RxJS', 'REST APIs', 'Google Maps API', 'i18n / RTL'],
      caseStudyIntro:
        'A production Saudi employee-benefits platform built from scratch as the solo frontend developer, combining reusable architecture, bilingual RTL/LTR delivery, NgRx state, and map-based discovery.',
      challenge:
        'Build and maintain the full Angular frontend solo while keeping onboarding, dashboards, offers, reports, family memberships, and map discovery coherent in Arabic and English.',
      context:
        'Delivered remotely for a Saudi employee-benefits product serving approximately 150,000 users daily, later upgraded from Angular 17 to Angular 20 with CI standards gates and observability.',
      built: [
        'Greenfield Angular frontend covering landing pages, onboarding, dashboards, offers, reports dashboard, and family members management (NgRx store + UI).',
        'Google Maps location browsing connected to REST search endpoints, responsive filters, and asynchronous loading states with Arabic/English RTL/LTR parity.',
        'Angular 17 → 20 upgrade with CI code-quality gates, accessibility fixes, OpenTelemetry/SigNoz tracing, and Umami analytics.',
      ],
      decisions: [
        'Structured shared interface patterns around reusable components, typed OpenAPI clients, and predictable routing.',
        'Treated Arabic/English localization and RTL/LTR layout parity as a core architectural requirement from day one.',
        'Centralized complex membership and offer flows in NgRx while enforcing team-wide ESLint, Prettier, and CI gates.',
      ],
      constraints: [
        'Full solo frontend ownership meant architecture choices had to stay clean and maintainable across rapid business iterations.',
        'Required coordinating dashboards, forms, reports, and map-driven discovery inside one coherent Angular codebase.',
        'Needed consistent bilingual Arabic/English and RTL/LTR behavior for a large daily user base.',
      ],
      impact: [
        'Built and maintained the production Angular frontend solo for a platform serving approximately 150,000 users daily.',
        'Delivered consistent Arabic/English and RTL/LTR behavior across onboarding, offers, reports, and Google Maps discovery.',
        'Upgraded the production codebase from Angular 17 → 20 with CI quality gates and frontend observability.',
      ],
      visualLayers: [
        {
          name: 'Acquisition & Onboarding',
          tag: 'Entry',
          items: ['Landing pages', 'Onboarding flows', 'Offer entry points'],
        },
        {
          name: 'Core Product UI',
          tag: 'Bilingual RTL/LTR',
          items: ['Dashboards & reports', 'Family members (NgRx)', 'Reusable components'],
        },
        {
          name: 'Integrations & Quality',
          tag: 'Angular 20',
          items: ['Google Maps API', 'OpenAPI / REST', 'SigNoz tracing & CI gates'],
        },
      ],
      snapshot: [
        {
          label: 'Ownership',
          value: 'Solo frontend developer — built from scratch and upgraded Angular 17 → 20.',
        },
        {
          label: 'Scope',
          value: 'Onboarding, dashboards, offers, reports, family members (NgRx), maps, and bilingual RTL/LTR.',
        },
        {
          label: 'Production reach',
          value: 'Approximately 150,000 users daily.',
        },
      ],
    },
    {
      slug: 'workflow-operations-platform',
      name: 'Tahkeem Arbitration Workflow Platform',
      status: 'Production · Saudi Arabia',
      role: 'Solo Frontend Developer',
      summary:
        'Solo frontend developer for a complex Saudi arbitration platform — architected NgRx stores, selectors, and effects across 5+ business modules, integrated HyperPay payments, and upgraded Angular 18 → 21.',
      contribution:
        'Owned reactive multi-module NgRx state, HyperPay payment flows with callback resolver and retry, Angular 18 → 21 migration, Playwright E2E setup, and SonarQube CI.',
      outcome:
        'Delivered predictable state boundaries across 5+ arbitration modules, production HyperPay checkout/retry flows, and a modernized Angular 21 codebase.',
      proofNote: 'Solo FE · 5+ NgRx modules · Angular 21',
      visualNote: 'State architecture view — proprietary client UI omitted under NDA.',
      stack: ['Angular 21', 'NgRx', 'RxJS', 'TypeScript', 'HyperPay', 'Playwright', 'SonarQube'],
      caseStudyIntro:
        'A systems-level frontend challenge owned solo: coordinate multi-step arbitration workflows across 5+ interconnected modules alongside real payment processing and an Angular 18 → 21 upgrade.',
      challenge:
        'Model a multi-module arbitration lifecycle with complex async operations and HyperPay checkout/callback verification while keeping state transitions clear and upgrade-safe.',
      context:
        'Built for a Saudi arbitration center where business workflows span 5+ frontend modules, payment retries, strict typing, and automated quality pipelines.',
      built: [
        'Dedicated NgRx stores, memoized selectors, and asynchronous effects across 5+ arbitration workflow modules.',
        'HyperPay payment integration (via ngx-hyperpay) for membership fees and request creation, including callback resolver verification and payment retry.',
        'Angular 18 → 21 upgrade with Sass modules, Node 22, strict typing passes, Playwright E2E setup, SonarQube pipeline, and SigNoz observability.',
      ],
      decisions: [
        'Adopted explicit NgRx architecture so ownership of cross-module state transitions stayed centralized and auditable.',
        'Verified HyperPay payment callbacks in a route resolver against backend status before rendering completion views.',
        'Extracted the reusable HyperPay Angular integration into the open-source ngx-hyperpay npm library.',
      ],
      constraints: [
        'Complexity came from workflow breadth across 5+ interconnected modules with multi-step approvals and status transitions.',
        'Payment integration demanded backend-first security boundaries, reliable callback handling, and clean retry UX.',
        'Upgrading Angular 18 → 21 had to preserve complex forms, PDF generation, and arbitration flows in production.',
      ],
      impact: [
        'Delivered and maintained NgRx state architecture across 5+ arbitration business modules as solo frontend developer.',
        'Shipped production HyperPay checkout, callback verification, and retry flows.',
        'Upgraded the application from Angular 18 → 21 with SonarQube CI, Playwright E2E, and OpenTelemetry tracing.',
      ],
      visualLayers: [
        {
          name: 'Workflow Modules (5+)',
          tag: 'Domain',
          items: ['Arbitration lifecycles', 'Multi-step flows', 'Cross-module coordination'],
        },
        {
          name: 'NgRx & Payments',
          tag: 'Architecture',
          items: ['Stores, selectors, effects', 'HyperPay checkout & retry', 'Callback resolver'],
        },
        {
          name: 'Platform & Quality',
          tag: 'Angular 21',
          items: ['Angular 18 → 21 upgrade', 'Playwright & SonarQube', 'OpenTelemetry / SigNoz'],
        },
      ],
      snapshot: [
        {
          label: 'Ownership',
          value: 'Solo frontend developer across NgRx state architecture, payments, and Angular 18 → 21 upgrade.',
        },
        {
          label: 'Core challenge',
          value: 'Managing complex arbitration workflow state across 5+ interconnected modules plus HyperPay checkout.',
        },
        {
          label: 'Quality',
          value: 'Playwright E2E setup, strict TypeScript passes, SonarQube CI, and SigNoz tracing.',
        },
      ],
    },
    {
      slug: 'ngx-hyperpay',
      name: 'ngx-hyperpay',
      status: 'Open Source · npm & GitHub',
      role: 'Library Author & Maintainer',
      summary:
        'Published and maintain a standalone, zoneless-compatible Angular (v21/v22) library wrapping HyperPay COPYandPAY for GCC/MENA payment integrations.',
      contribution:
        'Engineered typed input configuration, payment callback handling, PCI DSS 4.0 script integrity & CSP_NONCE support, GitHub Actions CI, and automated semantic-release.',
      outcome:
        'Turned a recurring regional payment integration need into an installable, well-documented npm package used in production.',
      proofNote: 'Public code on GitHub & npm',
      visualNote: 'Public open-source package — inspect the source, tests, and CI workflows directly on GitHub.',
      stack: ['Angular v21/v22', 'Standalone', 'Zoneless', 'TypeScript', 'GitHub Actions', 'npm'],
      links: {
        github: 'https://github.com/MagdyAbouelnasr/ngx-hyperpay',
        npm: 'https://www.npmjs.com/package/ngx-hyperpay',
      },
      caseStudyIntro:
        'Public, inspectable code: an open-source Angular library built to make HyperPay COPYandPAY integration clean, typed, and security-conscious for Angular teams.',
      challenge:
        'Turn repetitive HyperPay checkout script integration into a clean, configurable Angular library while respecting modern standalone/zoneless Angular and strict payment security boundaries.',
      context:
        'HyperPay is widely used across Saudi Arabia and MENA. Package documentation enforces separating browser form rendering from sensitive checkout creation and payment verification on the backend.',
      built: [
        'Standalone, zoneless-compatible Angular library supporting Angular 21 and 22 with typed inputs and callback outputs for resourcePath and payment IDs.',
        'PCI DSS 4.0 script integrity and CSP_NONCE support with backend-first security documentation.',
        'Automated GitHub Actions CI workflows across Angular versions, unit-test infrastructure, semantic-release, and npm provenance.',
      ],
      decisions: [
        'Designed the library around developer ergonomics with strong TypeScript contracts rather than thin untyped wrappers.',
        'Kept sensitive checkout creation and verification strictly on the backend and documented the contract clearly.',
        'Automated multi-version CI verification and semantic releases so every published version is tested and reproducible.',
      ],
      constraints: [
        'Payment integrations require balancing clean Angular ergonomics with strict PCI DSS and Content Security Policy boundaries.',
        'Maintaining compatibility across modern Angular releases (v21 and v22) required automated CI matrix validation.',
        'Library APIs demand cleaner abstraction and documentation than internal application-only utilities.',
      ],
      impact: [
        'Provides an installable, typed Angular integration path for teams adopting HyperPay COPYandPAY.',
        'Demonstrates reusable library design, modern standalone/zoneless Angular practices, and CI/release automation in public code.',
        'Extends frontend craft beyond application screens into developer-facing tooling.',
      ],
      visualLayers: [
        {
          name: 'Payment Security & Gateway',
          tag: 'HyperPay',
          items: ['COPYandPAY widget', 'PCI DSS 4.0 integrity', 'CSP_NONCE & backend boundary'],
        },
        {
          name: 'Angular Library API',
          tag: 'v21 / v22',
          items: ['Standalone component', 'Zoneless compatible', 'Typed inputs & callbacks'],
        },
        {
          name: 'Release & Verification',
          tag: 'CI / CD',
          items: ['GitHub Actions CI', 'Unit-test suite', 'semantic-release & npm provenance'],
        },
      ],
      snapshot: [
        {
          label: 'Role',
          value: 'Author and maintainer of the public GitHub repository and npm package.',
        },
        {
          label: 'Compatibility',
          value: 'Modern standalone & zoneless Angular (v21/v22) with PCI DSS 4.0 / CSP_NONCE support.',
        },
        {
          label: 'Inspect live',
          value: 'Full source, tests, and CI workflows available on GitHub and npm.',
        },
      ],
    },
  ],
  education: [
    {
      degree: 'BSc (Hons) Computer Science — Dual Degree',
      institution: 'University of Northampton',
      detail: 'Class A with Honours',
    },
    {
      degree: 'BSc (Hons) Computer Science — Dual Degree',
      institution: 'Arab Academy for Science, Technology & Maritime Transport',
      detail: 'GPA 3.54 / 4 (Honours)',
    },
  ],
  resume: {
    downloadHref: withBase('/mohamed-abouelnasr-resume.pdf'),
  },
  contact: {
    email: 'mmabouelnasr@gmail.com',
    phone: '+20 100 421 5967',
    linkedin: 'https://www.linkedin.com/in/mohamed-abouelnasr/',
    recommendationUrl: 'https://www.linkedin.com/in/mohamed-abouelnasr/details/recommendations/',
    github: 'https://github.com/MagdyAbouelnasr',
    invitation:
      'Looking for a Senior Frontend Engineer who owns Angular architecture, multi-version Angular upgrades, and bilingual delivery? I am available for worldwide remote roles (contract or full-time) with flexible Gulf (KSA/UAE), European, and US time-zone overlap, or relocation.',
    preferences: [
      'Senior Frontend / Angular Engineer roles with meaningful architecture or modernization scope.',
      'Worldwide remote teams with Gulf (KSA/UAE), European, or US time-zone overlap — or relocation.',
      'Products requiring Angular 18–22 (Signals, Zoneless, NgRx/RxJS), bilingual RTL/LTR, or performance engineering.',
    ],
  },
}
