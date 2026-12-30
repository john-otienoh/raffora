import type { Metadata } from "next";
import Image from "next/image";
import { Breadcrumbs, PageHero } from "@/components/primitives";
import { allPhotos } from "@/lib/media";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Image and software credits",
  description: "Who made each image on the Raffora website, the licence it is used under, and the open-source fonts, icons and libraries the site relies on.",
  path: "/credits/"
});

const software = [
  { name: "Archivo (display typeface)", licence: "SIL Open Font License 1.1", note: "Variable font with a width axis, from the Google Fonts collection." },
  { name: "Inter (body typeface)", licence: "SIL Open Font License 1.1", note: "Variable font, from the Inter project." },
  { name: "Lucide icons", licence: "ISC licence", note: "Interface icons (lucide-react)." },
  { name: "Simple Icons", licence: "CC0 1.0 (public domain dedication)", note: "Brand glyphs for Instagram, Facebook, X, TikTok and YouTube." },
  { name: "Lenis", licence: "MIT licence", note: "Smooth scrolling." },
  { name: "Next.js and React", licence: "MIT licence", note: "The site framework." }
];

export default function CreditsPage() {
  const images = allPhotos();
  return (
    <>
      <div className="container">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Image and software credits" }]} />
      </div>
      <PageHero
        tone="ice"
        titleId="page-title"
        eyebrow="Credits"
        title="Image and software credits."
        lead="Every image on this website is either an original illustration made for Raffora, or an event display supplied to Raffora. The software listed below is used under the licences shown."
      />

      <section className="section" aria-labelledby="images-title">
        <div className="container">
          <h2 id="images-title" className="h2">
            Images
          </h2>
          <ul className="credit-list">
            {images.map((photo) => (
              <li key={photo.src} className="credit-list__item">
                <div className="credit-list__media">
                  <Image src={photo.src} width={photo.width} height={photo.height} alt="" sizes="(max-width: 720px) 90vw, 280px" />
                </div>
                <div className="credit-list__body">
                  <h3>{photo.subject}</h3>
                  <p>
                    <span className="credit-list__label">Kind</span> {photo.kind === "illustration" ? "Original illustration" : photo.kind === "display" ? "Event display" : "Photograph"}
                  </p>
                  <p>
                    <span className="credit-list__label">Author</span> {photo.author}
                  </p>
                  <p>
                    <span className="credit-list__label">Licence</span> {photo.licence}
                  </p>
                  <p>
                    <span className="credit-list__label">Source</span> {photo.sourceName}
                    {photo.sourceUrl ? (
                      <>
                        {" "}
                        (<a href={photo.sourceUrl} rel="noopener noreferrer">source page</a>)
                      </>
                    ) : null}
                  </p>
                  {photo.modifications ? (
                    <p>
                      <span className="credit-list__label">Changes</span> {photo.modifications}
                    </p>
                  ) : null}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section--ice" aria-labelledby="software-title">
        <div className="container">
          <h2 id="software-title" className="h2">
            Fonts, icons and libraries
          </h2>
          <ul className="credit-software">
            {software.map((item) => (
              <li key={item.name}>
                <h3>{item.name}</h3>
                <p>
                  <span className="credit-list__label">Licence</span> {item.licence}
                </p>
                <p>{item.note}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
