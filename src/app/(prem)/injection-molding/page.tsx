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
      <InjectionMoldingHubPage />
    </>
  );
}
