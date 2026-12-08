import Image from "next/image";
import Link from "next/link";

// Photos go in public/images/projects/
const projects = [
  {
    name: "Bunge India Pvt. Ltd.",
    text: "Civil works for refinery buildings and foundations, boiler and turbine infrastructure, electrical substation, coal shed, ETP, cooling towers, packing section, pipe racks, tanks, roads and drains.",
    tag: "Edible Oil & Processing",
    image: "/images/projects/bunge.png",
  },
  {
    name: "Jindal Saw Ltd.",
    text: "Civil works including specialised RCC structures, water tanks, conveyor foundations, transfer towers, ground hopper, crusher plant and RCC roads.",
    tag: "Steel & Industrial Infrastructure",
    image: "/images/projects/jindal.png",
  },
  {
    name: "Electrotherm (India) Ltd.",
    text: "Civil works supporting thermal power and steel plant infrastructure including boiler foundations, cooling towers, water reservoirs, coal handling facilities and industrial plant structures.",
    tag: "Power & Steel",
    image: "/images/projects/electrotherm.png",
  },
  {
    name: "Welspun India Ltd.",
    text: "Civil construction for spinning mill infrastructure and associated plant facilities.",
    tag: "Textile",
    image: "/images/projects/welspun.png",
  },
];

export default function Projects() {
  return (
    <section className="overflow-x-clip bg-white py-14 md:py-20">
      <div className="mx-auto max-w-[1629px] px-5 md:px-12 xl:px-[6vw]">
        {/* Heading row */}
        <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <p className="mb-4 text-xs font-medium uppercase tracking-[0.25em] text-[#139EAD]">
              Selected projects
            </p>
            <h2 className="font-[family-name:var(--font-display)] text-5xl font-normal uppercase leading-[0.95] text-[#111827] sm:whitespace-nowrap sm:text-[clamp(2rem,calc((100vw_-_6rem)/9),68px)]">
              Our <span className="text-[#139EAD]">work</span> speaks through
              <br className="hidden sm:block" />{" "}
              what we build.
            </h2>
          </div>

          <Link
            href="/contact"
            className="group inline-flex w-fit items-center gap-3 rounded-full border border-[#139EAD]/50 py-1.5 pl-6 pr-1.5 text-sm font-medium text-[#1f2a37] transition-colors hover:bg-[#139EAD] hover:text-white"
          >
            Get Started
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#139EAD] text-white transition group-hover:bg-white group-hover:text-[#139EAD]">
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M7 17L17 7M8 7h9v9" />
              </svg>
            </span>
          </Link>
        </div>

        {/* Project list */}
        <ul className="mt-12 md:mt-16 lg:mt-24">
          {projects.map((p) => (
            <li
              key={p.name}
              className="group relative grid gap-4 border-b border-gray-300 py-8 last:border-b-0 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1fr)] lg:gap-0 lg:py-9"
            >
              <h3 className="text-3xl font-light leading-tight text-[#111827] transition-colors duration-300 group-hover:text-[#139EAD] lg:text-[32px]">
                {p.name}
              </h3>

              <div>
                {/* Phones and tablets have no hover, so show the photo inline */}
                <div className="relative mb-4 aspect-[4/3] overflow-hidden rounded-xl bg-gray-200 lg:hidden">
                  <Image
                    src={p.image}
                    alt={`${p.name} project`}
                    fill
                    sizes="100vw"
                    className="object-cover"
                  />
                </div>

                <p className="max-w-[680px] text-base leading-6 text-[#1f2937]">
                  {p.text}
                </p>
                <span className="mt-5 inline-block rounded-full bg-[#139EAD]/10 px-7 py-2 text-xs text-[#139EAD]">
                  {p.tag}
                </span>
              </div>

              {/* Simple hover: tilted photo shows in a fixed spot, no cursor following */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-[32%] top-1/2 z-20 hidden h-[310px] w-[230px] -translate-x-1/2 -translate-y-1/2 lg:block"
              >
                <div className="relative h-full w-full scale-90 rotate-6 overflow-hidden rounded-2xl bg-gray-200 opacity-0 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.35)] transition duration-300 ease-out group-hover:scale-100 group-hover:opacity-100">
                  <Image
                    src={p.image}
                    alt=""
                    fill
                    sizes="230px"
                    className="object-cover"
                  />
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}