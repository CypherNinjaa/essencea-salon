"use client";

import { Lightbox, type LightboxImage } from "@/components/Lightbox";
import { Reveal } from "@/components/Reveal";
import { galleryTabs } from "@/data/gallery";
import { hx } from "@/data/site";

/**
 * Home page "Our work" grid. Shows the first three frames from the gallery's
 * curated "all" set; the full gallery page has the complete set. Tiles open
 * the shared lightbox on the full-resolution JPG twin, as on /gallery.
 */
const best = galleryTabs[0].images.slice(0, 3);
const lightboxImages: LightboxImage[] = best.map((image) => ({
  src: hx(image.full),
  alt: image.alt,
}));

export function HomeWorkGrid() {
  return (
    <Lightbox images={lightboxImages}>
      {(open) => (
        <Reveal className="hp-work-grid" direction="up">
          {best.map((image, i) => (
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
