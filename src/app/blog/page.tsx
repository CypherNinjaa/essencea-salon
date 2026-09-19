import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { JsonLd } from "@/components/JsonLd";
import { hx, site } from "@/data/site";
import { blogPosts } from "@/data/blog";
import { getBreadcrumbSchema, SITE_URL } from "@/data/seo";

export const metadata: Metadata = {
  title: "Beauty & Hair Care Tips Blog | Essencea Salon Patna",
  description:
    "Expert hair styling advice, bridal makeup trends, skincare routines and monsoon hair care tips from top beauty stylists at Essencea Salon in Patna.",
  alternates: {
    canonical: "/blog/",
  },
  openGraph: {
    title: "Beauty & Hair Care Tips Blog | Essencea Salon Patna",
    description:
      "Expert hair styling advice, bridal makeup trends, skincare routines and monsoon hair care tips from top beauty stylists at Essencea Salon in Patna.",
    url: `${SITE_URL}/blog/`,
    images: [
      {
        url: "/services/bridal-airbrush-1.jpg",
        width: 1200,
        height: 630,
        alt: "Essencea Salon Beauty Blog Patna",
      },
    ],
  },
};

export default function BlogPage() {
  const breadcrumbs = getBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Beauty Blog", url: "/blog/" },
  ]);

  return (
    <main>
      <JsonLd data={breadcrumbs} />
      <div className="hero-inner-section">
        <div className="container-small w-container">
          <div className="hero-inner-title-wrap">
            <h1 className="hero-inner-title">Our Beauty & Hair Care Blog</h1>
          </div>
        </div>
      </div>

      <Reveal as="section" className="blog-simple-section" direction="fade">
        <div className="w-layout-blockcontainer container w-container">
          <div className="w-dyn-list">
            <div role="list" className="grid-blog w-dyn-items">
              {blogPosts.map((post) => (
                <div key={post.slug} role="listitem" className="w-dyn-item">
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
                    <div
                      id="w-node-_637f4b55-aaf3-ce60-32a5-bc1c859f3ba7-35f0ba31"
                      className="blog-image-wrap"
                    >
                      <img
                        src={hx(post.image)}
                        alt={post.title}
                        loading="lazy"
                        className="blog-image"
                      />
                    </div>
                  </Link>
                </div>
              ))}
            </div>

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
