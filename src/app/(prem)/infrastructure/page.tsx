import { getInfoPage, infoPageMetadata } from "@/app/_shared/info-pages";
import { Rubik, Open_Sans } from "next/font/google";

import { InfrastructurePage } from "@/components/infrastructure/InfrastructurePage";
import SeoPageScripts from "@/components/common/SeoPageScripts";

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
      <SeoPageScripts
        route={route}
        title={page.title}
        description={page.lede}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Infrastructure", href: "/infrastructure" },
        ]}
        image={page.heroImage}
      />
      <InfrastructurePage />
    </div>
  );
}
