import Link from "next/link";
import {
  ConsistencyAboutHero,
  ConsistencyArrow,
  ConsistencyFigure,
} from "@/components/prem-consistency/ConsistencyPrimitives";
import {
  InfraTechStickyShowcase,
  ScrollParallaxFrame,
  ScrollReveal,
  ScrollScrubHeading,
} from "@/components/prem-consistency/ScrollDrivenMotion";
import "@/styles/prem-consistency-v2.css";
import "./infrastructure.css";

const units = [
  {
    id: "unit-1",
    number: "Unit 1",
    title: "Flexible packaging",
    description:
      "A dedicated flexible-packaging operation producing customised laminates and pouches for food, pharmaceuticals, home care, courier and personal-care applications. The catalogue describes in-house extrusion lamination, printing, slitting and converting.",
    capabilities: [
      "Extrusion lamination and coating",
      "Rotogravure printing",
      "Silicone and hotmelt coating",
      "Slitting, rewinding and pouch conversion",
    ],
    address:
      "F-38, South Side G.T. Road, Industrial Area, Ghaziabad, Uttar Pradesh 201009.",
    href: "/products/flexible-laminates-pouches",
    linkLabel: "Explore flexible packaging",
    src: "/unit/Unit1.webp",
    alt: "Flexible packaging facility",
    caption:
      "Flexible packaging manufacturing facility at Prem Industries India Limited, Ghaziabad.",
  },
  {
    id: "unit-2",
    number: "Unit 2",
    title: "Offset printing",
    description:
      "The offset-printing facility produces folding cartons, multi-packs, paperboard and labels. The company profile highlights process improvement, quality assurance and innovative packaging.",
    capabilities: [
      "Duplex boxes and folding cartons",
      "Offset printing",
      "Paperboard and labels",
      "Print finishing",
    ],
    address:
      "22/12, South Side G.T. Road, Industrial Area, Ghaziabad, Uttar Pradesh 201009.",
    href: "/products/offset-printed-cartons-folding-cartons",
    linkLabel: "Explore offset printing",
    src: "/unit/Unit-2.webp",
    alt: "Offset printing facility",
    caption:
      "Duplex boxes and folding cartons facility at Prem Industries India Limited, Ghaziabad.",
  },
  {
    id: "unit-3",
    number: "Unit 3",
    title: "Corrugation",
    description:
      "A vertically integrated corrugated packaging operation with a broad range of converting capabilities, corrugated materials and machines designed to protect, promote, deliver and display products. The division also covers rigid boxes and label stock in the catalogue.",
    capabilities: [
      "Automated corrugated board production",
      "Corrugated boxes",
      "Rigid box manufacturing",
      "Label stock and E-flute lamination",
    ],
    address: "Plot No. 32, Ecotech XII, Greater Noida, Uttar Pradesh 201301.",
    href: "/products/corrugated-boxes",
    linkLabel: "Explore corrugation",
    src: "/unit/Unit3.webp",
    alt: "Corrugation facility",
    caption:
      "Corrugated packaging facility at Prem Industries India Limited, Greater Noida.",
  },
  {
    id: "unit-4",
    number: "Unit 4",
    title: "Sheet metal components",
    description:
      "The greenfield sheet metal project in Dadri supports expansion of precision fabrication and metal component manufacturing. The company profile describes raw-material expertise, supply-chain arrangements and an in-house tool room.",
    capabilities: [
      "Press shop and coil processing",
      "Welding and fabrication",
      "In-house tool room",
      "Mould and tool maintenance",
    ],
    address:
      "Dadri Bypass Road, Village Chithera, Dadri, Gautam Buddha Nagar, Uttar Pradesh 203207.",
    href: "/sheet-metal-components",
    linkLabel: "Explore sheet metal components",
    src: "/unit/Unit4.webp",
    alt: "Sheet metal components facility",
    caption:
      "Sheet metal components facility at Prem Industries India Limited, Dadri.",
  },
];
const machines = [
  {
    title: "Ming Wei corrugated board line",
    src: "/home/hero-packaging.webp",
    alt: "5-ply automatic corrugated board line",
    specs: [
      "1.8 m working width",
      "Top speed: 225 m/min",
      "Automatic glue kitchen and ERP-connected computerised controls",
      "A, B, C and E flute options; automatic rotary slitter scorer and board stacker",
    ],
  },
  {
    title: "Heidelberg offset printing",
    src: "/unit/Unit-2.webp",
    alt: "Offset printing equipment",
    specs: [
      "7-colour UV, 6-, 5-, 4- and 2-colour machines listed",
      "15,000 sheets per hour machine speed",
      "UV printing, Alcolor dampening and automatic roller wash",
    ],
  },
  {
    title: "Cerruti rotogravure",
    src: "/unit/Unit1.webp",
    alt: "9-colour computerised rotogravure machine",
    specs: [
      "1,300 mm ELS; 450 m/min line speed",
      "Automatic register and viscosity control",
      "Reverse turn bar for 8+1 or 7+2 printing",
      "Non-stop automatic turret unwinding and rewinding",
    ],
  },
  {
    title: "Hotmelt coating",
    src: "/home/Innovation.webp",
    alt: "Imported slot-die coater",
    specs: [
      "1,300 mm slot-die coater with laminating facility",
      "14–100 gsm coating range; ±1 gsm accuracy",
      "PLC and HMI control; turret rewinder",
      "Up to 250 m/min line speed",
    ],
  },
  {
    title: "Silicone coating",
    src: "/home/hero-packaging.webp",
    alt: "Silicone coating machine from company catalogue",
    specs: [
      "Five-roll coating head",
      "Gravure and Corna Coater trolleys; B hood dryer",
      "Up to 250 m/min line speed",
      "PE, BOPP, PET and paper handling",
    ],
  },
  {
    title: "Yamaha robotic positioning",
    src: "/home/sector-packagingsector.webp",
    alt: "Rigid box making equipment",
    specs: [
      "Fully automatic rigid-box machine with robotic arm and visual positioning",
      "±0.1 mm positioning accuracy",
      "Ear-to-ear and cross-ear folding",
      "Selected irregular-shaped boxes, including high-low boxes",
    ],
  },
];
const facilities = [
  {
    title: "Weld shop",
    description:
      "MIG, TIG, ARC and SPOT welding capabilities for white-goods manufacturing.",
    src: "/sheetmetal/fabrication-process.webp",
    alt: "Weld shop",
  },
  {
    title: "Tool room",
    description:
      "A fully equipped tool room for preventive and immediate mould and tool maintenance, including milling, drilling, welding, surface grinding and lathe operations.",
    src: "/sheetmetal/about.webp",
    alt: "Tool room",
  },
  {
    title: "Warehouse and quality",
    description:
      "The packaging catalogue describes warehousing for raw materials and finished goods, internal labs and quality testing equipment operated by specialist teams.",
    src: "/quality/dispatch-approval.webp",
    alt: "Warehouse and quality",
  },
];

