import { whatsappUrl } from '@/data/siteData'
import { WhatsappIcon } from './ui/Icons'

export function WhatsAppButton() {
  return (
    <a
      href={whatsappUrl()}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with Icon Media Solutions on WhatsApp"
      className="group fixed bottom-4 right-4 z-50 flex items-center sm:bottom-6 sm:right-6"
    >
      {/* expanding tooltip */}
      <span className="pointer-events-none mr-[-28px] max-w-0 overflow-hidden whitespace-nowrap rounded-l-full bg-obsidian py-3.5 pl-0 pr-0 text-[13px] font-semibold text-white opacity-0 shadow-lg transition-all duration-500 ease-out-expo group-hover:max-w-[200px] group-hover:pl-5 group-hover:pr-9 group-hover:opacity-100 group-focus-visible:max-w-[200px] group-focus-visible:pl-5 group-focus-visible:pr-9 group-focus-visible:opacity-100">
        Chat on WhatsApp
      </span>
      <span className="relative flex h-12 w-12 items-center justify-center rounded-full bg-whatsapp text-white shadow-[0_10px_30px_rgba(37,211,102,0.45)] transition-transform duration-300 group-hover:scale-105 sm:h-14 sm:w-14">
        <span className="wa-pulse absolute inset-0 rounded-full bg-whatsapp" aria-hidden="true" />
        <WhatsappIcon className="relative h-6 w-6 sm:h-7 sm:w-7" />
      </span>
    </a>
  )
}
