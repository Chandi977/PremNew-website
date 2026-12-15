import Image from "next/image";
import Link from "next/link";
import { FirstFoldHero } from "@/components/sections/AboutFirstFold";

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

interface AboutHeroProps extends HeroProps {
  breadcrumbs: BreadcrumbItem[];
  primaryHref?: string;
  primaryLabel?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
}

export function ConsistencyAboutHero({
  alt,
  breadcrumbs,
  className = "",
  image,
  lede,
  primaryHref = "#overview",
  primaryLabel = "ESTABLISHED IN 1977",
  secondaryHref = "/about",
  secondaryLabel = "ABOUT",
  title,
}: AboutHeroProps) {
  return (
    <FirstFoldHero as="header" className={`pc-about-hero-fold ${className}`} defaultOffset={121}>
      <div className="pc-about-hero-header">
        <nav aria-label="Breadcrumb" className="pc-about-hero-breadcrumb">
          <ol>
            {breadcrumbs.map((item, index) => {
              const isLast = index === breadcrumbs.length - 1;
              return (
                <li key={item.href} className="pc-about-hero-breadcrumb-item">
                  {isLast ? (
                    <span aria-current="page">{item.label}</span>
                  ) : (
                    <>
                      <Link href={item.href}>{item.label}</Link>
                      <span className="pc-about-hero-breadcrumb-sep" aria-hidden="true">
                        /
                      </span>
                    </>
                  )}
                </li>
              );
            })}
          </ol>
        </nav>

        <div className="pc-about-hero-container">
          <div className="pc-about-hero-content">
            <div className="pc-about-hero-title">
              <h1>{title}</h1>
              <p>{lede}</p>
            </div>
            <div className="pc-about-hero-actions">
              <a className="pc-about-hero-discover" href={primaryHref}>
                {primaryLabel}
              </a>
              <Link className="pc-about-hero-secondary" href={secondaryHref}>
                <span className="pc-about-hero-secondary-icon" aria-hidden="true">
                  ▶
                </span>
                <span>{secondaryLabel}</span>
              </Link>
            </div>
          </div>
        </div>

        <div className="pc-about-hero-bg" aria-hidden="true">
          <Image
            src={image}
            alt={alt}
            fill
            priority
            sizes="100vw"
            className="pc-about-hero-bg-img"
          />
          <div className="pc-about-hero-bg-scrim" />
        </div>
      </div>
    </FirstFoldHero>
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

