import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { Button } from "@/components/ui/Button";
import { LeafDivider } from "@/components/ui/LeafDivider";
import { serviceCategories } from "@/data/services";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Services — Essencea Unisex Salon",
  description:
    "Explore Essencea's full range of services: hair styling, skincare, spa, bridal makeup, men's grooming, nail art, and more. View prices and book online.",
};

export default function ServicesPage() {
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
          <span className="eyebrow inline-block mb-3">What We Offer</span>
          <h1
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-white"
            style={{ fontFamily: "var(--font-cormorant)" }}
          >
            Our Services
          </h1>
        </div>
      </section>

      {/* Service Cards */}
      <section className="section-spacing bg-cream">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-6">
            {serviceCategories.map((category, i) => (
              <AnimatedSection key={category.id} delay={i * 0.05}>
                <div
                  id={category.slug}
                  className="group relative rounded-2xl overflow-hidden cursor-pointer"
                >
                  {/* Background Image */}
                  <div className="relative h-[280px] md:h-[350px]">
                    <Image
                      src={category.image}
                      alt={category.name}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-black/20 group-hover:from-black/80 transition-all duration-500" />
                  </div>

                  {/* Content Overlay */}
                  <div className="absolute inset-0 flex items-center">
                    <div className="px-8 md:px-12 max-w-xl">
                      <h2
                        className="text-3xl md:text-4xl font-bold text-white mb-3"
                        style={{ fontFamily: "var(--font-cormorant)" }}
                      >
                        {category.name}
                      </h2>
                      <p
                        className="text-sm md:text-base text-gray-200 mb-6 max-w-md"
                        style={{ fontFamily: "var(--font-jost)" }}
                      >
                        {category.description}
                      </p>

                      {/* Service tags */}
                      <div className="flex flex-wrap gap-2 mb-6">
                        {category.services.slice(0, 4).map((service) => (
                          <span
                            key={service.id}
                            className="px-3 py-1 rounded-full bg-white/10 backdrop-blur-sm text-xs text-white/90 border border-white/10"
                            style={{ fontFamily: "var(--font-jost)" }}
                          >
                            {service.name} · {service.price}
                          </span>
                        ))}
                        {category.services.length > 4 && (
                          <span
                            className="px-3 py-1 rounded-full bg-gold/20 text-xs text-gold border border-gold/30"
                            style={{ fontFamily: "var(--font-jost)" }}
                          >
                            +{category.services.length - 4} more
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-2 text-gold group-hover:gap-3 transition-all duration-300">
                        <span
                          className="text-sm font-medium"
                          style={{ fontFamily: "var(--font-jost)" }}
                        >
                          View Details
                        </span>
                        <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                      </div>
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Services Grid */}
      <section className="section-spacing bg-white">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          {serviceCategories.map((category, ci) => (
            <div key={category.id} className="mb-16 last:mb-0">
              <AnimatedSection>
                <div className="flex items-center gap-4 mb-8">
                  <span className="eyebrow">{category.name}</span>
                  <span className="flex-1 h-px bg-gold/15" />
                </div>
              </AnimatedSection>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {category.services.map((service, si) => (
                  <AnimatedSection
                    key={service.id}
                    delay={si * 0.05}
                  >
                    <div className="group p-6 rounded-2xl border border-gray-200/60 hover:border-gold/30 hover:shadow-xl hover:shadow-gold/5 transition-all duration-500 bg-white">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h3
                            className="text-lg font-semibold text-salon-black group-hover:text-gold transition-colors"
                            style={{ fontFamily: "var(--font-cormorant)" }}
                          >
                            {service.name}
                          </h3>
                          <p
                            className="text-sm text-gray-400 mt-1"
                            style={{ fontFamily: "var(--font-jost)" }}
                          >
                            {service.description}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                        <div className="flex items-center gap-4">
                          <span
                            className="text-lg font-bold text-gold"
                            style={{ fontFamily: "var(--font-cormorant)" }}
                          >
                            {service.price}
                          </span>
                          <span
                            className="text-xs text-gray-400 flex items-center gap-1"
                            style={{ fontFamily: "var(--font-jost)" }}
                          >
                            <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            {service.duration}
                          </span>
                        </div>
                        <Link
                          href="/booking"
                          className="text-xs font-medium text-gold hover:text-gold-dark transition-colors"
                          style={{ fontFamily: "var(--font-jost)" }}
                        >
                          Book →
                        </Link>
                      </div>
                    </div>
                  </AnimatedSection>
                ))}
              </div>

              {ci < serviceCategories.length - 1 && (
                <LeafDivider className="mt-14" />
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="relative py-20 overflow-hidden">
        <Image
          src="https://cdn.prod.website-files.com/673b32698a2959171dee6dfc/67484939dce8dc12e3e9dd7f_about-image-04.avif"
          alt=""
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-salon-black/80" />
        <div className="relative z-10 max-w-[800px] mx-auto px-4 text-center">
          <AnimatedSection>
            <h2
              className="text-3xl md:text-4xl font-bold text-white mb-5"
              style={{ fontFamily: "var(--font-cormorant)" }}
            >
              Transform Your Look Today
            </h2>
            <p
              className="text-base text-gray-300 mb-8"
              style={{ fontFamily: "var(--font-jost)" }}
            >
              Ready to experience the Essencea difference? Book your appointment
              now.
            </p>
            <Button href="/booking">Book Now</Button>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}
