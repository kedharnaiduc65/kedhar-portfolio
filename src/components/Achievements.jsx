import { useEffect, useRef, useState } from 'react'
import {
  AnimatePresence,
  motion,
  useScroll,
  useTransform,
} from 'framer-motion'
import {
  Award,
  Calendar,
  Code2,
  FileBadge2,
  ImagePlus,
  Maximize2,
  Trophy,
  Users,
  X,
} from 'lucide-react'
import { usePortfolio } from '../context/PortfolioContext'

import csiPresidentCert from '../assets/certificates/csi-kare-president.jpg'
import saiketCert from '../assets/certificates/saiket-ml.jpg'
import cognifyzCert from '../assets/certificates/cognifyz-web-dev.jpg'

const CATEGORIES = [
  { id: 'all', label: 'All' },
  { id: 'awards', label: 'Awards & Recognition' },
  { id: 'hackathons', label: 'Hackathons & Events' },
  { id: 'leadership', label: 'Leadership & Contributions' },
  { id: 'certifications', label: 'Certifications & Milestones' },
]

const CATEGORY_META = {
  awards: {
    title: 'Awards & Recognition',
    description:
      'Reserved for verified honors, prizes, and formal recognitions once details and photographs are provided.',
    icon: Trophy,
  },
  hackathons: {
    title: 'Hackathons & Technical Events',
    description:
      'Technical community involvement across student hackathons. Entries reflect involvement only and do not claim awards or rankings.',
    icon: Code2,
  },
  leadership: {
    title: 'Leadership & Contributions',
    description:
      'Official student leadership appointments and ongoing technical community coordination at KARE.',
    icon: Users,
  },
  certifications: {
    title: 'Certifications & Milestones',
    description:
      'Verified completion certificates issued by organizations for completed internships. Select any certificate to view it larger.',
    icon: FileBadge2,
  },
}

const ITEMS = [
  // 1. Awards & Recognition (placeholder — no awards supplied yet)
  {
    id: 'awards-placeholder',
    category: 'awards',
    isPlaceholder: true,
    badge: 'Pending Details',
    title: 'Awards & Recognition',
    description:
      'No award certificates, ranks, or prizes have been provided yet. Share your actual award titles, dates, organizations, and photographs to display them here.',
    placeholderHint: 'Upload award photograph or certificate',
    image: null,
  },

  // 2. Hackathons & Technical Events (involvement only — NOT awards)
  {
    id: 'create-x-hackathon',
    category: 'hackathons',
    isPlaceholder: false,
    badge: 'Technical Community Involvement',
    title: 'CREATE X Hackathon',
    organization: 'Technical Event Involvement',
    date: null,
    description:
      'Active technical community involvement associated with the CREATE X Hackathon.',
    image: null,
  },
  {
    id: 'web-x-hackathon',
    category: 'hackathons',
    isPlaceholder: false,
    badge: 'Technical Community Involvement',
    title: 'WEB X Hackathon',
    organization: 'Technical Event Involvement',
    date: null,
    description:
      'Active technical community involvement associated with the WEB X Hackathon.',
    image: null,
  },

  // 3. Leadership & Contributions
  {
    id: 'csi-kare-president-achievement',
    category: 'leadership',
    isPlaceholder: false,
    badge: 'Official Appointment',
    title: 'President — CSI KARE Student Branch',
    organization:
      'Computer Society of India • Kalasalingam Academy of Research and Education',
    date: 'Academic Year 2026–2027 • Appointed 23 July 2026',
    meta: 'Ref No.: CSI-KARE-ORD-2026-0861',
    description:
      'Officially appointed to coordinate the CSI Student Branch at KARE based on active performance and contributions, overseeing technical events, student workshops, and branch initiatives.',
    image: csiPresidentCert,
    imageAlt:
      'Official Appointment Order appointing Cherukuri Kedhar Naidu as President of CSI KARE Student Branch for academic year 2026-2027',
  },
  {
    id: 'student-community-coordination',
    category: 'leadership',
    isPlaceholder: false,
    badge: 'Community Activity',
    title: 'Student Technical Community & Event Coordination',
    organization: 'Kalasalingam Academy of Research and Education',
    date: null,
    description:
      'Active involvement in student technical community activities, coordinating teams, and supporting campus technical events.',
    image: null,
  },

  // 4. Certifications & Milestones
  {
    id: 'saiket-cert-milestone',
    category: 'certifications',
    isPlaceholder: false,
    badge: 'Completion Certificate',
    title: 'Machine Learning Internship Certificate',
    organization: 'SaiKet Systems',
    date: '19 Jul 2026 – 19 Aug 2026 • Issued 19 August 2026',
    meta: 'Intern ID: SKS/A2/C147542',
    description:
      'Verified internship completion certificate awarded by SaiKet Systems for completing a one-month internship as a Machine Learning Intern.',
    image: saiketCert,
    imageAlt:
      'SaiKet Systems Internship Completion Certificate for Cherukuri Kedhar Naidu as Machine Learning Intern',
  },
  {
    id: 'cognifyz-cert-milestone',
    category: 'certifications',
    isPlaceholder: false,
    badge: 'Completion Certificate',
    title: 'Web Development Internship Certificate',
    organization: 'Cognifyz IT Solutions Pvt. Ltd.',
    date: '27 Jun 2026 – 27 Jul 2026 • Issued 30 July 2026',
    meta: 'Intern ID: CTI/A1/C384377',
    description:
      'Verified internship completion certificate awarded by Cognifyz IT Solutions Pvt. Ltd. for completing a one-month internship as a Web Development Intern.',
    image: cognifyzCert,
    imageAlt:
      'Cognifyz IT Solutions Internship Completion Certificate for Cherukuri Kedhar Naidu as Web Development Intern',
  },
]

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.72, ease: [0.22, 1, 0.36, 1] },
  },
}

