"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ExpandIcon } from "@/components/icons";
import { galleryTabs, type GalleryImage } from "@/data/gallery";
import { hx } from "@/data/site";

const NOSCROLL = "w-lightbox-noscroll";

export function GalleryTabs() {
  const uid = useId();
  const [active, setActive] = useState(0);
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [mounted, setMounted] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const railRef = useRef<HTMLDivElement>(null);
  const triggerRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLDivElement>(null);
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

  const handleTabChange = (index: number) => {
    if (index === active) return;
    setIsTransitioning(true);
    setActive(index);
    setOpenIndex(null);

    // Auto-scroll active tab into center view on mobile devices
    const targetTab = tabRefs.current[index];
    if (targetTab && railRef.current) {
      targetTab.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
        inline: "center",
      });
    }

    setTimeout(() => {
      setIsTransitioning(false);
    }, 240);
  };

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
    handleTabChange(next);
    tabRefs.current[next]?.focus();
  };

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
      <div className="gallery-section-wrapper">
        {/* Luxury Modern Chip / Pill Filter Rail */}
        <div className="gallery-filter-container">
          <div
            ref={railRef}
            className="gallery-filter-rail"
            role="tablist"
            aria-label="Gallery category filters"
          >
            {galleryTabs.map((tab, i) => {
              const isActive = i === active;
              return (
                <button
                  key={tab.slug}
                  type="button"
                  ref={(el) => {
                    tabRefs.current[i] = el;
                  }}
                  className={`gallery-filter-chip ${isActive ? "is-active" : ""}`}
                  role="tab"
                  id={`${uid}-tab-${tab.slug}`}
                  aria-controls={`${uid}-panel-${tab.slug}`}
                  aria-selected={isActive}
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => handleTabChange(i)}
                  onKeyDown={(e) => onTabKeyDown(e, i)}
                >
                  <span className="gallery-chip-label">{tab.label}</span>
                  <span className="gallery-chip-count">{tab.count}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Gallery Image Grid with Smooth Fade/Scale Transition */}
        <div className="gallery-grid-container">
          {galleryTabs.map((tab, i) => {
            if (i !== active) return null;
            return (
              <div
                key={tab.slug}
                className={`gallery-tab-pane ${isTransitioning ? "is-switching" : "is-active"}`}
                role="tabpanel"
                id={`${uid}-panel-${tab.slug}`}
                aria-labelledby={`${uid}-tab-${tab.slug}`}
              >
                <div className="grid-tab-gallery">
                  {tab.images.map((img, j) => (
                    <a
                      key={`${tab.slug}-${img.file}-${j}`}
                      ref={(el) => {
                        triggerRefs.current[`${i}-${j}`] = el;
                      }}
                      href={hx(img.full)}
                      className="gallery-lightbox"
                      aria-haspopup="dialog"
                      aria-label={`Open photo: ${img.alt}`}
                      onClick={(e) => {
                        e.preventDefault();
                        openAt(i, j);
                      }}
                    >
                      <img
                        src={hx(img.file)}
                        alt={img.alt}
                        className="gallery-image"
                        loading={j < 4 ? "eager" : "lazy"}
                      />
                      <div className="gallery-image-hover-overlay">
                        <span className="gallery-zoom-icon">
                          <ExpandIcon size={15} />
                        </span>
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal */}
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
                    key={`${img.file}-${i}`}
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
