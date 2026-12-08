import Image from "next/image";
import Link from "next/link";

const stats = [
  {
    value: "₹126 CR",
    title: "Featured Contract Value",
    text: "Combined value of the major projects showcased in ICC's company profile.",
  },
  {
    value: "30",
    title: "Years of Industrial Experience",
    text: "Industrial construction expertise since 1995.",
  },
  {
    value: "19",
    title: "Valued Customers",
    text: "Trusted by leading industrial organisations.",
  },
  {
    value: "7",
    title: "Industrial Sectors",
    text: "Experience across diverse plant and manufacturing environments.",
  },
];

export default function WhoWeAre() {
  return (
    <section className="2xl:flex 2xl:min-h-[1075px] 2xl:items-center">
      <div className="mx-auto grid w-full max-w-[1440px] items-stretch px-5 py-14 md:px-12 md:py-20 2xl:max-w-[1700px] gap-10 lg:grid-cols-[1fr_1.1fr_1.25fr] lg:gap-12">
        {/* Text (first on mobile, last on desktop) */}
        <div className="order-1 flex flex-col justify-center lg:order-3">
          <p className="mb-4 text-xs font-medium uppercase tracking-[0.25em] text-[#139EAD]">
            Who we are
          </p>

          <h2 className="font-[family-name:var(--font-display)] text-5xl font-normal uppercase leading-[0.95] text-[#111827] sm:text-6xl">
            Built on <span className="text-[#139EAD]">Experience.</span>
            <br />
            Driven by Execution.
          </h2>

          <p className="mt-6 max-w-lg text-sm leading-7 text-[#374151]">
            Based in Kutch, Gujarat, ICC Projects Pvt. Ltd. delivers
            comprehensive industrial construction, engineering and project
            management solutions across diverse industrial sectors, with a
            strong focus on quality, cost and timely execution.
          </p>

          <Link
            href="/about"
            className="group mt-7 inline-flex w-fit items-center gap-3 rounded-full border border-[#139EAD]/50 py-1.5 pl-5 pr-1.5 text-[13px] font-medium text-[#1f2a37] transition-colors hover:bg-[#139EAD] hover:text-white"
          >
            Know More
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#139EAD] text-white transition group-hover:bg-white group-hover:text-[#139EAD]">
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M7 17L17 7M8 7h9v9" />
              </svg>
            </span>
          </Link>
        </div>

        {/* Image with hover zoom */}
        <div className="group order-2 relative min-h-[320px] overflow-hidden lg:min-h-[460px] 2xl:min-h-[780px]">
          {/* Put your photo at public/images/about.jpg */}
          <Image
            src="/images/about.jpg"
            alt="Industrial steel structure under construction"
            fill
            sizes="(min-width: 1024px) 34vw, 100vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[#139EAD]/0 transition-colors duration-500 group-hover:bg-[#139EAD]/15"
          />
        </div>

        {/* Stats (last on mobile, first on desktop) */}
        <div className="order-3 grid grid-cols-2 gap-x-6 gap-y-8 lg:order-1 lg:grid-cols-1 lg:gap-y-9">
          {stats.map((s) => (
            <div key={s.title}>
              <p className="font-[family-name:var(--font-display)] text-5xl font-normal leading-none text-[#111827] sm:text-6xl">
                {s.value}
                <span className="text-[#139EAD]">+</span>
              </p>
              <h3 className="mt-2 text-sm font-semibold text-[#111827]">
                {s.title}
              </h3>
              <p className="mt-1 text-xs leading-5 text-[#4b5563]">{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}