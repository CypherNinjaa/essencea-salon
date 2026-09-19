import type { Metadata } from "next";
import { Reveal } from "@/components/Reveal";
import { JsonLd } from "@/components/JsonLd";
import { TestimonialSlider } from "@/components/sections/TestimonialSlider";
import { testimonials } from "@/data/home";
import { hx, site } from "@/data/site";
import { getBreadcrumbSchema, getReviewSchema, SITE_URL } from "@/data/seo";

export const metadata: Metadata = {
  title: "Client Reviews | Essencea Unisex Salon Patna Ratings",
  description:
    "Read 5-star customer reviews and testimonials for hair styling, airbrush bridal makeup and skincare services at Essencea Unisex Salon in Patna.",
  alternates: {
    canonical: "/reviews/",
  },
  openGraph: {
    title: "Client Reviews | Essencea Unisex Salon Patna Ratings",
    description:
      "Read 5-star customer reviews and testimonials for hair styling, airbrush bridal makeup and skincare services at Essencea Unisex Salon in Patna.",
    url: `${SITE_URL}/reviews/`,
    images: [
      {
        url: "/services/bridal-airbrush-1.jpg",
        width: 1200,
        height: 630,
        alt: "Client Reviews - Essencea Unisex Salon Patna",
      },
    ],
  },
};

export default function ReviewsPage() {
  const breadcrumbs = getBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Client Reviews", url: "/reviews/" },
  ]);
  const reviewSchema = getReviewSchema(testimonials);

  return (
    <>
      <JsonLd data={breadcrumbs} />
      <JsonLd data={reviewSchema} />
      <div className="hero-inner-section">
        <div className="container-small w-container">
          <div className="hero-inner-title-wrap">
            <h1 className="hero-inner-title">What clients say</h1>
          </div>
        </div>
      </div>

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

      {/* Individual reviews grid */}
      <section className="testimonial-simple-section section-spacing-bottom">
        <div className="w-layout-blockcontainer container w-container">
          <Reveal className="section-title text-center" direction="fade">
            <h2>Verified Client Reviews</h2>
          </Reveal>
          <Reveal className="w-layout-grid grid-testimonial-simple" direction="up">
            {testimonials.map((review, i) => (
              <div key={i} className="testimonial-simple-item">
                <img
                  src={hx("6745629d67670e6da3705f30_star.svg")}
                  loading="lazy"
                  alt="5 star rating"
                  className="testimonial-star"
                />
                <p className="testimonial-description">{review.text}</p>
                <div className="testimonial-simple-image-wrap">
                  <img
                    src={hx(review.image)}
                    loading="lazy"
                    alt={review.name}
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