const stagger = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.04 },
  },
}

function AchievementCard({ item, onSelectImage }) {
  const imageUrl = item.image_url ?? item.image
  const imageAlt = item.image_alt ?? item.imageAlt ?? item.title
  const isPlaceholder = item.is_placeholder ?? item.isPlaceholder
  const placeholderHint = item.placeholder_hint ?? item.placeholderHint

  if (isPlaceholder) {
    return (
      <motion.article
        variants={fadeUp}
        className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-terracotta/40 bg-white/65 px-8 py-12 text-center backdrop-blur-xs sm:py-14"
      >
        <span className="mb-4 flex h-14 w-14 items-center justify-center rounded-full border border-terracotta/30 bg-cream text-burgundy shadow-2xs">
          <Trophy className="h-6 w-6" strokeWidth={1.55} />
        </span>
        <span className="inline-flex items-center rounded-full border border-terracotta/30 bg-warm-beige/80 px-3.5 py-1 font-sans text-[10px] font-semibold tracking-[0.2em] uppercase text-muted-red">
          {item.badge}
        </span>
        <h4 className="mt-4 font-display text-2xl font-medium text-charcoal">
          {item.title}
        </h4>
        <p className="mx-auto mt-2.5 max-w-lg font-sans text-sm leading-relaxed text-charcoal-soft">
          {item.description}
        </p>
        {placeholderHint && (
          <p className="mt-4 inline-flex items-center gap-2 font-sans text-[11px] font-medium tracking-[0.14em] uppercase text-charcoal-muted">
            <ImagePlus className="h-3.5 w-3.5 text-terracotta" />
            {placeholderHint}
          </p>
        )}
      </motion.article>
    )
  }

  return (
    <motion.article
      variants={fadeUp}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-hairline bg-white shadow-[var(--shadow-soft)] transition-all duration-300 hover:border-terracotta/45 hover:shadow-[var(--shadow-editorial)]"
    >
      {/* Top terracotta-to-burgundy hairline accent */}
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 z-20 h-[3px] bg-gradient-to-r from-burgundy via-muted-red to-terracotta opacity-85"
      />

      {/* Optional real clickable certificate image */}
      {imageUrl && (
        <button
          type="button"
          onClick={() => onSelectImage({ ...item, image: imageUrl, imageAlt })}
          aria-label={`View larger image for ${item.title}`}
          className="relative block h-56 w-full cursor-pointer overflow-hidden border-b border-hairline bg-warm-beige/80 p-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-terracotta focus-visible:ring-inset"
        >
          <img
            src={imageUrl}
            alt={imageAlt}
            loading="lazy"
            className="mx-auto h-full w-auto max-w-full rounded-md border border-hairline bg-white object-contain shadow-xs transition-transform duration-500 group-hover:scale-[1.03]"
          />
          <span className="pointer-events-none absolute inset-0 flex items-center justify-center bg-charcoal/0 transition-colors duration-300 group-hover:bg-charcoal/25">
            <span className="inline-flex translate-y-2 items-center gap-1.5 rounded-full bg-cream/95 px-3.5 py-1.5 font-sans text-[10.5px] font-semibold tracking-[0.16em] uppercase text-charcoal opacity-0 shadow-md transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
              <Maximize2 className="h-3 w-3 text-terracotta" />
              View Larger
            </span>
          </span>
        </button>
      )}

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <div className="flex-1">
          <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-terracotta/25 bg-cream px-3 py-1 font-sans text-[10px] font-semibold tracking-[0.18em] uppercase text-muted-red">
            <Award className="h-3 w-3" strokeWidth={1.7} />
            {item.badge}
          </span>

          <h4 className="mt-3.5 font-display text-xl leading-[1.22] font-semibold tracking-tight text-charcoal sm:text-[22px]">
            {item.title}
          </h4>

          {item.organization && (
            <p className="mt-1.5 font-sans text-[13.5px] font-medium text-burgundy">
              {item.organization}
            </p>
          )}

          {item.date && (
            <p className="mt-2.5 flex items-center gap-1.5 font-sans text-xs text-charcoal-muted">
              <Calendar className="h-3.5 w-3.5 shrink-0 text-terracotta" />
              <span>{item.date}</span>
            </p>
          )}

          <p className="mt-3.5 font-sans text-[14px] leading-[1.74] text-charcoal-soft">
            {item.description}
          </p>
        </div>

        {(item.meta || imageUrl) && (
          <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-hairline pt-4">
            {item.meta ? (
              <span className="font-sans text-[11px] font-medium text-charcoal-muted">
                {item.meta}
              </span>
            ) : (
              <span />
            )}
            {imageUrl && (
              <button
                type="button"
                onClick={() => onSelectImage({ ...item, image: imageUrl, imageAlt })}
                className="inline-flex cursor-pointer items-center gap-1 font-sans text-[10.5px] font-semibold tracking-[0.16em] uppercase text-burgundy transition-colors hover:text-terracotta"
              >
                <Maximize2 className="h-3 w-3" />
                View Image
              </button>
            )}
          </div>
        )}
      </div>
    </motion.article>
  )
}

