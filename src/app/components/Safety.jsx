import Image from "next/image";
import Link from "next/link";

export default function Safety() {
  return (
    <section className="relative flex min-h-[560px] items-center overflow-hidden bg-[#dfeaf3] py-14 md:min-h-[620px] lg:min-h-[720px] 2xl:min-h-[840px]">
      {/* Background photo: put it at public/images/safety.png */}
      <Image
        src="/images/safety.png"
        alt="ICC team members in safety gear at a construction site"
        fill
        sizes="100vw"
        className="object-cover object-[72%_center]"
      />

      {/* Readability overlay: full on phones, left-to-right fade from tablet up */}
      <div aria-hidden="true" className="absolute inset-0 bg-white/75 md:hidden" />
      <div
        aria-hidden="true"
        className="absolute inset-0 hidden md:block"
        style={{
          background:
            "linear-gradient(to right, rgba(255,255,255,0.92) 0%, rgba(255,255,255,0.7) 30%, rgba(255,255,255,0.15) 55%, rgba(255,255,255,0) 70%)",
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-[1629px] px-5 md:px-12 xl:px-[6vw]">
        <div className="max-w-[680px]">
          <p className="mb-4 text-xs font-medium uppercase tracking-[0.25em] text-[#374151]">
            Environment · Health · Safety
          </p>

          <h2 className="font-[family-name:var(--font-display)] text-5xl font-normal uppercase leading-[0.95] text-[#111827] sm:whitespace-nowrap sm:text-[clamp(2.5rem,calc((100vw_-_6rem)/14),88px)] sm:leading-[0.97]">
            <span className="text-[#139EAD]">Safety</span> is fundamental
            <br className="hidden sm:block" />{" "}
            to how we work.
          </h2>

          <div className="mt-6 max-w-[640px] space-y-5 text-base leading-7 text-[#1f2937] lg:mt-8 lg:text-[17px] lg:leading-8">
            <p>
              At ICC Projects, our people are among our most valued assets. We
              are committed to maintaining safe working environments,
              protecting the health and wellbeing of our workforce and
              continuously improving our Health, Safety and Environment
              management practices.
            </p>
            <p>
              Our approach is built around responsible execution, defined
              safety standards and continual improvement across project sites.
            </p>
          </div>

          <Link
            href="/ehs"
            className="group mt-8 inline-flex w-fit items-center gap-4 rounded-full bg-[#139EAD] py-1.5 pl-6 pr-1.5 text-sm font-medium text-white transition-colors hover:bg-[#0f8190] lg:mt-10"
          >
            Explore Our EHS Commitment
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/20 ring-1 ring-white/70 transition group-hover:bg-white group-hover:text-[#139EAD]">
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M7 17L17 7M8 7h9v9" />
              </svg>
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}