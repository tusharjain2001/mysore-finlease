import { FEATURES } from '../data/content'
import { cn } from '../lib/cn'
import { Reveal } from './ui/Reveal'
import { Eyebrow, Section, SectionLead, SectionTitle } from './ui/Section'

// Hairline grid: 1 column on mobile, 2 on tablet, 3 on desktop, with dividers only between columns.
const cellClasses = (i) =>
  cn(
    'border-b border-white/10 py-8 md:py-10 lg:py-11',
    i % 2 === 1 ? 'md:border-l md:pl-8' : 'md:pr-8',
    i % 3 === 0 ? 'lg:border-l-0 lg:pl-0' : 'lg:border-l lg:pl-9',
    i % 3 === 2 ? 'lg:pr-0' : 'lg:pr-9',
  )

export default function WhyUs() {
  return (
    <Section id="why-us" tone="ink" className="overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-[10%] -bottom-[40%] aspect-square w-[60%] rounded-full glow-radial"
      />
      <div className="page-container relative">
        <Reveal className="mb-[clamp(40px,6vw,64px)] grid items-end gap-3 min-[900px]:grid-cols-[1.2fr_1fr] min-[900px]:gap-12">
          <div>
            <Eyebrow dark>Why choose Mysore Finlease</Eyebrow>
            <SectionTitle dark>
              A simpler approach <em>to borrowing.</em>
            </SectionTitle>
          </div>
          <SectionLead dark className="min-[900px]:mt-0 min-[900px]:justify-self-end">
            Borrowing during a difficult time should not feel complicated. Here is what you can expect when you come
            to us.
          </SectionLead>
        </Reveal>

        <ul className="grid border-t border-white/10 md:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature, i) => {
            const Icon = feature.icon
            return (
              <Reveal as="li" key={feature.title} delay={(i % 3) * 70} className={cellClasses(i)}>
                <Icon aria-hidden="true" className="mb-5 size-[30px] text-brand" strokeWidth={1.6} />
                <h3 className="mb-2.5 font-display text-[1.45rem] leading-[1.1] font-medium text-white">
                  {feature.title}
                </h3>
                <p className="max-w-[22rem] text-muted-dark">{feature.text}</p>
              </Reveal>
            )
          })}
        </ul>
      </div>
    </Section>
  )
}
