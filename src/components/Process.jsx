import { STEPS } from '../data/content'
import { cn } from '../lib/cn'
import { Button, ButtonArrow } from './ui/Button'
import { Reveal } from './ui/Reveal'
import { Eyebrow, Section, SectionTitle } from './ui/Section'

export default function Process() {
  return (
    <Section id="process" tone="paper">
      <div className="page-container">
        <Reveal className="mx-auto mb-[clamp(40px,6vw,64px)] max-w-[44rem] text-center">
          <Eyebrow>Our process</Eyebrow>
          <SectionTitle>
            Getting financial assistance, <em>made simple.</em>
          </SectionTitle>
        </Reveal>

        <ol className="grid gap-4 md:grid-cols-2 md:gap-5 lg:grid-cols-4">
          {STEPS.map((step, i) => (
            <Reveal as="li" key={step.title} delay={i * 70}>
              <div
                className={cn(
                  'relative h-full rounded-3xl border border-line bg-white p-7 shadow-card',
                  i < STEPS.length - 1 &&
                    'lg:after:absolute lg:after:top-[55px] lg:after:-right-[21px] lg:after:left-[96px] lg:after:h-0.5 lg:after:dash-line',
                )}
              >
                <span className="mb-[22px] inline-grid size-14 place-items-center rounded-full bg-ink font-display text-xl font-medium text-brand italic">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="mb-2 text-lg leading-tight font-extrabold tracking-[-0.01em]">{step.title}</h3>
                <p className="text-base text-muted">{step.text}</p>
              </div>
            </Reveal>
          ))}
        </ol>

        <Reveal className="mt-12 flex justify-center">
          <Button href="#contact" variant="dark" size="lg">
            Start with step one
            <ButtonArrow />
          </Button>
        </Reveal>
      </div>
    </Section>
  )
}
