import { useEffect, useRef, useState } from 'react'
import {
  AnimatePresence,
  motion,
  useScroll,
  useTransform,
} from 'framer-motion'
import {
  Award,
  Building2,
  Calendar,
  FileBadge2,
  Maximize2,
  X,
} from 'lucide-react'
import { usePortfolio } from '../context/PortfolioContext'

import cognifyzCert from '../assets/certificates/cognifyz-web-dev.jpg'
import saiketCert from '../assets/certificates/saiket-ml.jpg'
import csiPresidentCert from '../assets/certificates/csi-kare-president.jpg'

const EXPERIENCES = [
  {
    id: 'csi-kare-president',
    category: 'Leadership Appointment',
    title: 'President',
    organization: 'CSI KARE Student Branch',
    subOrganization: 'Computer Society of India • Kalasalingam Academy of Research and Education',
    period: 'Academic Year 2026–2027',
    issuedDate: 'Appointed 23 July 2026',
    referenceLabel: 'Ref No.',
    referenceValue: 'CSI-KARE-ORD-2026-0861',
    signatory: 'Dr. P. Pandiselvam, Faculty Incharge',
    description:
      'Appointed as President of the Computer Society of India (CSI) Student Branch at Kalasalingam Academy of Research and Education based on active performance and contributions to branch activities. Responsible for coordinating technical events, student workshops, and supporting branch initiatives and leadership activities.',
    highlights: [
      'Leadership',
      'Technical Events',
      'Student Workshops',
      'Branch Initiatives',
    ],
    image: csiPresidentCert,
    imageAlt:
      'Official Appointment Order appointing Cherukuri Kedhar Naidu as President of CSI KARE Student Branch for academic year 2026-2027',
  },
  {
    id: 'saiket-ml-intern',
    category: 'Internship Completion Certificate',
    title: 'Machine Learning Intern',
    organization: 'SaiKet Systems',
    subOrganization: 'Innovate. Elevate. Excel.',
    period: '19 Jul 2026 – 19 Aug 2026 (1 Month)',
    issuedDate: 'Issued 19 August 2026',
    referenceLabel: 'Intern ID',
    referenceValue: 'SKS/A2/C147542',
    signatory: null,
    description:
      'Completed a one-month Machine Learning Internship with SaiKet Systems. The completion certificate recognizes dedication, sincerity, a strong desire to learn, Machine Learning skills, effective communication abilities, and attention to detail while approaching assignments and challenges with enthusiasm.',
    highlights: [
      'Machine Learning',
      'Communication',
      'Attention to Detail',
    ],
    image: saiketCert,
    imageAlt:
      'SaiKet Systems Internship Completion Certificate for Cherukuri Kedhar Naidu as Machine Learning Intern from 19/07/2026 to 19/08/2026',
  },
  {
    id: 'cognifyz-web-intern',
    category: 'Internship Completion Certificate',
    title: 'Web Development Intern',
    organization: 'Cognifyz IT Solutions Pvt. Ltd.',
    subOrganization: 'Where Data Meets Intelligence',
    period: '27 Jun 2026 – 27 Jul 2026 (1 Month)',
    issuedDate: 'Issued 30 July 2026',
    referenceLabel: 'Intern ID',
    referenceValue: 'CTI/A1/C384377',
    signatory: null,
    description:
      'Completed a one-month Web Development Internship with Cognifyz IT Solutions Pvt. Ltd. The completion certificate recognizes dedication, sincerity, a strong desire to learn, coordination skills, effective communication abilities, and attention to detail while working on assignments in Web Development.',
    highlights: [
      'Web Development',
      'Coordination',
      'Communication',
      'Attention to Detail',
    ],
    image: cognifyzCert,
    imageAlt:
      'Cognifyz IT Solutions Internship Completion Certificate for Cherukuri Kedhar Naidu as Web Development Intern from 27/06/2026 to 27/07/2026',
  },
]

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
  },
}

