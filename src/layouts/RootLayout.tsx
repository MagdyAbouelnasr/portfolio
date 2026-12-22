import { Outlet, useLocation } from 'react-router-dom'
import { Footer } from '@/components/Footer'
import { ScrollToTop } from '@/components/ScrollToTop'
import { SiteHeader } from '@/components/SiteHeader'
import { useActiveSection } from '@/hooks/useActiveSection'
import { navigationItems, portfolioData } from '@/data/portfolio'

const sectionIds = navigationItems.map((item) => item.id)
const emptySections: string[] = []

export function RootLayout() {
  const location = useLocation()
  const activeSection = useActiveSection(location.pathname === '/' ? sectionIds : emptySections)

  return (
    <div className="min-h-dvh bg-[color:var(--bg)] text-[color:var(--text)]">
      <a
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:inline-flex focus:min-h-11 focus:items-center focus:rounded-lg focus:bg-[color:var(--text)] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
        href="#main-content"
      >
        Skip to main content
      </a>
      <ScrollToTop />
      <SiteHeader
        activeSection={activeSection}
        navItems={navigationItems}
        resumeUrl={portfolioData.resume.downloadHref}
      />
      <main id="main-content">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
