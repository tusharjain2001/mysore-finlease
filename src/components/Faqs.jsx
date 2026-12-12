import { Phone } from 'lucide-react'
import { telHref, whatsappHref } from '../config/site'
import { FAQS } from '../data/content'
import { Button } from './ui/Button'
import { Reveal } from './ui/Reveal'
import { Eyebrow, Section, SectionLead, SectionTitle } from './ui/Section'

function FaqItem({ q, a, defaultOpen }) {
  return (
    <details
      open={defaultOpen}
      className="group rounded-2xl border border-line bg-white transition-[border-color,box-shadow] duration-200 open:border-brand-deep/35 open:shadow-card"
    >
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-2xl px-[22px] py-5 text-[1.0625rem] leading-[1.4] font-bold focus-visible:outline-offset-[-3px]">
        {q}
        <span
          aria-hidden="true"
          className="relative size-8 shrink-0 rounded-full bg-brand-tint transition-colors duration-200 group-open:bg-ink before:absolute before:top-1/2 before:left-1/2 before:h-0.5 before:w-3 before:-translate-x-1/2 before:-translate-y-1/2 before:rounded-full before:bg-brand-deep group-open:before:bg-brand after:absolute after:top-1/2 after:left-1/2 after:h-0.5 after:w-3 after:-translate-x-1/2 after:-translate-y-1/2 after:rotate-90 after:rounded-full after:bg-brand-deep after:transition-transform after:duration-300 after:ease-out-expo group-open:after:rotate-0 group-open:after:bg-brand"
        />
      </summary>
      <div className="max-w-[42rem] px-[22px] pb-[22px] text-muted">
        <p>{a}</p>
      </div>
    </details>
  )
}

export default function Faqs() {
  return (
    <Section id="faqs" tone="paper">
      <div className="page-container grid items-start gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <Reveal className="lg:sticky lg:top-[116px]">
          <Eyebrow>FAQs</Eyebrow>
          <SectionTitle>
            Questions, <em>answered.</em>
          </SectionTitle>
          <SectionLead>Cannot find what you are looking for? Our team is happy to help.</SectionLead>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button href={telHref} variant="dark">
              <Phone aria-hidden="true" className="size-[1.15em]" />
              Call us
            </Button>
            <Button href={whatsappHref()} variant="outline" target="_blank" rel="noopener">
              WhatsApp
            </Button>
          </div>
        </Reveal>

        <Reveal delay={100} className="grid gap-3">
          {FAQS.map((item, i) => (
            <FaqItem key={item.q} q={item.q} a={item.a} defaultOpen={i === 0} />
          ))}
        </Reveal>
      </div>
    </Section>
  )
}
