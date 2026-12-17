"use client";

import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css/pagination";

const machines = [
  {
    tonnage: "250 Ton",
    title: "250 Ton Injection Moulding Machine",
    description:
      "Precision small-to-medium component moulding for consumer electricals, enclosures, and multi-cavity parts.",
    image: "/injectionmolding/machines/250Ton.webp",
  },
  {
    tonnage: "360 Ton",
    title: "360 Ton Injection Moulding Machine",
    description:
      "High-repeatability clamping for technical industrial components and appliance sub-assemblies.",
    image: "/injectionmolding/machines/360TON.webp",
  },
  {
    tonnage: "450 Ton",
    title: "450 Ton Injection Moulding Machine",
    description:
      "Balanced shot capacity for modular bins, appliance panels, and medium structural parts.",
    image: "/injectionmolding/machines/450ton.webp",
  },
  {
    tonnage: "600 Ton",
    title: "600 Ton Injection Moulding Machine",
    description:
      "Consistent cycle control for automotive interior trims, industrial crates, and durable housings.",
    image: "/injectionmolding/machines/600ton.webp",
  },
  {
    tonnage: "850 Ton",
    title: "850 Ton Injection Moulding Machine",
    description:
      "Heavy-duty moulding for attached-lid tote bins, cooler bodies, and deep-draw OEM assemblies.",
    image: "/injectionmolding/machines/850Ton.webp",
  },
  {
    tonnage: "1000 Ton",
    title: "1000 Ton Injection Moulding Machine",
    description:
      "Large-platen capacity for material-handling containers and high-volume appliance components.",
    image: "/injectionmolding/machines/1000ton.webp",
  },
  {
    tonnage: "1400 Ton",
    title: "1400 Ton Injection Moulding Machine",
    description:
      "High-tonnage production for oversized industrial crates, structural shrouds, and logistics units.",
    image: "/injectionmolding/machines/1400Ton.webp",
  },
  {
    tonnage: "1800 Ton",
    title: "1800 Ton Injection Moulding Machine",
    description:
      "Heavy industrial moulding for large consumer durable cabinets and heavy-duty logistics pallets.",
    image: "/injectionmolding/machines/1800ton.webp",
  },
  {
    tonnage: "3000 Ton",
    title: "3000 Ton Injection Moulding Machine",
    description:
      "Ultra-large clamping force for full-size industrial pallets, large bins, and high-mass OEM parts.",
    image: "/injectionmolding/machines/3000ton.webp",
  },
];

export default function InjectionMachineRange() {
  return (
    <section id="machine-range" className="im-range-section">
      <div className="mx-auto w-full max-w-[1250px] px-4 py-14 sm:px-6 lg:px-10">
        <div className="im-range-header">
          <h2>Ranging From 160 Tons to 3000 Tons</h2>
          <p>
            A complete tonnage spectrum built to support precision small
            components through to large-format industrial pallets and OEM
            assemblies.
          </p>
        </div>

        <div className="im-range-slider-wrap">
          <Swiper
            modules={[Navigation, Pagination]}
            navigation
            pagination={{ clickable: true }}
            spaceBetween={24}
            slidesPerView={1}
          >
            {machines.map((machine) => (
              <SwiperSlide key={machine.tonnage}>
                <div className="im-machine-slide">
                  <div className="im-machine-copy">
                    <span className="im-machine-badge">{machine.tonnage}</span>
                    <h3>{machine.title}</h3>
                    <p>{machine.description}</p>
                  </div>
                  <div className="im-machine-media">
                    <Image
                      src={machine.image}
                      alt={machine.title}
                      fill
                      loading="eager"
                      sizes="(max-width: 900px) 100vw, 520px"
                      className="object-contain"
                    />
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>

      <style jsx>{`
        .im-range-section {
          background: #ffffff;
        }

        .im-range-header {
          text-align: center;
          max-width: 720px;
          margin: 0 auto 28px;
        }

        .im-range-header h2 {
          margin: 0 0 10px;
          font-family: var(--font-display);
          font-size: clamp(1.75rem, 3vw, 2.5rem);
          text-transform: uppercase;
          color: #14254c;
        }

        .im-range-header p {
          margin: 0;
          font-size: 15px;
          line-height: 1.65;
          color: #53545a;
        }

        .im-range-slider-wrap {
          background: linear-gradient(135deg, #001041 0%, #14254c 100%);
          border-radius: 10px;
          padding: 36px 28px 44px;
          color: #ffffff;
        }

        .im-machine-slide {
          display: grid;
          grid-template-columns: minmax(0, 1fr) minmax(0, 1.1fr);
          align-items: center;
          gap: 28px;
          padding: 8px 28px;
        }

        .im-machine-badge {
          display: inline-block;
          margin-bottom: 10px;
          padding: 4px 12px;
          border-radius: 4px;
          background: #d4141a;
          color: #ffffff;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
        }

        .im-machine-copy h3 {
          margin: 0 0 10px;
          font-family: var(--font-display);
          font-size: clamp(1.4rem, 2.2vw, 2rem);
          text-transform: uppercase;
          color: #ffffff;
        }

        .im-machine-copy p {
          margin: 0;
          font-size: 15px;
          line-height: 1.65;
          color: rgba(255, 255, 255, 0.85);
        }

        .im-machine-media {
          position: relative;
          width: 100%;
          height: 280px;
        }

        .im-range-slider-wrap :global(.swiper-button-prev),
        .im-range-slider-wrap :global(.swiper-button-next) {
          color: #ffffff;
        }

        .im-range-slider-wrap :global(.swiper-pagination-bullet) {
          background: rgba(255, 255, 255, 0.45);
        }

        .im-range-slider-wrap :global(.swiper-pagination-bullet-active) {
          background: #d4141a;
        }

        @media (max-width: 820px) {
          .im-machine-slide {
            grid-template-columns: 1fr;
            padding: 8px 8px;
          }

          .im-machine-media {
            height: 220px;
          }
        }
      `}</style>
    </section>
  );
}

