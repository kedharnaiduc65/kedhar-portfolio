import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import {
  BrainCircuit,
  Clapperboard,
  Code2,
  Cpu,
  Database,
  Image as ImageIcon,
  Lightbulb,
  Megaphone,
  PenLine,
  Sparkles,
  Wrench,
} from 'lucide-react'
import { BUNDLED_ASSETS } from '../data/defaultPortfolioData'
import { usePortfolio } from '../context/PortfolioContext'

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
}

const stagger = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.05 },
  },
}

const ICON_MAP = {
  brain: BrainCircuit,
  cpu: Cpu,
  database: Database,
  pen: PenLine,
  lightbulb: Lightbulb,
  megaphone: Megaphone,
  clapperboard: Clapperboard,
  image: ImageIcon,
  code: Code2,
  wrench: Wrench,
  sparkles: Sparkles,
}

function resolveLogo(skill) {
  if (skill.logo_url) return skill.logo_url
  if (skill.icon_key && BUNDLED_ASSETS.logos[skill.icon_key]) {
    return BUNDLED_ASSETS.logos[skill.icon_key]
  }
  return null
}

function TechTile({ skill }) {
  const logo = resolveLogo(skill)
  const Icon = ICON_MAP[skill.icon_key] || Code2

  return (
    <motion.div
      whileHover={{ y: -3 }}
      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      className="group flex items-center gap-3.5 rounded-xl border border-hairline bg-cream/70 px-4 py-3.5 transition-all duration-300 hover:border-terracotta/55 hover:bg-white hover:shadow-[var(--shadow-soft)]"
    >
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-hairline bg-white p-2 shadow-2xs transition-transform duration-300 group-hover:scale-105">
        {logo ? (
          <img
            src={logo}
            alt={`${skill.name} logo`}
            loading="lazy"
            className="h-full w-full object-contain"
          />
        ) : (
          <Icon className="h-5 w-5 text-burgundy" strokeWidth={1.7} />
        )}
      </span>
      <span className="font-sans text-[15px] font-medium text-charcoal">
        {skill.name}
      </span>
    </motion.div>
  )
}

