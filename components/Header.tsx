import { site, waLink, defaultOrderMessage } from "@/lib/site";
import { WhatsAppButton } from "./WhatsAppButton";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-melina-100 bg-cream-50/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
        <a href="#top" className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-melina-600 text-sm font-bold text-cream-50">
            M
          </span>
          <span className="text-lg font-extrabold tracking-tight text-ink-900">
            {site.brand}
          </span>
        </a>

        <WhatsAppButton href={waLink(defaultOrderMessage)}>
          <span className="hidden sm:inline">Написать в WhatsApp</span>
          <span className="sm:hidden">WhatsApp</span>
        </WhatsAppButton>
      </div>
    </header>
  );
}
