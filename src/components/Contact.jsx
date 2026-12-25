import { useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import {
  ArrowUpRight,
  Camera,
  Check,
  Copy,
  Mail,
  MessageCircle,
  Phone,
} from 'lucide-react'
import { usePortfolio } from '../context/PortfolioContext'
import { SocialIcon } from './SocialIcons'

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
    transition: { staggerChildren: 0.09, delayChildren: 0.05 },
  },
}

export default function Contact() {
  const { profile, contact, socialLinks } = usePortfolio()
  const sectionRef = useRef(null)
  const [copiedKey, setCopiedKey] = useState(null)

  const enabledSocials = socialLinks.filter((s) => s.enabled !== false && s.url)
  const hasGithubSocial = enabledSocials.some((s) => s.id === 'github')

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  const frameY = useTransform(scrollYProgress, [0, 1], [32, -28])
  const telHref = `tel:${(contact.phone || '').replace(/\s+/g, '')}`
  const mailHref = `mailto:${contact.email}?subject=${encodeURIComponent(
    `Hello ${profile.firstName} — Portfolio Inquiry`,
  )}`

  const copyValue = async (key, value) => {
    try {
      await navigator.clipboard.writeText(value)
      setCopiedKey(key)
      setTimeout(() => {
        setCopiedKey((prev) => (prev === key ? null : prev))
      }, 2200)
    } catch {
      // Clipboard blocked in some non-HTTPS contexts
    }
  }

  return (
    <section
      ref={sectionRef}
      id="contact"
      aria-label="Contact"
      className="section-canvas-beige relative flex min-h-[100svh] w-full snap-start flex-col justify-center overflow-hidden border-t border-hairline py-24 sm:py-28 lg:py-32"
    >
      {/* Fine tactile paper grain */}
      <div aria-hidden="true" className="paper-grain-overlay pointer-events-none absolute inset-0" />

      {/* Subtle organic dusty-rose aura */}
      <div
        aria-hidden="true"
        className="organic-blob pointer-events-none absolute -bottom-16 right-12 h-80 w-80 bg-dusty-rose/36 blur-[78px]"
      />
      {/* Subtle architectural background ring */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 -left-24 h-[26rem] w-[26rem] rounded-full border border-burgundy/[0.06] sm:h-[34rem] sm:w-[34rem]"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1320px] px-6 sm:px-10 lg:px-14">
        {/* Two-Column Editorial Spread: Contact Info + Portrait */}
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-16">
          {/* LEFT SIDE — Heading, Intro, Direct Email/Phone & Socials */}
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="order-2 lg:order-1 lg:col-span-7"
          >
            <motion.div variants={fadeUp} className="mb-5 flex items-center gap-4">
              <span className="h-[1.5px] w-10 bg-terracotta" aria-hidden="true" />
              <span className="font-sans text-xs font-semibold tracking-[0.26em] uppercase text-muted-red">
                {contact.eyebrow}
              </span>
            </motion.div>

            <motion.h2
              variants={fadeUp}
              className="font-display text-[2.6rem] leading-[1.06] font-medium tracking-[-0.02em] text-charcoal sm:text-[3.5rem] lg:text-[4rem]"
            >
              {contact.headingLead}{' '}
              <span className="italic font-medium text-burgundy">
                {contact.headingAccent}
              </span>
            </motion.h2>

            <motion.p
              variants={fadeUp}
              className="mt-6 max-w-xl font-sans text-[15.5px] leading-[1.78] text-charcoal-soft sm:text-[16.5px]"
            >
              {contact.intro}
            </motion.p>

            {/* Direct Email & Phone Dialer Cards */}
            <motion.div
              variants={fadeUp}
              className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-2"
            >
              {/* Email Card (opens Mail app directly + copy button) */}
              <div className="group flex flex-col justify-between gap-4 rounded-2xl border border-hairline bg-white/95 p-5 shadow-[var(--shadow-soft)] transition-all duration-300 hover:-translate-y-1 hover:border-terracotta/50 hover:shadow-[var(--shadow-editorial)]">
                <a
                  href={mailHref}
                  aria-label={`Send an email to ${contact.email}`}
                  className="flex items-start gap-3.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-terracotta rounded-lg"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-terracotta/30 bg-cream text-burgundy transition-colors group-hover:bg-burgundy group-hover:text-cream">
                    <Mail className="h-4.5 w-4.5" strokeWidth={1.7} />
                  </span>
                  <div className="min-w-0">
                    <p className="font-sans text-[10px] font-semibold tracking-[0.22em] uppercase text-muted-red">
                      Email
                    </p>
                    <p className="mt-1 truncate font-sans text-[14.5px] font-medium text-charcoal">
                      {contact.email}
                    </p>
                  </div>
                </a>

                <div className="flex items-center justify-between gap-2 border-t border-hairline pt-3">
                  <a
                    href={mailHref}
                    className="inline-flex items-center gap-1.5 font-sans text-[11px] font-semibold tracking-[0.14em] uppercase text-burgundy transition-colors hover:text-terracotta"
                  >
                    <span>Send Email</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                  <button
                    type="button"
                    onClick={() => copyValue('email', contact.email)}
                    aria-label="Copy email address"
                    className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-hairline bg-cream px-2.5 py-1 font-sans text-[10px] font-semibold tracking-[0.1em] uppercase text-charcoal-soft transition-colors hover:border-terracotta/40 hover:text-charcoal"
                  >
                    {copiedKey === 'email' ? (
                      <>
                        <Check className="h-3 w-3 text-burgundy" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Phone Card (opens Dialer directly + copy button) */}
              <div className="group flex flex-col justify-between gap-4 rounded-2xl border border-hairline bg-white/95 p-5 shadow-[var(--shadow-soft)] transition-all duration-300 hover:-translate-y-1 hover:border-terracotta/50 hover:shadow-[var(--shadow-editorial)]">
                <a
                  href={telHref}
                  aria-label={`Call ${contact.phone}`}
                  className="flex items-start gap-3.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-terracotta rounded-lg"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-terracotta/30 bg-cream text-burgundy transition-colors group-hover:bg-burgundy group-hover:text-cream">
                    <Phone className="h-4.5 w-4.5" strokeWidth={1.7} />
                  </span>
                  <div className="min-w-0">
                    <p className="font-sans text-[10px] font-semibold tracking-[0.22em] uppercase text-muted-red">
                      Phone
                    </p>
                    <p className="mt-1 font-sans text-[14.5px] font-medium text-charcoal">
                      {contact.phone}
                    </p>
                  </div>
                </a>

                <div className="flex items-center justify-between gap-2 border-t border-hairline pt-3">
                  <a
                    href={telHref}
                    className="inline-flex items-center gap-1.5 font-sans text-[11px] font-semibold tracking-[0.14em] uppercase text-burgundy transition-colors hover:text-terracotta"
                  >
                    <span>Call Now</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                  <button
                    type="button"
                    onClick={() => copyValue('phone', contact.phone)}
                    aria-label="Copy phone number"
                    className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-hairline bg-cream px-2.5 py-1 font-sans text-[10px] font-semibold tracking-[0.1em] uppercase text-charcoal-soft transition-colors hover:border-terracotta/40 hover:text-charcoal"
                  >
                    {copiedKey === 'phone' ? (
                      <>
                        <Check className="h-3 w-3 text-burgundy" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </motion.div>

            {/* Quick Action Buttons */}
            <motion.div
              variants={fadeUp}
              className="mt-6 flex flex-wrap items-center gap-3"
            >
              <a
                href={mailHref}
                className="inline-flex items-center gap-2 rounded-full bg-charcoal px-6 py-3 font-sans text-xs font-semibold tracking-[0.14em] uppercase text-cream shadow-[var(--shadow-soft)] transition-colors hover:bg-burgundy"
              >
                <Mail className="h-3.5 w-3.5" />
                <span>Email Me</span>
              </a>
              <a
                href={telHref}
                className="inline-flex items-center gap-2 rounded-full border border-charcoal/25 bg-white px-6 py-3 font-sans text-xs font-semibold tracking-[0.14em] uppercase text-charcoal transition-colors hover:border-terracotta hover:text-burgundy"
              >
                <Phone className="h-3.5 w-3.5 text-terracotta" />
                <span>Open Dialer</span>
              </a>
              {contact.whatsappUrl && (
                <a
                  href={contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-terracotta/35 bg-white px-5 py-3 font-sans text-xs font-semibold tracking-[0.14em] uppercase text-burgundy transition-colors hover:bg-burgundy hover:text-cream"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  <span>WhatsApp</span>
                </a>
              )}
            </motion.div>

            {/* Social Media Links */}
            <motion.div variants={fadeUp} className="mt-10">
              <div className="mb-4 flex items-center gap-3.5">
                <span className="font-sans text-[11px] font-semibold tracking-[0.22em] uppercase text-charcoal-muted">
                  Social Channels
                </span>
                <span className="h-px w-10 bg-hairline-strong" aria-hidden="true" />
              </div>

              <div className="flex flex-wrap items-center gap-3">
                {enabledSocials.map((social) => (
                  <motion.a
                    key={social.id}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ y: -3 }}
                    whileTap={{ scale: 0.97 }}
                    aria-label={`Connect with ${profile.fullName} on ${social.label}`}
                    className="group inline-flex items-center gap-2.5 rounded-full border border-charcoal/16 bg-white/90 px-4 py-2.5 font-sans text-xs font-semibold tracking-[0.08em] text-charcoal shadow-2xs transition-all duration-300 hover:border-terracotta hover:bg-terracotta hover:text-cream"
                  >
                    <SocialIcon id={social.id} className="h-4 w-4" />
                    <span>{social.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-60 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                  </motion.a>
                ))}

                {!hasGithubSocial && contact.githubUrl && (
                  <motion.a
                    href={contact.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ y: -3 }}
                    whileTap={{ scale: 0.97 }}
                    aria-label={`Visit ${profile.fullName} on GitHub`}
                    className="group inline-flex items-center gap-2.5 rounded-full border border-charcoal/16 bg-white/90 px-4 py-2.5 font-sans text-xs font-semibold tracking-[0.08em] text-charcoal shadow-2xs transition-all duration-300 hover:border-terracotta hover:bg-terracotta hover:text-cream"
                  >
                    <SocialIcon id="github" className="h-4 w-4" />
                    <span>GitHub</span>
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-60 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                  </motion.a>
                )}
              </div>
            </motion.div>
          </motion.div>

          {/* RIGHT SIDE — Portrait Frame */}
          <motion.div
            style={{ y: frameY }}
            className="order-1 flex items-center justify-center lg:order-2 lg:col-span-5 lg:justify-end"
          >
            <div className="relative w-full max-w-[320px] sm:max-w-[365px] lg:max-w-[390px]">
              {/* Soft Dusty Rose architectural backing */}
              <motion.div
                aria-hidden="true"
                initial={{ opacity: 0, x: 16, y: 16 }}
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                className="absolute -right-4 -bottom-4 h-[88%] w-[88%] rounded-[1.85rem] bg-dusty-rose/65"
              />

              {/* Subtle animated terracotta-rose border frame */}
              <motion.div
                initial={{ opacity: 0, scale: 1.05 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                className="portrait-animated-border relative z-10 rounded-[1.85rem] p-[2px] shadow-[var(--shadow-editorial)]"
              >
                <div className="rounded-[calc(1.85rem-2px)] bg-white p-2.5 sm:p-3">
                  <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[calc(1.85rem-10px)] bg-warm-beige">
                    {contact.contactImageUrl || profile.profileImageUrl ? (
                      <motion.img
                        src={contact.contactImageUrl || profile.profileImageUrl}
                        alt={`${profile.fullName} speaking at CSI KARE`}
                        initial={{ scale: 1.07 }}
                        whileInView={{ scale: 1 }}
                        viewport={{ once: true, amount: 0.25 }}
                        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
                        className="h-full w-full object-cover object-[center_22%]"
                      />
                    ) : (
                      <div
                        role="img"
                        aria-label={`Profile photograph placeholder for ${profile.fullName}`}
                        className="relative flex h-full w-full flex-col items-center justify-center bg-gradient-to-b from-cream via-warm-beige to-dusty-rose/45 px-7 text-center"
                      >
                        <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full border border-terracotta/35 bg-white/90 text-burgundy shadow-[var(--shadow-soft)]">
                          <Camera className="h-6 w-6" strokeWidth={1.5} />
                        </div>
                        <p className="font-sans text-[10px] font-semibold tracking-[0.26em] uppercase text-muted-red">
                          Portrait Placeholder
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>

              <p className="relative z-20 mt-4 px-1 text-right font-sans text-[10px] font-medium tracking-[0.22em] uppercase text-charcoal-muted">
                {profile.fullName}
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
