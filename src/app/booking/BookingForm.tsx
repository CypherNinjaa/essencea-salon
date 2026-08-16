"use client";

import { useEffect, useRef, useState } from "react";
import { serviceCategories } from "@/data/services";
import { site } from "@/data/site";

/**
 * Appointment request form.
 *
 * Frontend-only by design (backend is a later phase): submitting opens WhatsApp
 * with the details pre-filled as a message to the salon, so a booking actually
 * reaches someone today with no server, database, or third-party booking
 * account. Swap `buildWhatsAppUrl` for a POST to a real endpoint when the
 * backend lands — nothing else in here has to change.
 *
 * Markup follows Webflow's own form contract (.w-form wrapper, .w-input /
 * .w-select on the controls, .w-form-done / .w-form-fail siblings) so the
 * reference stylesheet styles it with no CSS of our own.
 */

/**
 * Bookable start times.
 *
 * Derived by hand from `site.hours` — weekdays run 10:00 AM – 8:30 PM and
 * weekends 9:00 AM – 9:00 PM, so a single 10:00-start list stays inside
 * opening hours every day. Half-hourly, stopping at 19:30 so the last slot
 * still fits inside closing time. If the salon ever runs different hours per
 * day this needs to become a function of the selected date.
 */
const TIME_SLOTS = (() => {
  const slots: string[] = [];
  for (let minutes = 10 * 60; minutes <= 19 * 60 + 30; minutes += 30) {
    const h24 = Math.floor(minutes / 60);
    const mm = minutes % 60 === 0 ? "00" : "30";
    const h12 = h24 > 12 ? h24 - 12 : h24;
    slots.push(`${h12}:${mm} ${h24 >= 12 ? "PM" : "AM"}`);
  }
  return slots;
})();

type Fields = {
  name: string;
  phone: string;
  email: string;
  service: string;
  date: string;
  time: string;
  notes: string;
};

const EMPTY: Fields = {
  name: "",
  phone: "",
  email: "",
  service: "",
  date: "",
  time: "",
  notes: "",
};

type Errors = Partial<Record<keyof Fields, string>>;

/**
 * Indian mobile numbers are 10 digits starting 6-9, optionally with a +91 or 0
 * prefix and any mix of spaces/dashes. Deliberately permissive — a form that
 * rejects a real customer's number is worse than one that lets a typo through,
 * since a human reads every request anyway.
 */
function validate(values: Fields): Errors {
  const errors: Errors = {};

  if (!values.name.trim()) errors.name = "Please tell us your name.";

  const digits = values.phone.replace(/\D/g, "");
  const local = digits.replace(/^(91|0)/, "");
  if (!values.phone.trim()) {
    errors.phone = "Please add a phone number so we can confirm your slot.";
  } else if (!/^[6-9]\d{9}$/.test(local)) {
    errors.phone = "That does not look like a 10-digit mobile number.";
  }

  // Email is optional — the phone number is what we actually confirm on.
  if (values.email.trim() && !/^\S+@\S+\.\S+$/.test(values.email.trim())) {
    errors.email = "Please check the email address.";
  }

  if (!values.service) errors.service = "Please choose a service.";
  if (!values.date) errors.date = "Please pick a date.";
  if (!values.time) errors.time = "Please pick a time.";

  return errors;
}

function buildWhatsAppUrl(values: Fields) {
  const lines = [
    `Hi ${site.name}, I'd like to book an appointment.`,
    "",
    `Name: ${values.name.trim()}`,
    `Phone: ${values.phone.trim()}`,
    values.email.trim() ? `Email: ${values.email.trim()}` : null,
    `Service: ${values.service}`,
    `Preferred date: ${values.date}`,
    `Preferred time: ${values.time}`,
    values.notes.trim() ? `Notes: ${values.notes.trim()}` : null,
  ].filter(Boolean);

  return `${site.whatsapp}?text=${encodeURIComponent(lines.join("\n"))}`;
}

