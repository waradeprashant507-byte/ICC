import Image from "next/image";
import Link from "next/link";

// Logo: public/images/logo.png

const importantLinks = [
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "EHS", href: "/ehs" },
  { label: "Careers", href: "/careers" },
  { label: "CSR", href: "/csr" },
  { label: "News & Insights", href: "/insights" },
];

const projects = [
  "Bunge India Pvt. Ltd.",
  "Jindal Saw Ltd.",
  "Electrotherm (India) Ltd.",
  "Welspun India Ltd.",
];

// Feather-style stroke icons
const socials = [
  {
    name: "Facebook",
    href: "#",
    icon: <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />,
  },
  {
    name: "Twitter",
    href: "#",
    icon: (
      <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z" />
    ),
  },
  {
    name: "LinkedIn",
    href: "#",
    icon: (
      <>
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect x="2" y="9" width="4" height="12" />
        <circle cx="4" cy="4" r="2" />
      </>
    ),
  },
  {
    name: "Instagram",
    href: "#",
    icon: (
      <>
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </>
    ),
  },
];

function PhoneIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <polyline points="22,6 12,13 2,6" />
    </svg>
  );
}

const headingClass = "mb-5 text-base font-semibold text-[#139EAD]";
const textClass = "text-base text-white/90 xl:text-[17px]";
const hoverClass = "transition hover:text-[#139EAD]";

export default function Footer() {
  return (
    <footer className="bg-[#0f0f14]">
      {/* Main area with soft blue glow at the top right */}
      <div className="relative overflow-hidden bg-[radial-gradient(ellipse_60%_55%_at_100%_0%,rgba(52,70,125,0.85),rgba(15,15,20,0)_70%)]">
        <div className="mx-auto max-w-[1684px] px-5 py-14 md:px-12 lg:py-24">
          <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1.1fr_1.3fr] lg:gap-10">
            {/* Brand */}
            <div className="md:col-span-2 lg:col-span-1">
              <Link href="/" className="inline-block">
                <Image
                  src="/logo.png"
                  alt="ICC Projects Pvt. Ltd."
                  width={150}
                  height={100}
                  className="h-auto w-[130px] md:w-[150px]"
                />
              </Link>

              <p className="mt-6 max-w-[360px] text-2xl font-light leading-[1.4] text-white/90 md:text-[28px]">
                Construction · Engineering · Project Management
              </p>

              <div className="mt-10 lg:mt-24">
                <p className="mb-4 text-base text-white/90">Follow</p>
                <ul className="flex gap-2">
                  {socials.map((s) => (
                    <li key={s.name}>
                      <a
                        href={s.href}
                        aria-label={s.name}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex h-[42px] w-[42px] items-center justify-center rounded-full border border-white/10 text-[#139EAD] transition hover:border-[#139EAD] hover:bg-[#139EAD] hover:text-white"
                      >
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          {s.icon}
                        </svg>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Important links */}
            <nav aria-label="Important links">
              <h3 className={headingClass}>Important Links</h3>
              <ul className="space-y-4">
                {importantLinks.map((l) => (
                  <li key={l.label}>
                    <Link href={l.href} className={`${textClass} ${hoverClass}`}>
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Projects */}
            <div>
              <h3 className={headingClass}>Projects</h3>
              <ul className="space-y-4">
                {projects.map((p) => (
                  <li key={p} className={textClass}>
                    {p}
                  </li>
                ))}
              </ul>
            </div>

            {/* Reach us */}
            <div>
              <h3 className={headingClass}>Reach us</h3>
              <address className="max-w-[320px] text-sm not-italic leading-6 text-white/80">
                6-10, Golden Point, Plot No. 31,
                <br />
                Sector 8, Tagore Road,
                <br />
                Gandhidham, Kachchh, Gujarat 370201, India.
              </address>

              <ul className={`mt-6 space-y-4 ${textClass}`}>
                <li className="flex items-center gap-3">
                  <PhoneIcon />
                  <a href="tel:+912836225115" className={hoverClass}>
                    02836 225115 / 222503
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <PhoneIcon />
                  <a href="tel:+919825236166" className={hoverClass}>
                    +91 98252 36166
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <MailIcon />
                  <a
                    href="mailto:project@iccprojects.in"
                    className={`underline underline-offset-2 ${hoverClass}`}
                  >
                    project@iccprojects.in
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="bg-[#139EAD]">
        <div className="mx-auto flex max-w-[1684px] flex-col items-center justify-between gap-2 px-5 py-6 text-center text-sm text-white md:flex-row md:px-12 md:text-left md:text-base lg:py-8">
          <p>© 2026 ICCProjects. All rights reserved.</p>
          <p>Website design by Prashant Warade</p>
        </div>
      </div>
    </footer>
  );
}