export function InfrastructurePage() {
  return (
    <article className="prem-consistency-page infrastructure-page">
      <ConsistencyAboutHero
        className="infra-hero"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Infrastructure", href: "/infrastructure" },
        ]}
        title="Infrastructure"
        lede="Manufacturing facilities and production technology across our specialised units."
        image={"/infra/infra .webp"}
        alt="Production machinery and tool room inside Prem Industries India Limited"
      />

      <ScrollReveal>
        <section id="infra-overview" className="pc-shell pc-section pc-split">
          <div className="pc-copy">
            <ScrollScrubHeading>
              <h2>Manufacturing capabilities built for scale.</h2>
            </ScrollScrubHeading>
            <p>
              Our specialised manufacturing units support flexible packaging,
              offset printing, corrugation and sheet metal components. Each
              facility brings together dedicated production capabilities and
              technology.
            </p>
            <div className="pc-stat-inline">
              <strong>4</strong>
              <span>Manufacturing units</span>
            </div>
          </div>
          <ScrollParallaxFrame>
            <ConsistencyFigure
              className="pc-fit-16-9"
              src={"/infra/Manufacturing capabilities built for scale..webp"}
              alt="Prem Industries Greater Noida manufacturing facility"
            />
          </ScrollParallaxFrame>
        </section>
      </ScrollReveal>

      <section className="pc-pale">
        <div className="pc-shell pc-section">
          <ScrollScrubHeading>
            <div className="pc-section-head infra-units-heading">
              <h2>Our manufacturing units</h2>
            </div>
          </ScrollScrubHeading>
          <ScrollReveal delay={0.05}>
            <nav className="infra-unit-index" aria-label="Manufacturing units">
              {units.map((unit) => (
                <a key={unit.id} href={`#${unit.id}`}>
                  <span>{unit.number}</span>
                  <strong>{unit.title}</strong>
                </a>
              ))}
            </nav>
          </ScrollReveal>
          <div className="infra-units">
            {units.map((unit, index) => (
              <ScrollReveal key={unit.id} delay={index * 0.05}>
                <article
                  id={unit.id}
                  className={`infra-unit-row ${index % 2 ? "infra-unit-reverse" : ""}`}
                >
                  <ConsistencyFigure
                    className="pc-cut"
                    src={unit.src}
                    alt={unit.alt}
                    
                  />
                  <div className="infra-unit-copy">
                    <span className="infra-unit-no">{unit.number}</span>
                    <h3>{unit.title}</h3>
                    <p>{unit.description}</p>
                    <ul className="pc-spec-list">
                      {unit.capabilities.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                    <p className="infra-address">
                      <strong>Location</strong>
                      <br />
                      {unit.address}
                    </p>
                    <Link className="pc-text-link" href={unit.href}>
                      {unit.linkLabel} <ConsistencyArrow diagonal />
                    </Link>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <ScrollReveal>
        <section className="pc-feature pc-dark">
          <div className="pc-feature-copy">
            <ScrollScrubHeading>
              <h2>Technology at the centre of production.</h2>
            </ScrollScrubHeading>
            <p>
              Dedicated equipment supports manufacturing and metal processing,
              from press-shop operations to coil processing.
            </p>
            <Link className="pc-feature-link" href="/machinery">
              <span className="pc-feature-circle" aria-hidden="true">
                →
              </span>
              <span>Explore engineering capabilities</span>
            </Link>
          </div>
          <div className="pc-feature-strip" aria-hidden="true">
            <div className="pc-feature-ribbon">
              <span className="pc-feature-stars">★ ★ ★</span>
              <strong>50+</strong>
              <span>
                YEARS
                <br />
                LEGACY
              </span>
            </div>
            <div className="pc-feature-line" />
            <div className="pc-feature-vertical">
              PREM INDUSTRIES SINCE 1977
            </div>
          </div>
          <ScrollParallaxFrame>
            <ConsistencyFigure
              src={"/sheetmetal/press-new.webp"}
              alt="Heavy press shop machinery from the company brochure"
              
            />
          </ScrollParallaxFrame>
        </section>
      </ScrollReveal>

      <InfraTechStickyShowcase machines={machines} />

      <section className="pc-pale">
        <div className="pc-shell pc-section infra-compact-section">
          <ScrollScrubHeading>
            <div className="pc-section-head">
              <h2>Dadri: sheet metal &amp; sustainable infrastructure</h2>
              <p>
                Facility data from the Unit 4 corporate profile. Investment and
                machine plans are retained as historical plans, not confirmed
                completed work.
              </p>
            </div>
          </ScrollScrubHeading>
          <ScrollReveal>
            <div className="infra-metric-strip">
              <div>
                <strong>22,000 m²</strong>
                <span>Land area</span>
              </div>
              <div>
                <strong>4.5 lakh sq. ft.</strong>
                <span>Reported built-up area</span>
              </div>
              <div>
                <strong>3</strong>
                <span>Floors</span>
              </div>
              <div>
                <strong>100%</strong>
                <span>Power backup</span>
              </div>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={0.06}>
            <div className="pc-history infra-metal-details">
              <div>
                <ConsistencyFigure
                  className="pc-cut"
                  src="/unit/Unit4.webp"
                  alt="Sheet metal components facility"
                />
                <h3 className="infra-after-photo">
                  Investment, expansion &amp; sustainability
                </h3>
                <p>
                  Initial investment of ₹75 crore; ₹175 crore projected
                  investment over three years. The Unit 4 profile also records
                  an installed 0.5 MW solar power plant with a 2030 carbon-free
                  electrical generation goal (a planned 2024 powder coating
                  paint shop remains unconfirmed).
                </p>
                <Link className="pc-text-link" href="/sustainability">
                  Explore sustainability <ConsistencyArrow diagonal />
                </Link>
              </div>
              <div>
                <h3>Plant and machinery</h3>
                <div className="infra-table-scroll" tabIndex={0}>
                  <table>
                    <thead>
                      <tr>
                        <th scope="col">Equipment</th>
                        <th scope="col">Reported quantity</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>Coil slitting machine</td>
                        <td>1</td>
                      </tr>
                      <tr>
                        <td>Cut-to-length (CTL) machines</td>
                        <td>3</td>
                      </tr>
                      <tr>
                        <td>Shearing machine</td>
                        <td>1</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <h3 className="infra-after-photo">Press shop</h3>
                <p>
                  Historical plan: 50 machines total (25 running, 10 planned Q3
                  2023, 15 Q4 2023) covering 40–650 tons.
                </p>
                <div className="infra-table-scroll" tabIndex={0}>
                  <table>
                    <thead>
                      <tr>
                        <th scope="col">Press series</th>
                        <th scope="col">Listed tonnage</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>JH21 C-frame</td>
                        <td>45, 60, 63, 110, 160, 250</td>
                      </tr>
                      <tr>
                        <td>JB36 H-frame / double crank</td>
                        <td>315, 650</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section className="pc-shell pc-section infra-compact-section">
        <ScrollScrubHeading>
          <div className="pc-section-head">
            <h2>Operational &amp; processing facilities</h2>
            <p>
              Fabrication, maintenance, coil processing, material handling and
              quality support.
            </p>
          </div>
        </ScrollScrubHeading>
        <ScrollReveal>
          <div className="infra-three-editorial">
            {facilities.map((facility) => (
              <article key={facility.title}>
                <ConsistencyFigure src={facility.src} alt={facility.alt} />
                <h3>{facility.title}</h3>
                <p>{facility.description}</p>
              </article>
            ))}
          </div>
        </ScrollReveal>
        <ScrollReveal delay={0.05}>
          <div className="infra-gallery infra-gallery--compact">
            <ConsistencyFigure
              src={"/sheetmetal/slitting-1.webp"}
              alt="Steel coil processing line"
            />
            <ConsistencyFigure
              src={"/sheetmetal/ctl-1.webp"}
              alt="Cut-to-length processing equipment"
            />
            <ConsistencyFigure
              src={"/sheetmetal/shearing-1.webp"}
              alt="Precision shearing machine"
            />
          </div>
        </ScrollReveal>
      </section>
    </article>
  );
}
