import type { Metadata } from "next";

import SeoPageScripts from "@/components/common/SeoPageScripts";

export const metadata: Metadata = {
  title: "Manufacturing Updates | Prem Industries",
  description: "Explore recent exhibitions, event highlights, and business updates from Prem Industries India Limited. The section brings together event participation, exhibition highlights, and official references linked to those updates.",
  keywords: [
    "Prem Industries blogs",
    "manufacturing insights India",
    "industrial packaging news India",
    "Prem Industries events",
  ],
  alternates: { canonical: "/blogs/manufacturing-updates" },
};

export default function Page() {
  return (
    <div className="industify-next-body" suppressHydrationWarning>
      <SeoPageScripts
        route="/blogs/manufacturing-updates"
        title="Manufacturing Updates | Prem Industries"
        description="Explore recent exhibitions, event highlights, and business updates from Prem Industries India Limited."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Blogs", href: "/blogs" },
          { label: "Manufacturing Updates", href: "/blogs/manufacturing-updates" },
        ]}
      />
      <div className="industify_fn_pagetitle">
            <div className="container">
              <div className="title_holder">
                <h3>Blogs &amp; Events</h3>
                <div className="industify_fn_breadcrumbs">
                  <ul>
                    <li><a href="/" title="Home">Home</a></li>
                    <li className="separator"><span></span></li>
                    <li><a href="/blogs" title="Blog">Blog Posts</a></li>
                    <li className="separator"><span></span></li>
                    <li><span className="bread-current">Manufacturing Updates</span></li>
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
                      <img src="/home/sector-packagingsector.webp" alt="" />
                    </div>

                    <div className="desc_holder">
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
                        <img className="alignleft" src="/home/about-img.webp" alt="" /></p>
                      <p>Coverage of exhibitions, trade fairs, and industry-facing participation by Prem Industries India Limited.</p>
                      <p>Practical updates around packaging, manufacturing, buyer engagement, and ongoing business activity.</p>
                      <p>Prem Industries India Limited participated in  at , presenting packaging and manufacturing capability to food and hospitality buyers.</p>
                    </div>

                    <div className="industify_fn_tags">
                      <label>Tags:</label>
                      <a href="#">2017</a>
                      <a href="#">Blogs, Events &amp; Industry Updates</a>
                      <a href="#">Industry Events Exhibitions Manufacturing Updates</a>
                      <a href="#">Featured Event</a>
                      <a href="#">Prem Industries India Limited At , New Delhi</a>
                    </div>

                  </div>



                </div>




                <div className="industify_fn_rightsidebar">


                  <div data-html="/includes/sidebar.html"></div>



                </div>


              </div>
            </div>
          </div>
    </div>
  );
}
