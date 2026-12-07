import Image from "next/image";

import type { ClientItem } from "@/app/_shared/clients-data";

interface ClientLogoItemProps {
  client: ClientItem;
}

export function ClientLogoItem({ client }: ClientLogoItemProps) {
  return (
    <div className="client-logo-cell">
      <div className="client-logo-frame">
        <div className="client-logo-media">
          <Image
            src={client.logo}
            alt={client.alt}
            fill
            sizes="(max-width: 639px) 40vw, (max-width: 767px) 27vw, (max-width: 1023px) 20vw, 160px"
            loading="lazy"
            className="client-logo-img"
          />
        </div>
      </div>
    </div>
  );
}
