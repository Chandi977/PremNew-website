import Image from "next/image";
import Link from "next/link";

export interface BreadcrumbItem {
  label: string;
  href: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
}

interface HeroProps {
  alt: string;
  className?: string;
  image: string;
  lede: string;
  title: string;
}

interface FigureProps {
  alt: string;
  caption?: string;
  className?: string;
  imageClassName?: string;
  sizes?: string;
  src: string;
}

export function ConsistencyBreadcrumb({ items }: BreadcrumbProps) {
  return (
    <nav aria-label="Breadcrumb" className="pc-breadcrumb">
      <ol className="pc-shell">
        {items.map((item, index) => {
          const isCurrent = index === items.length - 1;

          return (
            <li key={item.href}>
              {isCurrent ? (
                <span aria-current="page">{item.label}</span>
              ) : (
                <Link href={item.href}>{item.label}</Link>
              )}
              {!isCurrent ? <span aria-hidden="true">/</span> : null}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

export function ConsistencyHero({
  alt,
  className = "",
  image,
  lede,
  title,
}: HeroProps) {
  return (
    <header className={`pc-hero ${className}`}>
      <Image
        src={image}
        alt={alt}
        fill
        priority
        sizes="100vw"
        className="pc-hero-image"
      />
      <div className="pc-shell pc-hero-inner">
        <div className="pc-hero-text">
          <h1>{title}</h1>
          <p>{lede}</p>
        </div>
      </div>
    </header>
  );
}

export function ConsistencyFigure({
  alt,
  caption,
  className = "",
  imageClassName = "",
  sizes = "(max-width: 650px) 100vw, 50vw",
  src,
}: FigureProps) {
  return (
    <figure className={`pc-figure ${className}`}>
      <div className={`pc-image-frame ${imageClassName}`}>
        <Image src={src} alt={alt} fill sizes={sizes} />
      </div>
      {caption ? <figcaption>{caption}</figcaption> : null}
    </figure>
  );
}

export function ConsistencyArrow({ diagonal = false }: { diagonal?: boolean }) {
  return <span aria-hidden="true">{diagonal ? "↗" : "→"}</span>;
}
