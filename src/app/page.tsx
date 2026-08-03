import type { Metadata } from "next";
import { Fragment } from "react";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { BackgroundVideo } from "@/components/sections/BackgroundVideo";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { HomeGallery } from "@/components/sections/HomeGallery";
import { ServiceSlider } from "@/components/sections/ServiceSlider";
import { TestimonialSlider } from "@/components/sections/TestimonialSlider";
import { hx, site } from "@/data/site";
import {
  SHAPE_1,
  SHAPE_3,
  aboutFeatures,
  aboutSplitItems,
  heroMarquee,
  offers,
  team,
  workSteps,
} from "@/data/home";

export const metadata: Metadata = {
  title: `${site.fullName} — Hair, Skin, Spa & Bridal in Patna`,
  description:
    "Essencea Unisex Salon in Patna offers expert haircuts and colour, facials and spa therapies, bridal hair and makeup, men's grooming, nails and waxing.",
};

export default function Home() {
  return (
    <main>
      {/* 1 — hero */}
      <section className="hero-lg-section">
        <div className="grid-hero-lg">
          <Reveal className="hero-content-left-wrap" direction="up">
            <h1 className="hero-title-left">
              Discover your best look at {site.name}
            </h1>
            <p className="hero-description-left">
              Our stylists and therapists take the time to understand you, so
              every cut, colour and treatment suits the way you actually live.
            </p>
            <Link href="/contact" className="button-primary-2 w-button">
              Book your appointment
            </Link>
            <div className="hero-button-left">
              <img
                src={hx("673d7f1d9a5cd6110dca6550_hero-icon.svg")}
                alt=""
                className="hero-icon-left"
              />
              <div>Precision cutting and expert styling techniques</div>
            </div>
          </Reveal>

          <div className="hero-image-lg-right-wrap">
            <img
              src={hx("673d81b4f64a98520b0645ae_hero-image-right-01.avif")}
              alt="Stylist at work in the Essencea salon"
              className="hero-image-lg-right"
            />
            <div className="hero-image-lg-overlay" />
            <div className="hero-text-background">
              <div className="hero-marquee-wrap">
                {/* marquee-track: globals.css animates 0 → -50%, so the
                    reference's single strip is rendered twice to loop. */}
                <div className="hero-marquee marquee-track">
                  {[false, true].map((isClone) => (
                    <div
                      key={String(isClone)}
                      className="hero-marquee"
                      aria-hidden={isClone || undefined}
                    >
                      {heroMarquee.map((item) => (
                        <Fragment key={item.text}>
                          <img
                            src={hx(item.icon)}
                            alt=""
                            className="hero-right-icon"
                          />
                          <div className="hero-text">{item.text}</div>
                        </Fragment>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
              <img src={hx(SHAPE_1)} alt="" className="hero-shape" />
            </div>
          </div>
        </div>
      </section>
      {/* 2 — about split */}
      <section className="about-split-section section-spacing">
        <div className="w-layout-blockcontainer container w-container">
          <div className="about-split-wrap">
            <Reveal as="h2" className="about-title" direction="up">
              Our stylists and therapists keep training as trends move, so you
              leave feeling looked after and genuinely happy with the result.
            </Reveal>

            <Reveal className="w-layout-grid grid-about-split" direction="up">
              <div className="about-split-info-wrap">
                <div className="about-split-item-wrap">
                  {aboutSplitItems.map((item) => (
                    <div className="about-split-item" key={item.text}>
                      <img
                        src={hx(item.icon)}
                        alt=""
                        className={`about-split-icon${item.modifier ? ` ${item.modifier}` : ""}`}
                      />
                      <div className="about-split-text">{item.text}</div>
                    </div>
                  ))}
                </div>
                <Link href="/about" className="button-primary-1 w-button">
                  Learn more about us
                </Link>
              </div>

              <div className="about-split-video-wrap">
                <BackgroundVideo />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 3 — services */}
      <Reveal
        as="section"
        className="service-section section-spacing-bottom"
        direction="fade"
      >
        <div className="w-layout-blockcontainer container w-container">
          <div className="service-top-wrap">
            <div className="section-title">
              <h2>Our services</h2>
            </div>
            <ServiceSlider />
          </div>
        </div>
      </Reveal>

      {/* 4 — offer */}
      <section className="offer-section">
        <img
          src={hx("67443cd86e3ecdde753d61cb_offer-bg.avif")}
          alt=""
          className="offer-bg-image"
        />
        <div className="w-layout-blockcontainer container w-container">
          <Reveal className="w-layout-grid grid-offer" direction="up">
            <div className="offer-image-wrap">
              <img
                src={hx("67443f9621308b3071280f95_offer-image.avif")}
                alt=""
                className="offer-image"
              />
              <div className="offer-image-decorative">
                <img src={hx(SHAPE_1)} alt="" className="offer-shape-one" />
                <img src={hx(SHAPE_1)} alt="" className="offer-shape-two" />
              </div>
            </div>

            <div className="offer-info">
              <h2 className="text-white no-margin">Exclusive offers</h2>
              <p className="offer-description">
                Our exclusive offers let you enjoy {site.name}&apos;s signature
                services at an exceptional value.
              </p>
              <div className="offer-list">
                {offers.map((offer) => (
                  <div className="offer-list-item" key={offer.title}>
                    <h3 className="offer-list-title">{offer.title}</h3>
                    <div className="offer-list-text">{offer.text}</div>
                  </div>
                ))}
              </div>
              <Link href="/contact" className="button-white w-button">
                See our offers
              </Link>
              <div className="offer-decorative-item">
                <img src={hx(SHAPE_1)} alt="" className="offer-shape-one" />
                <img src={hx(SHAPE_1)} alt="" className="offer-shape-two" />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 5 — how it works */}
      <section className="work-section">
        <div className="w-layout-blockcontainer container w-container">
          <div className="section-title text-center">
            <h2 className="no-margin">How it works</h2>
          </div>
          <div className="w-layout-grid grid-work">
            {workSteps.map((step) => (
              <div className="work-item" key={step.title}>
                <div className="work-top">
                  <div className="work-icon-round">
                    <img src={hx(step.icon)} alt="" className="work-icon" />
                  </div>
                  <h3 className="work-title">{step.title}</h3>
                </div>
                <p className="work-description">{step.description}</p>
                <div className="work-shape-item">
                  <img src={hx(SHAPE_1)} alt="" className="work-shape-one" />
                  <img src={hx(SHAPE_1)} alt="" className="work-shape-two" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6 — about */}
      <section className="about-section section-spacing">
        <div className="w-layout-blockcontainer container w-container">
          <div className="w-layout-grid grid-about">
            <div className="about-image-wrap">
              <img
                src={hx("67446700ebeae69dceaf5ed4_about-image-01.avif")}
                alt="The Essencea salon interior"
                className="about-left-image"
              />
              <img
                src={hx("674466f1635ac7c51b3cd5ce_about-vector.svg")}
                alt=""
                className="about-top-vector"
              />
              <div className="about-shape-item">
                <img src={hx(SHAPE_1)} alt="" className="about-shape-one" />
                <img src={hx(SHAPE_1)} alt="" className="about-shape-two" />
              </div>
            </div>

            <div className="about-info">
              <div className="about-title-wrap">
                <h2>Where style meets elegance</h2>
                <p>
                  At {site.fullName}, every client deserves to feel confident,
                  stylish and pampered.
                </p>
              </div>
              <div className="about-feature-item-wrap">
                {aboutFeatures.map((feature) => (
                  <div className="about-feature-item" key={feature.text}>
                    <div className="about-feature-icon-round">
                      <img
                        src={hx(feature.icon)}
                        alt=""
                        className="about-feature-icon"
                      />
                    </div>
                    <div className="about-feature-text">{feature.text}</div>
                  </div>
                ))}
              </div>
              <Link href="/about" className="button-primary-2 w-button">
                View locations
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 7 — gallery */}
      <section className="gallery-section section-spacing">
        <div className="w-layout-blockcontainer container w-container">
          <HomeGallery />
        </div>
      </section>

      {/* 8 — testimonials */}
      <section className="testimonial-section">
        <div className="w-layout-blockcontainer container-medium w-container">
          <div className="section-title text-center">
            <h2 className="no-margin">What our clients are saying</h2>
          </div>
          <TestimonialSlider />
        </div>
      </section>
      {/* 9 — team + opening hours */}
      <Reveal as="section" className="team-section section-spacing" direction="fade">
        <div className="w-layout-blockcontainer container w-container">
          <div className="w-layout-grid grid-team">
            <div className="team-bg-wrap">
              <div className="section-title">
                <h2 className="no-margin">Our team</h2>
              </div>
              <div className="team-bg-shape-item">
                <img src={hx(SHAPE_1)} alt="" className="team-bg-shape-one" />
                <img src={hx(SHAPE_1)} alt="" className="team-bg-shape-two" />
              </div>

              {/* team-marquee-track: globals.css animates 0 → -50%, so the
                  card list is rendered twice for a seamless loop. */}
              <div className="team-marquee-wrap team-marquee-track">
                {[false, true].map((isClone) => (
                  <div
                    className="team-main-wrap"
                    key={String(isClone)}
                    aria-hidden={isClone || undefined}
                  >
                    <div className="collection-list-wrapper w-dyn-list">
                      <div className="grid-team-inner w-dyn-items">
                        {team.map((member) => (
                          <div className="w-dyn-item" key={member.name}>
                            <Link
                              href="/about"
                              className="team-item w-inline-block"
                              tabIndex={isClone ? -1 : undefined}
                            >
                              <div className="team-image-wrap">
                                <img
                                  src={hx(member.image)}
                                  alt={`${member.name}, ${member.position}`}
                                  className="team-image"
                                />
                                <div className="team-shape-item">
                                  <img
                                    src={hx(SHAPE_3)}
                                    alt=""
                                    className="team-shape-one"
                                  />
                                  <img
                                    src={hx(SHAPE_3)}
                                    alt=""
                                    className="team-shape-two"
                                  />
                                </div>
                              </div>
                              <div className="team-info">
                                <h3 className="team-title">{member.name}</h3>
                                <div className="team-position">
                                  {member.position}
                                </div>
                              </div>
                            </Link>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="team-button-wrap">
                <Link href="/about" className="button-primary-2 w-button">
                  View all members
                </Link>
                <Link href="/contact" className="team-button-link">
                  Join us
                </Link>
              </div>
            </div>

            <div className="time-bg-wrap">
              <div className="time-title-wrap">
                <h2 className="time-title">Opening hours</h2>
                <p className="time-description">
                  Our hours work around busy schedules, and we keep early and
                  late slots open so you can come in when it suits you.
                </p>
              </div>
              <div className="time-info">
                <div className="time-list">
                  {site.hours.map((entry) => (
                    <div className="time-list-item" key={entry.days}>
                      <div className="time-list-title">{entry.days}</div>
                      <div className="time-text">{entry.time}</div>
                    </div>
                  ))}
                </div>
                <Link href="/contact" className="button-white w-button">
                  Book an appointment
                </Link>
              </div>
              <div className="time-shape-item">
                <img src={hx(SHAPE_1)} alt="" className="time-shape-one" />
                <img src={hx(SHAPE_1)} alt="" className="time-shape-two" />
              </div>
            </div>
          </div>
        </div>
      </Reveal>

      {/* 10 — FAQs */}
      <Reveal
        as="section"
        className="faqs-split-section section-spacing-bottom"
        direction="fade"
      >
        <div className="w-layout-blockcontainer container w-container">
          <div className="w-layout-grid grid-faqs-split">
            <div className="faqs-split-info">
              <h2 className="no-margin">Frequently asked questions</h2>
              <p className="faqs-description">
                You may have questions about our services, our pricing, or how
                to look after your hair and skin between visits. We have
                gathered the ones we hear most often to make planning your
                {" "}
                {site.name} visit simple.
              </p>
            </div>
            <FaqAccordion />
          </div>
        </div>
      </Reveal>
    </main>
  );
}
