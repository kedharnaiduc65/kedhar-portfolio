import { useEffect, useRef, useState } from 'react'
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion'
import {
  ArrowDown,
  ArrowRight,
  Camera,
  Download,
  FileClock,
  X,
} from 'lucide-react'
import { usePortfolio } from '../context/PortfolioContext'
import { SocialIcon } from './SocialIcons'

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.08,
    },
  },
}

const revealUp = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.82, ease: [0.22, 1, 0.36, 1] },
  },
}

const ROLE_COLORS = ['text-terracotta', 'text-muted-red', 'text-burgundy']

export default function Home() {
  const { profile, resume, socialLinks } = usePortfolio()
  const sectionRef = useRef(null)
  const shouldReduceMotion = useReducedMotion()
  const [roleIndex, setRoleIndex] = useState(0)
  const [showResumeNotice, setShowResumeNotice] = useState(false)
  const [isFinePointer, setIsFinePointer] = useState(false)

  const roles =
    Array.isArray(profile.roles) && profile.roles.length > 0
      ? profile.roles
      : ['Software Developer']
  const enabledSocials = socialLinks.filter((s) => s.enabled !== false && s.url)

  // Detect desktop fine pointer so cursor effects never interfere on touch devices
  useEffect(() => {
    const media = window.matchMedia('(hover: hover) and (pointer: fine)')
    const sync = () => setIsFinePointer(media.matches)
    sync()
    media.addEventListener?.('change', sync)
    return () => media.removeEventListener?.('change', sync)
  }, [])

  // Zero-re-render cursor tracking for soft ambient spotlight & subtle parallax
  const pointerX = useMotionValue(0.62)
  const pointerY = useMotionValue(0.42)
  const smoothX = useSpring(pointerX, { stiffness: 70, damping: 24, mass: 0.6 })
  const smoothY = useSpring(pointerY, { stiffness: 70, damping: 24, mass: 0.6 })

  // Ambient cursor light position in percentages
  const glowX = useTransform(smoothX, [0, 1], ['0%', '100%'])
  const glowY = useTransform(smoothY, [0, 1], ['0%', '100%'])
  const cursorSpotlight = useMotionTemplate`radial-gradient(540px circle at ${glowX} ${glowY}, rgba(255, 249, 240, 0.72) 0%, rgba(232, 201, 195, 0.24) 36%, rgba(198, 106, 82, 0.08) 58%, transparent 76%)`

  // Multi-layer depth parallax offsets tied to pointer
  const bgDriftX = useTransform(smoothX, [0, 1], [16, -16])
  const bgDriftY = useTransform(smoothY, [0, 1], [12, -12])
  const backMatX = useTransform(smoothX, [0, 1], [-8, 8])
  const backMatY = useTransform(smoothY, [0, 1], [-6, 6])
  const portraitParallaxX = useTransform(smoothX, [0, 1], [-12, 12])
  const portraitParallaxY = useTransform(smoothY, [0, 1], [-9, 9])
  const copyDriftX = useTransform(smoothX, [0, 1], [3, -3])

  // Smooth scroll-linked parallax inside Home
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })

  const frameScrollY = useTransform(scrollYProgress, [0, 1], [0, 52])
  const frameScale = useTransform(scrollYProgress, [0, 1], [1, 0.96])
  const decorScrollY = useTransform(scrollYProgress, [0, 1], [0, -40])
  const textScrollY = useTransform(scrollYProgress, [0, 1], [0, 28])

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length)
    }, 3100)
    return () => clearInterval(interval)
  }, [roles.length])

  useEffect(() => {
    if (!showResumeNotice) return
    const timer = setTimeout(() => setShowResumeNotice(false), 5000)
    return () => clearTimeout(timer)
  }, [showResumeNotice])

  const handleMouseMove = (event) => {
    if (!isFinePointer || shouldReduceMotion || !sectionRef.current) return
    const rect = sectionRef.current.getBoundingClientRect()
    pointerX.set((event.clientX - rect.left) / rect.width)
    pointerY.set((event.clientY - rect.top) / rect.height)
  }

  const handleMouseLeave = () => {
    if (!isFinePointer || shouldReduceMotion) return
    pointerX.set(0.62)
    pointerY.set(0.42)
  }

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const handleResumeClick = () => {
    if (resume.resumeUrl) {
      const link = document.createElement('a')
      link.href = resume.resumeUrl
      link.target = '_blank'
      link.rel = 'noopener noreferrer'
      link.download = resume.fileName || 'Resume.pdf'
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      return
    }
    setShowResumeNotice(true)
  }

  const enableParallax = isFinePointer && !shouldReduceMotion

  return (
    <section
      ref={sectionRef}
      id="home"
      aria-label="Home"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="editorial-hero-canvas relative flex min-h-[100svh] w-full snap-start flex-col justify-between overflow-hidden pt-24 pb-8 sm:pt-28 lg:pt-28 lg:pb-10"
    >
      {/* Fine tactile editorial paper grain */}
      <div
        aria-hidden="true"
        className="paper-grain-overlay pointer-events-none absolute inset-0 z-[1]"
      />

      {/* Subtle architectural editorial grid lines fading softly outward */}
      <div
        aria-hidden="true"
        className="editorial-grid-texture pointer-events-none absolute inset-0 z-[1] opacity-70"
        style={{
          maskImage:
            'radial-gradient(ellipse 82% 76% at 52% 48%, #000 18%, transparent 82%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 82% 76% at 52% 48%, #000 18%, transparent 82%)',
        }}
      />

      {/* Interactive desktop cursor-following ambient light */}
      {enableParallax && (
        <motion.div
          aria-hidden="true"
          style={{ background: cursorSpotlight }}
          className="pointer-events-none absolute inset-0 z-[2] transition-opacity duration-500"
        />
      )}

      {/* Layered drifting organic gradient shapes with independent speeds */}
      <motion.div
        aria-hidden="true"
        style={{
          y: decorScrollY,
          x: enableParallax ? bgDriftX : 0,
        }}
        className="pointer-events-none absolute inset-0 z-[2] overflow-hidden"
      >
        {/* Upper-right soft blush pink / dusty rose silk cloud */}
        <motion.div
          animate={
            shouldReduceMotion
              ? undefined
              : {
                  x: [0, -24, 10, 0],
                  y: [0, 18, -12, 0],
                  scale: [1, 1.06, 0.98, 1],
                }
          }
          transition={{ duration: 19, repeat: Infinity, ease: 'easeInOut' }}
          className="organic-blob absolute -top-24 -right-12 h-[26rem] w-[26rem] bg-gradient-to-br from-dusty-rose/65 via-blush-surface/55 to-cream/30 blur-[72px] sm:h-[32rem] sm:w-[32rem]"
        />

        {/* Lower-left warm terracotta sunrise glow */}
        <motion.div
          animate={
            shouldReduceMotion
              ? undefined
              : {
                  x: [0, 26, -8, 0],
                  y: [0, -18, 10, 0],
                  scale: [1, 1.08, 0.96, 1],
                }
          }
          transition={{ duration: 23, repeat: Infinity, ease: 'easeInOut' }}
          className="organic-blob absolute -bottom-28 left-4 h-[22rem] w-[24rem] bg-gradient-to-tr from-terracotta/18 via-dusty-rose/38 to-cream/25 blur-[76px] sm:h-[28rem] sm:w-[30rem]"
        />

        {/* Upper-center luminous warm ivory veil */}
        <motion.div
          animate={
            shouldReduceMotion
              ? undefined
              : {
                  x: [0, 14, -14, 0],
                  y: [0, 12, -8, 0],
                }
          }
          transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-12 left-1/3 h-64 w-80 rounded-full bg-cream/70 blur-[68px]"
        />

        {/* Subtle delicate translucent geometric hairline arc (upper-left) */}
        <motion.div
          animate={shouldReduceMotion ? undefined : { rotate: [0, 360] }}
          transition={{ duration: 68, repeat: Infinity, ease: 'linear' }}
          className="absolute -top-20 -left-20 h-72 w-72 rounded-full border border-terracotta/[0.11] sm:h-96 sm:w-96"
        >
          <span className="absolute right-8 bottom-14 h-2 w-2 rounded-full bg-terracotta/30" />
        </motion.div>

        {/* Quiet lower-right hairline circle */}
        <motion.div
          animate={shouldReduceMotion ? undefined : { scale: [1, 1.05, 1] }}
          transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute right-10 -bottom-20 hidden h-64 w-64 rounded-full border border-burgundy/[0.08] lg:block"
        />
      </motion.div>

      {/* Main split-screen hero grid */}
      <div className="relative z-10 mx-auto my-auto grid w-full max-w-[1320px] grid-cols-1 items-center gap-12 px-6 sm:px-10 lg:grid-cols-12 lg:gap-12 lg:px-14 xl:gap-16">
        {/* LEFT SIDE — Editorial Typography & Actions */}
        <motion.div
          style={{
            y: textScrollY,
            x: enableParallax ? copyDriftX : 0,
          }}
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="order-2 flex flex-col items-start text-left lg:order-1 lg:col-span-7"
        >
          {/* Small introduction: HELLO, I'M */}
          <motion.div
            variants={revealUp}
            className="mb-5 flex items-center gap-4 sm:mb-6"
          >
            <motion.span
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="h-[1.5px] w-10 origin-left bg-terracotta"
              aria-hidden="true"
            />
            <span className="font-sans text-xs font-semibold tracking-[0.28em] uppercase text-muted-red sm:text-[13px]">
              {profile.greeting}
            </span>
          </motion.div>

          {/* Large editorial display name */}
          <motion.h1
            variants={revealUp}
            className="font-display text-[2.75rem] leading-[1.03] font-semibold tracking-[-0.02em] text-charcoal sm:text-[3.85rem] lg:text-[4.25rem] xl:text-[4.85rem]"
          >
            <span className="block overflow-hidden">
              <motion.span
                initial={{ y: '105%' }}
                animate={{ y: 0 }}
                transition={{ duration: 0.9, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
                className="block"
              >
                {profile.surnamePrefix}
              </motion.span>
            </span>
            <span className="mt-1 block overflow-hidden">
              <motion.span
                initial={{ y: '105%' }}
                animate={{ y: 0 }}
                transition={{ duration: 0.9, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="block"
              >
                <span className="font-medium italic text-burgundy">{profile.firstName}</span>{' '}
                <span>{profile.lastName}</span>
              </motion.span>
            </span>
          </motion.h1>

          {/* Animated professional role line */}
          <motion.div
            variants={revealUp}
            className="mt-6 flex min-h-[2.25rem] items-center gap-3 border-y border-hairline py-2.5 pr-4 backdrop-blur-[2px] sm:mt-7"
          >
            <motion.span
              animate={shouldReduceMotion ? undefined : { scale: [1, 1.3, 1], opacity: [0.85, 1, 0.85] }}
              transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
              className="h-2 w-2 shrink-0 rounded-full bg-terracotta"
              aria-hidden="true"
            />
            <div className="relative flex h-7 min-w-[205px] items-center overflow-hidden sm:min-w-[245px]">
              <AnimatePresence mode="wait">
                <motion.span
                  key={roles[roleIndex % roles.length]}
                  initial={{ opacity: 0, y: 18, filter: 'blur(3px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, y: -18, filter: 'blur(3px)' }}
                  transition={{ duration: 0.44, ease: [0.22, 1, 0.36, 1] }}
                  className={`font-sans text-[15px] font-semibold tracking-[0.06em] uppercase sm:text-base ${ROLE_COLORS[roleIndex % ROLE_COLORS.length]}`}
                >
                  {roles[roleIndex % roles.length]}
                </motion.span>
              </AnimatePresence>
            </div>
          </motion.div>

          {/* Short authentic professional introduction */}
          <motion.p
            variants={revealUp}
            className="mt-6 max-w-xl font-sans text-[15.5px] leading-[1.72] text-charcoal-soft sm:text-[16.5px]"
          >
            {profile.heroSummary}
          </motion.p>

          {/* Action buttons with tactile editorial hover sheen */}
          <motion.div
            variants={revealUp}
            className="mt-8 flex w-full flex-col gap-3.5 sm:w-auto sm:flex-row sm:items-center"
          >
            <motion.button
              type="button"
              onClick={() => scrollTo('projects')}
              whileHover={{ y: -2.5 }}
              whileTap={{ scale: 0.985 }}
              transition={{ type: 'spring', stiffness: 400, damping: 24 }}
              className="group relative inline-flex cursor-pointer items-center justify-center gap-3 overflow-hidden rounded-full bg-charcoal px-7 py-3.5 font-sans text-[13px] font-semibold tracking-[0.14em] uppercase text-cream shadow-[var(--shadow-soft)] transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-terracotta"
            >
              {/* Smooth burgundy hover sweep */}
              <span
                aria-hidden="true"
                className="absolute inset-0 -translate-x-full bg-gradient-to-r from-burgundy via-muted-red to-terracotta transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0"
              />
              <span className="relative z-10">Explore My Work</span>
              <ArrowRight className="relative z-10 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </motion.button>

            <motion.button
              type="button"
              onClick={handleResumeClick}
              whileHover={{ y: -2.5 }}
              whileTap={{ scale: 0.985 }}
              transition={{ type: 'spring', stiffness: 400, damping: 24 }}
              className="group inline-flex cursor-pointer items-center justify-center gap-3 rounded-full border border-charcoal/25 bg-white/80 px-7 py-3.5 font-sans text-[13px] font-semibold tracking-[0.14em] uppercase text-charcoal backdrop-blur-sm transition-all duration-300 hover:border-terracotta hover:bg-white hover:text-burgundy hover:shadow-[var(--shadow-soft)] focus:outline-none focus-visible:ring-2 focus-visible:ring-terracotta"
            >
              <Download className="h-4 w-4 text-terracotta transition-transform duration-300 group-hover:translate-y-0.5" />
              <span>Download Resume</span>
            </motion.button>
          </motion.div>

          {/* Social media icons */}
          <motion.div
            variants={revealUp}
            className="mt-9 flex flex-wrap items-center gap-4 sm:gap-5"
          >
            <span className="font-sans text-[11px] font-semibold tracking-[0.22em] uppercase text-charcoal-muted">
              Follow
            </span>
            <span className="h-px w-8 bg-hairline-strong" aria-hidden="true" />
            <div className="flex items-center gap-2.5">
              {enabledSocials.map((social, idx) => (
                <motion.a
                  key={social.id}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visit ${profile.fullName} on ${social.label}`}
                  title={`${social.label}${social.handle ? ` — ${social.handle}` : ''}`}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.45,
                    delay: 0.62 + idx * 0.055,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  whileHover={{ y: -3.5, scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-charcoal/16 bg-cream/85 text-charcoal backdrop-blur-xs transition-all duration-300 hover:border-terracotta hover:bg-terracotta hover:text-cream hover:shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-terracotta"
                >
                  <SocialIcon id={social.id} className="h-[16px] w-[16px]" />
                </motion.a>
              ))}
            </div>
          </motion.div>
        </motion.div>

        {/* RIGHT SIDE — Layered Editorial Portrait Frame with ambient lighting & parallax */}
        <motion.div
          style={{ y: frameScrollY, scale: frameScale }}
          className="order-1 flex items-center justify-center lg:order-2 lg:col-span-5 lg:justify-end"
        >
          <motion.div
            animate={shouldReduceMotion ? undefined : { y: [0, -7, 0] }}
            transition={{ duration: 7.5, repeat: Infinity, ease: 'easeInOut' }}
            className="relative w-full max-w-[330px] sm:max-w-[375px] lg:max-w-[390px] xl:max-w-[420px]"
          >
            {/* Soft warm ambient gradient lighting behind portrait */}
            <motion.div
              aria-hidden="true"
              style={{
                x: enableParallax ? bgDriftX : 0,
                y: enableParallax ? bgDriftY : 0,
              }}
              animate={shouldReduceMotion ? undefined : { opacity: [0.7, 0.95, 0.7], scale: [0.98, 1.04, 0.98] }}
              transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
              className="pointer-events-none absolute -inset-8 rounded-[3rem] bg-gradient-to-tr from-terracotta/22 via-dusty-rose/38 to-cream/75 blur-3xl"
            />

            {/* Layer 1 — Offset Dusty Rose architectural slab */}
            <motion.div
              aria-hidden="true"
              style={{
                x: enableParallax ? backMatX : 0,
                y: enableParallax ? backMatY : 0,
              }}
              initial={{ opacity: 0, x: 20, y: 20 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ duration: 1.0, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="absolute -right-4 -bottom-4 h-[86%] w-[86%] rounded-[1.9rem] bg-gradient-to-br from-dusty-rose/75 via-blush-surface/85 to-terracotta/20 shadow-[var(--shadow-soft)] sm:-right-5 sm:-bottom-5"
            />

            {/* Layer 2 — Upper-left delicate hairline frame card */}
            <motion.div
              aria-hidden="true"
              animate={shouldReduceMotion ? undefined : { y: [0, -9, 0], x: [0, -3, 0] }}
              transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -top-4 -left-4 h-28 w-28 rounded-2xl border border-terracotta/40 bg-cream/65 backdrop-blur-xs sm:-top-5 sm:-left-5 sm:h-32 sm:w-32"
            />

            {/* Layer 3 — Floating translucent terracotta sphere */}
            <motion.div
              aria-hidden="true"
              animate={shouldReduceMotion ? undefined : { y: [0, 12, 0], x: [0, -6, 0] }}
              transition={{ duration: 10.5, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute top-12 -right-7 hidden h-16 w-16 rounded-full border border-white/50 bg-gradient-to-br from-terracotta/25 to-dusty-rose/40 backdrop-blur-[2px] sm:block"
            />

            {/* Layer 4 — Delicate translucent pill sparkle badge */}
            <motion.div
              aria-hidden="true"
              animate={shouldReduceMotion ? undefined : { y: [0, -6, 0] }}
              transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute top-1/2 -left-5 z-20 hidden h-10 w-10 items-center justify-center rounded-full border border-white/75 bg-cream/85 shadow-sm backdrop-blur-md sm:flex"
            >
              <span className="h-2.5 w-2.5 rounded-full bg-burgundy/80" />
            </motion.div>

            {/* Layer 5 — Small burgundy accent bead */}
            <motion.div
              aria-hidden="true"
              animate={shouldReduceMotion ? undefined : { scale: [1, 1.18, 1] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -left-2 bottom-16 z-20 h-4 w-4 rounded-full border-2 border-cream bg-burgundy shadow-sm"
            />

            {/* Main Layered Portrait Frame with smooth mouse parallax + reveal */}
            <motion.div
              style={{
                x: enableParallax ? portraitParallaxX : 0,
                y: enableParallax ? portraitParallaxY : 0,
              }}
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.05, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
              className="portrait-animated-border group relative z-10 rounded-[1.95rem] p-[2px] shadow-[var(--shadow-editorial)]"
            >
              {/* Crisp white editorial mat */}
              <div className="rounded-[calc(1.95rem-2px)] bg-white p-2.5 sm:p-3.5">
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[calc(1.95rem-12px)] border border-hairline bg-warm-beige">
                  {profile.profileImageUrl ? (
                    <>
                      <motion.img
                        src={profile.profileImageUrl}
                        alt={profile.fullName}
                        initial={{ scale: 1.09, opacity: 0.85 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 1.25, ease: [0.22, 1, 0.36, 1] }}
                        className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      />
                      {/* Gentle warm editorial sheen sweeping across on hover */}
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-tr from-transparent via-cream/25 to-transparent transition-transform duration-1000 ease-out group-hover:translate-x-full"
                      />
                    </>
                  ) : (
                    <div
                      role="img"
                      aria-label={`Portrait photograph placeholder for ${profile.fullName}`}
                      className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-cream via-warm-beige to-dusty-rose/45 px-7 text-center"
                    >
                      <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full border border-terracotta/35 bg-white/90 text-burgundy shadow-[var(--shadow-soft)]">
                        <Camera className="h-6 w-6" strokeWidth={1.5} />
                      </div>
                      <p className="font-sans text-[10px] font-semibold tracking-[0.26em] uppercase text-muted-red">
                        Portrait Placeholder
                      </p>
                      <p className="mt-2 font-display text-2xl font-medium tracking-tight text-charcoal sm:text-[26px]">
                        Your Photograph
                      </p>
                      <p className="mt-2 max-w-[220px] font-sans text-xs leading-relaxed text-charcoal-soft">
                        Add your image at{' '}
                        <code className="bg-white/80 px-1.5 py-0.5 text-[11px] text-burgundy">
                          public/profile.jpg
                        </code>
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>

            {/* Minimal editorial caption bar beneath frame */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.78, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-20 mt-4 flex items-center justify-between px-1 text-[10px] font-medium tracking-[0.22em] uppercase text-charcoal-muted"
            >
              <span>Portrait</span>
              <span className="text-muted-red">{profile.leadership}</span>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom minimal editorial footer bar */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.95, duration: 0.7 }}
        className="relative z-10 mx-auto mt-10 flex w-full max-w-[1320px] items-center justify-between border-t border-hairline px-6 pt-5 sm:px-10 lg:mt-6 lg:px-14"
      >
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-sans text-[11px] tracking-[0.18em] uppercase text-charcoal-muted">
          <span>{profile.education}</span>
          <span className="hidden text-terracotta sm:inline">•</span>
          <span className="hidden sm:inline">CGPA {profile.cgpa}</span>
          <span className="hidden text-terracotta md:inline">•</span>
          <span className="hidden md:inline">{profile.collegeShort}</span>
        </div>

        <button
          type="button"
          onClick={() => scrollTo('about')}
          className="group flex cursor-pointer items-center gap-2.5 font-sans text-[11px] font-medium tracking-[0.2em] uppercase text-charcoal-soft transition-colors hover:text-burgundy"
        >
          <span>Scroll</span>
          <motion.span
            animate={shouldReduceMotion ? undefined : { y: [0, 4, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            className="flex h-6 w-6 items-center justify-center rounded-full border border-hairline-strong bg-white/55 transition-colors group-hover:border-terracotta group-hover:bg-white"
          >
            <ArrowDown className="h-3 w-3" />
          </motion.span>
        </button>
      </motion.div>

      {/* Non-intrusive toast when Resume PDF isn't attached yet */}
      <AnimatePresence>
        {showResumeNotice && (
          <motion.div
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="fixed right-6 bottom-6 z-50 flex max-w-sm items-start gap-3.5 border border-terracotta/40 bg-cream/97 p-4 shadow-[var(--shadow-editorial)] backdrop-blur-xl"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center bg-dusty-rose/65 text-burgundy">
              <FileClock className="h-4 w-4" />
            </span>
            <div className="text-left">
              <p className="font-display text-sm font-semibold text-charcoal">
                Resume PDF Ready to Connect
              </p>
              <p className="mt-1 font-sans text-xs leading-relaxed text-charcoal-soft">
                Place your actual resume PDF at{' '}
                <code className="bg-warm-beige px-1.5 py-0.5 text-[11px] text-burgundy">
                  public/resume.pdf
                </code>{' '}
                and set{' '}
                <code className="bg-warm-beige px-1.5 py-0.5 text-[11px] text-burgundy">
                  resumeUrl
                </code>{' '}
                in{' '}
                <code className="bg-warm-beige px-1.5 py-0.5 text-[11px] text-burgundy">
                  defaultPortfolioData.js
                </code>
                .
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowResumeNotice(false)}
              aria-label="Dismiss notification"
              className="cursor-pointer p-1 text-charcoal-muted transition-colors hover:bg-warm-beige hover:text-charcoal"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
