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

export type PortfolioData = {
  hero: {
    name: string
    role: string
    location: string
    availability: string
    valueStatement: string
    summary: string
    deskImage: string
    signals: Array<{ label: string; value: string }>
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
    role: 'Senior Frontend Engineer · Angular, TypeScript, NgRx & RxJS',
    location: 'Alexandria, Egypt · UTC+2',
    availability: 'Open to remote roles · Full CET & Gulf (KSA/UAE) overlap',
    valueStatement:
      'I engineer production Angular applications for complex workflows, bilingual Arabic/English RTL/LTR products, and high-traffic platforms.',
    summary:
      '4+ years building enterprise frontend systems for teams in Saudi Arabia, Switzerland, and Egypt. Currently delivering remotely to a Saudi team and open to remote contract, full-time, or relocation opportunities.',
    deskImage: withBase('/desk-setup-3d.jpg'),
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
        label: 'Tahkeem state',
        value: '5+ NgRx modules',
      },
    ],
  },
  about: {
    summary:
      'I specialize in the parts of frontend engineering where structure matters: multi-module state, complex async workflows, bilingual RTL/LTR layouts, and maintainable component libraries.',
    howIWork: [
      'Break complex requirements into typed Angular modules, reusable UI components, and predictable routing.',
      'Treat loading, empty, and error states as first-class parts of every shipped user flow.',
      'Debug reactive RxJS streams and production edge cases methodically rather than patching symptoms.',
      'Keep teams consistent with automated linting, formatting, pre-commit checks, and focused testing.',
    ],
    strengths: [
      'Production Angular delivery across portals, dashboards, onboarding flows, and multi-step workflows.',
      'State architecture with NgRx (stores, selectors, effects) and RxJS across interconnected modules.',
      'Bilingual Arabic/English interfaces built with RTL/LTR parity from day one.',
      'Clean REST API integration, Google Maps discovery flows, and published open-source library design.',
    ],
    productAreas: [
      'Saudi digital transformation',
      'Employee-benefits platforms',
      'Arbitration workflows',
      'Swiss agency products',
      'Port digitalization',
      'Payment gateway tooling',
    ],
    setup: [
      {
        category: 'Workstation',
        title: 'Dual-display remote desk',
        detail:
          'MacBook Pro paired with an external display for side-by-side code, RTL/LTR browser verification, and responsive testing.',
      },
      {
        category: 'Core Stack',
        title: 'Angular · TypeScript · NgRx · RxJS',
        detail:
          'Standalone & zoneless Angular patterns, Reactive Forms, Angular Router, Angular Material, and PrimeNG.',
      },
      {
        category: 'Testing & Quality',
        title: 'Vitest · Playwright · ESLint · Husky',
        detail:
          'Unit and end-to-end verification alongside Prettier, pre-commit hooks, GitHub Actions CI, and semantic-release.',
      },
      {
        category: 'Remote Rhythm',
        title: 'Alexandria, Egypt (UTC+2)',
        detail:
          'Direct working-hour overlap with Riyadh (UTC+3), Dubai (UTC+4), and Zurich/CET — delivering remotely to a Saudi team since Apr 2024.',
      },
    ],
  },
  capabilities: [
    {
      title: 'Angular & Frontend Core',
      summary:
        'Typed, maintainable frontend architecture centered on reusable components, modern Angular patterns, and clean routing.',
      items: [
        'Angular',
        'Standalone Components',
        'Zoneless Change Detection',
        'TypeScript',
        'JavaScript (ES6+)',
        'Reactive Forms',
        'Angular Router',
        'Angular Material',
        'PrimeNG',
        'HTML5 / CSS3 / SCSS',
      ],
    },
    {
      title: 'State & Reactive Workflows',
      summary:
        'Predictable state boundaries and async coordination for complex multi-step business applications.',
      items: [
        'NgRx (Stores, Selectors, Effects)',
        'RxJS',
        'Reusable Component Systems',
        'Multi-Step Async Workflows',
        'Loading & Error State Design',
        'Frontend Performance',
      ],
    },
    {
      title: 'Bilingual UI & Integrations',
      summary:
        'Responsive Arabic/English product interfaces integrated with REST services, maps, and regional payment gateways.',
      items: [
        'Arabic / English Localization (i18n)',
        'RTL / LTR Interfaces',
        'Responsive Design',
        'REST APIs',
        'Google Maps API',
        'HyperPay COPYandPAY',
        '.NET API Exposure',
      ],
    },
    {
      title: 'Testing, Quality & Delivery',
      summary:
        'Automated checks, testing workflows, and release discipline that keep production codebases dependable.',
      items: [
        'Vitest',
        'Playwright',
        'Unit & E2E Testing',
        'Production Debugging',
        'ESLint / Prettier / Husky',
        'GitHub Actions CI',
        'semantic-release',
        'Git / GitHub',
      ],
    },
  ],
  experience: [
    {
      company: 'INNOSOFT (previously Solutions by 42)',
      period: 'Apr 2024 – Present',
      role: 'Frontend Engineer',
      workMode: 'Remote · Saudi Arabia',
      context:
        'Saudi digital transformation & custom software delivery — working in a small team with substantial frontend ownership.',
      highlights: [
        'Built major parts of Tagdeer’s Angular frontend from scratch for a Saudi employee-benefits platform serving approximately 150,000 users daily, covering onboarding, dashboards, offers, routing, and reusable components.',
        'Designed and maintained NgRx stores, selectors, and effects across 5+ Tahkeem business modules supporting complex arbitration and multi-step asynchronous workflows.',
        'Delivered responsive Arabic/English experiences using shared localization patterns and consistent RTL/LTR behavior.',
        'Integrated REST APIs and Google Maps-based location discovery with responsive filters, loading states, and asynchronous user flows.',
        'Improved frontend standards and local quality checks using ESLint, Prettier, and Husky.',
      ],
    },
    {
      company: 'MODESO',
      period: 'Aug 2023 – Apr 2024',
      role: 'Full-Stack Software Engineer — Frontend Focus',
      workMode: 'Hybrid · Swiss Agency',
      context:
        'Swiss agency building web and mobile products for startups and enterprises.',
      highlights: [
        'Shipped responsive Angular flows and reusable UI components across multiple concurrent client products.',
        'Implemented RxJS-driven data flows and REST API integrations with complete loading, empty, and error states.',
        'Root-caused and resolved complex RxJS race conditions that were causing intermittent data loss in production.',
      ],
    },
    {
      company: 'Integrated Solutions for Ports (ISFP)',
      period: 'Jan 2023 – Jul 2023',
      role: 'Front End Engineer',
      workMode: 'On-site · Alexandria, Egypt',
      context:
        'Transport automation and business process management for Egyptian ports.',
      highlights: [
        'Delivered production Angular workflow screens and reusable frontend components for a government port-digitalization programme.',
        'Integrated frontend workflows with backend services and supported validation and test execution for critical flows in system test environments ahead of releases.',
      ],
    },
  ],
  projects: [
    {
      slug: 'commerce-platform',
      name: 'Tagdeer Employee Benefits Platform',
      status: 'Production · Saudi Arabia',
      role: 'Frontend Engineer',
      summary:
        'Built major parts of a Saudi employee-benefits platform’s Angular frontend from scratch for approximately 150,000 users daily.',
      contribution:
        'Delivered onboarding, dashboards, offers, reusable components, routing, REST integrations, and map-driven location discovery.',
      outcome:
        'Supported a high-traffic production platform with responsive Arabic/English experiences and consistent RTL/LTR behavior.',
      proofNote: '~150,000 daily users',
      visualNote: 'System architecture view — proprietary client UI omitted under NDA.',
      stack: ['Angular', 'TypeScript', 'RxJS', 'REST APIs', 'Google Maps API', 'i18n / RTL'],
      caseStudyIntro:
        'A production Angular system where reusable architecture, bilingual RTL/LTR delivery, and map-based discovery serve a large daily user base in Saudi Arabia.',
      challenge:
        'Build substantial frontend functionality from scratch while keeping onboarding, dashboards, offers, and location-based discovery coherent in both Arabic and English.',
      context:
        'Delivered in a small team for a Saudi employee-benefits product serving approximately 150,000 users daily.',
      built: [
        'Landing pages, onboarding flows, dashboard surfaces, and offer experiences.',
        'Reusable Angular components and scalable routing across core product journeys.',
        'Google Maps location browsing connected to backend search endpoints, responsive filters, and async loading states.',
      ],
      decisions: [
        'Structured shared interface patterns around reusable components and predictable routing.',
        'Treated Arabic/English localization and RTL/LTR layout parity as a core architectural requirement from the start.',
        'Coordinated map interactions, filters, and asynchronous search states so browsing remained clear and responsive.',
      ],
      constraints: [
        'Needed to serve Arabic and English audiences with consistent visual and interaction quality.',
        'Required coordinating dashboards, forms, and map-driven discovery inside one coherent Angular codebase.',
        'Needed resilient handling of REST data, responsive filters, and asynchronous loading states.',
      ],
      impact: [
        'Built major production frontend functionality for a platform serving approximately 150,000 users daily.',
        'Delivered consistent Arabic/English and RTL/LTR behavior across responsive product journeys.',
        'Connected responsive filters and Google Maps interactions to REST-backed location discovery.',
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
          items: ['Dashboards', 'Reusable components', 'Responsive filters & loading states'],
        },
        {
          name: 'Location & Data Layer',
          tag: 'Integrations',
          items: ['Google Maps API', 'REST search endpoints', 'Shared localization'],
        },
      ],
      snapshot: [
        {
          label: 'Ownership',
          value: 'Built major parts of the Angular frontend from scratch as part of a small team.',
        },
        {
          label: 'Scope',
          value: 'Onboarding, dashboards, offers, maps discovery, reusable components, and routing.',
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
      role: 'Frontend Engineer',
      summary:
        'Designed and maintained NgRx stores, selectors, and effects across 5+ business modules for a complex arbitration workflow product.',
      contribution:
        'Structured reactive state and asynchronous coordination across interconnected, multi-step business workflows.',
      outcome:
        'Created predictable state boundaries and clearer state ownership spanning more than five business modules.',
      proofNote: '5+ NgRx modules',
      visualNote: 'State architecture view — proprietary client UI omitted under NDA.',
      stack: ['Angular', 'NgRx', 'RxJS', 'TypeScript', 'REST APIs'],
      caseStudyIntro:
        'A systems-level frontend challenge: coordinate arbitration workflow state across interconnected modules with multiple asynchronous, multi-step operations.',
      challenge:
        'Model a multi-module arbitration lifecycle with asynchronous actions while keeping state transitions clear, traceable, and maintainable.',
      context:
        'Built for a complex arbitration product where business workflows span 5+ frontend modules and asynchronous server operations.',
      built: [
        'Dedicated NgRx stores, memoized selectors, and asynchronous effects across 5+ business modules.',
        'Consistent multi-step workflow patterns coordinating user actions and server responses.',
        'Explicit state boundaries that kept cross-module transitions understandable and maintainable.',
      ],
      decisions: [
        'Adopted explicit NgRx architecture so ownership of state transitions stayed centralized and auditable.',
        'Used selectors and effects to keep cross-module data flow predictable instead of scattering logic inside components.',
        'Modeled asynchronous workflow states explicitly so complex approval and arbitration steps stayed easy to reason about.',
      ],
      constraints: [
        'Complexity came from workflow breadth across multiple interconnected modules rather than a single screen.',
        'Concurrent asynchronous actions increased the risk of race conditions and inconsistent UI state.',
        'Required the interface to stay dependable through multi-step status changes and updates.',
      ],
      impact: [
        'Delivered maintainable NgRx state architecture spanning 5+ business modules.',
        'Supported complex asynchronous and multi-step arbitration workflows in production.',
        'Established clearer state ownership through dedicated stores, selectors, and effects.',
      ],
      visualLayers: [
        {
          name: 'Workflow Modules (5+)',
          tag: 'Domain',
          items: ['Arbitration lifecycles', 'Multi-step flows', 'Cross-module coordination'],
        },
        {
          name: 'NgRx State Layer',
          tag: 'Architecture',
          items: ['Feature stores', 'Memoized selectors', 'Async effects'],
        },
        {
          name: 'Reliability Layer',
          tag: 'Predictability',
          items: ['Explicit transitions', 'Async coordination', 'Typed contracts'],
        },
      ],
      snapshot: [
        {
          label: 'Ownership',
          value: 'Designed and maintained the NgRx state model supporting shipped workflow behavior.',
        },
        {
          label: 'Core challenge',
          value: 'Managing complex arbitration workflow state across 5+ interconnected modules.',
        },
        {
          label: 'Architecture',
          value: 'Dedicated stores, selectors, and effects for asynchronous, multi-step flows.',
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
        'Turned a recurring regional payment integration need into an installable, well-documented npm package.',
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
      degree: 'BSc Computer Science',
      institution: 'University of Northampton',
      detail: 'Class A with Honours',
    },
    {
      degree: 'BSc Computer Science',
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
    github: 'https://github.com/MagdyAbouelnasr',
    invitation:
      'Looking for a Senior Frontend Engineer who owns Angular architecture, reactive state, and bilingual delivery? I work remotely with full CET and Gulf (KSA/UAE) working-hour overlap and am open to contract, full-time remote, or relocation roles.',
    preferences: [
      'Senior Frontend / Angular Engineer roles with meaningful product complexity.',
      'Remote teams across Saudi Arabia, UAE, and Europe — or relocation to the Gulf.',
      'Products requiring NgRx/RxJS architecture, bilingual RTL/LTR interfaces, or high-traffic delivery.',
    ],
  },
}
