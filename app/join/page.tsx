import type { Metadata } from "next";
import { FeaturedEvent } from "@/components/FeaturedEvent";
import { JoinSection } from "@/components/JoinSection";
import { SectionHeading } from "@/components/SectionHeading";
import { getEvents } from "@/lib/events";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Join the Community",
  description:
    "Your voice belongs in the conversation. Join Chai Par Charcha and register for the next gathering.",
  alternates: { canonical: "/join" },
};

export default function JoinPage() {
  const { next } = getEvents();

  return (
    <>
      <JoinSection event={next} />
      {next && (
        <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
          <SectionHeading eyebrow="Start here" title="Your next conversation" />
          <div className="mt-12">
            <FeaturedEvent event={next} />
          </div>
        </section>
      )}
    </>
  );
}
