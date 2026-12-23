import { useCallback, useEffect, useMemo, useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { CommandPalette } from '@/components/CommandPalette'
import { Footer } from '@/components/Footer'
import { RecruiterBriefDrawer } from '@/components/RecruiterBriefDrawer'
import { ScrollToTop } from '@/components/ScrollToTop'
import { SiteHeader } from '@/components/SiteHeader'
import { PortfolioUIContext } from '@/context/PortfolioUIContext'
import { navigationItems, portfolioData } from '@/data/portfolio'
import { useActiveSection } from '@/hooks/useActiveSection'

const sectionIds = navigationItems.map((item) => item.id)
const emptySections: string[] = []

export function RootLayout() {
  const location = useLocation()
  const activeSection = useActiveSection(location.pathname === '/' ? sectionIds : emptySections)
  const [commandOpen, setCommandOpen] = useState(false)
  const [briefOpen, setBriefOpen] = useState(false)

  const openCommandPalette = useCallback(() => {
    setBriefOpen(false)
    setCommandOpen(true)
  }, [])

  const openRecruiterBrief = useCallback(() => {
    setCommandOpen(false)
    setBriefOpen(true)
  }, [])

  useEffect(() => {
    const handleGlobalKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setBriefOpen(false)
        setCommandOpen((open) => !open)
      }
    }

    window.addEventListener('keydown', handleGlobalKeyDown)
    return () => window.removeEventListener('keydown', handleGlobalKeyDown)
  }, [])

  const uiValue = useMemo(
    () => ({ openCommandPalette, openRecruiterBrief }),
    [openCommandPalette, openRecruiterBrief],
  )

  return (
    <PortfolioUIContext.Provider value={uiValue}>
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
        <CommandPalette
          onClose={() => setCommandOpen(false)}
          onOpenRecruiterBrief={openRecruiterBrief}
          open={commandOpen}
        />
        <RecruiterBriefDrawer onClose={() => setBriefOpen(false)} open={briefOpen} />
      </div>
    </PortfolioUIContext.Provider>
  )
}
