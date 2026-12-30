import type { Metadata } from "next";
import "@fontsource-variable/geist";
import "@fontsource-variable/inter";
import "./globals.css";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { siteOrigin } from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL(siteOrigin),
  title: { default: "Raffora | Event Operations & Engagement", template: "%s" },
  description: "Raffora’s current raffle app helps event organisers prepare participants and prizes, run live draws and review results. Explore the wider platform roadmap.",
  icons: {
    icon: "/logo.ico",
    shortcut: "/logo.ico"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://api.fontshare.com" />
        <link rel="stylesheet" href="https://api.fontshare.com/v2/css?f[]=satoshi@300,400,500,600,700,900&display=swap" />
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var theme=localStorage.getItem("raffora-theme");if(theme!=="light"&&theme!=="dark"){theme=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}document.documentElement.dataset.theme=theme}catch(error){document.documentElement.dataset.theme="light"}`
          }}
        />
      </head>
      <body>
        <div className="site-shell" id="top">
          <SiteHeader />
          {children}
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
