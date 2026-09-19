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
  style?: React.CSSProperties;
  /** Box edge in px; icons are square. Defaults to 20. */
  size?: number;
};

function Svg({
  className,
  style,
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
      style={style}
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

export function GithubIcon({ className, size = 20 }: IconProps) {
  return (
    <Svg className={className} size={size} filled>
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0 0 22 12.017C22 6.484 17.522 2 12 2z" />
    </Svg>
  );
}

export function LinkedinIcon({ className, size = 20 }: IconProps) {
  return (
    <Svg className={className} size={size} filled>
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </Svg>
  );
}

export function HashnodeIcon({ className, size = 20 }: IconProps) {
  return (
    <Svg className={className} size={size} filled>
      <path d="M22.351 8.01a4.986 4.986 0 0 0-.877-1.472l-3.99-3.99A4.986 4.986 0 0 0 15.99.711a5.034 5.034 0 0 0-1.748-.68 5.093 5.093 0 0 0-2.484 0 5.034 5.034 0 0 0-1.748.68 4.986 4.986 0 0 0-1.494 1.837l-3.99 3.99A4.986 4.986 0 0 0 3.649 8.01a5.093 5.093 0 0 0 0 7.98 4.986 4.986 0 0 0 .877 1.472l3.99 3.99a4.986 4.986 0 0 0 1.494 1.837 5.034 5.034 0 0 0 1.748.68 5.093 5.093 0 0 0 2.484 0 5.034 5.034 0 0 0 1.748-.68 4.986 4.986 0 0 0 1.494-1.837l3.99-3.99a4.986 4.986 0 0 0 .877-1.472 5.093 5.093 0 0 0 0-7.98zM12 16a4 4 0 1 1 4-4 4 4 0 0 1-4 4z" />
    </Svg>
  );
}

export function GlobeIcon({ className, size = 20 }: IconProps) {
  return (
    <Svg className={className} size={size}>
      <circle cx="12" cy="12" r="10" />
      <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </Svg>
  );
}

export function CodeIcon({ className, size = 20 }: IconProps) {
  return (
    <Svg className={className} size={size}>
      <path d="m16 18 6-6-6-6M8 6l-6 6 6 6" />
    </Svg>
  );
}

export function ExternalLinkIcon({ className, size = 16 }: IconProps) {
  return (
    <Svg className={className} size={size}>
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14 21 3" />
    </Svg>
  );
}

