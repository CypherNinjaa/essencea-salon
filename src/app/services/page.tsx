import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { JsonLd } from "@/components/JsonLd";
import { ServiceCardCarousel } from "@/components/ServiceCardCarousel";
import { serviceCategories } from "@/data/services";
import { hx, site } from "@/data/site";
import { getBreadcrumbSchema, SITE_URL } from "@/data/seo";

export const metadata: Metadata = {
  title: "Salon Services in Patna | Hair, Bridal, Nails & Skin | Essencea",
  description:
    "Explore luxury salon services at Essencea Patna: precision haircuts, balayage, festive hair up-dos, HD airbrush bridal makeup, gel nail art & skin facials.",
  alternates: {
    canonical: "/services/",
  },
  openGraph: {
    title: "Salon Services in Patna | Hair, Bridal, Nails & Skin | Essencea",
    description:
      "Explore luxury salon services at Essencea Patna: precision haircuts, balayage, festive hair up-dos, HD airbrush bridal makeup, gel nail art & skin facials.",
    url: `${SITE_URL}/services/`,
    images: [
      {
        url: "/services/bridal-airbrush-1.jpg",
        width: 1200,
        height: 630,
        alt: "Essencea Salon Services Patna - Bridal Makeup & Hair Styling",
      },
    ],
  },
};

const hairUpDoShowcase = [
  {
    image: "/services/hair-updo-1.jpg",
    title: "Half-Up Curls & Waves",
    subtitle: "Festive lehenga hair styling with voluminous cascade curls",
  },
  {
    image: "/services/hair-updo-2.jpg",
    title: "Bridal Back View Up-Do",
    subtitle: "Ornate crown weave with cascading soft curls",
  },
  {
    image: "/services/hair-updo-3.jpg",
    title: "Baby's Breath Floral Up-Do",
    subtitle: "Romantic half-up hairstyle with natural white blossoms",
  },
  {
    image: "/services/hair-updo-4.jpg",
    title: "Braided Bun with Gajra",
    subtitle: "Traditional bridal high bun with fresh jasmine floral wreath",
  },
];

const airbrushBridalShowcase = [
  {
    image: "/services/bridal-airbrush-1.jpg",
    title: "Airbrush Bridal Glam",
    subtitle: "Flawless HD airbrush makeup with radiant finish",
  },
  {
    image: "/services/bridal-airbrush-2.jpg",
    title: "Bridal Glow Makeover",
    subtitle: "Customized bridal complexion sculpting & lip art",
  },
  {
    image: "/services/bridal-airbrush-3.jpg",
    title: "Engagement & Sangeet Glam",
    subtitle: "Soft glam airbrush makeup for pre-wedding rituals",
  },
  {
    image: "/services/bridal-airbrush-4.jpg",
    title: "Traditional Bridal Look",
    subtitle: "Complete bridal hair, airbrush makeup & dupatta draping",
  },
];

const nailArtShowcase = [
  {
    image: "/services/nail-art-1.jpg",
    title: "Custom Gel Extensions & Art",
    subtitle: "Hand-painted gel extensions with crystal & metallic accents",
  },
  {
    image: "/services/nail-art-2.jpg",
    title: "Bridal Metallic & Stone Art",
    subtitle: "Luxury chrome overlay & stone embellishment for special occasions",
  },
];

