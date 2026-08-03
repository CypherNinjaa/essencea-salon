"use client";

import { useState } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { galleryImages } from "@/data/blog";
import { LeafDivider } from "@/components/ui/LeafDivider";

const categories = ["All", ...Array.from(new Set(galleryImages.map((img) => img.category)))];

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered =
    activeCategory === "All"
      ? galleryImages
      : galleryImages.filter((img) => img.category === activeCategory);

  const openLightbox = (index: number) => setLightboxIndex(index);
  const closeLightbox = () => setLightboxIndex(null);

  const navigateLightbox = (direction: "prev" | "next") => {
    if (lightboxIndex === null) return;
    if (direction === "prev") {
      setLightboxIndex(lightboxIndex === 0 ? filtered.length - 1 : lightboxIndex - 1);
    } else {
      setLightboxIndex(lightboxIndex === filtered.length - 1 ? 0 : lightboxIndex + 1);
    }
  };

  return (
    <>
      {/* Inner Hero */}
      <section className="relative pt-32 pb-16 md:pt-40 md:pb-20 bg-salon-black overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <Image
            src="https://cdn.prod.website-files.com/673b32698a2959171dee6dfc/67443cd86e3ecdde753d61cb_offer-bg.avif"
            alt=""
            fill
            className="object-cover"
          />
        </div>
        <div className="relative z-10 max-w-[800px] mx-auto px-4 text-center">
          <span className="eyebrow inline-block mb-3">Our Work</span>
          <h1
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-white"
            style={{ fontFamily: "var(--font-cormorant)" }}
          >
            Gallery
          </h1>
        </div>
      </section>

      {/* Gallery */}
      <section className="section-spacing bg-cream">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          {/* Filter tabs */}
          <AnimatedSection className="flex flex-wrap items-center justify-center gap-3 mb-10">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  activeCategory === cat
                    ? "bg-gold-gradient text-white shadow-md shadow-gold/20"
                    : "bg-white text-gray-400 border border-gray-200 hover:border-gold/30 hover:text-gold"
                }`}
                style={{ fontFamily: "var(--font-jost)" }}
              >
                {cat}
              </button>
            ))}
          </AnimatedSection>

          <LeafDivider className="mb-10" />

          {/* Masonry Grid */}
          <motion.div
            layout
            className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5"
          >
            <AnimatePresence mode="popLayout">
              {filtered.map((img, i) => (
                <motion.div
                  key={img.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4, delay: i * 0.03 }}
                  className="break-inside-avoid group cursor-pointer"
                  onClick={() => openLightbox(i)}
                >
                  <div className="relative rounded-2xl overflow-hidden">
                    <Image
                      src={img.url}
                      alt={img.caption}
                      width={600}
                      height={i % 3 === 0 ? 600 : 400}
                      className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-500 flex items-center justify-center">
                      <span
                        className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-white text-sm font-medium px-4 py-2 rounded-full bg-gold/80 backdrop-blur-sm"
                        style={{ fontFamily: "var(--font-jost)" }}
                      >
                        {img.caption}
                      </span>
                    </div>
                    <span
                      className="absolute bottom-3 left-3 px-3 py-1 rounded-full bg-black/40 backdrop-blur-sm text-white text-xs"
                      style={{ fontFamily: "var(--font-jost)" }}
                    >
                      {img.category}
                    </span>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-xl flex items-center justify-center p-4"
            onClick={closeLightbox}
          >
            <button
              onClick={closeLightbox}
              className="absolute top-6 right-6 w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors"
              aria-label="Close lightbox"
            >
              <X className="w-5 h-5" />
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                navigateLightbox("prev");
              }}
              className="absolute left-4 md:left-8 w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors"
              aria-label="Previous image"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <motion.div
              key={lightboxIndex}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              className="relative max-w-4xl max-h-[80vh] rounded-2xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={filtered[lightboxIndex].url}
                alt={filtered[lightboxIndex].caption}
                width={1200}
                height={800}
                className="w-auto h-auto max-h-[80vh] object-contain"
              />
              <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
                <p
                  className="text-white text-sm"
                  style={{ fontFamily: "var(--font-jost)" }}
                >
                  {filtered[lightboxIndex].caption}
                </p>
              </div>
            </motion.div>

            <button
              onClick={(e) => {
                e.stopPropagation();
                navigateLightbox("next");
              }}
              className="absolute right-4 md:right-8 w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors"
              aria-label="Next image"
            >
              <ChevronRight className="w-5 h-5" />
            </button>

            <div
              className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/50 text-sm"
              style={{ fontFamily: "var(--font-jost)" }}
            >
              {lightboxIndex + 1} / {filtered.length}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