export default function Achievements() {
  const { achievements } = usePortfolio()
  const sectionRef = useRef(null)
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [activeImage, setActiveImage] = useState(null)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  const ringY = useTransform(scrollYProgress, [0, 1], [46, -46])

  useEffect(() => {
    if (!activeImage) return

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setActiveImage(null)
      }
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [activeImage])

  const visibleCategoryKeys =
    selectedCategory === 'all'
      ? ['awards', 'hackathons', 'leadership', 'certifications']
      : [selectedCategory]

  return (
    <section
      ref={sectionRef}
      id="achievements"
      aria-label="Achievements and Recognition"
      className="section-canvas-cream relative min-h-[100svh] w-full snap-start overflow-hidden border-t border-hairline py-24 sm:py-28 lg:py-32"
    >
      {/* Fine tactile paper grain */}
      <div aria-hidden="true" className="paper-grain-overlay pointer-events-none absolute inset-0" />

      {/* Subtle organic terracotta aura */}
      <div
        aria-hidden="true"
        className="organic-blob pointer-events-none absolute top-20 left-8 h-72 w-72 bg-terracotta/10 blur-[74px]"
      />
      {/* Subtle architectural background ring */}
      <motion.div
        aria-hidden="true"
        style={{ y: ringY }}
        className="pointer-events-none absolute -bottom-24 -right-24 h-[26rem] w-[26rem] rounded-full border border-terracotta/[0.11] sm:h-[34rem] sm:w-[34rem]"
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
                Verified Highlights &amp; Community
              </span>
            </motion.div>

            <motion.h2
              variants={fadeUp}
              className="font-display text-[2.35rem] leading-[1.08] font-medium tracking-[-0.02em] text-charcoal sm:text-[3.2rem] lg:text-[3.6rem]"
            >
              Achievements &amp;{' '}
              <span className="italic font-medium text-burgundy">Recognition</span>
            </motion.h2>
          </div>

          <motion.p
            variants={fadeUp}
            className="max-w-md font-sans text-[15px] leading-[1.72] text-charcoal-soft lg:text-right"
          >
            Organised across four categories using verified certificates and
            stated community involvement. Placeholders remain clearly marked
            until additional details and photos are shared.
          </motion.p>
        </motion.div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter achievement categories"
          className="mt-10 flex flex-wrap gap-2.5 border-b border-hairline pb-6"
        >
          {CATEGORIES.map((cat) => {
            const isActive = selectedCategory === cat.id
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedCategory(cat.id)}
                className={`relative cursor-pointer rounded-full border px-4 py-2 font-sans text-xs font-semibold tracking-[0.08em] transition-colors duration-200 sm:text-[12.5px] ${
                  isActive
                    ? 'border-burgundy text-cream'
                    : 'border-hairline-strong bg-white/75 text-charcoal-soft hover:border-terracotta/50 hover:text-charcoal'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="achievementFilterPill"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-burgundy"
                  />
                )}
                <span className="relative z-10">{cat.label}</span>
              </button>
            )
          })}
        </div>

        {/* Grouped 4-Category Showcase */}
        <div className="mt-12 space-y-16 sm:space-y-20">
          <AnimatePresence mode="popLayout">
            {visibleCategoryKeys.map((catKey) => {
              const meta = CATEGORY_META[catKey]
              const Icon = meta.icon
              const categoryItems = achievements.filter((entry) => entry.category === catKey)
              const isSinglePlaceholder =
                categoryItems.length === 1 &&
                (categoryItems[0].is_placeholder ?? categoryItems[0].isPlaceholder)

              return (
                <motion.div
                  key={catKey}
                  layout
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                >
                  {/* Category Heading Bar */}
                  <div className="mb-7 flex flex-col gap-3 border-b border-hairline pb-4 sm:flex-row sm:items-end sm:justify-between">
                    <div className="flex items-start gap-3.5">
                      <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-terracotta/30 bg-white text-burgundy shadow-2xs">
                        <Icon className="h-4.5 w-4.5" strokeWidth={1.65} />
                      </span>
                      <div>
                        <h3 className="font-display text-2xl font-medium tracking-tight text-charcoal sm:text-[1.75rem]">
                          {meta.title}
                        </h3>
                        <p className="mt-1 max-w-2xl font-sans text-[13.5px] leading-relaxed text-charcoal-soft">
                          {meta.description}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Category Cards */}
                  <motion.div
                    variants={stagger}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.15 }}
                    className={
                      isSinglePlaceholder
                        ? 'grid grid-cols-1'
                        : 'grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-7'
                    }
                  >
                    {categoryItems.map((entry) => (
                      <AchievementCard
                        key={entry.id}
                        item={entry}
                        onSelectImage={setActiveImage}
                      />
                    ))}
                  </motion.div>
                </motion.div>
              )
            })}
          </AnimatePresence>
        </div>

        {/* Quiet note inviting future verified uploads */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65 }}
          className="mt-14 rounded-2xl border border-dashed border-hairline-strong bg-white/55 px-6 py-5 text-center backdrop-blur-xs"
        >
          <p className="font-sans text-xs leading-relaxed text-charcoal-muted sm:text-[13px]">
            Have more award photos, hackathon certificates, or certifications to
            add? Share the images and details anytime and they will be added
            directly into the appropriate category.
          </p>
        </motion.div>
      </div>

      {/* Full-Size Image Lightbox Modal */}
      <AnimatePresence>
        {activeImage && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${activeImage.title} preview`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24 }}
            onClick={() => setActiveImage(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-charcoal/80 p-4 backdrop-blur-md sm:p-8"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              onClick={(event) => event.stopPropagation()}
              className="relative flex max-h-[92svh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-cream/20 bg-cream shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-hairline bg-white px-5 py-3.5 sm:px-6">
                <div className="min-w-0 pr-4">
                  <p className="font-sans text-[10px] font-semibold tracking-[0.22em] uppercase text-muted-red">
                    {activeImage.badge}
                  </p>
                  <h4 className="truncate font-display text-lg font-semibold text-charcoal sm:text-xl">
                    {activeImage.title}
                  </h4>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveImage(null)}
                  aria-label="Close image preview"
                  className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-hairline-strong bg-cream text-charcoal transition-colors hover:border-terracotta hover:bg-burgundy hover:text-cream"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="flex-1 overflow-auto bg-warm-beige/80 p-4 sm:p-6">
                <img
                  src={activeImage.image}
                  alt={activeImage.imageAlt}
                  className="mx-auto max-h-[72svh] w-auto rounded-lg border border-hairline bg-white shadow-lg"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-hairline bg-white px-5 py-3 font-sans text-xs text-charcoal-soft sm:px-6">
                <span>{activeImage.organization}</span>
                {activeImage.meta && (
                  <span className="font-medium text-burgundy">
                    {activeImage.meta}
                  </span>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
