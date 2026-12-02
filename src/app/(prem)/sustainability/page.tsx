import { Rubik, Open_Sans } from "next/font/google";

import { SustainabilityView } from "@/components/sustainability/SustainabilityPage";
import { getInfoPage, infoPageMetadata } from "@/lib/info-pages";

const rubik = Rubik({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sus-display",
  display: "swap",
});

const openSans = Open_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sus-sans",
  display: "swap",
});

const route = "/sustainability" as const;

export const metadata = infoPageMetadata(route);

export default function SustainabilityPage() {
  const page = getInfoPage(route);

  return (
    <div className={`${rubik.variable} ${openSans.variable}`}>
      <SustainabilityView
        title={page.title}
        lede={page.lede}
        heroImage={page.heroImage}
        heroImageAlt={page.heroImageAlt}
      />
    </div>
  );
}