const stagger = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.06 },
  },
}

export default function Experience() {
  const { experiences } = usePortfolio()
  const sectionRef = useRef(null)
  const [activeCertificate, setActiveCertificate] = useState(null)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  const ringY = useTransform(scrollYProgress, [0, 1], [48, -48])

  useEffect(() => {
    if (!activeCertificate) return

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setActiveCertificate(null)
      }
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [activeCertificate])

  return (
    <section
      ref={sectionRef}
      id="experience"
      aria-label="Experience and Internships"
      className="section-canvas-blush relative min-h-[100svh] w-full snap-start overflow-hidden border-t border-hairline py-24 sm:py-28 lg:py-32"
    >
      {/* Fine tactile paper grain */}
      <div aria-hidden="true" className="paper-grain-overlay pointer-events-none absolute inset-0" />

      {/* Subtle organic blush glow */}
      <div
        aria-hidden="true"
        className="organic-blob pointer-events-none absolute bottom-16 right-8 h-80 w-80 bg-dusty-rose/35 blur-[78px]"
      />
      {/* Subtle architectural scroll ring */}
      <motion.div
        aria-hidden="true"
        style={{ y: ringY }}
        className="pointer-events-none absolute -top-24 -right-24 h-[26rem] w-[26rem] rounded-full border border-burgundy/[0.07] sm:h-[34rem] sm:w-[34rem]"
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
                Credentials &amp; Leadership
              </span>
            </motion.div>

            <motion.h2
              variants={fadeUp}
              className="font-display text-[2.35rem] leading-[1.08] font-medium tracking-[-0.02em] text-charcoal sm:text-[3.2rem] lg:text-[3.6rem]"
            >
              Experience &amp;{' '}
              <span className="italic font-medium text-burgundy">Internships</span>
            </motion.h2>
          </div>

          <motion.p
            variants={fadeUp}
            className="max-w-md font-sans text-[15px] leading-[1.72] text-charcoal-soft lg:text-right"
          >
            Verified internship certificates and official student leadership
            appointments. Select any certificate to view it at full size.
          </motion.p>
        </motion.div>

        {/* Alternating Two-Column Editorial Timeline */}
        <div className="relative mt-16 lg:mt-20">
          {/* Center vertical hairline spine on desktop */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-4 bottom-4 left-1/2 hidden w-px -translate-x-1/2 bg-gradient-to-b from-terracotta/45 via-burgundy/25 to-terracotta/30 lg:block"
          />

          <div className="space-y-14 sm:space-y-16 lg:space-y-24">
            {experiences.map((item, idx) => {
              const imageUrl = item.image_url ?? item.image
              const subOrg = item.sub_organization ?? item.subOrganization
              const issuedDate = item.issued_date ?? item.issuedDate
              const refLabel = item.reference_label ?? item.referenceLabel
              const refValue = item.reference_value ?? item.referenceValue
              const imageAlt = item.image_alt ?? item.imageAlt ?? `${item.title} certificate`
              const imageOnLeft = idx % 2 === 1
              const isLeadership = item.is_leadership ?? item.id === 'csi-kare-president'

              return (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.18 }}
                  transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                  className="relative grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12"
                >
                  {/* Desktop center timeline node */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-1/2 left-1/2 z-20 hidden h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-cream bg-burgundy shadow-sm lg:block"
                  />

                  {/* Details / Description Column */}
                  <div
                    className={`order-2 lg:col-span-6 ${
                      imageOnLeft ? 'lg:order-2 lg:pl-8' : 'lg:order-1 lg:pr-8'
                    }`}
                  >
                    <div className="relative overflow-hidden rounded-2xl border border-hairline bg-white/95 p-7 shadow-[var(--shadow-editorial)] backdrop-blur-xs sm:p-9">
                      {/* Top accent strip */}
                      <span
                        aria-hidden="true"
                        className={`absolute inset-x-0 top-0 h-[3px] ${
                          isLeadership
                            ? 'bg-gradient-to-r from-burgundy via-muted-red to-terracotta'
                            : 'bg-gradient-to-r from-terracotta to-muted-red'
                        }`}
                      />

                      {/* Category pill */}
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1 font-sans text-[10.5px] font-semibold tracking-[0.18em] uppercase ${
                            isLeadership
                              ? 'border-burgundy/25 bg-burgundy/8 text-burgundy'
                              : 'border-terracotta/30 bg-cream text-muted-red'
                          }`}
                        >
                          {isLeadership ? (
                            <Award className="h-3.5 w-3.5" strokeWidth={1.7} />
                          ) : (
                            <FileBadge2 className="h-3.5 w-3.5" strokeWidth={1.7} />
                          )}
                          {item.category}
                        </span>
                      </div>

                      {/* Role Title & Organization */}
                      <h3 className="mt-4 font-display text-2xl leading-[1.14] font-semibold tracking-[-0.015em] text-charcoal sm:text-[1.95rem]">
                        {item.title}
                      </h3>

                      <div className="mt-2 flex items-start gap-2 text-burgundy">
                        <Building2
                          className="mt-0.5 h-4 w-4 shrink-0 text-terracotta"
                          strokeWidth={1.7}
                        />
                        <div>
                          <p className="font-sans text-[15px] font-semibold leading-snug">
                            {item.organization}
                          </p>
                          <p className="mt-0.5 font-sans text-xs text-charcoal-muted">
                            {subOrg}
                          </p>
                        </div>
                      </div>

                      {/* Date / Duration metadata strip */}
                      <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 border-y border-hairline py-3.5 font-sans text-[13px] text-charcoal-soft">
                        <span className="inline-flex items-center gap-2 font-medium text-charcoal">
                          <Calendar className="h-3.5 w-3.5 text-terracotta" />
                          {item.period}
                        </span>
                        <span className="text-charcoal-muted">
                          {issuedDate}
                        </span>
                      </div>

                      {/* Certificate-grounded Description */}
                      <p className="mt-5 font-sans text-[14.5px] leading-[1.78] text-charcoal-soft sm:text-[15px]">
                        {item.description}
                      </p>

                      {/* Reference ID & optional Signatory */}
                      {(refValue || item.signatory) && (
                        <dl className="mt-5 grid grid-cols-1 gap-3 rounded-xl border border-hairline bg-cream/75 px-4 py-3 sm:grid-cols-2">
                          {refValue && (
                            <div>
                              <dt className="font-sans text-[10px] font-semibold tracking-[0.2em] uppercase text-charcoal-muted">
                                {refLabel}
                              </dt>
                              <dd className="mt-0.5 font-sans text-xs font-semibold text-charcoal">
                                {refValue}
                              </dd>
                            </div>
                          )}
                          {item.signatory && (
                            <div>
                              <dt className="font-sans text-[10px] font-semibold tracking-[0.2em] uppercase text-charcoal-muted">
                                Authorized By
                              </dt>
                              <dd className="mt-0.5 font-sans text-xs font-medium text-charcoal">
                                {item.signatory}
                              </dd>
                            </div>
                          )}
                        </dl>
                      )}

                      {/* Supported Skills / Attributes from certificate */}
                      <div className="mt-6 flex flex-wrap gap-2">
                        {(item.highlights || []).map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full border border-terracotta/25 bg-warm-beige/85 px-3.5 py-1 font-sans text-[11.5px] font-medium text-burgundy"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Actual Clickable Certificate Image Column */}
                  <div
                    className={`order-1 lg:col-span-6 ${
                      imageOnLeft ? 'lg:order-1 lg:pr-8' : 'lg:order-2 lg:pl-8'
                    }`}
                  >
                    {imageUrl && (
                    <motion.button
                      type="button"
                      onClick={() =>
                        setActiveCertificate({
                          ...item,
                          image: imageUrl,
                          imageAlt,
                          referenceLabel: refLabel,
                          referenceValue: refValue,
                        })
                      }
                      whileHover={{ y: -4 }}
                      whileTap={{ scale: 0.99 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      aria-label={`View larger certificate for ${item.title} at ${item.organization}`}
                      className="group relative mx-auto block w-full max-w-[250px] cursor-pointer text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-terracotta focus-visible:ring-offset-4 sm:max-w-[275px]"
                    >
                      {/* Architectural soft backing frame */}
                      <div
                        aria-hidden="true"
                        className={`absolute -bottom-2.5 h-full w-full rounded-xl bg-dusty-rose/60 transition-transform duration-300 group-hover:translate-x-1 group-hover:translate-y-1 ${
                          imageOnLeft ? '-left-2.5' : '-right-2.5'
                        }`}
                      />

                      {/* White gallery mat frame holding the real certificate */}
                      <div className="relative z-10 overflow-hidden rounded-xl border border-hairline-strong bg-white p-2 shadow-[var(--shadow-editorial)]">
                        <div className="relative overflow-hidden rounded-lg bg-warm-beige">
                          <img
                            src={imageUrl}
                            alt={imageAlt}
                            loading="lazy"
                            className="h-auto w-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                          />

                          {/* Subtle hover zoom cue */}
                          <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-charcoal/0 transition-colors duration-300 group-hover:bg-charcoal/28">
                            <span className="inline-flex translate-y-2 items-center gap-1.5 rounded-full bg-cream/95 px-3 py-1.5 font-sans text-[10px] font-semibold tracking-[0.14em] uppercase text-charcoal opacity-0 shadow-md transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                              <Maximize2 className="h-3 w-3 text-terracotta" />
                              View
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center justify-between px-1 pt-2 pb-0.5 font-sans text-[9.5px] font-medium tracking-[0.14em] uppercase text-charcoal-muted">
                          <span className="truncate pr-2">{item.organization}</span>
                          <span className="inline-flex shrink-0 items-center gap-1 text-muted-red">
                            <Maximize2 className="h-2.5 w-2.5" />
                            Enlarge
                          </span>
                        </div>
                      </div>
                    </motion.button>
                    )}
                  </div>
                </motion.article>
              )
            })}
          </div>
        </div>
      </div>

      {/* Full-Size Certificate Lightbox Modal */}
      <AnimatePresence>
        {activeCertificate && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${activeCertificate.title} certificate preview`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24 }}
            onClick={() => setActiveCertificate(null)}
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
              {/* Modal Header */}
              <div className="flex items-center justify-between border-b border-hairline bg-white px-5 py-3.5 sm:px-6">
                <div className="min-w-0 pr-4">
                  <p className="font-sans text-[10px] font-semibold tracking-[0.22em] uppercase text-muted-red">
                    {activeCertificate.category}
                  </p>
                  <h4 className="truncate font-display text-lg font-semibold text-charcoal sm:text-xl">
                    {activeCertificate.title} — {activeCertificate.organization}
                  </h4>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveCertificate(null)}
                  aria-label="Close certificate preview"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-hairline-strong bg-cream text-charcoal transition-colors hover:border-terracotta hover:bg-burgundy hover:text-cream cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Certificate Scrollable Body */}
              <div className="flex-1 overflow-auto bg-warm-beige/80 p-4 sm:p-6">
                <img
                  src={activeCertificate.image}
                  alt={activeCertificate.imageAlt}
                  className="mx-auto max-h-[72svh] w-auto rounded-lg border border-hairline bg-white shadow-lg"
                />
              </div>

              {/* Modal Footer Metadata */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-hairline bg-white px-5 py-3 font-sans text-xs text-charcoal-soft sm:px-6">
                <span>{activeCertificate.period}</span>
                <span className="font-medium text-burgundy">
                  {activeCertificate.referenceLabel}: {activeCertificate.referenceValue}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
