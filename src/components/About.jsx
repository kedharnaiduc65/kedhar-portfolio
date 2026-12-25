import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import {
  Compass,
  Flame,
  GraduationCap,
  Heart,
  Lightbulb,
  Mountain,
  Sparkles,
  Users,
} from 'lucide-react'
import { usePortfolio } from '../context/PortfolioContext'

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.72, ease: [0.22, 1, 0.36, 1] },
  },
}

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.06,
    },
  },
}

const ICON_MAP = {
  compass: Compass,
  mountain: Mountain,
  sparkles: Sparkles,
  flame: Flame,
  lightbulb: Lightbulb,
  heart: Heart,
}

const PILLAR_STYLES = [
  'bg-dusty-rose/45 border-terracotta/30 text-burgundy',
  'bg-terracotta/12 border-terracotta/35 text-muted-red',
  'bg-burgundy/10 border-burgundy/25 text-burgundy',
]

export default function About() {
  const { about } = usePortfolio()
  const sectionRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  const ringY = useTransform(scrollYProgress, [0, 1], [44, -44])

  const educationRows = Array.isArray(about.educationRows) ? about.educationRows : []
  const journeyPillars = Array.isArray(about.journeyPillars) ? about.journeyPillars : []

  return (
    <section
      ref={sectionRef}
      id="about"
      aria-label="About Me"
      className="section-canvas-cream relative min-h-[100svh] w-full snap-start overflow-hidden border-t border-hairline py-24 sm:py-28 lg:py-32"
    >
      {/* Fine tactile paper grain */}
      <div aria-hidden="true" className="paper-grain-overlay pointer-events-none absolute inset-0" />

      {/* Subtle organic blush glow */}
      <div
        aria-hidden="true"
        className="organic-blob pointer-events-none absolute top-16 -right-24 h-80 w-80 bg-dusty-rose/28 blur-[72px]"
      />
      {/* Subtle architectural background ring */}
      <motion.div
        aria-hidden="true"
        style={{ y: ringY }}
        className="pointer-events-none absolute -top-20 -right-24 h-[26rem] w-[26rem] rounded-full border border-burgundy/[0.06] sm:h-[34rem] sm:w-[34rem]"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1320px] px-6 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 items-start gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left Column — Editorial Introduction */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="lg:col-span-7"
          >
            <motion.div variants={fadeUp} className="mb-5 flex items-center gap-4">
              <span className="h-[1.5px] w-10 bg-terracotta" aria-hidden="true" />
              <span className="font-sans text-xs font-semibold tracking-[0.26em] uppercase text-muted-red">
                {about.eyebrow}
              </span>
            </motion.div>

            <motion.h2
              variants={fadeUp}
              className="font-display text-[2.35rem] leading-[1.09] font-medium tracking-[-0.02em] text-charcoal sm:text-[3.15rem] lg:text-[3.5rem]"
            >
              {about.headingLead}{' '}
              <span className="italic font-medium text-burgundy">
                {about.headingAccent}
              </span>{' '}
              {about.headingTail}
            </motion.h2>

            <motion.div
              variants={fadeUp}
              className="mt-8 space-y-5 font-sans text-[15.5px] leading-[1.82] text-charcoal-soft sm:text-[16.5px]"
            >
              {about.introParagraph1 && <p>{about.introParagraph1}</p>}
              {about.introParagraph2 && <p>{about.introParagraph2}</p>}
            </motion.div>

            {about.pullQuote && (
              <motion.blockquote
                variants={fadeUp}
                className="relative my-9 rounded-r-2xl border-l-2 border-burgundy bg-white/65 px-6 py-5 shadow-[var(--shadow-soft)] backdrop-blur-xs sm:px-8 sm:py-6"
              >
                <p className="font-display text-lg leading-[1.6] italic text-charcoal sm:text-[21px]">
                  &ldquo;{about.pullQuote}&rdquo;
                </p>
              </motion.blockquote>
            )}

            <motion.div
              variants={fadeUp}
              className="space-y-5 font-sans text-[15.5px] leading-[1.82] text-charcoal-soft sm:text-[16.5px]"
            >
              {about.leadershipParagraph && <p>{about.leadershipParagraph}</p>}
              {about.closingParagraph && <p>{about.closingParagraph}</p>}
            </motion.div>
          </motion.div>

          {/* Right Column — Education Card & Leadership Note */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.8, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col gap-6 lg:col-span-5 lg:pt-12"
          >
            <div className="relative">
              <div
                aria-hidden="true"
                className="absolute -right-3 -bottom-3 h-full w-full rounded-2xl bg-dusty-rose/55 sm:-right-4 sm:-bottom-4"
              />

              <article className="relative z-10 overflow-hidden rounded-2xl border border-hairline bg-white shadow-[var(--shadow-editorial)]">
                <div className="h-[3px] w-full bg-gradient-to-r from-burgundy via-muted-red to-terracotta" />

                <div className="p-7 sm:p-9">
                  <div className="flex items-center justify-between border-b border-hairline pb-5">
                    <div>
                      <p className="font-sans text-[11px] font-semibold tracking-[0.24em] uppercase text-muted-red">
                        Education
                      </p>
                      <h3 className="mt-1 font-display text-2xl font-medium tracking-tight text-charcoal">
                        Academic Profile
                      </h3>
                    </div>
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-terracotta/30 bg-cream text-burgundy">
                      <GraduationCap className="h-5 w-5" strokeWidth={1.6} />
                    </span>
                  </div>

                  <dl className="mt-6 space-y-5">
                    {educationRows.map((row) => (
                      <div
                        key={`${row.label}-${row.value}`}
                        className="border-b border-hairline pb-4 last:border-b-0 last:pb-0"
                      >
                        <dt className="font-sans text-[11px] font-semibold tracking-[0.2em] uppercase text-charcoal-muted">
                          {row.label}
                        </dt>
                        <dd className="mt-1.5 font-sans text-[15px] font-medium leading-relaxed text-charcoal">
                          {row.value}
                        </dd>
                      </div>
                    ))}
                  </dl>

                  {about.cgpaValue && (
                    <div className="mt-6 flex items-end justify-between rounded-xl border border-terracotta/25 bg-warm-beige/75 px-5 py-4">
                      <div>
                        <p className="font-sans text-[11px] font-semibold tracking-[0.22em] uppercase text-muted-red">
                          Current Standing
                        </p>
                        <p className="mt-0.5 font-sans text-xs text-charcoal-soft">
                          {about.cgpaCaption}
                        </p>
                      </div>
                      <div className="text-right">
                        <span className="font-display text-4xl leading-none font-semibold tracking-tight text-burgundy tabular-nums">
                          {about.cgpaValue}
                        </span>
                        <span className="ml-1 font-sans text-[11px] font-semibold tracking-[0.14em] uppercase text-charcoal-muted">
                          CGPA
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              </article>
            </div>

            {about.leadershipTitle && (
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.7, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
                className="mt-2 flex items-start gap-4 rounded-2xl border border-hairline bg-cream/90 p-6 shadow-[var(--shadow-soft)]"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-burgundy/20 bg-dusty-rose/40 text-burgundy">
                  <Users className="h-5 w-5" strokeWidth={1.6} />
                </span>
                <div>
                  <p className="font-sans text-[11px] font-semibold tracking-[0.22em] uppercase text-muted-red">
                    Leadership
                  </p>
                  <h4 className="mt-1 font-display text-lg font-medium text-charcoal">
                    {about.leadershipTitle}
                  </h4>
                  <p className="mt-1.5 font-sans text-[13.5px] leading-relaxed text-charcoal-soft">
                    {about.leadershipSummary}
                  </p>
                </div>
              </motion.div>
            )}
          </motion.div>
        </div>

        {/* Bottom Editorial Band — A Little About My Journey */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.22 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative mt-20 overflow-hidden rounded-2xl border border-hairline bg-white/80 p-8 shadow-[var(--shadow-soft)] backdrop-blur-sm sm:mt-24 sm:p-12 lg:p-14"
        >
          <span
            aria-hidden="true"
            className="absolute inset-x-10 top-0 h-[2px] bg-gradient-to-r from-transparent via-terracotta/70 to-transparent"
          />

          <div className="mx-auto max-w-2xl text-center">
            <div className="mb-4 flex items-center justify-center gap-3">
              <span className="h-[1.5px] w-7 bg-terracotta" aria-hidden="true" />
              <span className="font-sans text-[11px] font-semibold tracking-[0.26em] uppercase text-muted-red">
                A Little About Me
              </span>
              <span className="h-[1.5px] w-7 bg-terracotta" aria-hidden="true" />
            </div>

            <h3 className="font-display text-3xl font-medium tracking-[-0.015em] text-charcoal sm:text-4xl">
              {about.journeyTitleLead}{' '}
              <span className="italic text-burgundy">
                {about.journeyTitleAccent}
              </span>
            </h3>
          </div>

          <div className="mt-10 grid grid-cols-1 divide-y divide-hairline border-y border-hairline md:grid-cols-3 md:divide-x md:divide-y-0">
            {journeyPillars.map((pillar, idx) => {
              const Icon = ICON_MAP[pillar.iconKey] || Sparkles
              return (
                <motion.div
                  key={pillar.id || pillar.statement}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{
                    duration: 0.65,
                    delay: idx * 0.1,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="flex flex-col items-center px-6 py-8 text-center md:py-10"
                >
                  <span
                    className={`mb-5 flex h-12 w-12 items-center justify-center rounded-full border ${PILLAR_STYLES[idx % PILLAR_STYLES.length]}`}
                  >
                    <Icon className="h-5 w-5" strokeWidth={1.6} />
                  </span>
                  <p className="font-display text-xl font-medium tracking-tight text-charcoal sm:text-[22px]">
                    {pillar.statement}
                  </p>
                </motion.div>
              )
            })}
          </div>

          {about.goalStatement && (
            <p className="mx-auto mt-9 max-w-2xl text-center font-display text-lg leading-[1.65] italic text-burgundy sm:text-[21px]">
              {about.goalStatement}
            </p>
          )}
        </motion.div>
      </div>
    </section>
  )
}
