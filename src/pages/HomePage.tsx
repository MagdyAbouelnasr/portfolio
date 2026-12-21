import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { AboutSection } from '@/sections/AboutSection'
import { CapabilitySection } from '@/sections/CapabilitySection'
import { ContactSection } from '@/sections/ContactSection'
import { ExperienceSection } from '@/sections/ExperienceSection'
import { HeroSection } from '@/sections/HeroSection'
import { SelectedWorkSection } from '@/sections/SelectedWorkSection'
import { Seo } from '@/components/Seo'
import { portfolioData } from '@/data/portfolio'

export function HomePage() {
  const location = useLocation()

  useEffect(() => {
    if (location.hash) {
      const target = document.getElementById(location.hash.slice(1))
      if (target) {
        requestAnimationFrame(() => {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' })
        })
      }
    }
  }, [location.hash])

  return (
    <div>
      <Seo
        description="Mohamed Abouelnasr — Senior Frontend Engineer with 4+ years building and modernizing Angular (v14–v22), TypeScript, Signals, Zoneless, NgRx, and bilingual RTL/LTR applications. Available for worldwide remote roles across Gulf, European, and US time zones."
        title="Mohamed Abouelnasr | Senior Frontend Engineer (Angular)"
      />
      <HeroSection data={portfolioData} />
      <SelectedWorkSection projects={portfolioData.projects} />
      <AboutSection data={portfolioData} />
      <ExperienceSection education={portfolioData.education} experience={portfolioData.experience} />
      <CapabilitySection groups={portfolioData.capabilities} />
      <ContactSection data={portfolioData} />
    </div>
  )
}
