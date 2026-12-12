import { SITE } from '../config/site'
import { VALUES } from '../data/content'
import { Reveal } from './ui/Reveal'
import { Eyebrow, Section, SectionTitle } from './ui/Section'

export default function About() {
  return (
    <Section id="about" tone="soft">
      <div className="page-container grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
        <Reveal>
          <Eyebrow>About us</Eyebrow>
          <SectionTitle className="mb-6">
            Building financial confidence, <em>one step at a time.</em>
          </SectionTitle>
          <div className="max-w-[36rem] space-y-4 text-muted">
            <p>
              {SITE.name} is a lending company focused on helping individuals through important financial moments.
            </p>
            <p>
              Life can bring unexpected situations. Medical emergencies, hospital expenses, surgeries and personal
              commitments can put real pressure on individuals and families. Our aim is to bridge that gap by making
              lending more accessible, straightforward and transparent.
            </p>
          </div>
          <ul className="mt-8 flex flex-wrap gap-2.5">
            {VALUES.map((value) => (
              <li
                key={value}
                className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-4 py-2 text-[0.9375rem] font-bold before:size-2 before:rounded-full before:bg-brand"
              >
                {value}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal
          as="aside"
          delay={120}
          aria-labelledby="leader-name"
          className="relative overflow-hidden rounded-[32px] p-[clamp(28px,4vw,44px)] text-on-dark shadow-[0_40px_80px_-40px_rgb(11_13_34/0.6)] leader-gradient"
        >
          <div className="flex items-center gap-[18px]">
            <span
              aria-hidden="true"
              className="grid size-[72px] shrink-0 place-items-center rounded-full bg-linear-140 from-lime via-brand via-45% to-brand-deep font-display text-[1.6rem] font-semibold text-ink"
            >
              RA
            </span>
            <div>
              <p id="leader-name" className="font-display text-[1.6rem] leading-[1.2] font-medium text-white">
                {SITE.director}
              </p>
              <p className="mt-1 text-[0.8rem] font-bold tracking-[0.16em] text-brand uppercase">Founder &amp; Director</p>
            </div>
          </div>
          <p className="mt-6 text-muted-dark">
            {SITE.shortName} is led by {SITE.director}, whose vision is to build a customer-focused financial services
            company that puts transparency, trust and responsible lending first.
          </p>
          <div className="mt-7 rounded-2xl border border-white/10 bg-white/5 px-6 py-[22px]">
            <p className="text-[0.72rem] font-bold tracking-[0.2em] text-muted-dark uppercase">Our vision</p>
            <p className="mt-2.5 font-display text-[1.2rem] leading-normal text-white italic">
              To be a company people can approach with confidence during important moments of their lives, and a
              dependable financial partner for individuals and families.
            </p>
          </div>
        </Reveal>
      </div>
    </Section>
  )
}
