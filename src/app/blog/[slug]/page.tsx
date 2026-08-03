import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { Button } from "@/components/ui/Button";
import { blogPosts } from "@/data/blog";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) notFound();

  return (
    <>
      {/* Inner Hero */}
      <section className="relative pt-32 pb-16 md:pt-40 md:pb-20 bg-salon-black overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <Image src={post.image} alt="" fill className="object-cover" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-salon-black via-salon-black/80 to-salon-black/60" />
        <div className="relative z-10 max-w-[800px] mx-auto px-4 text-center">
          <span
            className="inline-block px-3 py-1 rounded-full bg-gold/20 text-gold text-xs font-medium mb-4"
            style={{ fontFamily: "var(--font-jost)" }}
          >
            {post.category}
          </span>
          <h1
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-white"
            style={{ fontFamily: "var(--font-cormorant)" }}
          >
            {post.title}
          </h1>
          <div className="flex items-center justify-center gap-3 mt-4">
            <span
              className="text-sm text-gray-400"
              style={{ fontFamily: "var(--font-jost)" }}
            >
              {post.date}
            </span>
            <span className="w-1 h-1 rounded-full bg-gold/30" />
            <span
              className="text-sm text-gray-400"
              style={{ fontFamily: "var(--font-jost)" }}
            >
              {post.readTime}
            </span>
            <span className="w-1 h-1 rounded-full bg-gold/30" />
            <span
              className="text-sm text-gray-400"
              style={{ fontFamily: "var(--font-jost)" }}
            >
              {post.author}
            </span>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="section-spacing bg-cream">
        <div className="max-w-[720px] mx-auto px-4 sm:px-6">
          <AnimatedSection>
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-gold transition-colors mb-8"
              style={{ fontFamily: "var(--font-jost)" }}
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Blog
            </Link>

            <div className="relative h-[300px] md:h-[400px] rounded-2xl overflow-hidden mb-10">
              <Image
                src={post.image}
                alt={post.title}
                fill
                className="object-cover"
              />
            </div>

            <div
              className="prose prose-lg max-w-none"
              style={{ fontFamily: "var(--font-jost)" }}
            >
              <p className="text-base text-ink/80 leading-relaxed">
                {post.excerpt}
              </p>
              <p className="text-base text-ink/80 leading-relaxed mt-4">
                At Essencea Unisex Salon, we believe that beauty is more than
                skin deep. Our expert team is dedicated to providing you with
                the best tips, techniques, and treatments to help you look and
                feel your best every day.
              </p>
              <p className="text-base text-ink/80 leading-relaxed mt-4">
                Whether you&apos;re preparing for a special occasion or simply
                want to refresh your everyday look, our team of skilled
                professionals is here to guide you every step of the way.
              </p>
            </div>

            <div className="mt-12 p-8 rounded-2xl bg-salon-black text-center">
              <h3
                className="text-2xl font-semibold text-white mb-3"
                style={{ fontFamily: "var(--font-cormorant)" }}
              >
                Interested in this service?
              </h3>
              <p
                className="text-sm text-gray-400 mb-6"
                style={{ fontFamily: "var(--font-jost)" }}
              >
                Book an appointment and let our experts take care of you.
              </p>
              <Button href="/booking">Book Now</Button>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}
