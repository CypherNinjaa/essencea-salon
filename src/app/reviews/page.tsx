import type { Metadata } from "next";
import { Reveal } from "@/components/Reveal";
import { TestimonialSlider } from "@/components/sections/TestimonialSlider";
import { reviewsArePlaceholder, testimonials } from "@/data/home";
import { hx, site } from "@/data/site";

export const metadata: Metadata = {
  title: `Reviews | ${site.fullName}`,
  description:
    "Read what Essencea Unisex Salon clients in Patna say about their hair, skin, spa, bridal and grooming experiences.",
  /* Placeholder reviews must never be indexed or shared as if they were real. */
  robots: reviewsArePlaceholder ? { index: false, follow: false } : undefined,
};

export default function ReviewsPage() {
  return (
    <>
      <div className="hero-inner-section">
        <div className="container-small w-container">
          <div className="hero-inner-title-wrap">
            <h1 className="hero-inner-title">What clients say</h1>
          </div>
        </div>
      </div>

      {reviewsArePlaceholder && (
        <Reveal
          as="section"
          className="pricing-simple-section"
          style={{ paddingBottom: 60 }}
          direction="fade"
        >
          <div className="w-layout-blockcontainer container-small w-container">
            <div className="pricing-content">
              <div className="pricing-item-wrap" style={{ display: "block" }}>
                <h2 className="pricing-title">Reviews are still being collected</h2>
                <p className="no-margin">
                  The testimonials below are placeholders — they are not real
                  customer reviews, so please do not treat them as genuine. Call
                  us on <a href={site.phoneHref}>{site.phone}</a> and we will be
                  happy to talk you through what clients typically tell us after
                  their visits.
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      )}

      <Reveal
        as="section"
        className="testimonial-section section-spacing"
        direction="fade"
      >
        <div className="w-layout-blockcontainer container w-container">
          <div className="section-title text-center">
            <h2 className="no-margin">Client experiences</h2>
          </div>
          <TestimonialSlider />
        </div>
      </Reveal>

      {/* .testimonial-simple-* is the reference's card treatment. It exists in
          the stylesheet but appears on no reference page, so there is no DOM
          blueprint to copy — the nesting below follows what the CSS itself
          requires (flex column item, star, title wrap, description, and the
          absolutely-positioned decorative corner). */}
      <section className="testimonial-simple-section section-spacing-bottom">
        <div className="w-layout-blockcontainer container w-container">
          <Reveal className="section-title text-center" direction="fade">
            <h2>Individual reviews</h2>
          </Reveal>
          <Reveal className="w-layout-grid grid-testimonial-simple" direction="up">
            {testimonials.map((review, i) => (
              <div key={i} className="testimonial-simple-item">
                <img
                  src={hx("6745629d67670e6da3705f30_star.svg")}
                  loading="lazy"
                  alt=""
                  className="testimonial-star"
                />
                <p className="testimonial-description">{review.text}</p>
                <div className="testimonial-simple-image-wrap">
                  <img
                    src={hx(review.image)}
                    loading="lazy"
                    alt=""
                    className="testimonial-image"
                  />
                  <div className="testimonial-simple-title-wrap">
                    <div className="testimonial-title">{review.name}</div>
                    <div>{review.service}</div>
                  </div>
                </div>
                <div className="testimonial-decorative-item">
                  <img
                    src={hx("673dad3d71e0f65e1b93121b_shape-01.svg")}
                    loading="lazy"
                    alt=""
                    className="testimonial-simple-shape-one"
                  />
                  <img
                    src={hx("673dad3d71e0f65e1b93121b_shape-01.svg")}
                    loading="lazy"
                    alt=""
                    className="testimonial-simple-shape-two"
                  />
                </div>
              </div>
            ))}
          </Reveal>
        </div>
      </section>
    </>
  );
}
