import type { Metadata } from "next";

import { injectionMoldingMetadata } from "@/app/_shared/pages/injection-molding";
import InjectionMoldingHubPage from "@/components/injectionmolding/InjectionMoldingHubPage";
import SeoPageScripts from "@/components/common/SeoPageScripts";

export const metadata: Metadata = injectionMoldingMetadata;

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
      <p className="product-seo-intro">Prem Industries is an injection moulding manufacturer in India and plastic injection moulding manufacturer in India serving OEM, appliance, industrial and repeat plastic-component programs. Our machine range spans 160 to 3000 tons as a 3000 Ton Injection Moulding Manufacturer India. We are an OEM Plastic Components Manufacturer in India producing Plastic Moulded Components Manufacturer products including Custom Injection Moulding Manufacturer India solutions for Industrial Plastic Components Manufacturer needs. We serve as Plastic industrial parts manufacturer India suppliers offering Injection moulded industrial components including Custom industrial plastic parts manufacturer capabilities and Custom plastic packaging components for Industrial packaging plastic parts manufacturer applications. We are also a Plastic packaging components manufacturer and Injection Moulding Manufacturer in Ghaziabad, Plastic injection moulding company in Ghaziabad, Injection moulding manufacturer in Greater Noida, Plastic moulding company in Delhi NCR, and OEM plastic components manufacturer in Delhi NCR serving Automotive Plastic Components Manufacturer requirements with Plastic Injection Moulding for OEM Components, Home appliance injection moulding company solutions, Injection moulding for consumer appliances, Appliance plastic components manufacturer India expertise, Automotive injection moulding manufacturer India capacity, and OEM automotive plastic parts manufacturer capability.</p>
      <InjectionMoldingHubPage />
    </>
  );
}
