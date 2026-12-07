import Image from "next/image";
import Link from "next/link";
import { Open_Sans, Rubik } from "next/font/google";

import { FirstFoldHero } from "@/components/about/AboutFirstFold";
import {
  ConsistencyArrow,
  ConsistencyFigure,
} from "@/components/prem-consistency/ConsistencyPrimitives";
import SeoPageScripts from "@/components/common/SeoPageScripts";
import { buildPageMetadata } from "@/app/_shared/seo";

import "@/styles/prem-consistency-v2.css";
import "./our-journey.css";

const rubik = Rubik({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-oj-display",
  display: "swap",
});

const openSans = Open_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-oj-sans",
  display: "swap",
});

const route = "/about/our-journey" as const;

export const metadata = buildPageMetadata({
  route,
  title: "Our Journey | Prem Industries India Limited",
  description:
    "From packaging beginnings to diversified manufacturing, our journey has been shaped by innovation and investment. Prem Industries India Limited began in 1966 and has expanded across corrugated and rigid boxes, flexible pouches, mailer bags, labels, tapes, and precision-engineered steel fabrication.",
  image: "/img/consistency-v2/journey-01-greater-noida-manufacturing-facility-from-company-catalogue.jpg",
  imageAlt: "Greater Noida manufacturing facility from company catalogue",
});

const foundationMilestones = [
  {
    year: "1977",
    title: "The first corrugation machine",
    description:
      "Installation of the first foot-operated corrugation machine; our first client, Dabur India, came on board in 1978. The catalogue describes this as a long-standing relationship.",
  },
  { year: "2005", title: "Offset printing", description: "Installation of an offset printing setup." },
  { year: "2006", title: "Automated corrugation", description: "The automated corrugation line began." },
  {
    year: "2006–12",
    title: "Technology and expansion",
    description:
      "Phase of expansion, exploring new technologies and manufacturing advancements for the company.",
  },
];

const corporateMilestones = [
  { year: "April 2022", title: "A limited company", description: "Prem Industries became a limited company." },
  {
    year: "June 2022",
    title: "Paper coating division",
    description:
      "The paper coating division started, involving the production of label stocks and specialty tapes.",
  },
  {
    year: "Further expansion",
    title: "Sheet metal components",
    description:
      "Sheet metal component manufacturing expanded in Dadri, Greater Noida. The Unit 4 corporate profile describes a greenfield project to support further expansion when the previous setup had insufficient space.",
  },
];

const turnover = [
  { year: "2018–19", value: 150, label: "₹150 cr" },
  { year: "2019–20", value: 200, label: "₹200 cr" },
  { year: "2020–21", value: 250, label: "₹250 cr" },
  { year: "2021–22", value: 330, label: "₹330 cr" },
  { year: "2022–23", value: 430, label: "₹430 cr" },
];

const values = [
  ["People", "We value, challenge and reward our people."],
  ["Customers", "We put our customers at the centre of what we do."],
  ["Financial performance", "We drive excellent sustainable financial performance."],
  ["Sustainability", "We are committed to leadership in sustainability."],
  ["Family business foundation", "We build our future on a family business foundation."],
];

function Milestones({ items }: { items: Array<{ year: string; title: string; description: string }> }) {
  return (
    <div>
      {items.map((item) => (
        <article className="pc-milestone" key={item.year}>
          <time>{item.year}</time>
          <div>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </div>
        </article>
      ))}
    </div>
  );
}

