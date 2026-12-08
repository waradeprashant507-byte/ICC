import Image from "next/image";
import Link from "next/link";

// Images go in public/images/insights/ (.png)
const posts = [
  {
    slug: "optimizing-structural-steel-workflows",
    image: "img1",
    category: "Engineering",
    date: "October 15, 2026",
    title: "Optimizing Structural Steel Workflows on Megaprojects",
    text: "Unpacking the technical integrations and fabrication methodologies that saved over 200 operational hours on the Kutch Industrial Estate project.",
  },
  {
    slug: "automated-concrete-batching-in-gujarat",
    image: "img2",
    category: "Technology",
    date: "October 08, 2026",
    title: "The Shift to Automated Concrete Batching in Gujarat",
    text: "How automated quality control in concrete mixing significantly reduces structural variance and improves environmental sustainability on site.",
  },
  {
    slug: "mitigating-risk-in-industrial-construction",
    image: "img3",
    category: "Management",
    date: "September 28, 2026",
    title: "Mitigating Risk in High-Scale Industrial Construction",
    text: "Essential project management strategies for coordinating civil, structural, and mechanical engineering teams across complex industrial zones.",
  },
];

function ArrowCircle({ size = "h-6 w-6" }) {
  return (
    <span
      className={`flex ${size} items-center justify-center rounded-full bg-[#139EAD] text-white`}
    >
      <svg width="10" height="10" viewBox="0 0 14 14" fill="none">
        <path
          d="M4 2L9 7L4 12"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

function PostCard({ post, featured }) {
  return (
    <li className="flex justify-center">
      <Link
        href={`/insights/${post.slug}`}
        className={`group flex w-full flex-col border border-[#e5e7eb] bg-white p-5 transition duration-300
          md:p-[26px]
          lg:h-[626px] lg:max-w-[512px]
          hover:-translate-y-1 hover:shadow-[0_40px_60px_-20px_rgba(19,100,173,0.25)]
          ${featured ? "lg:shadow-[0_40px_60px_-20px_rgba(19,100,173,0.25)]" : ""}`}
      >
        {/* Image */}
        <div className="relative aspect-[460/281] w-full overflow-hidden">
          <Image
            src={`/images/insights/${post.image}.png`}
            alt={post.title}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition duration-500 group-hover:scale-105"
          />
        </div>

        {/* Meta */}
        <div className="mt-8 flex items-center gap-3 text-xs uppercase tracking-wide md:text-sm">
          <span className="font-medium text-[#1e2a5a]">{post.category}</span>
          <span className="h-1 w-1 rounded-full bg-[#9ca3af]" />
          <span className="text-[#374151]">{post.date}</span>
        </div>

        {/* Title + text */}
        <h3 className="mt-5 text-xl font-medium leading-snug text-[#111827] md:text-2xl lg:text-[26px] lg:leading-[34px]">
          {post.title}
        </h3>
        <p className="mt-4 text-sm leading-6 text-[#374151] md:text-base lg:leading-[26px]">
          {post.text}
        </p>

        {/* Read article */}
        <span className="mt-auto flex items-center gap-3 pt-6 text-sm font-medium text-[#111827] md:text-base">
          Read Article
          <ArrowCircle />
        </span>
      </Link>
    </li>
  );
}

export default function Insights() {
  return (
    <section className="overflow-x-clip bg-white py-14 md:py-20 lg:py-28">
      <div className="mx-auto max-w-[1684px] px-5 md:px-12">
        {/* Heading row */}
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="mb-4 text-xs font-medium uppercase tracking-[0.25em] text-[#139EAD]">
              Latest news from the field
            </p>
            <h2 className="font-[family-name:var(--font-display)] text-4xl font-normal uppercase leading-[1.05] text-[#111827] md:text-5xl lg:text-[64px]">
              <span className="text-[#139EAD]">Insights</span> from the field
            </h2>
          </div>

          <Link
            href="/insights"
            className="group inline-flex w-fit items-center gap-4 rounded-full border border-[#139EAD] bg-white py-1.5 pl-6 pr-1.5 text-sm text-[#111827] transition hover:bg-[#139EAD]/5"
          >
            View all insights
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

        {/* Cards: 1 / 2 / 3 columns */}
        <ul className="mt-10 grid gap-6 sm:grid-cols-2 md:mt-14 lg:grid-cols-3 lg:gap-[34px] lg:pb-16">
          {posts.map((post, i) => (
            <PostCard key={post.slug} post={post} featured={i === 1} />
          ))}
        </ul>
      </div>
    </section>
  );
}