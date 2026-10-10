import Link from "next/link";
import { FacebookIcon, InstagramIcon, WhatsAppIcon, YouTubeIcon } from "@/components/icons";
import { hx, navLinks, site } from "@/data/site";

/**
 * Slim footer: one band with logo / page links / socials, then a copyright
 * bar. The detailed contact block that used to live here now sits in the home
 * page's contact section, so the footer stays out of the way.
 */
const socialLinks = [
  { label: "WhatsApp", href: site.whatsapp, icon: WhatsAppIcon },
  { label: "Instagram", href: site.social.instagram, icon: InstagramIcon },
  { label: "Facebook", href: site.social.facebook, icon: FacebookIcon },
  { label: "YouTube", href: site.social.youtube, icon: YouTubeIcon },
];

const footerNavLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Book Appointment", href: "/booking" },
  { label: "Reviews", href: "/reviews" },
  { label: "Gallery", href: "/gallery" },
  { label: "Blog", href: "/blog" },
  { label: "Membership", href: "/membership" },
  { label: "Contact", href: "/contact" },
  // { label: "Developer Profile", href: "/developer" },
] as const;

export function Footer() {
  return (
    <footer className="hp-footer">
      <div className="container w-container">
        <div className="hp-footer-main">
          <Link href="/" aria-label={`${site.fullName} home`}>
            {/* Footer is always dark, so always the white-wordmark variant. */}
            <img
              src={hx("/brand/logo-horizontal-light.webp")}
              alt={`${site.fullName} logo`}
              className="hp-footer-logo"
            />
          </Link>

          <nav className="hp-footer-nav" aria-label="Footer">
            {footerNavLinks.map((link) => (
              <Link key={link.href} href={link.href}>
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="hp-footer-social">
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
        </div>

        <div className="hp-footer-bar">
          <span>
            © {new Date().getFullYear()} {site.fullName}. All rights reserved.
            {/* · Developed by{" "}
            <Link
              href="/developer"
              style={{
                color: "#D5A755",
                fontWeight: 600,
                textDecoration: "none",
                borderBottom: "1px solid rgba(213, 167, 85, 0.4)",
                paddingBottom: "1px",
              }}
            >
              Vikash Kumar
            </Link> */}
          </span>
          <a href={site.phoneHref}>{site.phone}</a>
        </div>
      </div>
    </footer>
  );
}
