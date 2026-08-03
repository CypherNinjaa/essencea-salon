import Link from "next/link";
import Image from "next/image";
import { Phone, Mail, MapPin } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";

function FacebookIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );
}

function InstagramIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
    </svg>
  );
}

function YoutubeIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="bg-salon-black text-white">
      {/* Contact Bar */}
      <div className="border-b border-white/10">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14">
          <div className="grid grid-cols-1 md:grid-cols-[1fr_auto] gap-8 items-center">
            <h2
              className="text-3xl md:text-4xl lg:text-5xl font-light text-white"
              style={{ fontFamily: "var(--font-cormorant)" }}
            >
              Contact us
            </h2>
            <div className="flex flex-col sm:flex-row gap-6 sm:gap-10">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-full bg-gold/15 flex items-center justify-center flex-shrink-0">
                  <Phone className="w-4 h-4 text-gold" />
                </span>
                <a
                  href={`tel:+${siteConfig.whatsapp}`}
                  className="text-sm text-gray-300 hover:text-gold transition-colors"
                  style={{ fontFamily: "var(--font-jost)" }}
                >
                  {siteConfig.phoneFormatted}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-full bg-gold/15 flex items-center justify-center flex-shrink-0">
                  <Mail className="w-4 h-4 text-gold" />
                </span>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="text-sm text-gray-300 hover:text-gold transition-colors"
                  style={{ fontFamily: "var(--font-jost)" }}
                >
                  {siteConfig.email}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-full bg-gold/15 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-4 h-4 text-gold" />
                </span>
                <span
                  className="text-sm text-gray-300"
                  style={{ fontFamily: "var(--font-jost)" }}
                >
                  {siteConfig.address}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="relative overflow-hidden">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
          <div className="grid grid-cols-1 md:grid-cols-[1.5fr_1fr_1fr] gap-10 md:gap-16">
            {/* Brand Column */}
            <div>
              <Link href="/" className="inline-block mb-5">
                <Image
                  src="/essencea-logo.jpeg"
                  alt="Essencea Unisex Salon"
                  width={150}
                  height={60}
                  className="h-14 w-auto object-contain brightness-0 invert"
                />
              </Link>
              <p
                className="text-sm text-gray-400 leading-relaxed max-w-sm mb-8"
                style={{ fontFamily: "var(--font-jost)" }}
              >
                At Essencea, we are committed to delivering personalized beauty
                experiences that make you look and feel your absolute best.
              </p>

              {/* Hours */}
              <div>
                <h3
                  className="text-lg font-semibold text-gold mb-3"
                  style={{ fontFamily: "var(--font-cormorant)" }}
                >
                  Hours
                </h3>
                <div className="space-y-2">
                  <div className="flex items-center gap-3">
                    <span
                      className="text-sm text-gray-400"
                      style={{ fontFamily: "var(--font-jost)" }}
                    >
                      {siteConfig.hours.label}:
                    </span>
                    <span
                      className="text-sm text-white"
                      style={{ fontFamily: "var(--font-jost)" }}
                    >
                      {siteConfig.hours.weekdays}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span
                      className="text-sm text-gray-400"
                      style={{ fontFamily: "var(--font-jost)" }}
                    >
                      Sunday:
                    </span>
                    <span
                      className="text-sm text-white"
                      style={{ fontFamily: "var(--font-jost)" }}
                    >
                      {siteConfig.hours.closed}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Page Links */}
            <div>
              <h3
                className="text-lg font-semibold text-gold mb-5"
                style={{ fontFamily: "var(--font-cormorant)" }}
              >
                Quick Links
              </h3>
              <div
                className="space-y-3"
                style={{ fontFamily: "var(--font-jost)" }}
              >
                {[
                  { href: "/", label: "Home" },
                  { href: "/about", label: "About" },
                  { href: "/services", label: "Services" },
                  { href: "/gallery", label: "Gallery" },
                  { href: "/booking", label: "Book Appointment" },
                  { href: "/blog", label: "Blog" },
                  { href: "/contact", label: "Contact" },
                ].map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="block text-sm text-gray-400 hover:text-gold hover:translate-x-1 transition-all duration-300"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>

            {/* Social + Newsletter */}
            <div>
              <h3
                className="text-lg font-semibold text-gold mb-5"
                style={{ fontFamily: "var(--font-cormorant)" }}
              >
                Follow Us
              </h3>
              <div className="flex gap-3 mb-8">
                <a
                  href={siteConfig.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:bg-gold hover:border-gold hover:text-white transition-all duration-300"
                  aria-label="Facebook"
                >
                  <FacebookIcon className="w-4 h-4" />
                </a>
                <a
                  href={siteConfig.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:bg-gold hover:border-gold hover:text-white transition-all duration-300"
                  aria-label="Instagram"
                >
                  <InstagramIcon className="w-4 h-4" />
                </a>
                <a
                  href={siteConfig.social.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:bg-gold hover:border-gold hover:text-white transition-all duration-300"
                  aria-label="YouTube"
                >
                  <YoutubeIcon className="w-4 h-4" />
                </a>
              </div>

              <h3
                className="text-lg font-semibold text-gold mb-3"
                style={{ fontFamily: "var(--font-cormorant)" }}
              >
                Book Now
              </h3>
              <p
                className="text-sm text-gray-400 mb-4"
                style={{ fontFamily: "var(--font-jost)" }}
              >
                Ready to transform your look?
              </p>
              <Link
                href="/booking"
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-gold-gradient text-white text-sm font-medium hover:shadow-lg hover:shadow-gold/25 transition-all duration-300"
                style={{ fontFamily: "var(--font-jost)" }}
              >
                Book Appointment
              </Link>
            </div>
          </div>
        </div>

        {/* Decorative shapes */}
        <div className="leaf-shape top-8 right-[20%] rotate-45" />
        <div className="leaf-shape bottom-12 left-[15%] -rotate-12" />
      </div>

      {/* Copyright */}
      <div className="border-t border-white/10">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-3">
            <p
              className="text-xs text-gray-500"
              style={{ fontFamily: "var(--font-jost)" }}
            >
              © {new Date().getFullYear()} Essencea Unisex Salon. All rights
              reserved.
            </p>
            <div
              className="flex gap-5 text-xs text-gray-500"
              style={{ fontFamily: "var(--font-jost)" }}
            >
              <Link href="/privacy" className="hover:text-gold transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms" className="hover:text-gold transition-colors">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
