import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Handshake, MessageCircle, Sprout } from "lucide-react";
import { Hero } from "@/components/Hero";
import { FeaturedEvent } from "@/components/FeaturedEvent";
import { JoinSection } from "@/components/JoinSection";
import { SectionHeading } from "@/components/SectionHeading";
import { ButtonLink } from "@/components/Button";
import { ChaiGlass } from "@/components/ChaiGlass";
import { siteConfig } from "@/data/site-config";
import { eventLabel, getAlbums, getEvents } from "@/lib/events";

// Re-check hourly so an event moves from "upcoming" to "past" on its own.
export const revalidate = 3600;

export const metadata: Metadata = {
  title: { absolute: siteConfig.seo.homeTitle },
  description: siteConfig.seo.homeDescription,
  alternates: { canonical: "/" },
};

const pillars = [
  {
    icon: MessageCircle,
    title: "Converse",
    text: "Honest, open dialogue where every idea deserves a voice and every voice is heard.",
  },
  {
    icon: Handshake,
    title: "Connect",
    text: "Trusted relationships grow when diverse minds listen, learn and share over a cup of chai.",
  },
  {
    icon: Sprout,
    title: "Co-create",
    text: "Conversations evolve into collaborations, ideas become initiatives, and impact follows.",
  },
];

export default function HomePage() {
  const { next, past } = getEvents();
  const albums = getAlbums();
  const moments = albums.flatMap((a) => a.photos).slice(0, 6);

  return (
    <>
      <Hero next={next} />

      {/* Introduction + why we exist */}
      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-[1.3fr_0.7fr]">
          <div>
            <SectionHeading eyebrow="Why we exist" title="More than a meetup.">
              Chai Par Charcha exists to create a space where meaningful conversations bring
              together diverse minds to exchange ideas, challenge assumptions and inspire
              collective action. It is a growing community where conversations evolve into
              collaborations and relationships become catalysts for lasting impact.
            </SectionHeading>
            <Link
              href="/philosophy"
              className="mt-7 inline-flex items-center gap-2 font-semibold text-forest underline-offset-4 hover:underline"
            >
              Read our philosophy <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
          <div className="flex justify-center">
            <ChaiGlass className="h-60 w-auto" title="A glass of cutting chai" />
          </div>
        </div>
      </section>

      {/* What happens when people come together */}
      <section className="bg-parchment/70 py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <SectionHeading
            align="center"
            eyebrow="When people come together"
            title="Converse. Connect. Co-create."
          />
          <ul className="mt-14 grid gap-6 md:grid-cols-3">
            {pillars.map(({ icon: Icon, title, text }) => (
              <li
                key={title}
                className="rounded-2xl border border-sand/80 bg-ivory p-8 shadow-card"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-forest text-cream">
                  <Icon className="h-6 w-6" aria-hidden />
                </span>
                <h3 className="mt-5 font-display text-2xl font-bold text-coffee">{title}</h3>
                <p className="mt-2 leading-relaxed text-coffee/75">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Upcoming event highlight */}
      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24" aria-labelledby="next-heading">
        <h2 id="next-heading" className="sr-only">
          Upcoming event
        </h2>
        {next ? (
          <>
            <p className="mb-8 text-sm font-semibold uppercase tracking-[0.18em] text-burnt">
              Pull up a chair — the next conversation
            </p>
            <FeaturedEvent event={next} variant="compact" />
            <div className="mt-10">
              <ButtonLink href="/events" variant="secondary" arrow>
                See all events
              </ButtonLink>
            </div>
          </>
        ) : (
          <div className="rounded-3xl border border-dashed border-chai/40 bg-ivory p-10 text-center">
            <h3 className="font-display text-3xl font-bold">The next conversation is brewing.</h3>
            <p className="mx-auto mt-3 max-w-xl text-coffee/75">
              Our next gathering will be announced soon. Meanwhile, browse the conversations
              we have already had.
            </p>
            <div className="mt-6">
              <ButtonLink href="/events" arrow>
                Explore Our Conversations
              </ButtonLink>
            </div>
          </div>
        )}
      </section>

      {/* Moments: real photographs once supplied, otherwise the poster trail */}
      <section className="border-t border-sand/70 bg-ivory/70 py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading
              eyebrow={moments.length ? "Moments" : "The journey so far"}
              title={moments.length ? "Moments from our gatherings" : "Conversations so far"}
            />
            <Link
              href={moments.length ? "/gallery" : "/events"}
              className="inline-flex items-center gap-2 font-semibold text-forest underline-offset-4 hover:underline"
            >
              {moments.length ? "Open the gallery" : "See every edition"}
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>

          {moments.length > 0 ? (
            <ul className="mt-10 columns-2 gap-4 lg:columns-3">
              {moments.map((p) => (
                <li key={p.src} className="mb-4 break-inside-avoid overflow-hidden rounded-xl shadow-card">
                  <Image
                    src={p.src}
                    alt={p.alt}
                    width={p.width}
                    height={p.height}
                    sizes="(min-width: 1024px) 360px, 46vw"
                    quality={85}
                    loading="lazy"
                    className="h-auto w-full"
                  />
                </li>
              ))}
            </ul>
          ) : (
            <ul className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
              {past.slice(0, 4).map((e) => (
                <li key={e.slug}>
                  <Link
                    href="/events"
                    className="group block overflow-hidden rounded-xl bg-parchment shadow-card transition hover:-translate-y-1 hover:shadow-lift"
                  >
                    <Image
                      src={e.posters[0].src}
                      alt={e.posters[0].alt}
                      width={e.posters[0].width}
                      height={e.posters[0].height}
                      sizes="(min-width: 1024px) 280px, 46vw"
                      quality={80}
                      loading="lazy"
                      className="aspect-[4/3] w-full object-contain"
                    />
                    <span className="block px-3.5 py-3 text-sm font-semibold text-coffee">
                      {eventLabel(e)}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      <JoinSection event={next} />
    </>
  );
}
