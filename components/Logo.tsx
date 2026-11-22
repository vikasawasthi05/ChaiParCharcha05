import { siteConfig } from "@/data/site-config";
import { ChaiGlass } from "./ChaiGlass";

type Props = {
  variant?: "inline" | "stacked";
  tone?: "dark" | "light";
  className?: string;
};

/**
 * Wordmark built from the chai-glass motif. To use the official logo artwork
 * instead, drop it into /public/images/brand and swap this component's
 * contents for a next/image — every page uses this one component.
 */
export function Logo({ variant = "inline", tone = "dark", className = "" }: Props) {
  const text = tone === "dark" ? "text-coffee" : "text-cream";
  const sub = tone === "dark" ? "text-chai-dark" : "text-saffron";

  if (variant === "stacked") {
    return (
      <div className={`flex flex-col items-center text-center ${className}`}>
        <ChaiGlass className="h-16 w-auto" steam={false} />
        <p
          className={`mt-2 font-display text-2xl font-extrabold uppercase leading-[0.95] tracking-tight ${text}`}
        >
          Chai Par
          <br />
          Charcha
        </p>
        <p lang="hi" className={`mt-1.5 text-xs font-medium ${sub}`}>
          {siteConfig.taglineHindi}
        </p>
      </div>
    );
  }

  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <ChaiGlass className="h-10 w-auto" steam={false} />
      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-[1.05rem] font-extrabold uppercase tracking-tight ${text}`}
        >
          Chai Par Charcha
        </span>
        <span lang="hi" className={`mt-1 text-[0.68rem] font-medium ${sub}`}>
          {siteConfig.taglineHindi}
        </span>
      </span>
    </span>
  );
}
