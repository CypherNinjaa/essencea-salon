"use client";

import Link from "next/link";
import { Slider } from "@/components/Slider";
import { hx } from "@/data/site";
import { SHAPE_1, services } from "@/data/home";

/**
 * `.service-slider` from the reference.
 *
 * The reference ships `style="opacity:0"` on .service-image-wrap — that is a
 * *hover* interaction's initial state, not a scroll reveal. At rest the card is
 * white with dark text; on hover IX2 fades the photo in and turns the text
 * white over .service-overlay. Both states live in globals.css, so the wrap
 * must not also be a <Reveal> — `is-visible` would pin opacity:1 and beat the
 * hover rule, which is what put dark text on a dark photo.
 */
export function ServiceSlider() {
  const slides = services.map((service) => (
    <Link href="/services" className="service-item-wrap w-inline-block" key={service.title}>
      <div className="service-image-wrap">
        <img src={hx(service.image)} alt={service.title} className="service-image" />
        <div className="service-overlay" />
      </div>

      <div className="service-main-title-wrap">
        <div className="service-title-wrap">
          <img src={hx(service.icon)} alt="" className="service-icon" />
          <h3 className="service-title">{service.title}</h3>
        </div>
        <p className="service-description">{service.description}</p>
      </div>

      <div className="service-main-arrow-wrap">
        <div className="service-arrow-wrap">
          <img
            src={hx("67405e568b90f2eb161b220c_service-arrow.svg")}
            alt=""
            className="service-arrow"
          />
        </div>
        <img src={hx(SHAPE_1)} alt="" className="service-left-icon" />
        <img src={hx(SHAPE_1)} alt="" className="service-right-icon" />
      </div>
    </Link>
  ));

  return (
    <div className="service-main-wrap">
      <Slider
        slides={slides}
        className="service-slider"
        maskClassName="service-mark"
        slideClassName="service-slide"
        ariaLabel="Our services"
        arrowIcon={{
          left: (
            <img
              src={hx("67405e3cfd8f83d31aef367f_service-left-arrow.svg")}
              alt=""
              className="arrow-icon"
            />
          ),
          right: (
            <img
              src={hx("67405e3cfd8f83d31aef3687_service-right-arrow.svg")}
              alt=""
              className="arrow-icon"
            />
          ),
        }}
      />
    </div>
  );
}
