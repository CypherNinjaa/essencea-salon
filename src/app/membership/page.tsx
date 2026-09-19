import type { Metadata } from "next";
import { Reveal } from "@/components/Reveal";
import { JsonLd } from "@/components/JsonLd";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { membershipTiers } from "@/data/membership";
import { hx, site } from "@/data/site";
import { getBreadcrumbSchema, SITE_URL } from "@/data/seo";

export const metadata: Metadata = {
  title: "VIP Salon Membership Patna | Discounts & Perks | Essencea",
  description:
    "Join the Essencea VIP Club in Patna to unlock exclusive discounts on hair cuts, bridal packages, skin therapies and priority salon bookings.",
  alternates: {
    canonical: "/membership/",
  },
  openGraph: {
    title: "VIP Salon Membership Patna | Discounts & Perks | Essencea",
    description:
      "Join the Essencea VIP Club in Patna to unlock exclusive discounts on hair cuts, bridal packages, skin therapies and priority salon bookings.",
    url: `${SITE_URL}/membership/`,
    images: [
      {
        url: "/services/bridal-airbrush-1.jpg",
        width: 1200,
        height: 630,
        alt: "VIP Salon Membership - Essencea Patna",
      },
    ],
  },
};

export default function MembershipPage() {
  const breadcrumbs = getBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "VIP Membership", url: "/membership/" },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbs} />
      <div className="hero-inner-section">
        <div className="container-small w-container">
          <div className="hero-inner-title-wrap">
            <h1 className="hero-inner-title">Salon Membership</h1>
          </div>
        </div>
      </div>

      <Reveal
        as="section"
        className="pricing-simple-section section-spacing-bottom"
        direction="up"
      >
        <div className="w-layout-blockcontainer container w-container">
          <div className="pricing-tabs">
            <div className="pricing-content">
              {membershipTiers.map((tier, i) => (
                <div key={tier.slug}>
                  {i > 0 && <div className="pricing-divider" />}
                  <div
                    className="pricing-item-wrap"
                    style={i > 0 ? { marginTop: 40 } : undefined}
                  >
                    <div>
                      <h2 className="pricing-title">{tier.name}</h2>
                      {tier.featured && (
                        <div className="offer-list-title">Most popular</div>
                      )}
                    </div>
                    <div>
                      <p className="no-margin">{tier.summary}</p>
                      <div className="offer-list">
                        {tier.benefits.map((benefit, j) => (
                          <div className="offer-list-item" key={j}>
                            <div className="offer-list-text">{benefit}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div>
                      <div className="pricing-title">{tier.price}</div>
                      <div>{tier.cadence}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Reveal>

      <section className="offer-section">
        <img
          src={hx("67443cd86e3ecdde753d61cb_offer-bg.avif")}
          loading="eager"
          alt=""
          className="offer-bg-image"
        />
        <div className="w-layout-blockcontainer container w-container">
          <Reveal className="w-layout-grid grid-offer" direction="fade">
            <div className="offer-image-wrap">
              <img
                src={hx("67443f9621308b3071280f95_offer-image.avif")}
                loading="eager"
                alt="Essencea VIP Club perks"
                className="offer-image"
              />
              <div className="offer-decorative-item">
                <img
                  src={hx("673dad3d71e0f65e1b93121b_shape-01.svg")}
                  loading="eager"
                  alt=""
                  className="offer-shape-one"
                />
                <img
                  src={hx("673dad3d71e0f65e1b93121b_shape-01.svg")}
                  loading="eager"
                  alt=""
                  className="offer-shape-two"
                />
              </div>
            </div>
            <div className="offer-info">
              <h2 className="text-white no-margin">Not sure which plan fits?</h2>
              <p className="offer-description">
                Tell us how often you visit and what you book most, and we will
                point you at the option that actually works out cheaper for you.
              </p>
              <div className="offer-list">
                <div className="offer-list-item">
                  <h3 className="offer-list-title">Talk it through:</h3>
                  <div className="offer-list-text">
                    Call us and we will walk you through what is available today
                  </div>
                </div>
                <div className="offer-list-item">
                  <h3 className="offer-list-title">No pressure:</h3>
                  <div className="offer-list-text">
                    Memberships are optional — every service is bookable on its own
                  </div>
                </div>
              </div>
              <a className="button-white w-button" href={site.phoneHref}>
                Call {site.phone}
              </a>
              <div className="offer-decorative-item">
                <img
                  src={hx("673dad3d71e0f65e1b93121b_shape-01.svg")}
                  loading="eager"
                  alt=""
                  className="offer-shape-one"
                />
                <img
                  src={hx("673dad3d71e0f65e1b93121b_shape-01.svg")}
                  loading="eager"
                  alt=""
                  className="offer-shape-two"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <Reveal
        as="section"
        className="faqs-two-section section-spacing-bottom"
        direction="fade"
      >
        <div className="w-layout-blockcontainer container-small w-container">
          <div className="section-title text-center">
            <h2>Frequently asked questions</h2>
          </div>
          <FaqAccordion />
        </div>
      </Reveal>
    </>
  );
}
