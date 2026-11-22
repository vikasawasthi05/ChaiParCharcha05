import type { Metadata } from "next";
import { Suspense } from "react";
import { GalleryBrowser, type Album } from "@/components/GalleryBrowser";
import { SectionHeading } from "@/components/SectionHeading";
import { ChaiGlass } from "@/components/ChaiGlass";
import { ButtonLink } from "@/components/Button";
import { JoinSection } from "@/components/JoinSection";
import { eventLabel, formatShortDate, getAlbums, getEvents } from "@/lib/events";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Moments & Gallery",
  description:
    "Photographs from Chai Par Charcha (Chai Pe Charcha) meetups in Noida — real conversations, friendships and community moments.",
  alternates: { canonical: "/gallery" },
};

export default function GalleryPage() {
  const { next } = getEvents();
  const albums: Album[] = getAlbums().map(({ event, photos }) => ({
    slug: event.slug,
    label: eventLabel(event),
    title: event.title,
    dateLabel: formatShortDate(event),
    photos,
  }));

  return (
    <>
      <section className="mx-auto max-w-6xl px-5 pb-20 pt-16 sm:px-8 sm:pt-24">
        <SectionHeading as="h1" eyebrow="Moments & Gallery" title="The journey, one conversation at a time.">
          Real people, real conversations — friendships formed, ideas exchanged and community
          spirit, edition by edition.
        </SectionHeading>

        <div className="mt-14">
          {albums.length > 0 ? (
            <Suspense fallback={<p className="text-coffee/60">Loading photographs…</p>}>
              <GalleryBrowser albums={albums} />
            </Suspense>
          ) : (
            <div className="flex flex-col items-center gap-4 rounded-3xl border border-dashed border-chai/40 bg-ivory px-6 py-16 text-center">
              <ChaiGlass className="h-32 w-auto" />
              <p className="font-display text-2xl font-bold">Photographs are on their way.</p>
              <p className="max-w-md text-coffee/70">
                We only share genuine moments from our gatherings. They will appear here,
                grouped by edition, as soon as they are added.
              </p>
              <ButtonLink href="/events" variant="secondary" arrow>
                Browse past conversations
              </ButtonLink>
            </div>
          )}
        </div>
      </section>

      <JoinSection event={next} />
    </>
  );
}
