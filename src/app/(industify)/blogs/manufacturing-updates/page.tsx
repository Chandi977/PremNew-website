import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Manufacturing Updates | Prem Industries",
  description: "Explore recent exhibitions, event highlights, and business updates from Prem Industries India Limited. The section brings together event participation, exhibition highlights, and official references linked to those updates.",
  alternates: { canonical: "/blogs/manufacturing-updates" },
};

const pageMarkup = `<!-- Page Title -->
    <div class="industify_fn_pagetitle">
      <div class="container">
        <div class="title_holder">
          <h3>Blogs &amp; Events</h3>
          <div class="industify_fn_breadcrumbs">
            <ul>
              <li><a href="/" title="Home">Home</a></li>
              <li class="separator"><span></span></li>
              <li><a href="/blogs" title="Blog">Blog Posts</a></li>
              <li class="separator"><span></span></li>
              <li><span class="bread-current">Manufacturing Updates</span></li>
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
                <img src="/img/blog/2.jpg" alt="" />
              </div>

              <div class="desc_holder">
                <h5>Latest Updates</h5>
                <ul>
                  <li>Explore recent exhibitions, event highlights, and business updates from Prem Industries India Limited. The section brings together event participation, exhibition highlights, and official references linked to those updates.</li>
                  <li></li>
                  <li>Coverage of exhibitions, trade fairs, and industry-facing participation by Prem Industries India Limited.</li>
                </ul>
                <p>Practical updates around packaging, manufacturing, buyer engagement, and ongoing business activity.</p>
                <p>Prem Industries India Limited participated in  at , presenting packaging and manufacturing capability to food and hospitality buyers.</p>
                <blockquote>Explore recent exhibitions, event highlights, and business updates from Prem Industries India Limited. The section brings together event participation, exhibition highlights, and official references linked to those updates.</blockquote>
                <p>
                  <img class="alignleft" src="/img/widget/1.jpg" alt="" /></p>
                <p>Coverage of exhibitions, trade fairs, and industry-facing participation by Prem Industries India Limited.</p>
                <p>Practical updates around packaging, manufacturing, buyer engagement, and ongoing business activity.</p>
                <p>Prem Industries India Limited participated in  at , presenting packaging and manufacturing capability to food and hospitality buyers.</p>
              </div>

              <div class="industify_fn_tags">
                <label>Tags:</label>
                <a href="#">2017</a>
                <a href="#">Blogs, Events &amp; Industry Updates</a>
                <a href="#">Industry Events Exhibitions Manufacturing Updates</a>
                <a href="#">Featured Event</a>
                <a href="#">Prem Industries India Limited At , New Delhi</a>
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
