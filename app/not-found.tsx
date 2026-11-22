import { ButtonLink } from "@/components/Button";
import { ChaiGlass } from "@/components/ChaiGlass";

export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-2xl flex-col items-center px-5 py-28 text-center">
      <ChaiGlass className="h-32 w-auto" />
      <h1 className="mt-6 font-display text-4xl font-bold">This page has gone cold.</h1>
      <p className="mt-3 text-lg text-coffee/70">
        We couldn&apos;t find what you were looking for — but the conversation is still warm.
      </p>
      <div className="mt-8 flex gap-3">
        <ButtonLink href="/">Back to home</ButtonLink>
        <ButtonLink href="/events" variant="secondary">
          See events
        </ButtonLink>
      </div>
    </section>
  );
}
