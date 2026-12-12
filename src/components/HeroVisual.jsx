import { Check, HeartPulse, ShieldCheck } from 'lucide-react'
import mark from '../assets/mark.webp'
import { HERO_STEPS } from '../data/content'
import { cn } from '../lib/cn'

function StepDot({ state }) {
  if (state === 'done') {
    return (
      <span className="grid size-[18px] shrink-0 place-items-center rounded-full bg-brand text-ink">
        <Check className="size-[11px]" strokeWidth={4} />
      </span>
    )
  }
  if (state === 'current') {
    return (
      <span className="size-[18px] shrink-0 animate-pulse-soft rounded-full border-[1.5px] border-brand p-[3px]">
        <span className="block size-full rounded-full bg-brand" />
      </span>
    )
  }
  return <span className="size-[18px] shrink-0 rounded-full border-[1.5px] border-white/25" />
}

export default function HeroVisual() {
  return (
    <div
      aria-hidden="true"
      className="relative mx-auto aspect-square w-full max-w-[540px] max-sm:aspect-[1/1.1] lg:max-w-none"
    >
      <div className="absolute inset-[6%_6%_10%_10%] grid place-items-center overflow-hidden rounded-[32px] border border-white/10 panel-gradient max-sm:inset-[9%_2%_16%_6%] max-sm:items-start">
        <div className="absolute inset-0 grid place-items-center">
          <span className="absolute aspect-square w-[52%] rounded-full border border-brand/15" />
          <span className="absolute aspect-square w-[76%] rounded-full border border-brand/10" />
          <span className="absolute aspect-square w-full rounded-full border border-brand/5" />
        </div>
        <img
          src={mark}
          alt=""
          width="600"
          height="600"
          className="relative w-[52%] animate-float drop-shadow-[0_24px_40px_rgb(110_211_58/0.28)] max-sm:mt-[16%] max-sm:w-[46%]"
        />
      </div>

      <div className="absolute top-0 left-0 flex max-w-[76%] animate-float-slow items-center gap-3.5 rounded-[20px] bg-white py-3.5 pr-5 pl-3.5 text-ink shadow-float max-sm:max-w-[84%] max-sm:gap-2.5 max-sm:py-2.5 max-sm:pr-3.5 max-sm:pl-2.5">
        <span className="grid size-12 shrink-0 place-items-center rounded-[14px] bg-brand-tint text-brand-deep max-sm:size-10 max-sm:rounded-xl">
          <HeartPulse className="size-6" />
        </span>
        <span>
          <span className="block text-[0.98rem] leading-[1.3] font-extrabold max-sm:text-sm">
            Medical emergency loan
          </span>
          <span className="block text-[0.8rem] text-muted max-sm:text-[0.72rem]">
            Admission · Treatment · Surgery
          </span>
        </span>
      </div>

      <div className="absolute right-0 bottom-0 w-[60%] rounded-[20px] border border-white/12 bg-[rgb(20_24_62/0.86)] px-5 pt-[18px] pb-5 text-on-dark shadow-float backdrop-blur-md max-sm:w-[74%] max-sm:px-4 max-sm:pt-3.5 max-sm:pb-4">
        <span className="mb-3 block text-[0.7rem] font-bold tracking-[0.18em] text-muted-dark uppercase">
          Your application
        </span>
        <ol className="grid gap-[9px] text-sm font-semibold max-sm:gap-[7px] max-sm:text-[0.78rem]">
          {HERO_STEPS.map((step) => (
            <li
              key={step.label}
              className={cn(
                'flex items-center gap-2.5',
                step.state === 'done' && 'text-on-dark',
                step.state === 'current' && 'text-white',
                step.state === 'todo' && 'text-on-dark/55',
              )}
            >
              <StepDot state={step.state} />
              {step.label}
            </li>
          ))}
        </ol>
        <span className="mt-4 block h-1.5 overflow-hidden rounded-full bg-white/10">
          <span className="block h-full w-[62%] rounded-full bg-linear-to-r from-brand-deep via-brand to-lime" />
        </span>
      </div>

      <div className="absolute top-[40%] right-0 inline-flex animate-float-slower items-center gap-2 rounded-full bg-brand px-4 py-2.5 text-[0.85rem] font-extrabold text-ink shadow-[0_16px_40px_-14px_rgb(110_211_58/0.7)] max-sm:hidden">
        <ShieldCheck className="size-[18px]" strokeWidth={2.2} />
        Transparent terms
      </div>
    </div>
  )
}
