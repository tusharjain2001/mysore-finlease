import { useEffect, useRef, useState } from 'react'
import { Menu, Phone, X } from 'lucide-react'
import logo from '../assets/logo.webp'
import { SITE, telHref } from '../config/site'
import { NAV_LINKS } from '../data/content'
import { cn } from '../lib/cn'
import { Button } from './ui/Button'

export default function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const toggleRef = useRef(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false)
        toggleRef.current?.focus()
      }
    }
    const desktop = window.matchMedia('(min-width: 1024px)')
    const onResize = () => setOpen(false)
    document.addEventListener('keydown', onKey)
    desktop.addEventListener('change', onResize)
    return () => {
      document.removeEventListener('keydown', onKey)
      desktop.removeEventListener('change', onResize)
    }
  }, [open])

  return (
    <header
      id="top"
      className={cn(
        'sticky top-0 z-50 border-b backdrop-blur-[14px] backdrop-saturate-150 transition-colors duration-300',
        scrolled ? 'border-white/10 bg-ink/90' : 'border-transparent bg-ink/96',
      )}
    >
      <div className="page-container flex h-[76px] items-center justify-between gap-6 max-xs:gap-3">
        <a href="#top" aria-label={`${SITE.name}, back to top`} className="shrink-0">
          <img
            src={logo}
            alt={SITE.name}
            width="720"
            height="126"
            className="h-[38px] w-auto max-xs:h-[30px] lg:h-11"
          />
        </a>

        <nav
          id="site-nav"
          aria-label="Main"
          className={cn(
            'lg:flex lg:items-center lg:gap-7',
            'max-lg:absolute max-lg:inset-x-0 max-lg:top-[76px] max-lg:flex max-lg:flex-col max-lg:gap-2',
            'max-lg:border-b max-lg:border-white/10 max-lg:bg-ink max-lg:px-[clamp(20px,5vw,40px)] max-lg:pt-3 max-lg:pb-6',
            'max-lg:shadow-[0_30px_40px_-20px_rgb(0_0_0/0.6)] max-lg:transition max-lg:duration-200 max-lg:ease-out-expo',
            open ? 'max-lg:visible max-lg:translate-y-0 max-lg:opacity-100' : 'max-lg:invisible max-lg:-translate-y-2 max-lg:opacity-0',
          )}
        >
          <ul className="lg:flex lg:gap-1">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    'block font-semibold transition-colors',
                    'lg:rounded-full lg:px-3 lg:py-2 lg:text-[0.9375rem] lg:text-muted-dark lg:hover:bg-white/5 lg:hover:text-white',
                    'max-lg:border-b max-lg:border-white/10 max-lg:px-1 max-lg:py-3.5 max-lg:text-[1.0625rem] max-lg:text-white max-lg:hover:text-brand',
                  )}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={telHref}
            className="inline-flex items-center gap-2 text-[0.9375rem] font-bold whitespace-nowrap text-white max-lg:px-1 max-lg:pt-3.5 max-lg:pb-1 lg:max-xl:hidden"
          >
            <Phone aria-hidden="true" className="size-[1.1em] text-brand" />
            {SITE.phoneDisplay}
          </a>
        </nav>

        <div className="flex items-center gap-2.5 max-xs:gap-2">
          <Button href="#contact" size="sm">
            Apply now
          </Button>
          <button
            ref={toggleRef}
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="site-nav"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="inline-grid size-[46px] cursor-pointer place-items-center rounded-full border border-white/10 text-white max-xs:size-11 lg:hidden"
          >
            {open ? <X aria-hidden="true" className="size-[22px]" /> : <Menu aria-hidden="true" className="size-[22px]" />}
          </button>
        </div>
      </div>
    </header>
  )
}
