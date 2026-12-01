import { getInfoPage, infoPageMetadata } from "@/lib/info-pages";
import { Rubik, Open_Sans } from "next/font/google";

import { InfrastructurePage } from "@/components/infrastructure/InfrastructurePage";

const rubik = Rubik({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-infra-display",
  display: "swap",
});

const openSans = Open_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-infra-sans",
  display: "swap",
});

const route = "/infrastructure" as const;

export const metadata = infoPageMetadata(route);

export default function InfrastructureRoute() {
  const page = getInfoPage(route);

  return (
    <div className={`${rubik.variable} ${openSans.variable}`}>
      <InfrastructurePage
        title={page.title}
        lede={page.lede}
        heroImage={page.heroImage}
        heroImageAlt={page.heroImageAlt}
      />
    </div>
  );
}
