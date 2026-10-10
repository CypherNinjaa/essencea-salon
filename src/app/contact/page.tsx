import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { JsonLd } from "@/components/JsonLd";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { HomeContactForm } from "@/components/sections/HomeContactForm";
import { faqs } from "@/data/home";
import { hx, locations, mapsEmbedUrl, mapsUrl, site } from "@/data/site";
import { getBreadcrumbSchema, getFaqSchema, SITE_URL } from "@/data/seo";

export const metadata: Metadata = {
  title: "Contact Essencea Salon Patna | Dak Bungalow Road Address",
  description:
    "Find Essencea Unisex Salon at Grand Apartment, Dak Bungalow Road, Patna. View salon opening hours, phone number, Google map location and get in touch.",
  alternates: {
    canonical: "/contact/",
  },
  openGraph: {
    title: "Contact Essencea Salon Patna | Dak Bungalow Road Address",
    description:
      "Find Essencea Unisex Salon at Grand Apartment, Dak Bungalow Road, Patna. View salon opening hours, phone number, Google map location and get in touch.",
    url: `${SITE_URL}/contact/`,
    images: [
      {
        url: "/services/bridal-airbrush-1.jpg",
        width: 1200,
        height: 630,
        alt: "Contact Essencea Unisex Salon Patna",
      },
    ],
  },
};

export default function ContactPage() {
  const breadcrumbs = getBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Contact Us", url: "/contact/" },
  ]);
  const faqSchema = getFaqSchema(faqs);

  return (
    <>
      <JsonLd data={breadcrumbs} />
      <JsonLd data={faqSchema} />
      <Reveal as="section" className="contact-hero-section" direction="fade">
        <div className="w-layout-blockcontainer container w-container">
          <div className="section-title text-center">
            <h1 className="no-margin">Get in touch</h1>
          </div>
          <div className="w-layout-grid grid-contact-hero">
            <div className="contact-info">
              <div className="time-title-wrap">
                <h2 className="contact-title">Opening hours</h2>
                <p className="contact-description">
                  Our flexible hours accommodate busy schedules, and we offer
                  both early morning and evening appointments to suit your
                  needs.
                </p>
              </div>
              <div className="time-info">
                <div className="time-list">
                  {site.hours.map((slot) => (
                    <div className="time-list-item" key={slot.days}>
                      <div className="time-list-title">{slot.days}</div>
                      <div className="time-text">{slot.time}</div>
                    </div>
                  ))}
                </div>
                <Link className="button-white w-button" href="/booking">
                  Book an appointment
                </Link>
              </div>
              <div className="time-shape-item">
                <img
                  src={hx("673dad3d71e0f65e1b93121b_shape-01.svg")}
                  loading="eager"
                  alt=""
                  className="time-shape-one"
                />
                <img
                  src={hx("673dad3d71e0f65e1b93121b_shape-01.svg")}
                  loading="eager"
                  alt=""
                  className="time-shape-two"
                />
              </div>
            </div>
            <div className="contact-image-wrap">
              <img
                src={hx("674993d4f3f9df45bc5d2d70_contact-image.avif")}
                loading="eager"
                sizes="(max-width: 479px) 94vw, (max-width: 991px) 96vw, (max-width: 1279px) 95vw, (max-width: 1919px) 96vw, 1420px"
                srcSet={`${hx("674993d4f3f9df45bc5d2d70_contact-image-p-500.avif")} 500w, ${hx("674993d4f3f9df45bc5d2d70_contact-image.avif")} 800w`}
                alt={`The styling floor at ${site.fullName}`}
                className="contact-image"
              />
              <div className="contact-shape-item">
                <img
                  src={hx("673dad3d71e0f65e1b93121b_shape-01.svg")}
                  loading="eager"
                  alt=""
                  className="contact-shape-one"
                />
                <img
                  src={hx("673dad3d71e0f65e1b93121b_shape-01.svg")}
                  loading="eager"
                  alt=""
                  className="contact-shape-two"
                />
              </div>
            </div>
          </div>
        </div>
      </Reveal>

      <section className="location-section section-spacing">
        <div className="w-layout-blockcontainer container w-container">
          <Reveal className="section-title text-center" direction="fade">
            <h2 className="no-margin">Our locations</h2>
          </Reveal>
          {/* Reference uses a hard 3-column .grid-location. With a single real
              branch that leaves two empty columns, so one location renders in
              the 980px .container-small this page already uses for the FAQ.
              Add branches to `locations` and the reference grid comes back. */}
          <Reveal
            className={
              locations.length > 1
                ? "w-layout-grid grid-location"
                : "container-small"
            }
            direction="fade"
          >
            {locations.map((location) => (
              <div className="location-item" key={location.title}>
                <div className="location-image-wrap">
                  <img
                    src={hx(location.image)}
                    loading="eager"
                    alt=""
                    className="location-image"
                  />
                  <div className="location-shape-item">
                    <img
                      src={hx("674845a0ad8b4ee3596d527d_shape-06.svg")}
                      loading="eager"
                      alt=""
                      className="location-shape-one"
                    />
                    <img
                      src={hx("674845a0ad8b4ee3596d527d_shape-06.svg")}
                      loading="eager"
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
                      <div>{site.phone} · {site.ownerPhone}</div>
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
          </Reveal>
        </div>
      </section>

      <section className="section-spacing hp-section--tint">
        <div className="container w-container">
          <div className="container-small" style={{ margin: "0 auto" }}>
            <Reveal className="hp-form-card" direction="up">
              <h2 className="hp-form-card-title">Send us a message</h2>
              <p className="hp-form-card-sub">
                Have a question? Send us a quick message on WhatsApp and we will get back to you immediately.
              </p>
              <HomeContactForm />
            </Reveal>
          </div>
        </div>
      </section>

      {/* The reference template has no map section, so this is net-new. It
          reuses .location-section / .section-title for the shell and only sizes
          the iframe inline, since an iframe has no reference analogue. Lazy so
          it never blocks first paint; the embed is keyless (see mapsEmbedUrl). */}
      <section className="location-section section-spacing-bottom">
        <div className="w-layout-blockcontainer container w-container">
          <Reveal className="section-title text-center" direction="fade">
            <h2 className="no-margin">Find us</h2>
          </Reveal>
          <Reveal className="location-image-wrap" direction="fade">
            <iframe
              src={mapsEmbedUrl(site.address)}
              title={`Map showing ${site.fullName}, ${site.address}`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              style={{
                display: "block",
                width: "100%",
                height: 460,
                border: 0,
                borderRadius: "var(--border-radius--md)",
              }}
            />
          </Reveal>
        </div>
      </section>

      <Reveal
        as="section"
        className="faqs-simple-section section-spacing"
        direction="fade"
      >
        <div className="w-layout-blockcontainer container-small w-container">
          <div className="section-title text-center">
            <h2>Frequently asked questions</h2>
          </div>
          {/* Same four Q&As as the reference, already shared with the home
              page's `.faqs-section` — reused rather than duplicated. */}
          <FaqAccordion />
        </div>
      </Reveal>
    </>
  );
}
