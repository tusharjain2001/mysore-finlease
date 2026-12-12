import logo from '../assets/logo.webp'
import { SITE, telHref } from '../config/site'
import { DISCLAIMER } from '../data/content'

const QUICK_LINKS = [
  { href: '#loans', label: 'Loan services' },
  { href: '#why-us', label: 'Why choose us' },
  { href: '#process', label: 'Our process' },
  { href: '#about', label: 'About us' },
  { href: '#faqs', label: 'FAQs' },
]

const titleClasses = 'mb-3.5 text-xs font-bold tracking-[0.18em] text-white uppercase'
const linkClasses = 'transition-colors hover:text-brand'

export default function Footer() {
  return (
    <footer className="bg-ink-deep pt-[72px] pb-24 text-[0.9375rem] text-muted-dark md:pb-8">
      <div className="page-container grid gap-10 pb-12 md:grid-cols-[1.6fr_1fr_1fr]">
        <div>
          <img src={logo} alt={SITE.name} width="720" height="126" loading="lazy" className="h-10 w-auto" />
          <p className="mt-[18px] max-w-[22rem]">Financial assistance with transparency, responsibility and trust.</p>
        </div>

        <nav aria-label="Footer">
          <p className={titleClasses}>Quick links</p>
          <ul className="grid gap-2.5">
            {QUICK_LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href} className={linkClasses}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className={titleClasses}>Get in touch</p>
          <ul className="grid gap-2.5">
            <li>
              <a href={telHref} className={linkClasses}>
                {SITE.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={`mailto:${SITE.email}`} className={linkClasses}>
                {SITE.email}
              </a>
            </li>
            <li>{SITE.hoursShort}</li>
          </ul>
        </div>
      </div>

      <div className="page-container">
        <div className="grid gap-4 border-t border-white/10 pt-7 text-[0.8125rem] md:grid-cols-[1fr_auto] md:items-end md:gap-10">
          <p className="max-w-[52rem]">{DISCLAIMER}</p>
          <p>
            © {new Date().getFullYear()} {SITE.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
