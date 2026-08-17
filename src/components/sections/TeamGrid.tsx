import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { teamMembers } from "@/data/team";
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
        <Reveal className="hp-head hp-head--center" direction="up">
          <span className="hp-eyebrow">Our Team</span>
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
