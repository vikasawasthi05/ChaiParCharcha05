"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

export type LightboxItem = {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption?: string;
};

type Props = {
  items: LightboxItem[];
  index: number;
  onIndexChange: (index: number) => void;
  onClose: () => void;
};

/** Accessible full-screen image viewer with keyboard, button and swipe navigation. */
export function Lightbox({ items, index, onIndexChange, onClose }: Props) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const touchX = useRef<number | null>(null);
  const count = items.length;
  const item = items[index];

  const go = useCallback(
    (delta: number) => onIndexChange((index + delta + count) % count),
    [index, count, onIndexChange],
  );

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialogRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight") go(1);
      else if (e.key === "ArrowLeft") go(-1);
      else if (e.key === "Tab") {
        // keep focus inside the dialog
        const focusables = dialogRef.current?.querySelectorAll<HTMLElement>("button");
        if (!focusables?.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      previouslyFocused?.focus?.();
    };
  }, [go, onClose]);

  if (!item) return null;

  // Preload neighbours so next/previous feels instant.
  const neighbours = count > 1 ? [items[(index + 1) % count], items[(index - 1 + count) % count]] : [];

  // Rendered in a portal so ancestors with CSS transforms (hover lifts on cards)
  // can't trap `position: fixed` inside themselves.
  return createPortal(
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label="Image viewer"
      tabIndex={-1}
      className="fixed inset-0 z-[100] flex flex-col bg-coffee/95 backdrop-blur-sm outline-none"
      onClick={onClose}
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        touchX.current = null;
        if (Math.abs(dx) > 50 && count > 1) go(dx < 0 ? 1 : -1);
      }}
    >
      <div className="flex items-center justify-between px-4 py-3 text-cream sm:px-6">
        <p className="text-sm tabular-nums text-cream/80" aria-live="polite">
          {index + 1} / {count}
        </p>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onClose();
          }}
          className="rounded-full p-2 text-cream hover:bg-cream/10"
          aria-label="Close image viewer"
        >
          <X className="h-6 w-6" aria-hidden />
        </button>
      </div>

      <div className="relative min-h-0 flex-1">
        <div
          className="absolute inset-y-0 inset-x-2 sm:inset-x-16"
          onClick={(e) => e.stopPropagation()}
        >
          <Image
            key={item.src}
            src={item.src}
            alt={item.alt}
            fill
            sizes="100vw"
            quality={90}
            priority
            className="object-contain"
          />
        </div>

        {count > 1 && (
          <>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                go(-1);
              }}
              className="absolute left-1 top-1/2 -translate-y-1/2 rounded-full bg-cream/15 p-3 text-cream hover:bg-cream/30 sm:left-4"
              aria-label="Previous image"
            >
              <ChevronLeft className="h-6 w-6" aria-hidden />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                go(1);
              }}
              className="absolute right-1 top-1/2 -translate-y-1/2 rounded-full bg-cream/15 p-3 text-cream hover:bg-cream/30 sm:right-4"
              aria-label="Next image"
            >
              <ChevronRight className="h-6 w-6" aria-hidden />
            </button>
          </>
        )}
      </div>

      <div className="px-4 py-4 text-center text-sm text-cream/85 sm:px-6">
        {item.caption ?? item.alt}
      </div>

      {/* hidden preloads */}
      <div className="hidden" aria-hidden>
        {neighbours.map((n) => (
          <Image key={n.src} src={n.src} alt="" width={n.width} height={n.height} sizes="100vw" quality={90} />
        ))}
      </div>
    </div>,
    document.body,
  );
}
