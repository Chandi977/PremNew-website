import type { Metadata } from "next";

import SeoPageScripts from "@/components/common/SeoPageScripts";

export const metadata: Metadata = {
  title: "Prem Industries at AAHAR 2026, New Delhi",
  description: "Prem Industries India Limited at AAHAR 2026, New Delhi — combining decades of operational experience with modern production systems to support OEM sourcing, industrial manufacturing, and supply continuity for growing businesses.",
  keywords: [
    "Prem Industries AAHAR 2026 New Delhi",
    "Prem Industries exhibition India",
    "manufacturing event Delhi",
    "Prem Industries food processing packaging exhibition",
  ],
  alternates: { canonical: "/blogs/aahar-2026-delhi" },
};

export default function Page() {
  return (
    <div className="industify-next-body" suppressHydrationWarning>
      <SeoPageScripts
        route="/blogs/aahar-2026-delhi"
        title="Prem Industries at AAHAR 2026, New Delhi"
        description="Prem Industries India Limited at AAHAR 2026, New Delhi — combining decades of operational experience with modern production systems to support OEM sourcing, industrial manufacturing, and supply continuity for growing businesses."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Blogs", href: "/blogs" },
          { label: "AAHAR 2026 Delhi", href: "/blogs/aahar-2026-delhi" },
        ]}
        image="/aahar/AaharBanner2026.webp"
      />
      <div className="prem-asset-banner" style={{ backgroundImage: "url('/aahar/AaharBanner2026.webp')" }}>
            <div className="prem-asset-inner"><h1></h1></div>
          </div>






          <div className="industify_fn_pagetitle">
            <div className="container">
              <div className="title_holder">
                <h3>Back To Blogs Recent Event </h3>
                <div className="industify_fn_breadcrumbs">
                  <ul>
                    <li><a href="/" title="Home">Home</a></li>
                    <li className="separator"><span></span></li>
                    <li><a href="/blogs" title="Blog">Blog Posts</a></li>
                    <li className="separator"><span></span></li>
                    <li><span className="bread-current">Blogs &amp; Events</span></li>
                  </ul>
                </div>
              </div>
            </div>
          </div>




          <div className="industify_fn_sidebarpage">
            <div className="container">
              <div className="s_inner">



                <div className="industify_fn_leftsidebar">


                  <div className="industify_fn_blog_single">

                    <div className="img_holder">
                      <img src="/aahar/AaharBanner2026.webp" alt="Prem Industries at , New Delhi" />
                    </div>

                    <div className="desc_holder">
                      <h5>Prem Industries India Limited At , New Delhi</h5>
                      <ul>
                        <li></li>
                        <li>Prem Industries India Limited participated in  in New Delhi and presented packaging and manufacturing capability at the event.</li>
                        <li>Prem Industries India Limited participated in  at , where the team presented packaging and manufacturing capabilities.</li>
                      </ul>
                      <p>The event brought Prem Industries India Limited into direct conversation with food, hospitality, retail, and packaging-focused businesses.</p>
                      <p></p>
                      <blockquote>At , Prem Industries India Limited presented packaging and manufacturing capability to visitors from food, hospitality, retail, and related sectors.</blockquote>
                      <p>
                        <img className="alignleft" src="/home/about-img.webp" alt="" />The event created space for product discussions, buyer meetings, and direct conversations around packaging support and manufacturing requirements.</p>
                      <p>The team used the event to present packaging capability, manufacturing support, and the company’s role in industrial supply programs.</p>
                      <p>AAHAR also gave Prem Industries India Limited an opportunity to meet prospective buyers and continue business discussions after the exhibition.</p>
                      <p>According to official ITPO material,  was the  of the International Food &amp; Hospitality Fair. The event took place from March 10, 2026 to March 14, 2026 at .</p>
                    </div>

                    <div className="industify_fn_tags">
                      <label>Tags:</label>
                      <a href="#">2017</a>
                      <a href="#">Edition</a>
                      <a href="#"></a>
                      <a href="#">Dates</a>
                      <a href="#"></a>
                    </div>

                  </div>



                </div>




                <div className="industify_fn_rightsidebar">


                  <div data-html="/includes/sidebar.html"></div>



                </div>


              </div>
            </div>
          </div>





          <div className="prem-asset-section prem-asset-section--plain">
            <div className="prem-asset-inner">
              <p className="prem-asset-eyebrow">Event</p>
              <h2 className="prem-asset-title">, New Delhi</h2>
              <p className="prem-asset-lede"></p>

              <div className="prem-asset-gallery"><img src="/aahar/AaharBanner2026.webp" alt="Prem Industries at , New Delhi" loading="lazy" /></div>

            </div>
          </div>
    </div>
  );
}
