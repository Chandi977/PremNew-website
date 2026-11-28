import QualityPage from "@/components/quality/QualityPage";
import { getInfoPage } from "@/lib/info-pages";
import {
  qualityBreadcrumb,
  qualityMetadata,
} from "@/lib/pages/quality";

export const metadata = qualityMetadata;

export default function QualityPageRoute() {
  const page = getInfoPage("/quality");

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(qualityBreadcrumb) }}
      />
      <QualityPage
        title={page.title}
        heroImage={page.heroImage}
        heroImageAlt={page.heroImageAlt}
      />
    </>
  );
}
