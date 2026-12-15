"use client";

import { useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Search, X } from "lucide-react";

import {
  CLIENT_SECTORS,
  type ClientItem,
  type ClientSectorId,
} from "@/components/features/ClientDirectoryData";

import { ClientLogoItem } from "./ClientLogoItem";

interface ClientLogoGridProps {
  clients: ClientItem[];
  activeSector?: "all" | ClientSectorId;
  onSectorChange?: (sector: "all" | ClientSectorId) => void;
}

export function ClientLogoGrid({
  clients,
  activeSector: controlledSector,
  onSectorChange,
}: ClientLogoGridProps) {
  const [internalSector, setInternalSector] = useState<"all" | ClientSectorId>(
    "all",
  );
  const [query, setQuery] = useState("");
  const reduced = useReducedMotion();

  const activeSector = controlledSector ?? internalSector;
  const setActiveSector = (next: "all" | ClientSectorId) => {
    if (onSectorChange) {
      onSectorChange(next);
    } else {
      setInternalSector(next);
    }
  };

  const sectorCounts = useMemo(() => {
    const counts: Record<"all" | ClientSectorId, number> = {
      all: clients.length,
      fmcg: 0,
      retail: 0,
      appliances: 0,
      industrial: 0,
    };
    for (const client of clients) {
      counts[client.sector] += 1;
    }
    return counts;
  }, [clients]);

  const filteredClients = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return clients.filter((client) => {
      const matchesSector =
        activeSector === "all" || client.sector === activeSector;
      if (!matchesSector) return false;
      if (!normalized) return true;
      return client.name.toLowerCase().includes(normalized);
    });
  }, [clients, activeSector, query]);

  const currentSectorMeta =
    CLIENT_SECTORS.find((sector) => sector.id === activeSector) ??
    CLIENT_SECTORS[0];

  const handleReset = () => {
    setActiveSector("all");
    setQuery("");
  };

  return (
    <div className="clients-portfolio">
      <div className="clients-toolbar">
        <div
          className="clients-sector-tabs"
          role="tablist"
          aria-label="Filter clients by industry sector"
        >
          {CLIENT_SECTORS.map((sector) => {
            const isSelected = activeSector === sector.id;
            return (
              <button
                key={sector.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls="clients-logo-grid-panel"
                className={`clients-sector-tab ${isSelected ? "is-active" : ""}`}
                onClick={() => setActiveSector(sector.id)}
              >
                <span className="clients-sector-tab-label">{sector.label}</span>
                <span className="clients-sector-tab-count">
                  {sectorCounts[sector.id]}
                </span>
                {isSelected && (
                  <motion.span
                    layoutId={reduced ? undefined : "clients-tab-underline"}
                    className="clients-sector-tab-indicator"
                    transition={{
                      type: "spring",
                      stiffness: 420,
                      damping: 36,
                    }}
                  />
                )}
              </button>
            );
          })}
        </div>

        <div className="clients-search-wrap">
          <label htmlFor="clients-brand-search" className="clients-sr-only">
            Search client brands
          </label>
          <span className="clients-search-icon" aria-hidden="true">
            <Search size={15} />
          </span>
          <input
            id="clients-brand-search"
            type="text"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Find a brand"
            className="clients-search-input"
            autoComplete="off"
          />
          {query && (
            <button
              type="button"
              className="clients-search-clear"
              onClick={() => setQuery("")}
              aria-label="Clear search"
            >
              <X size={14} aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      <div id="clients-logo-grid-panel" role="tabpanel">
        {filteredClients.length > 0 ? (
          <ul
            className="client-logo-grid"
            role="list"
            aria-label={`${currentSectorMeta.label} client logos`}
          >
            {filteredClients.map((client) => (
              <li key={client.id} className="client-logo-grid-cell">
                <ClientLogoItem client={client} />
              </li>
            ))}
          </ul>
        ) : (
          <div className="clients-empty-state">
            <p className="clients-empty-title">
              No brands match &ldquo;{query.trim()}&rdquo;
            </p>
            <button
              type="button"
              className="clients-reset-btn"
              onClick={handleReset}
            >
              Show all {clients.length} clients
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

