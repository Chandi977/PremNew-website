import Link from "next/link";
import { Open_Sans, Rubik } from "next/font/google";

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
import "@/components/infrastructure/infrastructure.css";
import "./machinery.css";

const rubik = Rubik({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-mach-display",
  display: "swap",
});

const openSans = Open_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-mach-sans",
  display: "swap",
});

const documentedMachines = [
  { title: "Ming Wei fully computerized 5 ply automatic corrugated board line", src: "/home/hero-packaging.webp", alt: "5-ply automatic corrugated board line", specs: ["1.8 metre width", "Top speed of 225 metres per minute", "Automatic glue kitchen from USA", "Fully computerized machine connected via ERP system", "Tungsten carbide fluting rolls with A, B, C and E fluting options", "Air bond system on double backer from UK", "Automatic rotary slitter scorer and automatic board stacker"] },
  { title: "Heidelberg offset printing machines (7 colour UV, 6 colour, 5, 4 and 2 colour)", src: "/unit/Unit-2.webp", alt: "Heidelberg offset printing facility", specs: ["Highly automated and intelligent Speedmaster", "Machine speed: 15,000 sheets per hour", "Maximum printing size: 28' x 40'", "Capable for UV printing", "Alcolor dampening and automatic roller wash"] },
  { title: "Cerruti 9 colour fully computerized rotogravure machine", src: "/unit/Unit1.webp", alt: "9-colour computerised rotogravure printing facility", specs: ["1300 mm ELS, 450 MPM line speed", "Electromat auto register control and E+L web video camera", "Auto viscosity control system", "Reverse turn bar for 8+1 or 7+2 reverse printing", "Non-stop auto turret unwinder and rewinder"] },
  { title: "Yamaha robotic positioning system (rigid box-making machine, made in Japan)", src: "/home/sector-packagingsector.webp", alt: "Automatic rigid box making equipment", specs: ["Fully automatic rigid box making machine with robotic arm and visual positioning", "High positioning accuracy of Â±0.1 mm", "Can make ear-to-ear and ear-cross-ear folding boxes", "Also makes irregular shape boxes such as high-low boxes"] },
  { title: "Hotmelt coating machine", src: "/home/Innovation.webp", alt: "Imported slot-die hotmelt coating equipment", specs: ["Imported 1300 mm slot die coater with laminating facility", "Turret rewinder", "Wide coating range of 14-100 gsm", "Precise coating accuracy of +/-1 gsm", "PLC programmable controller, drives, HMI and PID modules", "Up to 250 MPM line speed"] },
  { title: "Silicone coating machine", src: "/home/hero-retail.webp", alt: "Silicone coating line at Prem Industries", specs: ["5 roll system coating head for uniform coating", "Gravure trolley and Corna coater trolley", "B hood dryer system", "Up to 250 MPM line speed", "Capable of handling PE/BOPP/PET and paper"] },
];

