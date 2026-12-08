import Image from "next/image";
import Link from "next/link";

// Avatars go in public/images/testimonials/ (.png)
const testimonials = [
  {
    name: "Ravi Kumar",
    avatar: "image",
    text: "Their team of skilled professionals went above and beyond to bring our vision to life. Every detail work brings quality & shine. It was lovely experience.",
  },
  {
    name: "Ravi Kumar",
    avatar: "image",
    text: "Their team of skilled professionals went above and beyond to bring our vision to life. Every detail work brings quality & shine. It was lovely experience.",
  },
  {
    name: "Ravi Kumar",
    avatar: "image",
    text: "Their team of skilled professionals went above and beyond to bring our vision to life. Every detail work brings quality & shine. It was lovely experience.",
  },
  {
    name: "Charlotte Harris",
    avatar: "image",
    text: "From the first consultation to the final touches, Refit delivered on every promise. Our home exceeded what we wanted: spacious, functional and beautifully finished.",
  },
];

// Row 2 starts from a different card so the rows don't line up
const row1 = testimonials;
const row2 = [...testimonials.slice(2), ...testimonials.slice(0, 2)];

function Card({ item, index }) {
  const bg = index % 2 === 0 ? "bg-[#EEF3FF]" : "bg-[#F3F3F3]";
  return (
    <li
      className={`flex shrink-0 flex-col justify-between rounded-[12.62px] ${bg}
        w-[300px] px-6 py-6
        sm:w-[360px] md:w-[420px] md:px-10 md:py-8
        lg:h-[378.53px] lg:w-[504.71px] lg:px-[50.47px] lg:py-[37.85px]`}
    >
      <p className="text-base leading-7 text-[#1f2937] lg:text-lg lg:leading-8">
        {item.text}
      </p>
      <div className="mt-8 flex items-center gap-3 lg:mt-0">
        <Image
          src={`/images/testimonials/${item.avatar}.png`}
          alt={item.name}
          width={40}
          height={40}
          className="h-10 w-10 rounded-full object-cover"
        />
        <span className="text-base text-[#111827]">{item.name}</span>
      </div>
    </li>
  );
}

function Row({ items, direction }) {
  const repeated = [...items, ...items, ...items, ...items];
  return (
    <div className="marquee-wrap overflow-hidden">
      <ul
        className={`flex w-max gap-4 pr-4 md:gap-6 md:pr-6 lg:gap-[48.5px] lg:pr-[48.5px] ${
          direction === "left" ? "marquee-left" : "marquee-right"
        }`}
      >
        {repeated.map((item, i) => (
          <Card key={i} item={item} index={i} />
        ))}
      </ul>
    </div>
  );
}

export default function Testimonials() {
  return (
    <section className="overflow-x-clip bg-[#F7FAFF] py-14 md:py-20 lg:py-28">
      <div className="mx-auto max-w-[1684px] px-5 md:px-12">
        {/* Heading row */}
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="mb-4 text-xs font-medium uppercase tracking-[0.25em] text-[#139EAD]">
              Testimonials
            </p>
            <h2 className="font-[family-name:var(--font-display)] text-4xl font-normal uppercase leading-[1.05] text-[#111827] md:text-5xl lg:text-[64px]">
              Trust is built
              <br />
              project <span className="text-[#139EAD]">by project</span>.
            </h2>
          </div>

          <Link
            href="/services"
            className="group inline-flex w-fit items-center gap-4 rounded-full border border-[#139EAD] bg-white py-1.5 pl-6 pr-1.5 text-sm text-[#111827] transition hover:bg-[#139EAD]/5"
          >
            Explore Our Services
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
      </div>

      {/* Marquee rows run full-width, outside the max-width container */}
      <div className="mt-10 flex flex-col gap-4 md:mt-14 md:gap-6 lg:gap-10">
        <Row items={row1} direction="left" />
        <Row items={row2} direction="right" />
      </div>
    </section>
  );
}