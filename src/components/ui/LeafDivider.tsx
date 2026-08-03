"use client";

import { useRef } from "react";
import { useInView } from "framer-motion";

export function LeafDivider({ className = "" }: { className?: string }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <div ref={ref} className={`flex items-center justify-center gap-3 ${className}`}>
      <span
        className="h-px bg-gradient-to-r from-transparent to-gold transition-all duration-1000 ease-out"
        style={{ width: isInView ? 60 : 0 }}
      />
      <svg
        width="18"
        height="22"
        viewBox="0 0 18 22"
        fill="none"
        className="text-gold flex-shrink-0 opacity-60"
      >
        <path
          d="M9 22C9 22 1 16 1 9C1 4.5 4.5 1 9 1C13.5 1 17 4.5 17 9C17 16 9 22 9 22Z"
          stroke="currentColor"
          strokeWidth="1.5"
          fill="none"
        />
        <path
          d="M9 18C9 18 5 13 5 9C5 6.8 6.8 5 9 5C11.2 5 13 6.8 13 9C13 13 9 18 9 18Z"
          fill="currentColor"
          opacity="0.3"
        />
      </svg>
      <span
        className="h-px bg-gradient-to-l from-transparent to-gold transition-all duration-1000 ease-out"
        style={{ width: isInView ? 60 : 0 }}
      />
    </div>
  );
}
