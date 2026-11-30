import { getInfoPage, infoPageMetadata } from "@/lib/info-pages";
import type { Metadata } from "next";

import { InfrastructurePage } from "@/components/infrastructure/InfrastructurePage";

const route = "/infrastructure" as const;

export const metadata = infoPageMetadata(route);

export default function InfrastructureRoute() {
  const page = getInfoPage(route);

  return <InfrastructurePage
    title={page.title}
    lede={page.lede}
    heroImage={page.heroImage}
    heroImageAlt={page.heroImageAlt}
  />;
}
