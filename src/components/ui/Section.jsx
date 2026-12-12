import { cn } from '../../lib/cn'

const tones = {
  paper: 'bg-paper',
  soft: 'bg-soft',
  ink: 'bg-ink text-on-dark',
}

export function Section({ id, tone = 'paper', className, children }) {
  return (
    <section id={id} className={cn('relative py-[clamp(80px,11vw,136px)]', tones[tone], className)}>
      {children}
    </section>
  )
}

export function Eyebrow({ dark = false, className, children }) {
  return (
    <p
      className={cn(
        'mb-[18px] inline-flex items-center gap-3 text-xs font-bold tracking-[0.22em] uppercase',
        'before:h-0.5 before:w-7 before:rounded-full before:bg-current',
        'max-xs:gap-2.5 max-xs:tracking-[0.16em] max-xs:before:w-5',
        dark ? 'text-brand' : 'text-brand-deep',
        className,
      )}
    >
      {children}
    </p>
  )
}

export function SectionTitle({ as: Tag = 'h2', dark = false, className, children }) {
  return (
    <Tag
      className={cn(
        'font-display text-[clamp(2rem,4.2vw,3.1rem)] leading-[1.1] font-medium tracking-[-0.02em] text-balance',
        '[&_em]:font-normal [&_em]:italic',
        dark ? 'text-white [&_em]:text-brand' : '[&_em]:text-brand-deep',
        className,
      )}
    >
      {children}
    </Tag>
  )
}

export function SectionLead({ dark = false, className, children }) {
  return (
    <p className={cn('mt-[18px] max-w-[34rem] text-lg', dark ? 'text-muted-dark' : 'text-muted', className)}>
      {children}
    </p>
  )
}
