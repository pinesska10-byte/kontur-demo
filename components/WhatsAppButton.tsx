import { WhatsAppIcon } from "./icons";

type WhatsAppButtonProps = {
  href: string;
  children: React.ReactNode;
  size?: "sm" | "lg";
  variant?: "solid" | "outline";
  className?: string;
};

export function WhatsAppButton({
  href,
  children,
  size = "sm",
  variant = "solid",
  className = "",
}: WhatsAppButtonProps) {
  const sizeClasses = size === "lg" ? "px-7 py-4 text-base" : "px-4 py-2.5 text-sm";

  const variantClasses =
    variant === "solid"
      ? "bg-[#25D366] text-white hover:bg-[#20bd5a] shadow-sm shadow-[#25D366]/30"
      : "border border-melina-300 text-melina-700 hover:bg-melina-50";

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-colors active:scale-[0.98] ${sizeClasses} ${variantClasses} ${className}`}
    >
      <WhatsAppIcon className={size === "lg" ? "h-5 w-5" : "h-4 w-4"} />
      {children}
    </a>
  );
}
