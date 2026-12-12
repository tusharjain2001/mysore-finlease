import { Check, ChevronRight, Phone } from 'lucide-react'
import { SITE, loanWhatsappHref, telHref, whatsappHref } from '../config/site'
import { HERO_TRUST, LOANS } from '../data/content'
import { Button } from './ui/Button'
import { WhatsAppIcon } from './ui/WhatsAppIcon'

function LoanShortcuts() {
  return (
    <div className="overflow-hidden rounded-2xl bg-white text-ink shadow-[0_30px_60px_-30px_rgb(0_0_0/0.65)]">
      <div className="border-b border-line px-6 pt-6 pb-5">
        <h2 className="text-lg leading-snug font-extrabold">What do you need help with?</h2>
        <p className="mt-1 text-[0.9375rem] text-muted">Choose one to chat with us on WhatsApp.</p>
      </div>
      <ul className="divide-y divide-line">
        {LOANS.map((loan) => {
          const Icon = loan.icon
          return (
            <li key={loan.title}>
              <a
                href={loanWhatsappHref(loan.title)}
                target="_blank"
                rel="noopener"
                className="group flex items-center gap-4 px-6 py-4 transition-colors duration-200 hover:bg-paper focus-visible:outline-offset-[-3px]"
              >
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-brand-tint text-brand-deep">
                  <Icon aria-hidden="true" className="size-[22px]" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block leading-snug font-bold">{loan.title}</span>
                  <span className="block text-sm text-muted">{loan.short}</span>
                </span>
                <ChevronRight
                  aria-hidden="true"
                  className="size-5 shrink-0 text-muted transition duration-200 group-hover:translate-x-0.5 group-hover:text-brand-deep"
                />
              </a>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

export default function Hero() {
  return (
    <section className="bg-ink text-on-dark">
      <div className="page-container pt-[clamp(48px,7vw,96px)] pb-[clamp(40px,5vw,64px)]">
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <div>
            <h1 className="font-display text-[clamp(2.5rem,6vw,4.25rem)] leading-[1.08] font-medium tracking-[-0.02em] text-balance text-white lg:text-[clamp(2.75rem,4.4vw,3.5rem)]">
              Financial support <br className="max-lg:hidden" />
              when you need it most.
            </h1>
            <p className="mt-6 max-w-[34rem] text-[clamp(1.0625rem,1.5vw,1.1875rem)] text-muted-dark">
              Loans for medical emergencies, surgeries and urgent personal needs, with a simple process and clear
              terms from the very first conversation.
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              <Button href={telHref} size="lg" className="max-xs:w-full">
                <Phone aria-hidden="true" className="size-[1.15em]" />
                Call us now
              </Button>
              <Button href={whatsappHref()} variant="ghost" size="lg" target="_blank" rel="noopener" className="max-xs:w-full">
                <WhatsAppIcon className="size-[1.15em]" />
                WhatsApp us
              </Button>
            </div>

            <p className="mt-5 text-[0.9375rem] text-muted-dark">
              <a href={telHref} className="font-semibold text-white transition-colors hover:text-brand">
                {SITE.phoneDisplay}
              </a>
              <span aria-hidden="true" className="mx-2">
                ·
              </span>
              {SITE.hoursShort}
            </p>
          </div>

          <LoanShortcuts />
        </div>

        <ul className="mt-14 flex flex-wrap gap-x-8 gap-y-3 border-t border-white/10 pt-6 text-[0.9375rem] text-muted-dark">
          {HERO_TRUST.map((item) => (
            <li key={item} className="inline-flex items-center gap-2">
              <Check aria-hidden="true" className="size-4 text-brand" strokeWidth={2.5} />
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
