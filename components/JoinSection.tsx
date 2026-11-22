import { RegisterButton } from "./Button";
import { ChaiGlass } from "./ChaiGlass";
import type { CpcEvent } from "@/data/events";

/** The closing invitation — used on the homepage and the Join page. */
export function JoinSection({ event }: { event?: CpcEvent | null }) {
  return (
    <section
      aria-labelledby="join-heading"
      className="relative overflow-hidden bg-forest text-cream"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -right-10 bottom-0 hidden h-full items-end opacity-[0.14] md:flex"
      >
        <ChaiGlass className="h-[120%] w-auto translate-y-10 text-cream" steam={false} />
      </div>
      <div className="relative mx-auto max-w-4xl px-5 py-24 text-center sm:px-8 sm:py-28">
        <h2
          id="join-heading"
          className="font-display text-4xl font-bold leading-[1.1] tracking-tight sm:text-6xl"
        >
          Your Voice Belongs in the Conversation.
        </h2>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-cream/85">
          Whether you are an entrepreneur, professional, technologist, investor, creator,
          student or simply someone curious about new ideas, there is a place for you at
          Chai Par Charcha.
        </p>
        <p className="mt-6 font-display text-xl italic text-saffron sm:text-2xl">
          Bring an idea. Share a challenge. Ask a question. Listen. Learn. Grow.
        </p>
        <div className="mt-10 flex justify-center">
          <RegisterButton event={event} variant="saffron" className="px-8 py-4 text-lg">
            Join Chai Par Charcha
          </RegisterButton>
        </div>
      </div>
    </section>
  );
}
