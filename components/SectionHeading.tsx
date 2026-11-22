import type { ReactNode } from "react";

type Props = {
  eyebrow?: string;
  title: ReactNode;
  children?: ReactNode;
  align?: "left" | "center";
  tone?: "dark" | "light";
  as?: "h1" | "h2";
  id?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  children,
  align = "left",
  tone = "dark",
  as: Tag = "h2",
  id,
}: Props) {
  const center = align === "center";
  return (
    <header className={`max-w-3xl ${center ? "mx-auto text-center" : ""}`}>
      {eyebrow && (
        <p
          className={`mb-3 text-sm font-semibold uppercase tracking-[0.18em] ${
            tone === "dark" ? "text-burnt" : "text-saffron"
          }`}
        >
          {eyebrow}
        </p>
      )}
      <Tag
        id={id}
        className={`font-display text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl ${
          tone === "dark" ? "text-coffee" : "text-cream"
        }`}
      >
        {title}
      </Tag>
      {children && (
        <p
          className={`mt-5 text-lg leading-relaxed ${
            tone === "dark" ? "text-coffee/75" : "text-cream/80"
          }`}
        >
          {children}
        </p>
      )}
    </header>
  );
}
