"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/projects", label: "Projects" },
  { href: "/blogs", label: "Blogs" },
  { href: "/careers", label: "Careers" },
];

const PHONE_LABEL = "+91 98252 36166";
const PHONE_HREF = "tel:+919825236166";

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" />
    </svg>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-[72px] max-w-[1440px] items-center justify-between px-5 md:px-12">
        {/* Logo: put your file at public/logo.png */}
        <Link href="/" aria-label="ICC home" className="shrink-0">
          <Image
            src="/logo.png"
            alt="ICC"
            width={140}
            height={56}
            priority
            className="h-11 w-auto"
          />
        </Link>

        {/* Desktop nav */}
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-12 text-[13px] font-medium">
            {links.map((l) => {
              const active = pathname === l.href;
              return (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    aria-current={active ? "page" : undefined}
                    className={`transition-colors hover:text-[#0e98a8] ${
                      active ? "text-[#0e98a8]" : "text-[#1f2a37]"
                    }`}
                  >
                    {l.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Right side */}
        <div className="flex items-center gap-4">
          <a
            href={PHONE_HREF}
            className="hidden items-center gap-2 text-[13px] font-semibold md:flex"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#0e98a8] text-[#0e98a8]">
              <PhoneIcon />
            </span>
            {PHONE_LABEL}
          </a>

          <Link
            href="/contact"
            className="hidden rounded-full bg-[#0e98a8] px-6 py-2.5 text-[13px] font-medium text-white transition-colors hover:bg-[#0b7f8d] sm:inline-block"
          >
            Contact us
          </Link>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 lg:hidden"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              {open ? (
                <path d="M6 6l12 12M18 6L6 18" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div id="mobile-menu" className="border-t border-gray-100 bg-white px-5 pb-6 pt-2 lg:hidden">
          <ul className="flex flex-col">
            {links.map((l) => {
              const active = pathname === l.href;
              return (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className={`block border-b border-gray-100 py-3.5 text-sm font-medium ${
                      active ? "text-[#0e98a8]" : "text-[#1f2a37]"
                    }`}
                  >
                    {l.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <a href={PHONE_HREF} className="mt-5 flex items-center gap-2 text-sm font-semibold">
            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#0e98a8] text-[#0e98a8]">
              <PhoneIcon />
            </span>
            {PHONE_LABEL}
          </a>
          <Link
            href="/contact"
            onClick={() => setOpen(false)}
            className="mt-4 inline-block rounded-full bg-[#0e98a8] px-6 py-2.5 text-sm font-medium text-white"
          >
            Contact us
          </Link>
        </div>
      )}
    </header>
  );
}