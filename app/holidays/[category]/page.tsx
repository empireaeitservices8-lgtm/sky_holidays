import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getCategory, holidayCategories } from "@/data/holidays";
import CategoryPageView from "@/components/holidays/CategoryPageView";
import BeachPageView from "@/components/holidays/BeachPageView";
import MountainPageView from "@/components/holidays/MountainPageView";
import CityPageView from "@/components/holidays/CityPageView";
import CountrysidePageView from "@/components/holidays/CountrysidePageView";
import WildlifePageView from "@/components/holidays/WildlifePageView";

type Props = { params: Promise<{ category: string }> };

export function generateStaticParams() {
  return holidayCategories.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category } = await params;
  const c = getCategory(category);
  return c
    ? { title: `${c.title} Holidays | Seven Sky Travels`, description: c.intro }
    : {};
}

export default async function Page({ params }: Props) {
  const { category } = await params;
  const c = getCategory(category);
  if (!c) notFound();

  if (c.slug === "beaches") return <BeachPageView category={c} />;
  if (c.slug === "mountains") return <MountainPageView category={c} />;
  // Must match the slug of the Iconic Cities category in @/data/holidays
  if (c.slug === "cities" || c.slug === "iconic-cities") return <CityPageView category={c} />;
  // Must match the slug of the Countryside category in @/data/holidays
  if (c.slug === "countryside" || c.slug === "countrysides") return <CountrysidePageView category={c} />;
  // Must match the slug of the Wildlife & Safari category in @/data/holidays
  if (c.slug === "wildlife" || c.slug === "wildlife-safari") return <WildlifePageView category={c} />;
  return <CategoryPageView category={c} />;
}