import type { Metadata } from "next";
import { notFound } from "next/navigation";

import {
  LEADERS,
  getLeaderBySlug,
} from "@/app/_shared/leadership-data";
import { siteConfig } from "@/app/_shared/site";
import SeoPageScripts from "@/components/common/SeoPageScripts";
import LeaderProfilePage from "@/components/leadership/LeaderProfilePage";

interface LeaderPageParams {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return LEADERS.map((leader) => ({ slug: leader.id }));
}

export async function generateMetadata({
  params,
}: LeaderPageParams): Promise<Metadata> {
  const { slug } = await params;
  const leader = getLeaderBySlug(slug);
  if (!leader) {
    return { title: "Leadership | Prem Industries India Limited" };
  }

  const title = `${leader.name} — ${leader.role} | Prem Industries India Limited`;
  const description = leader.experience;

  return {
    title,
    description,
    alternates: {
      canonical: `${siteConfig.url}/leadership/${leader.id}`,
    },
    openGraph: {
      title,
      description,
      url: `${siteConfig.url}/leadership/${leader.id}`,
      siteName: siteConfig.name,
      type: "profile",
      images: [{ url: leader.image, alt: `${leader.name}, ${leader.role}` }],
    },
  };
}

export default async function LeaderBiographyRoute({
  params,
}: LeaderPageParams) {
  const { slug } = await params;
  const leader = getLeaderBySlug(slug);
  if (!leader) {
    notFound();
  }

  const title = `${leader.name} — ${leader.role} | Prem Industries India Limited`;

  return (
    <>
      <SeoPageScripts
        route={`/leadership/${leader.id}`}
        title={title}
        description={leader.experience}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "About Us", href: "/about" },
          { label: "Leadership", href: "/leadership" },
          { label: leader.name, href: `/leadership/${leader.id}` },
        ]}
        image={leader.image}
      />
      <LeaderProfilePage leader={leader} />
    </>
  );
}
