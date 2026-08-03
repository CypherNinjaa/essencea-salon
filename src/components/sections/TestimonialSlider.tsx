"use client";

import { Slider } from "@/components/Slider";
import { hx } from "@/data/site";
import { SHAPE_1, testimonials } from "@/data/home";

/** `.testimonial-slider` from the reference. */
export function TestimonialSlider() {
  const slides = testimonials.map((item) => (
    <div className="testimonial-slider-content-wrap" key={item.name}>
      <div className="testimonial-slider-image-wrap">
        <img
          src={hx(item.image)}
          alt={`${item.name}, Essencea client`}
          className="testimonial-slider-image"
        />
        <div className="testimonial-shape-item">
          <img src={hx(SHAPE_1)} alt="" className="testimonial-shape-one" />
          <img src={hx(SHAPE_1)} alt="" className="testimonial-shape-two" />
        </div>
      </div>

      <div className="testimonial-slider-content">
        <img
          src={hx("6745629d67670e6da3705f30_star.svg")}
          alt=""
          className="testimonial-slider-rating"
        />
        <p className="testimonial-slider-text">{item.text}</p>
        <div className="testimonial-slider-info-wrap">
          <div className="testimonial-slider-info-flex">
            <div className="testimonial-slider-name">Service:</div>
            <div className="testimonial-slider-position">{item.service}</div>
          </div>
          <div className="testimonial-slider-info-flex">
            <div className="testimonial-slider-name">Name:</div>
            <div className="testimonial-slider-position">{item.name}</div>
          </div>
        </div>
      </div>
    </div>
  ));

  return (
    <div className="testimonial-slider-frame-wrap">
      <div className="testimonial-slider-frame">
        <Slider
          slides={slides}
          className="testimonial-slider"
          maskClassName="testimonial-slider-mask"
          slideClassName="testimonial-slide"
          leftArrowClassName="testimonial-left-arrow"
          rightArrowClassName="testimonial-right-arrow"
          ariaLabel="Client testimonials"
          arrowIcon={{
            left: (
              <img
                src={hx("674562a4cf487961344195ea_testimonial-arrow-01.svg")}
                alt=""
                className="testimonial-icon"
              />
            ),
            right: (
              <img
                src={hx("67405e568b90f2eb161b220c_service-arrow.svg")}
                alt=""
                className="testimonial-icon"
              />
            ),
          }}
        />
      </div>
    </div>
  );
}
