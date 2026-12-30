import Image from "next/image";
import { Users } from "lucide-react";
import { trustedOrganisations } from "@/lib/navigation";

// Logo carousel. It scrolls continuously and pauses on hover or focus. The animated copies are hidden from assistive
// technology; the three organisations are listed as text for screen readers instead.
function LogoHalf() {
  return (
    <div className="logo-marquee__half" aria-hidden="true">
      {[0, 1, 2].map((repeat) => (
        <div className="logo-marquee__group" key={repeat}>
          {trustedOrganisations.map((org) => (
            <div className="logo-marquee__item" key={`${repeat}-${org.name}`}>
              <Image
                src={org.src}
                alt=""
                width={org.width}
                height={org.height}
                sizes="240px"
              />
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

export function TrustedLogos() {
  return (
    <section className="trusted" aria-labelledby="trusted-title">
      <div className="container">
        <p id="trusted-title" className="trusted__label">
          <Users aria-hidden="true" className="icon" strokeWidth={1.75} />
          Trusted by these organisers so far
        </p>
        <ul className="sr-only">
          {trustedOrganisations.map((org) => (
            <li key={org.name}>{org.name}</li>
          ))}
        </ul>
        <div className="logo-marquee" aria-hidden="true">
          <div className="logo-marquee__track">
            <LogoHalf />
            <LogoHalf />
          </div>
        </div>
      </div>
    </section>
  );
}
