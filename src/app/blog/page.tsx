import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { hx, site } from "@/data/site";
import { blogPosts } from "@/data/blog";

export const metadata: Metadata = {
  title: `Blog — ${site.fullName}`,
  description:
    "Hair, skin, bridal and spa advice from the stylists and therapists at Essencea Unisex Salon, Patna.",
};

export default function BlogPage() {
  return (
    <main>
      <div className="hero-inner-section">
        <div className="container-small w-container">
          <div className="hero-inner-title-wrap">
            <h1 className="hero-inner-title">Our blog</h1>
          </div>
        </div>
      </div>

      <Reveal as="section" className="blog-simple-section" direction="fade">
        <div className="w-layout-blockcontainer container w-container">
          <div className="w-dyn-list">
            <div role="list" className="grid-blog w-dyn-items">
              {blogPosts.map((post) => (
                <div key={post.slug} role="listitem" className="w-dyn-item">
                  {/* Detail pages are out of scope, so every card returns to
                      /blog. The anchor and its classes are unchanged. */}
                  <Link href="/blog" className="blog-item w-inline-block">
                    <div className="blog-info">
                      <div>
                        <div className="blog-date">{post.date}</div>
                        <h2 className="blog-title">{post.title}</h2>
                      </div>
                      <div className="blog-button-wrap">
                        <div className="button-small">Read more</div>
                      </div>
                    </div>
                    {/* The reference repeats this id on all six cards; the
                        `order:-9999` rule keyed to it is what lifts the image
                        above the text below 991px, so it is kept verbatim. */}
                    <div
                      id="w-node-_637f4b55-aaf3-ce60-32a5-bc1c859f3ba7-35f0ba31"
                      className="blog-image-wrap"
                    >
                      <img src={hx(post.image)} alt="" className="blog-image" />
                    </div>
                  </Link>
                </div>
              ))}
            </div>

            {/* The reference paginates a CMS collection across two pages. Every
                Essencea post fits on this one, so the row keeps the reference's
                .pagination grid and truthful count but drops the "Next"
                control: a button-styled div reads as clickable to sighted users
                even when hidden from assistive tech, and there is no page 2. */}
            <div
              role="navigation"
              aria-label="Blog pages"
              className="w-pagination-wrapper pagination"
            >
              <div className="pagination-item" />
              <div className="pagination-item">
                <div
                  aria-label={`Page 1 of 1, ${blogPosts.length} posts`}
                  role="heading"
                  aria-level={2}
                  className="w-page-count page-count"
                >
                  1 / 1
                </div>
              </div>
              <div className="pagination-item" />
            </div>
          </div>
        </div>
      </Reveal>
    </main>
  );
}
