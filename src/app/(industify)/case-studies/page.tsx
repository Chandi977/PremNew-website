import type { Metadata } from "next";

import SeoPageScripts from "@/components/common/SeoPageScripts";

export const metadata: Metadata = {
  title: "Manufacturing Case Studies | Prem Industries",
  description: "These case studies showcase how production discipline, process visibility, and engineering support can improve reliability across industrial programs.",
  keywords: [
    "Prem Industries case studies",
    "industrial manufacturing case studies India",
    "sheet metal case study",
    "injection moulding case study",
    "packaging case study",
  ],
  alternates: { canonical: "/case-studies" },
};

export default function Page() {
  return (
    <div className="industify-next-body" suppressHydrationWarning>
      <SeoPageScripts
        route="/case-studies"
        title="Manufacturing Case Studies | Prem Industries"
        description="These case studies showcase how production discipline, process visibility, and engineering support can improve reliability across industrial programs."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Case Studies", href: "/case-studies" },
        ]}
        image="/clients/banner.webp"
      />
          <div className="prem-asset-banner" style={{ backgroundImage: "url('/clients/banner.webp')" }}>
            <div className="prem-asset-inner"><h1>Case Studies</h1></div>
          </div>






          <div className="industify_fn_pagetitle">
            <div className="container">
              <div className="title_holder">
                <h3>Insights</h3>
                <div className="industify_fn_breadcrumbs">
                  <ul>
                    <li><a href="/" title="Home">Home</a></li>
                    <li className="separator"><span></span></li>
                    <li><span className="bread-current">Projects</span></li>
                  </ul>
                </div>
              </div>
            </div>
          </div>




          <div className="industify_fn_portfolio_page">


            <div className="portfolio_list">
              <div className="container">
                <div className="filter">
                  <button type="button" aria-expanded="false">Manufacturing Case Studies</button>
                  <span className="spinner"></span>
                  <ul className="fn_filter">
                    <li><button type="button" className="active" data-filter="*">Automotive Bracket Line Stabilization</button></li>
                    <li><button type="button" data-filter=".aerospace">Read study › Related service ›</button></li>
                    <li><button type="button" data-filter=".car_industry">Appliance Housing Ramp-Up</button></li>
                    <li><button type="button" data-filter=".construction">Read study › Related service ›</button></li>
                    <li><button type="button" data-filter=".gas_and_oil">Coil Processing Fast-Turnaround Program</button></li>
                    <li><button type="button" data-filter=".machinery">Read study › Related service ›</button></li>
                  </ul>
                </div>
                <div className="list_in">
                  <ul className="industify_fn_portfolio_list">

                    <li className="gas_and_oil">
                      <div className="item">
                        <div className="item_in">
                          <a href="/case-studies/sheet-metal-automotive-bracket-line"></a>
                          <div className="img_holder">
                            <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='560' height='375'/%3E" alt="" />
                            <div className="img_abs" data-bg-img="/home/hero-packaging.webp" style={{ backgroundImage: "url('/home/hero-packaging.webp')" }}></div>
                          </div>
                          <div className="title_holder">
                            <h3>Get In Touch</h3>
                            <p>Insights<img className="fn__svg" src="/svg/arrow-r.svg" alt="svg" /></p>
                          </div>
                        </div>
                      </div>
                    </li>

                    <li className="machinery">
                      <div className="item">
                        <div className="item_in">
                          <a href="/case-studies/injection-molding-appliance-housing"></a>
                          <div className="img_holder">
                            <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='560' height='375'/%3E" alt="" />
                            <div className="img_abs" data-bg-img="/sheetmetal/press-new.webp" style={{ backgroundImage: "url('/sheetmetal/press-new.webp')" }}></div>
                          </div>
                          <div className="title_holder">
                            <h3>Manufacturing Case Studies</h3>
                            <p>Automotive Bracket Line Stabilization<img className="fn__svg" src="/svg/arrow-r.svg" alt="svg" /></p>
                          </div>
                        </div>
                      </div>
                    </li>

                    <li className="car_industry">
                      <div className="item">
                        <div className="item_in">
                          <a href="/case-studies/coil-processing-fast-turnaround"></a>
                          <div className="img_holder">
                            <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='560' height='375'/%3E" alt="" />
                            <div className="img_abs" data-bg-img="/injectionmolding/injection.webp" style={{ backgroundImage: "url('/injectionmolding/injection.webp')" }}></div>
                          </div>
                          <div className="title_holder">
                            <h3>Read study › Related service ›</h3>
                            <p>Appliance Housing Ramp-Up<img className="fn__svg" src="/svg/arrow-r.svg" alt="svg" /></p>
                          </div>
                        </div>
                      </div>
                    </li>

                    <li className="aerospace construction">
                      <div className="item">
                        <div className="item_in">
                          <a href="/clients"></a>
                          <div className="img_holder">
                            <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='560' height='375'/%3E" alt="" />
                            <div className="img_abs" data-bg-img="/sheetmetal/slitting-1.webp" style={{ backgroundImage: "url('/sheetmetal/slitting-1.webp')" }}></div>
                          </div>
                          <div className="title_holder">
                            <h3>Read study › Related service ›</h3>
                            <p>Coil Processing Fast-Turnaround Program<img className="fn__svg" src="/svg/arrow-r.svg" alt="svg" /></p>
                          </div>
                        </div>
                      </div>
                    </li>

                    <li className="construction">
                      <div className="item">
                        <div className="item_in">
                          <a href="/contract-manufacturing-india"></a>
                          <div className="img_holder">
                            <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='560' height='375'/%3E" alt="" />
                            <div className="img_abs" data-bg-img="/unit/Unit1.webp" style={{ backgroundImage: "url('/unit/Unit1.webp')" }}></div>
                          </div>
                          <div className="title_holder">
                            <h3>Read study › Related service ›</h3>
                            <p>Get In Touch<img className="fn__svg" src="/svg/arrow-r.svg" alt="svg" /></p>
                          </div>
                        </div>
                      </div>
                    </li>

                    <li className="construction">
                      <div className="item">
                        <div className="item_in">
                          <a href="/custom-product-manufacturing-india"></a>
                          <div className="img_holder">
                            <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='560' height='375'/%3E" alt="" />
                            <div className="img_abs" data-bg-img="/unit/Unit-2.webp" style={{ backgroundImage: "url('/unit/Unit-2.webp')" }}></div>
                          </div>
                          <div className="title_holder">
                            <h3>Insights</h3>
                            <p>Manufacturing Case Studies<img className="fn__svg" src="/svg/arrow-r.svg" alt="svg" /></p>
                          </div>
                        </div>
                      </div>
                    </li>

                  </ul>
                </div>
              </div>
            </div>

          </div>
    </div>
  );
}
