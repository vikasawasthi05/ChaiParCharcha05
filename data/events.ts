/**
 * All event information lives here.
 *
 * To add a new event:
 *   1. Copy the poster into /public/posters (e.g. cpc-12-topic.png).
 *   2. Add one object to the `events` array below.
 *   3. (Optional) add its photographs to data/gallery.ts using the same slug.
 *
 * Whether an event is "upcoming" or "past" is decided automatically from
 * `dateISO` (see lib/events.ts). When an event's date passes it moves to
 * "Past Conversations" by itself. Use `status` only to force it.
 *
 * Posters are the source of truth: they are shown exactly as supplied.
 * Never invent details — leave a field out until it is confirmed.
 */

export type Poster = {
  src: string;
  /** Intrinsic pixel size of the original file (keeps layout stable, no cropping). */
  width: number;
  height: number;
  alt: string;
};

export type Speaker = {
  name: string;
  role?: string;
  organisation?: string;
  bio?: string;
};

export type Venue = {
  name: string;
  address?: string;
};

export type CpcEvent = {
  /** URL-safe id. Also the key used in data/gallery.ts. */
  slug: string;
  number: number;
  title: string;
  subtitle?: string;
  /** YYYY-MM-DD. Omit when the date is not confirmed. */
  dateISO?: string;
  /** Shown as printed on the poster, e.g. "11:00 AM". */
  time?: string;
  venue?: Venue;
  /** One-line topic / theme. */
  theme?: string;
  /** Discussion themes / focus areas. */
  themes?: string[];
  summary?: string;
  speakers?: Speaker[];
  /** First poster is the primary one. */
  posters: Poster[];
  /** Overrides siteConfig.registrationUrl for this event. */
  registrationUrl?: string;
  /** External link to a recap, video or album. */
  highlightsUrl?: string;
  /** Force upcoming/past instead of deriving it from the date. */
  status?: "upcoming" | "past";
};

const CHAAYOS_LOGIX = {
  name: "Chaayos – Logix City Centre",
  address:
    "Shop No. 17 & 18, Ground Floor, Logix City Centre Mall, Wave City Center, Sector 32, Noida, Uttar Pradesh 201301",
};

