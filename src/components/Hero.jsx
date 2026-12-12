import { Check } from 'lucide-react'
import { whatsappHref } from '../config/site'
import { HERO_TRUST } from '../data/content'
import HeroVisual from './HeroVisual'
import { Button, ButtonArrow } from './ui/Button'
import { Eyebrow } from './ui/Section'
import { WhatsAppIcon } from './ui/WhatsAppIcon'

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-ink pt-[clamp(48px,8vw,96px)] pb-[clamp(72px,10vw,120px)] text-on-dark">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 hero-gradient">
        <div className="absolute inset-0 grid-pattern" />
      </div>

      <div className="page-container relative grid items-center gap-[clamp(48px,7vw,72px)] lg:grid-cols-[1.08fr_0.92fr]">
        <div>
          <Eyebrow dark>Medical · Surgery · Personal loans</Eyebrow>
          <h1 className="font-display text-[clamp(2.6rem,7vw,4.75rem)] leading-[1.02] lg:text-[clamp(3.5rem,5.6vw,4.75rem)] font-medium tracking-[-0.02em] text-balance text-white">
            Financial support{' '}
            <em className="block font-normal text-brand italic">when you need it most.</em>
          </h1>
          <p className="mt-6 max-w-[32rem] text-[clamp(1.0625rem,1.6vw,1.2rem)] text-muted-dark">
            Loans for medical emergencies, surgeries and urgent personal needs, with a simple process and clear
            terms from the very first conversation.
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <Button href="#contact" size="lg">
              Apply for a loan
              <ButtonArrow />
            </Button>
            <Button href={whatsappHref()} variant="ghost" size="lg" target="_blank" rel="noopener">
              <WhatsAppIcon className="size-[1.15em]" />
              Talk on WhatsApp
            </Button>
          </div>

          <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-3 border-t border-white/10 pt-7 text-[0.9375rem] font-semibold">
            {HERO_TRUST.map((item) => (
              <li key={item} className="inline-flex items-center gap-2">
                <span className="grid size-5 place-items-center rounded-full bg-brand/15 text-brand">
                  <Check aria-hidden="true" className="size-3" strokeWidth={3.5} />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>

        <HeroVisual />
      </div>
    </section>
  )
}
