import type { Metadata } from "next";

import SeoPageScripts from "@/components/common/SeoPageScripts";

export const metadata: Metadata = {
  title: "Press Shop Services | Prem Industries",
  description: "Prem Industries India Limited's Press Shop is designed to convert flat sheet blanks into intricate components through stamping, pressing, piercing, and forming. Housing hydraulic, mechanical, and servo press systems, our shop handles part sizes ranging from small brackets to medium panel components ",
  keywords: [
    "press shop services India",
    "sheet metal pressing India",
    "metal stamping services India",
    "Prem Industries press shop",
  ],
  alternates: { canonical: "/press-shop" },
};

export default function Page() {
  return (
    <div className="industify-next-body" suppressHydrationWarning>
      <SeoPageScripts
        route="/press-shop"
        title="Press Shop Services | Prem Industries"
        description="Prem Industries India Limited's Press Shop is designed to convert flat sheet blanks into intricate components through stamping, pressing, piercing, and forming."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: "Press Shop Services", href: "/press-shop" },
        ]}
        image="/img/service/single/3.jpg"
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
                    <li><span className="bread-current">Press Shop Services</span></li>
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
                      <img src="/img/service/single/3.jpg" alt="" />
                    </div>

                    <div className="desc_holder">
                      <p>Full range of machines from 40 tons to 650 tons covering all materials required for white goods industries.</p>
                      <p>JB36 SERIES (H Frame), (DOUBLE CRANK) - 315, 650 TON</p>
                    </div>


                    <div className="fn_cs_check_list">
                      <h3>Press</h3>
                      <div className="list">
                        <ul>
                          <li>
                            <div className="item">
                              <img className="fn__svg" src="/svg/check.svg" alt="svg" />
                              <p>Shop</p>
                            </div>
                          </li>
                          <li>
                            <div className="item">
                              <img className="fn__svg" src="/svg/check.svg" alt="svg" />
                              <p>We have installed the following machines with capacities as mentioned below:</p>
                            </div>
                          </li>
                          <li>
                            <div className="item">
                              <img className="fn__svg" src="/svg/check.svg" alt="svg" />
                              <p>Full range of machines from 40 tons to 650 tons covering all materials required for white goods industries.</p>
                            </div>
                          </li>
                          <li>
                            <div className="item">
                              <img className="fn__svg" src="/svg/check.svg" alt="svg" />
                              <p>JH21 SERIES (C Frame) - 45, 60, 63, 110, 160, 250 TON</p>
                            </div>
                          </li>
                          <li>
                            <div className="item">
                              <img className="fn__svg" src="/svg/check.svg" alt="svg" />
                              <p>JB36 SERIES (H Frame), (DOUBLE CRANK) - 315, 650 TON</p>
                            </div>
                          </li>
                          <li>
                            <div className="item">
                              <img className="fn__svg" src="/svg/check.svg" alt="svg" />
                              <p>Fully equipped in-house tool room for preventive and immediate maintenance of moulds/tools: Milling, Drilling, Welding (MIG, TIG, SPOT), Surface grinder, Lathe machine.</p>
                            </div>
                          </li>
                          <li>
                            <div className="item">
                              <img className="fn__svg" src="/svg/check.svg" alt="svg" />
                              <p>Full range of machines from 40 tons to 650 tons covering all materials required for white goods industries.</p>
                            </div>
                          </li>
                        </ul>
                      </div>
                    </div>



                    <div className="fn_cs_call_to_action corner">
                      <div className="container">
                        <div className="cta_holder">
                          <div className="title_holder">
                            <h3>Paint Shop - Powder Coating Paint Shop to be Installed in 2024.</h3>
                            <p>JB36 SERIES (H Frame), (DOUBLE CRANK) - 315, 650 TON</p>
                          </div>
                          <div className="link_holder">
                            <a href="/contact">Get In Touch</a>
                          </div>
                        </div>
                      </div>
                    </div>




                    <div data-html="/includes/random-service.html" data-index="3" data-count="2"></div>


                  </div>



                </div>




                <div className="industify_fn_rightsidebar">



                  <div className="service_list_as_function">
                    <div className="title">
                      <h3>Corrugation - Offset Print - Rigid Boxes - Flexible Solutions - Labels & Tapes - Steel - Metal Components</h3>
                    </div>
                    <div className="list_holder">
                      <ul>
                        <li><a href="/packaging">Press</a></li>
                        <li><a href="/oem-manufacturing-india">Shop</a></li>
                        <li><a href="/injection-molding">We have installed the following machines with capacities as mentioned below:</a></li>
                        <li><a href="/slitting-machine">JH21 SERIES (C Frame) - 45, 60, 63, 110, 160, 250 TON</a></li>
                        <li><a href="/shearing-machine">JB36 SERIES (H Frame), (DOUBLE CRANK) - 315, 650 TON</a></li>
                        <li><a href="/ctl-machine">Fully equipped in-house tool room for preventive and immediate maintenance of moulds/tools: Milling, Drilling, Welding (MIG, TIG, SPOT), Surface grinder, Lathe machine.</a></li>
                        <li className="active"><a href="/press-shop">Paint Shop - Powder Coating Paint Shop to be Installed in 2024.</a></li>
                        <li><a href="/sheet-metal-components">Get In Touch</a></li>
                        <li><a href="/sheet-metal-fabrication">Corrugation - Offset Print - Rigid Boxes - Flexible Solutions - Labels & Tapes - Steel - Metal Components</a></li>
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
