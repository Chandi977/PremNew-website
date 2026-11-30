import type { Metadata } from "next";

import { injectionMoldingMetadata } from "@/lib/pages/injection-molding";
import InjectionMoldingHubPage from "@/components/injectionmolding/InjectionMoldingHubPage";

export const metadata: Metadata = injectionMoldingMetadata;

export default function InjectionMoldingPage() {
  return <InjectionMoldingHubPage />;
}
