"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { hx } from "@/data/site";
import { galleryTabs, type GalleryImage } from "@/data/gallery";

/**
 * Webflow's tabs + lightbox are pure JS, and that JS is not loaded here, so
 * both behaviours are reimplemented in React against the exact class contract
 * that ships in hairlux.css — no new CSS.
 *
 * Notes on two deliberate element choices:
 *
 * - Tab links are real `<button>`s. `.tab-link` declares its own background,
 *   padding, radius and font, so it fully overrides the UA button appearance
 *   and there is no visual regression.
 * - Lightbox triggers stay `<a>`, but with a real `href` pointing at the
 *   full-resolution image instead of the reference's dead `href="#"`. They are
 *   already keyboard operable as links, and they degrade to opening the image
 *   directly if JS fails. A `<button>` would regress here: `.gallery-lightbox`
 *   sets no padding or background, so the UA button defaults would inset the
 *   image inside the grid cell, and fixing that would need new CSS.
 * - The three lightbox controls follow Webflow's own output: `role="button"`
 *   nodes with `tabindex`, keyboard handlers and aria-labels. `.w-lightbox-*`
 *   controls are icon-only background images with no background-color of their
 *   own, so a real `<button>` would paint the UA button face behind the icon.
 */

const NOSCROLL = "w-lightbox-noscroll";

