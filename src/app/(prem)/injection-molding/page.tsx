import type { Metadata } from "next";

import InjectionMoldingHubPage from "@/components/injectionmolding/InjectionMoldingHubPage";
import SeoPageScripts from "@/components/common/SeoPageScripts";

export const metadata: Metadata = {
  metadataBase: new URL("https://premindustries.in"),
  title: "Injection Moulding Manufacturer in India | OEM Plastic Components | Prem Industries",
  description: "Prem Industries India Limited's injection moulding division is designed for OEM, appliance, industrial and repeat plastic-component programs. Its machine range spans 160 to 3000 tons, supporting consumer durables, logistics and material-handling products, industrial components and customer-specific moulded parts. The capability includes mould design, DFM support, tool engineering and secondary operations for repeatable, scalable plastic component manufacturing.",
  alternates: { canonical: "/injection-molding" },
  keywords: ["Injection Moulding Manufacturer in India", "Plastic Injection Moulding Manufacturer in India", "Injection Molding Company in India", "OEM Plastic Components Manufacturer in India", "Plastic Injection Moulding for OEM Components", "Custom Injection Moulding Manufacturer India", "Custom industrial plastic parts manufacturer", "Plastic Moulded Components Manufacturer", "Appliance plastic components manufacturer India", "Injection moulding for consumer appliances", "Home appliance injection moulding company", "Automotive injection moulding manufacturer India", "OEM automotive plastic parts manufacturer", "Automotive Plastic Components Manufacturer", "Industrial Plastic Components Manufacturer", "Plastic industrial parts manufacturer India", "Injection moulded industrial components", "Injection moulding manufacturer in Ghaziabad", "Injection moulding manufacturer in Greater Noida", "Plastic moulding company in Delhi NCR", "OEM plastic components manufacturer in Delhi NCR", "Plastic pallets manufacturer India", "Plastic storage bins manufacturer India", "Industrial packaging plastic parts manufacturer", "Plastic packaging components manufacturer", "3000 Ton Injection Moulding Manufacturer India"],
  openGraph: { type: "website", siteName: "Prem Industries India Limited", title: "Injection Moulding Manufacturer in India | OEM Plastic Components | Prem Industries", description: "Prem Industries India Limited's injection moulding division is designed for OEM, appliance, industrial and repeat plastic-component programs. Its machine range spans 160 to 3000 tons, supporting consumer durables, logistics and material-handling products, industrial components and customer-specific moulded parts. The capability includes mould design, DFM support, tool engineering and secondary operations for repeatable, scalable plastic component manufacturing.", url: "/injection-molding", images: [{ url: "/injectionmolding/injection.webp", width: 1200, height: 630, alt: "Injection Moulding Manufacturer in India | OEM Plastic Components | Prem Industries" }], locale: "en_IN" },
  twitter: { card: "summary_large_image", title: "Injection Moulding Manufacturer in India | OEM Plastic Components | Prem Industries", description: "Prem Industries India Limited's injection moulding division is designed for OEM, appliance, industrial and repeat plastic-component programs. Its machine range spans 160 to 3000 tons, supporting consumer durables, logistics and material-handling products, industrial components and customer-specific moulded parts. The capability includes mould design, DFM support, tool engineering and secondary operations for repeatable, scalable plastic component manufacturing.", images: ["/injectionmolding/injection.webp"] },
};

export default function InjectionMoldingPage() {
  return (
    <>
      <SeoPageScripts
        route="/injection-molding"
        title="Injection Moulding Manufacturer in India | OEM Plastic Components | Prem Industries"
        description="Prem Industries India Limited's injection moulding division is designed for OEM, appliance, industrial and repeat plastic-component programs. Its machine range spans 160 to 3000 tons, supporting consumer durables, logistics and material-handling products, industrial components and customer-specific moulded parts. The capability includes mould design, DFM support, tool engineering and secondary operations for repeatable, scalable plastic component manufacturing."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Injection Moulding", href: "/injection-molding" },
        ]}
        image="/injectionmolding/injection.webp"
      />
      <InjectionMoldingHubPage />
    </>
  );
}

