import { motion } from 'framer-motion'
import { SECTIONS } from '../data/portfolioData'

export default function SlideIndicator({
  activeSection = 'home',
  isDarkSlide = false,
  onNavigate,
}) {
  const handleSelect = (id) => {
    if (onNavigate) {
      onNavigate(id)
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <motion.aside
      initial={{ opacity: 0, x: 16 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
      aria-label="Slide navigation"
      className="fixed top-1/2 right-4 z-40 hidden -translate-y-1/2 flex-col items-end gap-3 lg:flex xl:right-7"
    >
      {/* Subtle vertical hairline track */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute top-2 right-[13px] bottom-2 w-px transition-colors duration-500 ${
          isDarkSlide ? 'bg-cream/20' : 'bg-charcoal/12'
        }`}
      />

      {SECTIONS.map((section) => {
        const isActive = activeSection === section.id
        return (
          <button
            key={section.id}
            type="button"
            onClick={() => handleSelect(section.id)}
            aria-label={`Jump to section ${section.number} ${section.label}`}
            aria-current={isActive ? 'location' : undefined}
            className="group relative flex items-center gap-2.5 py-0.5 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-terracotta/50"
          >
            {/* Hover / active label */}
            <span
              className={`font-sans text-[10px] font-medium tracking-[0.2em] uppercase transition-all duration-300 ${
                isActive
                  ? isDarkSlide
                    ? 'translate-x-0 opacity-100 text-cream'
                    : 'translate-x-0 opacity-100 text-burgundy'
                  : isDarkSlide
                    ? 'translate-x-2 opacity-0 text-dusty-rose group-hover:translate-x-0 group-hover:opacity-100'
                    : 'translate-x-2 opacity-0 text-charcoal-muted group-hover:translate-x-0 group-hover:opacity-100'
              }`}
            >
              {section.label}
            </span>

            {/* Number */}
            <span
              className={`font-display text-[11px] tabular-nums transition-colors duration-300 ${
                isActive
                  ? isDarkSlide
                    ? 'font-semibold text-cream'
                    : 'font-semibold text-terracotta'
                  : isDarkSlide
                    ? 'text-dusty-rose/60 group-hover:text-cream'
                    : 'text-charcoal-muted/70 group-hover:text-charcoal'
              }`}
            >
              {section.number}
            </span>

            {/* Sliding vertical active marker */}
            <span className="relative flex h-5 w-[2px] items-center justify-center">
              {isActive ? (
                <motion.span
                  layoutId="activeSlideRailMarker"
                  transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                  className={`h-full w-[2px] rounded-full ${
                    isDarkSlide ? 'bg-cream' : 'bg-terracotta'
                  }`}
                />
              ) : (
                <span
                  className={`h-1.5 w-1.5 rounded-full transition-colors duration-300 ${
                    isDarkSlide
                      ? 'bg-cream/25 group-hover:bg-cream/65'
                      : 'bg-charcoal/20 group-hover:bg-terracotta/70'
                  }`}
                />
              )}
            </span>
          </button>
        )
      })}
    </motion.aside>
  )
}
