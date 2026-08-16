import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import {
  ArrowRightIcon,
  ClockIcon,
  FacebookIcon,
  InstagramIcon,
  MapPinIcon,
  PaletteIcon,
  PhoneIcon,
  ScissorsIcon,
  SparklesIcon,
  WhatsAppIcon,
} from "@/components/icons";
import { HomeContactForm } from "@/components/sections/HomeContactForm";
import { HomeWorkGrid } from "@/components/sections/HomeWorkGrid";
import { homeServices, team } from "@/data/home";
import { hx, mapsEmbedUrl, mapsUrl, site } from "@/data/site";

export const metadata: Metadata = {
  title: `${site.fullName} — Hair, Skin, Makeup & Nails in Patna`,
  description:
    "Essencea Unisex Salon on Dak Bungalow Road, Patna. Expert haircuts and colour, facials and skin care, bridal makeup and nail art. Call, WhatsApp or book online.",
};

const serviceIcons = {
  scissors: <ScissorsIcon size={26} />,
  sparkles: <SparklesIcon size={26} />,
  palette: <PaletteIcon size={26} />,
} as const;

const socialLinks = [
  { label: "WhatsApp", href: site.whatsapp, icon: WhatsAppIcon },
  { label: "Instagram", href: site.social.instagram, icon: InstagramIcon },
  { label: "Facebook", href: site.social.facebook, icon: FacebookIcon },
];

