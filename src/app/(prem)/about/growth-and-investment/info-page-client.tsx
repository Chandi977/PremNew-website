"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";

import { Rubik, Open_Sans } from "next/font/google";

import {
  AboutSectionReveal,
  FirstFoldHero,
} from "@/components/about/AboutFirstFold";

import "./growth-and-investment.css";

const rubik = Rubik({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-gi-display",
  display: "swap",
});

const openSans = Open_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-gi-sans",
  display: "swap",
});

const breadcrumbs = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Growth & Investment", href: "/about/growth-and-investment" },
];

const investmentMetrics = [
  { value: "₹75 Crore", label: "Initial investment in Unit 4" },
  {
    value: "₹175 Crore",
    label: "Projected investment over three years",
  },
  { value: "100%", label: "Power backup at Unit 4" },
  {
    value: "12,000 MT",
    label: "Documented monthly steel supply",
  },
];

const turnover = [
  { year: "2018–19", value: 150 },
  { year: "2019–20", value: 200 },
  { year: "2020–21", value: 250 },
  { year: "2021–22", value: 330 },
  { year: "2022–23", value: 430 },
];

const priorities = [
  {
    title: "Capacity Expansion",
    body: "Scale manufacturing across our packaging and component units.",
  },
  {
    title: "Technology Upgradation",
    body: "Invest in advanced, automated and efficient production systems.",
  },
  {
    title: "Sustainable Growth",
    body: "Strengthen eco-friendly and resource-efficient operations.",
  },
];

const roadmap = [
  { year: "2025", title: "Green Supply Chain" },
  { year: "2027", title: "Market Leadership" },
  { year: "2030", title: "Carbon Neutrality" },
  { year: "2032", title: "Low-Carbon Steel Products" },
  { year: "2035", title: "Environmental Certifications" },
];

