import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { serviceCategories } from "@/data/services";
import { hx, site } from "@/data/site";

export const metadata: Metadata = {
  title: `Services — Hair, Skin, Spa & Bridal | ${site.fullName}`,
  description:
    "Explore Essencea Unisex Salon in Patna: hair, skin, spa, bridal and makeup, men's grooming, nail art and waxing, all under one roof.",
};

export default function ServicesPage() {
  return (
    <>
      <div className="hero-inner-section">
        <div className="container-small w-container">
          <div className="hero-inner-title-wrap">
            <h1 className="hero-inner-title">Our service</h1>
          </div>
        </div>
      </div>

      <Reveal as="section" className="service-simple-section" direction="up">
        <div className="w-layout-blockcontainer container w-container">
          <div className="w-layout-grid grid-service-two">
            {serviceCategories.map((service) => (
              <Link
                key={service.title}
                href="/services"
                className="service-bg-item flex w-inline-block"
              >
                <img
                  src={hx(service.image)}
                  alt=""
                  className="service-bg-image"
                />
                <div className="service-bg-info">
                  <h2 className="service-bg-title">{service.title}</h2>
                  <p className="service-two-description">
                    {service.description}
                  </p>
                  <div className="button-link">
                    <div className="button-link-text">View detail</div>
                    <img
                      src={hx("6746d12938b60904015b03b0_service-arrow-two.svg")}
                      alt=""
                      className="button-link-icon"
                    />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </Reveal>

      <Reveal
        as="section"
        className="about-two-section section-spacing"
        direction="up"
      >
        <div className="w-layout-blockcontainer container w-container">
          <div className="w-layout-grid grid-about-two">
            <div className="about-detail-image-wrap">
              <img
                src={hx("67484939dce8dc12e3e9dd7f_about-image-04.avif")}
                alt={`Styling chair at ${site.fullName}`}
                className="about-detail-image"
              />
              <div className="about-detail-decorative-item">
                <img
                  src={hx("673dad3d71e0f65e1b93121b_shape-01.svg")}
                  alt=""
                  className="about-detail-shape-one"
                />
                <img
                  src={hx("673dad3d71e0f65e1b93121b_shape-01.svg")}
                  alt=""
                  className="about-detail-shape-two"
                />
              </div>
            </div>
            <div className="about-simple-content">
              <h2 className="no-margin">Transform your look today</h2>
              <p className="about-description">
                At {site.name}, we&apos;re more than just a salon—we&apos;re a
                place where beauty meets luxury.
              </p>
              <Link href="/contact" className="button-primary-2 w-button">
                Book now
              </Link>
            </div>
          </div>
        </div>
        <img
          src={hx("67484cf5519cd0008ea06096_about-vector-03.svg")}
          alt=""
          className="about-vector-one"
        />
        <img
          src={hx("67484cf46b7689b97b635a9f_about-vector-04.svg")}
          alt=""
          className="about-vector-two"
        />
      </Reveal>
    </>
  );
}
