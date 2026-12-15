import { Award, Star } from "lucide-react";
import Image from "next/image";

import {
  HomeColumnReveal,
  HomeSubtitleReveal,
  HomeTitleReveal,
} from "./ScrollMotion";

function CheckIcon() {
  return (
    <svg
      width="11"
      height="11"
      viewBox="0 0 12 12"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M2.25 6.25 4.75 8.75 9.75 3.75"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
    </svg>
  );
}

export function DeliveryModelSection() {
  return (
    <section
      id="delivery-model"
      className="pm-section pm-delivery"
      aria-labelledby="delivery-model-title"
    >
      <div className="pm-shell">
        <div className="pm-delivery-grid">
          <div className="pm-delivery-left">
            <HomeTitleReveal>
              <h2 id="delivery-model-title" className="pm-delivery-heading">
                Delivery Model
              </h2>
            </HomeTitleReveal>
            <span className="pm-delivery-rule" aria-hidden="true" />

            <HomeSubtitleReveal delay={0.08}>
              <div className="pm-delivery-copy">
                <p>Currently, there are about 800+ employees in Prem Industries. We have four specialised manufacturing units covering 4,75,000 square feet. These units incorporate the finest technologies from around the world. Our 6 warehousing locations for raw materials and finished goods cover 1,00,000 square feet in North India.</p>
                <p>We boast a cutting-edge infrastructure and innovative design for our sheet metal fabrication unit that sets new industry standards to deliver quality products to our customers. The factory is set up on a land of 22000 sq. mt area. The build-up area is about 4.5 lakh sq. ft having 3 floors.</p>
              </div>
            </HomeSubtitleReveal>

            <HomeColumnReveal delay={0.14}>
              <div className="pm-delivery-cert">
                <span className="pm-delivery-cert-icon" aria-hidden="true">
                  <Award size={30} strokeWidth={1.5} />
                </span>
                <div className="pm-delivery-cert-text">
                  <strong>ISO 9001:2015 &amp; FSC</strong>
                  <span>Certified Quality Operations</span>
                </div>
              </div>
            </HomeColumnReveal>
          </div>

          <div className="pm-delivery-right">
            <HomeColumnReveal delay={0.18} className="pm-delivery-right-reveal">
              <div className="pm-delivery-panel">
                <div className="pm-delivery-banner-wrap">
                  <div className="pm-delivery-banner">
                    <div className="pm-delivery-banner-left">
                      <p className="pm-delivery-banner-kicker">
                        Prem Industries
                        <br />
                        India Limited
                      </p>
                      <div className="pm-delivery-banner-stat">
                        <strong>1977</strong>
                        <span>
                          Established
                          <br />
                          Legacy
                        </span>
                      </div>
                    </div>

                    <div className="pm-delivery-banner-media">
                      <Image
                        src="/home/DeliveryModel.webp"
                        alt="Packaging production line at Prem Industries India Limited"
                        fill
                        sizes="(max-width: 980px) 100vw, 32vw"
                        className="pm-delivery-banner-img"
                      />
                    </div>
                  </div>

                  <div className="pm-delivery-ribbon" aria-hidden="true">
                    <span className="pm-delivery-ribbon-stars">
                      <Star size={10} fill="currentColor" strokeWidth={0} />
                      <Star size={12} fill="currentColor" strokeWidth={0} />
                      <Star size={10} fill="currentColor" strokeWidth={0} />
                    </span>
                    <strong className="pm-delivery-ribbon-num">4</strong>
                    <span className="pm-delivery-ribbon-label">
                      Specialized
                      <br />
                      Units
                    </span>
                  </div>
                </div>

                <ul
                  className="pm-capabilities"
                  aria-label="Operational capabilities"
                >
                  <li className="pm-capability-row"><span className="pm-capability-icon"><CheckIcon /></span><p>We have created an efficient ecosystem to stay compliant and deliver packaging solutions consistently to achieve customer satisfaction. We have cutting-edge equipment that complies with international standards and an internal setup for everything needed to make a range of packaging. We have labs and quality testing machines/equipment with experts operating them.</p></li>
                  <li className="pm-capability-row"><span className="pm-capability-icon"><CheckIcon /></span><p>Currently, there are about 800+ employees in Prem Industries. We have four specialised manufacturing units covering 4,75,000 square feet. These units incorporate the finest technologies from around the world. Our 6 warehousing locations for raw materials and finished goods cover 1,00,000 square feet in North India.</p></li>
                  <li className="pm-capability-row"><span className="pm-capability-icon"><CheckIcon /></span><p>Fully equipped in-house tool room for preventive and immediate maintenance of moulds/tools: Milling, Drilling, Welding (MIG, TIG, SPOT), Surface grinder, Lathe machine.</p></li>
                  <li className="pm-capability-row"><span className="pm-capability-icon"><CheckIcon /></span><p>By 2030, we aim to become 100% carbon-free in electrical generation. Solar power plant of 0.5 mW already installed.</p></li>
                  <li className="pm-capability-row"><span className="pm-capability-icon"><CheckIcon /></span><p>As we work towards creating the best customer experience, we also ensure that sustainable alternatives are offered. We are a tailored company with mindful efforts toward decreasing our carbon footprint. At Prem Industries, we constantly innovate towards sustainability, building a host of eco-friendly products made from recycled materials. We advocate responsible functioning, which ensures that the footsteps of sustainable development are followed thoughtfully.</p></li>
                </ul>
              </div>
            </HomeColumnReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
