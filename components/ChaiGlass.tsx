type Props = {
  className?: string;
  /** Animated steam wisps (disabled automatically for reduced motion). */
  steam?: boolean;
  title?: string;
};

/**
 * The recurring "cutting chai" glass motif — a small tapered glass of chai
 * with ridges and optional rising steam.
 */
export function ChaiGlass({ className, steam = true, title }: Props) {
  return (
    <svg
      viewBox="0 0 120 170"
      className={className}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      fill="none"
    >
      {steam && (
        <g stroke="#a8632a" strokeWidth="3" strokeLinecap="round" opacity="0.8">
          <path className="steam" d="M44 36c-7-7 6-12-1-20" />
          <path className="steam steam-2" d="M60 34c-7-8 7-14 0-24" />
          <path className="steam steam-3" d="M76 36c-7-7 6-12-1-20" />
        </g>
      )}
      {/* chai */}
      <path
        d="M27 62h66l-5.2 78.5c-.5 7-5.4 11.5-12.4 11.5H44.6c-7 0-11.9-4.5-12.4-11.5Z"
        fill="#c2701f"
      />
      {/* foam */}
      <path
        d="M27 62h66l-.9 13.5c-9 4-19 4-33 0s-23 .5-31.2-.5Z"
        fill="#e8b878"
      />
      {/* glass outline */}
      <path
        d="M22 50h76l-6.2 91c-.6 8.6-6.6 14-15 14H43.2c-8.4 0-14.4-5.4-15-14Z"
        stroke="#3a2418"
        strokeWidth="3.5"
        strokeLinejoin="round"
        fill="#fffaf0"
        fillOpacity="0.18"
      />
      {/* ridges (the "cutting" glass) */}
      <g stroke="#3a2418" strokeWidth="2" strokeLinecap="round" opacity="0.45">
        <path d="M42 84l2 56" />
        <path d="M54 84l1 60" />
        <path d="M66 84l-1 60" />
        <path d="M78 84l-2 56" />
      </g>
      {/* highlight */}
      <path
        d="M31 58l5 78"
        stroke="#fffaf0"
        strokeWidth="3"
        strokeLinecap="round"
        opacity="0.55"
      />
    </svg>
  );
}
