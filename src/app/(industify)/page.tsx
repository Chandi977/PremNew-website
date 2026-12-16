import type { Metadata } from "next";

import { AboutSection, DivisionCardsSection } from "@/components/sections/HomeSections";
import { DeliveryModelSection } from "@/components/sections/DeliveryModelSection";
import { WhatsNewSection } from "@/components/sections/WhatsNewSection";
import SeoPageScripts from "@/components/common/SeoPageScripts";
import "@/components/common/faq-section.css";

export const metadata: Metadata = {
  title: "Industrial Manufacturing Company in India | Prem Industries",
  description:
    "Prem Industries is an industrial manufacturing company in India, delivering integrated manufacturing solutions across packaging, sheet metal, injection moulding, steel processing and OEM contract manufacturing. A diversified manufacturing company serving B2B procurement teams, OEMs and industrial buyers with precision components, scalable production and engineering support.",
  keywords: [
    "Industrial Manufacturing Company in India",
    "OEM Manufacturing Company in India",
    "OEM Plastic Components Manufacturer India",
    "Custom Packaging Manufacturer in India",
    "Corrugated Box Manufacturer in India",
    "Industrial Solutions Provider India",
    "Manufacturing Partner for OEMs in India",
    "Packaging manufacturer in Ghaziabad",
    "OEM manufacturing company in Delhi NCR",
    "Packaging Manufacturer India",
    "ODM manufacturers in India",
    "Leading ODM manufacturer company in India",
    "sheet metal components India",
    "injection moulding manufacturer India",
    "contract manufacturing services India",
    "steel processing company India",
    "Prem Industries India Limited",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    title: "Industrial Manufacturing Company in India | Prem Industries",
    description:
      "Prem Industries is an industrial manufacturing company in India and an OEM manufacturing company in India, delivering integrated manufacturing solutions across packaging, sheet metal, injection moulding, steel processing and OEM contract manufacturing. A diversified manufacturing company serving B2B procurement teams, OEMs and industrial buyers with precision components, scalable production and engineering support.",
    url: "/",
  },
  twitter: {
    title: "Industrial Manufacturing Company in India | Prem Industries",
    description:
      "Prem Industries is an industrial manufacturing company in India and an OEM manufacturing company in India, delivering integrated manufacturing solutions across packaging, sheet metal, injection moulding, steel processing and OEM contract manufacturing.",
  },
};

