import type { Metadata } from "next";
import MachineryPage from "@/components/machinery/MachineryPage";
import SeoPageScripts from "@/components/common/SeoPageScripts";

export const metadata: Metadata = {
  metadataBase: new URL("https://premindustries.in"),
  title: "Prem Industries Manufacturing Machinery & Technology | Prem Industries India Limited",
  description: "Prem Industries operates production equipment and plant machinery across packaging, sheet metal and injection moulding divisions. Our machinery supports precision sheet metal fabrication, press shop operations, coil slitting and injection moulding programmes with documented equipment lists and technical specifications for OEM and industrial customers.",
  keywords: ["manufacturing machinery India", "sheet metal plant machinery", "injection moulding machines India", "industrial production equipment"],
  alternates: { canonical: "/machinery" },
  openGraph: { type: "website", siteName: "Prem Industries India Limited", title: "Prem Industries Manufacturing Machinery & Technology | Prem Industries India Limited", description: "Prem Industries operates production equipment and plant machinery across packaging, sheet metal and injection moulding divisions. Our machinery supports precision sheet metal fabrication, press shop operations, coil slitting and injection moulding programmes with documented equipment lists and technical specifications for OEM and industrial customers.", url: "/machinery", images: [{ url: "/injectionmolding/machinecut.webp", alt: "Manufacturing machinery used in controlled production" }], locale: "en_IN" },
  twitter: { card: "summary_large_image", title: "Prem Industries Manufacturing Machinery & Technology | Prem Industries India Limited", description: "Prem Industries operates production equipment and plant machinery across packaging, sheet metal and injection moulding divisions. Our machinery supports precision sheet metal fabrication, press shop operations, coil slitting and injection moulding programmes with documented equipment lists and technical specifications for OEM and industrial customers.", images: ["/injectionmolding/machinecut.webp"] },
};

export default function MachineryPageRoute() {
  return (
    <>
      <SeoPageScripts
        route="/machinery"
        title="Prem Industries Manufacturing Machinery & Technology"
        description="Prem Industries operates production equipment and plant machinery across packaging, sheet metal and injection moulding divisions. Our machinery supports precision sheet metal fabrication, press shop operations, coil slitting and injection moulding programmes with documented equipment lists and technical specifications for OEM and industrial customers."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Capabilities", href: "/infrastructure" },
          { label: "Manufacturing & Technology", href: "/machinery" },
        ]}
        image="/injectionmolding/machinecut.webp"
      />
      <MachineryPage />
    </>
  );
}
