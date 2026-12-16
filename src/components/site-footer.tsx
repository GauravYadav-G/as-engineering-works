import Link from "next/link";

import { solutions } from "@/data/solutions";
import { site } from "@/lib/site";
import { IconArrowRight, IconArrowUpRight, IconMail, IconMapPin, IconPhone } from "@/components/icons";

type FooterCategory = { slug: string; name: string };

export function SiteFooter({ categories }: { categories: FooterCategory[] }) {
  return (
    <footer className="border-t border-white/[0.06] bg-[#0d1012] text-white">
      <div className="wrap grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.35fr_1fr_1fr_1.1fr] lg:gap-14 lg:py-24">
        <div>
          <Link href="/" className="flex w-fit items-center gap-3.5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/real/as-logo.png"
              alt="A.S. Engineering Works logo"
              className="h-13 w-13 rounded-xl bg-white object-contain p-1.5 sm:h-16 sm:w-16"
            />
            <span className="leading-none">
              <strong className="block text-[17px] font-bold tracking-[-0.02em] text-white sm:text-[19px]">
                A.S. Engineering Works
              </strong>
              <small className="mt-1.5 block font-mono text-[10.5px] font-medium tracking-[0.14em] text-white/55 uppercase sm:text-[11.5px]">
                Est. 1987 · Noida, India
              </small>
            </span>
          </Link>
          <p className="mt-6 max-w-[320px] text-[15px] leading-[1.8] text-white/65">
            Food processing machines, extruders, industrial dryers and flavouring systems manufactured in Noida, India.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            <span className="rounded-full border border-white/12 px-3.5 py-1.5 font-mono text-[11px] text-white/65">
              GST 09AHNPK3689D1ZX
            </span>
            <span className="rounded-full border border-white/12 px-3.5 py-1.5 font-mono text-[11px] text-white/65">
              IEC 0504026763
            </span>
          </div>

          <div className="mt-5 flex items-center gap-2" aria-label="Social links">
            <a
              href="https://www.youtube.com/@asenggworks"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="A.S. Engineering Works on YouTube"
              className="grid h-9 w-9 place-items-center rounded-full border border-white/15 bg-white/[0.06] transition hover:border-white/35 hover:bg-white/[0.12]"
            >
              <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4">
                <path
                  fill="#FF0000"
                  d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31.3 31.3 0 0 0 0 12a31.3 31.3 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31.3 31.3 0 0 0 24 12a31.3 31.3 0 0 0-.5-5.8Z"
                />
                <path fill="#FFFFFF" d="M9.6 15.6V8.4l6.3 3.6-6.3 3.6Z" />
              </svg>
            </a>
            <a
              href="#"
              aria-label="A.S. Engineering Works on Instagram"
              className="grid h-9 w-9 place-items-center rounded-full border border-white/15 bg-white/[0.06] text-white/80 transition hover:border-white/35 hover:bg-white/[0.12] hover:text-white"
            >
              <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37Z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
            </a>
            <a
              href="#"
              aria-label="A.S. Engineering Works on LinkedIn"
              className="grid h-9 w-9 place-items-center rounded-full border border-white/15 bg-white/[0.06] text-white/80 transition hover:border-white/35 hover:bg-white/[0.12] hover:text-white"
            >
              <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14Zm-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75ZM6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68Zm1.39 9.94v-8.37H5.5v8.37h2.77Z" />
              </svg>
            </a>
            <a
              href={site.contact.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat on WhatsApp"
              className="grid h-9 w-9 place-items-center rounded-full border border-white/15 bg-white/[0.06] text-white/80 transition hover:border-white/35 hover:bg-white/[0.12] hover:text-white"
            >
              <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
                <path d="M12.04 2a9.9 9.9 0 0 0-8.43 15.1L2 22l5.05-1.58A9.92 9.92 0 1 0 12.04 2Zm5.78 13.97c-.24.68-1.41 1.3-1.95 1.38-.52.08-1.18.11-1.9-.12-.44-.14-1-.33-1.72-.64-3.03-1.31-5-4.38-5.15-4.58-.15-.2-1.23-1.64-1.23-3.13s.78-2.22 1.06-2.52c.28-.3.6-.38.8-.38h.58c.19 0 .44-.07.68.52.25.6.85 2.08.93 2.23.07.15.12.33.02.53-.1.2-.15.33-.3.5-.15.18-.32.4-.45.54-.15.15-.3.31-.13.61.18.3.78 1.29 1.68 2.09 1.15 1.02 2.12 1.34 2.42 1.49.3.15.48.13.66-.07.18-.2.75-.88.95-1.18.2-.3.4-.25.68-.15.28.1 1.76.83 2.06.98.3.15.5.22.58.35.07.12.07.72-.17 1.4Z" />
              </svg>
            </a>
            <a
              href={site.contact.emailHref}
              aria-label="Email A.S. Engineering Works"
              className="grid h-9 w-9 place-items-center rounded-full border border-white/15 bg-white/[0.06] text-white/80 transition hover:border-white/35 hover:bg-white/[0.12] hover:text-white"
            >
              <IconMail className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div>
          <h2 className="eyebrow text-white/45">Solutions</h2>
          <ul className="mt-5 space-y-3">
            {solutions.slice(0, 7).map((solution) => (
              <li key={solution.slug}>
                <Link
                  href={`/solutions/${solution.slug}`}
                  className="text-[14.5px] text-white/70 transition hover:text-white"
                >
                  {solution.name}
                </Link>
              </li>
            ))}
            <li className="pt-1.5">
              <Link
                href="/solutions"
                className="inline-flex items-center gap-1.5 text-[14px] font-medium text-brasslight transition hover:text-white"
              >
                All processing lines <IconArrowRight className="h-3.5 w-3.5" />
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="eyebrow text-white/45">Machines &amp; company</h2>
          <ul className="mt-5 space-y-3">
            {categories.slice(0, 6).map((category) => (
              <li key={category.slug}>
                <Link
                  href={`/products?category=${category.slug}`}
                  className="text-[14.5px] text-white/70 transition hover:text-white"
                >
                  {category.name}
                </Link>
              </li>
            ))}
            <li className="pt-1.5">
              <Link
                href="/products"
                className="inline-flex items-center gap-1.5 text-[14px] font-medium text-brasslight transition hover:text-white"
              >
                Full catalogue <IconArrowRight className="h-3.5 w-3.5" />
              </Link>
            </li>
          </ul>
          <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 border-t border-white/10 pt-5 text-[14px] text-white/60">
            <Link href="/about" className="transition hover:text-white">About us</Link>
            <Link href="/infrastructure" className="transition hover:text-white">Facility</Link>
            <Link href="/clients" className="transition hover:text-white">Clients</Link>
          </div>
        </div>

        <div>
          <h2 className="eyebrow text-white/45">Contact</h2>
          <div className="mt-5 space-y-3.5 text-[14.5px] text-white/70">
            <div className="flex items-start gap-2.5">
              <IconMapPin className="mt-1 h-4 w-4 shrink-0 text-white/40" />
              <span>
                {site.contact.address.lines.map((line) => (
                  <span key={line} className="block leading-[1.6]">
                    {line}
                  </span>
                ))}
              </span>
            </div>
            <a href={site.contact.phoneHref} className="flex items-center gap-2.5 transition hover:text-white">
              <IconPhone className="h-4 w-4 shrink-0 text-white/40" />
              {site.contact.phone}
            </a>
            <a href={site.contact.secondaryPhoneHref} className="flex items-center gap-2.5 transition hover:text-white">
              <IconPhone className="h-4 w-4 shrink-0 text-white/40" />
              {site.contact.secondaryPhone}
            </a>
            <a
              href={site.contact.emailHref}
              className="flex items-center gap-2.5 break-all transition hover:text-white"
            >
              <IconMail className="h-4 w-4 shrink-0 text-white/40" />
              {site.contact.email}
            </a>
          </div>
          <Link href="/contact" className="btn btn-ghost-light mt-6 w-full justify-between px-5 py-3 text-[14px]">
            Send a requirement <IconArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>

      <div className="border-t border-white/[0.08] pb-16 lg:pb-0">
        <div className="wrap flex flex-col items-start justify-between gap-3 py-6 text-[12.5px] text-white/45 sm:flex-row sm:items-center">
          <p className="leading-relaxed">
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <p className="leading-relaxed">
            Designed and developed by{" "}
            <a
              href="https://www.arkatechnovation.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-white/75 transition hover:text-white underline underline-offset-4 decoration-white/30 hover:decoration-white"
            >
              Arka Technovation Private Limited
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
