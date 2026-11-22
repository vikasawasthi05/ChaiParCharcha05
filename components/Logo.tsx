import Image from "next/image";
import { siteConfig } from "@/data/site-config";

/** The official logo artwork (transparent PNG, cropped to the artwork). */
const LOGO = {
  src: "/images/brand/chai-par-charcha-logo.png",
  width: 1000,
  height: 589,
  alt: "Chai Par Charcha",
};

type Props = {
  /** "row": logo with the Hindi tagline beside it (header). "stack": tagline below (hero, footer). */
  layout?: "row" | "stack";
  size?: "md" | "lg";
  /** Use "light" on dark backgrounds — the logo is placed on a cream badge. */
  tone?: "dark" | "light";
  priority?: boolean;
  className?: string;
};

const heights = {
  row: { md: "h-14 sm:h-16", lg: "h-20" },
  stack: { md: "h-20", lg: "h-28 sm:h-32" },
};

/**
 * The Chai Par Charcha logo plus the Hindi tagline, always shown together.
 * To change the artwork, replace public/images/brand/chai-par-charcha-logo.png
 * (and update width/height above if the proportions change).
 */
export function Logo({
  layout = "row",
  size = "md",
  tone = "dark",
  priority = false,
  className = "",
}: Props) {
  const light = tone === "light";
  const image = (
    <Image
      src={LOGO.src}
      alt={LOGO.alt}
      width={LOGO.width}
      height={LOGO.height}
      sizes="200px"
      priority={priority}
      className={`${heights[layout][size]} w-auto`}
    />
  );

  const tagline = (
    <span
      lang="hi"
      className={`font-medium leading-snug ${
        layout === "row" ? "text-[0.7rem] sm:text-sm" : "text-sm sm:text-base"
      } ${light ? "text-saffron" : "text-chai-dark"}`}
    >
      {siteConfig.taglineHindi}
    </span>
  );

  if (layout === "stack") {
    return (
      <span className={`inline-flex flex-col items-start gap-2 ${className}`}>
        {light ? (
          <span className="rounded-2xl bg-cream px-4 py-3">{image}</span>
        ) : (
          image
        )}
        {tagline}
      </span>
    );
  }

  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      {light ? <span className="rounded-xl bg-cream px-2.5 py-1.5">{image}</span> : image}
      <span aria-hidden className={`hidden h-8 w-px sm:block ${light ? "bg-cream/30" : "bg-sand"}`} />
      <span className="max-w-[7.5rem] sm:max-w-none">{tagline}</span>
    </span>
  );
}
