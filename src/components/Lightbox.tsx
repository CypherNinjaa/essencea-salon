"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { hx } from "@/data/site";

export type LightboxImage = { src: string; alt: string };

/**
 * Stand-in for Webflow's lightbox JS. The reference ships the full
 * .w-lightbox-* stylesheet but no script, so the markup contract below is
 * copied verbatim from Webflow's runtime output and only the values Webflow
 * animates (backdrop / view opacity, arrow display) are set inline.
 *
 * `children` is a render function handed an `open(index)` callback, so each
 * page keeps its own trigger layout — the home page splits its three images
 * across two grids, the gallery page uses one.
 */
export function Lightbox({
  images,
  children,
}: {
  images: LightboxImage[];
  children: (open: (index: number) => void) => React.ReactNode;
}) {
  const [index, setIndex] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  const isOpen = index !== null;

  const open = useCallback((i: number) => setIndex(i), []);
  const close = useCallback(() => setIndex(null), []);

  const step = useCallback(
    (delta: number) =>
      setIndex((i) =>
        i === null ? i : (i + delta + images.length) % images.length,
      ),
    [images.length],
  );

  // Move focus in on open, restore it on close, and keep Escape / arrow keys
  // working while the dialog is up.
  useEffect(() => {
    if (!isOpen) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      else if (e.key === "ArrowLeft") step(-1);
      else if (e.key === "ArrowRight") step(1);
    };
    document.addEventListener("keydown", onKey);
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
      previouslyFocused?.focus();
    };
  }, [isOpen, close, step]);

  const current = index === null ? null : images[index];
  const many = images.length > 1;

  return (
    <>
      {children(open)}

      {/* Portalled: .w-lightbox-backdrop is position:fixed, and an ancestor
          <Reveal> sets will-change/transform, which would trap it. */}
      {isOpen && current
        ? createPortal(
            <div
              className="w-lightbox-backdrop"
              style={{ opacity: 1 }}
              onClick={(e) => {
                if (e.target === e.currentTarget) close();
              }}
            >
              <div
                role="dialog"
                aria-modal="true"
                aria-label="Gallery image viewer"
                className="w-lightbox-container"
              >
                <div className="w-lightbox-content">
                  <div className="w-lightbox-view" style={{ opacity: 1 }}>
                    <figure className="w-lightbox-frame w-lightbox-figure">
                      <img
                        src={current.src}
                        alt={current.alt}
                        className="w-lightbox-img w-lightbox-image"
                      />
                    </figure>
                  </div>

                  {many && (
                    <>
                      <button
                        type="button"
                        aria-label="Previous image"
                        onClick={() => step(-1)}
                        className="w-lightbox-control w-lightbox-left"
                        style={{ display: "block", border: 0 }}
                      />
                      <button
                        type="button"
                        aria-label="Next image"
                        onClick={() => step(1)}
                        className="w-lightbox-control w-lightbox-right"
                        style={{ display: "block", border: 0 }}
                      />
                    </>
                  )}

                  <button
                    ref={closeRef}
                    type="button"
                    aria-label="Close gallery viewer"
                    onClick={close}
                    className="w-lightbox-control w-lightbox-close"
                    style={{ border: 0 }}
                  />
                </div>
              </div>
            </div>,
            document.body,
          )
        : null}
    </>
  );
}

/** Convenience helper: build the prop array from /public/hx basenames. */
export const toLightboxImages = (
  items: { file: string; alt: string }[],
): LightboxImage[] => items.map((i) => ({ src: hx(i.file), alt: i.alt }));
