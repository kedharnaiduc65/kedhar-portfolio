import { createContext, useContext, useEffect } from 'react'
import {
  DEFAULT_ABOUT,
  DEFAULT_ACHIEVEMENTS,
  DEFAULT_APPEARANCE,
  DEFAULT_CONTACT,
  DEFAULT_EXPERIENCES,
  DEFAULT_PROFILE,
  DEFAULT_PROJECTS,
  DEFAULT_RESUME,
  DEFAULT_SKILLS,
  DEFAULT_SOCIAL_LINKS,
} from '../data/defaultPortfolioData'

const PortfolioContext = createContext(null)

export function PortfolioProvider({ children }) {
  useEffect(() => {
    if (DEFAULT_APPEARANCE?.siteTitle) {
      document.title = DEFAULT_APPEARANCE.siteTitle
    }
  }, [])

  return (
    <PortfolioContext.Provider
      value={{
        profile: DEFAULT_PROFILE,
        about: DEFAULT_ABOUT,
        contact: DEFAULT_CONTACT,
        resume: DEFAULT_RESUME,
        appearance: DEFAULT_APPEARANCE,
        socialLinks: DEFAULT_SOCIAL_LINKS,
        skills: DEFAULT_SKILLS,
        projects: DEFAULT_PROJECTS,
        experiences: DEFAULT_EXPERIENCES,
        achievements: DEFAULT_ACHIEVEMENTS,
      }}
    >
      {children}
    </PortfolioContext.Provider>
  )
}

export function usePortfolio() {
  const ctx = useContext(PortfolioContext)
  if (!ctx) {
    throw new Error('usePortfolio must be used inside PortfolioProvider')
  }
  return ctx
}
