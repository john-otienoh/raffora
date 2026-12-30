import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SolutionDetail } from "@/components/public-pages";
import { getSolution, solutions } from "@/lib/site-content";
import { pageMetadata } from "@/lib/seo";

export function generateStaticParams() { return solutions.map((solution) => ({ slug: solution.slug })); }

export function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  return params.then(({ slug }) => {
    const solution = getSolution(slug);
    return solution ? pageMetadata(solution.title, solution.description, `/solutions/${slug}/`) : {};
  });
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const solution = getSolution(slug);
  if (!solution) notFound();
  return <SolutionDetail solution={solution} />;
}
