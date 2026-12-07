import type { Metadata } from "next";

import SeoPageScripts from "@/components/common/SeoPageScripts";

export const metadata: Metadata = {
  title: "CTL Machine | Prem Industries",
  description: "Our CTL, or Cut to Length, Machine section expertly transforms raw coil into flat, cut sheets that match your project dimensions exactly. This precision process begins with full coil decoiling and proceeds through leveling, slitting, and precision cutting, making it ideal for clients who require she",
  keywords: [
    "CTL machine India",
    "cut to length machine India",
    "steel CTL processing India",
    "Prem Industries CTL machine",
  ],
  alternates: { canonical: "/ctl-machine" },
};

export default function Page() {
  return (
    <div className="industify-next-body" suppressHydrationWarning>
      <SeoPageScripts
        route="/ctl-machine"
        title="CTL Machine | Prem Industries"
        description="Cut to Length (CTL) machine processing raw coil into flat, cut sheets at Prem Industries India Limited."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: "CTL Machine", href: "/ctl-machine" },
        ]}
        image="/img/service/single/4.jpg"
      />
      <div className="industify_fn_pagetitle">
            <div className="container">
              <div className="title_holder">
                <h3>Corrugation - Offset Print - Rigid Boxes - Flexible Solutions - Labels & Tapes - Steel - Metal Components</h3>
                <div className="industify_fn_breadcrumbs">
                  <ul>
                    <li><a href="/" title="Home">Home</a></li>
                    <li className="separator"><span></span></li>
                    <li><a href="/services" title="Services">Service Posts</a></li>
                    <li className="separator"><span></span></li>
                    <li><span className="bread-current">CTL Machine</span></li>
                  </ul>
                </div>
              </div>
            </div>
          </div>




          <div className="industify_fn_sidebarpage">
            <div className="container">
              <div className="s_inner">



                <div className="industify_fn_leftsidebar">


                  <div className="industify_fn_service_single">

                    <div className="img_holder">
                      <img src="/img/service/single/4.jpg" alt="" />
                    </div>

                    <div className="desc_holder">
                      <p>CTL (cut to length) machines - 3</p>
                      <p>We boast a cutting-edge infrastructure and innovative design for our sheet metal fabrication unit that sets new industry standards to deliver quality products to our customers. The factory is set up on a land of 22000 sq. mt area. The build-up area is about 4.5 lakh sq. ft having 3 floors.</p>
                    </div>


                    <div className="fn_cs_check_list">
                      <h3>Machine</h3>
                      <div className="list">
                        <ul>
                          <li>
                            <div className="item">
                              <img className="fn__svg" src="/svg/check.svg" alt="svg" />
                              <p>CTL (cut to length) machines - 3</p>
                            </div>
                          </li>
                          <li>
                            <div className="item">
                              <img className="fn__svg" src="/svg/check.svg" alt="svg" />
                              <p>We are currently supplying 12000 metric tonnes per month. We cater to almost all major OEMs in North India.</p>
                            </div>
                          </li>
                          <li>
                            <div className="item">
                              <img className="fn__svg" src="/svg/check.svg" alt="svg" />
                              <p>CTL (cut to length) machines - 3</p>
                            </div>
                          </li>
                          <li>
                            <div className="item">
                              <img className="fn__svg" src="/svg/check.svg" alt="svg" />
                              <p>We boast a cutting-edge infrastructure and innovative design for our sheet metal fabrication unit that sets new industry standards to deliver quality products to our customers. The factory is set up on a land of 22000 sq. mt area. The build-up area is about 4.5 lakh sq. ft having 3 floors.</p>
                            </div>
                          </li>
                          <li>
                            <div className="item">
                              <img className="fn__svg" src="/svg/check.svg" alt="svg" />
                              <p>Plant and machinery</p>
                            </div>
                          </li>
                          <li>
                            <div className="item">
                              <img className="fn__svg" src="/svg/check.svg" alt="svg" />
                              <p>Coil slitting machine - 1</p>
                            </div>
                          </li>
                        </ul>
                      </div>
                    </div>



                    <div className="fn_cs_call_to_action corner">
                      <div className="container">
                        <div className="cta_holder">
                          <div className="title_holder">
                            <h3>CTL (cut to length) machines - 3</h3>
                            <p>CTL (cut to length) machines - 3</p>
                          </div>
                          <div className="link_holder">
                            <a href="/contact">CTL (cut to length) machines - 3</a>
                          </div>
                        </div>
                      </div>
                    </div>




                    <div data-html="/includes/random-service.html" data-index="4" data-count="2"></div>


                  </div>



                </div>




                <div className="industify_fn_rightsidebar">



                  <div className="service_list_as_function">
                    <div className="title">
                      <h3>Get In Touch</h3>
                    </div>
                    <div className="list_holder">
                      <ul>
                        <li><a href="/packaging">Corrugation - Offset Print - Rigid Boxes - Flexible Solutions - Labels & Tapes - Steel - Metal Components</a></li>
                        <li><a href="/oem-manufacturing-india">Machine</a></li>
                        <li><a href="/injection-molding">Plant and machinery</a></li>
                        <li><a href="/slitting-machine">Coil slitting machine - 1</a></li>
                        <li><a href="/shearing-machine">CTL (cut to length) machines - 3</a></li>
                        <li className="active"><a href="/ctl-machine">CTL (cut to length) machines - 3</a></li>
                        <li><a href="/press-shop">Get In Touch</a></li>
                        <li><a href="/sheet-metal-components">Corrugation - Offset Print - Rigid Boxes - Flexible Solutions - Labels & Tapes - Steel - Metal Components</a></li>
                        <li><a href="/sheet-metal-fabrication">Machine</a></li>
                      </ul>
                    </div>
                  </div>



                  <div data-html="/includes/sidebar.html"></div>



                </div>


              </div>
            </div>
          </div>
    </div>
  );
}
