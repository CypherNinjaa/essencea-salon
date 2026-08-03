import type { Metadata } from "next";
import { Reveal } from "@/components/Reveal";
import { BookingForm } from "./BookingForm";
import { hx, site } from "@/data/site";
import { SHAPE_1 } from "@/data/home";

export const metadata: Metadata = {
  title: `Book an appointment | ${site.fullName}`,
  description:
    "Book your next hair, skin, spa or grooming appointment at Essencea Unisex Salon, Patna. Choose your service and preferred time — we'll confirm by phone.",
};

export default function BookingPage() {
  return (
    <>
      <div className="hero-inner-section">
        <div className="container-small w-container">
          <div className="hero-inner-title-wrap">
            <h1 className="hero-inner-title">Book an appointment</h1>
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
                alt=""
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
