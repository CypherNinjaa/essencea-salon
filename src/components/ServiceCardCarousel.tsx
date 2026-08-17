"use client";

import { useEffect, useState } from "react";
import { hx } from "@/data/site";

interface ServiceCardCarouselProps {
  images: string[];
  title: string;
  height?: string | number;
}

export function ServiceCardCarousel({
  images,
  title,
  height = 260,
}: ServiceCardCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (!images || images.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 3500);
    return () => clearInterval(interval);
  }, [images]);

  if (!images || images.length === 0) return null;

  const resolvePath = (src: string) =>
    src.startsWith("/") ? src : hx(src);

  return (
    <div
      className="service-carousel-wrap"
      style={{
        position: "relative",
        width: "100%",
        height: typeof height === "number" ? `${height}px` : height,
        borderRadius: "var(--border-radius--md, 16px)",
        overflow: "hidden",
        backgroundColor: "var(--color--gray-3, #f5f5f5)",
      }}
    >
      {images.map((src, index) => (
        <div
          key={src}
          style={{
            position: "absolute",
            inset: 0,
            opacity: index === currentIndex ? 1 : 0,
            transition: "opacity 0.6s ease-in-out",
            pointerEvents: index === currentIndex ? "auto" : "none",
          }}
        >
          <img
            src={resolvePath(src)}
            alt={`${title} - image ${index + 1}`}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "center 20%",
            }}
          />
        </div>
      ))}

      {/* Navigation Controls if multiple images */}
      {images.length > 1 && (
        <>
          {/* Left Arrow */}
          <button
            type="button"
            aria-label="Previous Image"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
            }}
            style={{
              position: "absolute",
              left: "8px",
              top: "50%",
              transform: "translateY(-50%)",
              width: "28px",
              height: "28px",
              borderRadius: "50%",
              backgroundColor: "rgba(16, 22, 14, 0.6)",
              color: "#ffffff",
              border: "none",
              cursor: "pointer",
              display: "grid",
              placeItems: "center",
              fontSize: "14px",
              zIndex: 3,
              backdropFilter: "blur(4px)",
            }}
          >
            ‹
          </button>

          {/* Right Arrow */}
          <button
            type="button"
            aria-label="Next Image"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              setCurrentIndex((prev) => (prev + 1) % images.length);
            }}
            style={{
              position: "absolute",
              right: "8px",
              top: "50%",
              transform: "translateY(-50%)",
              width: "28px",
              height: "28px",
              borderRadius: "50%",
              backgroundColor: "rgba(16, 22, 14, 0.6)",
              color: "#ffffff",
              border: "none",
              cursor: "pointer",
              display: "grid",
              placeItems: "center",
              fontSize: "14px",
              zIndex: 3,
              backdropFilter: "blur(4px)",
            }}
          >
            ›
          </button>

          {/* Dot Indicators */}
          <div
            style={{
              position: "absolute",
              bottom: "10px",
              left: "50%",
              transform: "translateX(-50%)",
              display: "flex",
              gap: "6px",
              zIndex: 3,
            }}
          >
            {images.map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Go to slide ${i + 1}`}
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setCurrentIndex(i);
                }}
                style={{
                  width: i === currentIndex ? "16px" : "6px",
                  height: "6px",
                  borderRadius: "3px",
                  backgroundColor: i === currentIndex ? "#ffffff" : "rgba(255, 255, 255, 0.5)",
                  border: "none",
                  cursor: "pointer",
                  transition: "all 0.3s ease",
                }}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
