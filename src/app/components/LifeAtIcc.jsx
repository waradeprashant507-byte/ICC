import Image from "next/image";
import Link from "next/link";

// Images go in public/images/life/ (.png): life-1 ... life-4
// Each column is a stack of photos with different heights (masonry look)
const columns = [
  [
    { src: "life-1", ratio: "aspect-[172/190]" },
    { src: "life-1", ratio: "aspect-[172/190]" },
  ],
  [
    { src: "life-2", ratio: "aspect-[172/100]" },
    { src: "life-1", ratio: "aspect-[172/185]" },
    { src: "life-2", ratio: "aspect-[172/100]" },
  ],
  [
    { src: "life-2", ratio: "aspect-[172/242]" },
    { src: "life-1", ratio: "aspect-[172/190]" },
  ],
  [
    { src: "life-2", ratio: "aspect-[172/187]" },
    { src: "life-1", ratio: "aspect-[172/190]" },
  ],
];

export default function LifeAtIcc() {
  return (
    <section className="overflow-x-clip bg-white py-14 md:py-20 lg:py-28">
      <div className="mx-auto max-w-[1684px] px-5 md:px-12">
        {/* Heading row */}
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="mb-4 text-xs font-medium uppercase tracking-[0.25em] text-[#139EAD]">
              Life at ICC
            </p>
            <h2 className="font-[family-name:var(--font-display)] text-4xl font-normal uppercase leading-[1.05] text-[#111827] md:text-5xl lg:text-[64px]">
              The people behind every
              <br className="hidden md:block" /> project.
            </h2>
          </div>

          <Link
            href="/careers"
            className="group inline-flex w-fit items-center gap-4 rounded-full border border-[#139EAD] bg-white py-1.5 pl-6 pr-1.5 text-sm text-[#111827] transition hover:bg-[#139EAD]/5"
          >
            Explore Careers
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#139EAD] text-white transition group-hover:rotate-45">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path
                  d="M3 11L11 3M11 3H4.5M11 3V9.5"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </Link>
        </div>

        {/* Gallery: fades to white at top and bottom */}
        <div
          className="relative mt-10 h-[420px] overflow-hidden sm:h-[520px] md:mt-14 lg:h-[680px]
            [-webkit-mask-image:linear-gradient(to_bottom,transparent_0%,black_22%,black_72%,transparent_100%)]
            [mask-image:linear-gradient(to_bottom,transparent_0%,black_22%,black_72%,transparent_100%)]"
        >
          <div className="grid h-full grid-cols-2 gap-1.5 md:grid-cols-4 md:gap-2 lg:gap-3">
            {columns.map((col, c) => (
              <div
                key={c}
                // columns 3 and 4 are hidden on small screens
                className={`flex-col gap-1.5 md:gap-2 lg:gap-3 ${
                  c > 1 ? "hidden md:flex" : "flex"
                }`}
              >
                {col.map((img, i) => (
                  <div
                    key={i}
                    className={`relative w-full shrink-0 overflow-hidden ${img.ratio}`}
                  >
                    <Image
                      src={`/images/life/${img.src}.png`}
                      alt="ICC team at work"
                      fill
                      sizes="(min-width: 768px) 25vw, 50vw"
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}