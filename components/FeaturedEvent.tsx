import { CalendarDays, Clock, MapPin, Mic } from "lucide-react";
import type { CpcEvent } from "@/data/events";
import { eventLabel, formatDate, formatWeekday } from "@/lib/events";
import { RegisterButton } from "./Button";
import { PosterZoom } from "./PosterZoom";

type Props = {
  event: CpcEvent;
  /** "compact" is used on the homepage; "full" on the events page. */
  variant?: "compact" | "full";
  priority?: boolean;
};

export function FeaturedEvent({ event, variant = "full", priority }: Props) {
  const date = formatDate(event);
  const weekday = formatWeekday(event);
  const full = variant === "full";

  return (
    <article className="grid items-center gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-14">
      <div className="order-2 lg:order-1">
        <p className="inline-flex items-center gap-2 rounded-full bg-saffron/25 px-3.5 py-1.5 text-sm font-semibold text-chai-dark">
          <span aria-hidden className="h-2 w-2 rounded-full bg-burnt" />
          {eventLabel(event)}
        </p>
        <h3 className="mt-5 font-display text-4xl font-bold leading-[1.08] tracking-tight text-coffee sm:text-5xl">
          {event.title}
        </h3>
        {event.subtitle && (
          <p className="mt-3 font-display text-xl italic text-chai-dark">{event.subtitle}</p>
        )}

        <ul className="mt-7 space-y-3.5 text-[1.05rem] text-coffee">
          {date && (
            <li className="flex items-start gap-3">
              <CalendarDays className="mt-0.5 h-5 w-5 shrink-0 text-burnt" aria-hidden />
              <span>
                {weekday}, {date}
              </span>
            </li>
          )}
          {event.time && (
            <li className="flex items-start gap-3">
              <Clock className="mt-0.5 h-5 w-5 shrink-0 text-burnt" aria-hidden />
              <span>{event.time}</span>
            </li>
          )}
          {event.venue && (
            <li className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-burnt" aria-hidden />
              <span>
                <span className="font-semibold">{event.venue.name}</span>
                {event.venue.address && (
                  <span className="block text-[0.95rem] text-coffee/70">
                    {event.venue.address}
                  </span>
                )}
              </span>
            </li>
          )}
        </ul>

        {event.summary && (
          <p className="mt-6 text-[1.05rem] leading-relaxed text-coffee/80">{event.summary}</p>
        )}

        {full && event.speakers && event.speakers.length > 0 && (
          <div className="mt-7">
            <h4 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.16em] text-burnt">
              <Mic className="h-4 w-4" aria-hidden />
              {event.speakers.length > 1 ? "Speakers" : "Speaker"}
            </h4>
            <ul className="mt-3 space-y-3">
              {event.speakers.map((s) => (
                <li key={s.name}>
                  <p className="font-display text-xl font-semibold text-coffee">{s.name}</p>
                  {(s.role || s.organisation) && (
                    <p className="text-sm text-coffee/70">
                      {[s.role, s.organisation].filter(Boolean).join(" · ")}
                    </p>
                  )}
                  {s.bio && <p className="mt-1 text-sm leading-relaxed text-coffee/65">{s.bio}</p>}
                </li>
              ))}
            </ul>
          </div>
        )}

        {full && event.themes && event.themes.length > 0 && (
          <div className="mt-7">
            <h4 className="text-sm font-semibold uppercase tracking-[0.16em] text-burnt">
              Discussion themes
            </h4>
            <ul className="mt-3 flex flex-wrap gap-2">
              {event.themes.map((t) => (
                <li
                  key={t}
                  className="rounded-full border border-leaf/30 bg-leaf/10 px-3.5 py-1.5 text-sm text-forest"
                >
                  {t}
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="mt-9">
          <RegisterButton event={event}>Register for this conversation</RegisterButton>
        </div>
      </div>

      <div className="order-1 lg:order-2">
        <div className="rounded-2xl bg-ivory p-3 shadow-lift ring-1 ring-sand/80">
          <PosterZoom
            posters={event.posters}
            priority={priority}
            sizes="(min-width: 1024px) 520px, 92vw"
          />
        </div>
      </div>
    </article>
  );
}
