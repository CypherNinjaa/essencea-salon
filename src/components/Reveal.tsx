"use client";

import { useEffect, useRef, useState, type ElementType, type ReactNode } from "react";

type Direction = "up" | "down" | "left" | "right" | "scale" | "fade";

/**
 * Stand-in for Webflow's IX2 "scroll into view" interaction: the reference
 * markup ships `style="opacity:0"` inline and animates it on intersection.
 * Transition/offset values live in globals.css under [data-reveal].
 */
export function Reveal({
  as: Tag = "div",
  direction = "up",
  delay = 0,
  className,
  children,
  ...rest
}: {
  as?: ElementType;
  direction?: Direction;
  delay?: number;
  className?: string;
  children?: ReactNode;
} & Record<string, unknown>) {
  const ref = useRef<HTMLElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || shown) return;
    // No IntersectionObserver (very old browsers) — show rather than strand the
    // content at opacity:0, since globals.css has already hidden it.
    if (typeof IntersectionObserver === "undefined") {
      setShown(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -60px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [shown]);

  return (
    <Tag
      ref={ref}
      data-reveal={direction === "fade" ? "" : direction}
      className={[className, shown ? "is-visible" : ""].filter(Boolean).join(" ")}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
      {...rest}
    >
      {children}
    </Tag>
  );
}
