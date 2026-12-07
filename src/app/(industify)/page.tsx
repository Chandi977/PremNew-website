import type { Metadata } from "next";

import { AboutSection, DivisionCardsSection } from "@/components/home/HomeSections";
import { DeliveryModelSection } from "@/components/home/DeliveryModelSection";
import { WhatsNewSection } from "@/components/home/WhatsNewSection";
import SeoPageScripts from "@/components/common/SeoPageScripts";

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
                    <div className="img_holder has-slider-video"><video className="slider-media" autoPlay muted loop playsInline preload="metadata" aria-hidden="true"><source src="/home/PremHero.mp4" type="video/mp4" /></video></div>
                    <div className="title_holder">
                      <div className="inner">
                        <div className="in">
                          <p><span>Established 1966</span></p>
                          <h1 className="hero-heading"><span>Prem Industries</span></h1>
                          <div className="desc"><span>An industrial manufacturing company in India delivering packaging, sheet metal and injection molding for industrial supply chains.</span></div>
                        </div>
                      </div>
                    </div>
                    <div className="pm-mobile-hero-copy">
                      <p>Established 1966</p>
                      <h1>Prem Industries</h1>
                      <div>An industrial manufacturing company in India delivering packaging, sheet metal and injection molding for industrial supply chains.</div>
                    </div>
                  </div>
                </div>

                <div className="swiper-slide">
                  <div className="item">
                    <div className="img_holder has-slider-video"><video className="slider-media" autoPlay muted loop playsInline preload="metadata" aria-hidden="true"><source src="/home/Ecom.webm" type="video/webm" /></video></div>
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
                    <div className="img_holder has-slider-video"><video className="slider-media" autoPlay muted loop playsInline preload="metadata" aria-hidden="true"><source src="/sheetmetal/Comp%201_1.mp4" type="video/mp4" /></video></div>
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
                    <div className="img_holder has-slider-video"><video className="slider-media" autoPlay muted loop playsInline preload="metadata" aria-hidden="true"><source src="/injectionmolding/hero.webm" type="video/webm" /></video></div>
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



            <div className="testimonial_section" data-bg-img="/home/Sustainability.jpg" style={{ backgroundImage: "url('/img/testimonial/bg.jpg')" }}>

              <div className="overlay"></div>


              <div className="fn_cs_single_testimonial">
                <div className="container">
                  <div className="inner">
                    <img className="fn__svg" src="/svg/quotes.svg" alt="svg" />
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
                   <a href="/case-studies">NEXT STEP</a>
                  </div>
                </div>
                <div className="right_part">
                 <div className="fn_cs_sticky_section">
                  <ul>
                     <li>
                      <div className="item">
                       <div className="img_holder">
                        <img src="/sheetmetal/press-new.jpg" alt="Sheet Metal Components" />
                        <div className="abs_img" data-bg-img="/sheetmetal/press-new.jpg" style={{ backgroundImage: "url('/sheetmetal/press-new.jpg')" }}></div>
                        <a href="/case-studies/sheet-metal-automotive-bracket-line"></a>
                       </div>
                       <div className="title_holder">
                        <h3><a href="/case-studies/sheet-metal-automotive-bracket-line">Sheet Metal Components</a></h3>
                        <span className="desc">Dadri unit: 25 running presses from 40 to 650 tons, plus an in-house tool room.</span>
                        <p>
                           <a href="/case-studies/sheet-metal-automotive-bracket-line">
                            <span className="text">View Case Study</span>
                            <span className="arrow">
                             <img className="fn__svg" src="/svg/arrow-r.svg" alt="svg" />
                            </span>
                           </a>
                        </p>
                       </div>
                      </div>
                     </li>
                     <li>
                      <div className="item">
                       <div className="img_holder">
                        <img src="/injectionmolding/injection.webp" alt="Injection Moulding" />
                        <div className="abs_img" data-bg-img="/injectionmolding/injection.webp" style={{ backgroundImage: "url('/injectionmolding/injection.webp')" }}></div>
                        <a href="/case-studies/injection-molding-appliance-housing"></a>
                       </div>
                       <div className="title_holder">
                        <h3><a href="/case-studies/injection-molding-appliance-housing">Injection Moulding</a></h3>
                        <span className="desc">Fully equipped in-house tool room for preventive and immediate mould/tool maintenance.</span>
                        <p>
                           <a href="/case-studies/injection-molding-appliance-housing">
                            <span className="text">View Case Study</span>
                            <span className="arrow">
                             <img className="fn__svg" src="/svg/arrow-r.svg" alt="svg" />
                            </span>
                           </a>
                        </p>
                       </div>
                      </div>
                     </li>
                     <li>
                      <div className="item">
                       <div className="img_holder">
                        <img src="/sheetmetal/slitting-1.jpg" alt="Coil Processing" />
                        <div className="abs_img" data-bg-img="/sheetmetal/slitting-1.jpg" style={{ backgroundImage: "url('/sheetmetal/slitting-1.jpg')" }}></div>
                        <a href="/case-studies/coil-processing-fast-turnaround"></a>
                       </div>
                       <div className="title_holder">
                        <h3><a href="/case-studies/coil-processing-fast-turnaround">Coil Processing</a></h3>
                        <span className="desc">1 coil slitting line, 3 cut-to-length machines and 1 shearing machine.</span>
                        <p>
                           <a href="/case-studies/coil-processing-fast-turnaround">
                            <span className="text">View Case Study</span>
                            <span className="arrow">
                             <img className="fn__svg" src="/svg/arrow-r.svg" alt="svg" />
                            </span>
                           </a>
                        </p>
                       </div>
                      </div>
                     </li>
                     <li>
                      <div className="item">
                       <div className="img_holder">
                        <img src="/clients/banner.jpg" alt="Our Clients" />
                        <div className="abs_img" data-bg-img="/clients/banner.jpg" style={{ backgroundImage: "url('/clients/banner.jpg')" }}></div>
                        <a href="/clients"></a>
                       </div>
                       <div className="title_holder">
                        <h3><a href="/clients">Our Clients</a></h3>
                        <span className="desc">100+ brands trust us daily; Dabur India has been with us since 1978.</span>
                        <p>
                           <a href="/clients">
                            <span className="text">View Clients</span>
                            <span className="arrow">
                             <img className="fn__svg" src="/svg/arrow-r.svg" alt="svg" />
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




            <div className="blog_section">

              <div className="overlay" data-bg-img="/img/blog/map.png" style={{ backgroundImage: "url('/img/blog/map.png')" }}></div>


              <div className="fn_cs_main_title">
                <div className="container">
                  <div className="title_holder">
                    <h3>Featured  </h3>
                  </div>
                </div>
              </div>



              <div className="fn_cs_triple_blog_modern fn_alpha">
                 <div className="container">
                  <div className="inner">

                   <ul>
                    <li>
                       <div className="item">
                        <div className="img_holder" data-bg-img="/aahar/AaharBanner2026.jpeg" style={{ backgroundImage: "url('/aahar/AaharBanner2026.jpeg')" }}>
                         <div className="time">
                          <span></span>

                          <h5>Recent Event</h5>
                          <h5></h5>
                         </div>
                         <a href="/blogs/aahar-2026-delhi"></a>
                         <img src="/img/thumb/370-250.jpg" alt="" />
                        </div>
                        <div className="title_holder">
                         <p className="t_header">By <a href="#">Prem Industries India Limited At New Delhi</a><a href="#"></a></p>
                         <h3><a href="/blogs/aahar-2026-delhi">Prem Industries India Limited combines decades of operational experience with modern production systems to support OEM sourcing, industrial manufacturing, and supply continuity for growing businesses.</a></h3>
                         <p className="t_footer"><a href="/blogs/aahar-2026-delhi">Read More</a></p>
                        </div>
                       </div>
                    </li>
                    <li>
                       <div className="item">
                        <div className="img_holder" data-bg-img="/home/sector-packagingsector.jpg" style={{ backgroundImage: "url('/home/sector-packagingsector.jpg')" }}>
                         <div className="time">
                          <span></span>

                          <h5>Manufacturing Sectors</h5>
                          <h5></h5>
                         </div>
                         <a href="/blogs/manufacturing-updates"></a>
                         <img src="/img/thumb/370-250.jpg" alt="" />
                        </div>
                        <div className="title_holder">
                         <p className="t_header">By <a href="#">Prem Industries India Limited</a><a href="#"></a></p>
                         <h3><a href="/blogs/manufacturing-updates">Packaging, Steel, Retail, Construction, Sheet Metal & Injection Moulding Sectors</a></h3>
                         <p className="t_footer"><a href="/blogs/manufacturing-updates">Read More</a></p>
                        </div>
                       </div>
                    </li>
                    <li>
                       <div className="item">
                        <div className="img_holder" data-bg-img="/home/Innovation.jpg" style={{ backgroundImage: "url('/home/Innovation.jpg')" }}>
                         <div className="time">
                          <span></span>

                          <h5>Read The Full Coverage</h5>
                          <h5>View All Blogs</h5>
                         </div>
                         <a href="/career"></a>
                         <img src="/img/thumb/370-250.jpg" alt="" />
                        </div>
                        <div className="title_holder">
                         <p className="t_header">By <a href="#">Established in 1966</a> <a href="#">Advanced Technology Integration</a></p>
                         <h3><a href="/career">Protecting your products with innovative solutions.</a></h3>
                         <p className="t_footer"><a href="/career">Read More</a></p>
                        </div>
                       </div>
                    </li>
                   </ul>

                  </div>
                 </div>
              </div>


            </div>
      </div>
    </div>
  );
}
