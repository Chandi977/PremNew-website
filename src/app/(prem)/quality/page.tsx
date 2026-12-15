import type { Metadata } from "next";
import QualityPage from "@/components/features/QualityPage";
import SeoPageScripts from "@/components/common/SeoPageScripts";

export const metadata: Metadata = {
  metadataBase: new URL("https://premindustries.in"),
  title: "Industrial Manufacturing Quality Assurance | Prem Industries | Prem Industries India Limited",
  description: "Prem Industries operates industrial manufacturing quality assurance across packaging, sheet metal, injection moulding and steel processing. Our quality control systems cover process control, material inspection, in-process testing and final dispatch approval, delivering precision manufacturing standards for OEM and B2B customers.",
  keywords: ["quality assurance manufacturing India", "ISO 9001 manufacturing India", "quality control India", "industrial quality compliance"],
  alternates: { canonical: "/quality" },
  openGraph: { type: "website", siteName: "Prem Industries India Limited", title: "Industrial Manufacturing Quality Assurance | Prem Industries | Prem Industries India Limited", description: "Prem Industries operates industrial manufacturing quality assurance across packaging, sheet metal, injection moulding and steel processing. Our quality control systems cover process control, material inspection, in-process testing and final dispatch approval, delivering precision manufacturing standards for OEM and B2B customers.", url: "/quality", images: [{ url: "/quality/hero-inspection.webp", alt: "Quality control worker measuring a metal component with a gauge in an industrial workshop" }], locale: "en_IN" },
  twitter: { card: "summary_large_image", title: "Industrial Manufacturing Quality Assurance | Prem Industries | Prem Industries India Limited", description: "Prem Industries operates industrial manufacturing quality assurance across packaging, sheet metal, injection moulding and steel processing. Our quality control systems cover process control, material inspection, in-process testing and final dispatch approval, delivering precision manufacturing standards for OEM and B2B customers.", images: ["/quality/hero-inspection.webp"] },
};

export default function QualityPageRoute() {
  return (
    <>
      <SeoPageScripts
        route="/quality"
        title="Industrial Manufacturing Quality Assurance | Prem Industries"
        description="Prem Industries operates industrial manufacturing quality assurance across packaging, sheet metal, injection moulding and steel processing. Our quality control systems cover process control, material inspection, in-process testing and final dispatch approval, delivering precision manufacturing standards for OEM and B2B customers."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Capabilities", href: "/infrastructure" }, { label: "Quality & Assurance", href: "/quality" }]}
        image="/quality/hero-inspection.webp"
      />
      <QualityPage
        title="Industrial Manufacturing Quality Assurance | Prem Industries"
        heroImage="/quality/hero-inspection.webp"
        heroImageAlt="Quality control worker measuring a metal component with a gauge in an industrial workshop"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Capabilities", href: "/infrastructure" }, { label: "Quality & Assurance", href: "/quality" }]}
      />
    </>
  );
}

