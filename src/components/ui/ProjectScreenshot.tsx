"use client";

import Image from "next/image";
import { Maximize2 } from "lucide-react";
import { useId, useRef } from "react";

import type { ProjectImage } from "@/types/site";

export function ProjectScreenshot({
  screenshot,
  sizes,
  triggerLabel = "Enlarge",
}: {
  screenshot: ProjectImage;
  sizes: string;
  triggerLabel?: string;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const { alt, caption, ...image } = screenshot;

  return (
    <figure>
      <button
        type="button"
        aria-haspopup="dialog"
        aria-label={`Enlarge screenshot: ${caption}`}
        onClick={() => dialog.current?.showModal()}
        className="relative block w-full cursor-zoom-in overflow-hidden rounded-xl border border-slate-200 dark:border-slate-700"
      >
        <Image {...image} alt={alt} sizes={sizes} className="h-auto w-full" />
        <span className="absolute right-2 bottom-2 inline-flex items-center gap-2 rounded-lg bg-slate-950 px-3 py-2 text-sm font-semibold text-white">
          <Maximize2 aria-hidden="true" className="size-4" />
          {triggerLabel}
        </span>
      </button>
      <figcaption className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{caption}</figcaption>

      <dialog
        ref={dialog}
        aria-labelledby={titleId}
        className="m-auto max-h-[90dvh] w-[calc(100%_-_2rem)] max-w-6xl overflow-auto rounded-2xl border border-slate-200 bg-white p-4 text-slate-900 shadow-2xl backdrop:bg-slate-950/75 sm:p-6 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
      >
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <h2 id={titleId} className="font-semibold">{caption}</h2>
          <form method="dialog">
            <button type="submit" className="button-secondary">Close</button>
          </form>
        </div>
        <Image {...image} alt={alt} sizes="(min-width: 1152px) 1100px, 95vw" className="mx-auto h-auto w-auto max-w-full rounded-lg" />
        <a href={image.src} target="_blank" rel="noopener noreferrer" className="button-secondary mt-4">
          Open full-resolution image in a new tab
        </a>
      </dialog>
    </figure>
  );
}