export default function Skills() {
  const { skills } = usePortfolio()
  const sectionRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  const ringY = useTransform(scrollYProgress, [0, 1], [48, -48])

  const technicalByCategory = (category) =>
    skills.filter((s) => s.kind === 'technical' && s.category === category)

  const webSkills = technicalByCategory('Web Development')
  const programmingSkills = technicalByCategory('Programming')
  const coreInterests = technicalByCategory('Core Technical Interests')
  const databaseSkills = technicalByCategory('Database')
  const toolsSkills = technicalByCategory('Tools')

  // Support any custom technical categories added in Admin Dashboard
  const standardCats = new Set([
    'Web Development',
    'Programming',
    'Core Technical Interests',
    'Database',
    'Tools',
  ])
  const extraTechCats = Array.from(
    new Set(
      skills
        .filter((s) => s.kind === 'technical' && !standardCats.has(s.category))
        .map((s) => s.category),
    ),
  )

  const creativeApps = skills.filter((s) => s.kind === 'creative_app')
  const creativeStrengths = skills.filter((s) => s.kind === 'creative_strength')

  return (
    <section
      ref={sectionRef}
      id="skills"
      aria-label="Skills"
      className="section-canvas-beige relative min-h-[100svh] w-full snap-start overflow-hidden border-t border-hairline py-24 sm:py-28 lg:py-32"
    >
      {/* Fine tactile paper grain */}
      <div aria-hidden="true" className="paper-grain-overlay pointer-events-none absolute inset-0" />

      {/* Subtle organic terracotta glow */}
      <div
        aria-hidden="true"
        className="organic-blob pointer-events-none absolute -bottom-20 right-12 h-80 w-80 bg-terracotta/12 blur-[76px]"
      />
      <motion.div
        aria-hidden="true"
        style={{ y: ringY }}
        className="pointer-events-none absolute -bottom-28 -left-24 h-[26rem] w-[26rem] rounded-full border border-terracotta/[0.11] sm:h-[34rem] sm:w-[34rem]"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1320px] px-6 sm:px-10 lg:px-14">
        {/* PART 1 — TECHNICAL SKILLS */}
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="max-w-2xl"
        >
          <motion.div variants={fadeUp} className="mb-5 flex items-center gap-4">
            <span className="h-[1.5px] w-10 bg-terracotta" aria-hidden="true" />
            <span className="font-sans text-xs font-semibold tracking-[0.26em] uppercase text-muted-red">
              Skills &amp; Capabilities
            </span>
          </motion.div>

          <motion.h2
            variants={fadeUp}
            className="font-display text-[2.4rem] leading-[1.08] font-medium tracking-[-0.02em] text-charcoal sm:text-[3.25rem] lg:text-[3.65rem]"
          >
            Technical <span className="italic font-medium text-burgundy">Skills</span>
          </motion.h2>

          <motion.p
            variants={fadeUp}
            className="mt-4 font-sans text-[15.5px] leading-[1.75] text-charcoal-soft sm:text-[16.5px]"
          >
            Core programming languages, web technologies, databases, developer
            tools, and intelligent computing domains I build with and explore.
          </motion.p>
        </motion.div>

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.12 }}
          className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-7"
        >
          {webSkills.length > 0 && (
            <motion.article
              variants={fadeUp}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-hairline bg-white p-7 shadow-[var(--shadow-editorial)] transition-colors duration-300 hover:border-terracotta/45 sm:p-8 lg:col-span-7"
            >
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-burgundy via-muted-red to-terracotta"
              />
              <div className="mb-6 flex items-baseline justify-between border-b border-hairline pb-4">
                <div>
                  <p className="font-sans text-[10px] font-semibold tracking-[0.24em] uppercase text-muted-red">
                    Frontend &amp; Web
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-medium text-charcoal">
                    Web Development
                  </h3>
                </div>
                <span className="font-sans text-[11px] font-medium tracking-[0.18em] uppercase text-charcoal-muted">
                  {webSkills.length} Technologies
                </span>
              </div>
              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                {webSkills.map((skill) => (
                  <TechTile key={skill.id} skill={skill} />
                ))}
              </div>
            </motion.article>
          )}

          {programmingSkills.length > 0 && (
            <motion.article
              variants={fadeUp}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-hairline bg-white p-7 shadow-[var(--shadow-editorial)] transition-colors duration-300 hover:border-terracotta/45 sm:p-8 lg:col-span-5"
            >
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-terracotta to-burgundy"
              />
              <div className="mb-6 flex items-baseline justify-between border-b border-hairline pb-4">
                <div>
                  <p className="font-sans text-[10px] font-semibold tracking-[0.24em] uppercase text-muted-red">
                    Languages
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-medium text-charcoal">
                    Programming
                  </h3>
                </div>
                <span className="font-sans text-[11px] font-medium tracking-[0.18em] uppercase text-charcoal-muted">
                  Core
                </span>
              </div>
              <div className="grid grid-cols-1 gap-3.5">
                {programmingSkills.map((skill) => (
                  <TechTile key={skill.id} skill={skill} />
                ))}
              </div>
            </motion.article>
          )}

          {coreInterests.length > 0 && (
            <motion.article
              variants={fadeUp}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-burgundy/25 bg-burgundy p-7 text-cream shadow-[var(--shadow-editorial)] sm:p-8 lg:col-span-5"
            >
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-dusty-rose via-terracotta to-dusty-rose"
              />
              <div className="mb-6 flex items-baseline justify-between border-b border-cream/18 pb-4">
                <div>
                  <p className="font-sans text-[10px] font-semibold tracking-[0.24em] uppercase text-dusty-rose">
                    Focus Areas
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-medium text-cream">
                    Core Technical Interests
                  </h3>
                </div>
              </div>
              <div className="grid grid-cols-1 gap-3.5">
                {coreInterests.map((skill) => {
                  const Icon = ICON_MAP[skill.icon_key] || BrainCircuit
                  return (
                    <motion.div
                      key={skill.id}
                      whileHover={{ x: 4 }}
                      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                      className="flex items-center gap-3.5 rounded-xl border border-cream/18 bg-cream/[0.08] px-4 py-3.5 backdrop-blur-xs transition-colors duration-300 hover:border-dusty-rose/55 hover:bg-cream/[0.14]"
                    >
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-cream/25 bg-cream/12 text-dusty-rose">
                        <Icon className="h-5 w-5" strokeWidth={1.6} />
                      </span>
                      <span className="font-sans text-[15px] font-medium text-cream">
                        {skill.name}
                      </span>
                    </motion.div>
                  )
                })}
              </div>
            </motion.article>
          )}

          {databaseSkills.length > 0 && (
            <motion.article
              variants={fadeUp}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-hairline bg-white p-7 shadow-[var(--shadow-editorial)] transition-colors duration-300 hover:border-terracotta/45 sm:p-8 lg:col-span-3"
            >
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-[3px] bg-muted-red"
              />
              <div className="mb-6 border-b border-hairline pb-4">
                <p className="font-sans text-[10px] font-semibold tracking-[0.24em] uppercase text-muted-red">
                  Data
                </p>
                <h3 className="mt-1 font-display text-2xl font-medium text-charcoal">
                  Database
                </h3>
              </div>
              <div className="my-auto space-y-3">
                {databaseSkills.map((skill) => (
                  <TechTile key={skill.id} skill={skill} />
                ))}
              </div>
            </motion.article>
          )}

          {toolsSkills.length > 0 && (
            <motion.article
              variants={fadeUp}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-hairline bg-white p-7 shadow-[var(--shadow-editorial)] transition-colors duration-300 hover:border-terracotta/45 sm:p-8 lg:col-span-4"
            >
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-[3px] bg-terracotta"
              />
              <div className="mb-6 border-b border-hairline pb-4">
                <p className="font-sans text-[10px] font-semibold tracking-[0.24em] uppercase text-muted-red">
                  Version Control
                </p>
                <h3 className="mt-1 font-display text-2xl font-medium text-charcoal">
                  Tools
                </h3>
              </div>
              <div className="grid grid-cols-1 gap-3.5">
                {toolsSkills.map((skill) => (
                  <TechTile key={skill.id} skill={skill} />
                ))}
              </div>
            </motion.article>
          )}

          {extraTechCats.map((catName) => (
            <motion.article
              key={catName}
              variants={fadeUp}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-hairline bg-white p-7 shadow-[var(--shadow-editorial)] transition-colors duration-300 hover:border-terracotta/45 sm:p-8 lg:col-span-4"
            >
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-[3px] bg-terracotta"
              />
              <div className="mb-6 border-b border-hairline pb-4">
                <p className="font-sans text-[10px] font-semibold tracking-[0.24em] uppercase text-muted-red">
                  Additional
                </p>
                <h3 className="mt-1 font-display text-2xl font-medium text-charcoal">
                  {catName}
                </h3>
              </div>
              <div className="grid grid-cols-1 gap-3.5">
                {technicalByCategory(catName).map((skill) => (
                  <TechTile key={skill.id} skill={skill} />
                ))}
              </div>
            </motion.article>
          ))}
        </motion.div>

        {/* Subtle Divider */}
        <div
          aria-hidden="true"
          className="my-16 flex items-center gap-5 sm:my-20"
        >
          <span className="h-px flex-1 bg-hairline-strong" />
          <span className="h-2 w-2 rotate-45 border border-terracotta bg-dusty-rose/60" />
          <span className="h-px flex-1 bg-hairline-strong" />
        </div>

        {/* PART 2 — CREATIVE & NON-TECHNICAL SKILLS */}
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="flex flex-col justify-between gap-4 md:flex-row md:items-end"
        >
          <div className="max-w-xl">
            <motion.div variants={fadeUp} className="mb-4 flex items-center gap-3.5">
              <span className="h-[1.5px] w-8 bg-terracotta/80" aria-hidden="true" />
              <span className="font-sans text-[11px] font-semibold tracking-[0.26em] uppercase text-muted-red">
                Creative Craft
              </span>
            </motion.div>

            <motion.h3
              variants={fadeUp}
              className="font-display text-[1.95rem] leading-[1.14] font-medium tracking-[-0.015em] text-charcoal sm:text-[2.35rem]"
            >
              Creative &amp;{' '}
              <span className="italic font-medium text-burgundy">
                Non-Technical Skills
              </span>
            </motion.h3>
          </div>

          <motion.p
            variants={fadeUp}
            className="max-w-sm font-sans text-sm leading-relaxed text-charcoal-soft md:text-right"
          >
            Visual storytelling, editing software, and creative communication
            that complement my engineering work.
          </motion.p>
        </motion.div>

        {creativeApps.length > 0 && (
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="mt-9 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
          >
            {creativeApps.map((app) => {
              const logo = resolveLogo(app)
              const imgClass =
                app.icon_key === 'vn'
                  ? 'h-11 w-11 rounded-[10px] object-cover'
                  : 'h-11 w-11 rounded-[10px] object-contain'
              return (
                <motion.article
                  key={app.id}
                  variants={fadeUp}
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="group flex flex-col items-start rounded-2xl border border-hairline bg-cream/90 p-6 shadow-[var(--shadow-soft)] transition-all duration-300 hover:border-terracotta/50 hover:bg-white hover:shadow-[var(--shadow-editorial)]"
                >
                  <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-hairline bg-white p-2 shadow-2xs transition-transform duration-300 group-hover:scale-105">
                    {logo ? (
                      <img
                        src={logo}
                        alt={`${app.name} official logo`}
                        loading="lazy"
                        className={imgClass}
                      />
                    ) : (
                      <Sparkles className="h-6 w-6 text-burgundy" strokeWidth={1.6} />
                    )}
                  </div>
                  <h4 className="font-display text-lg font-medium tracking-tight text-charcoal">
                    {app.name}
                  </h4>
                  {app.subtitle && (
                    <p className="mt-1.5 font-sans text-[13px] leading-relaxed text-charcoal-soft">
                      {app.subtitle}
                    </p>
                  )}
                </motion.article>
              )
            })}
          </motion.div>
        )}

        {creativeStrengths.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 rounded-2xl border border-hairline bg-white/75 p-6 shadow-[var(--shadow-soft)] backdrop-blur-xs sm:p-7"
          >
            <p className="mb-4 font-sans text-[10px] font-semibold tracking-[0.24em] uppercase text-charcoal-muted">
              Additional Creative Strengths
            </p>
            <div className="flex flex-wrap gap-3">
              {creativeStrengths.map((item) => {
                const Icon = ICON_MAP[item.icon_key] || Sparkles
                return (
                  <motion.span
                    key={item.id}
                    whileHover={{ y: -2 }}
                    transition={{ duration: 0.2 }}
                    className="inline-flex items-center gap-2.5 rounded-full border border-hairline bg-cream px-4 py-2 font-sans text-[13px] font-medium text-charcoal transition-colors duration-200 hover:border-terracotta/50 hover:bg-dusty-rose/30"
                  >
                    <Icon
                      className="h-4 w-4 shrink-0 text-muted-red"
                      strokeWidth={1.65}
                    />
                    <span>{item.name}</span>
                  </motion.span>
                )
              })}
            </div>
          </motion.div>
        )}
      </div>
    </section>
  )
}
