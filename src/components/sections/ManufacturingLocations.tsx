"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

import { manufacturingLocations } from "./data";

// Leaflet will be dynamically imported to avoid SSR issues
let L: any = null;

async function loadLeaflet() {
  const module = await import("leaflet");
  L = module.default || module;
  if (L?.Icon?.Default) {
    L.Icon.Default.mergeOptions({
      iconUrl: "/leaflet/marker-icon.webp",
      iconRetinaUrl: "/leaflet/marker-icon-2x.webp",
      shadowUrl: "/leaflet/marker-shadow.webp",
    });
  }
}

export function ManufacturingLocations() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const markersRef = useRef<Map<string, L.Marker>>(new Map());

  const flyTo = (location: (typeof manufacturingLocations)[number]) => {
    setSelectedId(location.id);
    if (mapRef.current) {
      mapRef.current.flyTo([location.lat, location.lng], 14);
      const marker = markersRef.current.get(location.id);
      if (marker) {
        marker.openPopup();
      }
    }
  };

  useEffect(() => {
    // Load Leaflet dynamically to avoid SSR issues
    if (!L) loadLeaflet().then(() => initMap());
    else initMap();

    function initMap() {
      if (!containerRef.current || mapRef.current) return;

      const map = L.map(containerRef.current, {
        zoomControl: true,
        attributionControl: false,
      }).setView([28.61, 77.45], 8);

      mapRef.current = map;

      L.tileLayer(
        "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
        {
          attribution:
            '&copy: <a href="https://openstreetmap.org">OpenStreetMap</a> contributors',
        },
      ).addTo(map);

      manufacturingLocations.forEach((location) => {
        const marker = L.marker([location.lat, location.lng], {
          title: `${location.unit} — ${location.division}`,
          alt: `Location of ${location.division}`,
          riseOnHover: true,
        }).addTo(map);

        marker.bindPopup(
          `<div class="infra-locations-popup"><strong>${location.unit} — ${location.division}</strong><br>${location.address}<br><a href="${mapsHref(location.address)}" target="_blank" rel="noopener noreferrer">Get Directions →</a></div>`,
        );

        markersRef.current.set(location.id, marker);
      });

      return () => {
        map.remove();
        mapRef.current = null;
        markersRef.current.clear();
      };
    }
  }, []);

  return (
    <section
      className="infra-section infra-locations"
      aria-labelledby="infra-locations-title"
    >
      <div className="infra-container">
        <div className="infra-section-head">
          <h2 id="infra-locations-title">Strategically Located. Operationally Connected.</h2>
          <div className="infra-heading-rule" aria-hidden="true" />
        </div>
        <div className="infra-locations-grid">
          <div className="infra-locations-map">
            <div
              ref={containerRef}
              className="infra-locations-leaflet"
              aria-label="Map of Prem Industries manufacturing locations"
            />
          </div>
          <div className="infra-locations-list">
            {manufacturingLocations.map((location) => (
              <article
                key={location.id}
                className={`infra-location-item${selectedId === location.id ? " is-selected" : ""}`}
                onClick={() => flyTo(location)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    flyTo(location);
                  }
                }}
              >
                <div className="infra-location-media">
                  <img
                    src={location.image.src}
                    alt={location.image.alt}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="infra-location-copy">
                  <span className="infra-location-unit">{location.unit}</span>
                  <h3>{location.division}</h3>
                  <address className="infra-location-address">{location.address}</address>
                  <Link
                    href={mapsHref(location.address)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="infra-location-directions"
                  >
                    Get Directions<span aria-hidden="true"> →</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
function mapsHref(address: string) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
}