export const events: CpcEvent[] = [
  {
    slug: "cpc-12-aadom-book-launch",
    number: 12,
    title: "AADOM™: The Agile AI Decision Operating Model",
    subtitle: "Book Launch & Conversation",
    dateISO: "2026-12-12",
    time: "12:00 PM onwards",
    venue: {
      name: "OFFICE 2.0",
      address:
        "20th Floor, Hope Tower, Galaxy Blue Sapphire Plaza, Greater Noida West Road, Haibatpur, Sector 4, Greater Noida, Ghaziabad, Uttar Pradesh 201016",
    },
    theme: "Humans Design. AI Amplifies.",
    summary:
      "AADOM™, The Agile AI Decision Operating Model, is a practical framework for deciding where AI should assist and where humans must keep decision authority and accountability. It shows how organisations can bring AI into Agile and enterprise decision-making responsibly.",
    speakers: [
      {
        name: "Deepak Chowdhry",
        role: "Author · Founder, Knovexa",
        bio: "Knovexa is a free learning platform with short video series and an AI learning buddy that helps people learn, light up and lead in the age of AI.",
      },
    ],
    posters: [
      {
        src: "/posters/cpc-12-aadom-book-launch.png",
        width: 1536,
        height: 1024,
        alt: "Poster for Chai Par Charcha #12: Book Launch and Conversation on AADOM, The Agile AI Decision Operating Model, with Deepak Chowdhry, Saturday 12 December 2026, 12:00 PM onwards, OFFICE 2.0, Greater Noida",
      },
    ],
  },
  {
    slug: "cpc-11-enterprise-and-b2b-sales",
    number: 11,
    title: "Enterprise & B2B Sales",
    subtitle: "Building Relationships. Creating Value. Winning Trust.",
    dateISO: "2026-11-21",
    time: "11:00 AM",
    venue: CHAAYOS_LOGIX,
    theme:
      "Enterprise sales, B2B selling, customer relationships and sales strategy.",
    summary:
      "An open conversation on enterprise sales, B2B selling, customer relationships, sales strategy and the realities of winning and growing business accounts.",
    speakers: [
      {
        name: "Rahul Varma",
        role: "Client Partner",
        organisation: "Persistent Systems",
      },
    ],
    posters: [
      {
        src: "/posters/cpc-11-enterprise-b2b-sales.png",
        width: 1536,
        height: 1024,
        alt: "Poster for Chai Par Charcha #11: Enterprise & B2B Sales with Rahul Varma, Saturday 21 November 2026, 11:00 AM, Chaayos Logix City Centre, Noida",
      },
    ],
  },
  {
    slug: "cpc-10-ai-in-the-enterprise",
    number: 10,
    title: "AI in the Enterprise: Beyond the Hype",
    dateISO: "2026-10-24",
    time: "11:00 AM",
    venue: CHAAYOS_LOGIX,
    theme: "The real-world journey of AI transformation.",
    themes: [
      "Fresh Perspectives",
      "Meaningful Connections",
      "Practical Insights",
      "Bigger Possibilities",
    ],
    summary:
      "A conversation with ShriKant Vashishtha on his book, The AI Initiative Playbook, and the real-world journey of AI transformation.",
    speakers: [
      {
        name: "ShriKant Vashishtha",
        role: "Author | AI Transformation Leader | Advisor | Speaker",
        bio: "ShriKant has spent 25 years leading Agile and AI transformation, mostly in banking and financial services, including HSBC, JPMorgan Chase, ANZ and BankWest. He is the author of The AI Initiative Playbook.",
      },
    ],
    posters: [
      {
        src: "/posters/cpc-10-ai-in-the-enterprise.jpeg",
        width: 800,
        height: 450,
        alt: "Poster for Chai Par Charcha #10: AI in the Enterprise: Beyond the Hype with ShriKant Vashishtha, Saturday 24 October 2026",
      },
    ],
  },
  {
    slug: "cpc-09-the-mussoorie-declaration",
    number: 9,
    title: "The Mussoorie Declaration",
    subtitle: "From Conversations to Collective Clarity",
    dateISO: "2026-09-26",
    time: "11:00 AM",
    venue: CHAAYOS_LOGIX,
    theme: "One key insight from each curator, drawn from The Mussoorie Declaration.",
    themes: [
      "Diverse Perspectives",
      "Collective Learning",
      "Actionable Insights",
      "Future-ready Solutions",
    ],
    summary:
      "An engaging session where each curator shares one key insight from The Mussoorie Declaration — distilled from deep conversations, real-world experience and research.",
    posters: [
      {
        src: "/posters/cpc-09-mussoorie-declaration.png",
        width: 1600,
        height: 900,
        alt: "Poster for Chai Par Charcha #9: The Mussoorie Declaration, Saturday 26 September 2026, 11:00 AM, Chaayos Logix City Centre, Noida",
      },
    ],
  },
  {
    // NOTE: the poster carries no edition number; #8 is inferred from the
    // sequence (#7 on 8 Aug, #9 on 26 Sep). Confirm and edit if needed.
    slug: "cpc-08-open-forum-east-of-kailash",
    number: 8,
    title: "Great Ideas Start with a Simple Conversation",
    subtitle: "An open forum for meaningful conversations on ideas that matter.",
    dateISO: "2026-09-05",
    time: "11:00 AM",
    venue: {
      name: "Chaayos Cafe",
      address:
        "Unit No. 17, Ground, Zuari House, D Block, East of Kailash, New Delhi, Delhi 110065",
    },
    theme: "Open to all — everyone is welcome.",
    themes: [
      "Open Forum",
      "Diverse Perspectives",
      "New Ideas",
      "Real Connections",
      "Positive Impact",
    ],
    posters: [
      {
        src: "/posters/cpc-08-open-to-all-east-of-kailash.png",
        width: 1536,
        height: 1024,
        alt: "Poster for Chai Par Charcha, Saturday 5 September 2026, 11:00 AM, Chaayos Cafe, East of Kailash, New Delhi. Open to all.",
      },
    ],
  },
  {
    slug: "cpc-07-hosted-by-vishal-goyal",
    number: 7,
    title: "Real People. Real Conversations. Real Impact.",
    subtitle: "Meaningful conversations over chai.",
    dateISO: "2026-08-08",
    time: "11:00 AM onwards",
    venue: {
      name: "Dali by COMDEZ — Where Art Meets Experience",
      address: "C3/56, Ground Floor, C-Block, Sector 31, Noida – 201301",
    },
    theme: "Ideas for the future in the age of AI.",
    themes: [
      "Meaningful Conversations",
      "Insightful Dialogue",
      "Ideas for the Future",
      "Curated Network",
    ],
    summary:
      "A gathering of leaders, entrepreneurs, investors, innovators and changemakers for meaningful conversations over chai.",
    speakers: [
      {
        name: "Vishal Goyal",
        role: "Founder & Creative Director · Host",
        bio: "Leader. Mentor. Community Builder. Catalyst for Conversations that Matter.",
      },
    ],
    posters: [
      {
        src: "/posters/cpc-07-hosted-by-vishal-goyal.png",
        width: 1536,
        height: 1024,
        alt: "Poster for Chai Par Charcha #7, hosted by Vishal Goyal, Saturday 8 August 2026, Dali by COMDEZ, Sector 31, Noida",
      },
    ],
  },
  {
    // NOTE: edition number inferred from the file name supplied; the poster
    // is an "Dialogue Journey" infographic and shows no date or venue yet.
    slug: "cpc-06-dialogue-journey",
    number: 6,
    title: "Dialogue Journey",
    subtitle: "A journey of conversations that create impact.",
    theme: "Different perspectives. Shared purpose. Lasting impact.",
    themes: [
      "Open Minds",
      "Respect",
      "Curiosity",
      "Collaboration",
      "Impact",
    ],
    summary:
      "A journey from morning departure through dialogue sessions, a nature walk and bonfire conversations, to a declaration workshop, a signing ceremony and a commitment to action.",
    status: "past",
    posters: [
      {
        src: "/posters/cpc-06-dialogue-journey.jpeg",
        width: 1280,
        height: 853,
        alt: "Dialogue Journey infographic: eight stages from morning departure to commitment to action",
      },
    ],
  },
  {
    slug: "cpc-05-valueflow-conversations",
    number: 5,
    title: "ValueFlow Conversations",
    subtitle: "Creating Flow from Ideas to Impact",
    dateISO: "2026-06-28",
    time: "11:00 AM",
    venue: {
      name: "Chaayos Cafe",
      address: "Ground Floor, Logix City Centre Mall, Sector 32, Noida",
    },
    theme: "Discussion areas through the lens of ValueFlow.",
    themes: [
      "Product & Startup Thinking",
      "AI-Enabled Innovation",
      "Building High-Performance Teams",
      "Creating Sustainable Value Streams",
      "From Activity Metrics to Outcome Metrics",
      "Applying ValueFlow Thinking in Business & Life",
    ],
    posters: [
      {
        src: "/posters/cpc-05-valueflow-conversations.jpeg",
        width: 800,
        height: 533,
        alt: "Poster for Chai Par Charcha #5: ValueFlow Conversations, 28 June 2026, 11:00 AM, Chaayos Cafe, Logix City Centre Mall, Noida",
      },
    ],
  },
  {
    // NOTE: the supplied poster is cropped — the session title and the date,
    // time and venue are not visible. Fill these in once confirmed.
    slug: "cpc-04-agile-high-performing",
    number: 4,
    title: "Building Agile, High-Performing …",
    subtitle: "Exclusive session",
    status: "past",
    posters: [
      {
        src: "/posters/cpc-04-agile-high-performing.png",
        width: 1280,
        height: 720,
        alt: "Poster for Chai Par Charcha #4: Exclusive session on Building Agile, High-Performing …",
      },
    ],
  },
  {
    // NOTE: the poster shows "10th May" without a year. 2026 is assumed from
    // the surrounding editions — confirm and edit if needed.
    slug: "cpc-03-entrepreneur-ecosystem",
    number: 3,
    title: "Building a Strong Entrepreneur Ecosystem",
    subtitle: "Conversations that Brew Ideas, Build Futures.",
    dateISO: "2026-05-10",
    time: "11:00 AM",
    venue: {
      name: "Chaayos Cafe",
      address: "Ground Floor, Logix City Centre Mall, Sector 32, Noida",
    },
    theme: "Founders, students, professionals and investors on the startup world.",
    themes: [
      "Key challenges entrepreneurs face & how to overcome early pitfalls",
      "AI-based startups — opportunities, challenges & what's next",
      "The future of entrepreneurship & a deep dive with experts",
      "Network. Share. Learn. Grow together.",
    ],
    posters: [
      {
        src: "/posters/cpc-03-entrepreneur-ecosystem.jpeg",
        width: 480,
        height: 720,
        alt: "Poster for Chai Par Charcha #3: Building a Strong Entrepreneur Ecosystem, 10th May, 11:00 AM, Chaayos Cafe, Logix City Centre Mall, Noida",
      },
    ],
  },
  {
    slug: "cpc-02-from-chaos-to-flow",
    number: 2,
    title: "From Chaos to Flow",
    subtitle: "A closed-group discussion for clearer thinking and better outcomes.",
    dateISO: "2026-04-11",
    time: "11:00 AM",
    venue: { name: "Noida" },
    theme: "Exploring the ValueFlow perspective.",
    summary:
      "Real conversations. No presentations. No pitches. Just practitioners, sharing what works.",
    posters: [
      {
        src: "/posters/cpc-02-from-chaos-to-flow-square.jpeg",
        width: 800,
        height: 800,
        alt: "Poster: From Chaos to Flow — a closed-group discussion, Noida, 11 April 2026, 11:00 AM",
      },
      {
        src: "/posters/cpc-02-from-chaos-to-flow-wide.png",
        width: 1280,
        height: 720,
        alt: "Banner for Chai Par Charcha #2: From Chaos to Flow — meetup, closed group discussion",
      },
    ],
  },
];
