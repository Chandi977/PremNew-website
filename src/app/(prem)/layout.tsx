import "@/app/prem.css";
import "swiper/css";
import "swiper/css/navigation";
import "leaflet/dist/leaflet.css";

import {
  Exo_2,
  Inter,
  Montserrat,
  Oswald,
  Plus_Jakarta_Sans,
  Roboto,
} from "next/font/google";

import StyledJsxRegistry from "@/components/sections/StyledJsxRegistry";
import ScrollTopButton from "@/components/common/ScrollTopButton";
import IndustifySiteShell from "@/components/shell/SiteShell";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter-ui",
  weight: ["400", "500"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta-display",
  weight: ["600", "700", "800"],
  display: "swap",
});

const exo = Exo_2({
  subsets: ["latin"],
  variable: "--font-home-ui",
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const oswald = Oswald({
  subsets: ["latin"],
  variable: "--font-condensed-ui",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-hero-ui",
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

const roboto = Roboto({
  subsets: ["latin"],
  variable: "--font-roboto-ui",
  weight: ["400", "500", "700"],
  display: "swap",
});

const fontVariables = `${inter.variable} ${jakarta.variable} ${exo.variable} ${oswald.variable} ${montserrat.variable} ${roboto.variable}`;

export default function PremLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <StyledJsxRegistry>
      <IndustifySiteShell>
        <main className={`${fontVariables} prem-site-content font-sans`}>
          {children}
          <ScrollTopButton />
        </main>
      </IndustifySiteShell>
    </StyledJsxRegistry>
  );
}

