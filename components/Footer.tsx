import Link from "next/link";
import { siteConfig } from "@/data/site-config";
import { Logo } from "./Logo";
import { InstagramIcon, LinkedInIcon } from "./SocialIcons";

export function Footer() {
  const year = new Date().getFullYear();
  const range =
    year > siteConfig.copyrightFromYear
      ? `${siteConfig.copyrightFromYear}–${year}`
      : `${year}`;
  const org = siteConfig.organisation;

  return (
    <footer className="bg-forest text-cream">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo layout="stack" tone="light" />
          <p className="mt-6 font-display text-2xl font-semibold">{siteConfig.tagline}</p>
          <p className="mt-2 text-saffron">{siteConfig.philosophy.join(" ")}</p>
        </div>

        <nav aria-label="Footer">
          <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-saffron">
            Explore
          </h2>
          <ul className="mt-4 space-y-2.5">
            {siteConfig.nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-cream/85 underline-offset-4 hover:text-cream hover:underline"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-saffron">
            Follow
          </h2>
          <ul className="mt-4 flex gap-3">
            <li>
              <a
                href={siteConfig.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chai Par Charcha on LinkedIn"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-cream/30 hover:bg-cream hover:text-forest"
              >
                <LinkedInIcon className="h-5 w-5" />
              </a>
            </li>
            {siteConfig.social.instagram ? (
            <li>
              <a
                href={siteConfig.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chai Par Charcha on Instagram"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-cream/30 hover:bg-cream hover:text-forest"
              >
                <InstagramIcon className="h-5 w-5" />
              </a>
            </li>
            ) : null}
          </ul>
          <p className="mt-8 text-sm text-cream/75">A community initiative by</p>
          <p className="font-display text-lg font-semibold">
            {org.url ? (
              <a href={org.url} target="_blank" rel="noopener noreferrer" className="hover:underline">
                {org.name}
              </a>
            ) : (
              org.name
            )}
          </p>
        </div>
      </div>
      <div className="border-t border-cream/15">
        <p className="mx-auto max-w-6xl px-5 py-5 text-sm text-cream/65 sm:px-8">
          © {range} {siteConfig.name} (also searched as Chai Pe Charcha · <span lang="hi">चाय पर चर्चा</span>
          ). A community initiative by {org.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
