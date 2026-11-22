import type { Metadata } from "next";
import { EventCard } from "@/components/EventCard";
import { FeaturedEvent } from "@/components/FeaturedEvent";
import { JoinSection } from "@/components/JoinSection";
import { SectionHeading } from "@/components/SectionHeading";
import { ChaiGlass } from "@/components/ChaiGlass";
import { siteConfig } from "@/data/site-config";
import type { CpcEvent } from "@/data/events";
import { getEvents } from "@/lib/events";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Events & Conversations",
  description:
    "Upcoming and past Chai Par Charcha (Chai Pe Charcha) conversations — dates, venues, speakers and discussion themes.",
  alternates: { canonical: "/events" },
};

/** "11:00 AM" + "2026-11-21" -> "2026-11-21T11:00:00+05:30" (falls back to the date alone). */
function startDate(e: CpcEvent): string | undefined {
  if (!e.dateISO) return undefined;
  const m = e.time?.match(/(\d{1,2}):(\d{2})\s*(AM|PM)/i);
  if (!m) return e.dateISO;
  let h = Number(m[1]) % 12;
  if (m[3].toUpperCase() === "PM") h += 12;
  return `${e.dateISO}T${String(h).padStart(2, "0")}:${m[2]}:00+05:30`;
}

function eventJsonLd(e: CpcEvent, upcoming: boolean) {
  return {
    "@context": "https://schema.org",
    "@type": "Event",
    name: `Chai Par Charcha #${e.number}: ${e.title}`,
    startDate: startDate(e),
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    ...(e.summary ? { description: e.summary } : {}),
    ...(e.venue
      ? {
          location: {
            "@type": "Place",
            name: e.venue.name,
            address: e.venue.address ?? e.venue.name,
          },
        }
      : {}),
    image: [new URL(e.posters[0].src, siteConfig.url).toString()],
    organizer: {
      "@type": "Organization",
      name: siteConfig.organisation.name,
      url: siteConfig.organisation.url,
    },
    ...(upcoming && siteConfig.registrationUrl
      ? { url: siteConfig.registrationUrl }
      : {}),
  };
}

export default function EventsPage() {
  const { upcoming, past, next } = getEvents();

  return (
    <>
      <section className="mx-auto max-w-6xl px-5 pb-6 pt-16 sm:px-8 sm:pt-24">
        <SectionHeading as="h1" eyebrow="Events" title="Every conversation has a seat for you.">
          Upcoming gatherings and the conversations we have already shared.
        </SectionHeading>
      </section>

      {/* Upcoming */}
      <section
        aria-labelledby="upcoming"
        className="mx-auto max-w-6xl px-5 py-14 sm:px-8"
      >
        <h2 id="upcoming" className="mb-10 font-display text-3xl font-bold">
          Upcoming Events
        </h2>
        {upcoming.length > 0 ? (
          <div className="space-y-20">
            {upcoming.map((e, i) => (
              <FeaturedEvent key={e.slug} event={e} priority={i === 0} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center gap-4 rounded-3xl border border-dashed border-chai/40 bg-ivory p-12 text-center">
            <ChaiGlass className="h-28 w-auto" />
            <p className="font-display text-2xl font-bold">The next conversation is brewing.</p>
            <p className="max-w-md text-coffee/70">
              No upcoming event is announced right now. Check back soon, or browse past
              conversations below.
            </p>
          </div>
        )}
      </section>

      {/* Past */}
      <section
        aria-labelledby="past"
        className="mt-10 border-t border-sand/70 bg-ivory/70 py-16 sm:py-20"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <h2 id="past" className="font-display text-3xl font-bold">
            Past Conversations
          </h2>
          <p className="mt-2 max-w-2xl text-coffee/70">
            Every edition so far, shown with its original poster.
          </p>
          <div className="mt-10 columns-1 gap-8 sm:columns-2 lg:columns-3">
            {past.map((e) => (
              <EventCard key={e.slug} event={e} />
            ))}
          </div>
        </div>
      </section>

      {[...upcoming.map((e) => [e, true] as const), ...past.map((e) => [e, false] as const)]
        .filter(([e]) => e.dateISO)
        .map(([e, isUp]) => (
          <script
            key={`ld-${e.slug}`}
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(eventJsonLd(e, isUp)).replace(/</g, "\\u003c"),
            }}
          />
        ))}

      <JoinSection event={next} />
    </>
  );
}
