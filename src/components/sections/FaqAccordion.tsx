"use client";

import { useEffect, useRef, useState } from "react";
import { faqs } from "@/data/home";

/**
 * `.faqs-wrap` accordion. The reference drives this with Webflow IX2: the
 * closed items ship `style="height:0px"` on `.accordion-content` and their
 * `.accordion-icon-minus` is rotated 90deg (so plus + minus read as a "+");
 * the open item has `.open` on both icons and the minus un-rotated. Both of
 * those are runtime values, so they stay inline here — no new CSS.
 */
export function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="faqs-wrap">
      {faqs.map((faq, i) => (
        <AccordionItem
          key={faq.question}
          index={i}
          question={faq.question}
          answer={faq.answer}
          open={openIndex === i}
          onToggle={() => setOpenIndex((current) => (current === i ? -1 : i))}
        />
      ))}
    </div>
  );
}

function AccordionItem({
  index,
  question,
  answer,
  open,
  onToggle,
}: {
  index: number;
  question: string;
  answer: string;
  open: boolean;
  onToggle: () => void;
}) {
  const innerRef = useRef<HTMLParagraphElement>(null);
  const [height, setHeight] = useState(0);

  // Track the natural content height so the open state can animate to a real
  // pixel value (CSS cannot transition to `auto`).
  useEffect(() => {
    const inner = innerRef.current;
    if (!inner) return;
    const measure = () => setHeight(inner.getBoundingClientRect().height);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(inner);
    return () => observer.disconnect();
  }, []);

  // The reference leaves the first accordion's title as an h2 and the rest h3.
  const Title = index === 0 ? "h2" : "h3";
  const contentId = `faq-content-${index}`;
  const headingId = `faq-heading-${index}`;

  return (
    <div className="accordion-item">
      <button
        type="button"
        id={headingId}
        aria-expanded={open}
        aria-controls={contentId}
        onClick={onToggle}
        className="accordion-heading text-left"
        // UA button defaults only (cf. Slider.tsx) — .accordion-heading still
        // supplies every visual: flex, space-between, gap and padding.
        style={{ background: "transparent", width: "100%" }}
      >
        <Title className="accordion-title">{question}</Title>
        <div className="accordion-icon-wrap">
          <div className={`accordion-icon-plus${open ? " open" : ""}`} />
          <div
            className={`accordion-icon-minus${open ? " open" : ""}`}
            style={{
              transform: `rotateZ(${open ? 0 : 90}deg)`,
              transition: "transform 0.4s ease",
            }}
          />
        </div>
      </button>

      <div
        id={contentId}
        role="region"
        aria-labelledby={headingId}
        className="accordion-content"
        style={{ height: open ? height : 0, transition: "height 0.4s ease" }}
      >
        <p ref={innerRef} className="accordion-description">
          {answer}
        </p>
      </div>
    </div>
  );
}
