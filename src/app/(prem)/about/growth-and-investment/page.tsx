import { infoPageMetadata } from "@/app/_shared/info-pages";
import InfoPage from "./info-page-client";
import "./growth-and-investment.css";

const route = "/about/growth-and-investment" as const;

export const metadata = infoPageMetadata(route);

export default function GrowthAndInvestmentPage() {
  return <InfoPage />;
}
