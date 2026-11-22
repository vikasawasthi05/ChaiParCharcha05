/**
 * Gallery photographs, grouped by event edition.
 *
 * To add photographs:
 *   1. Put the original files in /public/images/gallery/<event-slug>/
 *      (keep the original quality — Next.js optimises them on delivery).
 *   2. Add them under that event's slug below. `width` and `height` are the
 *      pixel size of the original file; they reserve space so the layout
 *      never jumps while images lazy-load.
 *
 * The key MUST match an event `slug` in data/events.ts. The gallery page,
 * its event filters and the homepage "Moments" strip all read from here.
 *
 * Example:
 *
 *   "cpc-10-ai-in-the-enterprise": [
 *     {
 *       src: "/images/gallery/cpc-10-ai-in-the-enterprise/group-photo.jpg",
 *       width: 3000,
 *       height: 2000,
 *       alt: "Attendees laughing together around a café table",
 *       caption: "Optional caption",
 *     },
 *   ],
 *
 * No event photographs have been supplied yet, so this is intentionally empty
 * (the site shows a friendly empty state instead of stock imagery).
 */

export type GalleryPhoto = {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption?: string;
};

export const gallery: Record<string, GalleryPhoto[]> = {
  "cpc-11-enterprise-and-b2b-sales": [
    {
      "src": "/images/gallery/cpc-11-enterprise-and-b2b-sales/group-over-coffee.jpg",
      "width": 1280,
      "height": 960,
      "alt": "Five attendees seated together at a mall café table with coffee and pastries"
    },
    {
      "src": "/images/gallery/cpc-11-enterprise-and-b2b-sales/conversation-around-table.jpg",
      "width": 1280,
      "height": 960,
      "alt": "Attendees in conversation around a wooden table, with a speaker showing a booklet"
    },
    {
      "src": "/images/gallery/cpc-11-enterprise-and-b2b-sales/conversation-portrait.jpg",
      "width": 960,
      "height": 1280,
      "alt": "Attendees leaning in to discuss a booklet during the conversation"
    }
  ],
  "cpc-02-from-chaos-to-flow": [
    {
      "src": "/images/gallery/cpc-02-from-chaos-to-flow/recap-collage.jpg",
      "width": 480,
      "height": 720,
      "alt": "Recap collage from From Chaos to Flow: handwritten notes on the table and small groups in conversation"
    },
    {
      "src": "/images/gallery/cpc-02-from-chaos-to-flow/group-selfie-chaayos-entrance.jpg",
      "width": 800,
      "height": 600,
      "alt": "Attendees taking a group selfie outside Chaayos at Logix City Centre"
    },
    {
      "src": "/images/gallery/cpc-02-from-chaos-to-flow/group-selfie-peace-signs.jpg",
      "width": 480,
      "height": 216,
      "alt": "Attendees making peace signs in a group selfie at a café table"
    }
  ],
  "cpc-03-entrepreneur-ecosystem": [
    {
      "src": "/images/gallery/cpc-03-entrepreneur-ecosystem/group-with-poster-banner.jpg",
      "width": 800,
      "height": 533,
      "alt": "Attendees standing beside the Chai Par Charcha #3 poster banner at Chaayos"
    },
    {
      "src": "/images/gallery/cpc-03-entrepreneur-ecosystem/group-photo-chaayos.jpg",
      "width": 480,
      "height": 360,
      "alt": "Attendees posing together at Chaayos after the conversation"
    }
  ],
  "cpc-04-agile-high-performing": [
    {
      "src": "/images/gallery/cpc-04-agile-high-performing/table-conversation.jpg",
      "width": 480,
      "height": 360,
      "alt": "Attendees in conversation around café tables at Chaayos"
    },
    {
      "src": "/images/gallery/cpc-04-agile-high-performing/group-photo-chaayos-mural.jpg",
      "width": 480,
      "height": 360,
      "alt": "Attendees posing together in front of the Chaayos mural"
    }
  ],
  "cpc-05-valueflow-conversations": [
    {
      "src": "/images/gallery/cpc-05-valueflow-conversations/group-photo-chaayos-entrance.jpg",
      "width": 800,
      "height": 600,
      "alt": "Attendees posing together outside Chaayos at Logix City Centre"
    },
    {
      "src": "/images/gallery/cpc-05-valueflow-conversations/snacks-and-selfie.jpg",
      "width": 480,
      "height": 360,
      "alt": "Attendees sharing chai and snacks at a table"
    }
  ],
  "cpc-06-dialogue-journey": [
    {
      "src": "/images/gallery/cpc-06-dialogue-journey/mussoorie-dialogue-banner.jpg",
      "width": 800,
      "height": 640,
      "alt": "Participants seated in front of The Mussoorie Dialogue 2026 banner"
    },
    {
      "src": "/images/gallery/cpc-06-dialogue-journey/declaration-signing.jpg",
      "width": 1280,
      "height": 960,
      "alt": "Participants holding their framed declarations after the signing ceremony"
    },
    {
      "src": "/images/gallery/cpc-06-dialogue-journey/dialogue-laughter.jpg",
      "width": 480,
      "height": 360,
      "alt": "Two participants laughing together during a conversation at a café"
    }
  ],
  "cpc-07-hosted-by-vishal-goyal": [
    {
      "src": "/images/gallery/cpc-07-hosted-by-vishal-goyal/opening-remarks.jpg",
      "width": 800,
      "height": 600,
      "alt": "A host addressing guests around a long wooden table with chai and snacks"
    },
    {
      "src": "/images/gallery/cpc-07-hosted-by-vishal-goyal/around-the-table.jpg",
      "width": 800,
      "height": 792,
      "alt": "Guests seated together around a live-edge wooden table"
    }
  ],
  "cpc-09-the-mussoorie-declaration": [
    {
      "src": "/images/gallery/cpc-09-the-mussoorie-declaration/group-photo-chaayos-wall.jpg",
      "width": 480,
      "height": 360,
      "alt": "Participants standing in front of the Chaayos wall logo"
    },
    {
      "src": "/images/gallery/cpc-09-the-mussoorie-declaration/curators-in-conversation.jpg",
      "width": 800,
      "height": 600,
      "alt": "Curators in discussion around café tables with chai"
    }
  ],
  "cpc-10-ai-in-the-enterprise": [
    {
      "src": "/images/gallery/cpc-10-ai-in-the-enterprise/cinnabon-selfie.jpg",
      "width": 480,
      "height": 360,
      "alt": "Five attendees smiling in a group selfie over coffee"
    },
    {
      "src": "/images/gallery/cpc-10-ai-in-the-enterprise/book-exchange.jpg",
      "width": 800,
      "height": 600,
      "alt": "Two attendees exchanging a book at the mall café"
    }
  ]
};
