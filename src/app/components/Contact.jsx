"use client";

import { useState } from "react";
import Image from "next/image";

// Background photo: public/images/contact/bg.png

const inputClass =
  "w-full rounded-[4px] bg-white/90 px-4 py-3 text-sm text-[#111827] placeholder:text-[#9ca3af] outline-none ring-0 transition focus:bg-white focus:ring-2 focus:ring-[#139EAD]";

function Field({ label, required, children }) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm text-white">
        {label}
        {required && <span className="text-[#ff6b81]">*</span>}
      </span>
      {children}
    </label>
  );
}

export default function Contact() {
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus("sending");

    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));

    try {
      // TODO: replace with your real endpoint (e.g. app/api/contact/route.js)
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  return (
    <section className="relative isolate overflow-hidden">
      {/* Background image */}
      {/* Background video */}
<video
  className="absolute inset-0 -z-20 h-full w-full object-cover"
  autoPlay
  muted
  loop
  playsInline
  preload="metadata"
  poster="/images/contact/bg.png"
  aria-hidden="true"
>
  <source src="/videos/mera.mp4" type="video/mp4" />
</video>
      {/* Teal-blue overlay, stronger on the left */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#139EAD]/90 via-[#1b7fa8]/75 to-[#1e5f9a]/55" />

      <div className="mx-auto grid max-w-[1684px] items-center gap-10 px-5 py-14 md:px-12 md:py-20 lg:min-h-[780px] lg:grid-cols-2 lg:gap-16 lg:py-28">
        {/* Left content */}
        <div className="max-w-[560px] lg:pl-[4vw]">
          <h2 className="font-[family-name:var(--font-display)] text-4xl font-normal uppercase leading-[1.05] text-white md:text-5xl lg:text-[64px]">
            Get in touch
          </h2>

          <p className="mt-6 text-base leading-7 text-white md:text-lg md:leading-8 xl:text-xl xl:leading-9">
            For any inquiries or to explore your vision further, we invite you
            to contact our professional team using the details provided below.
          </p>

          <a
            href="#contact-form"
            className="group mt-8 inline-flex items-center gap-4 rounded-full bg-white py-1.5 pl-6 pr-1.5 text-sm text-[#111827] transition hover:bg-white/90"
          >
            Get started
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
          </a>
        </div>

        {/* Form card */}
        <div className="flex lg:justify-end lg:pr-[4vw]">
          <form
            id="contact-form"
            onSubmit={handleSubmit}
            className="w-full max-w-[560px] space-y-5 rounded-[4px] border border-white/30 bg-white/25 p-6 shadow-xl backdrop-blur-md md:p-8"
          >
            <Field label="Name" required>
              <input
                type="text"
                name="name"
                required
                placeholder="John Smith"
                className={inputClass}
              />
            </Field>

            <Field label="Email" required>
              <input
                type="email"
                name="email"
                required
                placeholder="johnsmith@gmail.com"
                className={inputClass}
              />
            </Field>

            <Field label="Phone Number">
              <input
                type="tel"
                name="phone"
                placeholder="+44789 123456"
                className={inputClass}
              />
            </Field>

            <Field label="Message" required>
              <textarea
                name="message"
                required
                rows={4}
                placeholder="Hello, I'd like to enquire about..."
                className={`${inputClass} resize-none`}
              />
            </Field>

            <button
              type="submit"
              disabled={status === "sending"}
              className="w-full rounded-[4px] bg-[#139EAD] px-4 py-3.5 text-sm font-medium text-white transition hover:bg-[#0f8795] disabled:opacity-60"
            >
              {status === "sending" ? "Sending..." : "Send message"}
            </button>

            {status === "sent" && (
              <p className="text-sm text-white">
                Thank you! Your message has been sent.
              </p>
            )}
            {status === "error" && (
              <p className="text-sm text-[#ffd1d8]">
                Something went wrong. Please try again.
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}