import type { Metadata } from "next";

import { AboutPageSections } from "@/components/about/AboutSections";

const aboutMarkup = `<!-- Hero Header -->
    <div class="fn_cs_hero_header">
         <div class="container">
         <div class="content_holder max450">
           <div class="title_holder">
            <h3>About Us<span>About</span></h3>
            <p>Established in 1966, Prem Industries India Limited stands as a pioneering force in the realm of product packaging solutions. From its inception, the company has been dedicated to innovation, quality, and client satisfaction, earning a stellar reputation in the industry. With an unwavering commitment to excellence, we specialize in an array of packaging offerings, catering to diverse industry needs worldwide.</p>
           </div>
           <div class="btn_holder fn_cs_lightgallery">
             <a class="discover" href="/services">Established in 1966</a>
             <span class="video lightbox" data-src="/sheetmetal/Comp%201_1.mp4">
               <span class="icon"></span>
               <span class="text">Corporate video</span>
             </span>
           </div>
          </div>
         </div>
         <div class="bg_holder">
          <div class="o_img" data-bg-img="/about/vision.jpg" style="background-size:cover;background-position:center;background-repeat:no-repeat" style="background-image:url('/img/hero.jpg')"></div>
          <div class="o_color"></div>
         </div>
    </div>
    <!-- /Hero Header -->

    <!-- Info List -->
    <div class="fn_cs_info_list full" data-cols="3">
       <div class="container">
        <div class="list">
         <ul>
          <li>
             <div class="item">
              <span class="icon">
              <img class="fn__svg" src="/svg/checked.svg" alt="svg" />
              </span>
              <h3>Prem Industries India Limited</h3>
              <p>Established in 1966</p>
             </div>
          </li>
          <li>
             <div class="item">
              <span class="icon">
               <img class="fn__svg" src="/svg/checked.svg" alt="svg" />
              </span>
              <h3>Advanced Technology Integration</h3>
              <p></p>
             </div>
          </li>
          <li>
             <div class="item">
              <span class="icon">
               <img class="fn__svg" src="/svg/checked.svg" alt="svg" />
              </span>
              <h3></h3>
              <p>To pioneer innovative, eco-conscious packaging solutions, fostering enduring partnerships and enhancing brand value.</p>
             </div>
          </li>
         </ul>
        </div>
       </div>
    </div>
    <!-- /Info List -->

    <!-- About Section -->
    <div class="about_section">

      <!-- About Shortcode -->
      <div class="fn_cs_about">
         <div class="container">
          <div class="a_inner">
           <div class="leftpart">
            <div class="title_holder">
               <h3 class="title">To pioneer innovative, eco-conscious packaging solutions, fostering enduring partnerships and enhancing brand value.</h3>
               <p>Currently, there are about 800+ employees in Prem Industries. We have four specialised manufacturing units covering 4,75,000 square feet. These units incorporate the finest technologies from around the world. Our 6 warehousing locations for raw materials and finished goods cover 1,00,000 square feet in North India.</p>
               <p>We craft our products using premium quality raw materials and state-of-the-art technology, strictly adhering to established quality standards and norms. Sourcing materials from the most reputable vendors ensures the integrity of our components. To accommodate large-scale and urgent orders, our well-equipped manufacturing units are geared to meet customer demands efficiently.</p>
            </div>
            <div class="sign_holder">
               <h3 class="name">Envisioning a future where packaging solutions empower businesses, inspire sustainability, and exceed expectations.</h3>
               <p class="occ">Envisioning a future where packaging solutions empower businesses, inspire sustainability, and exceed expectations.</p>
            </div>
           </div>
           <div class="rightpart">
            <div class="r_inner" id="scene">
                 <div class="layer border" data-depth="0.3">
                   <span class="span1"></span>
                   <span class="span2"></span>
                   <img src="/img/thumb/500-560.jpg" alt="">
                 </div>
              <div class="img_holder layer" data-depth="0.5">
                <img src="/img/thumb/500-560.jpg" alt="">
                <div class="abs_img" data-bg-img="/img/about/right.jpg" style="background-image:url('/img/about/right.jpg')"></div>
              </div>
              <div class="dots layer" data-switch="disable" data-depth="0.9">
                <img src="/img/thumb/500-560.jpg" alt="">
              </div>
            </div>
           </div>
          </div>
         </div>
      </div>
      <!-- /About Shortcode -->

    </div>
    <!-- /About Section -->


    <!-- Info & Rating -->
    <div class="fn_cs_info_rating">
       <div class="container">
        <div class="inner">
         <div class="left_part">
          <div class="title_holder">
             <h3 class="l_title">Excellence</h3>
             <p class="l_desc">To pioneer innovative, eco-conscious packaging solutions, fostering enduring partnerships and enhancing brand value.</p>
          </div>
          <div class="l_video fn_cs_lightgallery">
               <span class="lightbox" data-src="/sheetmetal/Comp%201_1.mp4">
                <span class="icon">
                <img class="fn__svg" src="/svg/play-video.svg" alt="svg" />
                </span>
              <span class="text">Behind Every</span>
               </span>
          </div>
         </div>
         <div class="middle_part">
          <div class="m_in">
             <div class="rating_holder">
              <div class="r_header"></div>
              <div class="r_footer"></div>
              <a href="#"></a>
              <img class="fn__svg" src="/svg/stars.svg" alt="svg" />


             </div>
             <div class="tagline_holder" style="height: 310.969px;">
              <div class="tl_inner"><span></span></div>
             </div>
          </div>
         </div>
         <div class="right_part">
          <div class="o_img" data-bg-img="/img/about/rating_bg.jpg" style="background-image:url('/about/value.jpg')"></div>
          <div class="o_color"></div>
         </div>
        </div>
       </div>
    </div>
    <!-- /Info & Rating -->

    <!-- Service Section #2 -->
    <div class="service_section_2">

      <!-- Main Title -->
      <div class="fn_cs_main_title">
        <div class="container">
          <div class="title_holder">
            <h3>+ OEM-ready execution discipline</h3>
          </div>
        </div>
      </div>
      <!-- /Main Title -->



      <!-- Services Shortcode -->
      <div class="fn_cs_services">
         <div class="container">
          <div class="list">
           <ul>
            <li>
                 <div class="item">
                  <a href="/packaging"></a><span class="bg1"></span><span class="bg2"></span>
                  <span class="icon">
                   <span></span>
                   <img class="fn__svg" src="/svg/service/learning.svg" alt="svg" />
                  </span>
                  <h3>+ Scale with delivery confidence<br>Precision-Driven Manufacturing</h3>
                  <p>Envisioning a future where packaging solutions empower businesses, inspire sustainability, and exceed expectations.</p>
                  <span class="arrow">
                  <img class="fn__svg" src="/svg/arrow-r.svg" alt="svg" />
                  </span>
                </div>
            </li>
            <li>
                 <div class="item">
                  <a href="/oem-manufacturing-india"></a><span class="bg1"></span><span class="bg2"></span>
                  <span class="icon">
                   <span></span>
                   <img class="fn__svg" src="/svg/service/drawing.svg" alt="svg" />
                  </span>
                  <h3>Scalable Production Capability</h3>
                  <p>Corrugation - Offset Print - Rigid Boxes - Flexible Solutions - Labels & Tapes - Steel - Metal Components</p>
                  <span class="arrow">
                  <img class="fn__svg" src="/svg/arrow-r.svg" alt="svg" />
                  </span>
                </div>
            </li>
            <li>
                 <div class="item">
                  <a href="/injection-molding"></a><span class="bg1"></span><span class="bg2"></span>
                  <span class="icon">
                   <span></span>
                   <img class="fn__svg" src="/svg/service/tower-crane.svg" alt="svg" />
                  </span>
                  <h3>Quality &amp; Compliance Standards<br>Trusted Industrial Partnerships</h3>
                  <p>We focus on high-precision manufacturing across sheet metal fabrication and injection moulding, ensuring dimensional accuracy, repeatability, and consistent product quality for every production cycle.</p>
                  <span class="arrow">
                  <img class="fn__svg" src="/svg/arrow-r.svg" alt="svg" />
                  </span>
                </div>
            </li>

           </ul>
          </div>
         </div>
      </div>
      <!-- /Services Shortcode -->

    </div>
    <!-- /Service Section #2 -->





    <!-- Call to Action -->
    <div class="fn_cs_call_to_action">
      <div class="container">
        <div class="cta_holder">
          <div class="title_holder">
            <h3>Built for precision tooling, custom fabrication &amp; large-scale production.</h3>
            <p>Our processes are designed for both low-volume prototyping and high-volume manufacturing, helping businesses scale efficiently with reliable lead times and optimized production workflows.</p>
          </div>
          <div class="link_holder">
            Excellence, Integrity, Innovation, Customer Focus, Sustainability
          </div>
        </div>
      </div>
    </div>
    <!-- /Call to Action -->



    <!-- Project Sticky Shortcode -->
    <div class="fn_cs_project_sticky">
       <div class="container">
        <div class="inner">
         <div class="left_part">
          <div class="fn_cs_sticky_section">
               <h3>Trusted Industrial Partner<span>Quality Driven Systems</span></h3>
               <p>We have created an efficient ecosystem to stay compliant and deliver packaging solutions consistently to achieve customer satisfaction. We have cutting-edge equipment that complies with international standards and an internal setup for everything needed to make a range of packaging. We have labs and quality testing machines/equipment with experts operating them.</p>
               <a href="/case-studies">
                <span class="text">Focused On Execution</span>
                <span class="arrow">
                 <img class="fn__svg" src="/svg/arrow-r.svg" alt="svg" />
                </span>
                <span class="arrow_hover">
                <img class="fn__svg" src="/svg/arrow-r.svg" alt="svg" />
                </span>
               </a>
          </div>
         </div>
         <div class="right_part">
          <div class="fn_cs_sticky_section">
               <ul>
                <li>
                 <div class="item">
                  <div class="img_holder">
                       <img src="/sheetmetal/fabrication-process.jpg" alt="">
                       <div class="abs_img" data-bg-img="/sheetmetal/fabrication-process.jpg" style="background-image:url('/sheetmetal/fabrication-process.jpg')">
                         <a href="/case-studies/sheet-metal-automotive-bracket-line"></a>
                       </div>
                  </div>
                  <div class="title_holder">
                       <h3>
                         <a href="/case-studies/sheet-metal-automotive-bracket-line">We build long-term partnerships with OEMs, suppliers, and industrial clients by ensuring transparency, on-time delivery, and consistent engineering support.</a>
                       </h3>
                       <p>
                      <a href="/case-studies/sheet-metal-automotive-bracket-line">
                       <span class="text">Get In Touch</span>
                         <span class="arrow">
                          <img class="fn__svg" src="/svg/arrow-r.svg" alt="svg" />
                         </span>
                        </a>
                       </p>
                  </div>
                 </div>
                </li>
                <li>
                 <div class="item">
                  <div class="img_holder">
                       <img src="/injectionmolding/machine.png" alt="">
                       <div class="abs_img" data-bg-img="/injectionmolding/machine.png" style="background-image:url('/injectionmolding/machine.png')">
                         <a href="/case-studies/injection-molding-appliance-housing"></a>
                       </div>
                  </div>
                  <div class="title_holder">
                       <h3>
                         <a href="/case-studies/injection-molding-appliance-housing">About Us</a>
                       </h3>
                       <p>
                      <a href="/case-studies/injection-molding-appliance-housing">
                       <span class="text">About</span>
                         <span class="arrow">
                          <img class="fn__svg" src="/svg/arrow-r.svg" alt="svg" />
                         </span>
                        </a>
                       </p>
                  </div>
                 </div>
                </li>
                <li>
                 <div class="item">
                  <div class="img_holder">
                       <img src="/about/about.jpg" alt="">
                       <div class="abs_img" data-bg-img="/about/about.jpg" style="background-image:url('/about/about.jpg')">
                         <a href="/case-studies/coil-processing-fast-turnaround"></a>
                       </div>
                  </div>
                  <div class="title_holder">
                       <h3>
                         <a href="/case-studies/coil-processing-fast-turnaround">Established in 1966</a>
                       </h3>
                       <p>
                      <a href="/case-studies/coil-processing-fast-turnaround">
                       <span class="text">About</span>
                         <span class="arrow">
                          <img class="fn__svg" src="/svg/arrow-r.svg" alt="svg" />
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
    <!-- /Project Sticky Shortcode -->



    <!-- Support Section -->
    <div class="support_section_2">
      <!-- Support Shortcode -->
      <div class="fn_cs_support_block" data-icon-type="none">
        <div class="container">
          <div class="support_block">
            <div class="content">
              <div class="desc">
              <p>We have created an efficient ecosystem to stay compliant and deliver packaging solutions consistently to achieve customer satisfaction. We have cutting-edge equipment that complies with international standards and an internal setup for everything needed to make a range of packaging. We have labs and quality testing machines/equipment with experts operating them.</p>
              </div>
              <div class="bottom_section">
                <div class="link_block"><a href="/contact">Prem Industries India Limited</a></div>
                <div class="tfree_block">
                  <p>Established in 1966</p>
                </div>
              </div>
            </div>
            <div class="img_wrap">
              <span></span>
              <img src="/img/about/right.jpg" alt="Prem Industries manufacturing support">
            </div>
          </div>
         </div>
      </div>
      <!-- /Support Shortcode -->
    </div>
    <!-- /Support Section -->

    <!-- Blog Section -->
    <div class="blog_section">

      <div class="overlay" data-bg-img="/img/blog/map.png" style="background-image:url('/img/blog/map.png')"></div>

      <!-- Main Title -->
      <div class="fn_cs_main_title">
        <div class="container">
          <div class="title_holder">
            <h3>Advanced Technology Integration</h3>
          </div>
        </div>
      </div>
      <!-- /Main Title -->

      <!-- Triple Blog Modern Shortcode -->
      <div class="fn_cs_triple_blog_modern fn_alpha">
         <div class="container">
          <div class="inner">

           <ul>
            <li>
               <div class="item">
                <div class="img_holder" data-bg-img="/img/blog/1.jpg" style="background-image:url('/img/blog/1.jpg')">
                 <div class="time">
                  <span></span>

                  <h5></h5>
                  <h5></h5>
                 </div>
                 <a href="/blogs/aahar-2026-delhi"></a>
                 <img src="/img/thumb/370-250.jpg" alt="">
                </div>
                <div class="title_holder">
                 <p class="t_header">By <a href="#"></a>To pioneer innovative, eco-conscious packaging solutions...</p>
                 <h3><a href="/blogs/aahar-2026-delhi"></a></h3>
                 <p class="t_footer"><a href="/blogs/aahar-2026-delhi">Read More</a></p>
                </div>
               </div>
            </li>
            <li>
               <div class="item">
                <div class="img_holder" data-bg-img="/img/blog/2.jpg" style="background-image:url('/img/blog/2.jpg')">
                 <div class="time">
                  <span></span>

                  <h5>Envisioning a future where packaging solutions empower businesses, inspire sustainability, and exceed expectations.</h5>
                  <h5></h5>
                 </div>
                 <a href="/blogs/manufacturing-updates"></a>
                 <img src="/img/thumb/370-250.jpg" alt="">
                </div>
                <div class="title_holder">
                 <p class="t_header">By <a href="#">Envisioning a future where packaging solutions empower businesses, inspire sustainability, and exceed expectations.</a>Excellence<a href="#">Behind Every</a></p>
                 <h3><a href="/blogs/manufacturing-updates">We have created an efficient ecosystem to stay compliant and deliver packaging solutions consistently...</a></h3>
                 <p class="t_footer"><a href="/blogs/manufacturing-updates">Read More</a></p>
                </div>
               </div>
            </li>
            <li>
               <div class="item">
                <div class="img_holder" data-bg-img="/img/blog/3.jpg" style="background-image:url('/img/blog/3.jpg')">
                 <div class="time">
                  <span></span>

                  <h5>Delivery Cycle</h5>
                  <h5></h5>
                 </div>
                 <a href="/career"></a>
                 <img src="/img/thumb/370-250.jpg" alt="">
                </div>
                <div class="title_holder">
                 <p class="t_header">By <a href="#"></a>+ OEM-ready execution discipline<a href="#">+ Scale with delivery confidence</a></p>
                 <h3><a href="/career"></a></h3>
                 <p class="t_footer"><a href="/career">Read More</a></p>
                </div>
               </div>
            </li>
           </ul>

          </div>
         </div>
      </div>
      <!-- /Triple Blog Modern Shortcode -->

    </div>
    <!-- /Blog Section -->

    <!-- Footer -->
    <!-- Prem image section -->
    <div class="prem-asset-section">
      <div class="prem-asset-inner">
        <p class="prem-asset-eyebrow">Our group</p>
        <h2 class="prem-asset-title">One Group, Many Capabilities</h2>
        <p class="prem-asset-lede">Prem Industries India Limited brings packaging, injection moulding and sheet metal manufacturing together in one process-led group.</p>
        <div class="prem-asset-grid">
      <figure class="prem-asset-card">
        <img src="/about/prem-group.png" alt="Prem Industries group companies" loading="lazy" />
      </figure>
      <figure class="prem-asset-card">
        <img src="/home/hero.png" alt="Prem Industries leadership office" loading="lazy" />
      </figure>
      <figure class="prem-asset-card">
        <img src="/sheetmetal/sustainability.jpg" alt="Sustainable manufacturing at Prem Industries" loading="lazy" />
      </figure>
      <figure class="prem-asset-card">
        <img src="/sheetmetal/infrastructure/bg.jpg" alt="Prem Industries production facility" loading="lazy" />
      </figure></div>


      </div>
    </div>
    <!-- /Prem image section -->
    <!-- /Footer -->`;

export const metadata: Metadata = {
  title: "About Prem Industries India Limited | Company Profile",
  description:
    "About Prem Industries India Limited: established in 1966, a diversified manufacturing company and Indian manufacturing group with expertise in packaging, sheet metal fabrication, injection moulding, steel processing and OEM manufacturing. Explore our company profile, manufacturing legacy, capabilities and leadership.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About Prem Industries India Limited | Company Profile",
    description:
      "About Prem Industries India Limited: established in 1966, a diversified manufacturing company serving packaging, sheet metal, injection moulding, steel processing and OEM manufacturing.",
    url: "/about",
  },
  twitter: {
    title: "About Prem Industries India Limited | Company Profile",
    description:
      "About Prem Industries India Limited: established in 1966, a diversified manufacturing company serving packaging, sheet metal, injection moulding, steel processing and OEM manufacturing.",
  },
};

export default function AboutPage() {
  return <AboutPageSections aboutMarkup={aboutMarkup} />;
}
