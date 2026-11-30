
import Link from "next/link";

import PdfInfoPage from "@/components/pages/PdfInfoPage";
import { getInfoPage, infoPageMetadata } from "@/lib/info-pages";

const route = "/sustainability" as const;

export const metadata = infoPageMetadata(route);

const breadcrumbItems = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Sustainability", href: route },
];

export default function SustainabilityPage() {
  const page = getInfoPage(route);

  return (
    <>
      <nav aria-label="Breadcrumb" className="sustainability-breadcrumb">
        <ol>
          {breadcrumbItems.map((crumb, index) => {
            const isLast = index === breadcrumbItems.length - 1;
            return (
              <li key={crumb.label} className="sustainability-breadcrumb-item">
                {isLast ? (
                  <span aria-current="page">{crumb.label}</span>
                ) : (
                  <>
                    <Link href={crumb.href}>{crumb.label}</Link>
                    <span className="sustainability-breadcrumb-sep" aria-hidden="true">
                      /
                    </span>
                  </>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
      <PdfInfoPage
        title={page.title}
        lede={page.lede}
        heroImage={page.heroImage}
        heroImageAlt={page.heroImageAlt}
        sections={page.sections}
      />
    </>
  );
}
