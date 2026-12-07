"use client";

import { motion, useReducedMotion } from "framer-motion";

import type { ClientItem } from "@/app/_shared/clients-data";

import { ClientLogoItem } from "./ClientLogoItem";

interface ClientLogoGridProps {
  clients: ClientItem[];
}

export function ClientLogoGrid({ clients }: ClientLogoGridProps) {
  const reduced = useReducedMotion();

  if (reduced) {
    return (
      <ul className="client-logo-grid" role="list" aria-label="Client logos">
        {clients.map((client) => (
          <li key={client.id} className="client-logo-grid-cell">
            <ClientLogoItem client={client} />
          </li>
        ))}
      </ul>
    );
  }

  return (
    <ul className="client-logo-grid" role="list" aria-label="Client logos">
      {clients.map((client, index) => (
        <motion.li
          key={client.id}
          className="client-logo-grid-cell"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{
            duration: 0.45,
            delay: Math.min((index % 6) * 0.04, 0.2),
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <ClientLogoItem client={client} />
        </motion.li>
      ))}
    </ul>
  );
}
