import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Manufacturing Case Studies | Prem Industries",
  description: "These case studies showcase how production discipline, process visibility, and engineering support can improve reliability across industrial programs.",
  alternates: { canonical: "/case-studies" },
};

const pageMarkup = `<!-- Prem banner -->
    <div class="prem-asset-banner" style="background-image:url('/clients/banner.jpg')">
      <div class="prem-asset-inner"><h1>Case Studies</h1></div>
    </div>
    <!-- /Prem banner -->




    <!-- Page Title -->
    <div class="industify_fn_pagetitle">
      <div class="container">
        <div class="title_holder">
          <h3>Insights</h3>
          <div class="industify_fn_breadcrumbs">
            <ul>
              <li><a href="/" title="Home">Home</a></li>
              <li class="separator"><span></span></li>
              <li><span class="bread-current">Projects</span></li>
            </ul>
          </div>
        </div>
      </div>
    </div>
    <!-- /Page Title -->


    <!-- Portfolio -->
    <div class="industify_fn_portfolio_page">

      <!-- PORTFOLIO LIST -->
      <div class="portfolio_list">
        <div class="container">
          <div class="filter">
            <button type="button" aria-expanded="false">Manufacturing Case Studies</button>
            <span class="spinner"></span>
            <ul class="fn_filter">
              <li><button type="button" class="active" data-filter="*">Automotive Bracket Line Stabilization</button></li>
              <li><button type="button" data-filter=".aerospace">Read study › Related service ›</button></li>
              <li><button type="button" data-filter=".car_industry">Appliance Housing Ramp-Up</button></li>
              <li><button type="button" data-filter=".construction">Read study › Related service ›</button></li>
              <li><button type="button" data-filter=".gas_and_oil">Coil Processing Fast-Turnaround Program</button></li>
              <li><button type="button" data-filter=".machinery">Read study › Related service ›</button></li>
            </ul>
          </div>
          <div class="list_in">
            <ul class="industify_fn_portfolio_list">

              <li class="gas_and_oil">
                <div class="item">
                  <div class="item_in">
                    <a href="/case-studies/sheet-metal-automotive-bracket-line"></a>
                    <div class="img_holder">
                      <img src="/img/thumb/560-375.jpg" alt="">
                      <div class="img_abs" data-bg-img="/img/portfolio/1.jpg" style="background-image:url('/img/portfolio/1.jpg')"></div>
                    </div>
                    <div class="title_holder">
                      <h3>Get In Touch</h3>
                      <p>Insights<img class="fn__svg" src="/svg/arrow-r.svg" alt="svg" /></p>
                    </div>
                  </div>
                </div>
              </li>

              <li class="machinery">
                <div class="item">
                  <div class="item_in">
                    <a href="/case-studies/injection-molding-appliance-housing"></a>
                    <div class="img_holder">
                      <img src="/img/thumb/560-375.jpg" alt="">
                      <div class="img_abs" data-bg-img="/img/portfolio/2.jpg" style="background-image:url('/img/portfolio/2.jpg')"></div>
                    </div>
                    <div class="title_holder">
                      <h3>Manufacturing Case Studies</h3>
                      <p>Automotive Bracket Line Stabilization<img class="fn__svg" src="/svg/arrow-r.svg" alt="svg" /></p>
                    </div>
                  </div>
                </div>
              </li>

              <li class="car_industry">
                <div class="item">
                  <div class="item_in">
                    <a href="/case-studies/coil-processing-fast-turnaround"></a>
                    <div class="img_holder">
                      <img src="/img/thumb/560-375.jpg" alt="">
                      <div class="img_abs" data-bg-img="/img/portfolio/3.jpg" style="background-image:url('/img/portfolio/3.jpg')"></div>
                    </div>
                    <div class="title_holder">
                      <h3>Read study › Related service ›</h3>
                      <p>Appliance Housing Ramp-Up<img class="fn__svg" src="/svg/arrow-r.svg" alt="svg" /></p>
                    </div>
                  </div>
                </div>
              </li>

              <li class="aerospace construction">
                <div class="item">
                  <div class="item_in">
                    <a href="/clients"></a>
                    <div class="img_holder">
                      <img src="/img/thumb/560-375.jpg" alt="">
                      <div class="img_abs" data-bg-img="/img/portfolio/4.jpg" style="background-image:url('/img/portfolio/4.jpg')"></div>
                    </div>
                    <div class="title_holder">
                      <h3>Read study › Related service ›</h3>
                      <p>Coil Processing Fast-Turnaround Program<img class="fn__svg" src="/svg/arrow-r.svg" alt="svg" /></p>
                    </div>
                  </div>
                </div>
              </li>

              <li class="construction">
                <div class="item">
                  <div class="item_in">
                    <a href="/contract-manufacturing-india"></a>
                    <div class="img_holder">
                      <img src="/img/thumb/560-375.jpg" alt="">
                      <div class="img_abs" data-bg-img="/img/portfolio/5.jpg" style="background-image:url('/img/portfolio/5.jpg')"></div>
                    </div>
                    <div class="title_holder">
                      <h3>Read study › Related service ›</h3>
                      <p>Get In Touch<img class="fn__svg" src="/svg/arrow-r.svg" alt="svg" /></p>
                    </div>
                  </div>
                </div>
              </li>

              <li class="construction">
                <div class="item">
                  <div class="item_in">
                    <a href="/custom-product-manufacturing-india"></a>
                    <div class="img_holder">
                      <img src="/img/thumb/560-375.jpg" alt="">
                      <div class="img_abs" data-bg-img="/img/portfolio/6.jpg" style="background-image:url('/img/portfolio/6.jpg')"></div>
                    </div>
                    <div class="title_holder">
                      <h3>Insights</h3>
                      <p>Manufacturing Case Studies<img class="fn__svg" src="/svg/arrow-r.svg" alt="svg" /></p>
                    </div>
                  </div>
                </div>
              </li>

            </ul>
          </div>
        </div>
      </div>
      <!-- /PORTFOLIO LIST -->
    </div>
    <!-- /Portfolio -->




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
