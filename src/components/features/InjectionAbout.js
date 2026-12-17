"use client";

import Image from "next/image";

export default function InjectionAbout() {
  return (
    <section className="bg-white py-14">
      <div className="mx-auto grid w-full max-w-[1250px] items-center gap-10 px-4 sm:px-6 lg:grid-cols-[minmax(0,1.25fr)_minmax(280px,0.75fr)] lg:px-10">
        <div>
          <span className="mb-2 block text-[11px] font-bold uppercase tracking-[0.16em] text-[#d4141a]">
            About Us
          </span>
          <h2
            className="mb-4 text-[clamp(1.6rem,2.6vw,2.2rem)] font-bold text-[#14254c]"
            style={{ fontFamily: "var(--font-display)" }}
          >
            About Prem Industries India Limited
          </h2>
          <p className="mb-3 text-[15px] leading-[1.7] text-[#53545a]">
            Established in 1977, Prem Industries India Limited delivers
            high-volume plastic injection moulding for OEM, consumer durable,
            logistics, and industrial programs across India.
          </p>
          <p className="mb-5 text-[15px] leading-[1.7] text-[#53545a]">
            With presses ranging from 160 to 3000 tons and a ₹200 crore
            expansion plan (2024–2027), our facilities combine DFM engineering,
            in-house tool maintenance, and strict dimensional quality checks.
          </p>

          <ul className="grid grid-cols-1 gap-2.5 text-[14px] text-[#14254c] sm:grid-cols-2">
            <li>• High-tonnage capacity (160T to 3000T)</li>
            <li>• DFM &amp; in-house tool engineering support</li>
            <li>• Multi-unit NCR &amp; UP manufacturing footprint</li>
            <li>• Controlled tolerances &amp; repeat batch quality</li>
          </ul>
        </div>

        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[8px]">
          <Image
            src="/injectionmolding/2 (1).webp"
            alt="Plastic injection moulding operations at Prem Industries India Limited"
            fill
            sizes="(max-width: 1024px) 100vw, 35vw"
            className="object-cover object-center"
          />
        </div>
      </div>
    </section>
  );
}
