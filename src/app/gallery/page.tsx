import type { Metadata } from "next";
import { Reveal } from "@/components/Reveal";
import { JsonLd } from "@/components/JsonLd";
import { hx, site } from "@/data/site";
import { galleryVideos } from "@/data/gallery";
import { GalleryTabs } from "./_components/GalleryTabs";
import { getBreadcrumbSchema, SITE_URL } from "@/data/seo";

export const metadata: Metadata = {
  title: "Salon Work Gallery Patna | Bridal Makeup & Hair | Essencea",
  description:
    "View our portfolio of bridal transformations, trendy hair color, festive up-dos and gel nail extensions created at Essencea Unisex Salon in Patna.",
  alternates: {
    canonical: "/gallery/",
  },
  openGraph: {
    title: "Salon Work Gallery Patna | Bridal Makeup & Hair | Essencea",
    description:
      "View our portfolio of bridal transformations, trendy hair color, festive up-dos and gel nail extensions created at Essencea Unisex Salon in Patna.",
    url: `${SITE_URL}/gallery/`,
    images: [
      {
        url: "/services/bridal-airbrush-1.jpg",
        width: 1200,
        height: 630,
        alt: "Essencea Salon Gallery Patna",
      },
    ],
  },
};

export default function GalleryPage() {
  const breadcrumbs = getBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Gallery", url: "/gallery/" },
  ]);

  return (
    <main>
      <JsonLd data={breadcrumbs} />
      <div className="hero-inner-section">
        <div className="container-small w-container">
          <div className="hero-inner-title-wrap">
            <h1 className="hero-inner-title">Our Salon Gallery</h1>
          </div>
        </div>
      </div>

      <section className="gallery-tab-section" style={{ opacity: 1, visibility: "visible" }}>
        <div className="w-layout-blockcontainer container-medium w-container">
          <GalleryTabs />

          <Reveal className="section-title text-center" direction="up" style={{ marginTop: "60px" }}>
            <h2 className="heading-h3">Video gallery</h2>
          </Reveal>

          <div className="w-layout-grid grid-video">
            {galleryVideos.map((video) => (
              <div key={video.file} className="video-main-wrap">
                <img src={hx(video.file)} alt={video.alt} className="video-image" />
                <div className="video-lightbox-wrap">
                  <a
                    className="video-lightbox-link w-inline-block w-lightbox"
                    href={site.social.youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Watch on YouTube: ${video.alt}`}
                  >
                    <div className="video-lightbox">
                      <img
                        src={hx("673dbff84da464030978c464_puase.svg")}
                        alt=""
                        className="video-lightbox-icon"
                      />
                    </div>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
