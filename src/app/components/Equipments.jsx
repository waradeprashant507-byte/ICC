import Image from "next/image";

// Illustrations go in public/images/equipment/
const items = [
  { label: "Excavators", image: "/images/equipment/excavators.png" },
  { label: "Loaders", image: "/images/equipment/loaders.png" },
  { label: "Dumpers", image: "/images/equipment/dumpers.png" },
  { label: "Concrete Batching Plants", image: "/images/equipment/batching.png" },
  { label: "Transit Mixers", image: "/images/equipment/mixers.png" },
  { label: "Concrete Pumps", image: "/images/equipment/pumps.png" },
  { label: "Lifting Equipment", image: "/images/equipment/lifting.png" },
  { label: "Digital Survey Equipment", image: "/images/equipment/survey.png" },
  { label: "Scaffolding Systems", image: "/images/equipment/scaffolding.png" },
  { label: "Formwork Systems", image: "/images/equipment/formwork.png" },
];

export default function Equipment() {
  return (
    <section className="overflow-x-clip bg-[#F0F9FB] py-14 md:py-20 lg:py-24 2xl:min-h-[1374px] 2xl:pb-0 2xl:pt-[172px]">
      <div className="mx-auto max-w-[1817px] px-5 md:px-12">
        {/* Heading row */}
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-12">
          <div>
            <p className="mb-4 text-xs font-medium uppercase tracking-[0.25em] text-[#5b6b7b]">
              Infrastructure &amp; Resources
            </p>
            <h2 className="font-[family-name:var(--font-display)] text-5xl font-normal uppercase leading-[0.95] text-[#111827] sm:whitespace-nowrap sm:text-[clamp(2rem,calc((100vw_-_6rem)/9.4),68px)] lg:text-[clamp(2rem,calc((100vw_-_9rem)/17.2),68px)]">
              People, technology and
              <br className="hidden sm:block" />{" "}
              <span className="text-[#139EAD]">Equipment</span> working as one.
            </h2>
          </div>

          <p className="max-w-[763px] text-base leading-7 text-[#1f2937] md:text-lg lg:self-end lg:text-lg xl:text-xl xl:leading-9 2xl:text-2xl 2xl:leading-[44px]">
            Based in Kutch, Gujarat, ICC Projects Pvt. Ltd. delivers
            comprehensive industrial construction, engineering and project
            management solutions across diverse industrial sectors, with a
            strong focus on quality, cost and timely execution.
          </p>
        </div>

        {/* Equipment cards: 2 columns on phones, 5 x 2 from tablet up */}
        <ul className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 md:mt-14 md:grid-cols-5 lg:gap-6 xl:gap-10 2xl:gap-16">
          {items.map((it) => (
            <li
              key={it.label}
              className="group flex aspect-[293/281] flex-col items-center justify-between border border-[#dce9ee] bg-white p-4 transition duration-300 hover:border-[#139EAD] hover:shadow-lg sm:p-5 xl:p-8"
            >
              <div className="relative w-full flex-1">
                <Image
                  src={it.image}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 15vw, (min-width: 768px) 18vw, 40vw"
                  className="object-contain transition-transform duration-500 ease-out group-hover:scale-105"
                />
              </div>
              <p className="mt-3 text-center text-[13px] leading-tight text-[#1f2937] xl:text-base 2xl:text-lg">
                {it.label}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}