// import Image from "next/image";

// Logos go in public/images/clients/ (14 unique files, .png)
import Image from "next/image";

// Logos go in public/images/clients/ (14 unique files, .png)
const logos = {
  jindal: "Jindal Saw Ltd.",
  surya: "Surya",
  nilkanth: "Nilkanth Steel",
  isc: "Indian Steel Corporation Ltd.",
  phillips: "Phillips Carbon Black Limited",
  electrotherm: "Electrotherm",
  galant: "Gallantt Ispat Limited",
  g: "Client logo",
  best: "Best Foods",
  ldc: "Louis Dreyfus Company",
  jaibharat: "Jai Bharat",
  bunge: "Bunge",
  ruchi: "Ruchi",
  welspun: "Welspun",
};

// Order of the 30 cells, row by row (6 per row), same as the design
const grid = [
  "jindal", "surya", "nilkanth", "isc", "phillips", "electrotherm",
  "galant", "g", "best", "ldc", "jaibharat", "bunge",
  "ruchi", "welspun", "jindal", "surya", "nilkanth", "isc",
  "isc", "phillips", "electrotherm", "g", "best", "ldc",
  "best", "ldc", "jaibharat", "bunge", "surya", "nilkanth",
];

// ...rest of the component stays exactly the same
export default function Clients() {
  return (
    <section className="overflow-x-clip bg-white py-14 md:py-20 lg:py-28">
      <div className="mx-auto max-w-[1684px] px-5 md:px-12">
        {/* Heading row */}
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-12">
          <div>
            <p className="mb-4 text-xs font-medium uppercase tracking-[0.25em] text-[#139EAD]">
              Trusted relationships
            </p>
            <h2 className="font-[family-name:var(--font-display)] text-4xl font-normal uppercase leading-[1.05] text-[#111827] sm:whitespace-nowrap sm:text-[clamp(2rem,calc((100vw_-_6rem)/11.8),64px)] lg:text-[clamp(2rem,calc((100vw_-_9rem)/22),64px)]">
              Built for leading industries.
              <br className="hidden sm:block" />{" "}
              <span className="text-[#139EAD]">Trusted by</span> established
              businesses.
            </h2>
          </div>

          <p className="max-w-[700px] text-base leading-7 text-[#1f2937] md:text-lg lg:self-end xl:text-xl xl:leading-9 2xl:text-[22px] 2xl:leading-[41px]">
            Our experience has given us the opportunity to work with
            organisations across steel, energy, textile, food processing,
            chemicals and manufacturing.
          </p>
        </div>

        {/* Logo grid: 2 / 3 / 6 columns, thin shared borders */}
        <ul className="mt-10 grid grid-cols-2 border-l border-t border-[#dfe3e8] sm:grid-cols-3 md:mt-14 md:grid-cols-6">
          {grid.map((key, i) => (
            <li
              key={`${key}-${i}`}
              className="relative aspect-[4/3] border-b border-r border-[#dfe3e8] md:aspect-[265/185]"
            >
              <Image
                src={`/images/clients/${key}.png`}
                alt={logos[key]}
                fill
                sizes="(min-width: 768px) 17vw, (min-width: 640px) 33vw, 50vw"
                className="object-contain p-6 md:p-7 xl:p-10"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}