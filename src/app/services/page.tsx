import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { serviceCategories } from "@/data/services";
import { hx, site } from "@/data/site";

export const metadata: Metadata = {
  title: `Services — Hair, Skin, Spa & Bridal | ${site.fullName}`,
  description:
    "Explore Essencea Unisex Salon in Patna: hair cuts and coloring, skin facials, body spa, bridal makeup, men's grooming, nail art and waxing.",
};

export default function ServicesPage() {
  return (
    <>
      <div className="hero-inner-section">
        <div className="container-small w-container">
          <div className="hero-inner-title-wrap">
            <h1 className="hero-inner-title">Our Services</h1>
          </div>
        </div>
      </div>

      {/* Main Service Categories Grid */}
      <Reveal as="section" className="service-simple-section" direction="up">
        <div className="w-layout-blockcontainer container w-container">
          <div className="w-layout-grid grid-service-two">
            {serviceCategories.map((service) => (
              <div key={service.slug} className="service-bg-item flex w-inline-block">
                <img
                  src={hx(service.image)}
                  alt={service.title}
                  className="service-bg-image"
                />
                <div className="service-bg-info">
                  <h2 className="service-bg-title">{service.title}</h2>
                  <p className="service-two-description">
                    {service.description}
                  </p>
                  <Link href={`#${service.slug}`} className="button-link">
                    <div className="button-link-text">Explore treatments</div>
                    <img
                      src={hx("6746d12938b60904015b03b0_service-arrow-two.svg")}
                      alt=""
                      className="button-link-icon"
                    />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Reveal>

      {/* Detailed Treatments List Section */}
      <section className="section-spacing hp-section--tint">
        <div className="container w-container">
          <Reveal className="hp-head hp-head--center" direction="up">
            <span className="hp-eyebrow">Complete Service Menu</span>
            <h2 className="hp-title">Treatments & Packages</h2>
            <p className="hp-sub">
              Personalized care delivered by trained specialists at Dak Bungalow Road, Patna.
            </p>
          </Reveal>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "24px" }}>
            {serviceCategories.map((cat, idx) => (
              <Reveal key={cat.slug} direction="up" delay={idx * 60}>
                <div
                  id={cat.slug}
                  style={{
                    backgroundColor: "#ffffff",
                    borderRadius: "18px",
                    padding: "24px",
                    border: "1px solid rgba(29, 38, 27, 0.08)",
                    boxShadow: "0 12px 32px -12px rgba(0, 0, 0, 0.08)",
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                  }}
                >
                  <h3
                    style={{
                      margin: "0 0 8px",
                      fontSize: "20px",
                      color: "#10160e",
                      fontWeight: 600,
                    }}
                  >
                    {cat.title}
                  </h3>
                  <p
                    style={{
                      fontSize: "13.5px",
                      color: "#5c6659",
                      lineHeight: "1.45em",
                      marginBottom: "16px",
                    }}
                  >
                    {cat.description}
                  </p>

                  <ul
                    style={{
                      listStyle: "none",
                      padding: 0,
                      margin: "0 0 20px",
                      display: "flex",
                      flexDirection: "column",
                      gap: "10px",
                    }}
                  >
                    {cat.items.map((item) => (
                      <li
                        key={item.name}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          fontSize: "14px",
                          color: "#1d261b",
                          paddingBottom: "8px",
                          borderBottom: "1px dashed rgba(29,38,27,0.1)",
                        }}
                      >
                        <span>✓ {item.name}</span>
                        {item.popular && (
                          <span
                            style={{
                              fontSize: "11px",
                              backgroundColor: "#c59a3f",
                              color: "#ffffff",
                              padding: "2px 8px",
                              borderRadius: "10px",
                              fontWeight: 600,
                            }}
                          >
                            Popular
                          </span>
                        )}
                      </li>
                    ))}
                  </ul>

                  <div style={{ marginTop: "auto", paddingTop: "12px" }}>
                    <Link
                      href={`/booking`}
                      className="button-primary-1 w-button"
                      style={{ width: "100%", textAlign: "center", fontSize: "14px" }}
                    >
                      Book {cat.title.split(" ")[0]} Slot
                    </Link>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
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
