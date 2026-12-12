import { SITE, whatsappHref } from '../config/site'
import { WhatsAppIcon } from './ui/WhatsAppIcon'

export default function WhatsAppFloat() {
  return (
    <a
      href={whatsappHref()}
      target="_blank"
      rel="noopener"
      aria-label={`Chat with ${SITE.shortName} on WhatsApp`}
      className="fixed right-[max(16px,env(safe-area-inset-right))] bottom-[max(16px,env(safe-area-inset-bottom))] z-40 inline-flex h-14 items-center gap-2.5 rounded-full bg-whatsapp px-4 font-extrabold text-white shadow-[0_16px_40px_-12px_rgb(37_211_102/0.6),0_4px_12px_rgb(0_0_0/0.2)] transition-transform duration-200 ease-out-expo hover:-translate-y-0.5 md:pr-[22px] md:pl-[18px]"
    >
      <WhatsAppIcon className="size-[26px]" />
      <span className="max-md:hidden">Chat with us</span>
    </a>
  )
}
