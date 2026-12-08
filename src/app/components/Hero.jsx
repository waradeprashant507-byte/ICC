"use client";

import { useRef, useState } from "react";
import Link from "next/link";

export default function Hero() {
  const videoRef = useRef(null);
  const [playing, setPlaying] = useState(false);

  const toggle = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  };

  return (
    <section className="relative h-[560px] w-full overflow-hidden bg-slate-900 sm:h-[620px] lg:h-[680px]">
      {/* Background video */}
      <video
        ref={videoRef}
        src="/videos/hero-web.mp4"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        onLoadedData={(e) => e.currentTarget.play().catch(() => {})}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onError={() => console.log("VIDEO FILE NOT LOADING")}
        className="absolute inset-0 h-full w-full object-cover"
      />

      {/* Cyan-to-white fade at the bottom */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[75%]"
        style={{
          background:
            "linear-gradient(to top, #ffffff 0%, rgba(255,255,255,0.9) 12%, rgba(110,210,224,0.8) 38%, rgba(110,210,224,0) 100%)",
        }}
      />

      {/* Play / pause button */}
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? "Pause video" : "Play video"}
        className={`absolute left-1/2 top-[42%] z-20 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-black/85 text-white transition hover:scale-105 focus-visible:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:h-20 sm:w-20 ${
          playing ? "opacity-0 hover:opacity-100" : "opacity-100"
        }`}
      >
        {playing ? (
          <svg viewBox="0 0 24 24" className="h-6 w-6 sm:h-7 sm:w-7" fill="currentColor" aria-hidden="true">
            <rect x="6" y="5" width="4" height="14" rx="1" />
            <rect x="14" y="5" width="4" height="14" rx="1" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" className="ml-1 h-7 w-7 sm:h-8 sm:w-8" fill="currentColor" aria-hidden="true">
            <path d="M7 4.5v15a1 1 0 0 0 1.5.86l12.5-7.5a1 1 0 0 0 0-1.72L8.5 3.64A1 1 0 0 0 7 4.5z" />
          </svg>
        )}
      </button>

      {/* Content */}
      <div className="absolute inset-x-0 bottom-0 z-10 mx-auto flex max-w-[1440px] flex-col gap-6 px-5 pb-8 md:flex-row md:items-end md:justify-between md:px-12 md:pb-10">
        <div className="max-w-2xl">
          <p className="mb-3 text-[10px] font-medium uppercase tracking-[0.2em] text-white sm:text-[11px]">
            Industrial Construction · Engineering · Project Management
          </p>

          <h1 className="font-[family-name:var(--font-display)] text-[44px] font-normal uppercase leading-[0.95] text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.25)] sm:text-6xl lg:text-7xl">
            Building Industry.
            <br />
            Delivering Confidence.
          </h1>

          <p className="mt-5 max-w-md text-[13px] leading-relaxed text-[#3b4a5a] sm:text-sm">
            Comprehensive industrial civil construction, engineering and project
            management solutions for complex projects across diverse sectors.
          </p>
        </div>

        <Link
          href="/contact"
          className="group inline-flex w-fit items-center gap-3 rounded-full border border-[#139EAD]/40 bg-white py-1.5 pl-5 pr-1.5 text-[13px] font-medium text-[#1f2a37] transition hover:border-[#139EAD]"
        >
          Get started
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#139EAD] text-white transition-transform group-hover:rotate-45">
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M7 17L17 7M8 7h9v9" />
            </svg>
          </span>
        </Link>
      </div>
    </section>
  );
}