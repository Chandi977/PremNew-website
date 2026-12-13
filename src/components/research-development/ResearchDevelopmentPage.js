import Link from "next/link";
import { Open_Sans, Rubik } from "next/font/google";
import {
  ConsistencyAboutHero,
  ConsistencyArrow,
  ConsistencyFigure,
} from "@/components/prem-consistency/ConsistencyPrimitives";
import {
  ScrollParallaxFrame,
  ScrollReveal,
  ScrollScrubHeading,
} from "@/components/prem-consistency/ScrollDrivenMotion";
import "@/styles/prem-consistency-v2.css";
import "./research-development.css";

const rubik = Rubik({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-rd-display",
  display: "swap",
});
const openSans = Open_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-rd-sans",
  display: "swap",
});

const focusAreas = [
  [
    "Material expertise",
    "High-quality material selection, knowledge of raw materials and the technical aspects of packaging.",
  ],
  [
    "Packaging design",
    "Structural design, graphic solutions, product-specific shapes, finishes and printed packaging.",
  ],
  [
    "Production and automation",
    "Machinery and automation managed with a digital approach; in-house printing, extrusion lamination, slitting and converting.",
  ],
  [
    "Sustainable solutions",
    "The catalogue describes continued development of environmentally responsible packaging, recycled materials and renewable or recyclable resources.",
  ],
];
const applications = [
  {
    title: "Flexible packaging",
    description:
      "Tailor-made products for food, pharmacy, home, courier and personal care; in-house extrusion lamination, printing, slitting and converting.",
    href: "/products/flexible-laminates-pouches",
    src: "/home/hero-retail.webp",
    alt: "Flexible packaging",
  },
  {
    title: "Offset printing",
    description:
      "Folding cartons, multi-packs, paperboard and labels, with a focus on process improvement and print quality.",
    href: "/products/offset-printed-cartons-folding-cartons",
    src: "/unit/Unit-2.webp",
    alt: "Offset printing",
  },
  {
    title: "Corrugation and rigid boxes",
    description:
      "Vertically integrated corrugated materials, structural packaging, rigid boxes and product-specific design.",
    href: "/products/corrugated-boxes",
    src: "/home/sector-packagingsector.webp",
    alt: "Corrugation and rigid boxes",
  },
  {
    title: "Sheet metal components",
    description:
      "Metal prototypes, fabrication, raw-material expertise and tool-room support.",
    href: "/sheet-metal-components",
    src: "/sheetmetal/press-new.webp",
    alt: "Sheet metal components",
  },
];

