import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight, Ticket } from "lucide-react";
import type { CpcEvent } from "@/data/events";
import { registerHref } from "@/lib/events";

type Variant = "primary" | "secondary" | "light" | "saffron";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-[0.95rem] font-semibold transition duration-200 focus-visible:outline-offset-4";

const variants: Record<Variant, string> = {
  primary:
    "bg-forest text-cream shadow-card hover:bg-forest-deep hover:-translate-y-0.5",
  secondary:
    "border-2 border-forest/70 text-forest hover:bg-forest hover:text-cream",
  light:
    "border-2 border-cream/60 text-cream hover:bg-cream hover:text-forest",
  saffron:
    "bg-saffron text-coffee shadow-card hover:bg-[#f0b050] hover:-translate-y-0.5",
};

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
  arrow?: boolean;
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className = "",
  arrow = false,
}: ButtonLinkProps) {
  const external = /^https?:\/\//.test(href);
  const cls = `${base} ${variants[variant]} ${className}`;
  const content = (
    <>
      {children}
      {arrow && <ArrowRight aria-hidden className="h-4 w-4" />}
    </>
  );
  return external ? (
    <a href={href} className={cls} target="_blank" rel="noopener noreferrer">
      {content}
    </a>
  ) : (
    <Link href={href} className={cls}>
      {content}
    </Link>
  );
}

type RegisterProps = {
  event?: CpcEvent | null;
  children?: ReactNode;
  variant?: Variant;
  className?: string;
};

/**
 * Every "register / join" call-to-action goes through here, so the
 * registration destination is controlled in one place (see registerHref()).
 */
export function RegisterButton({
  event,
  children = "Join the Community",
  variant = "primary",
  className = "",
}: RegisterProps) {
  const href = registerHref(event);

  if (!href) {
    return (
      <span
        role="note"
        className={`${base} cursor-default border-2 border-dashed border-chai/50 bg-parchment/60 text-chai-dark ${className}`}
      >
        <Ticket aria-hidden className="h-4 w-4" />
        Registration opening soon
      </span>
    );
  }

  return (
    <ButtonLink href={href} variant={variant} className={className} arrow>
      {children}
    </ButtonLink>
  );
}
