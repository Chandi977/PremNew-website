import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Industrial Solutions India | Prem Industries",
  description: "Prem Industries India Limited delivers industrial solutions in India for OEM and B2B buyers that need reliable manufacturing services, engineering support, and scalable output across repeat production programs.",
  alternates: { canonical: "/industrial-solutions-india" },
};

const pageMarkup = `<div class="industify_fn_portfolio_single">

      <!-- Justified Images -->
      <div class="fn_cs_justified_wrap">
        <div class="fn_cs_justified fn_cs_lightgallery" data-height="380" data-gutter="5">
          <a class="lightbox" href="" data-src="/img/portfolio/single/9/1.jpg">
            <img src="/img/portfolio/single/9/1.jpg" alt="" />
            <span class="plus"></span>
          </a>
          <a class="lightbox" href="" data-src="/img/portfolio/single/9/2.jpg">
            <img src="/img/portfolio/single/9/2.jpg" alt="" />
            <span class="plus"></span>
          </a>
          <a class="lightbox" href="" data-src="/img/portfolio/single/9/3.jpg">
            <img src="/img/portfolio/single/9/3.jpg" alt="" />
            <span class="plus"></span>
          </a>
          <a class="lightbox" href="" data-src="/img/portfolio/single/9/4.jpg">
            <img src="/img/portfolio/single/9/4.jpg" alt="" />
            <span class="plus"></span>
          </a>
          <a class="lightbox" href="" data-src="/img/portfolio/single/9/5.jpg">
            <img src="/img/portfolio/single/9/5.jpg" alt="" />
            <span class="plus"></span>
          </a>
          <a class="lightbox" href="" data-src="/img/portfolio/single/9/6.jpg">
            <img src="/img/portfolio/single/9/6.jpg" alt="" />
            <span class="plus"></span>
          </a>
          <a class="lightbox" href="" data-src="/img/portfolio/single/9/7.jpg">
            <img src="/img/portfolio/single/9/7.jpg" alt="" />
            <span class="plus"></span>
          </a>
          <a class="lightbox" href="" data-src="/img/portfolio/single/9/8.jpg">
            <img src="/img/portfolio/single/9/8.jpg" alt="" />
            <span class="plus"></span>
          </a>
        </div>
      </div>
      <!-- /Justified Images -->

      <!-- Portfolio Content -->
      <div class="industify_fn_psingle_content">
        <div class="container">
          <div class="content_in">

            <div class="content_part">

              <h3>Industrial Solutions Provider India</h3>

              <p>Prem Industries India Limited delivers industrial solutions in India for OEM and B2B buyers that need reliable manufacturing services, engineering support, and scalable output across repeat production programs.</p>

              <p>Industrial Manufacturing Company India Enterprise-scale production support and execution OEM Manufacturing India Reliable contract manufacturing for long-term programs Contract Manufacturing India Structured outsourcing and scalable supply models Custom Product Manufacturing India Tailored production workflows for unique products</p>

              <p>High-volume production support for formed metal and plastic components with process stability and controlled quality workflows.</p>

              <p>Dedicated execution models for quality assurance, lead-time control, and predictable dispatch cycles.</p>

              <h4>Industrial Solutions India</h4>

              <p>From production onboarding to repeat runs, we support complete industrial delivery workflows for long-term customer programs.</p>

              <blockquote>Connect with our team for project discussions on custom manufacturing, production capacity, quality expectations, and delivery planning across multi-process industrial programs.</blockquote>

              <div class="share_box">
                <div class="industify_fn_share_icons">
                  <label>Share:</label>
                  <ul>
                    <li><a href="http://www.facebook.com/sharer.php?u=https://frenify.net/envato/frenify/html/industify/1/portfolio-single-9.html" target="_blank"><i class="xcon-facebook"></i></a></li>
                    <li><a href="https://twitter.com/share?url=https://frenify.net/envato/frenify/html/industify/1/portfolio-single-9.html" target="_blank"><i class="xcon-twitter"></i></a></li>
                    <li><a href="https://plus.google.com/share?url=https://frenify.net/envato/frenify/html/industify/1/portfolio-single-9.html" target="_blank"><i class="xcon-gplus"></i></a></li>
                    <li><a href="http://pinterest.com/pin/create/button/?url=https://frenify.net/envato/frenify/html/industify/1/portfolio-single-9.html&amp;" target="_blank"><i class="xcon-pinterest"></i></a></li>
                    <li><a href="https://www.vk.com/sharer.php?url=https://frenify.net/envato/frenify/html/industify/1/portfolio-single-9.html" target="_blank"><i class="xcon-vkontakte"></i></a></li>
                  </ul>
                </div>
              </div>

            </div>

            <div class="helpful_part">

              <div class="hp_inner">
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
      <!-- /Portfolio Content -->

    </div>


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
