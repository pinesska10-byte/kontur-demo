import { LayersIcon, ShieldCheckIcon, ClockIcon, TruckIcon } from "./icons";

const benefits = [
  {
    icon: LayersIcon,
    title: "3 в 1",
    description: "Хайлайтер, румяна и скульптор в одном наборе — весь контуринг под рукой.",
  },
  {
    icon: ShieldCheckIcon,
    title: "Удобный стик",
    description: "Плотная текстура в стике легко наносится и растушёвывается без кистей.",
  },
  {
    icon: ClockIcon,
    title: "Стойкость на весь день",
    description: "Формула держится до 10 часов — макияж остаётся свежим с утра до вечера.",
  },
  {
    icon: TruckIcon,
    title: "Быстрая доставка",
    description: "Оформляем заказ в WhatsApp и отправляем по всему Казахстану.",
  },
];

export function Benefits() {
  return (
    <section className="border-y border-melina-100 bg-melina-50/60">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
        <h2 className="text-balance text-center text-3xl font-extrabold tracking-tight text-ink-900">
          Почему выбирают Melina FACE
        </h2>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="rounded-2xl border border-melina-100 bg-cream-50 p-6 shadow-sm shadow-melina-900/5 transition-transform hover:-translate-y-0.5"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-melina-600 text-cream-50">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-base font-bold text-ink-900">{title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-900/65">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
