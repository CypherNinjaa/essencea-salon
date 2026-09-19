import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { JsonLd } from "@/components/JsonLd";
import {
  CodeIcon,
  ExternalLinkIcon,
  GithubIcon,
  GlobeIcon,
  HashnodeIcon,
  InstagramIcon,
  LinkedinIcon,
  PhoneIcon,
  SparklesIcon,
  WhatsAppIcon,
} from "@/components/icons";
import { getBreadcrumbSchema, SITE_URL } from "@/data/seo";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Vikash Kumar | Full-Stack Web Architect & Technical SEO Specialist",
  description:
    "Meet Vikash Kumar (@vikashintech) — Full-Stack Web Architect and Technical SEO Specialist who engineered the high-performance Essencea Unisex Salon digital experience.",
  alternates: {
    canonical: "/developer/",
  },
  openGraph: {
    title: "Vikash Kumar | Full-Stack Web Architect & Technical SEO Specialist",
    description:
      "Meet Vikash Kumar (@vikashintech) — Full-Stack Web Architect and Technical SEO Specialist who engineered the high-performance Essencea Unisex Salon digital experience.",
    url: `${SITE_URL}/developer/`,
    images: [
      {
        url: "/developer/vikash.jpg",
        width: 1000,
        height: 1000,
        alt: "Vikash Kumar - Web Engineer & SEO Specialist",
      },
    ],
  },
};

const developerSocials = [
  {
    name: "LinkedIn",
    handle: "Vikash Kumar ✪",
    url: "https://www.linkedin.com/in/vikashintech/",
    icon: LinkedinIcon,
    badge: "Connect on LinkedIn",
    color: "#0A66C2",
  },
  {
    name: "GitHub",
    handle: "cypherninjaa",
    url: "https://github.com/cypherninjaa",
    icon: GithubIcon,
    badge: "View Source & Projects",
    color: "#24292e",
  },
  {
    name: "Instagram",
    handle: "@vikashintech",
    url: "https://www.instagram.com/vikashintech",
    icon: InstagramIcon,
    badge: "Follow on Instagram",
    color: "#E1306C",
  },
  {
    name: "Hashnode",
    handle: "@vikashintech",
    url: "https://hashnode.com/@vikashintech",
    icon: HashnodeIcon,
    badge: "Read Technical Articles",
    color: "#2962FF",
  },
];

const technicalCapabilities = [
  {
    title: "Full-Stack Web Engineering",
    desc: "Architecting high-speed web apps with Next.js 16 (App Router), React 19, TypeScript, modern CSS architectures, and edge deployment.",
  },
  {
    title: "Technical SEO & Search Console",
    desc: "100/100 Google Search Central compliance, dynamic XML sitemaps, advanced JSON-LD structured schemas, and Core Web Vitals optimization.",
  },
  {
    title: "Bespoke Luxury UI/UX Design",
    desc: "Tailoring responsive, high-converting aesthetic interfaces with micro-interactions, custom brand design systems, and fluid mobile UX.",
  },
  {
    title: "Cloud & Edge Infrastructure",
    desc: "Zero-maintenance edge deployments across Cloudflare Workers, Cloudflare Pages, Vercel, Netlify, and automated CI/CD GitHub Actions.",
  },
];

const essenceaEngineeringHighlights = [
  {
    metric: "100%",
    title: "Static Page Generation",
    detail: "Zero server latency with instant pre-rendered edge caching for all routes.",
  },
  {
    metric: "0 CLS",
    title: "Layout Stability",
    detail: "Zero visual shifts with responsive image wrappers and modern typography tokens.",
  },
  {
    metric: "10+ Schemas",
    title: "Rich Search Results",
    detail: "LocalBusiness, BeautySalon, Breadcrumbs, FAQs, Services, and Review structured data.",
  },
  {
    metric: "1-Click",
    title: "Direct WhatsApp Booking",
    detail: "Interactive, friction-free booking and contact pipelines with auto-filled message drafting.",
  },
];

