import type { Metadata } from "next";

import SeoPageScripts from "@/components/common/SeoPageScripts";

export const metadata: Metadata = {
  title: "Industrial Solutions India | Prem Industries",
  description: "Prem Industries India Limited delivers industrial solutions in India for OEM and B2B buyers that need reliable manufacturing services, engineering support, and scalable output across repeat production programs.",
  keywords: [
    "industrial solutions India",
    "manufacturing solutions India",
    "industrial supply chain India",
    "Prem Industries industrial solutions",
  ],
  alternates: { canonical: "/industrial-solutions-india" },
};

export default function Page() {
  return (
    <div className="industify-next-body" suppressHydrationWarning>
      <SeoPageScripts
        route="/industrial-solutions-india"
        title="Industrial Solutions India | Prem Industries"
        description="Prem Industries India Limited delivers industrial solutions in India for OEM and B2B buyers that need reliable manufacturing services, engineering support, and scalable output across repeat production programs."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: "Industrial Solutions", href: "/industrial-solutions-india" },
        ]}
      />
      <div className="industify_fn_portfolio_single">


            <div className="fn_cs_justified_wrap">
              <div className="fn_cs_justified fn_cs_lightgallery" data-height="380" data-gutter="5">
                <a className="lightbox" href="" data-src="/unit/Unit4.webp">
                  <img src="/unit/Unit4.webp" alt="" />
                  <span className="plus"></span>
                </a>
                <a className="lightbox" href="" data-src="/quality/hero-inspection.webp">
                  <img src="/quality/hero-inspection.webp" alt="" />
                  <span className="plus"></span>
                </a>
                <a className="lightbox" href="" data-src="/home/Innovation.webp">
                  <img src="/home/Innovation.webp" alt="" />
                  <span className="plus"></span>
                </a>
                <a className="lightbox" href="" data-src="/home/hero-packaging.webp">
                  <img src="/home/hero-packaging.webp" alt="" />
                  <span className="plus"></span>
                </a>
                <a className="lightbox" href="" data-src="/sheetmetal/press-new.webp">
                  <img src="/sheetmetal/press-new.webp" alt="" />
                  <span className="plus"></span>
                </a>
                <a className="lightbox" href="" data-src="/injectionmolding/injection.webp">
                  <img src="/injectionmolding/injection.webp" alt="" />
                  <span className="plus"></span>
                </a>
                <a className="lightbox" href="" data-src="/sheetmetal/slitting-1.webp">
                  <img src="/sheetmetal/slitting-1.webp" alt="" />
                  <span className="plus"></span>
                </a>
                <a className="lightbox" href="" data-src="/unit/Unit1.webp">
                  <img src="/unit/Unit1.webp" alt="" />
                  <span className="plus"></span>
                </a>
              </div>
            </div>



            <div className="industify_fn_psingle_content">
              <div className="container">
                <div className="content_in">

                  <div className="content_part">

                    <h3>Industrial Solutions Provider India</h3>

                    <p>Prem Industries India Limited delivers industrial solutions in India for OEM and B2B buyers that need reliable manufacturing services, engineering support, and scalable output across repeat production programs.</p>

                    <p>Industrial Manufacturing Company India Enterprise-scale production support and execution OEM Manufacturing India Reliable contract manufacturing for long-term programs Contract Manufacturing India Structured outsourcing and scalable supply models Custom Product Manufacturing India Tailored production workflows for unique products</p>

                    <p>High-volume production support for formed metal and plastic components with process stability and controlled quality workflows.</p>

                    <p>Dedicated execution models for quality assurance, lead-time control, and predictable dispatch cycles.</p>

                    <h4>Industrial Solutions India</h4>

                    <p>From production onboarding to repeat runs, we support complete industrial delivery workflows for long-term customer programs.</p>

                    <blockquote>Connect with our team for project discussions on custom manufacturing, production capacity, quality expectations, and delivery planning across multi-process industrial programs.</blockquote>

                    <div className="share_box">
                      <div className="industify_fn_share_icons">
                        <label>Share:</label>
                        <ul>
                          <li><a href="http://www.facebook.com/sharer.php?u=https://frenify.net/envato/frenify/html/industify/1/portfolio-single-9.html" target="_blank"><i className="xcon-facebook"></i></a></li>
                          <li><a href="https://twitter.com/share?url=https://frenify.net/envato/frenify/html/industify/1/portfolio-single-9.html" target="_blank"><i className="xcon-twitter"></i></a></li>
                          <li><a href="https://plus.google.com/share?url=https://frenify.net/envato/frenify/html/industify/1/portfolio-single-9.html" target="_blank"><i className="xcon-gplus"></i></a></li>
                          <li><a href="http://pinterest.com/pin/create/button/?url=https://frenify.net/envato/frenify/html/industify/1/portfolio-single-9.html&amp;" target="_blank"><i className="xcon-pinterest"></i></a></li>
                          <li><a href="https://www.vk.com/sharer.php?url=https://frenify.net/envato/frenify/html/industify/1/portfolio-single-9.html" target="_blank"><i className="xcon-vkontakte"></i></a></li>
                        </ul>
                      </div>
                    </div>

                  </div>

                  <div className="helpful_part">

                    <div className="hp_inner">
                      <ul>
                        <li>
                          <p>Contact Prem Industries India Limited OEM Manufacturing India WhatsApp</p>
                          <span>Quick navigation</span>
                        </li>
                        <li>
                          <p>Related industrial pages</p>
                          <span>Industrial component manufacturing</span>
                        </li>
                        <li>
                          <p>OEM-oriented execution</p>
                          <span>End-to-end manufacturing solutions</span>
                        </li>
                        <li>
                          <p>01 Need an industrial manufacturing partner?</p>
                          <span>02 Structured for long-term program support</span>
                        </li>
                        <li>
                          <p>03 Aligned to OEM and B2B procurement logic</p>
                          <span></span>
                        </li>
                        <li>
                          <p></p>
                          <span></span>
                        </li>
                        <li>
                          <p>Quick action</p>
                          <span></span>
                        </li>
                      </ul>
                    </div>
                  </div>


                </div>
              </div>
            </div>


          </div>
    </div>
  );
}
