import type { Metadata } from "next";

import { OriginalPage } from "@/components/OriginalPage";
import { siteConfig } from "@/lib/site";

type WhatsNewAliasOptions = {
  canonicalPath: string;
  title: string;
  description: string;
  ogDescription: string;
  image: string;
};

const siteUrl = siteConfig.url;

export function whatsNewAliasMetadata({
  canonicalPath,
  title,
  description,
  ogDescription,
  image,
}: WhatsNewAliasOptions): Metadata {
  const canonical = `${siteUrl}${canonicalPath}`;

  return {
    metadataBase: new URL(siteUrl),
    title,
    description,
    alternates: { canonical: canonicalPath },
    robots: { index: false, follow: true },
    openGraph: {
      type: "website",
      siteName: siteConfig.name,
      title,
      description: ogDescription,
      url: canonical,
      images: [{ url: image, alt: title }],
      locale: siteConfig.locale,
    },
  };
}

export function WhatsNewAliasPage({ productRoute }: { productRoute: string }) {
  return <OriginalPage route={productRoute} />;
}