export default function DeveloperPage() {
  const breadcrumbs = getBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Developer Profile", url: "/developer/" },
  ]);

  const personSchema = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    mainEntity: {
      "@type": "Person",
      name: "Vikash Kumar",
      alternateName: "cypherninjaa",
      jobTitle: "Full-Stack Web Architect & Technical SEO Specialist",
      url: `${SITE_URL}/developer/`,
      image: `${SITE_URL}/developer/vikash.jpg`,
      sameAs: [
        "https://github.com/cypherninjaa",
        "https://www.linkedin.com/in/vikashintech/",
        "https://www.instagram.com/vikashintech",
        "https://hashnode.com/@vikashintech",
      ],
      knowsAbout: [
        "Web Development",
        "Next.js",
        "React",
        "TypeScript",
        "Technical SEO",
        "Google Search Console",
        "Cloudflare Workers",
        "Frontend Architecture",
      ],
    },
  };

  return (
    <main style={{ backgroundColor: "#0F231C", color: "#F5F3E9", minHeight: "100vh" }}>
      <JsonLd data={breadcrumbs} />
      <JsonLd data={personSchema} />

      {/* Hero Header - styled with negative top margin to sit behind the transparent navbar */}
      <section
        style={{
          marginTop: "-140px",
          paddingTop: "180px",
          paddingBottom: "60px",
          borderBottom: "1px solid rgba(229, 211, 169, 0.15)",
        }}
      >
        <div className="container w-container">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: "48px",
              alignItems: "center",
            }}
          >
            {/* Photo Wrap */}
            <div style={{ display: "flex", justifyContent: "center" }}>
              <div
                style={{
                  position: "relative",
                  width: "280px",
                  height: "280px",
                  borderRadius: "50%",
                  padding: "6px",
                  background: "linear-gradient(135deg, #D5A755, #EBD5A0, #A67C2E)",
                  boxShadow: "0 20px 45px rgba(0,0,0,0.5), 0 0 35px rgba(213, 167, 85, 0.3)",
                }}
              >
                <img
                  src="/developer/vikash.jpg"
                  alt="Vikash Kumar - Full-Stack Web Architect"
                  style={{
                    width: "100%",
                    height: "100%",
                    borderRadius: "50%",
                    objectFit: "cover",
                    display: "block",
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    bottom: "12px",
                    right: "12px",
                    backgroundColor: "#16A34A",
                    width: "22px",
                    height: "22px",
                    borderRadius: "50%",
                    border: "3px solid #0F231C",
                  }}
                  title="Available for Projects"
                />
              </div>
            </div>

            {/* Content Wrap */}
            <div>
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  padding: "6px 14px",
                  borderRadius: "999px",
                  backgroundColor: "rgba(213, 167, 85, 0.15)",
                  border: "1px solid rgba(213, 167, 85, 0.4)",
                  color: "#EBD5A0",
                  fontSize: "13px",
                  fontWeight: 600,
                  letterSpacing: "0.5px",
                  marginBottom: "16px",
                }}
              >
                <span
                  style={{
                    width: "8px",
                    height: "8px",
                    borderRadius: "50%",
                    backgroundColor: "#4ADE80",
                    display: "inline-block",
                  }}
                />
                DEVELOPER PROFILE &amp; ARCHITECT
              </div>

              <h1
                style={{
                  fontSize: "clamp(32px, 5vw, 44px)",
                  fontWeight: 700,
                  fontFamily: "var(--font-heading, inherit)",
                  color: "#FFFFFF",
                  margin: "0 0 12px",
                  lineHeight: 1.15,
                }}
              >
                Vikash Kumar
              </h1>

              <p
                style={{
                  fontSize: "18px",
                  color: "#D5A755",
                  fontWeight: 600,
                  margin: "0 0 16px",
                }}
              >
                Full-Stack Web Architect · Senior Technical SEO Specialist
              </p>

              <p
                style={{
                  fontSize: "15.5px",
                  lineHeight: 1.7,
                  color: "rgba(245, 243, 233, 0.82)",
                  margin: "0 0 28px",
                  maxWidth: "580px",
                }}
              >
                I specialize in crafting ultra-fast, visually stunning, and highly converting digital products with Next.js, modern UI engineering, and high-impact Google Search SEO. Built the digital presence for Essencea Unisex Salon.
              </p>

              {/* Social CTA Badges */}
              <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
                {developerSocials.map((social) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={social.name}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "8px",
                        padding: "10px 18px",
                        borderRadius: "10px",
                        backgroundColor: "rgba(255, 255, 255, 0.07)",
                        border: "1px solid rgba(229, 211, 169, 0.25)",
                        color: "#FFFFFF",
                        fontSize: "14px",
                        fontWeight: 500,
                        textDecoration: "none",
                        transition: "all 0.25s ease",
                      }}
                      className="hp-btn-hover-effect"
                    >
                      <Icon size={18} />
                      <span>{social.name}</span>
                      <ExternalLinkIcon size={14} style={{ opacity: 0.6 }} />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Case Study: Essencea Unisex Salon */}
      <section style={{ padding: "70px 0", borderBottom: "1px solid rgba(229, 211, 169, 0.15)" }}>
        <div className="container w-container">
          <div style={{ textAlign: "center", maxWidth: "680px", margin: "0 auto 48px" }}>
            <span
              style={{
                color: "#D5A755",
                fontSize: "13px",
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: "1.5px",
              }}
            >
              Case Study Spotlight
            </span>
            <h2
              style={{
                fontSize: "clamp(26px, 4vw, 36px)",
                color: "#FFFFFF",
                fontWeight: 700,
                margin: "10px 0 14px",
              }}
            >
              Engineering Essencea Unisex Salon
            </h2>
            <p style={{ color: "rgba(245, 243, 233, 0.78)", fontSize: "15.5px", lineHeight: 1.6 }}>
              A high-end salon website built to dominate local Patna searches while providing clients with a seamless, mobile-first booking experience.
            </p>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
              gap: "24px",
            }}
          >
            {essenceaEngineeringHighlights.map((item, idx) => (
              <div
                key={idx}
                style={{
                  padding: "30px 24px",
                  borderRadius: "16px",
                  backgroundColor: "rgba(255, 255, 255, 0.04)",
                  border: "1px solid rgba(229, 211, 169, 0.18)",
                  backdropFilter: "blur(10px)",
                }}
              >
                <div
                  style={{
                    fontSize: "32px",
                    fontWeight: 700,
                    color: "#D5A755",
                    fontFamily: "var(--font-heading, inherit)",
                    marginBottom: "8px",
                  }}
                >
                  {item.metric}
                </div>
                <h3
                  style={{
                    fontSize: "18px",
                    color: "#FFFFFF",
                    fontWeight: 600,
                    margin: "0 0 8px",
                  }}
                >
                  {item.title}
                </h3>
                <p
                  style={{
                    fontSize: "14px",
                    color: "rgba(245, 243, 233, 0.72)",
                    lineHeight: 1.6,
                    margin: 0,
                  }}
                >
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technical Capabilities Grid */}
      <section style={{ padding: "70px 0", borderBottom: "1px solid rgba(229, 211, 169, 0.15)" }}>
        <div className="container w-container">
          <div style={{ textAlign: "center", maxWidth: "680px", margin: "0 auto 48px" }}>
            <span
              style={{
                color: "#D5A755",
                fontSize: "13px",
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: "1.5px",
              }}
            >
              Core Competencies
            </span>
            <h2
              style={{
                fontSize: "clamp(26px, 4vw, 36px)",
                color: "#FFFFFF",
                fontWeight: 700,
                margin: "10px 0 14px",
              }}
            >
              Services &amp; Specializations
            </h2>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: "24px",
            }}
          >
            {technicalCapabilities.map((cap, idx) => (
              <div
                key={idx}
                style={{
                  padding: "32px 28px",
                  borderRadius: "16px",
                  backgroundColor: "rgba(255, 255, 255, 0.04)",
                  border: "1px solid rgba(229, 211, 169, 0.18)",
                  display: "flex",
                  flexDirection: "column",
                  gap: "12px",
                }}
              >
                <div
                  style={{
                    width: "44px",
                    height: "44px",
                    borderRadius: "12px",
                    backgroundColor: "rgba(213, 167, 85, 0.15)",
                    border: "1px solid rgba(213, 167, 85, 0.3)",
                    display: "grid",
                    placeItems: "center",
                    color: "#D5A755",
                  }}
                >
                  <CodeIcon size={22} />
                </div>
                <h3 style={{ fontSize: "19px", color: "#FFFFFF", fontWeight: 600, margin: 0 }}>
                  {cap.title}
                </h3>
                <p
                  style={{
                    fontSize: "14.5px",
                    color: "rgba(245, 243, 233, 0.75)",
                    lineHeight: 1.65,
                    margin: 0,
                  }}
                >
                  {cap.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Connect & Hire CTA */}
      <section style={{ padding: "80px 0 90px" }}>
        <div className="container w-container">
          <div
            style={{
              padding: "54px 36px",
              borderRadius: "24px",
              background: "linear-gradient(135deg, rgba(213, 167, 85, 0.16), rgba(15, 35, 28, 0.95))",
              border: "1px solid rgba(213, 167, 85, 0.35)",
              textAlign: "center",
              maxWidth: "800px",
              margin: "0 auto",
              boxShadow: "0 25px 60px rgba(0,0,0,0.4)",
            }}
          >
            <h2
              style={{
                fontSize: "clamp(26px, 4.5vw, 38px)",
                color: "#FFFFFF",
                fontWeight: 700,
                margin: "0 0 16px",
              }}
            >
              Have a Project in Mind?
            </h2>
            <p
              style={{
                fontSize: "16px",
                color: "rgba(245, 243, 233, 0.85)",
                lineHeight: 1.65,
                maxWidth: "580px",
                margin: "0 auto 32px",
              }}
            >
              Whether you need a high-performance business website, Next.js web application, or a complete Google SEO overhaul, let&apos;s build something exceptional together.
            </p>

            <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "16px" }}>
              <a
                href="https://www.linkedin.com/in/vikashintech/"
                target="_blank"
                rel="noopener noreferrer"
                className="hp-btn hp-btn--gold"
                style={{ padding: "14px 28px", fontSize: "15px", fontWeight: 600 }}
              >
                <LinkedinIcon size={18} />
                Connect on LinkedIn
              </a>
              <a
                href="https://github.com/cypherninjaa"
                target="_blank"
                rel="noopener noreferrer"
                className="hp-btn hp-btn--ghost"
                style={{ padding: "14px 28px", fontSize: "15px", fontWeight: 600 }}
              >
                <GithubIcon size={18} />
                Explore GitHub
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
