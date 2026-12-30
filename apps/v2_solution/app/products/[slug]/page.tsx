import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/json-ld";
import { ProductView } from "@/components/product-view";
import { getProduct, products } from "@/lib/products";
import { productPath } from "@/lib/routes";
import { breadcrumbJsonLd, faqJsonLd, pageMetadata } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

type Params = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return {};
  return pageMetadata({ title: product.title, description: product.lead, path: productPath(slug) });
}

export default async function ProductPage({ params }: Params) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          ...breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Products", path: "/products/" },
            { name: product.title, path: productPath(product.slug) }
          ])
        }}
      />
      <JsonLd data={{ "@context": "https://schema.org", ...faqJsonLd(product.faq) }} />
      <ProductView product={product} />
    </>
  );
}