export default function OurJourneyPage() {
  return (
    <article className={`prem-consistency-page our-journey-page ${rubik.variable} ${openSans.variable}`}>
      <SeoPageScripts
        route={route}
        title="Our Journey | Prem Industries India Limited"
        description="From packaging beginnings to diversified manufacturing, our journey has been shaped by innovation and investment. Prem Industries India Limited began in 1966 and has expanded across corrugated and rigid boxes, flexible pouches, mailer bags, labels, tapes, and precision-engineered steel fabrication."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "About Us", href: "/about" },
          { label: "Our Journey", href: "/about/our-journey" },
        ]}
        image="/img/consistency-v2/journey-01-greater-noida-manufacturing-facility-from-company-catalogue.jpg"
      />
      <FirstFoldHero as="header" className="oj-hero-fold" defaultOffset={121}>
        <div className="oj-hero-header">
          <nav
            aria-label="Our Journey breadcrumb"
            className="oj-hero-breadcrumb"
          >
            <ol>
              <li className="oj-hero-breadcrumb-item">
                <Link href="/">Home</Link>
                <span className="oj-hero-breadcrumb-sep" aria-hidden="true">
                  /
                </span>
              </li>
              <li className="oj-hero-breadcrumb-item">
                <Link href="/about">About Us</Link>
                <span className="oj-hero-breadcrumb-sep" aria-hidden="true">
                  /
                </span>
              </li>
              <li className="oj-hero-breadcrumb-item">
                <span aria-current="page">Our Journey</span>
              </li>
            </ol>
          </nav>

          <div className="oj-hero-container">
            <div className="oj-hero-content">
              <div className="oj-hero-title">
                <h1>Our Journey</h1>
                <p>
                  From packaging beginnings to diversified manufacturing, our
                  journey has been shaped by innovation and investment.
                </p>
              </div>
              <div className="oj-hero-actions">
                <a className="oj-hero-discover" href="#origin">
                  ESTABLISHED IN 1966
                </a>
                <Link className="oj-hero-secondary" href="/about">
                  <span className="oj-hero-secondary-icon" aria-hidden="true">
                    ▶
                  </span>
                  <span className="oj-hero-secondary-text">ABOUT</span>
                </Link>
              </div>
            </div>
          </div>

          <div className="oj-hero-bg" aria-hidden="true">
            <Image
              src="/img/consistency-v2/journey-01-greater-noida-manufacturing-facility-from-company-catalogue.jpg"
              alt="Greater Noida manufacturing facility from company catalogue"
              fill
              priority
              sizes="100vw"
              className="oj-hero-bg-img"
            />
            <div className="oj-hero-bg-scrim" />
          </div>
        </div>
      </FirstFoldHero>

      <section id="origin" className="pc-shell pc-section pc-origin">
        <div className="pc-year-big">1966<span>Established</span></div>
        <div>
          <h2>A legacy built through innovation.</h2>
          <p>Prem Industries India Limited began its journey in 1966. Successive investments in printing, automated corrugation and advanced manufacturing expanded the scope of our business.</p>
          <p>Established with a focus on product packaging, the company has broadened its capabilities across corrugated and rigid boxes, duplex boxes, flexible pouches, mailer bags, labels and tapes, and precision-engineered steel fabrication.</p>
        </div>
      </section>

      <section className="pc-pale">
        <div className="pc-shell pc-section pc-history">
          <div>
            <h2>From foundations to automation.</h2>
            <ConsistencyFigure
              className="pc-cut"
              src="/img/consistency-v2/journey-02-automated-corrugated-board-production-line.jpg"
              alt="Automated corrugated board production line"
              caption="Packaging production line supporting corrugated and industrial operations. Company catalogue photograph; not an archival image."
            />
          </div>
          <Milestones items={foundationMilestones} />
        </div>
      </section>

      <section className="pc-feature pc-dark">
        <ConsistencyFigure
          src="/img/consistency-v2/journey-01-greater-noida-manufacturing-facility-from-company-catalogue.jpg"
          alt="Greater Noida corrugation facility"
          caption="Company catalogue photograph."
          sizes="(max-width: 650px) 100vw, 53vw"
        />
        <div className="pc-feature-copy">
          <span className="pc-year-white">2013</span>
          <h2>Expanding our manufacturing footprint.</h2>
          <p>A new manufacturing facility launched in Greater Noida, Uttar Pradesh, bringing state-of-the-art corrugated box setup and machines from industry-leading innovators together. Technologies were assembled from across the globe.</p>
          <div className="pc-metric">2,00,000 <small>sq. ft.</small></div>
          <p className="pc-small">Facility size at launch</p>
        </div>
      </section>

      <section className="pc-shell pc-section">
        <div className="pc-section-head">
          <h2>Broadening our packaging expertise.</h2>
          <p>From conventional corrugation to specialised packaging.</p>
        </div>
        <div className="pc-two-tiles">
          <article className="pc-unit">
            <ConsistencyFigure src="/img/consistency-v2/journey-04-rigid-box-manufacturing.jpg" alt="Rigid box manufacturing" sizes="(max-width: 650px) 100vw, 46vw" />
            <div className="pc-unit-copy">
              <time className="pc-year-label">2017</time>
              <h3>Rigid box manufacturing</h3>
              <p>Introduction of rigid box manufacturing. Rigid boxes retain their three-dimensional shape and are used for electronics, accessories and luxury products. Different paper textures and finishes support varied customer requirements.</p>
              <Link className="pc-text-link" href="/products">Explore rigid boxes <ConsistencyArrow diagonal /></Link>
            </div>
          </article>
          <article className="pc-unit">
            <ConsistencyFigure src="/img/consistency-v2/journey-05-flexible-packaging.jpg" alt="Flexible packaging" sizes="(max-width: 650px) 100vw, 46vw" />
            <div className="pc-unit-copy">
              <time className="pc-year-label">2019</time>
              <h3>Flexible packaging</h3>
              <p>Started producing tailor-made flexible packaging solutions. The range includes pre-made bags, stand-up pouches and high-performance courier bags for food, pharmacy, home, courier and personal-care applications.</p>
              <Link className="pc-text-link" href="/products/flexible-laminates-pouches">Explore flexible packaging <ConsistencyArrow diagonal /></Link>
            </div>
          </article>
        </div>
      </section>

      <section className="pc-pale">
        <div className="pc-shell pc-section pc-history">
          <div>
            <h2>A new corporate chapter.</h2>
            <ConsistencyFigure
              className="pc-cut"
              src="/img/consistency-v2/journey-06-sheet-metal-manufacturing-photograph.jpg"
              alt="Sheet metal manufacturing photograph"
              caption="Sheet metal press-shop and component manufacturing operations."
            />
          </div>
          <Milestones items={corporateMilestones} />
        </div>
      </section>

      <section className="pc-shell pc-section oj-growth">
        <div>
          <h2>Growth in numbers.</h2>
          <p>The corporate profile records growth in turnover between financial years 2018–19 and 2022–23, alongside expansion into new manufacturing capabilities.</p>
          <div className="pc-metric">₹430 <small>crore</small></div>
          <p className="pc-small">Turnover in FY 2022–23, as reported in the Unit 4 corporate profile. Historical figure, not current revenue.</p>
          <Link className="pc-text-link" href="/about/growth-and-investment">Growth &amp; investment <ConsistencyArrow diagonal /></Link>
        </div>
        <figure className="oj-chart" aria-label="Historical turnover in crore rupees">
          <div className="oj-chart-axis" aria-hidden="true"><span>450</span><span>300</span><span>150</span><span>0</span></div>
          <div className="oj-bars">
            {turnover.map((item) => (
              <div className="oj-bar-column" key={item.year}>
                <strong>{item.label}</strong>
                <div className="oj-bar-track"><div style={{ height: `${(item.value / 450) * 100}%` }} /></div>
                <span>{item.year}</span>
              </div>
            ))}
          </div>
          <figcaption>FY 2018–19 to FY 2022–23 · Unit 4 Profile, p. 7</figcaption>
        </figure>
      </section>

      <section className="pc-pale">
        <div className="pc-shell pc-section">
          <div className="pc-section-head">
            <h2>What continues to drive us.</h2>
            <p>Our values, as described in the company catalogue and corporate profile.</p>
          </div>
          <div className="pc-values-layout">
            <ConsistencyFigure className="pc-cut" src="/img/consistency-v2/journey-07-collaborative-design-team-from-prem-catalogue.jpg" alt="Collaborative design team from Prem catalogue" caption="Company catalogue imagery." />
            <div className="pc-value-list">
              {values.map(([title, description]) => (
                <article key={title}><h3>{title}</h3><p>{description}</p></article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="pc-shell pc-section pc-conclusion">
        <h2>Innovation in action.</h2>
        <div>
          <p>Our vision is to be a trendsetter in the Indian packaging and manufacturing industry, offering class-leading services and innovative products. Our mission is to pioneer innovative, eco-conscious packaging solutions, fostering enduring partnerships and enhancing brand value.</p>
          <Link className="pc-button" href="/infrastructure">Explore manufacturing infrastructure <ConsistencyArrow /></Link>
        </div>
      </section>
    </article>
  );
}
