"use client";

import { Reveal } from "@/components/reveal";
import {
  IconCheck,
  IconFactory,
  IconShield,
  IconStar,
} from "@/components/icons";

const leadershipHighlights = [
  {
    icon: IconStar,
    iconColor: "text-moss",
    title: "42+ Years Legacy",
    detail: "Founded firm in 1984 in Noida",
  },
  {
    icon: IconShield,
    iconColor: "text-moss",
    title: "Saifi Award Winner",
    detail: "Excellence in food machinery",
  },
  {
    icon: IconFactory,
    iconColor: "text-sage",
    title: "50,000+ Deliveries",
    detail: "Across India & global markets",
  },
  {
    icon: IconCheck,
    iconColor: "text-moss",
    title: "Export Pioneer",
    detail: "IEC 0504026763 · Sri Lanka & Gulf",
  },
];

const leaders = [
  {
    name: "Mr. Akhtar Ali",
    role: "Founder & Director",
    quote:
      "Every machine we build reflects our commitment to quality, innovation, and customer success.",
    image: "/images/owner/leader-akhtar-portrait.webp",
    width: 1024,
    height: 952,
    alt: "Mr. Akhtar Ali, Founder and Director of A.S. Engineering Works",
    staggered: false,
  },
  {
    name: "Mr. Imran Ali",
    role: "Chief Executive Officer",
    quote:
      "Innovation drives our progress, and quality defines every solution we deliver.",
    image: "/images/owner/leader-imran-portrait.webp",
    width: 941,
    height: 1024,
    alt: "Mr. Imran Ali, Chief Executive Officer of A.S. Engineering Works",
    staggered: true,
  },
];

function QuoteMark({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 64 48"
      className={className}
      fill="currentColor"
    >
      <path d="M14.8 48C6.6 48 0 41.6 0 33.4c0-9.6 6.4-20.4 17.6-29.8L22.8 9c-6 5.2-9 10.6-9.8 15.6 1-.2 2-.4 3-.4 6.8 0 12.2 5.4 12.2 12.2C28.2 42.8 22.2 48 14.8 48Zm35.6 0C42.2 48 35.6 41.6 35.6 33.4c0-9.6 6.4-20.4 17.6-29.8L58.4 9c-6 5.2-9 10.6-9.8 15.6 1-.2 2-.4 3-.4 6.8 0 12.2 5.4 12.2 12.2C63.8 42.8 57.8 48 50.4 48Z" />
    </svg>
  );
}

export function FounderSpotlight() {
  return (
    <section id="leaders" className="border-t border-forest/[0.06] bg-white py-20 md:py-28">
      <div className="wrap grid items-start gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        {/* Left column: Editorial narrative & company ethos */}
        <Reveal>
          <p className="eyebrow text-sage">Our leaders</p>
          <h2 className="display mt-3.5 text-[clamp(2.1rem,3.8vw,3.15rem)] text-forest">
            Leadership built on <span className="text-moss">engineering trust.</span>
          </h2>
          <div className="mt-4 h-px w-16 bg-moss/45" />

          <div className="prose-machine mt-6 space-y-4">
            <p>
              At A.S. Engineering Works, our journey has always been guided by innovation, trust,
              and a passion for engineering. With decades of experience in food processing
              machinery, our founders continue to lead the company with a clear vision — delivering
              reliable, customized solutions that help businesses grow with confidence.
            </p>
          </div>

          <div className="mt-9 border-t border-forest/[0.08] pt-7">
            <p className="eyebrow text-moss">Built on trust · Driven by purpose</p>
            <p className="mt-3 text-[15.5px] leading-[1.8] text-forest/75">
              For more than four decades, A.S. Engineering Works has been helping food
              manufacturers with reliable, high-performance machinery. Our commitment to quality,
              innovation, and customer satisfaction continues to drive everything we do.
            </p>
          </div>

          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {leadershipHighlights.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="flex items-start gap-2.5 rounded-xl border border-forest/[0.07] bg-bone px-4 py-3.5"
                >
                  <Icon className={`mt-0.5 h-4.5 w-4.5 shrink-0 ${item.iconColor}`} />
                  <div>
                    <p className="text-[13.5px] font-semibold text-forest">{item.title}</p>
                    <p className="text-[12px] text-sage">{item.detail}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>

        {/* Right column: Staggered dual-leader cards matching layout structure in website theme */}
        <div className="grid items-start gap-8 sm:grid-cols-2 sm:gap-6 lg:gap-8">
          {leaders.map((leader, idx) => (
            <Reveal
              key={leader.name}
              delay={idx * 110}
              className="flex flex-col items-center"
            >
              {leader.staggered && (
                <QuoteMark className="my-5 hidden h-20 w-24 rotate-180 text-moss sm:my-7 sm:block" />
              )}

              <article className="w-full max-w-[360px] transition-transform duration-300 hover:-translate-y-1 sm:max-w-none">
                {/* Portrait with soft rounded top & curved white sweep divider */}
                <div className="relative overflow-hidden rounded-t-2xl bg-sand shadow-[0_8px_28px_-12px_rgba(17,20,22,0.14)]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={leader.image}
                    alt={leader.alt}
                    loading="lazy"
                    width={leader.width}
                    height={leader.height}
                    className="aspect-square w-full object-cover object-[center_12%]"
                  />

                  {/* Curved white cutout + matching crisp 1px hairline border */}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 400 100"
                    preserveAspectRatio="none"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-20 w-full sm:h-24"
                  >
                    {/* White fill masking the bottom-right curve of portrait */}
                    <path
                      d="M0,90 L88,90 C228,90 338,56 400,2 L400,100 L0,100 Z"
                      fill="#ffffff"
                    />
                    {/* Crisp 1px curved border connecting seamlessly to card sides */}
                    <path
                      d="M0.5,100 L0.5,96 L88,96 C230,96 340,62 399.5,8 L399.5,100"
                      fill="none"
                      stroke="#111416"
                      strokeOpacity="0.16"
                      strokeWidth="1"
                      vectorEffect="non-scaling-stroke"
                    />
                  </svg>
                </div>

                {/* Card quote & identity body */}
                <div className="rounded-b-2xl border-x border-b border-forest/[0.16] bg-white px-6 pt-1 pb-6 shadow-2xs sm:px-7 sm:pb-7">
                  <QuoteMark className="h-5 w-6 text-moss" />
                  <blockquote className="mt-3 text-[14.5px] leading-[1.7] text-forest/85 sm:text-[15px]">
                    {leader.quote}
                  </blockquote>
                  <div className="mt-4 h-[2px] w-11 rounded-full bg-moss" />
                  <h3 className="mt-3 text-[14.5px] font-semibold tracking-[0.02em] text-forest uppercase">
                    {leader.name}
                  </h3>
                  <p className="mt-0.5 text-[12.5px] font-medium text-moss">
                    {leader.role}
                  </p>
                </div>
              </article>

              {!leader.staggered && (
                <QuoteMark className="mt-8 hidden h-20 w-24 text-moss sm:mt-10 sm:block" />
              )}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
