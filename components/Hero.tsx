import { site, waLink, defaultOrderMessage } from "@/lib/site";
import { WhatsAppButton } from "./WhatsAppButton";
import { ProductPhoto } from "./ProductPhoto";
import { SparkleIcon } from "./icons";

export function Hero() {
  return (
    <section id="top" className="mx-auto max-w-6xl px-5 pt-10 pb-16 sm:px-8 sm:pt-16 sm:pb-24">
      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-melina-100 px-3 py-1 text-xs font-semibold text-melina-700">
            <SparkleIcon className="h-3.5 w-3.5" />
            Новинка от MELINA
          </span>

          <h1 className="text-balance mt-5 text-4xl font-extrabold leading-tight tracking-tight text-ink-900 sm:text-5xl">
            {site.product.fullName}
          </h1>

          <p className="text-balance mt-5 max-w-xl text-lg text-ink-900/70">
            {site.product.description}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <WhatsAppButton href={waLink(defaultOrderMessage)} size="lg">
              Оформить заказ
            </WhatsAppButton>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-extrabold text-melina-700">
                {site.product.price.toLocaleString("ru-RU")} ₸
              </span>
              <span className="text-base text-ink-900/40 line-through">
                {site.product.oldPrice.toLocaleString("ru-RU")} ₸
              </span>
            </div>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-md">
          <ProductPhoto className="shadow-xl shadow-melina-900/10" />
        </div>
      </div>
    </section>
  );
}
