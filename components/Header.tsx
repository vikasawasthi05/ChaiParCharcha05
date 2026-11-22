"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { siteConfig } from "@/data/site-config";
import { Logo } from "./Logo";

function JoinLink({ href, className }: { href: string; className: string }) {
  const external = /^https?:\/\//.test(href);
  return external ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      Join the Community
    </a>
  ) : (
    <Link href={href} className={className}>
      Join the Community
    </Link>
  );
}

export function Header() {
  const pathname = usePathname();
  // The menu is "open" only for the route it was opened on, so it closes
  // automatically on navigation without needing an effect.
  const [openAt, setOpenAt] = useState<string | null>(null);
  const open = openAt === pathname;

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  const links = siteConfig.nav.filter((n) => n.href !== "/join");
  // "Join the Community" opens the registration form (Google Form) in a new tab.
  // If no form URL is configured it falls back to the /join page.
  const joinHref = siteConfig.registrationUrl || "/join";

  return (
    <header className="sticky top-0 z-50 border-b border-sand/70 bg-cream/90 backdrop-blur-md">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-2 focus:rounded-md focus:bg-forest focus:px-4 focus:py-2 focus:text-cream"
      >
        Skip to content
      </a>
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3 sm:px-8">
        <Link href="/" aria-label="Chai Par Charcha — home">
          <Logo priority />
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          {links.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={`rounded-full px-4 py-2 text-[0.95rem] font-medium transition-colors ${
                isActive(item.href)
                  ? "bg-parchment text-coffee"
                  : "text-coffee/75 hover:bg-parchment/70 hover:text-coffee"
              }`}
            >
              {item.label}
            </Link>
          ))}
          <JoinLink
            href={joinHref}
            className="ml-2 rounded-full bg-forest px-5 py-2.5 text-[0.95rem] font-semibold text-cream shadow-card transition hover:bg-forest-deep"
          />
        </nav>

        <button
          type="button"
          className="rounded-full p-2.5 text-coffee hover:bg-parchment md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpenAt(open ? null : pathname)}
        >
          {open ? <X className="h-6 w-6" aria-hidden /> : <Menu className="h-6 w-6" aria-hidden />}
        </button>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="border-t border-sand/70 bg-cream px-5 pb-6 pt-3 md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {links.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={`block rounded-xl px-4 py-3 text-lg font-medium ${
                    isActive(item.href) ? "bg-parchment text-coffee" : "text-coffee/80"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li className="pt-3">
              <JoinLink
                href={joinHref}
                className="block rounded-full bg-forest px-5 py-3.5 text-center text-lg font-semibold text-cream"
              />
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
