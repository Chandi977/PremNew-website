import Image from "next/image";

interface ClientsHeroProps {
  heroImage: string;
  heroImageAlt: string;
}

export function ClientsHero({ heroImage, heroImageAlt }: ClientsHeroProps) {
  return (
    <section className="clients-hero" aria-labelledby="clients-heading">
      <div className="clients-hero-diagonal" aria-hidden="true" />
      <Image
        src={heroImage}
        alt={heroImageAlt}
        fill
        sizes="(max-width: 767px) 1920px, (max-width: 1024px) 60vw, 80vw"
        className="clients-hero-image"
        priority
      />
      <div className="clients-hero-content">
        <h1 id="clients-heading" className="clients-hero-heading">
          Our <span className="clients-hero-accent">Clients</span>
        </h1>
        <p className="clients-hero-lede">
          Trusted by leading Indian and global brands across diverse industries,
          Prem Industries delivers reliable manufacturing solutions through
          consistent quality, engineering expertise and scalable production
          capabilities.
        </p>
      </div>
    </section>
  );
}