export default function ResearchDevelopmentPage() {
  return (
    <article
      className={`prem-consistency-page rd-page ${rubik.variable} ${openSans.variable}`}
    >
      <ConsistencyAboutHero
        className="rd-hero"
        breadcrumbs={[
          { label: "Home", href: "/" },
          {
            label: "Research and Development",
            href: "/research-and-development",
          },
        ]}
        title="Research and Development"
        lede="Innovating materials, designs and processes to create sustainable, efficient and high-performance manufacturing solutions."
        image={"/R&D/r&d.webp"}
        alt="Collaborative design team imagery from the company catalogue"
        primaryHref="#rd-overview"
        primaryLabel="ESTABLISHED IN 1977"
      />

      <ScrollReveal>
        <section id="rd-overview" className="pc-shell pc-section pc-split">
          <div className="pc-copy">
            <ScrollScrubHeading>
              <h2>Better solutions begin with better ideas.</h2>
            </ScrollScrubHeading>
            <p>
              Our in-house research and development team brings together
              expertise from corrugated, flexible, printing and rigid box
              packaging. Working across disciplines helps improve existing
              packaging and develop new solutions.
            </p>
            <p>
              The packaging catalogue describes a team that combines
              high-quality materials, packaging designs and technical expertise,
              managing machinery and automation with a digital approach. Experts
              from corrugated, flexible, e-commerce, printing and rigid boxes
              bring new ideas together to add value to existing and new
              packaging solutions.
            </p>
          </div>
          <ScrollParallaxFrame>
            <ConsistencyFigure
              className="pc-cut"
              src={"/R&D/Packaging innovation.webp"}
              alt="Packaging products from company catalogue"
            />
          </ScrollParallaxFrame>
        </section>
      </ScrollReveal>

      <ScrollReveal>
        <section className="pc-pale">
          <div className="pc-shell pc-section">
            <ScrollScrubHeading>
              <div className="pc-section-head">
                <h2>From concept to manufacturing</h2>
                <p>
                  Collaborative design, material expertise and production
                  capabilities.
                </p>
              </div>
            </ScrollScrubHeading>
            <div className="rd-focus">
              <article>
                <ConsistencyFigure
                  className="pc-cut"
                  src={"/R&D/Packaging Innovation Lab.webp"}
                  alt="Packaging design and engineering collaboration"
                  
                />
                <h3>Packaging innovation</h3>
                <p>
                  In-house teams develop new packaging and discover ways to
                  improve existing packaging. The focus spans product
                  protection, design, material selection and production
                  performance.
                </p>
              </article>
              <article>
                <ConsistencyFigure
                  className="pc-cut"
                  src={"/R&D/tool eng .webp"}
                  alt="Tool-room machining equipment"
                  
                />
                <h3>Tooling and engineering</h3>
                <p>
                  In-house tool-room support for preventive and immediate
                  maintenance of moulds and tools. Precision manufacturing and
                  the availability of technical expertise support practical
                  solutions for customer requirements.
                </p>
              </article>
            </div>
          </div>
        </section>
      </ScrollReveal>

      <ScrollReveal>
        <section className="pc-shell pc-section">
          <ScrollScrubHeading>
            <div className="pc-section-head">
              <h2>Research focus areas</h2>
              <p>Connecting design expertise to manufacturing requirements.</p>
            </div>
          </ScrollScrubHeading>
          <div className="pc-focus-layout">
            <ScrollParallaxFrame>
              <ConsistencyFigure
                className="pc-cut"
                src={"/R&D/Precision CNC Machining in Motion (1).webp"}
                alt="Prem quality testing laboratory"
              />
            </ScrollParallaxFrame>
            <div className="pc-value-list">
              {focusAreas.map(([title, description]) => (
                <article key={title}>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      </ScrollReveal>

      <ScrollReveal>
        <section className="pc-feature pc-dark">
          <div className="pc-feature-copy">
            <ScrollScrubHeading>
              <h2>Quality supports innovation.</h2>
            </ScrollScrubHeading>
            <p>
              The company catalogue describes internal labs, quality testing
              equipment and specialist expertise for consistent packaging and
              industrial manufacturing solutions.
            </p>
            <p>
              The internal setup supports consistent delivery of a range of
              packaging solutions. The catalogue describes equipment that
              complies with international standards and experts operating
              quality testing machinery.
            </p>
            <Link className="pc-feature-link" href="/quality">
              <span className="pc-feature-circle" aria-hidden="true">→</span>
              <span>Explore quality capabilities</span>
            </Link>
          </div>
          <div className="pc-feature-strip" aria-hidden="true">
            <div className="pc-feature-ribbon">
              <span className="pc-feature-stars">★ ★ ★</span>
              <strong>50+</strong>
              <span>YEARS<br />LEGACY</span>
            </div>
            <div className="pc-feature-line" />
            <div className="pc-feature-vertical">PREM INDUSTRIES SINCE 1977</div>
          </div>
          <ScrollParallaxFrame>
            <ConsistencyFigure
              src={"/quality/in-process-testing.webp"}
              alt="Specialist operating quality testing equipment"
            />
          </ScrollParallaxFrame>
        </section>
      </ScrollReveal>

      

      <section className="pc-pale">
        <div className="pc-shell pc-section">
          <ScrollScrubHeading>
            <h2>Ideas that support real manufacturing.</h2>
            <p>
              Research, design and production capabilities work together to
              develop solutions for customer requirements.
            </p>
          </ScrollScrubHeading>
          <div className="rd-application-list">
            {applications.map((item, idx) => (
              <ScrollReveal key={item.title} delay={idx * 0.05}>
                <article>
                  <ConsistencyFigure src={item.src} alt={item.alt} />
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                    <Link className="pc-text-link" href={item.href}>
                      Explore capability <ConsistencyArrow diagonal />
                    </Link>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <ScrollReveal>
        <section className="pc-shell pc-section pc-conclusion">
          <ScrollScrubHeading>
            <h2>Innovation in action.</h2>
          </ScrollScrubHeading>
          <div>
            <p>
              Established in 1977, Prem Industries India Limited is a
              diversified manufacturing group delivering innovative packaging,
              injection moulding, sheet metal and engineering solutions across
              industries.
            </p>
            <Link className="pc-button" href="/infrastructure">
              Explore manufacturing infrastructure <ConsistencyArrow />
            </Link>{" "}
            <Link className="pc-text-link" href="/about/our-journey">
              Explore our journey <ConsistencyArrow />
            </Link>
          </div>
        </section>
      </ScrollReveal>
    </article>
  );
}
