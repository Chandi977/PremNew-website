import Image from "next/image";

import { FirstFoldHero } from "@/components/about/AboutFirstFold";

interface ClientsHeroProps {
  heroImage: string;
  heroImageAlt: string;
}

export function ClientsHero({ heroImage, heroImageAlt }: ClientsHeroProps) {
  return (
    <FirstFoldHero
      as="header"
      className="clients-hero"
      aria-labelledby="clients-heading"
      defaultOffset={94}
    >
      <Image
        src={heroImage}
        alt={heroImageAlt}
        fill
        sizes="100vw"
        className="clients-hero-image"
        priority
      />
      <div className="clients-hero-scrim" aria-hidden="true" />

      <div className="site-shell-tight clients-hero-inner">
        <div className="clients-hero-content">
          <h1 id="clients-heading" className="clients-hero-heading">
            Our Clients
          </h1>
          <p className="clients-hero-lede">
            Trusted by leading Indian and global enterprises across consumer
            goods, e-commerce, appliances and industrial manufacturing since
            1977.
          </p>
        </div>
      </div>
    </FirstFoldHero>
  );
}
