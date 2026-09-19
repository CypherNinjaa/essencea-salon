import type { Metadata } from "next";
import { Reveal } from "@/components/Reveal";
import { JsonLd } from "@/components/JsonLd";
import { BookingForm } from "./BookingForm";
import { hx, site } from "@/data/site";
import { SHAPE_1 } from "@/data/home";
import { getBreadcrumbSchema, SITE_URL } from "@/data/seo";

export const metadata: Metadata = {
  title: "Book Salon Appointment in Patna | Essencea Unisex Salon",
  description:
    "Reserve your appointment at Essencea Unisex Salon, Dak Bungalow Road, Patna. Quick online booking for hair styling, bridal makeup, facials and nail art.",
  alternates: {
    canonical: "/booking/",
  },
  openGraph: {
    title: "Book Salon Appointment in Patna | Essencea Unisex Salon",
    description:
      "Reserve your appointment at Essencea Unisex Salon, Dak Bungalow Road, Patna. Quick online booking for hair styling, bridal makeup, facials and nail art.",
    url: `${SITE_URL}/booking/`,
    images: [
      {
        url: "/services/bridal-airbrush-1.jpg",
        width: 1200,
        height: 630,
        alt: "Book Appointment at Essencea Unisex Salon Patna",
      },
    ],
  },
};

export default function BookingPage() {
  const breadcrumbs = getBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Book Appointment", url: "/booking/" },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbs} />
      <div className="hero-inner-section">
        <div className="container-small w-container">
          <div className="hero-inner-title-wrap">
            <h1 className="hero-inner-title">Book an Appointment</h1>
          </div>
        </div>
      </div>

      <section className="appointment-section section-spacing-bottom">
        <div className="w-layout-blockcontainer container w-container">
          <Reveal className="w-layout-grid grid-appointment" direction="fade">
            {/* Left — decorative image */}
            <div className="appointment-image-wrap">
              <img
                src={hx("67446700ebeae69dceaf5ed4_about-image-01.avif")}
                loading="eager"
                alt="Essencea Salon Patna Appointment Booking"
                className="appointment-image"
              />
              <div className="appointment-shape-item">
                <img
                  src={hx(SHAPE_1)}
                  loading="eager"
                  alt=""
                  className="appointment-shape-one"
                />
                <img
                  src={hx(SHAPE_1)}
                  loading="eager"
                  alt=""
                  className="appointment-shape-two"
                />
              </div>
            </div>

            {/* Right — form card */}
            <div className="appointment-wrap">
              <h2 className="appointment-title">Request your visit</h2>
              <BookingForm />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
