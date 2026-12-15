"use client";

import Image from "next/image";
import { ArrowDownRight } from "lucide-react";

import {
  SECTOR_SHOWCASES,
  type ClientItem,
  type ClientSectorId,
} from "@/components/features/ClientDirectoryData";

interface SectorSpotlightProps {
  clients: ClientItem[];
  onSelectSectorForDirectory: (sector: ClientSectorId) => void;
}

export function SectorSpotlight({
  clients,
  onSelectSectorForDirectory,
}: SectorSpotlightProps) {
  const sectorCounts: Record<ClientSectorId, number> = {
    fmcg: 0,
    retail: 0,
    appliances: 0,
    industrial: 0,
  };
  for (const client of clients) {
    sectorCounts[client.sector] += 1;
  }

  return (
    <section
      className="clients-sectors"
      aria-labelledby="clients-sectors-heading"
    >
      <div className="site-shell-tight">
        <div className="clients-sectors-head">
          <h2 id="clients-sectors-heading" className="clients-sectors-heading">
            Sectors We Serve
          </h2>
          <p className="clients-sectors-intro">
            Select an industry below to filter our client roster across
            packaging, injection moulding, sheet metal and steel processing.
          </p>
        </div>

        <div className="clients-sectors-grid">
          {SECTOR_SHOWCASES.map((sector) => (
            <button
              key={sector.id}
              type="button"
              className="clients-sector-tile"
              onClick={() => onSelectSectorForDirectory(sector.id)}
              aria-label={`View ${sectorCounts[sector.id]} ${sector.title} clients`}
            >
              <div className="clients-sector-tile-media">
                <Image
                  src={sector.image}
                  alt={sector.imageAlt}
                  fill
                  sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 25vw"
                  className="clients-sector-tile-img"
                />
                <div className="clients-sector-tile-scrim" aria-hidden="true" />
              </div>

              <div className="clients-sector-tile-body">
                <span className="clients-sector-tile-bar" aria-hidden="true" />
                <h3 className="clients-sector-tile-title">{sector.title}</h3>
                <p className="clients-sector-tile-summary">{sector.summary}</p>
                <span className="clients-sector-tile-link">
                  <span>{sectorCounts[sector.id]} Brands</span>
                  <ArrowDownRight size={15} aria-hidden="true" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

