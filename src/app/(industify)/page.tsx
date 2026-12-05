import type { Metadata } from "next";

import { HomePageSections } from "@/components/home/HomeSections";

const homeMarkup = `<!-- Alpha Slider -->
    <!--
       Available values:

       *  data-desc-show: yes, no (Description visibility)
       *  data-category-show: yes, no (Category visibility)
       *  data-nav-types: square, circle, rounded (Navigation button types)
       *  data-autoplay-switch: enabled, disabled (Autoplay switcher)
       *  data-autoplay-time: in milliseconds. 8000 = 8seconds (Autoplay time in millisconds)
       *  data-effect: fade, coverflow, flip, cube, cards (Swiping effects)
       *  data-progress: enabled, disabled (Top progress bar switcher)
       *  data-box-pos: tl, tm, tr, cl, cm, cr, bl, bm, br (Content box position. Available values: tl - top left, tm - top middle, tr - top right, cl - center left, cm - center middle, cr - center right, bl - bottom left, bm - bottom middle, br - bottom right)
       *  data-img-effect: enabled, disabled (Active effect for image)
       *  data-text-effect: enabled, disabled (Active effect for text)
    -->
    <div class="industify_slider_alpha" data-desc-show="yes" data-category-show="yes" data-nav-types="square" data-autoplay-switch="enabled" data-autoplay-time="8000" data-effect="fade" data-progress="enabled" data-box-pos="cr" data-img-effect="enabled" data-text-effect="enabled">

      <!-- Alpha Slider: navigation -->
      <div class="owl_control">
        <div class="fn_prev"><span><span class="a"></span><span class="b"></span><span class="c"></span></span></div>
        <div class="fn_next"><span><span class="a"></span><span class="b"></span><span class="c"></span></span></div>
      </div>
      <!-- /Alpha Slider: navigation -->

      <!-- Alpha Slider: pagination -->
      <div class="swiper-pagination"></div>
      <!-- /Alpha Slider: pagination -->

      <!-- Alpha Slider: wrapper -->
      <div class="swiper-wrapper">
        <div class="swiper-slide">
          <div class="item">
            <div class="img_holder has-slider-video"><video class="slider-media" autoplay muted loop playsinline preload="metadata" aria-hidden="true"><source src="/home/PremHero.mp4" type="video/mp4" /></video></div>
            <div class="title_holder">
              <div class="inner">
                <div class="in">
                  <p><span>Established 1966</span></p>
                  <h1 class="hero-heading"><span>Prem Industries</span></h1>
                  <div class="desc"><span>Packaging, sheet metal and injection molding for industrial supply chains.</span></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="swiper-slide">
          <div class="item">
            <div class="img_holder has-slider-video"><video class="slider-media" autoplay muted loop playsinline preload="metadata" aria-hidden="true"><source src="/home/Ecom.webm" type="video/webm" /></video></div>
            <div class="title_holder">
              <div class="inner">
                <div class="in">
                  <p><span>Packaging</span></p>
                  <h2 class="hero-heading"><span>Prem Packaging</span></h2>
                  <div class="desc"><span>Custom packaging for FMCG, retail, D2C and industrial programs.</span></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="swiper-slide">
          <div class="item">
            <div class="img_holder has-slider-video"><video class="slider-media" autoplay muted loop playsinline preload="metadata" aria-hidden="true"><source src="/sheetmetal/Comp%201_1.mp4" type="video/mp4" /></video></div>
            <div class="title_holder">
              <div class="inner">
                <div class="in">
                  <p><span>Fabrication</span></p>
                  <h2 class="hero-heading"><span>Sheet Metal</span></h2>
                  <div class="desc"><span>Precision components for automotive, appliance and OEM supply chains.</span></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="swiper-slide">
          <div class="item">
            <div class="img_holder has-slider-video"><video class="slider-media" autoplay muted loop playsinline preload="metadata" aria-hidden="true"><source src="/injectionmolding/hero.webm" type="video/webm" /></video></div>
            <div class="title_holder">
              <div class="inner">
                <div class="in">
                  <p><span>Molding</span></p>
                  <h2 class="hero-heading"><span>Injection Molding</span></h2>
                  <div class="desc"><span>High-volume plastic components with controlled tolerances.</span></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <!-- Alpha Slider: wrapper -->

    </div>
    <!-- /Alpha Slider -->


    <!-- Principles Modern -->
    <div class="fn_cs_principles_modern">
      <div class="container">
          <div class="inner">
           <div class="shape"><span class="shape1"></span><span class="shape2"></span></div>
           <ul class="fn_cs_miniboxes">
            <li>
               <div class="item">
                <div class="title_holder">
                 <a href="/packaging"></a>
                 <h3>Prempackaging</h3>
                 <p>Prem Industries provides world-class packaging solutions such as corrugated boxes, luxury boxes, flexible laminates, mono cartons, e-commerce packaging, and outer cartons. Our mission is to provide a company with tailor-made solutions as well as the flexibility to fill orders of all sizes and to consistently provide a superior product to our customers.</p>
                 <span class="icon">
                  <img class="fn__svg" src="/svg/arrow-r.svg" alt="svg" />
                 </span>
                </div>
                <div class="number_holder">01</div>
               </div>
            </li>
            <li>
               <div class="item">
                <div class="title_holder">
                 <a href="/injection-molding"></a>
                 <h3>Injection Molding</h3>
                 <p>Plastic Injection Moulding (200 cr.): 2024-2027</p>
                 <span class="icon">
                  <img class="fn__svg" src="/svg/arrow-r.svg" alt="svg" />
                 </span>
                </div>
                <div class="number_holder">02</div>
               </div>
            </li>
            <li>
               <div class="item">
                <div class="title_holder">
                 <a href="/sheet-metal-components"></a>
                 <h3>Sheet metal</h3>
                 <p>Prem Industries India Limited will serve as your trusted partner in providing top-tier sheet fabrication services. With a fully-equipped in-house tool room for preventive and immediate maintenance of moulds/tools, we will help you cater to all your fabrication needs with precision and quality.</p>
                 <span class="icon">
                  <img class="fn__svg" src="/svg/arrow-r.svg" alt="svg" />
                 </span>
                </div>
                <div class="number_holder">03</div>
               </div>
            </li>
             </ul>
         </div>
         </div>
    </div>
    <!-- /Principles Modern -->


    <!-- About Section -->
    <div class="about_section">

      <!-- About Shortcode -->
      <div class="fn_cs_about">
         <div class="container">
          <div class="a_inner">
           <div class="leftpart">
            <div class="title_holder">
               <h3 class="title">What's New at Prem?</h3>
               <p>PACKAGING SECTOR STEEL SECTOR RETAIL SECTOR CONSTRUCTION SECTOR SHEET METAL INJECTION MOULDING</p>
               <p>Protecting your products with innovative solutions. Protecting your products with innovative solutions.</p>
            </div>
            <div class="sign_holder">
               <h3 class="name"><a href="/redirects/whatsnew/chimney">Now Entering Chimney and ODM Segment</a></h3>
               <p class="occ">Innovation-led chimney solutions built for modern kitchens.</p>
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
                <div class="abs_img" data-bg-img="/home/about-img.jpg" style="background-image:url('/img/about/right.jpg')"></div>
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



    <!-- Service Query Shortcode -->
    <div class="fn_cs_service_query" data-mobile="disable" data-column-count="4">
         <div class="top_bar">
          <div class="t_inner">
           <h3><a href="/redirects/whatsnew/coolers">Coolers and OEM Segments</a></h3>
           <span>Prem Industries provides world-class packaging solutions such as corrugated boxes, luxury boxes, flexible laminates, mono cartons, e-commerce packaging, and outer cartons. Our mission is to provide a company with tailor-made solutions as well as the flexibility to fill orders of all sizes and to consistently provide a superior product to our customers.</span>
           <div class="owl_control">
            <div class="fn_prev"></div>
            <div class="fn_next"></div>
           </div>
          </div>
         </div>
         <div class="service_part">
        <div class="owl-carousel">
          <div class="item">
             <a class="full_link" href="/sheet-metal-fabrication"></a>
             <div class="img_holder">
              <img src="/img/thumb/480-700.jpg" alt="">
              <div class="abs_img" data-bg-img="/home/sector-constructionsector.jpg" style="background-image:url('/img/service/single/1.jpg')"></div>
             </div>
            <div class="title">
              <h3>We are currently supplying 12000 metric tonnes per month. We cater to almost all major OEMs in North India.</h3>
            </div>
             <div class="view_more">
              <span class="more_link">
                <span class="text">ABOUT</span>
                <span class="arrow"><img class="fn__svg" src="/svg/arrow-r.svg" alt="svg" /></span>
              </span>
             </div>
          </div>
          <div class="item">
             <a class="full_link" href="/sheet-metal-components"></a>
             <div class="img_holder">
              <img src="/img/thumb/480-700.jpg" alt="">
              <div class="abs_img" data-bg-img="/home/sector-packagingsector.jpg" style="background-image:url('/img/service/single/2.jpg')"></div>
             </div>
            <div class="title">
              <h3>Established in 1966</h3>
            </div>
             <div class="view_more">
              <span class="more_link">
                <span class="text">About</span>
                <span class="arrow"><img class="fn__svg" src="/svg/arrow-r.svg" alt="svg" /></span>
              </span>
             </div>
          </div>
          <div class="item">
             <a class="full_link" href="/press-shop"></a>
             <div class="img_holder">
              <img src="/img/thumb/480-700.jpg" alt="">
              <div class="abs_img" data-bg-img="/home/sector-retailsector.jpg" style="background-image:url('/img/service/single/3.jpg')"></div>
             </div>
            <div class="title">
              <h3>Prem Industries India Limited</h3>
            </div>
             <div class="view_more">
              <span class="more_link">
                <span class="text">read more</span>
                <span class="arrow"><img class="fn__svg" src="/svg/arrow-r.svg" alt="svg" /></span>
              </span>
             </div>
          </div>
          <div class="item">
             <a class="full_link" href="/ctl-machine"></a>
             <div class="img_holder">
              <img src="/img/thumb/480-700.jpg" alt="">
              <div class="abs_img" data-bg-img="/home/sector-steelsector.jpg" style="background-image:url('/img/service/single/4.jpg')"></div>
             </div>
            <div class="title">
              <h3>Installation of the first foot-operated corrugation machine; our first client, Dabur India, came on board in 1978.</h3>
            </div>
             <div class="view_more">
              <span class="more_link">
                <span class="text">Prem Industries India Limited</span>
                <span class="arrow"><img class="fn__svg" src="/svg/arrow-r.svg" alt="svg" /></span>
              </span>
             </div>
          </div>
          <div class="item">
             <a class="full_link" href="/shearing-machine"></a>
             <div class="img_holder">
              <img src="/img/thumb/480-700.jpg" alt="">
              <div class="abs_img" data-bg-img="/sheetmetal/best.jpg" style="background-image:url('/img/service/single/5.jpg')"></div>
             </div>
            <div class="title">
              <h3></h3>
            </div>
             <div class="view_more">
              <span class="more_link">
                <span class="text">+91-84472 47227 www.premindustries.in Contact Form</span>
                <span class="arrow"><img class="fn__svg" src="/svg/arrow-r.svg" alt="svg" /></span>
              </span>
             </div>
          </div>
          <div class="item">
             <a class="full_link" href="/slitting-machine"></a>
             <div class="img_holder">
              <img src="/img/thumb/480-700.jpg" alt="">
              <div class="abs_img" data-bg-img="/injectionmolding/machinecut.jpg" style="background-image:url('/img/service/single/6.jpg')"></div>
             </div>
            <div class="title">
              <h3>Sectors We Work In</h3>
            </div>
             <div class="view_more">
              <span class="more_link">
                <span class="text">Read More ›</span>
                <span class="arrow"><img class="fn__svg" src="/svg/arrow-r.svg" alt="svg" /></span>
              </span>
             </div>
          </div>
        </div>
       </div>
    </div>
    <!-- /Service Query Shortcode -->



    <!-- Service Section -->
    <div class="service_section">

      <!-- About with Rating Shortcode -->
      <div class="fn_cs_about_with_rating">
           <div class="container">
            <div class="awr_inner">
            <div class="left_part">
                <div class="title_holder">
                <h3>DELIVERY MODEL</h3>
                <p>We have created an efficient ecosystem to stay compliant and deliver packaging solutions consistently to achieve customer satisfaction. We have cutting-edge equipment that complies with international standards and an internal setup for everything needed to make a range of packaging. We have labs and quality testing machines/equipment with experts operating them.</p>
                <p>We have created an efficient ecosystem to stay compliant and deliver packaging solutions consistently to achieve customer satisfaction. We have cutting-edge equipment that complies with international standards and an internal setup for everything needed to make a range of packaging. We have labs and quality testing machines/equipment with experts operating them.</p>
              </div>
              <div class="signature">
                <img src="/home/u-copy.png" alt="Prem Industries signature" />
                <p>How Prem Industries India Limited manages industrial programs with confidence.<br />01 Requirement Study</p>
              </div>
             </div>
             <div class="right_part">
              <div class="r_inner">
                  <div class="top_section">
                    <div class="badge_holder">
                     <div class="badge_left">
                      <div class="b_title">
                           <h3>02 Production Planning<br>03 Controlled Execution</h3>
                      </div>
                      <div class="b_desc"><span class="text">04 Repeat Improvement</span></div>
                     </div>
                     <div class="badge_right" data-bg-img="/home/Innovation.jpg" style="background-image:url('/img/service/right-image.jpg')"></div>
                    </div>
                    <div class="rating_holder">
                     <div class="r_header"></div>
                     <div class="r_footer"></div>
                     <a href="#"></a>
                     <img class="fn__svg" src="/svg/stars.svg" alt="svg" />


                    </div>
                   </div>
                   <div class="bottom_section">
                    <div class="list">
                     <ul>
                      <li>
                           <div class="item">
                          <span class="icon">
                            <img class="fn__svg" src="/svg/checked.svg" alt="svg" />
                          </span>
                          <p>Projects move through documented workflows with traceability, in-process monitoring, and quality verification at key stages.</p>
                           </div>
                      </li>
                      <li>
                           <div class="item">
                            <span class="icon">
                             <img class="fn__svg" src="/svg/checked.svg" alt="svg" />
                            </span>
                            <p>Post-dispatch reviews improve quality, speed, and commercial efficiency for repeat orders and long-term manufacturing partnerships.</p>
                           </div>
                      </li>
                      <li>
                           <div class="item">
                            <span class="icon">
                            <img class="fn__svg" src="/svg/checked.svg" alt="svg" />
                           </span>
                            <p>Sustainability at Prem Industries India Limited is built around responsible manufacturing, material efficiency, and long-term operational discipline. We work to reduce waste, improve resource use, and support eco-conscious product development wherever practical across packaging, plastics, and metal-based programs. Our goal is to deliver reliable industrial output while steadily improving the environmental footprint of our operations.</p>
                           </div>
                      </li>
                      <li>
                           <div class="item">
                            <span class="icon">
                              <img class="fn__svg" src="/svg/checked.svg" alt="svg" />
                            </span>
                           <p>We connect production planning, process control, quality systems, and dispatch support across multiple sectors to give customers more dependable execution.</p>
                           </div>
                      </li>
                      <li>
                          <div class="item">
                            <span class="icon">
                             <img class="fn__svg" src="/svg/checked.svg" alt="svg" />
                            </span>
                            <p>Modern machinery, tooling alignment, production monitoring, and structured quality checkpoints help us deliver repeatable output across demanding manufacturing programs.</p>
                           </div>
                      </li>
                     </ul>
                    </div>
                   </div>
              </div>
             </div>
            </div>
           </div>
      </div>
      <!-- /About with Rating Shortcode -->

    </div>
    <!-- /Service Section -->


    <!-- Call to Action -->
    <div class="fn_cs_call_to_action">
      <div class="container">
        <div class="cta_holder">
          <div class="title_holder">
            <h3>Sustainability</h3>
            <p>We adapt our manufacturing workflows to application-specific requirements, whether the need is precision sheet metal parts, molded plastic components, or packaging aligned to commercial scale.</p>
          </div>
          <div class="link_holder">
            Corrugation - Offset Print - Rigid Boxes - Flexible Solutions - Labels & Tapes - Steel - Metal Components
          </div>
        </div>
      </div>
    </div>
    <!-- /Call to Action -->

    <!-- Testimonial Section -->
    <div class="testimonial_section" data-bg-img="/home/Sustainability.jpg" style="background-image:url('/img/testimonial/bg.jpg')">

      <div class="overlay"></div>

      <!-- Single Testimonial Shortcode -->
      <div class="fn_cs_single_testimonial">
        <div class="container">
          <div class="inner">
            <img class="fn__svg" src="/svg/quotes.svg" alt="svg" />
            <div class="content_holder">
              <p></p>
              <h3>Integrated Manufacturing Capability</h3>
              <h5>Process And Technology Discipline</h5>
            </div>
          </div>
        </div>
      </div>
      <!-- /Single Testimonial Shortcode -->

    </div>
    <!-- /Testimonial Section -->


    <!-- Project Sticky Full -->
    <div class="fn_cs_project_sticky_full">
       <div class="inner">
        <div class="left_part">
         <div class="fn_cs_sticky_section">
          <h3>Customer-Focused Product Execution</h3>
          <p>Event participation, industry coverage, and milestones — backed by official references.</p>
          <a href="/case-studies">NEXT STEP</a>
         </div>
        </div>
        <div class="right_part">
         <div class="fn_cs_sticky_section">
          <ul>
             <li>
              <div class="item">
               <div class="img_holder">
                <img src="/sheetmetal/press-new.jpg" alt="Sheet Metal Components">
                <div class="abs_img" data-bg-img="/sheetmetal/press-new.jpg" style="background-image:url('/sheetmetal/press-new.jpg')"></div>
                <a href="/case-studies/sheet-metal-automotive-bracket-line"></a>
               </div>
               <div class="title_holder">
                <h3><a href="/case-studies/sheet-metal-automotive-bracket-line">Sheet Metal Components</a></h3>
                <span class="desc">Dadri unit: 25 running presses from 40 to 650 tons, plus an in-house tool room.</span>
                <p>
                   <a href="/case-studies/sheet-metal-automotive-bracket-line">
                    <span class="text">View Case Study</span>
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
                <img src="/injectionmolding/injection.webp" alt="Injection Moulding">
                <div class="abs_img" data-bg-img="/injectionmolding/injection.webp" style="background-image:url('/injectionmolding/injection.webp')"></div>
                <a href="/case-studies/injection-molding-appliance-housing"></a>
               </div>
               <div class="title_holder">
                <h3><a href="/case-studies/injection-molding-appliance-housing">Injection Moulding</a></h3>
                <span class="desc">Fully equipped in-house tool room for preventive and immediate mould/tool maintenance.</span>
                <p>
                   <a href="/case-studies/injection-molding-appliance-housing">
                    <span class="text">View Case Study</span>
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
                <img src="/sheetmetal/slitting-1.jpg" alt="Coil Processing">
                <div class="abs_img" data-bg-img="/sheetmetal/slitting-1.jpg" style="background-image:url('/sheetmetal/slitting-1.jpg')"></div>
                <a href="/case-studies/coil-processing-fast-turnaround"></a>
               </div>
               <div class="title_holder">
                <h3><a href="/case-studies/coil-processing-fast-turnaround">Coil Processing</a></h3>
                <span class="desc">1 coil slitting line, 3 cut-to-length machines and 1 shearing machine.</span>
                <p>
                   <a href="/case-studies/coil-processing-fast-turnaround">
                    <span class="text">View Case Study</span>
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
                <img src="/clients/banner.jpg" alt="Our Clients">
                <div class="abs_img" data-bg-img="/clients/banner.jpg" style="background-image:url('/clients/banner.jpg')"></div>
                <a href="/clients"></a>
               </div>
               <div class="title_holder">
                <h3><a href="/clients">Our Clients</a></h3>
                <span class="desc">100+ brands trust us daily; Dabur India has been with us since 1978.</span>
                <p>
                   <a href="/clients">
                    <span class="text">View Clients</span>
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
    <!-- /Project Sticky Full -->


    <!-- Blog Section -->
    <div class="blog_section">

      <div class="overlay" data-bg-img="/img/blog/map.png" style="background-image:url('/img/blog/map.png')"></div>

      <!-- Main Title -->
      <div class="fn_cs_main_title">
        <div class="container">
          <div class="title_holder">
            <h3>Featured  </h3>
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
                <div class="img_holder" data-bg-img="/aahar/AaharBanner2026.jpeg" style="background-image:url('/aahar/AaharBanner2026.jpeg')">
                 <div class="time">
                  <span></span>

                  <h5>Recent Event</h5>
                  <h5></h5>
                 </div>
                 <a href="/blogs/aahar-2026-delhi"></a>
                 <img src="/img/thumb/370-250.jpg" alt="">
                </div>
                <div class="title_holder">
                 <p class="t_header">By <a href="#">Prem Industries India Limited At New Delhi</a><a href="#"></a></p>
                 <h3><a href="/blogs/aahar-2026-delhi">Prem Industries India Limited combines decades of operational experience with modern production systems to support OEM sourcing, industrial manufacturing, and supply continuity for growing businesses.</a></h3>
                 <p class="t_footer"><a href="/blogs/aahar-2026-delhi">Read More</a></p>
                </div>
               </div>
            </li>
            <li>
               <div class="item">
                <div class="img_holder" data-bg-img="/home/sector-packagingsector.jpg" style="background-image:url('/home/sector-packagingsector.jpg')">
                 <div class="time">
                  <span></span>

                  <h5>Manufacturing Sectors</h5>
                  <h5></h5>
                 </div>
                 <a href="/blogs/manufacturing-updates"></a>
                 <img src="/img/thumb/370-250.jpg" alt="">
                </div>
                <div class="title_holder">
                 <p class="t_header">By <a href="#">Prem Industries India Limited</a><a href="#"></a></p>
                 <h3><a href="/blogs/manufacturing-updates">Packaging, Steel, Retail, Construction, Sheet Metal & Injection Moulding Sectors</a></h3>
                 <p class="t_footer"><a href="/blogs/manufacturing-updates">Read More</a></p>
                </div>
               </div>
            </li>
            <li>
               <div class="item">
                <div class="img_holder" data-bg-img="/home/Innovation.jpg" style="background-image:url('/home/Innovation.jpg')">
                 <div class="time">
                  <span></span>

                  <h5>Read The Full Coverage</h5>
                  <h5>View All Blogs</h5>
                 </div>
                 <a href="/career"></a>
                 <img src="/img/thumb/370-250.jpg" alt="">
                </div>
                <div class="title_holder">
                 <p class="t_header">By <a href="#">Established in 1966</a> <a href="#">Advanced Technology Integration</a></p>
                 <h3><a href="/career">Protecting your products with innovative solutions.</a></h3>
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
    <!-- /Blog Section -->`;

export const metadata: Metadata = {
  title: "Industrial Manufacturing Company in India | Prem Industries",
  description:
    "Prem Industries is an industrial manufacturing company in India, delivering integrated manufacturing solutions across packaging, sheet metal, injection moulding, steel processing and OEM contract manufacturing. A diversified manufacturing company serving B2B procurement teams, OEMs and industrial buyers with precision components, scalable production and engineering support.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Industrial Manufacturing Company in India | Prem Industries",
    description:
      "Prem Industries is an industrial manufacturing company in India, delivering integrated manufacturing solutions across packaging, sheet metal, injection moulding, steel processing and OEM contract manufacturing.",
    url: "/",
  },
  twitter: {
    title: "Industrial Manufacturing Company in India | Prem Industries",
    description:
      "Prem Industries is an industrial manufacturing company in India, delivering integrated manufacturing solutions across packaging, sheet metal, injection moulding, steel processing and OEM contract manufacturing.",
  },
};

export default function Home() {
  return <HomePageSections homeMarkup={homeMarkup} />;
}
