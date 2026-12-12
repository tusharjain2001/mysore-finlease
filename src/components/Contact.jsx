import { Clock, Mail, MapPin, Phone } from 'lucide-react'
import { SITE, telHref, whatsappHref } from '../config/site'
import { Button } from './ui/Button'
import { Reveal } from './ui/Reveal'
import { Eyebrow, Section, SectionLead, SectionTitle } from './ui/Section'
import { WhatsAppIcon } from './ui/WhatsAppIcon'

const CONTACT_ITEMS = [
  { icon: Phone, label: 'Phone', value: SITE.phoneDisplay, href: telHref },
  { icon: Mail, label: 'Email', value: SITE.email, href: `mailto:${SITE.email}` },
  { icon: MapPin, label: 'Office', value: SITE.address },
  { icon: Clock, label: 'Business hours', value: SITE.hours },
]

export default function Contact() {
  return (
    <Section id="contact" tone="ink" className="overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-[20%] -left-[10%] aspect-square w-[60%] rounded-full glow-radial"
      />
      <div className="page-container relative grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-[72px]">
        <Reveal>
          <Eyebrow dark>Contact us</Eyebrow>
          <SectionTitle dark>
            Need financial support? <em>Let&apos;s talk.</em>
          </SectionTitle>
          <SectionLead dark>
            Call or WhatsApp our team and we will guide you through your options, the documents needed and the
            next steps.
          </SectionLead>
          <div className="mt-9 flex flex-wrap gap-3">
            <Button href={telHref} size="lg">
              <Phone aria-hidden="true" className="size-[1.15em]" />
              Call us now
            </Button>
            <Button href={whatsappHref()} variant="ghost" size="lg" target="_blank" rel="noopener">
              <WhatsAppIcon className="size-[1.15em]" />
              WhatsApp us
            </Button>
          </div>
        </Reveal>

        <Reveal delay={120} className="rounded-[32px] bg-paper p-[clamp(24px,4vw,40px)] text-ink shadow-deep">
          <h3 className="font-display text-[1.85rem] leading-[1.1] font-medium tracking-[-0.01em]">Contact details</h3>
          <ul className="mt-4 divide-y divide-line">
            {CONTACT_ITEMS.map(({ icon: Icon, label, value, href }) => (
              <li key={label} className="flex items-start gap-4 py-[18px] last:pb-0">
                <span className="grid size-[46px] shrink-0 place-items-center rounded-[14px] bg-brand-tint text-brand-deep">
                  <Icon aria-hidden="true" className="size-[22px]" />
                </span>
                <span>
                  <span className="mb-0.5 block text-xs font-bold tracking-[0.16em] text-muted uppercase">{label}</span>
                  {href ? (
                    <a href={href} className="font-bold wrap-anywhere transition-colors hover:text-brand-deep">
                      {value}
                    </a>
                  ) : (
                    <span className="font-semibold">{value}</span>
                  )}
                </span>
              </li>
            ))}
          </ul>

          {SITE.mapEmbedUrl && (
            <div className="mt-6 aspect-[16/10] overflow-hidden rounded-2xl border border-line">
              <iframe
                title={`${SITE.shortName} office location`}
                src={SITE.mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="block size-full border-0"
              />
            </div>
          )}
        </Reveal>
      </div>
    </Section>
  )
}
