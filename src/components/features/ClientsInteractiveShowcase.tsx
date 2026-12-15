"use client";

import { useState } from "react";

import type { ClientItem, ClientSectorId } from "@/components/features/ClientDirectoryData";
import { AboutSectionReveal } from "@/components/sections/AboutFirstFold";

import { ClientLogoGrid } from "./ClientLogoGrid";
import { SectorSpotlight } from "./SectorSpotlight";

interface ClientsInteractiveShowcaseProps {
  clients: ClientItem[];
}

export function ClientsInteractiveShowcase({
  clients,
}: ClientsInteractiveShowcaseProps) {
  const [selectedSector, setSelectedSector] = useState<"all" | ClientSectorId>(
    "all",
  );

  const handleJumpToSector = (sector: ClientSectorId) => {
    setSelectedSector(sector);
    const target = document.getElementById("client-directory");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <>
      <SectorSpotlight
        clients={clients}
        onSelectSectorForDirectory={handleJumpToSector}
      />

      <section
        id="client-directory"
        className="clients-section clients-directory"
        aria-labelledby="clients-showcase-heading"
      >
        <div className="site-shell-tight">
          <AboutSectionReveal>
            <div className="clients-section-head">
              <h2
                id="clients-showcase-heading"
                className="clients-showcase-heading"
              >
                Client Portfolio
              </h2>
              <p className="clients-showcase-description">
                {clients.length} published enterprise, OEM and consumer brands
                served across packaging, injection moulding, sheet metal and
                steel processing.
              </p>
            </div>
          </AboutSectionReveal>

          <ClientLogoGrid
            clients={clients}
            activeSector={selectedSector}
            onSectorChange={setSelectedSector}
          />
        </div>
      </section>
    </>
  );
}