export function GalleryTabs() {
  const uid = useId();
  const [active, setActive] = useState(0);
  /** Index into the active tab's images, or null when the lightbox is closed. */
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [mounted, setMounted] = useState(false);

  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const triggerRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLDivElement>(null);
  /** The tile that opened the lightbox, so focus can be handed back. */
  const lastTriggerKey = useRef<string | null>(null);

  const items = galleryTabs[active].images;
  const isOpen = openIndex !== null;

  useEffect(() => setMounted(true), []);

  const close = useCallback(() => setOpenIndex(null), []);

  const step = useCallback(
    (delta: number) =>
      setOpenIndex((i) =>
        i === null ? i : (i + delta + items.length) % items.length,
      ),
    [items.length],
  );

  // Switching tabs changes the lightbox set out from under it, so close first.
  useEffect(() => {
    setOpenIndex(null);
  }, [active]);

  useEffect(() => {
    if (!isOpen) return;

    const root = document.documentElement;
    root.classList.add(NOSCROLL);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        close();
        return;
      }
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        step(-1);
        return;
      }
      if (e.key === "ArrowRight") {
        e.preventDefault();
        step(1);
        return;
      }
      if (e.key !== "Tab") return;

      // Focus trap across the dialog's own focusable nodes.
      const nodes = dialogRef.current?.querySelectorAll<HTMLElement>(
        '[tabindex="0"], a[href]',
      );
      if (!nodes || nodes.length === 0) return;
      const list = Array.from(nodes);
      const first = list[0];
      const last = list[list.length - 1];
      const current = document.activeElement as HTMLElement | null;

      if (e.shiftKey && (current === first || !dialogRef.current?.contains(current))) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && current === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    closeRef.current?.focus();

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      root.classList.remove(NOSCROLL);
    };
  }, [isOpen, close, step]);

  // Hand focus back to the tile that opened the dialog.
  useEffect(() => {
    if (isOpen) return;
    const key = lastTriggerKey.current;
    if (!key) return;
    lastTriggerKey.current = null;
    triggerRefs.current[key]?.focus();
  }, [isOpen]);

  const onTabKeyDown = (e: React.KeyboardEvent, index: number) => {
    const last = galleryTabs.length - 1;
    let next: number | null = null;
    if (e.key === "ArrowRight") next = index === last ? 0 : index + 1;
    else if (e.key === "ArrowLeft") next = index === 0 ? last : index - 1;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = last;
    if (next === null) return;
    e.preventDefault();
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  /** Enter/Space activation for the `role="button"` lightbox controls. */
  const onControlKeyDown = (e: React.KeyboardEvent, action: () => void) => {
    if (e.key !== "Enter" && e.key !== " ") return;
    e.preventDefault();
    action();
  };

  const openAt = (tabIndex: number, imageIndex: number) => {
    lastTriggerKey.current = `${tabIndex}-${imageIndex}`;
    setOpenIndex(imageIndex);
  };

  const current: GalleryImage | null = openIndex === null ? null : items[openIndex];

  return (
    <>
      <div className="gallery-tabs w-tabs">
        <div className="tabs-menu w-tab-menu" role="tablist" aria-label="Gallery categories">
          {galleryTabs.map((tab, i) => (
            <button
              key={tab.slug}
              type="button"
              ref={(el) => {
                tabRefs.current[i] = el;
              }}
              className={`tab-link w-inline-block w-tab-link${i === active ? " w--current" : ""}`}
              data-w-tab={tab.dataWTab}
              role="tab"
              id={`${uid}-tab-${tab.slug}`}
              aria-controls={`${uid}-panel-${tab.slug}`}
              aria-selected={i === active}
              tabIndex={i === active ? 0 : -1}
              onClick={() => setActive(i)}
              onKeyDown={(e) => onTabKeyDown(e, i)}
            >
              <div>{tab.label}</div>
            </button>
          ))}
        </div>

        <div className="w-tab-content">
          {galleryTabs.map((tab, i) => (
            <div
              key={tab.slug}
              className={`w-tab-pane${i === active ? " w--tab-active" : ""}`}
              data-w-tab={tab.dataWTab}
              role="tabpanel"
              id={`${uid}-panel-${tab.slug}`}
              aria-labelledby={`${uid}-tab-${tab.slug}`}
            >
              <div className="w-layout-grid grid-tab-gallery">
                {tab.images.map((img, j) => (
                  <a
                    key={`${tab.slug}-${img.file}`}
                    ref={(el) => {
                      triggerRefs.current[`${i}-${j}`] = el;
                    }}
                    href={hx(img.full)}
                    className="gallery-lightbox w-inline-block w-lightbox"
                    aria-haspopup="dialog"
                    aria-label={`Open larger image: ${img.alt}`}
                    onClick={(e) => {
                      e.preventDefault();
                      openAt(i, j);
                    }}
                  >
                    <img src={hx(img.file)} alt={img.alt} className="gallery-image" />
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {mounted && current &&
        createPortal(
          <div
            ref={dialogRef}
            className="w-lightbox-backdrop"
            style={{ opacity: 1 }}
            role="dialog"
            aria-modal="true"
            aria-label={`${current.alt}. Image ${(openIndex ?? 0) + 1} of ${items.length}.`}
            onClick={(e) => {
              // Only a click on the empty backdrop closes; the figure advances.
              if (e.target === e.currentTarget) close();
            }}
          >
            <div
              className="w-lightbox-container"
              onClick={(e) => {
                if (e.target === e.currentTarget) close();
              }}
            >
              <div className="w-lightbox-content w-lightbox-group">
                <div className="w-lightbox-view" style={{ opacity: 1 }}>
                  <div className="w-lightbox-frame">
                    <figure className="w-lightbox-figure" onClick={() => step(1)}>
                      <img
                        className="w-lightbox-img w-lightbox-image"
                        src={hx(current.full)}
                        alt={current.alt}
                      />
                    </figure>
                  </div>
                </div>
              </div>

              <div className="w-lightbox-strip">
                {items.map((img, i) => (
                  <a
                    key={img.file}
                    href={hx(img.full)}
                    className="w-lightbox-item"
                    aria-label={`Show image ${i + 1}: ${img.alt}`}
                    aria-current={i === openIndex ? "true" : undefined}
                    onClick={(e) => {
                      e.preventDefault();
                      setOpenIndex(i);
                    }}
                  >
                    <div
                      className={`w-lightbox-thumbnail${i === openIndex ? " w-lightbox-active" : ""}`}
                    >
                      <img
                        className="w-lightbox-thumbnail-image w-lightbox-tall"
                        src={hx(img.file)}
                        alt=""
                      />
                    </div>
                  </a>
                ))}
              </div>

              <div
                className="w-lightbox-control w-lightbox-left"
                role="button"
                tabIndex={0}
                aria-label="Previous image"
                onClick={() => step(-1)}
                onKeyDown={(e) => onControlKeyDown(e, () => step(-1))}
              />
              <div
                className="w-lightbox-control w-lightbox-right"
                role="button"
                tabIndex={0}
                aria-label="Next image"
                onClick={() => step(1)}
                onKeyDown={(e) => onControlKeyDown(e, () => step(1))}
              />
              <div
                ref={closeRef}
                className="w-lightbox-control w-lightbox-close"
                role="button"
                tabIndex={0}
                aria-label="Close lightbox"
                onClick={close}
                onKeyDown={(e) => onControlKeyDown(e, close)}
              />
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