export default function Home() {
  return (
    <div className="industify-next-body" suppressHydrationWarning>
      <SeoPageScripts
        route="/"
        title="Industrial Manufacturing Company in India | Prem Industries"
        description="Prem Industries is an industrial manufacturing company in India and an OEM manufacturing company in India, delivering integrated manufacturing solutions across packaging, sheet metal, injection moulding, steel processing and OEM contract manufacturing."
        breadcrumbs={[{ label: "Home", href: "/" }]}
        image="/home/PremHero.mp4"
        faq={{
          title: "Frequently Asked Questions — Prem Industries India Limited",
          items: [
            {
              question: "What manufacturing divisions does Prem Industries India Limited operate?",
              answer:
                "Prem Industries India Limited operates across four integrated business areas: industrial and custom packaging (corrugated boxes, offset folding cartons, flexible laminates, rigid boxes, labels and tapes), sheet metal fabrication and press shop components, plastic injection moulding (160T to 3000T), and processed steel trading (PPGI, PPGL, Galvalume, stainless steel, coils and structural steel).",
            },
            {
              question: "Where are Prem Industries manufacturing units located?",
              answer:
                "We operate four specialized manufacturing units spanning 4,75,000 square feet across Ghaziabad, Greater Noida and Dadri in Uttar Pradesh (Delhi NCR), supported by six warehousing locations covering 1,00,000 square feet in North India.",
            },
            {
              question: "Does Prem Industries support OEM, ODM and contract manufacturing programs?",
              answer:
                "Yes. Established in 1977, Prem Industries partners with OEMs, consumer durable brands, automotive suppliers, FMCG companies and e-commerce leaders for high-volume contract manufacturing, custom tooling, in-house mould maintenance and turnkey ODM assemblies including air coolers and kitchen chimneys.",
            },
            {
              question: "What quality certifications and testing facilities do you maintain?",
              answer:
                "Our operations are ISO 9001:2015 and FSC certified, backed by dedicated in-house quality testing laboratories, documented process controls, dimensional inspection equipment and trained quality specialists across every production stage.",
            },
            {
              question: "Can Prem Industries handle both low-volume prototyping and high-volume recurring orders?",
              answer:
                "Yes. Our vertically integrated facilities and in-house tool room are structured to support initial prototyping, sampling and pilot runs as well as scalable, just-in-time recurring production schedules for enterprise supply chains.",
            },
            {
              question: "How does Prem Industries approach sustainability in manufacturing?",
              answer:
                "We prioritize recyclable materials, waste reduction and energy efficiency across our packaging, plastics and metal programs. A 0.5 MW solar power plant is already operational, and we are working toward 100% carbon-free electrical generation by 2030.",
            },
          ],
        }}
      />
      <div className="pm-legacy-part">
            <div className="industify_slider_alpha" data-desc-show="yes" data-category-show="yes" data-nav-types="square" data-autoplay-switch="enabled" data-autoplay-time="8000" data-effect="fade" data-progress="enabled" data-box-pos="cr" data-img-effect="enabled" data-text-effect="enabled">
              <div className="owl_control">
                <div className="fn_prev"><span><span className="a"></span><span className="b"></span><span className="c"></span></span></div>
                <div className="fn_next"><span><span className="a"></span><span className="b"></span><span className="c"></span></span></div>
              </div>
              <div className="swiper-pagination"></div>
              <div className="swiper-wrapper">
                <div className="swiper-slide">
                  <div className="item">
                    <div className="img_holder has-slider-video"><video className="slider-media" autoPlay muted loop playsInline preload="metadata" aria-hidden="true"><source src="/home/All Units Mobile.webm" type="video/webm" media="(max-width: 768px)" /><source src="/home/All Units Website Video.webm" type="video/webm" /></video></div>
                    <div className="title_holder">
                      <div className="inner">
                        <div className="in">
                          <p><span>Established 1977</span></p>
                          <h1 className="hero-heading"><span>Prem Industries</span></h1>
                          <div className="desc"><span>An industrial manufacturing company in India delivering packaging, sheet metal and injection molding for industrial supply chains.</span></div>
                        </div>
                      </div>
                    </div>
                    <div className="pm-mobile-hero-copy">
                      <p>Established 1977</p>
                      <h1>Prem Industries</h1>
                      <div>An industrial manufacturing company in India delivering packaging, sheet metal and injection molding for industrial supply chains.</div>
                    </div>
                  </div>
                </div>

                <div className="swiper-slide">
                  <div className="item">
                    <div className="img_holder has-slider-video"><video className="slider-media" muted loop playsInline preload="none" aria-hidden="true"><source src="/home/Packaging Mobile.webm" type="video/webm" media="(max-width: 768px)" /><source src="/home/Packaging.webm" type="video/webm" /></video></div>
                    <div className="title_holder">
                      <div className="inner">
                        <div className="in">
                          <p><span>Packaging</span></p>
                          <h2 className="hero-heading"><span>Prem Packaging</span></h2>
                          <div className="desc"><span>Custom packaging manufacturer in India serving FMCG, retail, D2C and industrial programs.</span></div>
                        </div>
                      </div>
                    </div>
                    <div className="pm-mobile-hero-copy">
                      <p>Packaging</p>
                      <h2>Prem Packaging</h2>
                      <div>Custom packaging manufacturer in India serving FMCG, retail, D2C and industrial programs.</div>
                    </div>
                  </div>
                </div>

                <div className="swiper-slide">
                  <div className="item">
                    <div className="img_holder has-slider-video"><video className="slider-media" muted loop playsInline preload="none" aria-hidden="true"><source src="/home/Sheet Metal Mobile.webm" type="video/webm" media="(max-width: 768px)" /><source src="/home/Sheet Metal.webm" type="video/webm" /></video></div>
                    <div className="title_holder">
                      <div className="inner">
                        <div className="in">
                          <p><span>Fabrication</span></p>
                          <h2 className="hero-heading"><span>Sheet Metal</span></h2>
                          <div className="desc"><span>OEM manufacturing company in India producing precision components for automotive, appliance and OEM supply chains.</span></div>
                        </div>
                      </div>
                    </div>
                    <div className="pm-mobile-hero-copy">
                      <p>Fabrication</p>
                      <h2>Sheet Metal</h2>
                      <div>OEM manufacturing company in India producing precision components for automotive, appliance and OEM supply chains.</div>
                    </div>
                  </div>
                </div>

                <div className="swiper-slide">
                  <div className="item">
                    <div className="img_holder has-slider-video"><video className="slider-media" muted loop playsInline preload="none" aria-hidden="true"><source src="/home/Injection Moulding Mobile.webm" type="video/webm" media="(max-width: 768px)" /><source src="/home/Injection Moulding.webm" type="video/webm" /></video></div>
                    <div className="title_holder">
                      <div className="inner">
                        <div className="in">
                          <p><span>Molding</span></p>
                          <h2 className="hero-heading"><span>Injection Molding</span></h2>
                          <div className="desc"><span>Leading ODM manufacturer company in India offering high-volume plastic components with controlled tolerances.</span></div>
                        </div>
                      </div>
                    </div>
                    <div className="pm-mobile-hero-copy">
                      <p>Molding</p>
                      <h2>Injection Molding</h2>
                      <div>Leading ODM manufacturer company in India offering high-volume plastic components with controlled tolerances.</div>
                    </div>
                  </div>
                </div>
              </div>


            </div>
      </div>
      <DivisionCardsSection />
      <AboutSection />
      <WhatsNewSection />
      <DeliveryModelSection />
      <div className="pm-legacy-part">

            <div className="fn_cs_call_to_action">
              <div className="container">
                <div className="cta_holder">
                  <div className="title_holder">
                    <h3>Sustainability</h3>
                    <p>As a packaging manufacturer in Ghaziabad and OEM manufacturing company in Delhi NCR, we adapt our manufacturing workflows to application-specific requirements — whether the need is precision sheet metal parts, molded plastic components, or packaging aligned to commercial scale.</p>
                  </div>
                  <div className="link_holder">
                    Corrugation - Offset Print - Rigid Boxes - Flexible Solutions - Labels & Tapes - Steel - Metal Components
                  </div>
                </div>
              </div>
            </div>



            <div className="testimonial_section" data-bg-img="/home/Sustainability.webp" style={{ backgroundImage: "url('/home/Sustainability.webp')" }}>

              <div className="overlay"></div>


              <div className="fn_cs_single_testimonial">
                <div className="container">
                  <div className="inner">
                    <img className="fn__svg" src="/svg/quotes.svg" alt="" width={40} height={40} loading="lazy" />
                    <div className="content_holder">
                      <p></p>
                      <h3>Integrated Manufacturing Capability</h3>
                      <h5>Industrial Solutions Provider India — Process And Technology Discipline</h5>
                    </div>
                  </div>
                </div>
              </div>


            </div>




            <div className="fn_cs_project_sticky_full">
               <div className="inner">
                <div className="left_part">
                  <div className="fn_cs_sticky_section">
                   <h3>Customer-Focused Product Execution</h3>
                   <p>Manufacturing Partner for OEMs in India — event participation, industry coverage, and milestones — backed by official references.</p>
                   <a href="/contact">NEXT STEP</a>
                  </div>
                </div>
                <div className="right_part">
                 <div className="fn_cs_sticky_section">
                  <ul>
                     <li>
                      <div className="item">
                       <div className="img_holder">
                        <img src="/sheetmetal/press-new.webp" alt="Sheet Metal Components" width={560} height={375} loading="lazy" />
                        <div className="abs_img" data-bg-img="/sheetmetal/press-new.webp" style={{ backgroundImage: "url('/sheetmetal/press-new.webp')" }}></div>
                        <a href="/sheet-metal-components" aria-label="Explore Sheet Metal Components"></a>
                       </div>
                       <div className="title_holder">
                        <h3><a href="/sheet-metal-components">Sheet Metal Components</a></h3>
                        <span className="desc">Dadri unit: 25 running presses from 40 to 650 tons, plus an in-house tool room.</span>
                        <p>
                           <a href="/sheet-metal-components">
                            <span className="text">Explore Capability</span>
                            <span className="arrow">
                             <img className="fn__svg" src="/svg/arrow-r.svg" alt="" width={16} height={16} loading="lazy" />
                            </span>
                           </a>
                        </p>
                       </div>
                      </div>
                     </li>
                     <li>
                      <div className="item">
                       <div className="img_holder">
                        <img src="/injectionmolding/injection.webp" alt="Injection Moulding" width={560} height={375} loading="lazy" />
                        <div className="abs_img" data-bg-img="/injectionmolding/injection.webp" style={{ backgroundImage: "url('/injectionmolding/injection.webp')" }}></div>
                        <a href="/injection-molding" aria-label="Explore Injection Moulding"></a>
                       </div>
                       <div className="title_holder">
                        <h3><a href="/injection-molding">Injection Moulding</a></h3>
                        <span className="desc">Fully equipped in-house tool room for preventive and immediate mould/tool maintenance.</span>
                        <p>
                           <a href="/injection-molding">
                            <span className="text">Explore Capability</span>
                            <span className="arrow">
                             <img className="fn__svg" src="/svg/arrow-r.svg" alt="" width={16} height={16} loading="lazy" />
                            </span>
                           </a>
                        </p>
                       </div>
                      </div>
                     </li>
                     <li>
                      <div className="item">
                       <div className="img_holder">
                        <img src="/sheetmetal/slitting-1.webp" alt="Coil Processing" width={560} height={375} loading="lazy" />
                        <div className="abs_img" data-bg-img="/sheetmetal/slitting-1.webp" style={{ backgroundImage: "url('/sheetmetal/slitting-1.webp')" }}></div>
                        <a href="/machinery" aria-label="Explore Coil Processing Machinery"></a>
                       </div>
                       <div className="title_holder">
                        <h3><a href="/machinery">Coil Processing</a></h3>
                        <span className="desc">1 coil slitting line, 3 cut-to-length machines and 1 shearing machine.</span>
                        <p>
                           <a href="/machinery">
                            <span className="text">Explore Capability</span>
                            <span className="arrow">
                             <img className="fn__svg" src="/svg/arrow-r.svg" alt="" width={16} height={16} loading="lazy" />
                            </span>
                           </a>
                        </p>
                       </div>
                      </div>
                     </li>
                     <li>
                      <div className="item">
                       <div className="img_holder">
                        <img src="/clients/banner.webp" alt="Our Clients" width={560} height={375} loading="lazy" />
                        <div className="abs_img" data-bg-img="/clients/banner.webp" style={{ backgroundImage: "url('/clients/banner.webp')" }}></div>
                        <a href="/clients" aria-label="View Our Clients"></a>
                       </div>
                       <div className="title_holder">
                        <h3><a href="/clients">Our Clients</a></h3>
                        <span className="desc">100+ brands trust us daily; Dabur India has been with us since 1978.</span>
                        <p>
                           <a href="/clients">
                            <span className="text">View Clients</span>
                            <span className="arrow">
                             <img className="fn__svg" src="/svg/arrow-r.svg" alt="" width={16} height={16} loading="lazy" />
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
      </div>

      <section className="pm-faq-section" id="home-faq" aria-labelledby="home-faq-title">
        <div className="pm-faq-shell">
          <div className="pm-faq-header">
            <span className="pm-faq-eyebrow">Common Questions</span>
            <h2 id="home-faq-title" className="pm-faq-heading">
              Frequently
              <br />
              Asked Questions
            </h2>
          </div>

          <div className="pm-faq-list">
              <details className="pm-faq-item" open>
                <summary>
                  What manufacturing divisions does Prem Industries India Limited operate?
                </summary>
                <div className="pm-faq-answer">
                  <p>
                    Prem Industries India Limited operates across four integrated
                    business areas: industrial and custom packaging (corrugated
                    boxes, offset folding cartons, flexible laminates, rigid
                    boxes, labels and tapes), sheet metal fabrication and press
                    shop components, plastic injection moulding (160T to 3000T),
                    and processed steel trading (PPGI, PPGL, Galvalume, stainless
                    steel, coils and structural steel).
                  </p>
                </div>
              </details>

              <details className="pm-faq-item">
                <summary>
                  Where are Prem Industries manufacturing units located?
                </summary>
                <div className="pm-faq-answer">
                  <p>
                    We operate four specialized manufacturing units spanning
                    4,75,000 square feet across Ghaziabad, Greater Noida and
                    Dadri in Uttar Pradesh (Delhi NCR), supported by six
                    warehousing locations covering 1,00,000 square feet in North
                    India.
                  </p>
                </div>
              </details>

              <details className="pm-faq-item">
                <summary>
                  Does Prem Industries support OEM, ODM and contract manufacturing programs?
                </summary>
                <div className="pm-faq-answer">
                  <p>
                    Yes. Established in 1977, Prem Industries partners with OEMs,
                    consumer durable brands, automotive suppliers, FMCG companies
                    and e-commerce leaders for high-volume contract
                    manufacturing, custom tooling, in-house mould maintenance and
                    turnkey ODM assemblies including air coolers and kitchen
                    chimneys.
                  </p>
                </div>
              </details>

              <details className="pm-faq-item">
                <summary>
                  What quality certifications and testing facilities do you maintain?
                </summary>
                <div className="pm-faq-answer">
                  <p>
                    Our operations are ISO 9001:2015 and FSC certified, backed by
                    dedicated in-house quality testing laboratories, documented
                    process controls, dimensional inspection equipment and
                    trained quality specialists across every production stage.
                  </p>
                </div>
              </details>

              <details className="pm-faq-item">
                <summary>
                  Can Prem Industries handle both low-volume prototyping and high-volume recurring orders?
                </summary>
                <div className="pm-faq-answer">
                  <p>
                    Yes. Our vertically integrated facilities and in-house tool
                    room are structured to support initial prototyping, sampling
                    and pilot runs as well as scalable, just-in-time recurring
                    production schedules for enterprise supply chains.
                  </p>
                </div>
              </details>

              <details className="pm-faq-item">
                <summary>
                  How does Prem Industries approach sustainability in manufacturing?
                </summary>
                <div className="pm-faq-answer">
                  <p>
                    We prioritize recyclable materials, waste reduction and
                    energy efficiency across our packaging, plastics and metal
                    programs. A 0.5 MW solar power plant is already operational,
                    and we are working toward 100% carbon-free electrical
                    generation by 2030.
                  </p>
                </div>
              </details>
          </div>
        </div>
      </section>
    </div>
  );
}
