import { ArrowRight } from 'lucide-react'
import { cn } from '../../lib/cn'

const base =
  'group inline-flex items-center justify-center gap-2.5 rounded-full border-[1.5px] font-bold leading-tight cursor-pointer touch-manipulation transition duration-200 active:scale-[0.98]'

const sizes = {
  sm: 'min-h-[42px] px-[18px] py-[9px] text-[0.9375rem] max-xs:min-h-10 max-xs:px-3.5 max-xs:text-sm',
  md: 'min-h-12 px-[22px] py-3 text-base',
  lg: 'min-h-14 px-7 py-[15px] text-[1.0625rem] max-xs:px-[22px] max-xs:text-base',
}

const variants = {
  primary: 'border-transparent bg-brand text-ink shadow-glow hover:bg-brand-hover',
  ghost: 'border-white/20 text-on-dark hover:border-white/50 hover:bg-white/5',
  dark: 'border-transparent bg-ink text-white hover:bg-ink-3',
  outline: 'border-ink text-ink hover:bg-ink hover:text-white',
}

export function Button({ href, variant = 'primary', size = 'md', className, children, ...rest }) {
  const classes = cn(
    base,
    sizes[size],
    variants[variant],
    'whitespace-nowrap',
    className,
  )

  if (href) {
    return (
      <a href={href} className={classes} {...rest}>
        {children}
      </a>
    )
  }

  return (
    <button className={classes} {...rest}>
      {children}
    </button>
  )
}

export function ButtonArrow() {
  return (
    <ArrowRight
      aria-hidden="true"
      className="size-[1.15em] transition-transform duration-200 ease-out-expo group-hover:translate-x-[3px]"
    />
  )
}
