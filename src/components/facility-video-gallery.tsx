"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";

import { IconChevronLeft, IconChevronRight, IconClose } from "@/components/icons";

const mediaPath = "/videos/facility";
const posterPath = (id: string) => `${mediaPath}/clip-${id}-poster.webp`;

const machineClips: Clip[] = [
  { id: "09", title: "Inside the production line", duration: "1:36" },
  { id: "13", title: "Snack strands coming out of the extruder", duration: "2:37" },
  { id: "12", title: "Ring-shaped snacks in close-up", duration: "0:24" },
  { id: "14", title: "Round snacks at the machine outlet", duration: "0:27" },
  { id: "10", title: "Puffed snacks in close-up", duration: "0:21", landscape: true },
  { id: "08", title: "Conveyor and drive assembly", duration: "3:32" },
  { id: "06", title: "Product moving through the line", duration: "2:21" },
  { id: "07", title: "Product in the rotating pan", duration: "0:58" },
  { id: "02", title: "Batch processing in the pan", duration: "2:24" },
  { id: "03", title: "Batch handling at the machine", duration: "2:00" },
];

type Clip = { id: string; title: string; duration: string; landscape?: boolean };

function useVisibility<T extends HTMLElement>(enabled: boolean) {
  const ref = useRef<T>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!enabled || !element) return;

    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.intersectionRatio >= 0.55),
      { threshold: 0.55 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [enabled]);

  return { ref, visible: enabled && visible };
}

function moveGallery(gallery: HTMLDivElement, direction: number, behavior: ScrollBehavior) {
  const [first, second] = Array.from(gallery.children);
  if (!(first instanceof HTMLElement) || !(second instanceof HTMLElement)) return;

  const end = gallery.scrollWidth - gallery.clientWidth;
  const step = second.offsetLeft - first.offsetLeft;
  const atEnd = gallery.scrollLeft >= end - 2;
  const atStart = gallery.scrollLeft <= 2;
  const target =
    direction > 0 && atEnd ? 0 :
    direction < 0 && atStart ? end :
    gallery.scrollLeft + direction * step;

  gallery.scrollTo({ left: target, behavior });
}

function PlayIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className="size-4">
      <path d="M8 5.5v13a.5.5 0 0 0 .77.42l10-6.5a.5.5 0 0 0 0-.84l-10-6.5a.5.5 0 0 0-.77.42Z" />
    </svg>
  );
}

function ClipCardMedia({ clip, play }: { clip: Clip; play: boolean }) {
  const poster = posterPath(clip.id);
  const { ref, visible } = useVisibility<HTMLSpanElement>(play);
  const [hasPlayed, setHasPlayed] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (visible) {
      void video.play().catch(() => {});
    } else {
      video.pause();
    }
  }, [visible]);

  return (
    <span ref={ref} className="relative isolate block aspect-[4/5] w-full overflow-hidden bg-[#171b18]">
      <Image
        src={poster}
        alt=""
        fill
        sizes="(min-width: 1024px) 28vw, (min-width: 640px) 40vw, 70vw"
        className="object-cover"
      />
      <video
        ref={videoRef}
        aria-hidden="true"
        tabIndex={-1}
        src={visible || hasPlayed ? `${mediaPath}/clip-${clip.id}.mp4` : undefined}
        onPlaying={() => setHasPlayed(true)}
        preload="none"
        muted
        loop
        playsInline
        className={`pointer-events-none absolute inset-0 size-full object-cover ${hasPlayed ? "" : "opacity-0"}`}
      />
      <span className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/90 to-transparent" />
      <span className="absolute top-3 left-3 grid size-9 place-items-center rounded-full bg-white text-forest transition-colors group-hover:bg-brasslight">
        <PlayIcon />
      </span>
      <span className="absolute inset-x-0 bottom-0 p-4 text-base font-semibold leading-snug text-white">
        {clip.title}
      </span>
    </span>
  );
}

