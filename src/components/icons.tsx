/**
 * Inline SVG icons for the home page and footer.
 *
 * The reference stylesheet predates icon libraries, and the two icon packages
 * in package.json are otherwise unused, so these are hand-inlined — no bundle
 * cost, and `fill`/`stroke` inherit from the parent via currentColor. Brand
 * marks (WhatsApp, Instagram, Facebook) are their official glyph paths.
 */
type IconProps = {
  className?: string;
  /** Box edge in px; icons are square. Defaults to 20. */
  size?: number;
};

function Svg({
  className,
  size = 20,
  viewBox = "0 0 24 24",
  children,
  filled = false,
}: IconProps & {
  viewBox?: string;
  children: React.ReactNode;
  filled?: boolean;
}) {
  return (
    <svg
      viewBox={viewBox}
      width={size}
      height={size}
      className={className}
      aria-hidden="true"
      focusable="false"
      {...(filled
        ? { fill: "currentColor" }
        : {
            fill: "none",
            stroke: "currentColor",
            strokeWidth: 1.8,
            strokeLinecap: "round" as const,
            strokeLinejoin: "round" as const,
          })}
    >
      {children}
    </svg>
  );
}

export function WhatsAppIcon({ className, size = 20 }: IconProps) {
  return (
    <Svg className={className} size={size} filled>
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.64.08-.3-.15-1.25-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.06 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2-1.41.25-.7.25-1.29.17-1.42-.07-.13-.27-.2-.57-.35z" />
      <path d="M12 2A10 10 0 0 0 3.5 17.2L2 22l4.94-1.46A10 10 0 1 0 12 2zm0 18.2a8.16 8.16 0 0 1-4.16-1.14l-.3-.18-3.07.9.92-3-.2-.31A8.2 8.2 0 1 1 12 20.2z" />
    </Svg>
  );
}

export function InstagramIcon({ className, size = 20 }: IconProps) {
  return (
    <Svg className={className} size={size}>
      <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
      <circle cx="12" cy="12" r="4.25" />
      <circle cx="17.4" cy="6.6" r="0.9" fill="currentColor" stroke="none" />
    </Svg>
  );
}

export function FacebookIcon({ className, size = 20 }: IconProps) {
  return (
    <Svg className={className} size={size} filled>
      <path d="M13.5 21v-7.2h2.42l.36-2.8H13.5V9.2c0-.81.23-1.36 1.39-1.36h1.49V5.35c-.26-.03-1.14-.11-2.16-.11-2.14 0-3.6 1.3-3.6 3.7V11H8.2v2.8h2.42V21h2.88z" />
    </Svg>
  );
}

export function YouTubeIcon({ className, size = 20 }: IconProps) {
  return (
    <Svg className={className} size={size} filled>
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </Svg>
  );
}

export function PhoneIcon({ className, size = 20 }: IconProps) {
  return (
    <Svg className={className} size={size}>
      <path d="M5.5 3h3l1.8 4.6-2.1 1.6a13.4 13.4 0 0 0 6.6 6.6l1.6-2.1L21 15.5v3a2.5 2.5 0 0 1-2.7 2.5C10.2 20.4 3.6 13.8 3 5.7A2.5 2.5 0 0 1 5.5 3z" />
    </Svg>
  );
}

export function MapPinIcon({ className, size = 20 }: IconProps) {
  return (
    <Svg className={className} size={size}>
      <path d="M12 21s-6.5-5.3-6.5-10.2A6.5 6.5 0 0 1 12 4.3a6.5 6.5 0 0 1 6.5 6.5C18.5 15.7 12 21 12 21z" />
      <circle cx="12" cy="10.8" r="2.3" />
    </Svg>
  );
}

export function ClockIcon({ className, size = 20 }: IconProps) {
  return (
    <Svg className={className} size={size}>
      <circle cx="12" cy="12" r="8.75" />
      <path d="M12 7.25V12l3.2 1.9" />
    </Svg>
  );
}

export function ScissorsIcon({ className, size = 20 }: IconProps) {
  return (
    <Svg className={className} size={size}>
      <circle cx="6" cy="6.5" r="2.5" />
      <circle cx="6" cy="17.5" r="2.5" />
      <path d="M8.1 8.2 20 19M8.1 15.8 20 5M14.3 12.7l1.6 1.5" />
    </Svg>
  );
}

export function SparklesIcon({ className, size = 20 }: IconProps) {
  return (
    <Svg className={className} size={size}>
      <path d="M12 4l1.7 4.6L18.5 10l-4.8 1.4L12 16l-1.7-4.6L5.5 10l4.8-1.4L12 4z" />
      <path d="M18.5 15.5l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8.8-2zM6 16l.6 1.6 1.6.6-1.6.6L6 20.4l-.6-1.6-1.6-.6 1.6-.6L6 16z" />
    </Svg>
  );
}

export function PaletteIcon({ className, size = 20 }: IconProps) {
  return (
    <Svg className={className} size={size}>
      <path d="M12 3.5a8.5 8.5 0 1 0 0 17h1.3a2.2 2.2 0 0 0 1.6-3.7 2.2 2.2 0 0 1 1.6-3.7h2A8.5 8.5 0 0 0 12 3.5z" />
      <circle cx="7.8" cy="10.4" r="0.9" fill="currentColor" stroke="none" />
      <circle cx="10.6" cy="7.4" r="0.9" fill="currentColor" stroke="none" />
      <circle cx="14.2" cy="7.6" r="0.9" fill="currentColor" stroke="none" />
    </Svg>
  );
}

export function ArrowRightIcon({ className, size = 20 }: IconProps) {
  return (
    <Svg className={className} size={size}>
      <path d="M4.5 12h15M13.5 6l6 6-6 6" />
    </Svg>
  );
}

export function SearchIcon({ className, size = 18 }: IconProps) {
  return (
    <Svg className={className} size={size}>
      <circle cx="11" cy="11" r="7" />
      <path d="M21 21l-4.35-4.35" />
    </Svg>
  );
}

export function ExpandIcon({ className, size = 18 }: IconProps) {
  return (
    <Svg className={className} size={size}>
      <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
    </Svg>
  );
}