export default function ServicesPage() {
  const breadcrumbs = getBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Services", url: "/services/" },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbs} />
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
                <div className="service-bg-media-frame">
                  {service.images && service.images.length > 1 ? (
                    <ServiceCardCarousel
                      images={service.images}
                      title={service.title}
                      height={260}
                    />
                  ) : (
                    <img
                      src={service.image.startsWith("/") ? service.image : hx(service.image)}
                      alt={service.title}
                      className="service-bg-image"
                    />
                  )}
                </div>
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

      {/* Real Work Showcase: Airbrush Bridal, Hair Up-Do & Nail Art Portfolio */}
      <section className="section-spacing" style={{ backgroundColor: "#FAF6EE" }}>
        <div className="container w-container">
          <Reveal className="hp-head hp-head--center" direction="up">
            <span className="hp-eyebrow">Real Client Transformations</span>
            <h2 className="hp-title">Our Signature Client Work</h2>
            <p className="hp-sub">
              Explore real bridal makeovers, festive hair updos, and custom gel nail art created by our specialists at Essencea Patna.
            </p>
          </Reveal>

          {/* Airbrush Bridal Showcase */}
          <div style={{ marginTop: "36px" }}>
            <h3 style={{ fontSize: "22px", color: "#141412", marginBottom: "16px", fontWeight: 600 }}>
              Airbrush Bridal Makeup
            </h3>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
                gap: "20px",
              }}
            >
              {airbrushBridalShowcase.map((item, idx) => (
                <Reveal key={item.title} direction="up" delay={idx * 80}>
                  <div
                    style={{
                      backgroundColor: "#ffffff",
                      borderRadius: "16px",
                      overflow: "hidden",
                      border: "1px solid rgba(184, 145, 47, 0.2)",
                      boxShadow: "0 10px 24px -10px rgba(0, 0, 0, 0.08)",
                    }}
                  >
                    <div style={{ position: "relative", width: "100%", height: "300px", overflow: "hidden" }}>
                      <img
                        src={item.image}
                        alt={item.title}
                        style={{
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                          objectPosition: "center 20%",
                        }}
                      />
                    </div>
                    <div style={{ padding: "16px", textAlign: "center" }}>
                      <h4 style={{ margin: "0 0 4px", fontSize: "16.5px", color: "#141412", fontWeight: 600 }}>
                        {item.title}
                      </h4>
                      <p style={{ margin: 0, fontSize: "12.5px", color: "#96721E", fontWeight: 500 }}>
                        {item.subtitle}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Nail Art Showcase */}
          <div style={{ marginTop: "48px" }}>
            <h3 style={{ fontSize: "22px", color: "#141412", marginBottom: "16px", fontWeight: 600 }}>
              Custom Gel Nail Art &amp; Extensions
            </h3>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
                gap: "20px",
              }}
            >
              {nailArtShowcase.map((item, idx) => (
                <Reveal key={item.title} direction="up" delay={idx * 80}>
                  <div
                    style={{
                      backgroundColor: "#ffffff",
                      borderRadius: "16px",
                      overflow: "hidden",
                      border: "1px solid rgba(184, 145, 47, 0.2)",
                      boxShadow: "0 10px 24px -10px rgba(0, 0, 0, 0.08)",
                    }}
                  >
                    <div style={{ position: "relative", width: "100%", height: "300px", overflow: "hidden" }}>
                      <img
                        src={item.image}
                        alt={item.title}
                        style={{
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                          objectPosition: "center 30%",
                        }}
                      />
                    </div>
                    <div style={{ padding: "16px", textAlign: "center" }}>
                      <h4 style={{ margin: "0 0 4px", fontSize: "16.5px", color: "#141412", fontWeight: 600 }}>
                        {item.title}
                      </h4>
                      <p style={{ margin: 0, fontSize: "12.5px", color: "#96721E", fontWeight: 500 }}>
                        {item.subtitle}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Hair Up-Do Showcase */}
          <div style={{ marginTop: "48px" }}>
            <h3 style={{ fontSize: "22px", color: "#141412", marginBottom: "16px", fontWeight: 600 }}>
              Hair Up-Do &amp; Festive Styling
            </h3>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
                gap: "20px",
              }}
            >
              {hairUpDoShowcase.map((item, idx) => (
                <Reveal key={item.title} direction="up" delay={idx * 80}>
                  <div
                    style={{
                      backgroundColor: "#ffffff",
                      borderRadius: "16px",
                      overflow: "hidden",
                      border: "1px solid rgba(184, 145, 47, 0.2)",
                      boxShadow: "0 10px 24px -10px rgba(0, 0, 0, 0.08)",
                    }}
                  >
                    <div style={{ position: "relative", width: "100%", height: "300px", overflow: "hidden" }}>
                      <img
                        src={item.image}
                        alt={item.title}
                        style={{
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                          objectPosition: "center 20%",
                        }}
                      />
                    </div>
                    <div style={{ padding: "16px", textAlign: "center" }}>
                      <h4 style={{ margin: "0 0 4px", fontSize: "16.5px", color: "#141412", fontWeight: 600 }}>
                        {item.title}
                      </h4>
                      <p style={{ margin: 0, fontSize: "12.5px", color: "#96721E", fontWeight: 500 }}>
                        {item.subtitle}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Treatments List Section */}
      <section className="section-spacing hp-section--tint">
        <div className="container w-container">
          <Reveal className="hp-head hp-head--center" direction="up">
            <span className="hp-eyebrow">Complete Service Menu</span>
            <h2 className="hp-title">Treatments &amp; Packages</h2>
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
