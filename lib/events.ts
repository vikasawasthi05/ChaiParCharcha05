import { events, type CpcEvent } from "@/data/events";
import { gallery, type GalleryPhoto } from "@/data/gallery";
import { siteConfig } from "@/data/site-config";

/** Today's date (YYYY-MM-DD) in the community's timezone. */
function todayISO(): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: siteConfig.timezone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}

export function isUpcoming(event: CpcEvent): boolean {
  if (event.status) return event.status === "upcoming";
  if (!event.dateISO) return false;
  return event.dateISO >= todayISO();
}

/** Upcoming events (soonest first) and past events (latest edition first). */
export function getEvents() {
  const upcoming = events
    .filter(isUpcoming)
    .sort((a, b) => (a.dateISO ?? "").localeCompare(b.dateISO ?? ""));
  const past = events
    .filter((e) => !isUpcoming(e))
    .sort((a, b) => b.number - a.number);
  return { upcoming, past, next: upcoming[0] ?? null };
}

export function eventLabel(event: CpcEvent): string {
  return `Chai Par Charcha #${event.number}`;
}

const dateFmt = new Intl.DateTimeFormat("en-IN", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});
const weekdayFmt = new Intl.DateTimeFormat("en-IN", {
  weekday: "long",
  timeZone: "UTC",
});
const shortFmt = new Intl.DateTimeFormat("en-IN", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

function parse(iso: string) {
  return new Date(`${iso}T00:00:00Z`);
}

export function formatDate(event: CpcEvent): string | null {
  return event.dateISO ? dateFmt.format(parse(event.dateISO)) : null;
}

export function formatShortDate(event: CpcEvent): string | null {
  return event.dateISO ? shortFmt.format(parse(event.dateISO)) : null;
}

export function formatWeekday(event: CpcEvent): string | null {
  return event.dateISO ? weekdayFmt.format(parse(event.dateISO)) : null;
}

/**
 * Where a "Register" button should go. Today this is the configured external
 * form; swap the return value for an internal route to adopt a native form.
 * Returns null when no registration link is configured yet.
 */
export function registerHref(event?: CpcEvent | null): string | null {
  return event?.registrationUrl || siteConfig.registrationUrl || null;
}

export function getPhotos(slug: string): GalleryPhoto[] {
  return gallery[slug] ?? [];
}

/** Gallery albums in event order (latest edition first), skipping empty ones. */
export function getAlbums() {
  return [...events]
    .sort((a, b) => b.number - a.number)
    .map((event) => ({ event, photos: getPhotos(event.slug) }))
    .filter((a) => a.photos.length > 0);
}

export function hasPhotos(slug: string): boolean {
  return getPhotos(slug).length > 0;
}
