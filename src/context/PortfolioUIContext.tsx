import { createContext, useContext } from 'react'

type PortfolioUIContextValue = {
  openCommandPalette: () => void
  openRecruiterBrief: () => void
}

export const PortfolioUIContext = createContext<PortfolioUIContextValue>({
  openCommandPalette: () => {},
  openRecruiterBrief: () => {},
})

export function usePortfolioUI() {
  return useContext(PortfolioUIContext)
}
