"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { hx, navLinks, site } from "@/data/site";

/**
 * The reference ships two navbar variants. Light (`.navbar`) sits on a dark
 * hero; dark (`.navbar-dark`) is transparent with dark text, used on pages
 * whose hero starts on white. Reference usage: about + contact are dark.
 */
const DARK_ROUTES = ["/about", "/contact"];

/** Top-level links the reference shows outside the dropdown. */
const topLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
] as const;

const tailLinks = [
  { label: "Services", href: "/services" },
  { label: "Blog", href: "/blog" },
] as const;

/** The navbar's own data-duration, i.e. the reference open/close timing. */
const NAV_DURATION = 400;

function useIsCurrent() {
  const pathname = usePathname();
  return (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);
}

/**
 * The reference nav-menu, including the "Pages" dropdown. Rendered twice
 * (desktop + mobile overlay), so dropdown state is per-instance.
 */
function NavMenu({ dark, menuOpen }: { dark: boolean; menuOpen?: boolean }) {
  const isCurrent = useIsCurrent();
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);

  const linkClass = dark ? "nav-link-dark" : "nav-link";
  /* Webflow's JS adds .w--nav-link-open to each link while the mobile menu is
     open — that's the `display: block` that stacks them. Without IX2 the links
     stay inline-block and run together on one line. */
  const openClass = menuOpen ? " w--nav-link-open" : "";

  useEffect(() => {
    if (!open) return;
    const onDocPointerDown = (e: PointerEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onDocPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onDocPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const navLink = (link: { label: string; href: string }) => (
    <Link
      key={link.href}
      href={link.href}
      className={`${linkClass} w-nav-link${openClass}${isCurrent(link.href) ? " w--current" : ""}`}
      aria-current={isCurrent(link.href) ? "page" : undefined}
    >
      {link.label}
    </Link>
  );

  // The reference splits its dropdown across a 2-column grid.
  const half = Math.ceil(navLinks.length / 2);
  const dropdownColumns = [navLinks.slice(0, half), navLinks.slice(half)];

  return (
    <nav
      className="nav-menu w-nav-menu"
      role="navigation"
      {...(menuOpen ? { "data-nav-menu-open": "" } : {})}
    >
      {topLinks.map(navLink)}

      {/* Reference opens this on hover (data-hover="true") and on click.
          Webflow's IX2 isn't loaded, so both are wired up here. */}
      <div
        ref={wrapRef}
        className={`dropdown w-dropdown${open ? " w--open" : ""}`}
        /* .w-dropdown is inline-block; in the stacked mobile menu it needs to
           be a full-width block like the links around it. */
        style={menuOpen ? { display: "block" } : undefined}
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
      >
        <div
          className={`dropdown-toggle ${linkClass} w-dropdown-toggle${openClass}${open ? " w--open" : ""}`}
          role="button"
          tabIndex={0}
          aria-expanded={open}
          aria-haspopup="true"
          onClick={() => setOpen((v) => !v)}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              setOpen((v) => !v);
            }
          }}
        >
          <div className="dropdown-icon w-icon-dropdown-toggle" aria-hidden="true" />
          <div>Pages</div>
        </div>
        <nav className={`dropdown-list w-dropdown-list${open ? " w--open" : ""}`}>
          <div className="grid-dropdown">
            {dropdownColumns.map((column, i) => (
              <div key={i}>
                {column.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`dropdown-link w-dropdown-link${
                      isCurrent(link.href) ? " w--current" : ""
                    }`}
                    aria-current={isCurrent(link.href) ? "page" : undefined}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            ))}
          </div>
        </nav>
      </div>

      {tailLinks.map(navLink)}
    </nav>
  );
}

/**
 * Mobile panel host.
 *
 * The reference ships no `.w-nav-overlay` in its static markup — Webflow's JS
 * injects it on open. That matters because the stylesheet gives it
 * `overflow: hidden` with no height, and the menu inside it is
 * `position: absolute; top: 0` — so the overlay collapses to 0px and clips the
 * panel away entirely. Webflow's JS is what measures the menu and animates the
 * overlay's height; IX2 isn't loaded, so that happens here instead.
 *
 * Kept mounted while closing so the collapse animates rather than snapping,
 * and re-measured on resize/dropdown-toggle via ResizeObserver.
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

    // Track the menu's own height: the Pages dropdown expands it, and so does
    // rotating the device.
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
  /** Stays true through the close animation, so the panel can collapse. */
  const [mounted, setMounted] = useState(false);

  const dark = DARK_ROUTES.some(
    (route) => pathname === route || pathname.startsWith(`${route}/`)
  );

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (open) setMounted(true);
  }, [open]);

  const onClosed = useCallback(() => setMounted(false), []);

  return (
    <div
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
            {/* Two variants of the supplied lockup, recomposed landscape by
                scripts/build-brand.mjs: black wordmark on the light-background
                routes, white wordmark on the transparent-over-dark navbar.
                .logo is height-driven (globals.css) to fit the new aspect. */}
            <img
              src={dark ? "/brand/logo-horizontal-dark.webp" : "/brand/logo-horizontal-light.webp"}
              alt={`${site.fullName} logo`}
              className="logo"
              style={{ objectFit: "contain", objectPosition: "left center" }}
            />
          </Link>

          {/* Desktop menu. Webflow hides this below 991px via
              .w-nav[data-collapse="medium"] .w-nav-menu { display: none } */}
          <NavMenu dark={dark} />

          <div className="right-nav">
            <a
              className={`nav-link-button${dark ? " dark" : ""} w-inline-block`}
              href={site.phoneHref}
            >
              <div className={`nav-button-icon-round${dark ? " primary" : ""}`}>
                {/* The dark variant swaps in a differently-tinted phone icon. */}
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

      {/* Mobile panel. Webflow renders the open menu inside .w-nav-overlay and
          flags it with [data-nav-menu-open], which supplies the dropdown
          positioning and `display: block !important`. See NavOverlay for why
          the overlay also needs its height set. */}
      {mounted && <NavOverlay dark={dark} open={open} onClosed={onClosed} />}
    </div>
  );
}
