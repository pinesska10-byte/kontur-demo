import Image from "next/image";

export function ProductPhoto({ className = "" }: { className?: string }) {
  return (
    <div
      className={`relative aspect-square w-full overflow-hidden rounded-2xl bg-cream-50 ${className}`}
    >
      <Image
        src="/product.jpg"
        alt="Melina FACE — набор для контуринга 3в1: хайлайтер, румяна и скульптор в стиках"
        fill
        priority
        sizes="(min-width: 1024px) 480px, 90vw"
        className="object-contain p-4"
      />
    </div>
  );
}
