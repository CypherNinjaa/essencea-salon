"use client";

import { Lightbox, type LightboxImage } from "@/components/Lightbox";
import { Reveal } from "@/components/Reveal";
import { images } from "@/data/gallery";
import { hx } from "@/data/site";

/**
 * Home page "Our work" grid.
 * Displays a curated, diverse showcase across our 3 signature crafts:
 * 1. Airbrush Bridal Makeup
 * 2. Hair Up-Do & Festive Styling
 * 3. Custom Gel Nail Art & Extensions
 */
const curatedHomeWork = [
  images.bridal1,
  images.updo1,
  images.nail1,
];

const lightboxImages: LightboxImage[] = curatedHomeWork.map((image) => ({
  src: hx(image.full),
  alt: image.alt,
}));

export function HomeWorkGrid() {
  return (
    <Lightbox images={lightboxImages}>
      {(open) => (
        <Reveal className="hp-work-grid" direction="up">
          {curatedHomeWork.map((image, i) => (
            <button
              key={image.file}
              type="button"
              className="hp-work-tile"
              onClick={() => open(i)}
              aria-label={`View larger: ${image.alt}`}
            >
              <img src={hx(image.file)} alt={image.alt} loading="lazy" />
            </button>
          ))}
        </Reveal>
      )}
    </Lightbox>
  );
}
