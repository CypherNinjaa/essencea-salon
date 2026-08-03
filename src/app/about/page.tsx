import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { hx, locations, mapsUrl, site } from "@/data/site";

export const metadata: Metadata = {
  title: `About us | ${site.fullName}`,
  description:
    "Meet Essencea Unisex Salon in Patna — our story, our stylists, and the personalised hair, skin, spa and bridal care we have built our name on.",
};

const teamMembers = [
  {
    name: "Priya Sharma",
    position: "Color Specialist",
    image: "674571d92268108f6ef066f9_team-image-01.avif",
  },
  {
    name: "Rahul Verma",
    position: "Men’s Grooming Expert",
    image: "67457205376a661af527f5c8_team-image-02.avif",
  },
  {
    name: "Ananya Singh",
    position: "Bridal & Makeup Artist",
    image: "6745722973dd01e744647889_team-image-03.avif",
  },
  {
    name: "Vikram Chauhan",
    position: "Skin & Spa Therapist",
    image: "6745727cae6feead9e89fd37_team-image-04.avif",
  },
];


export default function AboutPage() {
  return (
    <>
      <Reveal as="section" className="about-hero-section" direction="fade">
        <div className="w-layout-blockcontainer container w-container">
          <div className="about-hero-wrap">
            <h1 className="about-hero-title">About us</h1>
            <div className="about-hero-image-wrap">
              <img
                src={hx("67480efa1e3d8a0d637188bc_about-hero-image.avif")}
                alt={`Inside ${site.fullName}`}
                className="about-hero-image"
              />
              <div className="about-hero-shape-wrap">
                <img
                  src={hx("67481183d1971a9d5399dbda_shape-05.svg")}
                  alt=""
                  className="about-hero-shape-one"
                />
                <img
                  src={hx("67481183d1971a9d5399dbda_shape-05.svg")}
                  alt=""
                  className="about-hero-shape-two"
                />
              </div>
            </div>
          </div>
        </div>
      </Reveal>

      <section className="about-bg-section">
        <div className="w-layout-blockcontainer container w-container">
          <Reveal className="about-bg-wrap" direction="up">
            <img
              src={hx("674818a429e558b86776a189_about-vector-02.svg")}
              alt=""
              className="about-vector"
            />
            <h2 className="about-bg-title">
              At {site.name}, we believe that looking good is more than just a
              style it&apos;s an experience. Our journey began with a passion
              for creating personalized beauty services that make everyone feel
              confident and empowered.
            </h2>
          </Reveal>
          <Reveal className="counter-flex" direction="up">
            <div className="counter-item center">
              <h2 className="counter-title light">
                10<span className="counter-span">K</span>
              </h2>
              <div className="text-white">Happy clients</div>
            </div>
            <div className="counter-divider light" />
            <div className="counter-item center">
              <h2 className="counter-title light">
                15<span className="counter-span">+</span>
              </h2>
              <div className="text-white">Years of experience</div>
            </div>
            <div className="counter-divider light" />
            <div className="counter-item center">
              <h2 className="counter-title light">
                7<span className="counter-span">K</span>
              </h2>
              <div className="text-white">Beauty treatments performed</div>
            </div>
            <div className="counter-divider light" />
            <div className="counter-item center">
              <h2 className="counter-title light">
                50<span className="counter-span">+</span>
              </h2>
              <div className="text-white">Stylists trained</div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="about-detail-section section-spacing">
        <div className="w-layout-blockcontainer container w-container">
          <Reveal className="w-layout-grid grid-about-detail" direction="up">
            <div className="about-content">
              <div>
                <h2>Why choose {site.name}?</h2>
                <p className="no-margin">
                  Here&rsquo;s why we&rsquo;re your best choice for luxury
                  beauty care
                </p>
              </div>
              <div className="about-list-item-wrap">
                {[
                  "Experienced stylists",
                  "High-Quality products",
                  "Personalized consultation",
                  "Luxurious salon experience",
                  "Luxury environment",
                ].map((item) => (
                  <div className="about-list-item" key={item}>
                    <img
                      src={hx("67482342f17cea61a24efa66_check-icon.svg")}
                      alt=""
                      className="about-list-icon"
                    />
                    <div className="about-list-text">{item}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="about-detail-image-wrap">
              <img
                src={hx("67483176b9cd09200f84e41e_about-image-03.avif")}
                alt={`Treatment room at ${site.fullName}`}
                className="about-detail-image"
              />
              <div className="about-detail-decorative-item">
                <img
                  src={hx("673dad3d71e0f65e1b93121b_shape-01.svg")}
                  alt=""
                  className="about-detail-shape-one"
                />
                <img
                  src={hx("673dad3d71e0f65e1b93121b_shape-01.svg")}
                  alt=""
                  className="about-detail-shape-two"
                />
              </div>
            </div>
            <div className="our-mission-wrap">
              <h2 className="our-mission-title">Our story</h2>
              <p className="no-margin">
                At {site.name}, we believe that looking good is more than just a
                style it&rsquo;s a reflection of confidence, individuality, and
                self-expression. Founded with a passion for creating
                personalized beauty experiences, {site.name} has become a
                trusted name for hair, skin, and bridal care in Patna.
              </p>
            </div>
            <div className="our-mission-wrap">
              <h2 className="our-mission-title">Our vision &amp; mission</h2>
              <p className="no-margin">
                We aim to create a space where clients feel pampered, relaxed,
                and confident. Our vision is to be at the forefront of beauty
                innovation, delivering styles that inspire and empower our
                clients, while also maintaining a commitment to sustainability
                and ethical practices.
              </p>
            </div>
          </Reveal>
        </div>
        <img
          src={hx("67484cf501a9f19274bff5ca_about-vector-05.svg")}
          alt=""
          className="about-detail-vector"
        />
      </section>

      <section className="team-simple-section section-spacing">
        <div className="w-layout-blockcontainer container w-container">
          <Reveal className="section-title text-center" direction="up">
            <h2 className="no-margin">Our team</h2>
          </Reveal>
          <Reveal className="w-dyn-list" direction="up">
            <div role="list" className="grid-team-simple w-dyn-items">
              {teamMembers.map((member) => (
                <div role="listitem" className="w-dyn-item" key={member.name}>
                  <Link href="/contact" className="team-item w-inline-block">
                    <div className="team-image-simple-wrap">
                      <img
                        src={hx(member.image)}
                        alt=""
                        className="team-image"
                      />
                      <div className="team-simple-shape-item">
                        <img
                          src={hx("674845a0ad8b4ee3596d527d_shape-06.svg")}
                          alt=""
                          className="team-shape-one"
                        />
                        <img
                          src={hx("674845a0ad8b4ee3596d527d_shape-06.svg")}
                          alt=""
                          className="team-shape-two"
                        />
                      </div>
                    </div>
                    <div className="team-info">
                      <h3 className="team-title">{member.name}</h3>
                      <div className="team-position">{member.position}</div>
                    </div>
                  </Link>
                </div>
              ))}
            </div>
          </Reveal>
          <Reveal className="team-simple-button-wrap" direction="up">
            <Link href="/contact" className="button-primary-1 w-button">
              View all members
            </Link>
            <Link href="/contact" className="team-button-link">
              Join us
            </Link>
          </Reveal>
        </div>
      </section>

      <Reveal
        as="section"
        className="location-two-section section-spacing"
        direction="up"
      >
        <div className="w-layout-blockcontainer container w-container">
          <div className="section-title text-center">
            <h2 className="no-margin">Our locations</h2>
          </div>
          {/* Reference uses a hard 3-column .grid-location. With a single real
              branch that leaves two empty columns, so one location renders in
              a centred 980px .container-small instead. Add branches to
              `locations` in @/data/site and the reference grid comes back. */}
          <div
            className={
              locations.length > 1
                ? "w-layout-grid grid-location"
                : "container-small"
            }
          >
            {locations.map((location) => (
              <div className="location-item" key={location.title}>
                <div className="location-image-wrap">
                  <img
                    src={hx(location.image)}
                    alt=""
                    className="location-image"
                  />
                  <div className="location-light-shape-item">
                    <img
                      src={hx("673dad3d71e0f65e1b93121b_shape-01.svg")}
                      alt=""
                      className="location-shape-one"
                    />
                    <img
                      src={hx("673dad3d71e0f65e1b93121b_shape-01.svg")}
                      alt=""
                      className="location-shape-two"
                    />
                  </div>
                </div>
                <div className="location-info">
                  <h3 className="location-title">{location.title}</h3>
                  <div className="location-item-list-wrap">
                    <div className="location-item-list">
                      <img
                        src={hx("6745a57ace88de64c07b12db_contact-icon-03.svg")}
                        alt=""
                        className="location-icon"
                      />
                      <div className="text-dark">{location.address}</div>
                    </div>
                    <a
                      className="location-item-link w-inline-block"
                      href={site.phoneHref}
                    >
                      <img
                        src={hx("6745a57a91ed848dbeb147d6_contact-icon-01.svg")}
                        alt=""
                        className="location-icon"
                      />
                      <div>{site.phone}</div>
                    </a>
                  </div>
                  <a
                    className="location-button-link"
                    href={mapsUrl(location.address)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View on map
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </>
  );
}
