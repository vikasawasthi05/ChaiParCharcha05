/**
 * Central site configuration.
 * Anything brand-, link- or registration-related lives here (or in env vars)
 * so it can be changed without touching components.
 */

const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const siteConfig = {
  name: "Chai Par Charcha",
  tagline: "Where Ideas Find a Voice.",
  taglineHindi: "जहाँ Ideas को Awaaz मिलती है",
  taglineRoman: "Jahan Ideas Ko Awaaz Milti Hai.",
  philosophy: ["Converse.", "Connect.", "Co-create."],
  description:
    "Chai Par Charcha is a growing community where conversations evolve into collaborations, ideas become initiatives, and relationships become catalysts for lasting impact.",

  /** Canonical site URL. Set NEXT_PUBLIC_SITE_URL in Vercel once the domain is final. */
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (vercelUrl ? `https://${vercelUrl}` : "http://localhost:3000"),

  /**
   * External registration form (Google Form, Tally, Typeform, Luma ...).
   * Set NEXT_PUBLIC_REGISTRATION_URL, or paste the URL here.
   * Individual events can override it with `registrationUrl` in data/events.ts.
   * When empty, registration buttons show "Registration opening soon".
   *
   * To move to a native form later: point `registerHref()` in lib/events.ts
   * to an internal route (e.g. /join/register) — no component changes needed.
   */
  registrationUrl:
    process.env.NEXT_PUBLIC_REGISTRATION_URL ||
    "https://docs.google.com/forms/d/e/1FAIpQLSfDqNM-iudBVpJ4oc2-B0dvqKqNqYFVJGnNLWL8iBezHpRcZg/viewform",

  /** Timezone used to decide whether an event is upcoming or past. */
  timezone: "Asia/Kolkata",

  /**
   * Optional hero background photograph (a real café / community photo).
   * Drop the file into /public/images/brand and fill this in, e.g.
   *   { src: "/images/brand/hero.jpg", width: 2400, height: 1600, alt: "..." }
   * While null, the hero uses the illustrated warm-cream layout.
   */
  heroImage: null as null | {
    src: string;
    width: number;
    height: number;
    alt: string;
  },

  nav: [
    { label: "Home", href: "/" },
    { label: "Philosophy", href: "/philosophy" },
    { label: "Events", href: "/events" },
    { label: "Gallery", href: "/gallery" },
    { label: "Join", href: "/join" },
  ],

  
  social: {
    linkedin: "https://www.linkedin.com/company/pivotwithpurposedotnet",
    /** Leave empty to hide the Instagram icon; add the URL when the account is ready. */
    instagram: "" as string,
  },

  organisation: {
    name: "Pivot With Purpose",
    /** TODO: add the organisation's website if it should be linked. */
    url: "",
  },

  /** Year the community started hosting — used only for the copyright range. */
  copyrightFromYear: 2026,
} as const;

export type SiteConfig = typeof siteConfig;