export default function MachineryPage() {
  return (
    <article
      className={`prem-consistency-page machinery-page ${rubik.variable} ${openSans.variable}`}
    >
      <ConsistencyAboutHero
        className="machinery-hero"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Capabilities", href: "/infrastructure" },
          { label: "Manufacturing & Technology", href: "/machinery" },
        ]}
        title="Manufacturing & Technology"
        lede="Production equipment and plant machinery across packaging, sheet metal and injection moulding divisions—engineered for precision, repeatability and industrial scale."
        image="/injectionmolding/machinecut.webp"
        alt="Prem Industries manufacturing machinery and industrial production equipment"
        primaryHref="#machinery-overview"
        primaryLabel="EXPLORE EQUIPMENT"
        secondaryHref="/infrastructure"
        secondaryLabel="INFRASTRUCTURE"
      />

      <ScrollReveal>
        <section
          id="machinery-overview"
          className="pc-shell pc-section pc-split"
        >
          <div className="pc-copy">
            <ScrollScrubHeading>
              <h2>Production machinery built for industrial scale.</h2>
            </ScrollScrubHeading>
            <p>
              Prem Industries operates dedicated production lines across
              corrugated packaging, offset printing, flexible laminates, sheet
              metal press shops, coil processing and custom injection moulding.
            </p>
            <p>
              Every division combines documented equipment specifications,
              in-house tooling support and disciplined process controls to serve
              OEM and enterprise supply chains across India.
            </p>
            <div className="machinery-stats-row">
              <div>
                <strong>4</strong>
                <span>Specialised manufacturing units</span>
              </div>
              <div>
                <strong>40–650T</strong>
                <span>Press shop tonnage range</span>
              </div>
              <div>
                <strong>180–3000T</strong>
                <span>Injection moulding capacity</span>
              </div>
            </div>
          </div>
          <ScrollParallaxFrame>
            <ConsistencyFigure
              className="pc-cut"
              src="/sheetmetal/press-new.webp"
              alt="Heavy press shop and production machinery at Prem Industries"
            />
          </ScrollParallaxFrame>
        </section>
      </ScrollReveal>

      <InfraTechStickyShowcase machines={documentedMachines} />

      <section id="press-shop-machinery" className="pc-pale">
        <div className="pc-shell pc-section">
          <ScrollScrubHeading>
            <div className="pc-section-head">
              <h2>Sheet metal &amp; press shop machinery</h2>
              <p>
                Blanking, punching, bending, forming and deep drawing with
                hydraulic, mechanical and servo press systems from 40 to 650
                tons, handling part sizes from small brackets to medium panel
                components.
              </p>
            </div>
          </ScrollScrubHeading>

          <ScrollReveal delay={0.05}>
            <div className="machinery-press-grid">
              <div>
                <ConsistencyFigure
                  className="pc-cut"
                  src="/unit/Unit4.webp"
                  alt="Unit 4 sheet metal press shop facility at Dadri"
                />
                <h3 className="machinery-subhead">
                  Documented plant machinery
                </h3>
                <ul className="pc-spec-list"><li>Coil slitting machine - 1</li><li>CTL (cut to length) machines - 3</li><li>Shearing machine - 1</li></ul>
              </div>

              <div>
                <h3>Press shop capacity</h3>
                <p>
                  Unit 4 operates 25 running presses spanning 40 to 650 tons
                  with in-house die maintenance and welding support for white
                  goods, automotive and industrial assemblies.
                </p>
                <div className="machinery-table-wrap" tabIndex={0}>
                  <table>
                    <thead>
                      <tr>
                        <th scope="col">Press Series</th>
                        <th scope="col">Listed Tonnage</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>JH21 C-frame</td>
                        <td>45, 60, 63, 110, 160, 250 tons</td>
                      </tr>
                      <tr>
                        <td>JB36 H-frame / double crank</td>
                        <td>315, 650 tons</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 className="machinery-subhead">
                  Coil processing equipment
                </h3>
                <div className="machinery-table-wrap" tabIndex={0}>
                  <table>
                    <thead>
                      <tr>
                        <th scope="col">Equipment</th>
                        <th scope="col">Reported Quantity</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>Coil slitting machine</td>
                        <td>1 line</td>
                      </tr>
                      <tr>
                        <td>Cut-to-length (CTL) machines</td>
                        <td>3 lines</td>
                      </tr>
                      <tr>
                        <td>Precision shearing machine</td>
                        <td>1 unit</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="machinery-actions-row">
                  <Link className="pc-button" href="/press-shop">
                    Explore press shop <ConsistencyArrow />
                  </Link>
                  <Link
                    className="pc-text-link"
                    href="/sheet-metal-components"
                  >
                    Sheet metal components <ConsistencyArrow diagonal />
                  </Link>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section id="coil-processing-machinery" className="pc-shell pc-section">
        <ScrollScrubHeading>
          <div className="pc-section-head">
            <h2>Coil processing machinery</h2>
            <p>
              Coil slitting, cut-to-length (CTL) and shearing machinery process
              steel coil into narrow strips, sheets and blanks for fabrication,
              press shop and manufacturing programmes across automotive,
              appliance and industrial sectors.
            </p>
          </div>
        </ScrollScrubHeading>

        <ScrollReveal delay={0.05}>
          <div className="machinery-coil-grid">
            <article className="machinery-coil-card"><ConsistencyFigure src="/sheetmetal/slitting-1.webp" alt="Steel coil slitting line at Prem Industries" /><h3>Coil Slitting Line</h3><p>Precision steel coil slitting into narrow strips with tight width tolerances for press-shop and OEM fabrication programmes.</p><Link className="pc-text-link" href="/slitting-machine">Explore coil slitting <ConsistencyArrow diagonal /></Link></article>
            <article className="machinery-coil-card"><ConsistencyFigure src="/sheetmetal/ctl-1.webp" alt="Cut-to-length steel processing equipment" /><h3>Cut-to-Length (CTL) Lines</h3><p>Three dedicated cut-to-length lines levelling and shearing steel coils into flat, dimensionally accurate sheets and blanks.</p><Link className="pc-text-link" href="/ctl-machine">Explore CTL machines <ConsistencyArrow diagonal /></Link></article>
            <article className="machinery-coil-card"><ConsistencyFigure src="/sheetmetal/shearing-1.webp" alt="Precision shearing machine at Prem Industries" /><h3>Precision Shearing</h3><p>Clean, square blanking and sheet sizing supporting automotive, appliance and industrial component manufacturing.</p><Link className="pc-text-link" href="/shearing-machine">Explore shearing machine <ConsistencyArrow diagonal /></Link></article>
          </div>
        </ScrollReveal>
      </section>

      <ScrollReveal>
        <section id="mould-tooling-equipment" className="pc-feature pc-dark">
          <div className="pc-feature-copy">
            <ScrollScrubHeading>
              <h2>Mould, tooling &amp; injection moulding.</h2>
            </ScrollScrubHeading>
            <p>
              In-house mould design and engineering capability supports
              injection moulding programmes from concept to production tooling,
              covering mould flow analysis, tool design, material selection and
              design for manufacturability (DFM) support.
            </p>
            <p>
              Our wide machine tonnage range from 180 to 3000 tons enables both
              large appliance cabinets and precision functional components with
              repeatable dimensional accuracy.
            </p>
            <Link className="pc-feature-link" href="/injection-molding">
              <span className="pc-feature-circle" aria-hidden="true">→</span>
              <span>Explore injection moulding</span>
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
              src="/injectionmolding/machine.webp"
              alt="High-tonnage injection moulding machinery and tooling setup"
            />
          </ScrollParallaxFrame>
        </section>
      </ScrollReveal>

      <ScrollReveal>
        <section className="pc-shell pc-section pc-conclusion">
          <ScrollScrubHeading>
            <h2>Built for reliable OEM execution.</h2>
          </ScrollScrubHeading>
          <div>
            <p>
              Speak with our engineering and production teams to match your
              packaging, sheet metal or injection moulding programme with the
              right machinery and unit capacity.
            </p>
            <div className="machinery-actions-row">
              <Link className="pc-button" href="/contact">
                Request a quote <ConsistencyArrow />
              </Link>
              <Link className="pc-text-link" href="/infrastructure">
                Explore manufacturing infrastructure <ConsistencyArrow />
              </Link>
            </div>
          </div>
        </section>
      </ScrollReveal>
    </article>
  );
}
