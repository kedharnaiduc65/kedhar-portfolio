import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, Menu, X } from 'lucide-react'
import { SECTIONS } from '../data/portfolioData'
import { usePortfolio } from '../context/PortfolioContext'

export default function Navbar({
  activeSection = 'home',
  isScrolled = false,
  isDarkSlide = false,
  onNavigate,
}) {
  const { profile } = usePortfolio()
  const [mobileOpen, setMobileOpen] = useState(false)

  const handleLinkClick = (id) => {
    setMobileOpen(false)
    if (onNavigate) {
      onNavigate(id)
    } else {
      const target = document.getElementById(id)
      target?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  const activeLabel =
    SECTIONS.find((section) => section.id === activeSection)?.label || 'Home'

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        isScrolled
          ? isDarkSlide
            ? 'bg-burgundy/95 backdrop-blur-xl border-b border-cream/15 py-3 shadow-[0_8px_24px_-16px_rgba(48,43,41,0.35)]'
            : 'bg-cream/95 backdrop-blur-xl border-b border-hairline py-3 shadow-[0_8px_24px_-16px_rgba(48,43,41,0.12)]'
          : 'bg-cream/75 backdrop-blur-md border-b border-hairline/70 py-4 md:bg-transparent md:backdrop-blur-none md:border-b-0 md:py-5'
      }`}
    >
      <div className="mx-auto flex w-full max-w-[1320px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-14">
        {/* Left group: Brand logo + direct section links beside it */}
        <div className="flex w-full min-w-0 items-center gap-4 md:w-auto md:gap-6 lg:gap-8">
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault()
              handleLinkClick('home')
            }}
            className="group flex shrink-0 items-center gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-terracotta/50 sm:gap-3"
          >
            <span
              className={`relative flex h-9 w-9 items-center justify-center rounded-sm border font-display text-sm font-semibold tracking-wider transition-colors duration-300 ${
                isDarkSlide
                  ? 'border-cream/40 text-cream group-hover:border-terracotta group-hover:bg-cream/10'
                  : 'border-charcoal/25 bg-white/60 text-charcoal group-hover:border-terracotta group-hover:bg-white'
              }`}
            >
              {profile.monogram}
            </span>
            <span className="flex flex-col leading-none">
              <span
                className={`whitespace-nowrap font-display text-[15px] font-semibold tracking-[0.04em] transition-colors duration-300 ${
                  isDarkSlide ? 'text-cream' : 'text-charcoal'
                }`}
              >
                {profile.brandTitle}
              </span>
              <span
                className={`mt-1 font-sans text-[9px] font-medium tracking-[0.26em] uppercase transition-colors duration-300 ${
                  isDarkSlide ? 'text-dusty-rose/85' : 'text-charcoal-muted'
                }`}
              >
                {profile.brandSubtitle}
              </span>
            </span>
          </a>

          {/* Subtle divider beside brand on desktop/tablet */}
          <span
            aria-hidden="true"
            className={`hidden h-6 w-px shrink-0 md:inline-block ${
              isDarkSlide ? 'bg-cream/20' : 'bg-hairline-strong'
            }`}
          />

          {/* Direct navigation links right beside Kedhar Naidu / PORTFOLIO (md+) */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-3.5 md:flex lg:gap-6 xl:gap-7"
          >
            {SECTIONS.map((item) => {
              const isActive = activeSection === item.id
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault()
                    handleLinkClick(item.id)
                  }}
                  className={`group relative whitespace-nowrap py-1 font-sans text-[11px] font-medium tracking-[0.14em] uppercase transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-terracotta/40 lg:text-[12px] lg:tracking-[0.16em] ${
                    isDarkSlide
                      ? isActive
                        ? 'text-cream'
                        : 'text-dusty-rose/80 hover:text-cream'
                      : isActive
                        ? 'text-charcoal font-semibold'
                        : 'text-charcoal-muted hover:text-charcoal'
                  }`}
                >
                  <span className="relative z-10">{item.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="editorialNavUnderline"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      className={`absolute right-0 -bottom-0.5 left-0 h-[1.5px] ${
                        isDarkSlide ? 'bg-dusty-rose' : 'bg-terracotta'
                      }`}
                    />
                  )}
                </a>
              )
            })}
          </nav>

          {/* Compact quick-access dropdown pill beside brand on small screens (< md) */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close section navigation' : 'Open section navigation'}
            className={`ml-auto inline-flex max-w-[165px] cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-2 font-sans text-[11px] font-semibold tracking-[0.12em] uppercase transition-colors md:hidden ${
              isDarkSlide
                ? 'border-cream/30 bg-cream/10 text-cream hover:bg-cream/20'
                : 'border-terracotta/35 bg-white/90 text-burgundy hover:border-terracotta hover:bg-white shadow-2xs'
            }`}
          >
            {mobileOpen ? (
              <X className="h-3.5 w-3.5 shrink-0" />
            ) : (
              <Menu className="h-3.5 w-3.5 shrink-0" />
            )}
            <span className="truncate">{activeLabel}</span>
            <ChevronDown
              className={`h-3.5 w-3.5 shrink-0 transition-transform duration-200 ${
                mobileOpen ? 'rotate-180' : ''
              }`}
            />
          </button>
        </div>
      </div>

      {/* Mobile full-width quick-access dropdown menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            aria-label="Mobile navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className={`overflow-hidden border-b md:hidden ${
              isDarkSlide
                ? 'border-cream/15 bg-burgundy/96 backdrop-blur-xl'
                : 'border-hairline bg-cream/97 backdrop-blur-xl shadow-[0_14px_30px_-18px_rgba(48,43,41,0.18)]'
            }`}
          >
            <div className="mx-auto flex max-w-[1320px] flex-col gap-1 px-5 py-4 sm:px-8">
              {SECTIONS.map((item) => {
                const isActive = activeSection === item.id
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault()
                      handleLinkClick(item.id)
                    }}
                    className={`flex items-center justify-between border-b py-3 text-xs tracking-[0.16em] uppercase transition-colors last:border-b-0 ${
                      isDarkSlide
                        ? isActive
                          ? 'border-cream/15 font-semibold text-cream'
                          : 'border-cream/10 text-dusty-rose/80'
                        : isActive
                          ? 'border-hairline font-semibold text-terracotta'
                          : 'border-hairline text-charcoal-soft hover:text-charcoal'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          isDarkSlide ? 'bg-dusty-rose' : 'bg-terracotta'
                        }`}
                      />
                    )}
                  </a>
                )
              })}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
