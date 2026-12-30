import type { Metadata, Viewport } from "next";
import "@fontsource-variable/archivo/wdth.css";
import "@fontsource-variable/inter";
import "./globals.css";
import "./pages.css";
import { JsonLd } from "@/components/json-ld";
import { MobileContactBar } from "@/components/mobile-contact-bar";
import { RevealObserver } from "@/components/reveal-observer";
import { ScrollTop } from "@/components/scroll-top";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { SmoothScroll } from "@/components/smooth-scroll";
import { productMenu, solutionMenu } from "@/lib/navigation";
import { organizationJsonLd, siteOrigin, websiteJsonLd } from "@/lib/seo";
import { searchIndex } from "@/lib/search";
import { themeScript } from "@/lib/theme";

export const metadata: Metadata = {
  metadataBase: new URL(siteOrigin),
  title: {
    default: "Raffora | People. Moments. Possibilities.",
    template: "%s | Raffora"
  },
  description:
    "Raffora is an all-in-one event technology platform for event management, ticketing and registration, fundraising, auctions, raffles and prize draws, and audience engagement.",
  applicationName: "Raffora",
  icons: {
    icon: [
      { url: "/logo.svg", type: "image/svg+xml" },
      { url: "/logo.ico", sizes: "any" }
    ]
  },
  formatDetection: { telephone: false },
  openGraph: {
    siteName: "Raffora",
    type: "website",
    locale: "en_KE"
  },
  robots: { index: true, follow: true }
};

export const viewport: Viewport = {
  themeColor: "#14213d",
  width: "device-width",
  initialScale: 1
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <SmoothScroll />
        <RevealObserver />
        <SiteHeader searchIndex={searchIndex()} productMenu={productMenu} solutionMenu={solutionMenu} />
        <main id="main-content" tabIndex={-1}>
          {children}
        </main>
        <SiteFooter />
        <MobileContactBar />
        <ScrollTop />
        <JsonLd data={{ "@context": "https://schema.org", "@graph": [organizationJsonLd(), websiteJsonLd()] }} />
      </body>
    </html>
  );
}
