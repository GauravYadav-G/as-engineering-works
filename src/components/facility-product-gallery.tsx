"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

import { IconArrowUpRight, IconChevronLeft, IconChevronRight, IconClose } from "@/components/icons";

const facilityProducts = [
  { file: "bowl-of-puffed-snacks", label: "Golden puffed snacks" },
  { file: "flower-shaped-snacks", label: "Flower-shaped snacks" },
  { file: "seasoned-snack-rings", label: "Seasoned snack rings" },
  { file: "snack-sample-jars", label: "Snack samples in display jars" },
  { file: "assorted-snack-shapes", label: "Assorted snack shapes", featured: true },
  { file: "shell-shaped-snacks", label: "Shell-shaped snacks" },
  { file: "puffed-snack-pieces", label: "Puffed snack pieces", featured: true },
  { file: "puffed-snack-sticks", label: "Packaged puffed snack sticks" },
  { file: "snack-rings-close-up", label: "Orange snack rings in close-up", featured: true },
  { file: "puff-samples", label: "Yellow puff samples on a table" },
  { file: "round-snack-samples", label: "Round snack samples", featured: true },
  { file: "assorted-snack-pellets", label: "Assorted snack pellets" },
];

const photoPath = (file: string) => `/images/facility-products/${file}.webp`;
const viewerButton = "grid size-10 shrink-0 cursor-pointer place-items-center rounded-full border border-white/25 text-white hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brasslight";

export function FacilityProductGallery({ featured = false }: { featured?: boolean }) {
  const products = featured ? facilityProducts.filter((product) => product.featured) : facilityProducts;
  const [selected, setSelected] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const activePhoto = selected === null ? null : products[selected];

  useEffect(() => {
    const dialog = dialogRef.current;
    if (selected !== null && dialog && !dialog.open) dialog.showModal();
  }, [selected]);

  function movePhoto(direction: number) {
    setSelected((index) => index === null ? null : (index + direction + products.length) % products.length);
  }

  return (
    <>
      <ul className={`mt-8 grid grid-cols-2 gap-3 sm:gap-5 ${featured ? "w-full" : "sm:grid-cols-3 lg:grid-cols-4"}`}>
        {products.map(({ file, label }, index) => (
          <li key={file}>
            <button
              type="button"
              aria-haspopup="dialog"
              aria-label={`View ${label.toLowerCase()}`}
              onClick={() => setSelected(index)}
              className="group flex h-full w-full cursor-pointer flex-col overflow-hidden rounded-2xl border border-forest/10 bg-white text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-moss"
            >
              <span className={`relative block aspect-square w-full overflow-hidden bg-sand ${featured ? "sm:aspect-[3/2]" : "sm:aspect-[4/3]"}`}>
                <Image
                  src={photoPath(file)}
                  alt=""
                  fill
                  sizes={featured ? "(min-width: 1280px) 576px, 48vw" : "(min-width: 1280px) 280px, (min-width: 1024px) 24vw, (min-width: 640px) 31vw, 47vw"}
                  className="object-cover transition-transform duration-300 motion-safe:group-hover:scale-105"
                />
                <span className="absolute right-2.5 bottom-2.5 grid size-8 place-items-center rounded-full bg-forest/85 text-white transition-colors group-hover:bg-forest">
                  <IconArrowUpRight aria-hidden="true" className="size-4" />
                </span>
              </span>
              <span className="block px-3 py-3 text-sm font-semibold leading-snug text-forest sm:px-4 sm:py-3.5">{label}</span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        aria-labelledby="facility-product-title"
        onClose={() => setSelected(null)}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            event.preventDefault();
            movePhoto(event.key === "ArrowLeft" ? -1 : 1);
          }
        }}
        className="m-auto max-h-[calc(100dvh-1rem)] w-[calc(100%-1rem)] max-w-5xl overflow-y-auto rounded-2xl border border-white/15 bg-[#111613] text-white shadow-2xl backdrop:bg-black/80 sm:w-[calc(100%-3rem)]"
      >
        {activePhoto && (
          <>
            <div className="flex items-center justify-between gap-4 px-4 py-3 sm:px-6">
              <h3 id="facility-product-title" className="text-base font-semibold sm:text-lg">{activePhoto.label}</h3>
              <button type="button" aria-label="Close photo" className={viewerButton} onClick={() => dialogRef.current?.close()}>
                <IconClose aria-hidden="true" className="size-5" />
              </button>
            </div>
            <div className="relative h-[min(68dvh,720px)] bg-black">
              <Image src={photoPath(activePhoto.file)} alt={activePhoto.label} fill sizes="(min-width: 1050px) 1024px, 96vw" className="object-contain" />
            </div>
            <div className="flex items-center justify-between gap-4 px-4 py-3 sm:px-6">
              <button type="button" aria-label="Previous photo" className={viewerButton} onClick={() => movePhoto(-1)}>
                <IconChevronLeft aria-hidden="true" className="size-5" />
              </button>
              <span aria-live="polite" className="text-sm text-white/75">{(selected ?? 0) + 1} of {products.length}</span>
              <button type="button" aria-label="Next photo" className={viewerButton} onClick={() => movePhoto(1)}>
                <IconChevronRight aria-hidden="true" className="size-5" />
              </button>
            </div>
          </>
        )}
      </dialog>
    </>
  );
}
