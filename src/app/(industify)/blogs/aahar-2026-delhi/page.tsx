import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Prem Industries at , New Delhi",
  description: "",
  alternates: { canonical: "/blogs/aahar-2026-delhi" },
};

const pageMarkup = `<!-- Prem banner -->
    <div class="prem-asset-banner" style="background-image:url('/aahar/AaharBanner2026.jpeg')">
      <div class="prem-asset-inner"><h1></h1></div>
    </div>
    <!-- /Prem banner -->




    <!-- Page Title -->
    <div class="industify_fn_pagetitle">
      <div class="container">
        <div class="title_holder">
          <h3>Back To Blogs Recent Event </h3>
          <div class="industify_fn_breadcrumbs">
            <ul>
              <li><a href="/" title="Home">Home</a></li>
              <li class="separator"><span></span></li>
              <li><a href="/blogs" title="Blog">Blog Posts</a></li>
              <li class="separator"><span></span></li>
              <li><span class="bread-current">Blogs &amp; Events</span></li>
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

            <!-- Single Blog -->
            <div class="industify_fn_blog_single">

              <div class="img_holder">
                <img src="/aahar/AaharBanner2026.jpeg" alt="Prem Industries at , New Delhi" />
              </div>

              <div class="desc_holder">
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
                  <img class="alignleft" src="/img/widget/1.jpg" alt="" />The event created space for product discussions, buyer meetings, and direct conversations around packaging support and manufacturing requirements.</p>
                <p>The team used the event to present packaging capability, manufacturing support, and the company’s role in industrial supply programs.</p>
                <p>AAHAR also gave Prem Industries India Limited an opportunity to meet prospective buyers and continue business discussions after the exhibition.</p>
                <p>According to official ITPO material,  was the  of the International Food &amp; Hospitality Fair. The event took place from March 10, 2026 to March 14, 2026 at .</p>
              </div>

              <div class="industify_fn_tags">
                <label>Tags:</label>
                <a href="#">2017</a>
                <a href="#">Edition</a>
                <a href="#"></a>
                <a href="#">Dates</a>
                <a href="#"></a>
              </div>

            </div>
            <!-- /Single Blog -->


          </div>
          <!-- /Main Sidebar: Left -->


          <!-- Main Sidebar: Right -->
          <div class="industify_fn_rightsidebar">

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
    <!-- Prem image section -->
    <div class="prem-asset-section prem-asset-section--plain">
      <div class="prem-asset-inner">
        <p class="prem-asset-eyebrow">Event</p>
        <h2 class="prem-asset-title">, New Delhi</h2>
        <p class="prem-asset-lede"></p>

        <div class="prem-asset-gallery"><img src="/aahar/AaharBanner2026.jpeg" alt="Prem Industries at , New Delhi" loading="lazy" /></div>

      </div>
    </div>
    <!-- /Prem image section -->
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
