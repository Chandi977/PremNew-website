import type { Metadata } from "next";

import Image from "next/image";
import { Cog, Factory, PackageCheck } from "lucide-react";
import { Open_Sans, Rubik } from "next/font/google";

import {
  AboutSectionReveal,
  FirstFoldHero,
} from "@/components/about/AboutFirstFold";
import { AboutLegacyBehavior } from "@/components/about/AboutSections";
import SeoPageScripts from "@/components/common/SeoPageScripts";

const rubik = Rubik({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-about-display",
  display: "swap",
});

const openSans = Open_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-about-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "About Prem Industries India Limited | Company Profile",
  description:
    "About Prem Industries India Limited: established in 1977, a diversified manufacturing company and Indian manufacturing group with expertise in packaging, sheet metal fabrication, injection moulding, steel processing and OEM manufacturing. Explore our company profile, manufacturing legacy, capabilities and leadership.",
  keywords: [
    "Prem Industries India Limited company profile",
    "About Prem Industries India Limited",
    "manufacturing company history India",
    "Prem Industries established 1977",
    "industrial manufacturing group India",
  ],
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About Prem Industries India Limited | Company Profile",
    description:
      "About Prem Industries India Limited: established in 1977, a diversified manufacturing company serving packaging, sheet metal, injection moulding, steel processing and OEM manufacturing.",
    url: "/about",
  },
  twitter: {
    title: "About Prem Industries India Limited | Company Profile",
    description:
      "About Prem Industries India Limited: established in 1977, a diversified manufacturing company serving packaging, sheet metal, injection moulding, steel processing and OEM manufacturing.",
  },
};

