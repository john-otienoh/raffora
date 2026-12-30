import { Mail, Phone } from "lucide-react";
import { contact } from "@/lib/site";

// Small screens only (see globals.css). Both controls are real tel: and mailto: links.
export function MobileContactBar() {
  return (
    <nav className="mobile-contact-bar" aria-label="Quick contact">
      <a href={`tel:${contact.phoneHref}`}>
        <Phone aria-hidden="true" strokeWidth={1.9} />
        Call
      </a>
      <a href={`mailto:${contact.email}`}>
        <Mail aria-hidden="true" strokeWidth={1.9} />
        Email
      </a>
    </nav>
  );
}
