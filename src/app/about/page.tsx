import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { JsonLd } from "@/components/JsonLd";
import { hx, locations, mapsUrl, site } from "@/data/site";
import { TeamGrid } from "@/components/sections/TeamGrid";
import { getBreadcrumbSchema, SITE_URL } from "@/data/seo";

export const metadata: Metadata = {
  title: "About Essencea Unisex Salon Patna | Top Stylists & Artists",
  description:
    "Meet the master stylists, bridal makeup artists and nail technicians at Essencea Unisex Salon in Patna. Delivering personalized luxury beauty care since 2014.",
  alternates: {
    canonical: "/about/",
  },
  openGraph: {
    title: "About Essencea Unisex Salon Patna | Top Stylists & Artists",
    description:
      "Meet the master stylists, bridal makeup artists and nail technicians at Essencea Unisex Salon in Patna. Delivering personalized luxury beauty care since 2014.",
    url: `${SITE_URL}/about/`,
    images: [
      {
        url: "/services/bridal-airbrush-1.jpg",
        width: 1200,
        height: 630,
        alt: "About Essencea Unisex Salon Patna",
      },
    ],
  },
};

export default function AboutPage() {
  const breadcrumbs = getBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "About Us", url: "/about/" },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbs} />
      <Reveal as="section" className="about-hero-section" direction="fade">
        <div className="w-layout-blockcontainer container w-container">
          <div className="about-hero-wrap">
            <h1 className="about-hero-title">About us</h1>
            <div className="about-hero-image-wrap">
              <img
                src={hx("67480efa1e3d8a0d637188bc_about-hero-image.avif")}
                alt={`Inside ${site.fullName}`}
                className="about-hero-image"
              />
              <div className="about-hero-shape-wrap">
                <img
                  src={hx("67481183d1971a9d5399dbda_shape-05.svg")}
                  alt=""
                  className="about-hero-shape-one"
                />
                <img
                  src={hx("67481183d1971a9d5399dbda_shape-05.svg")}
                  alt=""
                  className="about-hero-shape-two"
                />
              </div>
            </div>
          </div>
        </div>
      </Reveal>

      <section className="about-bg-section">
        <div className="w-layout-blockcontainer container w-container">
          <Reveal className="about-bg-wrap" direction="up">
            <img
              src={hx("674818a429e558b86776a189_about-vector-02.svg")}
              alt=""
              className="about-vector"
            />
            <h2 className="about-bg-title">
              At {site.name}, we believe that looking good is more than just a
              style it&apos;s an experience. Our journey began with a passion
              for creating personalized beauty services that make everyone feel
              confident and empowered.
            </h2>
          </Reveal>
          <Reveal className="counter-flex" direction="up">
            <div className="counter-item center">
              <h2 className="counter-title light">
                10<span className="counter-span">K</span>
              </h2>
              <div className="text-white">Happy clients</div>
            </div>
            <div className="counter-divider light" />
            <div className="counter-item center">
              <h2 className="counter-title light">
                15<span className="counter-span">+</span>
              </h2>
              <div className="text-white">Years of experience</div>
            </div>
            <div className="counter-divider light" />
            <div className="counter-item center">
              <h2 className="counter-title light">
                7<span className="counter-span">K</span>
              </h2>
              <div className="text-white">Beauty treatments performed</div>
            </div>
            <div className="counter-divider light" />
            <div className="counter-item center">
              <h2 className="counter-title light">
                50<span className="counter-span">+</span>
              </h2>
              <div className="text-white">Stylists trained</div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="about-detail-section section-spacing">
        <div className="w-layout-blockcontainer container w-container">
          <Reveal className="w-layout-grid grid-about-detail" direction="up">
            <div className="about-content">
              <div>
                <h2>Why choose {site.name}?</h2>
                <p className="no-margin">
                  Here&rsquo;s why we&rsquo;re your best choice for luxury
                  beauty care
                </p>
              </div>
              <div className="about-list-item-wrap">
                {[
                  "Experienced stylists",
                  "High-Quality products",
                  "Personalized consultation",
                  "Luxurious salon experience",
                  "Luxury environment",
                ].map((item) => (
                  <div className="about-list-item" key={item}>
                    <img
                      src={hx("67482342f17cea61a24efa66_check-icon.svg")}
                      alt=""
                      className="about-list-icon"
                    />
                    <div className="about-list-text">{item}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="about-detail-image-wrap">
              <img
                src={hx("67483176b9cd09200f84e41e_about-image-03.avif")}
                alt={`Treatment room at ${site.fullName}`}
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
            <div className="our-mission-wrap">
              <h2 className="our-mission-title">Our story</h2>
              <p className="no-margin">
                At {site.name}, we believe that looking good is more than just a
                style it&rsquo;s a reflection of confidence, individuality, and
                self-expression. Founded with a passion for creating
                personalized beauty experiences, {site.name} has become a
                trusted name for hair, skin, and bridal care in Patna.
              </p>
            </div>
            <div className="our-mission-wrap">
              <h2 className="our-mission-title">Our vision &amp; mission</h2>
              <p className="no-margin">
                We aim to create a space where clients feel pampered, relaxed,
                and confident. Our vision is to be at the forefront of beauty
                innovation, delivering styles that inspire and empower our
                clients, while also maintaining a commitment to sustainability
                and ethical practices.
              </p>
            </div>
          </Reveal>
        </div>
        <img
          src={hx("67484cf501a9f19274bff5ca_about-vector-05.svg")}
          alt=""
          className="about-detail-vector"
        />
      </section>

      <TeamGrid />

      <Reveal
        as="section"
        className="location-two-section section-spacing"
        direction="up"
      >
        <div className="w-layout-blockcontainer container w-container">
          <div className="section-title text-center">
            <h2 className="no-margin">Our locations</h2>
          </div>
          {/* Reference uses a hard 3-column .grid-location. With a single real
              branch that leaves two empty columns, so one location renders in
              a centred 980px .container-small instead. Add branches to
              `locations` in @/data/site and the reference grid comes back. */}
          <div
            className={
              locations.length > 1
                ? "w-layout-grid grid-location"
                : "container-small"
            }
          >
            {locations.map((location) => (
              <div className="location-item" key={location.title}>
                <div className="location-image-wrap">
                  <img
                    src={hx(location.image)}
                    alt=""
                    className="location-image"
                  />
                  <div className="location-light-shape-item">
                    <img
                      src={hx("673dad3d71e0f65e1b93121b_shape-01.svg")}
                      alt=""
                      className="location-shape-one"
                    />
                    <img
                      src={hx("673dad3d71e0f65e1b93121b_shape-01.svg")}
                      alt=""
                      className="location-shape-two"
                    />
                  </div>
                </div>
                <div className="location-info">
                  <h3 className="location-title">{location.title}</h3>
                  <div className="location-item-list-wrap">
                    <div className="location-item-list">
                      <img
                        src={hx("6745a57ace88de64c07b12db_contact-icon-03.svg")}
                        alt=""
                        className="location-icon"
                      />
                      <div className="text-dark">{location.address}</div>
                    </div>
                    <a
                      className="location-item-link w-inline-block"
                      href={site.phoneHref}
                    >
                      <img
                        src={hx("6745a57a91ed848dbeb147d6_contact-icon-01.svg")}
                        alt=""
                        className="location-icon"
                      />
                      <div>{site.phone}</div>
                    </a>
                  </div>
                  <a
                    className="location-button-link"
                    href={mapsUrl(location.address)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View on map
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </>
  );
}
