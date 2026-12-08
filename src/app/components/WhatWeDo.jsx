"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

const services = [
  {
    title: "Industrial Structures",
    text: "Construction of plant buildings, production facilities, warehouses and specialised industrial structures.",
    image: "/images/services/industrial-structures.jpg",
    href: "/services",
  },
  {
    title: "RCC & Foundations",
    text: "Heavy-duty RCC works and foundations designed for machinery, equipment and industrial infrastructure.",
    image: "/images/services/rcc-foundations.jpg",
    href: "/services",
  },
  {
    title: "Site Infrastructure",
    text: "Construction of roads, drains, utility areas and supporting infrastructure required for complete industrial facilities.",
    image: "/images/services/site-infrastructure.jpg",
    href: "/services",
  },
];

function ArrowIcon({ className = "h-3.5 w-3.5" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M7 17L17 7M8 7h9v9" />
    </svg>
  );
}

function HomeIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
      <path d="M12 3.2 3.5 10.4a1 1 0 0 0 .65 1.76H5.5V19a1 1 0 0 0 1 1h3.2v-5h4.6v5h3.2a1 1 0 0 0 1-1v-6.84h1.35a1 1 0 0 0 .65-1.76L12 3.2z" />
    </svg>
  );
}

export default function WhatWeDo() {
  const [active, setActive] = useState(null);

  return (
    <section className="overflow-x-clip bg-[#FAFAFA]">
      <div className="mx-auto max-w-[1629px] px-5 py-14 md:px-12 md:py-20">
        {/* Heading row */}
        <div className="flex flex-col gap-8 xl:flex-row xl:items-end xl:justify-between">
          <div>
            <p className="mb-4 text-xs font-medium uppercase tracking-[0.25em] text-[#139EAD]">
              What we do
            </p>
            <h2 className="font-[family-name:var(--font-display)] text-5xl font-normal uppercase leading-[0.95] text-[#111827] sm:whitespace-nowrap sm:text-[clamp(2rem,calc((100vw_-_6rem)/10.2),88px)] sm:leading-[0.99] xl:text-[clamp(2rem,calc((100vw_-_42rem)/10.2),88px)]">
              Comprehensive solutions for{" "}
              <br className="hidden sm:block" />
              Industrial{" "}
              <span className="text-[#139EAD]">construction.</span>
            </h2>
          </div>

          <div className="flex flex-col items-start gap-5 xl:items-end xl:text-right">
            <p className="max-w-[523px] text-lg font-light leading-8 text-[#374151] lg:text-2xl lg:leading-10 xl:leading-[52px]">
              Built on decades of industrial construction expertise and
              dependable execution.
            </p>
            <Link
              href="/services"
              className="group inline-flex w-fit items-center gap-3 rounded-full border border-[#139EAD]/50 py-1.5 pl-6 pr-1.5 text-base lg:gap-5 lg:py-[5px] lg:pl-[30px] lg:pr-[5px] lg:text-xl font-medium text-[#1f2a37] transition-colors hover:bg-[#139EAD] hover:text-white"
            >
              Know More
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#139EAD] text-white transition group-hover:bg-white group-hover:text-[#139EAD] lg:h-[52px] lg:w-[52px]">
                <ArrowIcon className="h-4 w-4 lg:h-5 lg:w-5" />
              </span>
            </Link>
          </div>
        </div>

        {/* Cards */}
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:mt-14 lg:grid-cols-3 lg:gap-12">
          {services.map((s, i) => {
            const on = active === i;
            return (
              <article
                key={s.title}
                onMouseEnter={() => setActive(i)}
                onMouseLeave={() => setActive(null)}
                onFocus={() => setActive(i)}
                onBlur={() => setActive(null)}
                onClick={() => setActive(i)}
                className={`relative flex min-h-[400px] min-w-0 flex-col overflow-hidden border p-8 transition-colors duration-500 sm:min-h-[420px] lg:min-h-[460px] lg:p-10 xl:aspect-[479/520] xl:min-h-0 ${
                  on
                    ? "border-[#139EAD] bg-[#139EAD]"
                    : "border-gray-300 bg-transparent"
                }`}
              >
                {/* Photo: fixed frame at the bottom, never changes the card size */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-x-0 bottom-0 h-[55%] overflow-hidden transition-opacity duration-500 ${
                    on ? "opacity-100" : "opacity-0"
                  }`}
                >
                  <Image
                    src={s.image}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                    className={`object-cover object-bottom transition-transform duration-700 ease-out ${
                      on ? "scale-100" : "scale-110"
                    }`}
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(to bottom, #139EAD 0%, rgba(19,158,173,0.6) 30%, rgba(19,158,173,0.1) 100%)",
                    }}
                  />
                </div>

                {/* Icon (only on inactive cards) */}
                <div
                  className={`flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#139EAD] text-white transition-all duration-500 ${
                    on ? "mb-0 h-0 w-16 opacity-0" : "mb-6 h-16 w-16 opacity-100"
                  }`}
                  aria-hidden="true"
                >
                  <HomeIcon />
                </div>

                <h3
                  className={`relative z-10 font-medium transition-colors duration-500 ${
                    on
                      ? "text-2xl font-semibold text-white lg:text-[28px]"
                      : "text-2xl text-[#111827] lg:text-[28px]"
                  }`}
                >
                  {s.title}
                </h3>

                <p
                  className={`relative z-10 text-base leading-7 tracking-[0.01em] transition-colors duration-500 lg:text-[17px] ${
                    on ? "mt-6 text-white" : "mt-auto text-[#374151]"
                  }`}
                >
                  {s.text}
                </p>

                <Link
                  href={s.href}
                  className={`relative z-10 mt-6 inline-flex w-fit items-center gap-2 text-base lg:text-[17px] transition-colors duration-500 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current ${
                    on ? "text-white/90" : "text-[#139EAD]"
                  }`}
                >
                  Learn more
                  <ArrowIcon />
                </Link>

              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