export function BookingForm() {
  const [values, setValues] = useState<Fields>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);
  const [blocked, setBlocked] = useState(false);
  /** Set after mount: today's date depends on the client's clock, and reading
      it during render would desync the server-rendered HTML. */
  const [today, setToday] = useState("");
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    const now = new Date();
    const pad = (n: number) => String(n).padStart(2, "0");
    setToday(`${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`);
  }, []);

  const set = (field: keyof Fields) => (
    event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) => {
    const next = event.target.value;
    setValues((prev) => ({ ...prev, [field]: next }));
    // Clear this field's error as soon as it is touched; re-checked on submit.
    setErrors((prev) => (prev[field] ? { ...prev, [field]: undefined } : prev));
  };

  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const found = validate(values);
    setErrors(found);

    const firstBad = Object.keys(found)[0];
    if (firstBad) {
      // Move focus to the first problem so the message is announced rather than
      // just rendered further down the page.
      formRef.current
        ?.querySelector<HTMLElement>(`[name="${firstBad}"]`)
        ?.focus();
      return;
    }

    const url = buildWhatsAppUrl(values);
    const opened = window.open(url, "_blank", "noopener,noreferrer");
    if (opened) {
      setSent(true);
      setBlocked(false);
    } else {
      // Popup blocker, or no WhatsApp handler. Don't claim it was sent.
      setBlocked(true);
    }
  };

  /** Shared plumbing so every control announces its own error identically. */
  const fieldProps = (field: keyof Fields) => ({
    id: `booking-${field}`,
    name: field,
    value: values[field],
    onChange: set(field),
    "aria-invalid": errors[field] ? true : undefined,
    "aria-describedby": errors[field] ? `booking-${field}-error` : undefined,
  });

  const errorFor = (field: keyof Fields) =>
    errors[field] ? (
      <div
        id={`booking-${field}-error`}
        className="error-message margin-bottom-4"
        role="alert"
      >
        {errors[field]}
      </div>
    ) : null;

  return (
    <div className="w-form">
      <form
        ref={formRef}
        className="appointment-form"
        onSubmit={onSubmit}
        noValidate
      >
        <div className="w-layout-grid grid-input-group">
          <div className="input-group">
            <label htmlFor="booking-name" className="w-form-label margin-bottom-4">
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
            <label htmlFor="booking-phone" className="w-form-label margin-bottom-4">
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
          <label htmlFor="booking-email" className="w-form-label margin-bottom-4">
            Email <span className="text-small">(optional)</span>
          </label>
          <input
            {...fieldProps("email")}
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            className="form-input dark-input w-input"
          />
          {errorFor("email")}
        </div>

        <div className="input-group">
          <label htmlFor="booking-service" className="w-form-label margin-bottom-4">
            Service
          </label>
          <select {...fieldProps("service")} className="form-select dark-input w-select">
            <option value="">Choose a service</option>
            {serviceCategories.map((category) => (
              <option key={category.title} value={category.title}>
                {category.title}
              </option>
            ))}
            <option value="Something else">Something else</option>
          </select>
          {errorFor("service")}
        </div>

        <div className="w-layout-grid grid-input-group">
          <div className="input-group">
            <label htmlFor="booking-date" className="w-form-label margin-bottom-4">
              Preferred date
            </label>
            <input
              {...fieldProps("date")}
              type="date"
              min={today || undefined}
              className="form-input dark-input w-input"
            />
            {errorFor("date")}
          </div>

          <div className="input-group">
            <label htmlFor="booking-time" className="w-form-label margin-bottom-4">
              Preferred time
            </label>
            <select {...fieldProps("time")} className="form-select dark-input w-select">
              <option value="">Choose a time</option>
              {TIME_SLOTS.map((slot) => (
                <option key={slot} value={slot}>
                  {slot}
                </option>
              ))}
            </select>
            {errorFor("time")}
          </div>
        </div>

        <div className="input-group">
          <label htmlFor="booking-notes" className="w-form-label margin-bottom-4">
            Anything we should know? <span className="text-small">(optional)</span>
          </label>
          <textarea
            {...fieldProps("notes")}
            rows={4}
            placeholder="A stylist you'd like, or what you have in mind"
            className="form-input form-textarea dark-input w-input"
          />
        </div>

        <button
          type="submit"
          className="button-primary-1 button-full appointment-button w-button"
        >
          Send request on WhatsApp
        </button>

        {/* Says exactly what happens, because it isn't a booking yet — a person
            still has to reply and confirm the slot. */}
        <p className="text-small margin-bottom-4" style={{ marginTop: 20 }}>
          This opens WhatsApp with your details filled in. Send the message and we
          will confirm your slot. Prefer to talk?{" "}
          <a href={site.phoneHref}>Call {site.phone}</a>.
        </p>
      </form>

      {/* Webflow's own success/failure siblings — hidden by the stylesheet
          (display:none) until we flip them on, matching its markup contract. */}
      <div
        className="w-form-done"
        role="status"
        style={sent ? { display: "block" } : undefined}
      >
        <div>
          Thanks! WhatsApp should have opened with your request. Send the message
          and we will confirm your appointment shortly.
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
