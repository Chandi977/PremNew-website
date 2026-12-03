import Image from "next/image";

import { FirstFoldHero } from "@/components/about/AboutFirstFold";

interface ClientsHeroProps {
  heroImage: string;
  heroImageAlt: string;
}

export function ClientsHero({ heroImage, heroImageAlt }: ClientsHeroProps) {
  return (
    <FirstFoldHero
      as="section"
      className="clients-hero"
      aria-labelledby="clients-heading"
      defaultOffset={198}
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
            Our <span className="clients-hero-accent">Clients</span>
          </h1>
          <span className="clients-hero-rule" aria-hidden="true" />
          <p className="clients-hero-lede">
            Trusted by leading Indian and global brands across diverse industries,
            Prem Industries delivers reliable manufacturing solutions through
            consistent quality, engineering expertise and scalable production
            capabilities.
          </p>
        </div>
      </div>
    </FirstFoldHero>
  );
}
