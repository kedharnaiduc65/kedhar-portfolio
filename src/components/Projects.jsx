import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import {
  ArrowUpRight,
  Bluetooth,
  BookOpen,
  CloudSun,
  HelpCircle,
  MapPin,
  MessageSquareText,
  Radio,
  Scale,
  ShieldCheck,
  Sprout,
  TrendingUp,
  WifiOff,
} from 'lucide-react'
import { usePortfolio } from '../context/PortfolioContext'

const fadeUp = {
  hidden: { opacity: 0, y: 26 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.78, ease: [0.22, 1, 0.36, 1] },
  },
}

const stagger = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.05 },
  },
}

const PROJECTS = [
  {
    id: 'the-alerter',
    featured: true,
    eyebrow: 'Featured Project',
    title: 'THE ALERTER',
    subtitle: 'Offline-Capable Disaster Alert & Emergency Communication System',
    description:
      'A disaster management mobile application designed to help people receive emergency information and communicate during disasters, including situations where internet connectivity is unavailable.',
    features: [
      'Offline emergency communication using Bluetooth mesh networking concept.',
      'Device-to-device communication.',
      'Disaster alerts and location-based information.',
      'Weather and environmental monitoring concept.',
      'Disaster assistance chatbot concept.',
    ],
    technologies: ['Android', 'Kotlin', 'Flutter', 'Bluetooth Low Energy'],
    // Add real repository or live URL here when available
    url: null,
  },
  {
    id: 'aware-et',
    featured: false,
    eyebrow: 'Social Impact & Awareness',
    title: 'AWARE ET',
    subtitle: 'Offline Social & Legal Awareness Application',
    description:
      'An offline-first awareness application designed to educate people about personal safety, cybercrime prevention, and legal rights.',
    features: [
      'Good touch and bad touch awareness.',
      'POCSO awareness.',
      'Cybercrime and online fraud awareness.',
      'Indian Constitution and legal awareness.',
      'Multilingual educational content.',
      'Interactive quizzes.',
    ],
    technologies: ['Web Technologies', 'Offline-First Design', 'Multilingual Content'],
    // Add real repository or live URL here when available
    url: null,
  },
  {
    id: 'agrivision-csp',
    featured: false,
    eyebrow: 'AgriTech & Analytics',
    title: 'AgriVision CSP',
    subtitle: 'Smart Agriculture & Crop Market Intelligence Platform',
    description:
      'An agriculture-focused platform concept designed to help farmers access crop market information, understand historical price trends, and make informed agricultural decisions.',
    features: [
      'Crop market price information.',
      'State, district, mandal, and village-level market exploration.',
      'Historical crop price analysis.',
      'Profit estimation and prediction concepts.',
      'Agriculture analytics dashboard.',
    ],
    technologies: [
      'Web Development',
      'Database Management',
      'Data Analytics',
      'AI/ML Concepts',
    ],
    // Add real repository or live URL here when available
    url: null,
  },
]

