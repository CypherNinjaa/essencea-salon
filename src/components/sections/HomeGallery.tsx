"use client";

import Link from "next/link";
import { Lightbox, toLightboxImages } from "@/components/Lightbox";
import { Reveal } from "@/components/Reveal";
import { hx } from "@/data/site";
import { SHAPE_1, galleryImages } from "@/data/home";

const images = toLightboxImages(galleryImages);

/**
 * `.gallery-item` — two grids whose three `.gallery-lightbox` anchors all feed
 * the same lightbox set, so the whole block lives inside one <Lightbox>.
 * Triggers are real <button>s carrying the reference's classes (the reference's
 * `href="#"` anchors are inert without Webflow's lightbox script).
 */
export function HomeGallery() {
  return (
    <div className="gallery-item">
      <Lightbox images={images}>
        {(open) => (
          <>
            <Reveal className="w-layout-grid grid-gallery-one" direction="up">
              {[0, 1].map((i) => (
                <GalleryTrigger key={i} index={i} open={open} />
              ))}
            </Reveal>

            <Reveal className="w-layout-grid grid-gallery-two" direction="up">
              <GalleryTrigger index={2} open={open} />

              <div className="gallery-info">
                <h2 className="gallery-title">
                  Where creativity meets luxury, and every look is a
                  masterpiece.
                </h2>
                <Link href="/gallery" className="button-primary-1 w-button">
                  View gallery
                </Link>
                <div className="gallery-shape-item">
                  <img src={hx(SHAPE_1)} alt="" className="gallery-shape-one" />
                  <img src={hx(SHAPE_1)} alt="" className="gallery-shape-two" />
                </div>
              </div>
            </Reveal>
          </>
        )}
      </Lightbox>
    </div>
  );
}

function GalleryTrigger({
  index,
  open,
}: {
  index: number;
  open: (index: number) => void;
}) {
  const image = galleryImages[index];
  return (
    <button
      type="button"
      onClick={() => open(index)}
      aria-label={`Open image ${index + 1} of ${galleryImages.length} full size`}
      className="gallery-lightbox w-inline-block w-lightbox"
      style={{ background: "transparent" }}
    >
      <img src={hx(image.file)} alt={image.alt} className="gallery-image" />
    </button>
  );
}
