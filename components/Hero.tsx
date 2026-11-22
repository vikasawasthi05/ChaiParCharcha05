import Image from "next/image";
import { siteConfig } from "@/data/site-config";
import type { CpcEvent } from "@/data/events";
import { ButtonLink, RegisterButton } from "./Button";
import { ChaiGlass } from "./ChaiGlass";
import { Logo } from "./Logo";
import { PosterZoom } from "./PosterZoom";

export function Hero({ next }: { next: CpcEvent | null }) {
  const photo = siteConfig.heroImage;
  const onPhoto = Boolean(photo);

  return (
    <section className="relative isolate overflow-hidden">
      {photo && (
        <>
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            priority
            sizes="100vw"
            quality={85}
            className="-z-20 object-cover"
          />
          <div aria-hidden className="absolute inset-0 -z-10 bg-coffee/65" />
        </>
      )}
      {!photo && (
        <div
          aria-hidden
          className="absolute -right-24 -top-24 -z-10 h-[34rem] w-[34rem] rounded-full bg-saffron/20 blur-3xl"
        />
      )}

      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-20 pt-14 sm:px-8 sm:pt-20 lg:grid-cols-[1.15fr_0.85fr] lg:pb-28 lg:pt-24">
        <div className={onPhoto ? "text-cream" : "text-coffee"}>
          <div className="rise-in">
            <Logo layout="stack" size="lg" tone={onPhoto ? "light" : "dark"} />
          </div>
          <h1 className="rise-in rise-in-2 mt-8 font-display text-5xl font-extrabold leading-[1.04] tracking-tight sm:text-6xl lg:text-7xl">
            Great Ideas Start <span className={onPhoto ? "text-saffron" : "text-burnt"}>Over Chai.</span>
          </h1>
          <p
            className={`rise-in rise-in-2 mt-6 max-w-xl text-lg leading-relaxed sm:text-xl ${
              onPhoto ? "text-cream/90" : "text-coffee/80"
            }`}
          >
            A space where curious minds come together to exchange ideas, challenge perspectives,
            build meaningful relationships and turn conversations into collective action.
          </p>

          <div className="rise-in rise-in-3 mt-8 flex flex-wrap gap-3">
            <RegisterButton
              event={next}
              variant={onPhoto ? "saffron" : "primary"}
              className="px-7 py-3.5"
            >
              Join the Community
            </RegisterButton>
            <ButtonLink href="/events" variant={onPhoto ? "light" : "secondary"} className="px-7 py-3.5">
              Explore Our Conversations
            </ButtonLink>
          </div>

          <p
            className={`rise-in rise-in-3 mt-10 font-display text-lg italic ${
              onPhoto ? "text-saffron" : "text-chai-dark"
            }`}
          >
            {siteConfig.tagline}
            <span className={`mx-3 not-italic ${onPhoto ? "text-cream/40" : "text-coffee/30"}`}>
              ·
            </span>
            <span className="not-italic">{siteConfig.philosophy.join(" ")}</span>
          </p>
        </div>

        <div className="rise-in rise-in-3 relative mx-auto w-full max-w-md">
          {next ? (
            <div className="relative">
              <p className="mb-3 text-center text-sm font-semibold uppercase tracking-[0.18em] text-burnt">
                Next conversation
              </p>
              <div className="rounded-2xl bg-ivory p-2.5 shadow-lift ring-1 ring-sand/80">
                <PosterZoom
                  posters={next.posters}
                  priority
                  sizes="(min-width: 1024px) 420px, 90vw"
                />
              </div>
            </div>
          ) : (
            <div className="flex justify-center">
              <ChaiGlass className="h-72 w-auto" title="A glass of cutting chai" />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
