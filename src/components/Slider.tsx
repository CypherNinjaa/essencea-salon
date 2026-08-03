"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";

/**
 * Reimplementation of the Webflow slider used for services and testimonials.
 * Keeps the reference class contract (.w-slider / .w-slider-mask / .w-slide /
 * .w-slider-arrow-left / .w-slider-arrow-right) so hairlux.css applies as-is.
 * Slides are fixed-width and translate horizontally, matching Webflow's
 * "slide" behaviour rather than a fade.
 */
export function Slider({
  slides,
  className = "",
  maskClassName = "",
  slideClassName = "",
  leftArrowClassName = "left-arrow",
  rightArrowClassName = "right-arrow",
  arrowIcon,
  ariaLabel = "Slider",
}: {
  slides: ReactNode[];
  className?: string;
  maskClassName?: string;
  slideClassName?: string;
  leftArrowClassName?: string;
  rightArrowClassName?: string;
  arrowIcon?: { left: ReactNode; right: ReactNode };
  ariaLabel?: string;
}) {
  const [index, setIndex] = useState(0);
  const [perView, setPerView] = useState(1);
  const maskRef = useRef<HTMLDivElement>(null);
  const firstSlideRef = useRef<HTMLDivElement>(null);

  // Webflow sizes the mask in CSS (e.g. .service-mask { width: 450px }) and
  // shows however many slides fit the viewport. Measure instead of hardcoding.
  useEffect(() => {
    const measure = () => {
      const mask = maskRef.current;
      const slide = firstSlideRef.current;
      if (!mask || !slide) return;
      const slideW = slide.getBoundingClientRect().width;
      if (!slideW) return;
      setPerView(Math.max(1, Math.round(mask.getBoundingClientRect().width / slideW)));
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [slides.length]);

  const maxIndex = Math.max(0, slides.length - perView);
  useEffect(() => {
    setIndex((i) => Math.min(i, maxIndex));
  }, [maxIndex]);

  const prev = useCallback(
    () => setIndex((i) => (i <= 0 ? maxIndex : i - 1)),
    [maxIndex],
  );
  const next = useCallback(
    () => setIndex((i) => (i >= maxIndex ? 0 : i + 1)),
    [maxIndex],
  );

  const slideWidth = firstSlideRef.current?.getBoundingClientRect().width ?? 0;

  return (
    <div
      className={`w-slider ${className}`}
      role="region"
      aria-roledescription="carousel"
      aria-label={ariaLabel}
    >
      <div ref={maskRef} className={`w-slider-mask ${maskClassName}`}>
        <div
          style={{
            display: "flex",
            transform: `translate3d(-${index * slideWidth}px, 0, 0)`,
            transition: "transform 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
            height: "100%",
          }}
        >
          {slides.map((slide, i) => (
            <div
              key={i}
              ref={i === 0 ? firstSlideRef : undefined}
              className={`w-slide ${slideClassName}`}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${slides.length}`}
              aria-hidden={i < index || i >= index + perView}
              style={{ flex: "0 0 auto", whiteSpace: "normal" }}
            >
              {slide}
            </div>
          ))}
        </div>
      </div>
      <button
        type="button"
        onClick={prev}
        aria-label="Previous slide"
        className={`w-slider-arrow-left ${leftArrowClassName}`}
        style={{ border: 0, cursor: "pointer", padding: 0 }}
      >
        {arrowIcon?.left}
      </button>
      <button
        type="button"
        onClick={next}
        aria-label="Next slide"
        className={`w-slider-arrow-right ${rightArrowClassName}`}
        style={{ border: 0, cursor: "pointer", padding: 0 }}
      >
        {arrowIcon?.right}
      </button>
    </div>
  );
}
