import type { ClientItem } from "@/lib/clients-data";

import { ClientLogoItem } from "./ClientLogoItem";

interface ClientLogoGridProps {
  clients: ClientItem[];
}

export function ClientLogoGrid({ clients }: ClientLogoGridProps) {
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
