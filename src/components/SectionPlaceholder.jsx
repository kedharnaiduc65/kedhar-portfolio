import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

export default function SectionPlaceholder({
  id,
  title,
  subtitle,
  backgroundStyle = {},
  accentClass = 'bg-terracotta',
  isDark = false,
}) {
  const sectionRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  const haloY = useTransform(scrollYProgress, [0, 1], [50, -50])
  const cardY = useTransform(scrollYProgress, [0, 0.5, 1], [32, 0, -20])

  return (
    <section
      ref={sectionRef}
      id={id}
      aria-label={title}
      style={backgroundStyle}
      className={`relative flex min-h-[100svh] w-full snap-start flex-col items-center justify-center overflow-hidden border-t px-6 py-28 sm:px-10 lg:px-14 ${
        isDark
          ? 'border-cream/12 text-cream'
          : 'border-hairline text-charcoal'
      }`}
    >
      {/* Subtle scroll-linked atmospheric editorial ring */}
      <motion.div
        aria-hidden="true"
        style={{ y: haloY }}
        className={`pointer-events-none absolute top-1/2 left-1/2 h-[22rem] w-[22rem] -translate-x-1/2 -translate-y-1/2 rounded-full border sm:h-[30rem] sm:w-[30rem] ${
          isDark ? 'border-cream/[0.08]' : 'border-burgundy/[0.07]'
        }`}
      />

      <motion.div
        style={{ y: cardY }}
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className={`relative z-10 mx-auto w-full max-w-xl border p-10 text-center sm:p-14 ${
          isDark
            ? 'border-cream/20 bg-cream/[0.06] backdrop-blur-md'
            : 'border-hairline bg-white/65 backdrop-blur-sm shadow-[var(--shadow-soft)]'
        }`}
      >
        <div className="mb-5 flex items-center justify-center gap-3">
          <span className={`h-[1.5px] w-7 ${accentClass}`} aria-hidden="true" />
          <span
            className={`font-sans text-[11px] font-semibold tracking-[0.24em] uppercase ${
              isDark ? 'text-dusty-rose' : 'text-muted-red'
            }`}
          >
            Portfolio Section
          </span>
          <span className={`h-[1.5px] w-7 ${accentClass}`} aria-hidden="true" />
        </div>

        <h2
          className={`font-display text-4xl font-medium tracking-[-0.015em] sm:text-5xl ${
            isDark ? 'text-cream' : 'text-charcoal'
          }`}
        >
          {title}
        </h2>

        <p
          className={`mx-auto mt-4 max-w-md font-sans text-sm leading-relaxed sm:text-[15.5px] ${
            isDark ? 'text-dusty-rose/90' : 'text-charcoal-soft'
          }`}
        >
          {subtitle}
        </p>

        <span
          className={`mt-7 inline-block border px-4 py-1.5 font-sans text-[10px] font-semibold tracking-[0.22em] uppercase ${
            isDark
              ? 'border-cream/25 text-cream/85'
              : 'border-hairline-strong text-charcoal-muted'
          }`}
        >
          Coming Soon
        </span>
      </motion.div>
    </section>
  )
}
