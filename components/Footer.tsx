import { site, waLink, defaultOrderMessage } from "@/lib/site";
import { WhatsAppButton } from "./WhatsAppButton";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-melina-100 bg-melina-50/60">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-5 py-12 text-center sm:px-8">
        <div className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-melina-600 text-sm font-bold text-cream-50">
            M
          </span>
          <span className="text-lg font-extrabold tracking-tight text-ink-900">
            {site.brand}
          </span>
        </div>

        <p className="max-w-sm text-sm text-ink-900/60">
          Косметика для контуринга лица. Заказы принимаем в WhatsApp по всему Казахстану.
        </p>

        <WhatsAppButton href={waLink(defaultOrderMessage)}>
          Написать в WhatsApp
        </WhatsAppButton>

        <p className="text-xs text-ink-900/40">
          © {year} {site.brand}. Все права защищены.
        </p>
      </div>
    </footer>
  );
}
