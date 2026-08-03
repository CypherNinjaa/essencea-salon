import Image from "next/image";
import Link from "next/link";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { LeafDivider } from "@/components/ui/LeafDivider";
import { blogPosts } from "@/data/blog";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blog — Essencea Unisex Salon",
  description:
    "Beauty tips, hair care guides, skincare routines, and the latest trends from Essencea Unisex Salon, Patna.",
};

export default function BlogPage() {
  return (
    <>
      {/* Inner Hero */}
      <section className="relative pt-32 pb-16 md:pt-40 md:pb-20 bg-salon-black overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <Image
            src="https://cdn.prod.website-files.com/673b32698a2959171dee6dfc/67443cd86e3ecdde753d61cb_offer-bg.avif"
            alt=""
            fill
            className="object-cover"
          />
        </div>
        <div className="relative z-10 max-w-[800px] mx-auto px-4 text-center">
          <span className="eyebrow inline-block mb-3">Latest Posts</span>
          <h1
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-white"
            style={{ fontFamily: "var(--font-cormorant)" }}
          >
            Our Blog
          </h1>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="section-spacing bg-cream">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <LeafDivider className="mb-12" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post, i) => (
              <AnimatedSection key={post.id} delay={i * 0.1}>
                <Link href={`/blog/${post.slug}`} className="group block">
                  <div className="bg-white rounded-2xl overflow-hidden border border-gray-200/60 hover:border-gold/20 hover:shadow-xl hover:shadow-gold/5 transition-all duration-500">
                    <div className="relative h-[220px] overflow-hidden">
                      <Image
                        src={post.image}
                        alt={post.title}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <span
                        className="absolute top-4 left-4 px-3 py-1 rounded-full bg-gold/90 text-white text-xs font-medium"
                        style={{ fontFamily: "var(--font-jost)" }}
                      >
                        {post.category}
                      </span>
                    </div>
                    <div className="p-6">
                      <div className="flex items-center gap-3 mb-3">
                        <span
                          className="text-xs text-gray-400"
                          style={{ fontFamily: "var(--font-jost)" }}
                        >
                          {post.date}
                        </span>
                        <span className="w-1 h-1 rounded-full bg-gold/30" />
                        <span
                          className="text-xs text-gray-400"
                          style={{ fontFamily: "var(--font-jost)" }}
                        >
                          {post.readTime}
                        </span>
                      </div>
                      <h2
                        className="text-xl font-semibold text-salon-black group-hover:text-gold transition-colors duration-300 mb-2"
                        style={{ fontFamily: "var(--font-cormorant)" }}
                      >
                        {post.title}
                      </h2>
                      <p
                        className="text-sm text-gray-400 line-clamp-2 mb-4"
                        style={{ fontFamily: "var(--font-jost)" }}
                      >
                        {post.excerpt}
                      </p>
                      <span
                        className="text-sm font-medium text-gold"
                        style={{ fontFamily: "var(--font-jost)" }}
                      >
                        Read More →
                      </span>
                    </div>
                  </div>
                </Link>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
