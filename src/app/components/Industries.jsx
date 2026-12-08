import Image from "next/image";
import Link from "next/link";

// Photos go in public/images/industries/ (industry-1.jpg ... industry-8.jpg)
const photos = [
  { src: "/images/industries/industry1.png", alt: "Steel plant with conveyor lines" },
  { src: "/images/industries/industry2.png", alt: "Power plant with cooling tower and chimney" },
  { src: "/images/industries/industry3.png", alt: "Industrial yard with process ponds" },
  { src: "/images/industries/industry4.png", alt: "Processing plant with pipework and tanks" },
  { src: "/images/industries/industry5.png", alt: "Manufacturing facility and access road" },
  { src: "/images/industries/industry6.png", alt: "Storage tanks and silos" },
  { src: "/images/industries/industry7.png", alt: "Industrial plant with chimneys" },
  { src: "/images/industries/industry8.png", alt: "Process plant with structures and tanks" },
];

export default function Industries() {
  return (
    <section className="overflow-x-clip bg-white py-14 md:py-20">
      {/* Heading row */}
      <div className="mx-auto flex max-w-[1629px] flex-col gap-8 px-5 md:px-12 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="mb-4 text-xs font-medium uppercase tracking-[0.25em] text-[#139EAD]">
            Industries we serve
          </p>
          <h2 className="font-[family-name:var(--font-display)] text-5xl font-normal uppercase leading-[0.95] text-[#111827] sm:whitespace-nowrap sm:text-[clamp(2rem,calc((100vw_-_6rem)/10.2),72px)]">
            Experience across demanding{" "}
            <br className="hidden sm:block" />
            <span className="text-[#139EAD]">Industrial</span> environments.
          </h2>
        </div>

        <Link
          href="/contact"
          className="group inline-flex w-fit items-center gap-3 rounded-full border border-[#139EAD]/50 py-1.5 pl-6 pr-1.5 text-base font-medium text-[#1f2a37] transition-colors hover:bg-[#139EAD] hover:text-white"
        >
          Get Started
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#139EAD] text-white transition group-hover:bg-white group-hover:text-[#139EAD]">
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M7 17L17 7M8 7h9v9" />
            </svg>
          </span>
        </Link>
      </div>

      {/* Photo grid: 2 columns on phones, 4 on larger screens */}
      <div className="mt-10 grid grid-cols-2 gap-0.5 px-3 md:mt-14 md:grid-cols-4 md:px-7">
        {photos.map((p) => (
          <div
            key={p.src}
            className="group relative aspect-[4/3] overflow-hidden bg-gray-200"
          >
            <Image
              src={p.src}
              alt={p.alt}
              fill
              sizes="(min-width: 768px) 25vw, 50vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
          </div>
        ))}
      </div>
    </section>
  );
}