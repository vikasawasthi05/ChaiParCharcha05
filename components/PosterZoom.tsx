"use client";

import Image from "next/image";
import { useState } from "react";
import { Expand } from "lucide-react";
import type { Poster } from "@/data/events";
import { Lightbox } from "./Lightbox";

type Props = {
  posters: Poster[];
  sizes: string;
  priority?: boolean;
  className?: string;
};

/**
 * Shows an event's original poster, uncropped and unaltered, at its natural
 * aspect ratio. Clicking opens a lightbox (with all of the event's posters).
 */
export function PosterZoom({ posters, sizes, priority, className = "" }: Props) {
  const [open, setOpen] = useState<number | null>(null);
  const main = posters[0];
  if (!main) return null;

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(0)}
        className={`group relative block w-full overflow-hidden rounded-xl bg-parchment text-left ${className}`}
        aria-label={`View poster full size: ${main.alt}`}
      >
        <Image
          src={main.src}
          alt={main.alt}
          width={main.width}
          height={main.height}
          sizes={sizes}
          quality={85}
          priority={priority}
          loading={priority ? "eager" : "lazy"}
          className="h-auto w-full transition duration-500 group-hover:scale-[1.015]"
        />
        <span className="absolute bottom-2 right-2 inline-flex items-center gap-1 rounded-full bg-coffee/80 px-2.5 py-1 text-xs font-medium text-cream opacity-90 backdrop-blur-sm md:opacity-0 md:transition md:group-hover:opacity-100 md:group-focus-visible:opacity-100">
          <Expand className="h-3.5 w-3.5" aria-hidden />
          {posters.length > 1 ? `View ${posters.length} posters` : "View poster"}
        </span>
      </button>
      {open !== null && (
        <Lightbox
          items={posters}
          index={open}
          onIndexChange={setOpen}
          onClose={() => setOpen(null)}
        />
      )}
    </>
  );
}
