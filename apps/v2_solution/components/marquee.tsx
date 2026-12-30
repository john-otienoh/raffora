import { StarIcon } from "@/components/icons";

// Decorative ticker. The same words are available as real links elsewhere on the page,
// so the ticker is hidden from assistive technology and is static under reduced motion.
export function Marquee({ items, variant = "cobalt" }: { items: string[]; variant?: "cobalt" | "sun" }) {
  const group = (duplicate: boolean) => (
    <div className="marquee__group" aria-hidden={duplicate || undefined}>
      {items.map((item) => (
        <span className="marquee__item" key={`${duplicate ? "b" : "a"}-${item}`}>
          {item}
          <StarIcon className="marquee__star" />
        </span>
      ))}
    </div>
  );

  return (
    <div className={`marquee marquee--${variant}`} aria-hidden="true">
      <div className="marquee__track">
        {group(false)}
        {group(true)}
      </div>
    </div>
  );
}
