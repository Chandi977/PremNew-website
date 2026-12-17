"use client";

import Image from "next/image";
import Link from "next/link";

import {
  AboutSectionReveal,
  FirstFoldHero,
} from "@/components/sections/AboutFirstFold";
import "@/styles/components/about-page.css";

interface SustainabilityPageProps {
  title: string;
  lede: string;
  heroImage: string;
  heroImageAlt: string;
}

export function SustainabilityView({
  lede,
  heroImage,
}: SustainabilityPageProps) {
  return (
    <div
      className="industify-next-body about-page-wrapper sustainability-page-wrapper"
      suppressHydrationWarning
    >
      <FirstFoldHero as="div" className="about-hero-fold" defaultOffset={138}>
        <div className="pm-legacy-part">
          <div className="fn_cs_hero_header">
            <nav
              aria-label="Sustainability page breadcrumb"
              className="about-page-breadcrumb about-page-breadcrumb--hero"
            >
              <ol>
                <li className="about-page-breadcrumb-item">
                  <Link href="/">Home</Link>
                  <span
                    className="about-page-breadcrumb-sep"
                    aria-hidden="true"
                  >
                    /
                  </span>
                </li>
                <li className="about-page-breadcrumb-item">
                  <span aria-current="page">Sustainability</span>
                </li>
              </ol>
            </nav>

            <div className="container">
              <div className="content_holder max450">
                <div className="title_holder">
                  <h1>Sustainable Manufacturing</h1>
                  <p>{lede}</p>
                </div>
                <div className="btn_holder">
                  <a className="discover" href="#sustainability-overview">
                    Green Initiative Roadmap
                  </a>
                </div>
              </div>
            </div>

            <div className="bg_holder">
              <div
                className="o_img"
                data-bg-img={heroImage}
                style={{
                  backgroundImage: `url('${heroImage}')`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  backgroundRepeat: "no-repeat",
                }}
              />
              <div className="o_color" />
            </div>
          </div>
        </div>
      </FirstFoldHero>

      <section
        id="sustainability-overview"
        className="about-page-section"
        aria-labelledby="sustainability-mission-title"
      >
        <div className="about-page-shell">
          <AboutSectionReveal>
            <div className="about-page-grid">
              <div className="about-page-content">
                <h2
                  id="sustainability-mission-title"
                  className="about-page-heading"
                >
                  Policy-anchored environmental stewardship across every
                  manufacturing unit.
                </h2>
                <span className="about-page-heading-rule" aria-hidden="true" />
                <div className="about-page-copy">
                  <p>
                    Prem Industries India Limited adopts an integrated approach
                    to sustainability across packaging, sheet metal, injection
                    moulding, and steel processing — powered by 400MW of
                    installed solar energy (scaling to 500MW by 2030) and Zero
                    Water Discharge across all facilities.
                  </p>
                  <p>
                    Our facilities eliminate liquid waste through pretreatment,
                    filtration, evaporation, and crystallization, while
                    operating a dedicated plastic recycling unit and Extended
                    Producer Responsibility (EPR) framework validated under
                    Central Pollution Control Board (CPCB) guidelines.
                  </p>
                </div>
              </div>

              <div className="about-page-media">
                <div className="about-page-media-inner">
                  <Image
                    src="/sustainability/units-collage.webp"
                    alt="Prem Industries manufacturing units with rooftop solar power"
                    fill
                    priority
                    sizes="(max-width: 980px) 100vw, 55vw"
                    className="about-page-image"
                  />
                </div>
              </div>
            </div>
          </AboutSectionReveal>

          <AboutSectionReveal delay={0.08}>
            <div
              className="about-page-stats sus-milestones-grid"
              aria-label="Sustainability milestones"
            >
              <div className="about-page-stat">
                <span className="about-page-stat-value">400MW</span>
                <span className="about-page-stat-label">
                  Solar Power Installed
                </span>
              </div>
              <div className="about-page-stat">
                <span className="about-page-stat-value">500MW</span>
                <span className="about-page-stat-label">
                  2030 Clean Energy Target
                </span>
              </div>
              <div className="about-page-stat">
                <span className="about-page-stat-value">Zero</span>
                <span className="about-page-stat-label">
                  Water Discharge Across Units
                </span>
              </div>
              <div className="about-page-stat about-page-vision">
                <h3 className="about-page-vision-title">
                  Certified Compliance
                </h3>
                <p className="about-page-vision-copy">
                  CPCB-validated EPR, FSC, Sedex, BRCS, GMP, cGMP, ISO
                  22000:2018, ISO 14001:2015, and ISO 9001:2015.
                </p>
              </div>
            </div>
          </AboutSectionReveal>
        </div>
      </section>

      <div className="pm-legacy-part">
        <div className="service_section_2">
          <div className="fn_cs_main_title">
            <div className="container">
              <div className="title_holder">
                <h3>+ Core sustainability pillars</h3>
              </div>
            </div>
          </div>

          <div className="fn_cs_services">
            <div className="container">
              <div className="list">
                <ul>
                  <li>
                    <div className="item">
                      <a href="#solar-clean-energy" aria-label="400MW Solar Plant Installed"></a>
                      <span className="bg1"></span>
                      <span className="bg2"></span>
                      <span className="icon">
                        <span></span>
                        <img
                          className="fn__svg"
                          src="/svg/service/learning.svg"
                          alt=""
                        />
                      </span>
                      <h3>
                        + Renewable Power
                        <br />
                        400MW Solar Plant Installed
                      </h3>
                      <p>
                        Generating clean electricity across manufacturing
                        operations, with planned expansion to 500MW by 2030 to
                        steadily lower our carbon footprint.
                      </p>
                      <span className="arrow">
                        <img
                          className="fn__svg"
                          src="/svg/arrow-r.svg"
                          alt=""
                        />
                      </span>
                    </div>
                  </li>

                  <li>
                    <div className="item">
                      <a href="#zero-water-discharge" aria-label="Zero Water Discharge"></a>
                      <span className="bg1"></span>
                      <span className="bg2"></span>
                      <span className="icon">
                        <span></span>
                        <img
                          className="fn__svg"
                          src="/svg/service/drawing.svg"
                          alt=""
                        />
                      </span>
                      <h3>Zero Water Discharge</h3>
                      <p>
                        Every facility operates closed-loop liquid waste
                        elimination using pretreatment, filtration, evaporation,
                        and crystallization.
                      </p>
                      <span className="arrow">
                        <img
                          className="fn__svg"
                          src="/svg/arrow-r.svg"
                          alt=""
                        />
                      </span>
                    </div>
                  </li>

                  <li>
                    <div className="item">
                      <a href="#plastic-recycling-epr" aria-label="Plastic Recycling and EPR"></a>
                      <span className="bg1"></span>
                      <span className="bg2"></span>
                      <span className="icon">
                        <span></span>
                        <img
                          className="fn__svg"
                          src="/svg/service/tower-crane.svg"
                          alt=""
                        />
                      </span>
                      <h3>
                        Plastic Recycling
                        <br />
                        CPCB-Validated EPR
                      </h3>
                      <p>
                        Dedicated plastic recycling unit reducing landfill
                        waste, paired with Extended Producer Responsibility under
                        CPCB guidelines.
                      </p>
                      <span className="arrow">
                        <img
                          className="fn__svg"
                          src="/svg/arrow-r.svg"
                          alt=""
                        />
                      </span>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div className="fn_cs_call_to_action">
          <div className="container">
            <div className="cta_holder">
              <div className="title_holder">
                <h3>
                  Responsible manufacturing across packaging, sheet metal &amp;
                  injection moulding.
                </h3>
                <p>
                  Our environmental management systems are designed for
                  long-term resource efficiency, closed-loop water recovery, and
                  verified compliance across global supply chains.
                </p>
              </div>
              <div className="link_holder">
                FSC · Sedex · BRCS · GMP · cGMP · ISO 22000 · ISO 14001 · ISO
                9001
              </div>
            </div>
          </div>
        </div>

        <div className="fn_cs_project_sticky_full">
          <div className="inner">
            <div className="left_part">
              <div className="fn_cs_sticky_section">
                <h3>Our Green Initiative Roadmap &amp; Impact</h3>
                <p>
                  From clean solar power generation and zero liquid discharge to
                  in-house plastic recycling and CPCB-validated Extended
                  Producer Responsibility, every Prem Industries unit is built
                  for measurable environmental accountability.
                </p>
                <Link href="/quality">Quality &amp; Compliance</Link>
              </div>
            </div>

            <div className="right_part">
              <div className="fn_cs_sticky_section">
                <ul>
                  <li id="solar-clean-energy">
                    <div className="item">
                      <div className="img_holder">
                        <img
                          src="unit/Unit4.webp"
                          alt="Clean solar power generation and renewable energy"
                        />
                        <div
                          className="abs_img"
                          data-bg-img="unit/Unit4.webp"
                          style={{
                            backgroundImage:
                              "url('/unit/Unit4.webp')",
                            backgroundSize: "cover",
                            backgroundPosition: "center",
                          }}
                        />
                        <a href="#solar-clean-energy" aria-label="400MW Solar Plant Installed"></a>
                      </div>
                      <div className="title_holder">
                        <h3>
                          <a href="#solar-clean-energy">
                            400MW Solar Plant Installed
                          </a>
                        </h3>
                        <span className="desc">
                          With 400MW of solar power capacity installed across
                          our operations, Prem Industries is planning to expand
                          to 500MW by 2030 to power manufacturing with clean
                          renewable electricity.
                        </span>
                        <p>
                          <Link href="/infrastructure">
                            <span className="text">Explore Infrastructure</span>
                            <span className="arrow">
                              <img
                                className="fn__svg"
                                src="/svg/arrow-r.svg"
                                alt=""
                              />
                            </span>
                          </Link>
                        </p>
                      </div>
                    </div>
                  </li>

                  <li id="zero-water-discharge">
                    <div className="item">
                      <div className="img_holder">
                        <img
                          src="/sustainability/zero-water-discharge.webp"
                          alt="Zero water discharge and closed-loop water recovery"
                        />
                        <div
                          className="abs_img"
                          data-bg-img="/sustainability/zero-water-discharge.webp"
                          style={{
                            backgroundImage:
                              "url('/sustainability/zero-water-discharge.webp')",
                            backgroundSize: "cover",
                            backgroundPosition: "center",
                          }}
                        />
                        <a href="#zero-water-discharge" aria-label="Zero Water Discharge"></a>
                      </div>
                      <div className="title_holder">
                        <h3>
                          <a href="#zero-water-discharge">
                            Zero Water Discharge
                          </a>
                        </h3>
                        <span className="desc">
                          Every manufacturing facility operates a closed-loop
                          liquid waste elimination system combining
                          pretreatment, filtration, evaporation, and
                          crystallization.
                        </span>
                        <p>
                          <Link href="/locations">
                            <span className="text">View Our Units</span>
                            <span className="arrow">
                              <img
                                className="fn__svg"
                                src="/svg/arrow-r.svg"
                                alt=""
                              />
                            </span>
                          </Link>
                        </p>
                      </div>
                    </div>
                  </li>

                  <li id="plastic-recycling-epr">
                    <div className="item">
                      <div className="img_holder">
                        <img
                          src="/sustainability/plastic-recycling-epr.webp"
                          alt="Plastic recycling unit and CPCB-validated EPR accountability"
                        />
                        <div
                          className="abs_img"
                          data-bg-img="/sustainability/plastic-recycling-epr.webp"
                          style={{
                            backgroundImage:
                              "url('/sustainability/plastic-recycling-epr.webp')",
                            backgroundSize: "cover",
                            backgroundPosition: "center",
                          }}
                        />
                        <a href="#plastic-recycling-epr" aria-label="Plastic Recycling and EPR"></a>
                      </div>
                      <div className="title_holder">
                        <h3>
                          <a href="#plastic-recycling-epr">
                            Plastic Recycling &amp; EPR
                          </a>
                        </h3>
                        <span className="desc">
                          Our dedicated plastic recycling unit recovers and
                          reprocesses waste to reduce landfill dependency,
                          paired with CPCB-validated Extended Producer
                          Responsibility.
                        </span>
                        <p>
                          <a
                            href="/certificate/EPR.pdf"
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <span className="text">View EPR Certificate</span>
                            <span className="arrow">
                              <img
                                className="fn__svg"
                                src="/svg/arrow-r.svg"
                                alt=""
                              />
                            </span>
                          </a>
                        </p>
                      </div>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div className="support_section_2">
          <div className="fn_cs_support_block" data-icon-type="none">
            <div className="container">
              <div className="support_block">
                <div className="content">
                  <div className="desc">
                    <p>
                      Prem Industries India Limited is committed to transparent
                      product lifecycle accountability — backed by CPCB-validated
                      Extended Producer Responsibility (EPR) and certified
                      under FSC, Sedex, BRCS Packaging Materials, GMP, cGMP,
                      ISO 22000:2018, ISO 14001:2015, and ISO 9001:2015.
                    </p>
                  </div>
                  <div className="bottom_section">
                    <div className="link_block">
                      <Link href="/contact">Partner With Prem Industries</Link>
                    </div>
                    <div className="tfree_block">
                      <p>400MW Solar · Zero Water Discharge</p>
                    </div>
                  </div>
                </div>
                <div className="img_wrap">
                  <span></span>
                  <img
                    src="/certificate/EPR-1.webp"
                    alt="CPCB Extended Producer Responsibility Certificate"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        :global(.sustainability-page-wrapper .about-page-media) {
          aspect-ratio: 16 / 9;
          min-height: 0;
        }

        :global(.sustainability-page-wrapper .about-page-image) {
          object-fit: cover;
          object-position: center;
        }

        @media (max-width: 980px) {
          :global(.sustainability-page-wrapper .about-page-media) {
            --cut: 20px;
            min-height: 0;
            height: auto;
            aspect-ratio: 16 / 9;
          }
        }

        :global(.sustainability-page-wrapper .about-page-section) {
          padding-bottom: clamp(24px, 3vw, 36px);
        }

        :global(.sustainability-page-wrapper .service_section_2) {
          padding: clamp(32px, 3.5vw, 52px) 0 clamp(64px, 5vw, 88px);
        }

        :global(.sustainability-page-wrapper .fn_cs_call_to_action .link_holder) {
          color: #ffffff;
        }

        :global(.sustainability-page-wrapper .sus-milestones-grid) {
          grid-template-columns:
            minmax(140px, 0.7fr)
            minmax(140px, 0.7fr)
            minmax(140px, 0.7fr)
            minmax(0, 1.5fr);
          align-items: start;
          border-top: 0;
          border-bottom: 0;
          padding-bottom: 0;
        }

        :global(.sustainability-page-wrapper .sus-milestones-grid .about-page-stat),
        :global(.sustainability-page-wrapper .sus-milestones-grid .about-page-stat + .about-page-stat) {
          border-left: 0;
          border-top: 0;
          padding-top: 0;
        }

        @media (max-width: 980px) {
          :global(.sustainability-page-wrapper .sus-milestones-grid) {
            grid-template-columns: repeat(3, minmax(0, 1fr));
            gap: 24px 16px;
          }

          :global(.sustainability-page-wrapper .sus-milestones-grid .about-page-stat) {
            padding-inline: 0;
          }

          :global(.sustainability-page-wrapper .sus-milestones-grid .about-page-vision) {
            grid-column: 1 / -1;
          }
        }

        @media (max-width: 640px) {
          :global(.sustainability-page-wrapper .sus-milestones-grid) {
            grid-template-columns: repeat(3, minmax(0, 1fr));
            gap: 20px 12px;
          }

          :global(.sustainability-page-wrapper .sus-milestones-grid .about-page-stat) {
            padding-inline: 0;
            padding-top: 0;
            border: 0;
          }

          :global(.sustainability-page-wrapper .sus-milestones-grid .about-page-stat-value) {
            font-size: clamp(1.25rem, 5vw, 1.75rem);
          }

          :global(.sustainability-page-wrapper .sus-milestones-grid .about-page-stat-label) {
            font-size: 11.5px;
          }

          :global(.sustainability-page-wrapper .sus-milestones-grid .about-page-vision) {
            grid-column: 1 / -1;
            padding-inline: 0;
            padding-top: 0;
            border: 0;
          }
        }
      `}</style>
    </div>
  );
}
