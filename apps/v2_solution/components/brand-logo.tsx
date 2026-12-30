import Image from "next/image";

// The supplied logo is the brand authority: keep its ratio (632 x 255), do not redraw it.
export function BrandLogo({ className, priority = false }: { className?: string; priority?: boolean }) {
  return (
    <Image
      src="/brand/raffora-logo.webp"
      alt="Raffora"
      width={632}
      height={255}
      priority={priority}
      sizes="150px"
      className={className ?? "brand-logo"}
    />
  );
}
