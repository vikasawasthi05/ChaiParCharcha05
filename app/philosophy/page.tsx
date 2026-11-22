import type { Metadata } from "next";
import { Ban, Check } from "lucide-react";
import { ChaiGlass } from "@/components/ChaiGlass";
import { JoinSection } from "@/components/JoinSection";
import { SectionHeading } from "@/components/SectionHeading";
import { getEvents } from "@/lib/events";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Our Philosophy",
  description:
    "Why Chai Par Charcha (Chai Pe Charcha) exists: our purpose, vision, mission and the beliefs behind every conversation.",
  alternates: { canonical: "/philosophy" },
};

const beliefs = [
  "Every meaningful idea deserves a voice.",
  "Diversity of thought creates stronger solutions.",
  "Respectful dialogue builds trust.",
  "Learning happens through conversation.",
  "Communities create change together.",
  "Great initiatives begin with simple conversations.",
];

const different = [
  "No formal stage or hierarchy.",
  "No agenda-driven networking.",
  "No sales pitches.",
  "Everyone is both a learner and a contributor.",
  "Open conversations rather than one-way presentations.",
  "Ideas and relationships matter more than attendance numbers.",
];

export default function PhilosophyPage() {
  const { next } = getEvents();

  return (
    <>
      {/* Opening statement */}
      <section className="relative overflow-hidden">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 pb-16 pt-16 sm:px-8 sm:pt-24 lg:grid-cols-[1.4fr_0.6fr]">
          <div>
            <SectionHeading as="h1" eyebrow="Our philosophy" title="Every breakthrough begins with someone willing to listen.">
              We believe every breakthrough — whether in business, technology, leadership or
              society — begins with people willing to listen, learn and engage in honest
              dialogue.
            </SectionHeading>
          </div>
          <div className="flex justify-center">
            <ChaiGlass className="h-64 w-auto" title="A glass of cutting chai" />
          </div>
        </div>
      </section>

      {/* Purpose */}
      <section className="bg-parchment/70 py-20 sm:py-24" aria-labelledby="purpose">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-burnt">Purpose</p>
            <h2 id="purpose" className="mt-3 font-display text-4xl font-bold leading-tight">
              Why Chai Par Charcha exists
            </h2>
          </div>
          <div className="space-y-5 text-lg leading-relaxed text-coffee/80">
            <p>
              Chai Par Charcha exists to create a space where meaningful conversations bring
              together diverse minds to exchange ideas, challenge assumptions, and inspire
              collective action.
            </p>
            <p>
              We believe every breakthrough — whether in business, technology, leadership, or
              society — begins with people willing to listen, learn, and engage in honest
              dialogue.
            </p>
            <p className="font-display text-2xl font-semibold leading-snug text-forest">
              More than a meetup, Chai Par Charcha is a growing community where conversations
              evolve into collaborations, ideas become initiatives, and relationships become
              catalysts for lasting impact.
            </p>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
        <div className="grid gap-6 md:grid-cols-2">
          <article className="rounded-3xl bg-forest p-10 text-cream shadow-lift">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-saffron">Vision</p>
            <p className="mt-4 font-display text-3xl font-bold leading-snug">
              To create a world where every meaningful transformation begins with a conversation.
            </p>
          </article>
          <article className="rounded-3xl border border-sand bg-ivory p-10 shadow-card">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-burnt">Mission</p>
            <p className="mt-4 font-display text-2xl font-semibold leading-snug text-coffee">
              To cultivate a community of curious minds who exchange ideas, challenge
              perspectives, build trusted relationships, and transform conversations into
              collective action.
            </p>
          </article>
        </div>
      </section>

      {/* Beliefs */}
      <section className="border-y border-sand/70 bg-ivory/70 py-20 sm:py-24" aria-labelledby="beliefs">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <SectionHeading id="beliefs" eyebrow="What we hold dear" title="Our beliefs" />
          <ol className="mt-12 grid gap-x-12 gap-y-8 md:grid-cols-2">
            {beliefs.map((b, i) => (
              <li key={b} className="flex gap-5">
                <span
                  aria-hidden
                  className="font-display text-5xl font-bold leading-none text-saffron"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p className="pt-1 font-display text-xl font-semibold leading-snug text-coffee">
                  {b}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* What makes us different */}
      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24" aria-labelledby="different">
        <SectionHeading id="different" eyebrow="The Chai Par Charcha way" title="What makes us different?" />
        <ul className="mt-12 grid gap-4 md:grid-cols-2">
          {different.map((d) => {
            const negative = d.startsWith("No ");
            const Icon = negative ? Ban : Check;
            return (
              <li
                key={d}
                className="flex items-start gap-4 rounded-2xl border border-sand/80 bg-ivory p-6 shadow-card"
              >
                <span
                  className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${
                    negative ? "bg-burnt/15 text-burnt" : "bg-leaf/15 text-leaf"
                  }`}
                >
                  <Icon className="h-5 w-5" aria-hidden />
                </span>
                <p className="text-lg text-coffee">{d}</p>
              </li>
            );
          })}
        </ul>
      </section>

      <JoinSection event={next} />
    </>
  );
}
