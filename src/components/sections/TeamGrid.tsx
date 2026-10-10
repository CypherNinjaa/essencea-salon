import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { InstagramIcon, PhoneIcon, SparklesIcon } from "@/components/icons";
import { owners, teamMembers } from "@/data/team";
import { hx, site } from "@/data/site";

interface TeamGridProps {
  title?: string;
  subtitle?: string;
  showButton?: boolean;
}

export function TeamGrid({
  title = "Meet Our Specialists",
  subtitle = "Trained experts in hair, skin, nails and makeup at Essencea Patna.",
  showButton = true,
}: TeamGridProps) {
  return (
    <section className="essencea-team-section">
      <div className="container w-container">
        {/* Leadership & Owners */}
        <Reveal className="hp-head hp-head--center" direction="up">
          <span className="hp-eyebrow">Leadership &amp; Vision</span>
          <h2 className="hp-title">Founders &amp; Owners</h2>
          <p className="hp-sub">
            The visionary leadership behind Essencea Unisex Salon, dedicated to bringing premium hair, beauty, and luxury bridal services to Patna.
          </p>
        </Reveal>

        <Reveal direction="up" delay={80}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: "24px",
              maxWidth: "840px",
              margin: "24px auto 60px",
            }}
          >
            {owners.map((owner) => (
              <div
                key={owner.name}
                style={{
                  backgroundColor: "#FFFFFF",
                  borderRadius: "20px",
                  padding: "32px 28px",
                  border: "1px solid rgba(184, 145, 47, 0.3)",
                  boxShadow: "0 16px 40px -16px rgba(20, 20, 18, 0.08)",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  position: "relative",
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    top: "-15px",
                    right: "-15px",
                    width: "80px",
                    height: "80px",
                    borderRadius: "50%",
                    background: "radial-gradient(circle, rgba(213, 167, 85, 0.15) 0%, transparent 70%)",
                    pointerEvents: "none",
                  }}
                />
                <div>
                  <div
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "6px",
                      padding: "4px 12px",
                      borderRadius: "999px",
                      backgroundColor: "rgba(184, 145, 47, 0.12)",
                      color: "#A67C2E",
                      fontSize: "12px",
                      fontWeight: 600,
                      marginBottom: "12px",
                      textTransform: "uppercase",
                      letterSpacing: "0.5px",
                    }}
                  >
                    <SparklesIcon size={14} />
                    {owner.position}
                  </div>
                  <h3
                    style={{
                      fontSize: "22px",
                      fontWeight: 700,
                      color: "#141412",
                      margin: "0 0 10px",
                      fontFamily: "var(--font-heading, inherit)",
                    }}
                  >
                    {owner.name}
                  </h3>
                  <p
                    style={{
                      fontSize: "14px",
                      lineHeight: "1.6",
                      color: "#555",
                      margin: "0 0 16px",
                    }}
                  >
                    {owner.description}
                  </p>
                </div>

                <div
                  style={{
                    marginTop: "auto",
                    paddingTop: "12px",
                    display: "flex",
                    flexDirection: "column",
                    gap: "8px",
                    borderTop: "1px solid rgba(0, 0, 0, 0.06)",
                  }}
                >
                  {owner.phone && (
                    <a
                      href={owner.phoneHref || `tel:${owner.phone.replace(/\s+/g, "")}`}
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "8px",
                        fontSize: "13.5px",
                        fontWeight: 600,
                        color: "#0f231c",
                        textDecoration: "none",
                      }}
                    >
                      <PhoneIcon size={16} className="hp-gold" />
                      <span>{owner.phone}</span>
                    </a>
                  )}

                  {owner.instagram && (
                    <a
                      href={owner.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "8px",
                        fontSize: "13.5px",
                        fontWeight: 600,
                        color: "#E1306C",
                        textDecoration: "none",
                      }}
                    >
                      <InstagramIcon size={16} />
                      <span>Follow on Instagram</span>
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        {/* Salon Specialists Grid */}
        <Reveal className="hp-head hp-head--center" direction="up">
          <span className="hp-eyebrow">Our Specialists</span>
          <h2 className="hp-title">{title}</h2>
          {subtitle && <p className="hp-sub">{subtitle}</p>}
        </Reveal>

        <Reveal direction="up" delay={100}>
          <div className="essencea-team-grid">
            {teamMembers.map((member) => (
              <div className="essencea-team-card" key={member.name}>
                <div className="essencea-team-photo-wrap">
                  <img
                    src={hx(member.image)}
                    alt={`${member.name} - ${member.position} at ${site.fullName}`}
                    className="essencea-team-photo"
                  />
                  <div className="essencea-team-photo-gradient" />
                </div>

                <div className="essencea-team-details">
                  <h3 className="essencea-team-name">{member.name}</h3>
                  <span className="essencea-team-role-badge">
                    {member.position}
                  </span>
                  {member.description && (
                    <p className="essencea-team-desc">{member.description}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        {showButton && (
          <Reveal className="essencea-team-cta-wrap" direction="up" delay={200}>
            <Link href="/booking" className="hp-btn hp-btn--gold">
              Book Appointment
            </Link>
            <Link href="/contact" className="hp-btn hp-btn--ghost" style={{ color: "#141412" }}>
              Contact Us
            </Link>
          </Reveal>
        )}
      </div>
    </section>
  );
}
