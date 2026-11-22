"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import type { GalleryPhoto } from "@/data/gallery";
import { Lightbox, type LightboxItem } from "./Lightbox";

export type Album = {
  slug: string;
  label: string;
  title: string;
  dateLabel: string | null;
  photos: GalleryPhoto[];
};

/**
 * Editorial masonry gallery. Photographs are grouped by event edition and can
 * be filtered by event; any photo opens in a lightbox with next / previous.
 */
export function GalleryBrowser({ albums }: { albums: Album[] }) {
  const params = useSearchParams();
  const initial = params.get("event");
  const [active, setActive] = useState<string>(
    initial && albums.some((a) => a.slug === initial) ? initial : "all",
  );
  const [open, setOpen] = useState<number | null>(null);

  const visible = useMemo(
    () => (active === "all" ? albums : albums.filter((a) => a.slug === active)),
    [albums, active],
  );

  // Flat list in display order, so lightbox navigation follows what's on screen.
  const flat: LightboxItem[] = useMemo(
    () =>
      visible.flatMap((a) =>
        a.photos.map((p) => ({
          ...p,
          caption: p.caption ?? `${a.label} · ${a.title}`,
        })),
      ),
    [visible],
  );

  const total = albums.reduce((n, a) => n + a.photos.length, 0);

  // Index of each visible album's first photo within `flat` (for the lightbox).
  const starts = useMemo(() => {
    const out: number[] = [];
    let n = 0;
    for (const a of visible) {
      out.push(n);
      n += a.photos.length;
    }
    return out;
  }, [visible]);

  return (
    <div>
      <div role="group" aria-label="Filter photographs by event" className="flex flex-wrap gap-2">
        <FilterChip
          active={active === "all"}
          onClick={() => setActive("all")}
          label="All moments"
          count={total}
        />
        {albums.map((a) => (
          <FilterChip
            key={a.slug}
            active={active === a.slug}
            onClick={() => setActive(a.slug)}
            label={a.label}
            count={a.photos.length}
          />
        ))}
      </div>

      <div className="mt-12 space-y-16">
        {visible.map((album, albumIndex) => {
          const start = starts[albumIndex];
          return (
            <section key={album.slug} aria-labelledby={`album-${album.slug}`}>
              <div className="mb-6">
                <p className="text-sm font-semibold uppercase tracking-[0.16em] text-burnt">
                  {album.label}
                  {album.dateLabel ? ` · ${album.dateLabel}` : ""}
                </p>
                <h2
                  id={`album-${album.slug}`}
                  className="mt-1 font-display text-2xl font-bold text-coffee sm:text-3xl"
                >
                  {album.title}
                </h2>
              </div>
              <ul className="columns-1 gap-4 sm:columns-2 lg:columns-3">
                {album.photos.map((photo, i) => (
                  <li key={photo.src} className="mb-4 break-inside-avoid">
                    <button
                      type="button"
                      onClick={() => setOpen(start + i)}
                      className="group block w-full overflow-hidden rounded-xl bg-parchment shadow-card"
                      aria-label={`Open photo: ${photo.alt}`}
                    >
                      <Image
                        src={photo.src}
                        alt={photo.alt}
                        width={photo.width}
                        height={photo.height}
                        sizes="(min-width: 1024px) 360px, (min-width: 640px) 45vw, 92vw"
                        quality={85}
                        loading="lazy"
                        className="h-auto w-full transition duration-500 group-hover:scale-[1.03]"
                      />
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>

      {open !== null && (
        <Lightbox
          items={flat}
          index={open}
          onIndexChange={setOpen}
          onClose={() => setOpen(null)}
        />
      )}
    </div>
  );
}

function FilterChip({
  active,
  onClick,
  label,
  count,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
  count: number;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`rounded-full border px-4 py-2 text-sm font-medium transition ${
        active
          ? "border-forest bg-forest text-cream"
          : "border-sand bg-ivory text-coffee hover:border-forest/50"
      }`}
    >
      {label} <span className="opacity-60">({count})</span>
    </button>
  );
}
