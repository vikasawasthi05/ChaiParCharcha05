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

  /**
   * Search-engine settings. Edit here to change how the site appears in Google.
   * Keep the title under ~60 characters and the description under ~160.
   */
  seo: {
    homeTitle: "Chai Par Charcha | Chai Pe Charcha Community Conversations",
    homeDescription:
      "Chai Par Charcha (Chai Pe Charcha): a growing community for meaningful conversations, diverse ideas and collective action. Explore events and join in.",
    /** Other spellings people search for — also used as structured-data alternate names. */
    alternateNames: ["Chai Pe Charcha", "चाय पर चर्चा", "चाय पे चर्चा"],
    keywords: [
      "Chai Par Charcha",
      "Chai Pe Charcha",
      "चाय पर चर्चा",
      "चाय पे चर्चा",
      "Chai Par Charcha community",
      "chai charcha meetup",
      "community conversations",
      "ideas and collaboration community",
      "networking over chai",
      "entrepreneur and startup meetup",
      "Pivot With Purpose",
      "Where Ideas Find a Voice",
    ],
    /** Google Search Console "HTML tag" verification code (optional). Or set NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION. */
    googleVerification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ?? "",
  },

  /** Canonical site URL. Set NEXT_PUBLIC_SITE_URL in Vercel once the domain is final. */
  url:
    process.env.NEXT_PUBLIC_SITE_URL ||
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
    url: "https://www.pivotwithpurpose.net",
  },

  /** Year the community started hosting — used only for the copyright range. */
  copyrightFromYear: 2026,
} as const;

export type SiteConfig = typeof siteConfig;
