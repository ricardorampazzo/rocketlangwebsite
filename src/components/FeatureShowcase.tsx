"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { FeatureCard, MediaImage } from "@/types/content";

const CARD_SIZES = "(min-width: 768px) 50vw, 100vw";

/**
 * A screenshot that opens enlarged in a native <dialog> when clicked. The dialog closes with
 * Esc (built into <dialog>), with the close button, or by clicking outside the image.
 */
export function ZoomableScreenshot({
  image,
  sizes = CARD_SIZES,
  className = "",
}: {
  image: MediaImage;
  sizes?: string;
  className?: string;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  function show() {
    setOpen(true);
    dialogRef.current?.showModal();
  }

  function close() {
    dialogRef.current?.close();
  }

  return (
    <>
      <button
        type="button"
        onClick={show}
        aria-haspopup="dialog"
        aria-label={`Enlarge screenshot: ${image.alt}`}
        className={`group relative block w-full cursor-zoom-in overflow-hidden ${className}`}
      >
        <Image
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          sizes={sizes}
          loading="lazy"
          className="block h-auto w-full"
        />
        <span
          aria-hidden="true"
          className="absolute bottom-2 right-2 rounded-md bg-slate-950/70 px-2 py-1 text-xs font-semibold text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
        >
          Enlarge
        </span>
      </button>
      <dialog
        ref={dialogRef}
        aria-label={image.alt}
        onClose={() => setOpen(false)}
        onClick={(event) => {
          // A click on the backdrop targets the <dialog> element itself.
          if (event.target === event.currentTarget) {
            close();
          }
        }}
        className="m-auto max-h-[92vh] w-[min(1040px,94vw)] max-w-none overflow-visible bg-transparent p-0 backdrop:bg-slate-950/80"
      >
        {open ? (
          <div className="grid gap-2">
            <div className="flex justify-end">
              <button
                type="button"
                onClick={close}
                autoFocus
                className="rounded-md bg-white px-3 py-2 text-sm font-semibold text-slate-900 shadow hover:bg-slate-100"
              >
                Close
              </button>
            </div>
            {/* On phones the screenshot is shown wider than the screen and scrolls, so its text
                is readable. From the sm breakpoint up it fits the dialog. */}
            <div className="max-h-[calc(92vh-3rem)] overflow-auto rounded-lg bg-white shadow-2xl">
              <Image
                src={image.src}
                alt={image.alt}
                width={image.width}
                height={image.height}
                sizes="(min-width: 640px) 94vw, 760px"
                className="block h-auto w-[760px] max-w-none sm:w-full sm:max-w-full"
              />
            </div>
            <p className="text-center text-xs text-white sm:hidden">Swipe to see the whole screen.</p>
          </div>
        ) : null}
      </dialog>
    </>
  );
}

export function FeatureShowcase({ features, credit }: { features: FeatureCard[]; credit: string }) {
  return (
    <div>
      <div className="grid gap-6 md:grid-cols-2">
        {features.map((feature) => (
          <article
            key={feature.title}
            className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm"
          >
            <ZoomableScreenshot image={feature.image} className="border-b border-slate-200" />
            <div className="p-5">
              <h3 className="text-lg font-semibold text-slate-950">{feature.title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{feature.description}</p>
            </div>
          </article>
        ))}
      </div>
      <p className="mt-4 text-xs leading-5 text-slate-500">{credit}</p>
    </div>
  );
}