export default function AboutPage() {
  return (
    <div
      className={`industify-next-body about-page-wrapper ${rubik.variable} ${openSans.variable}`}
      suppressHydrationWarning
    >
      <SeoPageScripts
        route="/about"
        title="About Prem Industries India Limited | Company Profile"
        description="About Prem Industries India Limited: established in 1977, a diversified manufacturing company with expertise in packaging, sheet metal fabrication, injection moulding, steel processing and OEM manufacturing."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "About Us", href: "/about" },
        ]}
        image="/about/vision.jpg"
      />
      <AboutLegacyBehavior />
      <FirstFoldHero as="div" className="about-hero-fold" defaultOffset={138}>
        <div className="pm-legacy-part">
          <div className="fn_cs_hero_header">
            <nav
              aria-label="About page breadcrumb"
              className="about-page-breadcrumb about-page-breadcrumb--hero"
            >
              <ol>
                <li className="about-page-breadcrumb-item">
                  <a href="/">Home</a>
                  <span
                    className="about-page-breadcrumb-sep"
                    aria-hidden="true"
                  >
                    /
                  </span>
                </li>
                <li className="about-page-breadcrumb-item">
                  <span aria-current="page">About Us</span>
                </li>
              </ol>
            </nav>
            <div className="container">
              <div className="content_holder max450">
                <div className="title_holder">
                  <h1>About Us</h1>
                  <p>
                    Established in 1977, Prem Industries India Limited stands as
                    a pioneering force in the realm of product packaging
                    solutions. From its inception, the company has been
                    dedicated to innovation, quality, and client satisfaction,
                    earning a stellar reputation in the industry. With an
                    unwavering commitment to excellence, we specialize in an
                    array of packaging offerings, catering to diverse industry
                    needs worldwide.
                  </p>
                </div>
                <div className="btn_holder fn_cs_lightgallery">
                  <a className="discover" href="/services">
                    Established in 1977
                  </a>
                  <span
                    className="video lightbox"
                    data-src="/sheetmetal/Comp%201_1.mp4"
                  >
                    <span className="icon"></span>
                    <span className="text">Corporate video</span>
                  </span>
                </div>
              </div>
            </div>
            <div className="bg_holder">
              <div
                className="o_img"
                data-bg-img="/about/vision.jpg"
                style={{
                  backgroundImage: "url('/about/vision.jpg')",
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  backgroundRepeat: "no-repeat",
                }}
              ></div>
              <div className="o_color"></div>
            </div>
          </div>

          <div className="fn_cs_info_list full" data-cols="3">
            <div className="container">
              <div className="list">
                <ul>
                  <li>
                    <div className="item">
                      <span className="icon" aria-hidden="true">
                        <Factory size={20} strokeWidth={1.9} />
                      </span>
                      <h3>Prem Industries India Limited</h3>
                      <p>Established in 1977</p>
                    </div>
                  </li>
                  <li>
                    <div className="item">
                      <span className="icon" aria-hidden="true">
                        <Cog size={20} strokeWidth={1.9} />
                      </span>
                      <h3>Advanced Technology Integration</h3>
                      <p></p>
                    </div>
                  </li>
                  <li>
                    <div className="item">
                      <span className="icon" aria-hidden="true">
                        <PackageCheck size={20} strokeWidth={1.9} />
                      </span>
                      <h3></h3>
                      <p>
                        To pioneer innovative, eco-conscious packaging
                        solutions, fostering enduring partnerships and enhancing
                        brand value.
                      </p>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </FirstFoldHero>
      <section
        className="about-page-section"
        aria-labelledby="about-mission-title"
      >
        <div className="about-page-shell">
          <AboutSectionReveal>
            <div className="about-page-grid">
              <div className="about-page-content">
                <h2 id="about-mission-title" className="about-page-heading">
                  To pioneer innovative, eco-conscious packaging solutions,
                  fostering enduring partnerships and enhancing brand value.
                </h2>
                <span className="about-page-heading-rule" aria-hidden="true" />
                <div className="about-page-copy">
                  <p>
                    Currently, there are about 800+ employees in Prem
                    Industries. We have four specialised manufacturing units
                    covering 4,75,000 square feet. These units incorporate the
                    finest technologies from around the world. Our 6 warehousing
                    locations for raw materials and finished goods cover
                    1,00,000 square feet in North India.
                  </p>
                  <p>
                    We craft our products using premium quality raw materials
                    and state-of-the-art technology, strictly adhering to
                    established quality standards and norms. Sourcing materials
                    from the most reputable vendors ensures the integrity of our
                    components. To accommodate large-scale and urgent orders,
                    our well-equipped manufacturing units are geared to meet
                    customer demands efficiently.
                  </p>
                </div>
              </div>
              <div className="about-page-media about-page-media--facility">
                <div className="about-page-media-inner">
                  <Image
                    src="/sheetmetal/about.jpg"
                    alt="Aerial view of Prem Industries India Limited manufacturing unit with solar rooftop"
                    fill
                    priority
                    sizes="(max-width: 980px) 100vw, 46vw"
                    className="about-page-image about-page-image--center"
                  />
                </div>
              </div>
            </div>
          </AboutSectionReveal>
          <AboutSectionReveal delay={0.08}>
            <div className="about-page-stats" aria-label="Company scale">
              <div className="about-page-stat">
                <span className="about-page-stat-value">4</span>
                <span className="about-page-stat-label">Documented Units</span>
              </div>
              <div className="about-page-stat">
                <span className="about-page-stat-value">Uttar Pradesh</span>
                <span className="about-page-stat-label">
                  Manufacturing Region
                </span>
              </div>
              <div className="about-page-stat about-page-vision">
                <h3 className="about-page-vision-title">Our Vision</h3>
                <p className="about-page-vision-copy">
                  Envisioning a future where packaging solutions empower
                  businesses, inspire sustainability, and exceed expectations.
                </p>
              </div>
            </div>
          </AboutSectionReveal>
        </div>
      </section>
      <div className="pm-legacy-part">
        <div className="fn_cs_info_rating">
          <div className="container">
            <div className="inner">
              <div className="left_part">
                <div className="title_holder">
                  <h3 className="l_title">Excellence</h3>
                  <p className="l_desc">
                    To pioneer innovative, eco-conscious packaging solutions,
                    fostering enduring partnerships and enhancing brand value.
                  </p>
                </div>
                <div className="l_video fn_cs_lightgallery">
                  <span
                    className="lightbox"
                    data-src="/sheetmetal/Comp%201_1.mp4"
                  >
                    <span className="icon">
                      <img
                        className="fn__svg"
                        src="/svg/play-video.svg"
                        alt="svg"
                      />
                    </span>
                    <span className="text">View Company Promo Video</span>
                  </span>
                </div>
              </div>
              <div className="middle_part">
                <div className="m_in">
                  <div className="rating_holder">
                    <div className="r_header"></div>
                    <div className="r_footer"></div>
                    <a href="#prem-excellence" aria-label="Prem Industries legacy"></a>
                    <img className="fn__svg" src="/svg/stars.svg" alt="" />
                    <h3 className="rating_number">50+</h3>
                    <h3 className="rating_text">Years Legacy</h3>
                  </div>
                  <div
                    className="tagline_holder"
                    style={{ height: "310.969px" }}
                  >
                    <div className="tl_inner">
                      <span>Prem Industries Since 1977</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="right_part">
                <div
                  className="o_img"
                  data-bg-img="/img/about/rating_bg.jpg"
                  style={{ backgroundImage: "url('/about/value.jpg')" }}
                ></div>
                <div className="o_color"></div>
              </div>
            </div>
          </div>
        </div>

        <div className="service_section_2">
          <div className="fn_cs_main_title">
            <div className="container">
              <div className="title_holder">
                <h3>+ OEM-ready execution discipline</h3>
              </div>
            </div>
          </div>

          <div className="fn_cs_services">
            <div className="container">
              <div className="list">
                <ul>
                  <li>
                    <div className="item">
                      <a href="/packaging"></a>
                      <span className="bg1"></span>
                      <span className="bg2"></span>
                      <span className="icon">
                        <span></span>
                        <img
                          className="fn__svg"
                          src="/svg/service/learning.svg"
                          alt="svg"
                        />
                      </span>
                      <h3>
                        + Scale with delivery confidence
                        <br />
                        Precision-Driven Manufacturing
                      </h3>
                      <p>
                        Envisioning a future where packaging solutions empower
                        businesses, inspire sustainability, and exceed
                        expectations.
                      </p>
                      <span className="arrow">
                        <img
                          className="fn__svg"
                          src="/svg/arrow-r.svg"
                          alt="svg"
                        />
                      </span>
                    </div>
                  </li>
                  <li>
                    <div className="item">
                      <a href="/oem-manufacturing-india"></a>
                      <span className="bg1"></span>
                      <span className="bg2"></span>
                      <span className="icon">
                        <span></span>
                        <img
                          className="fn__svg"
                          src="/svg/service/drawing.svg"
                          alt="svg"
                        />
                      </span>
                      <h3>Scalable Production Capability</h3>
                      <p>
                        Corrugation - Offset Print - Rigid Boxes - Flexible
                        Solutions - Labels & Tapes - Steel - Metal Components
                      </p>
                      <span className="arrow">
                        <img
                          className="fn__svg"
                          src="/svg/arrow-r.svg"
                          alt="svg"
                        />
                      </span>
                    </div>
                  </li>
                  <li>
                    <div className="item">
                      <a href="/injection-molding"></a>
                      <span className="bg1"></span>
                      <span className="bg2"></span>
                      <span className="icon">
                        <span></span>
                        <img
                          className="fn__svg"
                          src="/svg/service/tower-crane.svg"
                          alt="svg"
                        />
                      </span>
                      <h3>
                        Quality &amp; Compliance Standards
                        <br />
                        Trusted Industrial Partnerships
                      </h3>
                      <p>
                        We focus on high-precision manufacturing across sheet
                        metal fabrication and injection moulding, ensuring
                        dimensional accuracy, repeatability, and consistent
                        product quality for every production cycle.
                      </p>
                      <span className="arrow">
                        <img
                          className="fn__svg"
                          src="/svg/arrow-r.svg"
                          alt="svg"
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
                  Built for precision tooling, custom fabrication &amp;
                  large-scale production.
                </h3>
                <p>
                  Our processes are designed for both low-volume prototyping and
                  high-volume manufacturing, helping businesses scale
                  efficiently with reliable lead times and optimized production
                  workflows.
                </p>
              </div>
              <div className="link_holder">
                Excellence, Integrity, Innovation, Customer Focus,
                Sustainability
              </div>
            </div>
          </div>
        </div>

        <div className="fn_cs_project_sticky_full">
          <div className="inner">
            <div className="left_part">
              <div className="fn_cs_sticky_section">
                <h3>Trusted Industrial Partner — Quality Driven Systems</h3>
                <p>
                  We have created an efficient ecosystem to stay compliant and
                  deliver packaging solutions consistently to achieve customer
                  satisfaction. We have cutting-edge equipment that complies
                  with international standards and an internal setup for
                  everything needed to make a range of packaging. We have labs
                  and quality testing machines/equipment with experts operating
                  them.
                </p>
                <a href="/case-studies">Focused On Execution</a>
              </div>
            </div>
            <div className="right_part">
              <div className="fn_cs_sticky_section">
                <ul>
                  <li>
                    <div className="item">
                      <div className="img_holder">
                        <img
                          src="/sheetmetal/fabrication-process.jpg"
                          alt="OEM and industrial partnerships"
                        />
                        <div
                          className="abs_img"
                          data-bg-img="/sheetmetal/fabrication-process.jpg"
                          style={{
                            backgroundImage:
                              "url('/sheetmetal/fabrication-process.jpg')",
                          }}
                        ></div>
                        <a href="/case-studies/sheet-metal-automotive-bracket-line"></a>
                      </div>
                      <div className="title_holder">
                        <h3>
                          <a href="/case-studies/sheet-metal-automotive-bracket-line">
                            OEM &amp; Industrial Partnerships
                          </a>
                        </h3>
                        <span className="desc">
                          We build long-term partnerships with OEMs, suppliers,
                          and industrial clients by ensuring transparency,
                          on-time delivery, and consistent engineering support.
                        </span>
                        <p>
                          <a href="/case-studies/sheet-metal-automotive-bracket-line">
                            <span className="text">Get In Touch</span>
                            <span className="arrow">
                              <img
                                className="fn__svg"
                                src="/svg/arrow-r.svg"
                                alt="svg"
                              />
                            </span>
                          </a>
                        </p>
                      </div>
                    </div>
                  </li>
                  <li>
                    <div className="item">
                      <div className="img_holder">
                        <img
                          src="/injectionmolding/machine.png"
                          alt="Precision injection moulding"
                        />
                        <div
                          className="abs_img"
                          data-bg-img="/injectionmolding/machine.png"
                          style={{
                            backgroundImage:
                              "url('/injectionmolding/machine.png')",
                          }}
                        ></div>
                        <a href="/case-studies/injection-molding-appliance-housing"></a>
                      </div>
                      <div className="title_holder">
                        <h3>
                          <a href="/case-studies/injection-molding-appliance-housing">
                            Precision Injection Moulding
                          </a>
                        </h3>
                        <span className="desc">
                          High-precision manufacturing across injection moulding
                          and sheet metal fabrication, backed by in-house
                          tool-room support.
                        </span>
                        <p>
                          <a href="/case-studies/injection-molding-appliance-housing">
                            <span className="text">View Case Study</span>
                            <span className="arrow">
                              <img
                                className="fn__svg"
                                src="/svg/arrow-r.svg"
                                alt="svg"
                              />
                            </span>
                          </a>
                        </p>
                      </div>
                    </div>
                  </li>
                  <li>
                    <div className="item">
                      <div className="img_holder">
                        <img
                          src="/about/about.jpg"
                          alt="Prem Industries established in 1977"
                        />
                        <div
                          className="abs_img"
                          data-bg-img="/about/about.jpg"
                          style={{ backgroundImage: "url('/about/about.jpg')" }}
                        ></div>
                        <a href="/case-studies/coil-processing-fast-turnaround"></a>
                      </div>
                      <div className="title_holder">
                        <h3>
                          <a href="/case-studies/coil-processing-fast-turnaround">
                            Established in 1977
                          </a>
                        </h3>
                        <span className="desc">
                          Decades of integrated packaging, coil processing, and
                          industrial manufacturing expertise serving leading
                          brands.
                        </span>
                        <p>
                          <a href="/case-studies/coil-processing-fast-turnaround">
                            <span className="text">View Case Study</span>
                            <span className="arrow">
                              <img
                                className="fn__svg"
                                src="/svg/arrow-r.svg"
                                alt="svg"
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
                      We have created an efficient ecosystem to stay compliant
                      and deliver packaging solutions consistently to achieve
                      customer satisfaction. We have cutting-edge equipment that
                      complies with international standards and an internal
                      setup for everything needed to make a range of packaging.
                      We have labs and quality testing machines/equipment with
                      experts operating them.
                    </p>
                  </div>
                  <div className="bottom_section">
                    <div className="link_block">
                      <a href="/contact">Prem Industries India Limited</a>
                    </div>
                    <div className="tfree_block">
                      <p>Established in 1977</p>
                    </div>
                  </div>
                </div>
                <div className="img_wrap">
                  <span></span>
                  <img
                    src="/sheetmetal/press-new.jpg"
                    alt="Prem Industries manufacturing support"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="prem-asset-section">
          <div className="prem-asset-inner">
            <p className="prem-asset-eyebrow">Our group</p>
            <h2 className="prem-asset-title">One Group, Many Capabilities</h2>
            <p className="prem-asset-lede">
              Prem Industries India Limited brings packaging, injection moulding
              and sheet metal manufacturing together in one process-led group.
            </p>
            <div className="prem-asset-grid">
              <figure className="prem-asset-card">
                <img
                  src="/about/prem-group.png"
                  alt="Prem Industries group companies"
                  loading="lazy"
                />
              </figure>
              <figure className="prem-asset-card">
                <img
                  src="/home/hero.png"
                  alt="Prem Industries leadership office"
                  loading="lazy"
                />
              </figure>
              <figure className="prem-asset-card">
                <img
                  src="/sheetmetal/sustainability.jpg"
                  alt="Sustainable manufacturing at Prem Industries"
                  loading="lazy"
                />
              </figure>
              <figure className="prem-asset-card">
                <img
                  src="/sheetmetal/infrastructure/bg.jpg"
                  alt="Prem Industries production facility"
                  loading="lazy"
                />
              </figure>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
