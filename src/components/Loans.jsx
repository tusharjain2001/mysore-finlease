import { ArrowRight } from 'lucide-react'
import mark from '../assets/mark.webp'
import { whatsappHref } from '../config/site'
import { LOANS } from '../data/content'
import { cn } from '../lib/cn'
import { Reveal } from './ui/Reveal'
import { Eyebrow, Section, SectionLead, SectionTitle } from './ui/Section'

function EnquireLink({ loan, dark, className }) {
  const message = `Hello Mysore Finlease, I would like to know more about your ${loan.title.toLowerCase()}.`
  return (
    <a
      href={whatsappHref(message)}
      target="_blank"
      rel="noopener"
      className={cn(
        'group/link inline-flex items-center gap-2 self-start font-bold',
        dark ? 'text-brand' : 'text-brand-deep',
        className,
      )}
    >
      Enquire on WhatsApp
      <ArrowRight
        aria-hidden="true"
        className="size-[18px] transition-transform duration-200 ease-out-expo group-hover/link:translate-x-1"
      />
    </a>
  )
}

function FeatureLoanCard({ loan }) {
  const Icon = loan.icon
  return (
    <article className="relative flex h-full flex-col overflow-hidden rounded-3xl p-[clamp(24px,3vw,32px)] text-on-dark shadow-card feature-gradient lg:min-h-[520px]">
      <img
        src={mark}
        alt=""
        width="600"
        height="600"
        loading="lazy"
        className="pointer-events-none absolute -right-[12%] -bottom-[16%] w-[62%] opacity-12"
      />
      <span className="relative grid size-[54px] place-items-center rounded-2xl bg-brand/14 text-brand lg:mb-auto">
        <Icon aria-hidden="true" className="size-[26px]" />
      </span>
      <div className="relative mt-3.5 flex flex-col gap-3.5">
        <h3 className="mt-1.5 font-display text-[clamp(1.7rem,3vw,2.25rem)] leading-[1.1] font-semibold tracking-[-0.01em] text-white">
          {loan.title}
        </h3>
        <p className="max-w-[30rem] text-muted-dark">{loan.description}</p>
        <ul className="flex flex-wrap gap-2">
          {loan.tags.map((tag) => (
            <li key={tag} className="rounded-full border border-white/16 px-3 py-1.5 text-[0.8125rem] font-semibold">
              {tag}
            </li>
          ))}
        </ul>
        <EnquireLink loan={loan} dark className="pt-2" />
      </div>
    </article>
  )
}

function LoanCard({ loan }) {
  const Icon = loan.icon
  const wide = loan.layout === 'wide'
  return (
    <article
      className={cn(
        'flex h-full flex-col gap-3.5 rounded-3xl border border-line bg-white p-[clamp(24px,3vw,32px)] shadow-card',
        'transition duration-300 ease-out-expo hover:-translate-y-1 hover:border-brand-deep/35 hover:shadow-card-hover',
        wide && 'lg:grid lg:grid-cols-[auto_1fr_auto] lg:items-center lg:gap-6',
      )}
    >
      <span className="grid size-[54px] place-items-center rounded-2xl bg-brand-tint text-brand-deep">
        <Icon aria-hidden="true" className="size-[26px]" />
      </span>
      <div className={cn('flex flex-col gap-3.5', wide && 'lg:gap-1.5')}>
        <h3 className="mt-1.5 font-display text-[clamp(1.35rem,2vw,1.55rem)] leading-[1.1] font-semibold tracking-[-0.01em] lg:mt-0">
          {loan.title}
        </h3>
        <p className="text-muted">{loan.description}</p>
      </div>
      <EnquireLink loan={loan} className={cn('mt-auto pt-2', wide && 'lg:mt-0 lg:self-center lg:pt-0')} />
    </article>
  )
}

export default function Loans() {
  return (
    <Section id="loans" tone="paper">
      <div className="page-container">
        <Reveal className="mb-[clamp(40px,6vw,64px)] max-w-[44rem]">
          <Eyebrow>Our loan services</Eyebrow>
          <SectionTitle>
            Financial solutions designed <em>around your needs.</em>
          </SectionTitle>
          <SectionLead>
            Whether it is a hospital bill or an unexpected expense, we help you find a lending option that fits your
            situation.
          </SectionLead>
        </Reveal>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-[1.15fr_1fr_1fr]">
          {LOANS.map((loan, i) => (
            <Reveal
              key={loan.title}
              delay={i * 70}
              className={cn(
                loan.layout === 'feature' && 'md:col-span-2 lg:col-span-1 lg:row-span-2',
                loan.layout === 'wide' && 'md:col-span-2',
              )}
            >
              {loan.layout === 'feature' ? <FeatureLoanCard loan={loan} /> : <LoanCard loan={loan} />}
            </Reveal>
          ))}
        </div>

        <Reveal as="p" className="mt-7 text-center text-sm text-muted">
          All loan products, availability, eligibility criteria and approval terms are subject to the company's
          lending policies.
        </Reveal>
      </div>
    </Section>
  )
}