export default function GrowthAndInvestmentPage() {
  const reduced = useReducedMotion();

  return (
    <article className={`growth-page ${rubik.variable} ${openSans.variable}`}>
      <div className="gi-shell">
        <nav aria-label="Breadcrumb" className="gi-breadcrumb">
          <ol>
            {breadcrumbs.map((crumb, index) => {
              const isLast = index === breadcrumbs.length - 1;
              return (
                <li key={crumb.label} className="gi-breadcrumb-item">
                  {isLast ? (
                    <span aria-current="page">{crumb.label}</span>
                  ) : (
                    <>
                      <Link href={crumb.href}>{crumb.label}</Link>
                      <span className="gi-breadcrumb-sep" aria-hidden="true">
                        /
                      </span>
                    </>
                  )}
                </li>
              );
            })}
          </ol>
        </nav>
      </div>

      <FirstFoldHero as="header" className="gi-hero" defaultOffset={198}>
        <div className="gi-hero-visual" aria-hidden="true">
          <Image
            src="/sheetmetal/slitting-1.jpg"
            alt="Steel coil processing equipment inside a Prem Industries manufacturing unit"
            fill
            priority
            sizes="100vw"
            className="gi-cover-image"
          />
          <div className="gi-hero-scrim" />
        </div>
        <div className="gi-shell gi-hero-grid">
          <div className="gi-hero-copy">
            <h1>Growth &amp; Investment</h1>
            <span className="gi-heading-rule" aria-hidden="true" />
            <p className="gi-hero-body">
              Prem Industries India Limited has consistently invested in advanced
              manufacturing technology, specialised infrastructure and skilled
              manpower to strengthen its industrial capabilities. With strategic
              expansion across packaging, sheet metal components and plastic
              injection moulding, the company aims to enhance operational
              efficiency, broaden its manufacturing portfolio and support the
              evolving requirements of industrial and OEM customers.
            </p>
          </div>
        </div>
      </FirstFoldHero>

      <main>
        <section
          className="gi-section gi-highlights"
          aria-labelledby="investment-highlights-title"
        >
          <div className="gi-shell">
            <AboutSectionReveal>
              <h2 id="investment-highlights-title">Investment Highlights</h2>
              <span className="gi-heading-rule" aria-hidden="true" />
            </AboutSectionReveal>
            <AboutSectionReveal delay={0.08}>
              <div className="gi-metrics">
                {investmentMetrics.map((metric) => (
                  <div className="gi-metric" key={metric.label}>
                    <div>
                      <strong className="gi-metric-value">{metric.value}</strong>
                      <p className="gi-metric-label">{metric.label}</p>
                    </div>
                  </div>
                ))}
              </div>
            </AboutSectionReveal>
          </div>
        </section>

        <section className="gi-section gi-evidence" aria-label="Growth evidence">
          <div className="gi-shell">
            <AboutSectionReveal>
              <div className="gi-evidence-grid">
            <div className="gi-turnover">
              <h2>Historical Turnover</h2>
              <span className="gi-heading-rule" aria-hidden="true" />
              <p className="gi-chart-unit">Turnover (₹ crore)</p>
              <figure
                className="gi-chart"
                aria-label="Historical turnover increased from ₹150 crore in 2018–19 to ₹430 crore in 2022–23."
              >
                <div className="gi-chart-scale" aria-hidden="true">
                  {[500, 400, 300, 200, 100, 0].map((tick) => (
                    <span key={tick}>{tick}</span>
                  ))}
                </div>
                <div className="gi-bars" aria-hidden="true">
                  {turnover.map((item, index) => (
                    <div className="gi-bar-item" key={item.year}>
                      <div className="gi-bar-slot">
                        <span className="gi-bar-value">₹{item.value} Cr</span>
                        {reduced ? (
                          <span
                            className="gi-bar"
                            style={{ height: `${(item.value / 500) * 100}%` }}
                          />
                        ) : (
                          <motion.span
                            className="gi-bar"
                            style={{
                              height: `${(item.value / 500) * 100}%`,
                              transformOrigin: "bottom",
                            }}
                            initial={{ scaleY: 0 }}
                            whileInView={{ scaleY: 1 }}
                            viewport={{ once: true, amount: 0.25 }}
                            transition={{
                              duration: 0.55,
                              delay: index * 0.08,
                              ease: [0.22, 1, 0.36, 1],
                            }}
                          />
                        )}
                      </div>
                      <span className="gi-bar-year">{item.year}</span>
                    </div>
                  ))}
                </div>
                <table className="sr-only">
                  <caption>Historical turnover in ₹ crore</caption>
                  <thead>
                    <tr>
                      <th scope="col">Financial year</th>
                      <th scope="col">Turnover</th>
                    </tr>
                  </thead>
                  <tbody>
                    {turnover.map((item) => (
                      <tr key={item.year}>
                        <th scope="row">{item.year}</th>
                        <td>₹{item.value} crore</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </figure>

            </div>

            <div className="gi-expansion">
              <div className="gi-expansion-head">
                <h2>Manufacturing Expansion – Unit 4</h2>
                <span className="gi-heading-rule" aria-hidden="true" />
              </div>
              <div className="gi-expansion-copy">
                <p>
                  A greenfield development designed to significantly enhance our
                  manufacturing capabilities with modern infrastructure, higher
                  efficiency and a wider product scope.
                </p>
                <dl className="gi-facility-facts">
                  <div>
                    <dt>Factory land area</dt>
                    <dd>22,000 m²</dd>
                  </div>
                  <div>
                    <dt>Built-up area</dt>
                    <dd>4.5 lakh sq. ft. across three floors</dd>
                  </div>
                  <div>
                    <dt>Power backup</dt>
                    <dd>100%</dd>
                  </div>
                </dl>
              </div>
              <div className="gi-expansion-image">
                <Image
                  src="/unit/Unit4.png"
                  alt="Aerial view of Prem Industries Unit 4 manufacturing facility"
                  fill
                  sizes="(max-width: 767px) 100vw, (max-width: 1250px) 34vw, 430px"
                  className="gi-cover-image"
                />
              </div>
            </div>
              </div>
            </AboutSectionReveal>
          </div>
        </section>

        <section className="gi-priorities" aria-labelledby="priorities-title">
          <div className="gi-shell">
            <AboutSectionReveal>
              <div className="gi-priority-grid">
                <h2 id="priorities-title">Strategic Investment Priorities</h2>
                {priorities.map((priority) => (
                  <div className="gi-priority" key={priority.title}>
                    <h3>{priority.title}</h3>
                    <p>{priority.body}</p>
                  </div>
                ))}
              </div>
            </AboutSectionReveal>
          </div>
        </section>

        <section
          className="gi-section gi-roadmap"
          aria-labelledby="roadmap-title"
        >
          <div className="gi-shell">
            <AboutSectionReveal>
              <h2 id="roadmap-title">Long-Term Roadmap</h2>
              <span className="gi-heading-rule" aria-hidden="true" />
            </AboutSectionReveal>
            <AboutSectionReveal delay={0.08}>
              <ol className="gi-roadmap-list">
                {roadmap.map((milestone) => (
                  <li key={milestone.year}>
                    <time>{milestone.year}</time>
                    <strong>{milestone.title}</strong>
                    <small>Documented target</small>
                  </li>
                ))}
              </ol>
            </AboutSectionReveal>
          </div>
        </section>
      </main>
    </article>
  );
}