function AlerterMockup() {
  const peerNodes = [
    { x: '14%', y: '24%', delay: 0 },
    { x: '86%', y: '22%', delay: 0.6 },
    { x: '16%', y: '78%', delay: 1.2 },
    { x: '85%', y: '76%', delay: 1.8 },
  ]

  return (
    <div className="relative flex h-full min-h-[340px] w-full items-center justify-center overflow-hidden bg-gradient-to-br from-burgundy via-[#5B252B] to-charcoal p-8 sm:min-h-[390px] sm:p-10">
      {/* Subtle architectural radar circles */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
      >
        <motion.div
          animate={{ scale: [0.95, 1.06, 0.95], opacity: [0.22, 0.38, 0.22] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
          className="h-56 w-56 rounded-full border border-dusty-rose/35"
        />
        <motion.div
          animate={{ scale: [1, 1.09, 1], opacity: [0.14, 0.26, 0.14] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
          className="absolute h-80 w-80 rounded-full border border-terracotta/30"
        />
        <div className="absolute h-[26rem] w-[26rem] rounded-full border border-cream/8" />
      </div>

      {/* Mesh link dashed SVG connecting peer nodes to center phone */}
      <svg
        aria-hidden="true"
        viewBox="0 0 400 360"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-45"
        preserveAspectRatio="none"
      >
        <line x1="56" y1="86" x2="200" y2="180" stroke="#E8C9C3" strokeWidth="1" strokeDasharray="4 6" />
        <line x1="344" y1="80" x2="200" y2="180" stroke="#E8C9C3" strokeWidth="1" strokeDasharray="4 6" />
        <line x1="64" y1="280" x2="200" y2="180" stroke="#C66A52" strokeWidth="1" strokeDasharray="4 6" />
        <line x1="340" y1="274" x2="200" y2="180" stroke="#C66A52" strokeWidth="1" strokeDasharray="4 6" />
      </svg>

      {/* Outer peer mesh node badges */}
      {peerNodes.map((node, i) => (
        <motion.span
          key={i}
          aria-hidden="true"
          style={{ left: node.x, top: node.y }}
          animate={{ y: [0, -5, 0], opacity: [0.75, 1, 0.75] }}
          transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut', delay: node.delay }}
          className="absolute -translate-x-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full border border-dusty-rose/40 bg-charcoal/65 text-dusty-rose backdrop-blur-xs shadow-sm"
        >
          <Radio className="h-3.5 w-3.5" strokeWidth={1.6} />
        </motion.span>
      ))}

      {/* Stylized Mobile Phone Concept Frame */}
      <motion.div
        whileHover={{ y: -6 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 w-[212px] rounded-[2rem] border-[5px] border-cream/25 bg-cream p-3.5 shadow-[0_28px_60px_-18px_rgba(0,0,0,0.5)]"
      >
        {/* Subtle speaker notch */}
        <div className="mx-auto mb-3.5 h-1.5 w-14 rounded-full bg-charcoal/15" />

        {/* Status header */}
        <div className="flex items-center justify-between border-b border-hairline pb-2.5">
          <span className="inline-flex items-center gap-1.5 font-sans text-[9px] font-semibold tracking-[0.16em] uppercase text-burgundy">
            <WifiOff className="h-3 w-3 text-terracotta" />
            Offline Mesh
          </span>
          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-dusty-rose/55 text-burgundy">
            <Bluetooth className="h-2.5 w-2.5" />
          </span>
        </div>

        {/* Alert visual emblem */}
        <div className="mt-3.5 rounded-2xl bg-gradient-to-br from-burgundy to-muted-red p-3.5 text-center text-cream">
          <span className="mx-auto mb-2 flex h-9 w-9 items-center justify-center rounded-full border border-cream/30 bg-cream/12">
            <Radio className="h-4 w-4" strokeWidth={1.7} />
          </span>
          <p className="font-display text-[13px] font-medium tracking-wide">
            THE ALERTER
          </p>
          <p className="mt-0.5 font-sans text-[8.5px] tracking-[0.14em] uppercase text-dusty-rose">
            Peer Alert Ready
          </p>
        </div>

        {/* Concept module rows */}
        <div className="mt-3 space-y-2">
          <div className="flex items-center gap-2 rounded-lg border border-hairline bg-white px-2.5 py-2">
            <MapPin className="h-3 w-3 shrink-0 text-terracotta" />
            <span className="font-sans text-[9.5px] font-medium text-charcoal">
              Location Alert Concept
            </span>
          </div>
          <div className="flex items-center gap-2 rounded-lg border border-hairline bg-white px-2.5 py-2">
            <CloudSun className="h-3 w-3 shrink-0 text-muted-red" />
            <span className="font-sans text-[9.5px] font-medium text-charcoal">
              Weather Monitoring
            </span>
          </div>
          <div className="flex items-center gap-2 rounded-lg border border-hairline bg-white px-2.5 py-2">
            <MessageSquareText className="h-3 w-3 shrink-0 text-burgundy" />
            <span className="font-sans text-[9.5px] font-medium text-charcoal">
              Assistant Concept
            </span>
          </div>
        </div>
      </motion.div>

      {/* Bottom conceptual label */}
      <span className="pointer-events-none absolute right-5 bottom-4 font-sans text-[9.5px] font-medium tracking-[0.22em] uppercase text-dusty-rose/75">
        System Concept Preview
      </span>
    </div>
  )
}

function AwareEtMockup() {
  const modules = [
    { icon: ShieldCheck, label: 'Personal Safety', accent: 'bg-dusty-rose/55 text-burgundy' },
    { icon: Scale, label: 'Legal Rights', accent: 'bg-terracotta/15 text-muted-red' },
    { icon: BookOpen, label: 'Cyber Awareness', accent: 'bg-burgundy/12 text-burgundy' },
  ]

  return (
    <div className="relative flex h-60 w-full items-center justify-center overflow-hidden border-b border-hairline bg-gradient-to-br from-dusty-rose/42 via-cream to-warm-beige p-6">
      {/* Subtle architectural concentric arc */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-12 -right-12 h-48 w-48 rounded-full border border-terracotta/18"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-10 -left-10 h-36 w-36 rounded-full bg-terracotta/8"
      />

      {/* Stacked offline learning app cards */}
      <div className="relative z-10 w-full max-w-[290px]">
        {/* Offset back layer */}
        <div
          aria-hidden="true"
          className="absolute inset-x-4 -top-2.5 h-full rounded-xl border border-terracotta/20 bg-white/60"
        />

        {/* Foreground learning interface preview */}
        <motion.div
          whileHover={{ y: -4 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="relative rounded-xl border border-hairline-strong bg-white p-4 shadow-[var(--shadow-soft)]"
        >
          <div className="flex items-center justify-between border-b border-hairline pb-2.5">
            <span className="font-display text-xs font-semibold tracking-wide text-charcoal">
              AWARE ET
            </span>
            <span className="inline-flex items-center gap-1 rounded-full border border-terracotta/30 bg-cream px-2 py-0.5 font-sans text-[8.5px] font-semibold tracking-[0.14em] uppercase text-muted-red">
              <WifiOff className="h-2.5 w-2.5" />
              Offline-First
            </span>
          </div>

          <div className="mt-3 space-y-2">
            {modules.map(({ icon: Icon, label, accent }) => (
              <div
                key={label}
                className="flex items-center justify-between rounded-lg border border-hairline bg-cream/65 px-2.5 py-1.5"
              >
                <div className="flex items-center gap-2">
                  <span className={`flex h-6 w-6 items-center justify-center rounded-md ${accent}`}>
                    <Icon className="h-3.5 w-3.5" strokeWidth={1.7} />
                  </span>
                  <span className="font-sans text-[10.5px] font-medium text-charcoal">
                    {label}
                  </span>
                </div>
                <span className="h-1.5 w-6 rounded-full bg-dusty-rose/80" />
              </div>
            ))}
          </div>

          <div className="mt-3 flex items-center justify-between pt-2 border-t border-hairline">
            <span className="font-sans text-[9px] font-medium tracking-[0.12em] uppercase text-charcoal-muted">
              Multilingual Guide
            </span>
            <span className="inline-flex items-center gap-1 font-sans text-[9px] font-semibold text-burgundy">
              <HelpCircle className="h-3 w-3 text-terracotta" />
              Quizzes
            </span>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

function AgriVisionMockup() {
  const levels = ['State', 'District', 'Mandal', 'Village']

  return (
    <div className="relative flex h-60 w-full items-center justify-center overflow-hidden border-b border-hairline bg-gradient-to-br from-warm-beige via-cream to-dusty-rose/28 p-6">
      {/* Subtle geometric accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-16 -right-12 h-48 w-48 rounded-full border border-burgundy/10"
      />

      {/* Minimalist Market Intelligence Dashboard Frame */}
      <motion.div
        whileHover={{ y: -4 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 w-full max-w-[305px] rounded-xl border border-hairline-strong bg-white p-4 shadow-[var(--shadow-soft)]"
      >
        {/* Top bar */}
        <div className="flex items-center justify-between border-b border-hairline pb-2.5">
          <div className="flex items-center gap-2">
            <span className="flex h-6 w-6 items-center justify-center rounded-md bg-burgundy/10 text-burgundy">
              <Sprout className="h-3.5 w-3.5" strokeWidth={1.7} />
            </span>
            <span className="font-display text-xs font-semibold tracking-wide text-charcoal">
              AgriVision CSP
            </span>
          </div>
          <span className="inline-flex items-center gap-1 font-sans text-[8.5px] font-semibold tracking-[0.14em] uppercase text-terracotta">
            <TrendingUp className="h-3 w-3" />
            Trend View
          </span>
        </div>

        {/* Location hierarchy concept strip */}
        <div className="mt-2.5 flex flex-wrap items-center gap-1 text-[8.5px] font-medium text-charcoal-muted">
          {levels.map((lvl, idx) => (
            <span key={lvl} className="inline-flex items-center gap-1">
              <span className="rounded bg-warm-beige px-1.5 py-0.5 text-charcoal-soft">
                {lvl}
              </span>
              {idx < levels.length - 1 && <span className="text-terracotta/70">›</span>}
            </span>
          ))}
        </div>

        {/* Schematic price trend curve (no fake figures) */}
        <div className="mt-3 rounded-lg border border-hairline bg-cream/65 p-2.5">
          <svg
            viewBox="0 0 240 68"
            className="h-14 w-full"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="agriCurveFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#C66A52" stopOpacity="0.32" />
                <stop offset="100%" stopColor="#E8C9C3" stopOpacity="0.03" />
              </linearGradient>
            </defs>
            {/* Subtle horizontal guide lines */}
            <line x1="0" y1="18" x2="240" y2="18" stroke="rgba(48,43,41,0.08)" strokeDasharray="3 4" />
            <line x1="0" y1="38" x2="240" y2="38" stroke="rgba(48,43,41,0.08)" strokeDasharray="3 4" />
            <line x1="0" y1="58" x2="240" y2="58" stroke="rgba(48,43,41,0.10)" />
            {/* Smooth trend area */}
            <path
              d="M0 50 C 28 46, 44 28, 72 34 C 102 40, 122 18, 152 24 C 180 30, 200 12, 240 16 L 240 64 L 0 64 Z"
              fill="url(#agriCurveFill)"
            />
            {/* Smooth trend stroke */}
            <motion.path
              d="M0 50 C 28 46, 44 28, 72 34 C 102 40, 122 18, 152 24 C 180 30, 200 12, 240 16"
              fill="none"
              stroke="#A8443F"
              strokeWidth="2.2"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1] }}
            />
            <circle cx="152" cy="24" r="3.5" fill="#FFF9F0" stroke="#702F35" strokeWidth="2" />
            <circle cx="240" cy="16" r="3.5" fill="#C66A52" />
          </svg>
        </div>

        <p className="mt-2.5 text-center font-sans text-[8.5px] tracking-[0.16em] uppercase text-charcoal-muted">
          Illustrative Dashboard Concept
        </p>
      </motion.div>
    </div>
  )
}

function TechTagList({ technologies }) {
  return (
    <div className="flex flex-wrap gap-2">
      {technologies.map((tech) => (
        <span
          key={tech}
          className="rounded-full border border-terracotta/28 bg-warm-beige/80 px-3 py-1 font-sans text-[11.5px] font-medium tracking-[0.02em] text-burgundy"
        >
          {tech}
        </span>
      ))}
    </div>
  )
}

function ProjectActionLink({ url, title }) {
  if (!url) return null
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`View ${title} project`}
      className="group inline-flex items-center gap-2 border-b border-burgundy pb-1 font-sans text-xs font-semibold tracking-[0.18em] uppercase text-burgundy transition-colors hover:border-terracotta hover:text-terracotta"
    >
      <span>View Project</span>
      <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </a>
  )
}

export default function Projects() {
  const { projects } = usePortfolio()
  const sectionRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  const ringY = useTransform(scrollYProgress, [0, 1], [44, -44])

  const featuredProject = projects.find((p) => p.featured) || projects[0]
  const secondaryProjects = projects.filter((p) => p.id !== featuredProject?.id)

  return (
    <section
      ref={sectionRef}
      id="projects"
      aria-label="Projects"
      className="section-canvas-cream relative min-h-[100svh] w-full snap-start overflow-hidden border-t border-hairline py-24 sm:py-28 lg:py-32"
    >
      {/* Fine tactile paper grain */}
      <div aria-hidden="true" className="paper-grain-overlay pointer-events-none absolute inset-0" />

      {/* Subtle organic blush shape */}
      <div
        aria-hidden="true"
        className="organic-blob pointer-events-none absolute top-24 -left-24 h-80 w-80 bg-dusty-rose/24 blur-[78px]"
      />
      {/* Subtle architectural scroll ring */}
      <motion.div
        aria-hidden="true"
        style={{ y: ringY }}
        className="pointer-events-none absolute -top-24 -left-24 h-[26rem] w-[26rem] rounded-full border border-terracotta/[0.09] sm:h-[34rem] sm:w-[34rem]"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1320px] px-6 sm:px-10 lg:px-14">
        {/* Section Header */}
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
        >
          <div className="max-w-2xl">
            <motion.div variants={fadeUp} className="mb-5 flex items-center gap-4">
              <span className="h-[1.5px] w-10 bg-terracotta" aria-hidden="true" />
              <span className="font-sans text-xs font-semibold tracking-[0.26em] uppercase text-muted-red">
                Selected Work &amp; Concepts
              </span>
            </motion.div>

            <motion.h2
              variants={fadeUp}
              className="font-display text-[2.4rem] leading-[1.08] font-medium tracking-[-0.02em] text-charcoal sm:text-[3.25rem] lg:text-[3.65rem]"
            >
              Featured <span className="italic font-medium text-burgundy">Projects</span>
            </motion.h2>
          </div>

          <motion.p
            variants={fadeUp}
            className="max-w-md font-sans text-[15px] leading-[1.72] text-charcoal-soft lg:text-right"
          >
            Real-world problem solving across emergency communication, offline
            social awareness, and agriculture intelligence concepts.
          </motion.p>
        </motion.div>

        {/* ============================================================
            FEATURED PROJECT — THE ALERTER (Full-Width Spotlight)
           ============================================================ */}
        <motion.article
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.16 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="relative mt-14"
        >
          {/* Architectural offset backing layer */}
          <div
            aria-hidden="true"
            className="absolute -right-3 -bottom-3 hidden h-full w-full rounded-2xl bg-dusty-rose/48 sm:block lg:-right-4 lg:-bottom-4"
          />

          <div className="relative z-10 grid grid-cols-1 overflow-hidden rounded-2xl border border-hairline-strong bg-white shadow-[var(--shadow-editorial)] lg:grid-cols-12">
            {/* Visual Showcase Panel */}
            <div className="lg:col-span-5">
              {featuredProject.image_url ? (
                <div className="h-full min-h-[340px] w-full overflow-hidden bg-warm-beige">
                  <img
                    src={featuredProject.image_url}
                    alt={featuredProject.title}
                    className="h-full w-full object-cover"
                  />
                </div>
              ) : (
                <AlerterMockup />
              )}
            </div>

            {/* Editorial Content Panel */}
            <div className="relative flex flex-col justify-between bg-cream/65 p-7 sm:p-10 lg:col-span-7 lg:p-12">
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-burgundy via-muted-red to-terracotta"
              />

              <div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 rounded-full border border-terracotta/35 bg-white px-3.5 py-1 font-sans text-[10.5px] font-semibold tracking-[0.2em] uppercase text-burgundy">
                    <span className="h-1.5 w-1.5 rounded-full bg-terracotta" />
                    {featuredProject.eyebrow}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-3xl leading-[1.08] font-semibold tracking-[-0.015em] text-charcoal sm:text-4xl lg:text-[2.65rem]">
                  {featuredProject.title}
                </h3>

                <p className="mt-2.5 font-sans text-[14px] font-medium tracking-[0.02em] text-muted-red sm:text-[15px]">
                  {featuredProject.subtitle}
                </p>

                <p className="mt-5 font-sans text-[15px] leading-[1.78] text-charcoal-soft sm:text-[15.5px]">
                  {featuredProject.description}
                </p>

                {/* Feature list */}
                <div className="mt-7 border-t border-hairline pt-6">
                  <p className="mb-3.5 font-sans text-[10.5px] font-semibold tracking-[0.22em] uppercase text-charcoal-muted">
                    Key Features &amp; Concepts
                  </p>
                  <ul className="grid grid-cols-1 gap-x-6 gap-y-2.5 sm:grid-cols-2">
                    {featuredProject.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2.5 font-sans text-[13.5px] leading-relaxed text-charcoal-soft"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-terracotta"
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Footer: Technologies + optional real URL */}
              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-hairline pt-6">
                <TechTagList technologies={featuredProject.technologies} />
                <ProjectActionLink
                  url={featuredProject.url}
                  title={featuredProject.title}
                />
              </div>
            </div>
          </div>
        </motion.article>

        {/* ============================================================
            SECONDARY PROJECTS — AWARE ET & AGRIVISION CSP
           ============================================================ */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-9">
          {secondaryProjects.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.16 }}
              transition={{
                duration: 0.8,
                delay: idx * 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ y: -4 }}
              className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-hairline bg-white shadow-[var(--shadow-soft)] transition-all duration-300 hover:border-terracotta/45 hover:shadow-[var(--shadow-editorial)]"
            >
              {/* Top editorial accent rule */}
              <span
                aria-hidden="true"
                className={`absolute inset-x-0 top-0 z-20 h-[3px] ${
                  idx === 0
                    ? 'bg-gradient-to-r from-terracotta to-muted-red'
                    : 'bg-gradient-to-r from-burgundy to-terracotta'
                }`}
              />

              {/* Bespoke visual mockup header or uploaded image */}
              {project.image_url ? (
                <div className="h-60 w-full overflow-hidden border-b border-hairline bg-warm-beige">
                  <img
                    src={project.image_url}
                    alt={project.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
              ) : project.mockup_type === 'aware-et' || project.id === 'aware-et' ? (
                <AwareEtMockup />
              ) : (
                <AgriVisionMockup />
              )}

              {/* Card Body */}
              <div className="flex flex-1 flex-col justify-between p-7 sm:p-9">
                <div>
                  <span className="font-sans text-[10.5px] font-semibold tracking-[0.22em] uppercase text-muted-red">
                    {project.eyebrow}
                  </span>

                  <h3 className="mt-3 font-display text-2xl font-semibold tracking-[-0.01em] text-charcoal sm:text-[1.85rem]">
                    {project.title}
                  </h3>

                  <p className="mt-1.5 font-sans text-[13.5px] font-medium text-burgundy">
                    {project.subtitle}
                  </p>

                  <p className="mt-4 font-sans text-[14.5px] leading-[1.76] text-charcoal-soft">
                    {project.description}
                  </p>

                  {/* Feature list */}
                  <div className="mt-6 border-t border-hairline pt-5">
                    <p className="mb-3 font-sans text-[10px] font-semibold tracking-[0.22em] uppercase text-charcoal-muted">
                      Key Features
                    </p>
                    <ul className="space-y-2">
                      {project.features.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-2.5 font-sans text-[13.5px] leading-relaxed text-charcoal-soft"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-muted-red/80"
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Card Footer: Technologies + optional real URL */}
                <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-hairline pt-5">
                  <TechTagList technologies={project.technologies} />
                  <ProjectActionLink url={project.url} title={project.title} />
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
