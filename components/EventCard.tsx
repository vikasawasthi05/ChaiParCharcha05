import Link from "next/link";
import { CalendarDays, Images, MapPin, ExternalLink } from "lucide-react";
import type { CpcEvent } from "@/data/events";
import { eventLabel, formatShortDate, hasPhotos } from "@/lib/events";
import { PosterZoom } from "./PosterZoom";

/** Card for a past edition. Fully driven by the event data object. */
export function EventCard({ event }: { event: CpcEvent }) {
  const date = formatShortDate(event);
  const photos = hasPhotos(event.slug);

  return (
    <article className="mb-8 break-inside-avoid overflow-hidden rounded-2xl border border-sand/80 bg-ivory shadow-card transition duration-300 hover:-translate-y-1 hover:shadow-lift">
      <PosterZoom
        posters={event.posters}
        sizes="(min-width: 1024px) 360px, (min-width: 640px) 45vw, 92vw"
        className="rounded-none"
      />
      <div className="p-5">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-burnt">
          {eventLabel(event)}
        </p>
        <h3 className="mt-1.5 font-display text-xl font-bold leading-snug text-coffee">
          {event.title}
        </h3>

        <ul className="mt-3 space-y-1.5 text-sm text-coffee/75">
          {date && (
            <li className="flex items-start gap-2">
              <CalendarDays className="mt-0.5 h-4 w-4 shrink-0 text-chai" aria-hidden />
              <span>{date}</span>
            </li>
          )}
          {event.venue && (
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-chai" aria-hidden />
              <span>{event.venue.name}</span>
            </li>
          )}
        </ul>

        {event.theme && <p className="mt-3 text-[0.95rem] text-coffee/85">{event.theme}</p>}
        {event.summary && (
          <p className="mt-2 text-sm leading-relaxed text-coffee/65">{event.summary}</p>
        )}

        {(photos || event.highlightsUrl) && (
          <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold">
            {photos && (
              <Link
                href={`/gallery?event=${event.slug}`}
                className="inline-flex items-center gap-1.5 text-forest underline-offset-4 hover:underline"
              >
                <Images className="h-4 w-4" aria-hidden /> View photographs
              </Link>
            )}
            {event.highlightsUrl && (
              <a
                href={event.highlightsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-forest underline-offset-4 hover:underline"
              >
                <ExternalLink className="h-4 w-4" aria-hidden /> Highlights
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
