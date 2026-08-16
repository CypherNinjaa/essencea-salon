"use client";

import { useRef, useState } from "react";
import { homeServices } from "@/data/home";
import { site } from "@/data/site";

/**
 * Compact contact form for the home page footer section.
 *
 * Same contract as the booking form: frontend-only, so submitting opens
 * WhatsApp with the message pre-filled to the salon. Kept to three fields
 * (name, phone, interest) — every extra field costs conversions, and the
 * salon confirms details in the chat anyway.
 */
type Fields = {
  name: string;
  phone: string;
  service: string;
  message: string;
};

const EMPTY: Fields = { name: "", phone: "", service: "", message: "" };

type Errors = Partial<Record<keyof Fields, string>>;

function validate(values: Fields): Errors {
  const errors: Errors = {};

  if (!values.name.trim()) errors.name = "Please tell us your name.";

  // Same permissive Indian-mobile check as the booking form.
  const digits = values.phone.replace(/\D/g, "");
  const local = digits.replace(/^(91|0)/, "");
  if (!values.phone.trim()) {
    errors.phone = "Please add your phone number.";
  } else if (!/^[6-9]\d{9}$/.test(local)) {
    errors.phone = "That does not look like a 10-digit mobile number.";
  }

  return errors;
}

function buildWhatsAppUrl(values: Fields) {
  const lines = [
    `Hi ${site.name}, I have a question.`,
    "",
    `Name: ${values.name.trim()}`,
    `Phone: ${values.phone.trim()}`,
    values.service ? `Interested in: ${values.service}` : null,
    values.message.trim() ? `Message: ${values.message.trim()}` : null,
  ].filter(Boolean);

  return `${site.whatsapp}?text=${encodeURIComponent(lines.join("\n"))}`;
}

export function HomeContactForm() {
  const [values, setValues] = useState<Fields>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);
  const [blocked, setBlocked] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  const set =
    (field: keyof Fields) =>
    (
      event: React.ChangeEvent<
        HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
      >,
    ) => {
      const next = event.target.value;
      setValues((prev) => ({ ...prev, [field]: next }));
      setErrors((prev) => (prev[field] ? { ...prev, [field]: undefined } : prev));
    };

  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const found = validate(values);
    setErrors(found);

    const firstBad = Object.keys(found)[0];
    if (firstBad) {
      formRef.current
        ?.querySelector<HTMLElement>(`[name="${firstBad}"]`)
        ?.focus();
      return;
    }

    const opened = window.open(buildWhatsAppUrl(values), "_blank", "noopener,noreferrer");
    if (opened) {
      setSent(true);
      setBlocked(false);
    } else {
      setBlocked(true);
    }
  };

  const fieldProps = (field: keyof Fields) => ({
    id: `contact-${field}`,
    name: field,
    value: values[field],
    onChange: set(field),
    "aria-invalid": errors[field] ? true : undefined,
    "aria-describedby": errors[field] ? `contact-${field}-error` : undefined,
  });

  const errorFor = (field: keyof Fields) =>
    errors[field] ? (
      <div
        id={`contact-${field}-error`}
        className="error-message"
        style={{ marginTop: -6, marginBottom: 14, padding: 10 }}
        role="alert"
      >
        {errors[field]}
      </div>
    ) : null;

  return (
    <div className="w-form">
      <form ref={formRef} onSubmit={onSubmit} noValidate>
        <div className="hp-form-pair">
          <div className="input-group">
            <label htmlFor="contact-name" className="w-form-label">
              Your name
            </label>
            <input
              {...fieldProps("name")}
              type="text"
              autoComplete="name"
              placeholder="Full name"
              className="form-input dark-input w-input"
            />
            {errorFor("name")}
          </div>

          <div className="input-group">
            <label htmlFor="contact-phone" className="w-form-label">
              Phone number
            </label>
            <input
              {...fieldProps("phone")}
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              placeholder="10-digit mobile number"
              className="form-input dark-input w-input"
            />
            {errorFor("phone")}
          </div>
        </div>

        <div className="input-group">
          <label htmlFor="contact-service" className="w-form-label">
            I&apos;m interested in <span className="text-small">(optional)</span>
          </label>
          <select {...fieldProps("service")} className="form-select dark-input w-select">
            <option value="">Choose a service</option>
            {homeServices.map((service) => (
              <option key={service.title} value={service.title}>
                {service.title}
              </option>
            ))}
            <option value="Something else">Something else</option>
          </select>
        </div>

        <div className="input-group">
          <label htmlFor="contact-message" className="w-form-label">
            Message <span className="text-small">(optional)</span>
          </label>
          <textarea
            {...fieldProps("message")}
            rows={3}
            placeholder="Tell us what you have in mind"
            className="form-input form-textarea dark-input w-input"
          />
        </div>

        <button
          type="submit"
          className="button-primary-1 button-full appointment-button w-button"
        >
          Send on WhatsApp
        </button>

        <p className="text-small" style={{ marginTop: 16, marginBottom: 0 }}>
          This opens WhatsApp with your message ready to send. Prefer to talk?{" "}
          <a href={site.phoneHref}>Call {site.phone}</a>.
        </p>
      </form>

      <div
        className="w-form-done"
        role="status"
        style={sent ? { display: "block" } : undefined}
      >
        <div>
          Thanks! WhatsApp should have opened with your message. Send it and we
          will get back to you shortly.
        </div>
      </div>

      <div
        className="w-form-fail"
        role="alert"
        style={blocked ? { display: "block" } : undefined}
      >
        <div>
          We could not open WhatsApp — your browser may have blocked the popup.{" "}
          <a href={site.whatsapp} target="_blank" rel="noopener noreferrer">
            Open WhatsApp
          </a>{" "}
          or call us on <a href={site.phoneHref}>{site.phone}</a>.
        </div>
      </div>
    </div>
  );
}