export function FacilityVideoGallery() {
  const [selected, setSelected] = useState<Clip | null>(null);
  const [motion, setMotion] = useState(false);
  const [firstClip, setFirstClip] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const resumeScrollAt = useRef(0);
  const playCards = motion && selected === null;
  const { ref: galleryRef, visible: galleryVisible } = useVisibility<HTMLDivElement>(playCards);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    function syncPreference() {
      setMotion(!preference.matches);
    }
    syncPreference();
    preference.addEventListener("change", syncPreference);
    return () => preference.removeEventListener("change", syncPreference);
  }, []);

  useEffect(() => {
    const gallery = galleryRef.current;
    if (!galleryVisible || !gallery) return;

    const hover = window.matchMedia("(hover: hover)");
    let previousFrame = performance.now();
    let remainder = 0;
    let frame: number;

    const advance = (now: number) => {
      const elapsed = Math.min(now - previousFrame, 50);
      previousFrame = now;
      const hovered = hover.matches && gallery.matches(":hover");
      if (!document.hidden && !hovered && now >= resumeScrollAt.current && !gallery.contains(document.activeElement)) {
        const distance = remainder + (elapsed * 32) / 1000;
        const pixels = Math.floor(distance);
        remainder = distance - pixels;

        if (pixels > 0) {
          const first = gallery.children[0] as HTMLElement;
          const second = gallery.children[1] as HTMLElement;
          const step = second.offsetLeft - first.offsetLeft;
          const next = gallery.scrollLeft + pixels;

          if (step > 0 && next >= step) {
            // Recycle the card that just left the viewport and keep the others in place.
            flushSync(() => setFirstClip((index) => (index + 1) % machineClips.length));
            gallery.scrollLeft = next - step;
          } else {
            gallery.scrollLeft = next;
          }
        }
      }
      frame = requestAnimationFrame(advance);
    };

    frame = requestAnimationFrame(advance);
    return () => cancelAnimationFrame(frame);
  }, [galleryRef, galleryVisible]);

  useEffect(() => {
    const playerDialog = dialog.current;
    if (!selected || !playerDialog || playerDialog.open) return;
    playerDialog.showModal();
  }, [selected]);

  function renderCard(clip: Clip) {
    return (
      <button
        key={clip.id}
        type="button"
        aria-label={`Watch ${clip.title}, ${clip.duration}`}
        aria-haspopup="dialog"
        onClick={() => setSelected(clip)}
        className="group flex shrink-0 basis-[76%] cursor-pointer flex-col overflow-hidden rounded-2xl border border-white/15 bg-white text-left text-forest transition-colors hover:border-white/60 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brasslight sm:basis-[43%] lg:basis-[30%]"
      >
        <ClipCardMedia clip={clip} play={playCards} />
      </button>
    );
  }

  function navigateGallery(direction: number) {
    const gallery = galleryRef.current;
    resumeScrollAt.current = performance.now() + 2200;
    if (gallery) moveGallery(gallery, direction, motion ? "smooth" : "instant");
  }

  const arrowClass = "grid size-10 shrink-0 cursor-pointer place-items-center rounded-full border border-white/25 text-white hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brasslight";

  return (
    <>
      <div className="mt-6">
        <div className="relative mb-4 flex items-center justify-end">
          <button
            type="button"
            onClick={() => setMotion(!motion)}
            className="sr-only focus:not-sr-only focus:absolute focus:top-0 focus:left-0 focus:z-10 focus:cursor-pointer focus:rounded-full focus:bg-[#17221d] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white focus:outline-2 focus:outline-brasslight"
          >
            {motion ? "Pause motion" : "Play motion"}
          </button>
          <div className="flex shrink-0 gap-2">
            <button type="button" aria-label="Previous video cards" aria-controls="production-video-grid" onClick={() => navigateGallery(-1)} className={arrowClass}>
              <IconChevronLeft aria-hidden="true" className="size-5" />
            </button>
            <button type="button" aria-label="Next video cards" aria-controls="production-video-grid" onClick={() => navigateGallery(1)} className={arrowClass}>
              <IconChevronRight aria-hidden="true" className="size-5" />
            </button>
          </div>
        </div>
        <div
          id="production-video-grid"
          ref={galleryRef}
          role="region"
          aria-label="Production videos"
          onPointerDown={() => { resumeScrollAt.current = performance.now() + 3000; }}
          className="relative flex gap-3 overflow-x-auto [overflow-anchor:none] [scrollbar-width:none] sm:gap-4"
        >
          {[...machineClips.slice(firstClip), ...machineClips.slice(0, firstClip)].map(renderCard)}
        </div>
      </div>

      <dialog
        ref={dialog}
        aria-labelledby="facility-video-title"
        onClose={() => setSelected(null)}
        className={`m-auto max-h-[calc(100dvh-1rem)] overflow-y-auto rounded-2xl border border-white/15 bg-[#111613] text-white shadow-2xl backdrop:bg-black/80 ${selected?.landscape ? "w-[calc(100%-1rem)] max-w-4xl" : "w-[min(calc(100%-1rem),45dvh,416px)]"}`}
      >
        {selected && (
          <>
            <div className="flex items-center justify-between gap-4 px-4 py-3 sm:px-6">
              <h2 id="facility-video-title" className="text-base font-semibold sm:text-lg">{selected.title}</h2>
              <button
                type="button"
                aria-label="Close video"
                onClick={() => dialog.current?.close()}
                className="grid size-10 shrink-0 cursor-pointer place-items-center rounded-full bg-white/10 hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-brasslight"
              >
                <IconClose aria-hidden="true" className="size-5" />
              </button>
            </div>
            <video
              key={selected.id}
              aria-label={selected.title}
              src={`${mediaPath}/clip-${selected.id}.mp4`}
              poster={posterPath(selected.id)}
              controls
              autoPlay
              playsInline
              preload="metadata"
              className={`block max-h-[calc(100dvh-5rem)] w-full bg-black object-contain ${selected.landscape ? "aspect-video" : "aspect-[9/16]"}`}
            >
              Your browser does not support embedded video. <a href={`${mediaPath}/clip-${selected.id}.mp4`}>Open the video file</a>.
            </video>
          </>
        )}
      </dialog>
    </>
  );
}