export default function Home() {
  return (
    <main>
      {/* 1 — hero */}
      <section className="hp-hero">
        <img
          src={hx("67480efa1e3d8a0d637188bc_about-hero-image.avif")}
          alt=""
          className="hp-hero-bg"
          fetchPriority="high"
        />
        <div className="hp-hero-overlay" />
        <div className="container w-container hp-hero-inner">
          <Reveal className="hp-hero-content" direction="up">
            <span className="hp-hero-eyebrow">Unisex salon · Patna</span>
            <h1 className="hp-hero-title">Expert care, just for you</h1>
            <p className="hp-hero-sub">
              Hair, skin, makeup and nails under one roof on Dak Bungalow Road.
              Our specialists take the time to understand you, so you leave
              feeling like your best self.
            </p>
            <div className="hp-hero-ctas">
              <Link href="/booking" className="hp-btn hp-btn--gold">
                Book appointment
              </Link>
              <a href={site.phoneHref} className="hp-btn hp-btn--ghost">
                <PhoneIcon size={18} />
                Call now
              </a>
              <a
                href={site.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="hp-btn hp-btn--ghost"
              >
                <WhatsAppIcon size={18} className="hp-btn-whatsapp-mark" />
                WhatsApp
              </a>
            </div>
            <div className="hp-hero-meta">
              <span className="hp-hero-meta-item">
                <ClockIcon size={18} />
                {site.hours[0].days.replace(":", "")} {site.hours[0].time}
                &nbsp;·&nbsp;
                {site.hours[1].days.replace(":", "")} {site.hours[1].time}
              </span>
              <span className="hp-hero-social">
                {socialLinks.map(({ label, href, icon: Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hp-social-link"
                    aria-label={`${site.name} on ${label}`}
                  >
                    <Icon size={19} />
                  </a>
                ))}
              </span>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 2 — services */}
      <section className="hp-section" id="services">
        <div className="container w-container">
          <Reveal className="hp-head hp-head--center" direction="up">
            <span className="hp-eyebrow">What we do</span>
            <h2 className="hp-title">Three crafts, one salon</h2>
            <p className="hp-sub">
              Every service is done by a specialist — not a generalist — so the
              work holds up long after you leave.
            </p>
          </Reveal>
          <div className="hp-services-grid">
            {homeServices.map((service, i) => (
              <Reveal key={service.title} direction="up" delay={i * 100}>
                <Link href="/services" className="hp-service-card">
                  <div className="hp-service-media">
                    <img
                      src={service.src}
                      alt={`${service.title} at ${site.fullName}`}
                      loading="lazy"
                    />
                    <span className="hp-service-icon">
                      {serviceIcons[service.icon]}
                    </span>
                  </div>
                  <div className="hp-service-body">
                    <h3 className="hp-service-title">{service.title}</h3>
                    <p className="hp-service-desc">{service.description}</p>
                    <ul className="hp-service-items">
                      {service.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                    <span className="hp-service-link">
                      Explore services
                      <ArrowRightIcon size={16} />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3 — team */}
      <section className="hp-section hp-section--tint" id="team">
        <div className="container w-container">
          <Reveal className="hp-head hp-head--center" direction="up">
            <span className="hp-eyebrow">Our team</span>
            <h2 className="hp-title">The people behind the chair</h2>
            <p className="hp-sub">
              A small team of specialists you can ask for by name.
            </p>
          </Reveal>
          <div className="hp-team-grid">
            {team.map((member, i) => (
              <Reveal key={member.name} direction="up" delay={i * 80}>
                <figure className="hp-team-card">
                  <img
                    src={member.image}
                    alt={`${member.name}, ${member.position} at ${site.fullName}`}
                    loading="lazy"
                  />
                  <figcaption className="hp-team-info">
                    <h3 className="hp-team-name">{member.name}</h3>
                    <div className="hp-team-role">{member.position}</div>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4 — our work */}
      <section className="hp-section" id="work">
        <div className="container w-container">
          <Reveal className="hp-head hp-head--center" direction="up">
            <span className="hp-eyebrow">Our work</span>
            <h2 className="hp-title">Recent from the floor</h2>
            <p className="hp-sub">
              Colour, cuts and treatments on real clients — tap any frame to
              view it full size.
            </p>
          </Reveal>
          <HomeWorkGrid />
          <Reveal className="hp-work-more" direction="up">
            <Link href="/gallery" className="hp-btn hp-btn--ghost-dark">
              View full gallery
              <ArrowRightIcon size={17} />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* 5 — contact */}
      <section className="hp-section hp-section--dark" id="contact">
        <div className="container w-container">
          <div className="hp-contact-grid">
            <Reveal direction="up">
              <span className="hp-eyebrow">Visit us</span>
              <h2 className="hp-title">Book a chair, or just walk in</h2>
              <p className="hp-sub">
                Call, message or drop by — we will find you a slot that fits
                your day.
              </p>

              <div className="hp-contact-rows">
                <div className="hp-contact-row">
                  <span className="hp-contact-icon">
                    <MapPinIcon size={21} />
                  </span>
                  <div>
                    <div className="hp-contact-row-label">Address</div>
                    <div className="hp-contact-row-value">
                      <a
                        href={mapsUrl(site.address)}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {site.address}
                      </a>
                    </div>
                  </div>
                </div>
                <div className="hp-contact-row">
                  <span className="hp-contact-icon">
                    <PhoneIcon size={20} />
                  </span>
                  <div>
                    <div className="hp-contact-row-label">Call us</div>
                    <div className="hp-contact-row-value">
                      <a href={site.phoneHref}>{site.phone}</a>
                    </div>
                  </div>
                </div>
                <div className="hp-contact-row">
                  <span className="hp-contact-icon">
                    <WhatsAppIcon size={20} />
                  </span>
                  <div>
                    <div className="hp-contact-row-label">WhatsApp</div>
                    <div className="hp-contact-row-value">
                      <a
                        href={site.whatsapp}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Message us anytime
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="hp-hours">
                {site.hours.map((entry) => (
                  <div className="hp-hours-row" key={entry.days}>
                    <span className="hp-hours-days">{entry.days.replace(":", "")}</span>
                    <span className="hp-hours-time">{entry.time}</span>
                  </div>
                ))}
              </div>

              <div className="hp-contact-social">
                {socialLinks.map(({ label, href, icon: Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hp-social-link"
                    aria-label={`${site.name} on ${label}`}
                  >
                    <Icon size={19} />
                  </a>
                ))}
              </div>
            </Reveal>

            <Reveal direction="up" delay={120}>
              <div className="hp-form-card">
                <h3 className="hp-form-card-title">Send us a message</h3>
                <p className="hp-form-card-sub">
                  Three fields, thirty seconds — we reply on WhatsApp.
                </p>
                <HomeContactForm />
              </div>
            </Reveal>
          </div>

          <Reveal className="hp-map-wrap" direction="fade">
            <iframe
              src={mapsEmbedUrl(site.address)}
              className="hp-map"
              title={`Map to ${site.fullName}, ${site.address}`}
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </Reveal>
        </div>
      </section>
    </main>
  );
}
