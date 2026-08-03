import Link from "next/link";
import { hx, navLinks, site } from "@/data/site";

/** Reference splits both footer menus across a 2-column grid. */
const half = Math.ceil(navLinks.length / 2);
const pageLinkColumns = [navLinks.slice(0, half), navLinks.slice(half)];

const socialLinks = [
  { label: "Instagram", href: site.social.instagram },
  { label: "Facebook", href: site.social.facebook },
  { label: "YouTube", href: site.social.youtube },
  { label: "WhatsApp", href: site.whatsapp },
];
const socialColumns = [socialLinks.slice(0, 2), socialLinks.slice(2)];

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top-wrap">
        <div className="w-layout-blockcontainer container w-container">
          <div className="grid-footer-top">
            <h2 className="footer-top-title">Contact us</h2>
            <div className="footer-top-item-wrap">
              <div className="footer-top-item">
                <div className="footer-icon-round">
                  <img
                    src={hx("6745a57a91ed848dbeb147d6_contact-icon-01.svg")}
                    alt=""
                    className="footer-icon"
                  />
                </div>
                <a className="footer-link-item" href={site.phoneHref}>
                  {site.phone}
                </a>
              </div>
              <div className="footer-top-item">
                <div className="footer-icon-round">
                  <img
                    src={hx("6745a57adf1298b8748b364b_contact-icon-02.svg")}
                    alt=""
                    className="footer-icon"
                  />
                </div>
                <a className="footer-link-item" href={`mailto:${site.email}`}>
                  {site.email}
                </a>
              </div>
              <div className="footer-top-item">
                <div className="footer-icon-round">
                  <img
                    src={hx("6745a57ace88de64c07b12db_contact-icon-03.svg")}
                    alt=""
                    className="footer-icon"
                  />
                </div>
                <div className="footer-link-text">{site.address}</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-center-wrap">
        <img
          src={hx("67443cd86e3ecdde753d61cb_offer-bg.avif")}
          alt=""
          className="footer-bg"
        />
        <div className="container w-container">
          <div className="footer-wrap">
            <div className="footer-logo-wrap">
              <Link href="/" className="footer-logo-link w-inline-block">
                {/* Footer is always dark, so always the light-ink variant. */}
                <img
                  src="/essencea-logo-light.png"
                  alt={`${site.fullName} logo`}
                  className="footer-logo"
                  style={{ objectFit: "contain", objectPosition: "left center" }}
                />
              </Link>
              <p className="footer-description">
                At Essencea, we are committed to delivering personalized hair,
                skin and beauty experiences.
              </p>
              <div className="footer-timing-wrap">
                <h2 className="footer-timing-title">Hours</h2>
                <div className="footer-time-list">
                  {site.hours.map((h) => (
                    <div key={h.days} className="footer-time-list-item">
                      <div className="footer-time-text">{h.days}</div>
                      <div className="time-text">{h.time}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* .grid-footer-menu is a 2-column grid, so both columns need a
                .footer-links child or the second column renders empty. */}
            <div className="footer-item">
              <h2 className="footer-title">Page links</h2>
              <div className="w-layout-grid grid-footer-menu">
                {pageLinkColumns.map((column, i) => (
                  <div key={i} className="footer-links">
                    {column.map((link) => (
                      <Link key={link.href} href={link.href} className="footer-link">
                        {link.label}
                      </Link>
                    ))}
                  </div>
                ))}
              </div>
            </div>

            <div className="footer-item">
              <h2 className="footer-title">Follow us</h2>
              <div className="w-layout-grid grid-footer-menu">
                {socialColumns.map((column, i) => (
                  <div key={i} className="footer-links">
                    {column.map((link) => (
                      <a
                        key={link.label}
                        className="footer-link"
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {link.label}
                      </a>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="footer-divider" />
          {/* space-between with two children, matching the reference row. */}
          <div className="footer-copyright-wrap">
            <a className="footer-link" href={site.phoneHref}>
              {site.phone}
            </a>
            <p className="footer-copyright">
              © {new Date().getFullYear()} {site.fullName}. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
