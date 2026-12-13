"use strict";

import {
  breadcrumbSchema,
  faqSchema,
  productSchema,
  webPageSchema,
} from "@/components/common/seo";

export type SeoPageScriptsProps = {
  route: string;
  title: string;
  description: string;
  breadcrumbs?: { label: string; href: string }[];
  image?: string;
  faq?: { title: string; items: { question: string; answer: string }[] };
  product?: { name: string; description: string; image?: string };
  modifiedTime?: string;
};

/**
 * Renders page-specific JSON-LD schema (WebPage + BreadcrumbList, plus
 * optional FAQPage / Product). Placed once per page, typically next to the
 * page heading/breadcrumb.
 */
export default function SeoPageScripts({
  route,
  title,
  description,
  breadcrumbs,
  image,
  faq,
  product,
  modifiedTime,
}: SeoPageScriptsProps) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            webPageSchema({
              route,
              title,
              description,
              breadcrumbs,
              image,
              modifiedTime,
            }),
          ),
        }}
      />
      {breadcrumbs && breadcrumbs.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(breadcrumbSchema(breadcrumbs)),
          }}
        />
      )}
      {faq && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(faqSchema(faq)),
          }}
        />
      )}
      {product && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(
              productSchema({
                route,
                ...product,
              }),
            ),
          }}
        />
      )}
    </>
  );
}
