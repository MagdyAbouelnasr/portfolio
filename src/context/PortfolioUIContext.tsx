import { createContext, useContext } from 'react'

export type PortfolioMood = 'studio' | 'after-hours'

type PortfolioUIContextValue = {
  openCommandPalette: () => void
  openRecruiterBrief: () => void
  mood: PortfolioMood
  toggleMood: () => void
  setMood: (mood: PortfolioMood) => void
}

export const PortfolioUIContext = createContext<PortfolioUIContextValue>({
  openCommandPalette: () => {},
  openRecruiterBrief: () => {},
  mood: 'studio',
  toggleMood: () => {},
  setMood: () => {},
})

export function usePortfolioUI() {
  return useContext(PortfolioUIContext)
}
