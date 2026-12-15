import type { Metadata } from "next";
import InfoPage from "./info-page-client";
import "@/styles/components/growth-and-investment.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://premindustries.in"),
  title: "Prem Industries Growth & Investment | Manufacturing Expansion | Prem Industries India Limited",
  description: "Prem Industries growth and investment programmes document our manufacturing expansion across sheet metal, injection moulding and packaging. With initial and projected investment in specialised manufacturing units, power backup and monthly steel supply capacity, we are scaling production infrastructure to serve OEM and industrial customers across India.",
  keywords: ["Prem Industries India Limited", "industrial manufacturing company India", "manufacturing company in Ghaziabad", "OEM manufacturing India", "contract manufacturing India", "Prem Industries"],
  alternates: { canonical: "/about/growth-and-investment" },
  openGraph: { type: "website", siteName: "Prem Industries India Limited", title: "Prem Industries Growth & Investment | Manufacturing Expansion | Prem Industries India Limited", description: "Prem Industries growth and investment programmes document our manufacturing expansion across sheet metal, injection moulding and packaging. With initial and projected investment in specialised manufacturing units, power backup and monthly steel supply capacity, we are scaling production infrastructure to serve OEM and industrial customers across India.", url: "/about/growth-and-investment", images: [{ url: "/sheetmetal/infrastructure/bg.webp", alt: "Prem Industries manufacturing facility" }], locale: "en_IN" },
  twitter: { card: "summary_large_image", title: "Prem Industries Growth & Investment | Manufacturing Expansion | Prem Industries India Limited", description: "Prem Industries growth and investment programmes document our manufacturing expansion across sheet metal, injection moulding and packaging. With initial and projected investment in specialised manufacturing units, power backup and monthly steel supply capacity, we are scaling production infrastructure to serve OEM and industrial customers across India.", images: ["/sheetmetal/infrastructure/bg.webp"] },
};

export default function GrowthAndInvestmentPage() {
  return <InfoPage />;
}
