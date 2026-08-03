import type { Metadata } from "next";
import { Reveal } from "@/components/Reveal";
import { hx, site } from "@/data/site";
import { galleryVideos } from "@/data/gallery";
import { GalleryTabs } from "./_components/GalleryTabs";

export const metadata: Metadata = {
  title: `Gallery — ${site.fullName}`,
  description:
    "Browse hair colouring, styling and treatment work from the team at Essencea Unisex Salon in Patna.",
};

export default function GalleryPage() {
  return (
    <main>
      <div className="hero-inner-section">
        <div className="container-small w-container">
          <div className="hero-inner-title-wrap">
            <h1 className="hero-inner-title">Our gallery</h1>
          </div>
        </div>
      </div>

      <Reveal as="section" className="gallery-tab-section" direction="fade">
        <div className="w-layout-blockcontainer container-medium w-container">
          <GalleryTabs />

          <div className="section-title text-center">
            <h2 className="heading-h3">Video gallery</h2>
          </div>

          <div className="w-layout-grid grid-video">
            {galleryVideos.map((video) => (
              <div key={video.file} className="video-main-wrap">
                <img src={hx(video.file)} alt={video.alt} className="video-image" />
                <div className="video-lightbox-wrap">
                  {/* The reference opens a YouTube embed in Webflow's lightbox.
                      Without that JS, send viewers to Essencea's own channel. */}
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
      </Reveal>
    </main>
  );
}
