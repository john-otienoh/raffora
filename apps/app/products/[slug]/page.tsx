import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductDetail } from "@/components/public-pages";
import { getProduct, products } from "@/lib/site-content";
import { pageMetadata } from "@/lib/seo";

export function generateStaticParams() { return products.map((product) => ({ slug: product.slug })); }

export function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  return params.then(({ slug }) => {
    const product = getProduct(slug);
    return product ? pageMetadata(product.title, product.description, `/products/${slug}/`) : {};
  });
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();
  return <ProductDetail product={product} />;
}
