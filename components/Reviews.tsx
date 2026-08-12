import { StarIcon } from "./icons";

const reviews = [
  {
    name: "Айгерим Сатпаева",
    city: "Алматы",
    rating: 5,
    text: "Заказывала набор неделю назад, уже привыкла им пользоваться каждое утро. Скульптор ложится ровно, румяна натурального оттенка, а хайлайтер не блестит слишком сильно. За такую цену — отличное качество!",
  },
  {
    name: "Динара Ахметова",
    city: "Астана",
    rating: 5,
    text: "Давно искала стики, которыми можно быстро сделать контуринг без кучи кистей. Melina FACE — то, что нужно: пальцами растушевала за две минуты и готово. Держится весь день, проверено на работе.",
  },
  {
    name: "Жанна Тулегенова",
    city: "Шымкент",
    rating: 4,
    text: "Заказ оформила прямо в WhatsApp, ответили быстро, доставили за 3 дня. Оттенки подошли под мою кожу, единственное — хотелось бы чуть больший объём стика. В целом очень довольна покупкой.",
  },
];

export function Reviews() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
      <h2 className="text-balance text-center text-3xl font-extrabold tracking-tight text-ink-900">
        Отзывы наших клиентов
      </h2>

      <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
        {reviews.map((review) => (
          <div
            key={review.name}
            className="flex flex-col rounded-2xl border border-melina-100 bg-cream-50 p-6 shadow-sm shadow-melina-900/5"
          >
            <div className="flex gap-0.5 text-gold-500">
              {Array.from({ length: 5 }).map((_, i) => (
                <StarIcon
                  key={i}
                  className={`h-4 w-4 ${i < review.rating ? "opacity-100" : "opacity-25"}`}
                />
              ))}
            </div>

            <p className="mt-4 flex-1 text-sm leading-relaxed text-ink-900/75">
              &ldquo;{review.text}&rdquo;
            </p>

            <div className="mt-5 flex items-center gap-3 border-t border-melina-100 pt-4">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-melina-100 text-sm font-bold text-melina-700">
                {review.name.charAt(0)}
              </span>
              <div>
                <p className="text-sm font-bold text-ink-900">{review.name}</p>
                <p className="text-xs text-ink-900/50">{review.city}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
