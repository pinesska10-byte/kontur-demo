export const WHATSAPP_NUMBER = "77027037600";

export const site = {
  brand: "MELINA",
  product: {
    name: "Melina FACE",
    sku: "A-1,3,4",
    fullName: "Melina FACE набор для контуринга A-1,3,4",
    description:
      "Набор 3в1 от MELINA — хайлайтер, румяна и скульптор в удобных стиках!",
    price: 3999,
    oldPrice: 4600,
  },
};

export function waLink(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const defaultOrderMessage = `Здравствуйте! Хочу заказать ${site.product.fullName} за ${site.product.price} тг.`;
