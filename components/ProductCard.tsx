import { site, waLink, defaultOrderMessage } from "@/lib/site";
import { WhatsAppButton } from "./WhatsAppButton";
import { ProductPhoto } from "./ProductPhoto";

export function ProductCard() {
  const discount = Math.round(
    ((site.product.oldPrice - site.product.price) / site.product.oldPrice) * 100
  );

  return (
    <section id="product" className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
      <div className="grid overflow-hidden rounded-3xl border border-melina-100 bg-cream-50 shadow-xl shadow-melina-900/10 lg:grid-cols-2">
        <div className="relative flex items-center justify-center bg-melina-50 p-10 sm:p-14">
          <span className="absolute left-5 top-5 rounded-full bg-melina-600 px-3 py-1 text-xs font-bold text-cream-50">
            −{discount}%
          </span>
          <ProductPhoto className="max-w-sm" />
        </div>

        <div className="flex flex-col justify-center p-8 sm:p-12">
          <span className="text-sm font-semibold uppercase tracking-wide text-melina-600">
            {site.brand}
          </span>
          <h2 className="text-balance mt-2 text-2xl font-extrabold text-ink-900 sm:text-3xl">
            {site.product.fullName}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-ink-900/70">
            {site.product.description}
          </p>

          <div className="mt-6 flex items-baseline gap-3">
            <span className="text-3xl font-extrabold text-melina-700">
              {site.product.price.toLocaleString("ru-RU")} ₸
            </span>
            <span className="text-lg text-ink-900/40 line-through">
              {site.product.oldPrice.toLocaleString("ru-RU")} ₸
            </span>
          </div>

          <WhatsAppButton
            href={waLink(defaultOrderMessage)}
            size="lg"
            className="mt-8 w-full sm:w-fit"
          >
            Оформить заказ
          </WhatsAppButton>

          <p className="mt-4 text-xs text-ink-900/50">
            Заказ и уточнение деталей — в WhatsApp. Оплата при получении.
          </p>
        </div>
      </div>
    </section>
  );
}
