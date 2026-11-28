import type { Metadata } from "next";
import { notFound } from "next/navigation";

import {
  OriginalPage,
  originalMetadata,
  staticRouteParams,
} from "@/components/OriginalPage";

type Props = { params: Promise<{ slug: string[] }> };

export function generateStaticParams() {
  return staticRouteParams();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const route = `/${slug.join("/")}`;
  // /about and /clients are served by dedicated routes, not the legacy catch-all.
  if (route === "/about" || route === "/clients") notFound();
  return originalMetadata(route);
}

export default async function OriginalRoute({ params }: Props) {
  const { slug } = await params;
  const route = `/${slug.join("/")}`;
  if (route === "/about" || route === "/clients") notFound();
  return <OriginalPage route={route} />;
}
