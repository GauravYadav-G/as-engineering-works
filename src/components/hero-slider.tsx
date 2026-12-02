"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";

import { IconChevronLeft, IconChevronRight } from "@/components/icons";

const slides = [
  {
    title: "Puff Snack Extrusion System",
    image: "/images/hero_slider/as1.webp",
    width: 1839,
    height: 855,
    href: "/solutions/corn-puffs",
  },
  {
    title: "Soya Badi, Nuggets and Chunks Extruder",
    image: "/images/hero_slider/as2.webp",
    width: 1816,
    height: 866,
    href: "/solutions/soya-nuggets",
  },
  {
    title: "Rotary Head Kurkure Extruder",
    image: "/images/hero_slider/as3.webp",
    width: 1839,
    height: 855,
    href: "/solutions/kurkure-corn-sticks",
  },
  {
    title: "Pasta Extruder",
    image: "/images/hero_slider/as4.webp",
    width: 1817,
    height: 866,
    href: "/solutions/pasta-macaroni",
  },
  {
    title: "Pregel Starch Extruder",
    image: "/images/hero_slider/as5.webp",
    width: 1839,
    height: 855,
    href: "/products/pregel-starch-extruder",
  },
] as const;

const DURATION = 7500;
const useGreenHeroTheme = false;

export function HeroSlider() {
  const [active, setActive] = useState(0);
  const [seen, setSeen] = useState<number[]>([0, 1]);
  const [paused, setPaused] = useState(false);
  const regionRef = useRef<HTMLElement>(null);
  const touchStartX = useRef(0);

  const show = useCallback((index: number) => {
    setSeen((current) => {
      const next = (index + 1) % slides.length;
      return Array.from(new Set([...current, index, next]));
    });
    setActive(index);
  }, []);

  const prev = useCallback(() => {
    show((active - 1 + slides.length) % slides.length);
  }, [active, show]);

  const next = useCallback(() => {
    show((active + 1) % slides.length);
  }, [active, show]);

  /* Touch swipe for mobile */
  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  }, []);

  const handleTouchEnd = useCallback(
    (e: React.TouchEvent) => {
      const diff = touchStartX.current - e.changedTouches[0].clientX;
      if (Math.abs(diff) > 50) {
        if (diff > 0) next();
        else prev();
      }
    },
    [next, prev],
  );

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setTimeout(() => show((active + 1) % slides.length), DURATION);
    return () => window.clearTimeout(timer);
  }, [active, paused, show]);

  return (
    <section
      ref={regionRef}
      aria-label="Featured processing solutions"
      aria-roledescription="carousel"
      className="relative isolate w-full aspect-[1839/855] overflow-hidden bg-[#0c0f11] text-white lg:max-h-[clamp(42vw,80svh,45vw)] lg:[@media(max-aspect-ratio:5/3)]:max-h-[42.9vw]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(event) => {
        if (!regionRef.current?.contains(event.relatedTarget as Node | null)) setPaused(false);
      }}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {useGreenHeroTheme && (
        <svg aria-hidden="true" width="0" height="0" className="absolute">
          <defs>
            <filter id="hero-green-duotone" colorInterpolationFilters="sRGB">
              <feColorMatrix type="saturate" values="0" />
              <feComponentTransfer>
                <feFuncR type="table" tableValues="0.015 0.045 0.10 0.69 1" />
                <feFuncG type="table" tableValues="0.095 0.24 0.48 0.86 1" />
                <feFuncB type="table" tableValues="0.065 0.16 0.31 0.75 1" />
              </feComponentTransfer>
            </filter>
          </defs>
        </svg>
      )}
      {slides.map((item, index) =>
        seen.includes(index) ? (
          <Link
            key={item.image}
            href={item.href}
            aria-label={item.title}
            tabIndex={index === active ? 0 : -1}
            className={`absolute inset-0 block h-full w-full ${
              index === active ? "opacity-100 z-10 pointer-events-auto" : "opacity-0 pointer-events-none"
            }`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={item.image}
              alt={item.title}
              width={item.width}
              height={item.height}
              fetchPriority={index === 0 ? "high" : "auto"}
              style={useGreenHeroTheme ? { filter: "url(#hero-green-duotone)" } : undefined}
              className="h-full w-full object-cover object-bottom"
            />
          </Link>
        ) : null,
      )}

      {/* Transparent slide controls */}
      <button
        type="button"
        onClick={prev}
        aria-label="Previous slide"
        className="hidden sm:grid absolute left-6 lg:left-8 top-1/2 -translate-y-1/2 z-20 sm:h-12 sm:w-12 place-items-center rounded-full bg-transparent text-white drop-shadow-[0_1px_3px_rgba(0,0,0,0.9)] focus-visible:outline-2 focus-visible:outline-white"
      >
        <IconChevronLeft className="h-5 w-5 sm:h-6 sm:w-6" />
      </button>

      <button
        type="button"
        onClick={next}
        aria-label="Next slide"
        className="hidden sm:grid absolute right-6 lg:right-8 top-1/2 -translate-y-1/2 z-20 sm:h-12 sm:w-12 place-items-center rounded-full bg-transparent text-white drop-shadow-[0_1px_3px_rgba(0,0,0,0.9)] focus-visible:outline-2 focus-visible:outline-white"
      >
        <IconChevronRight className="h-5 w-5 sm:h-6 sm:w-6" />
      </button>
    </section>
  );
}
