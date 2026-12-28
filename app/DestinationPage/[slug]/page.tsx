import { Suspense } from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  destinationPackages,
  getDestinationPackage,
} from "../packages";
import DestinationDetailView from "./DestinationDetailView";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return destinationPackages.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const destination = getDestinationPackage(slug);
  if (!destination) return {};

  return {
    title: `${destination.name} Tour Packages | Holidays`,
    description: `${destination.name} (${destination.durationRange}, from ${destination.startingPrice}/person). ${destination.tagline}`,
  };
}

async function DestinationDetailContent({ params }: Props) {
  const { slug } = await params;
  const destination = getDestinationPackage(slug);
  if (!destination) notFound();

  const others = destinationPackages.filter((d) => d.slug !== destination.slug);

  return <DestinationDetailView destination={destination} others={others} />;
}

export default function DestinationDetailPage({ params }: Props) {
  return (
    <Suspense
      fallback={<div className="min-h-screen bg-neutral-900" aria-hidden="true" />}
    >
      <DestinationDetailContent params={params} />
    </Suspense>
  );
}
