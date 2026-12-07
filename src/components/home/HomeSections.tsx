import Image from "next/image";
import Link from "next/link";

import { homePageData } from "@/app/_shared/pages/home";

import { ArrowRightIcon } from "./ArrowRightIcon";
import {
  HomeColumnReveal,
  HomeSubtitleReveal,
  HomeTitleReveal,
} from "./ScrollMotion";
import "./home-sections.css";

const { divisionCards, about } = homePageData;

export function DivisionCardsSection() {
  return (
    <section
      className="fn_cs_principles_modern pm-principles"
      aria-label="Business divisions"
    >
      <div className="container">
        <div className="inner">
          <div className="shape">
            <span className="shape1" />
            <span className="shape2" />
          </div>
          <ul className="fn_cs_miniboxes">
            {divisionCards.map((card, index) => (
              <li key={card.number}>
                <HomeColumnReveal delay={index * 0.14}>
                  <div className="item">
                    <div className="title_holder">
                      {card.external ? (
                        <a
                          href={card.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="pm-principle-link"
                          aria-label={card.title}
                        >
                          <h3>{card.title}</h3>
                          <p>{card.description}</p>
                          <span className="icon">
                            <ArrowRightIcon />
                          </span>
                        </a>
                      ) : (
                        <Link
                          href={card.href}
                          className="pm-principle-link"
                          aria-label={card.title}
                        >
                          <h3>{card.title}</h3>
                          <p>{card.description}</p>
                          <span className="icon">
                            <ArrowRightIcon />
                          </span>
                        </Link>
                      )}
                    </div>
                    <div className="number_holder">{card.number}</div>
                  </div>
                </HomeColumnReveal>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function AboutSection() {
  return (
    <section
      id="about"
      className="pm-section pm-about"
      aria-labelledby="about-title"
    >
      <div className="pm-shell">
        <div className="pm-about-grid">
          <div className="pm-about-content">
            <HomeTitleReveal>
              <h2 id="about-title" className="pm-about-heading">
                {about.heading}
              </h2>
            </HomeTitleReveal>

            <HomeSubtitleReveal delay={0.08}>
              <div className="pm-about-copy">
                {about.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </HomeSubtitleReveal>

            <HomeColumnReveal delay={0.14}>
              <div className="pm-stats" aria-label={about.ariaLabel}>
                {about.stats.map((stat) => (
                  <div key={stat.label} className="pm-stat">
                    <span className="pm-stat-value">{stat.value}</span>
                    <span className="pm-stat-label">{stat.label}</span>
                  </div>
                ))}
              </div>
            </HomeColumnReveal>

            <HomeSubtitleReveal delay={0.18}>
              <div className="pm-about-actions">
                {about.actions.map((action) => (
                  <Link
                    key={action.href}
                    href={action.href}
                    className={action.className}
                  >
                    {action.label}
                    <ArrowRightIcon />
                  </Link>
                ))}
              </div>
            </HomeSubtitleReveal>
          </div>

          <HomeColumnReveal delay={0.18} className="pm-about-media">
            <div className="pm-about-media-inner">
              <Image
                src={about.image.src}
                alt={about.image.alt}
                fill
                sizes="(max-width: 980px) 100vw, 55vw"
                className="pm-about-image"
              />
            </div>
          </HomeColumnReveal>
        </div>
      </div>
    </section>
  );
}
