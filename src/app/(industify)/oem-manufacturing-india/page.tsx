import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "OEM Manufacturing India | Prem Industries",
  description: "We support OEM manufacturing in India through structured production, quality-focused contract execution, and scalable industrial supply support.",
  alternates: { canonical: "/oem-manufacturing-india" },
};

const pageMarkup = `<!-- Page Title -->
    <div class="industify_fn_pagetitle">
      <div class="container">
        <div class="title_holder">
          <h3>OEM Manufacturing Company India</h3>
          <div class="industify_fn_breadcrumbs">
            <ul>
              <li><a href="/" title="Home">Home</a></li>
              <li class="separator"><span></span></li>
              <li><a href="/services" title="Services">Service Posts</a></li>
              <li class="separator"><span></span></li>
              <li><span class="bread-current">OEM Manufacturing India</span></li>
            </ul>
          </div>
        </div>
      </div>
    </div>
    <!-- /Page Title -->


    <!-- Sidebar Page -->
    <div class="industify_fn_sidebarpage">
      <div class="container">
        <div class="s_inner">


          <!-- Main Sidebar: Left -->
          <div class="industify_fn_leftsidebar">

            <!-- Single Service -->
            <div class="industify_fn_service_single">

              <div class="img_holder">
                <img src="/img/service/single/8.jpg" alt="" />
              </div>

              <div class="desc_holder">
                <p>We support OEM manufacturing in India through structured production, quality-focused contract execution, and scalable industrial supply support.</p>
                <p>Industrial Solutions India Broader industrial support for OEM programs Manufacturing Company India Our full-scale manufacturing capability overview Get Manufacturing Quote Share requirements and receive a direct response</p>
              </div>

              <!-- Check List Shortcode -->
              <div class="fn_cs_check_list">
                <h3>OEM Manufacturing India</h3>
                <div class="list">
                  <ul>
                    <li>
                      <div class="item">
                        <img class="fn__svg" src="/svg/check.svg" alt="svg" />
                        <p>Get Manufacturing Quote Manufacturing Company India WhatsApp</p>
                      </div>
                    </li>
                    <li>
                      <div class="item">
                        <img class="fn__svg" src="/svg/check.svg" alt="svg" />
                        <p>Quick navigation</p>
                      </div>
                    </li>
                    <li>
                      <div class="item">
                        <img class="fn__svg" src="/svg/check.svg" alt="svg" />
                        <p>Related manufacturing pages</p>
                      </div>
                    </li>
                    <li>
                      <div class="item">
                        <img class="fn__svg" src="/svg/check.svg" alt="svg" />
                        <p>Signal 1</p>
                      </div>
                    </li>
                    <li>
                      <div class="item">
                        <img class="fn__svg" src="/svg/check.svg" alt="svg" />
                        <p>OEM manufacturing support with multi-process production capability</p>
                      </div>
                    </li>
                    <li>
                      <div class="item">
                        <img class="fn__svg" src="/svg/check.svg" alt="svg" />
                        <p>Signal 2</p>
                      </div>
                    </li>
                  </ul>
                </div>
              </div>
              <!-- Check List Shortcode -->

              <!-- Call to Action Shortcode (with corner) -->
              <div class="fn_cs_call_to_action corner">
                <div class="container">
                  <div class="cta_holder">
                    <div class="title_holder">
                      <h3>Contract manufacturing programs designed for high-volume and repeat consistency</h3>
                      <p>Our OEM programs are structured to help customers reduce execution uncertainty through tighter process control, aligned engineering support, and repeatable production management.</p>
                    </div>
                    <div class="link_holder">
                      <a href="/contact">Signal 3</a>
                    </div>
                  </div>
                </div>
              </div>
              <!-- /Call to Action Shortcode (with corner) -->

              <!-- Get Random Services -->
              <!-- You can change data-index value to exclude 1st service single from the service list. You can also change data-count value to set including services count. -->
              <div data-html="/includes/random-service.html" data-index="8" data-count="2"></div>
              <!-- /Get Random Services -->

            </div>
            <!-- /Single Service -->


          </div>
          <!-- /Main Sidebar: Left -->


          <!-- Main Sidebar: Right -->
          <div class="industify_fn_rightsidebar">


            <!-- Service List -->
            <div class="service_list_as_function">
              <div class="title">
                <h3>Engineering and production teams aligned for quality-first execution</h3>
              </div>
              <div class="list_holder">
                <ul>
                  <li><a href="/packaging">01 OEM and contract manufacturing strengths</a></li>
                  <li class="active"><a href="/oem-manufacturing-india">02 Designed for recurring industrial demand</a></li>
                  <li><a href="/injection-molding">03 Single-partner thinking for manufacturing buyers</a></li>
                  <li><a href="/slitting-machine"></a></li>
                  <li><a href="/shearing-machine"></a></li>
                  <li><a href="/ctl-machine">Quick action</a></li>
                  <li><a href="/press-shop">Get Manufacturing Quote Manufacturing Company India WhatsApp</a></li>
                  <li><a href="/sheet-metal-components">Related OEM Service Pages</a></li>
                  <li><a href="/sheet-metal-fabrication">Industrial Solutions India</a></li>
                </ul>
              </div>
            </div>
            <!-- /Service List -->

            <!-- Get Sidebar -->
            <div data-html="/includes/sidebar.html"></div>
            <!-- /Get Sidebar -->


          </div>
          <!-- Main Sidebar: Right -->

        </div>
      </div>
    </div>
    <!-- /Sidebar Page -->


    <!-- Footer -->
    <!-- /Footer -->`;

export default function Page() {
  return (
    <div
      className="industify-next-body"
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: pageMarkup }}
    />
  );
}
