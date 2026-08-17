"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { hx, navLinks, site } from "@/data/site";

/**
 * The navbar supports light (`.navbar`) on dark heroes, and dark (`.navbar-dark`)
 * transparent with dark text on pages whose hero starts on white.
 */
const DARK_ROUTES = ["/about", "/contact"];

const NAV_DURATION = 400;

function useIsCurrent() {
  const pathname = usePathname();
  return (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);
}

/**
 * The nav menu rendering top-level links directly in a single row.
 */
function NavMenu({ dark, menuOpen }: { dark: boolean; menuOpen?: boolean }) {
  const isCurrent = useIsCurrent();
  const linkClass = dark ? "nav-link-dark" : "nav-link";
  const openClass = menuOpen ? " w--nav-link-open" : "";

  return (
    <nav
      className="nav-menu w-nav-menu"
      role="navigation"
      {...(menuOpen ? { "data-nav-menu-open": "" } : {})}
    >
      {navLinks.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className={`${linkClass} w-nav-link${openClass}${isCurrent(link.href) ? " w--current" : ""}`}
          aria-current={isCurrent(link.href) ? "page" : undefined}
        >
          {link.label}
        </Link>
      ))}
    </nav>
  );
}

/**
 * Mobile panel host.
 */
function NavOverlay({
  dark,
  open,
  onClosed,
}: {
  dark: boolean;
  open: boolean;
  onClosed: () => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState(0);

  useEffect(() => {
    const overlay = ref.current;
    const menu = overlay?.firstElementChild;
    if (!overlay || !menu) return;

    if (!open) {
      setHeight(0);
      const timer = window.setTimeout(onClosed, NAV_DURATION);
      return () => window.clearTimeout(timer);
    }

    const measure = () => setHeight(menu.getBoundingClientRect().height);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(menu);
    return () => ro.disconnect();
  }, [open, onClosed]);

  return (
    <div
      ref={ref}
      className="w-nav-overlay"
      style={{
        display: "block",
        height,
        transition: `height ${NAV_DURATION}ms ease`,
      }}
    >
      <NavMenu dark={dark} menuOpen />
    </div>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);

  const dark = DARK_ROUTES.some(
    (route) => pathname === route || pathname.startsWith(`${route}/`)
  );

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (open) setMounted(true);
  }, [open]);

  // Click outside to automatically close the mobile menu
  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (e: PointerEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  const onClosed = useCallback(() => setMounted(false), []);

  return (
    <div
      ref={navRef}
      className={`${dark ? "navbar-dark" : "navbar"} w-nav`}
      data-animation="default"
      data-collapse="medium"
      data-duration="400"
      data-easing="ease"
      data-easing2="ease"
      role="banner"
    >
      <div className="container w-container">
        <div className="w-layout-grid grid-nav">
          <Link
            href="/"
            className={`brand w-nav-brand${pathname === "/" ? " w--current" : ""}`}
            aria-label={`${site.fullName} home`}
          >
            <img
              src={hx(dark ? "/brand/logo-horizontal-dark.webp" : "/brand/logo-horizontal-light.webp")}
              alt={`${site.fullName} logo`}
              className="logo"
              style={{ objectFit: "contain", objectPosition: "left center" }}
            />
          </Link>

          {/* Desktop menu in single row */}
          <NavMenu dark={dark} />

          <div className="right-nav">
            <a
              className={`nav-link-button${dark ? " dark" : ""} w-inline-block`}
              href={site.phoneHref}
            >
              <div className={`nav-button-icon-round${dark ? " primary" : ""}`}>
                <img
                  src={hx(
                    dark
                      ? "6745a57a91ed848dbeb147d6_contact-icon-01.svg"
                      : "6745a851eb3b4858f47686b9_phone-icon.svg"
                  )}
                  alt=""
                  className="nav-button-icon"
                />
              </div>
              <div>{site.phone}</div>
            </a>
            <button
              type="button"
              className={`menu-button w-nav-button${open ? " w--open" : ""}`}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
            >
              <div className="w-icon-nav-menu" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {mounted && <NavOverlay dark={dark} open={open} onClosed={onClosed} />}
    </div>
  );
}
