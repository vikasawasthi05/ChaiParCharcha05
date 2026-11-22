/**
 * Gallery photographs, grouped by event edition.
 *
 * To add photographs:
 *   1. Put the original files in /public/images/gallery/<event-slug>/
 *      (keep the original quality — Next.js optimises them on delivery).
 *   2. Add them under that event's slug below. `width` and `height` are the
 *      pixel size of the original file; they reserve space so the layout
 *      never jumps while images lazy-load.
 *
 * The key MUST match an event `slug` in data/events.ts. The gallery page,
 * its event filters and the homepage "Moments" strip all read from here.
 *
 * Example:
 *
 *   "cpc-10-ai-in-the-enterprise": [
 *     {
 *       src: "/images/gallery/cpc-10-ai-in-the-enterprise/group-photo.jpg",
 *       width: 3000,
 *       height: 2000,
 *       alt: "Attendees laughing together around a café table",
 *       caption: "Optional caption",
 *     },
 *   ],
 *
 * No event photographs have been supplied yet, so this is intentionally empty
 * (the site shows a friendly empty state instead of stock imagery).
 */

export type GalleryPhoto = {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption?: string;
};

export const gallery: Record<string, GalleryPhoto[]> = {};
