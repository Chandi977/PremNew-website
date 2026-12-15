import Image from "next/image";

import type { ClientItem } from "@/components/features/ClientDirectoryData";

interface ClientLogoItemProps {
  client: ClientItem;
}

export function ClientLogoItem({ client }: ClientLogoItemProps) {
  return (
    <div className="client-logo-cell" title={client.name}>
      <div className="client-logo-frame">
        <div className="client-logo-media">
          <Image
            src={client.logo}
            alt={client.alt}
            fill
            sizes="(max-width: 639px) 44vw, (max-width: 859px) 30vw, (max-width: 1099px) 22vw, 190px"
            loading="lazy"
            className="client-logo-img"
          />
        </div>
      </div>
    </div>
  );
}

