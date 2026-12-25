import { Mail, Phone } from 'lucide-react'
import { SECTIONS } from '../data/portfolioData'
import { usePortfolio } from '../context/PortfolioContext'
import { SocialIcon } from './SocialIcons'

export default function Footer() {
  const { profile, contact, appearance, socialLinks } = usePortfolio()
  const enabledSocials = socialLinks.filter((s) => s.enabled !== false && s.url)
  const telHref = `tel:${(contact.phone || '').replace(/\s+/g, '')}`

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <footer className="border-t border-cream/10 bg-charcoal text-cream">
      <div className="mx-auto flex w-full max-w-[1320px] flex-col gap-8 px-6 py-12 sm:px-10 lg:flex-row lg:items-center lg:justify-between lg:px-14">
        {/* Brand mark */}
        <div className="flex items-center gap-3.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-sm border border-cream/30 font-display text-sm font-semibold tracking-wider text-cream">
            {profile.monogram}
          </span>
          <div>
            <p className="font-display text-base font-medium text-cream">
              {profile.fullName}
            </p>
            <p className="font-sans text-[11px] tracking-[0.14em] uppercase text-dusty-rose/80">
              {profile.leadership} • {profile.collegeShort}
            </p>
          </div>
        </div>

        {/* Quick nav links */}
        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap gap-x-6 gap-y-2"
        >
          {SECTIONS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => {
                e.preventDefault()
                scrollTo(item.id)
              }}
              className="font-sans text-[11.5px] font-medium tracking-[0.14em] uppercase text-dusty-rose/80 transition-colors hover:text-cream"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Direct email, phone dialer & social icons */}
        <div className="flex flex-wrap items-center gap-2.5">
          <a
            href={`mailto:${contact.email}`}
            aria-label={`Email ${contact.email}`}
            title={`Email ${contact.email}`}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-cream/20 text-dusty-rose transition-colors hover:border-terracotta hover:bg-terracotta hover:text-cream"
          >
            <Mail className="h-3.5 w-3.5" />
          </a>
          <a
            href={telHref}
            aria-label={`Call ${contact.phone}`}
            title={`Call ${contact.phone}`}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-cream/20 text-dusty-rose transition-colors hover:border-terracotta hover:bg-terracotta hover:text-cream"
          >
            <Phone className="h-3.5 w-3.5" />
          </a>
          {enabledSocials.map((social) => (
            <a
              key={social.id}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Visit ${profile.fullName} on ${social.label}`}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-cream/20 text-dusty-rose transition-colors hover:border-terracotta hover:bg-terracotta hover:text-cream"
            >
              <SocialIcon id={social.id} className="h-3.5 w-3.5" />
            </a>
          ))}
        </div>
      </div>

      {/* Bottom copyright bar */}
      <div className="border-t border-cream/10 px-6 py-5 text-center sm:px-10 lg:px-14">
        <p className="font-sans text-xs tracking-[0.06em] text-dusty-rose/80">
          {appearance.footerCopyright}
        </p>
      </div>
    </footer>
  )
}
