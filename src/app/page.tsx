"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import {
  Scissors,
  Sparkles,
  Flower2,
  Crown,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Star,
  Clock,
  Award,
  Users,
  Heart,
  ArrowUpRight,
  Calendar,
} from "lucide-react";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { Button } from "@/components/ui/Button";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { LeafDivider } from "@/components/ui/LeafDivider";
import { serviceCategories } from "@/data/services";
import { testimonials } from "@/data/testimonials";
import { team } from "@/data/team";
import { blogPosts, galleryImages } from "@/data/blog";

/* ──────── HERO ──────── */
function HeroSection() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, 100]);

  return (
    <section ref={ref} className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Image */}
      <motion.div className="absolute inset-0 z-0" style={{ y }}>
        <Image
          src="https://cdn.prod.website-files.com/673b32698a2959171dee6dfc/673d81b4f64a98520b0645ae_hero-image-right-01.avif"
          alt="Essencea Salon"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-cream via-cream/95 to-cream/40 md:from-cream md:via-cream/90 md:to-transparent" />
      </motion.div>

      {/* Decorative leaves */}
      <div className="leaf-shape absolute top-32 right-[15%] rotate-45 hidden md:block" />
      <div className="leaf-shape absolute bottom-40 right-[25%] -rotate-12 hidden md:block" />

      <div className="relative z-10 max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 w-full pt-32 pb-16 md:pt-40 md:pb-24">
        <div className="max-w-2xl">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="eyebrow inline-block mb-4"
          >
            Welcome to Essencea
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.7 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.08] text-salon-black"
            style={{ fontFamily: "var(--font-cormorant)" }}
          >
            Elevate Your{" "}
            <span className="text-gold-gradient">Essence</span> with
            Essencea
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mt-6 text-base md:text-lg text-ink/70 max-w-lg leading-relaxed"
            style={{ fontFamily: "var(--font-jost)" }}
          >
            Our expert stylists are dedicated to transforming your look into a
            masterpiece that reflects your unique personality and style.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.65 }}
            className="mt-8 flex flex-wrap gap-4"
          >
            <Button href="/booking">
              <Calendar className="w-4 h-4" />
              Book Your Appointment
            </Button>
            <Button href="/services" variant="outline">
              Our Services
              <ArrowRight className="w-4 h-4" />
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="mt-10 flex items-center gap-3"
          >
            <span className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center">
              <Scissors className="w-5 h-5 text-gold" />
            </span>
            <span
              className="text-sm text-ink/60"
              style={{ fontFamily: "var(--font-jost)" }}
            >
              Precision cutting and expert styling techniques
            </span>
          </motion.div>
        </div>
      </div>

      {/* Marquee Bar */}
      <div className="absolute bottom-0 left-0 right-0 bg-salon-black py-3.5 overflow-hidden z-10">
        <div className="flex animate-marquee whitespace-nowrap">
          {[...Array(2)].map((_, i) => (
            <div key={i} className="flex items-center gap-8 mr-8">
              <span className="w-2 h-2 rounded-full bg-gold flex-shrink-0" />
              <span
                className="text-sm text-white/80 tracking-wide"
                style={{ fontFamily: "var(--font-jost)" }}
              >
                Experience the art of beauty at Essencea
              </span>
              <span className="w-2 h-2 rounded-full bg-gold flex-shrink-0" />
              <span
                className="text-sm text-white/80 tracking-wide"
                style={{ fontFamily: "var(--font-jost)" }}
              >
                Where style meets perfection
              </span>
              <span className="w-2 h-2 rounded-full bg-gold flex-shrink-0" />
              <span
                className="text-sm text-white/80 tracking-wide"
                style={{ fontFamily: "var(--font-jost)" }}
              >
                Life isn&apos;t perfect, but your look can be!
              </span>
              <span className="w-2 h-2 rounded-full bg-gold flex-shrink-0" />
              <span
                className="text-sm text-white/80 tracking-wide"
                style={{ fontFamily: "var(--font-jost)" }}
              >
                Premium unisex salon in Patna
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ──────── ABOUT SPLIT ──────── */
function AboutSplitSection() {
  const features = [
    {
      icon: Award,
      text: "5+ years of experience in the industry",
    },
    {
      icon: Sparkles,
      text: "Commitment to the latest trends and techniques",
    },
    {
      icon: Heart,
      text: "A calming, luxurious salon environment",
    },
  ];

  return (
    <section className="section-spacing bg-cream">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="mb-12">
          <h2
            className="text-2xl sm:text-3xl md:text-4xl font-medium leading-snug text-salon-black max-w-4xl"
            style={{ fontFamily: "var(--font-cormorant)" }}
          >
            Our team of stylists is trained in the latest techniques and trends,
            ensuring you leave our salon looking and feeling{" "}
            <span className="text-gold-gradient">fabulous.</span>
          </h2>
        </AnimatedSection>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <AnimatedSection delay={0.1} direction="left">
            <div className="space-y-6 mb-8">
              {features.map((feature, i) => (
                <div key={i} className="flex items-start gap-4">
                  <span className="w-12 h-12 rounded-2xl bg-gold/10 flex items-center justify-center flex-shrink-0">
                    <feature.icon className="w-5 h-5 text-gold" />
                  </span>
                  <span
                    className="text-base text-ink/80 pt-2.5"
                    style={{ fontFamily: "var(--font-jost)" }}
                  >
                    {feature.text}
                  </span>
                </div>
              ))}
            </div>
            <Button href="/about">Learn More About Us</Button>
          </AnimatedSection>

          <AnimatedSection delay={0.2} direction="right">
            <div className="relative rounded-3xl overflow-hidden aspect-[4/3]">
              <Image
                src="https://cdn.prod.website-files.com/673b32698a2959171dee6dfc/67446700ebeae69dceaf5ed4_about-image-01.avif"
                alt="Essencea salon interior"
                fill
                className="object-cover"
              />
              {/* Decorative shapes */}
              <div className="absolute top-4 left-4">
                <div className="leaf-shape rotate-45" />
              </div>
              <div className="absolute bottom-4 right-4">
                <div className="leaf-shape -rotate-12" />
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}

/* ──────── SERVICES SLIDER ──────── */
function ServicesSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const maxIndex = serviceCategories.length - 1;
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (!scrollRef.current) return;
    const cardWidth = scrollRef.current.children[0]?.clientWidth ?? 340;
    const gap = 24;
    const scrollAmount = cardWidth + gap;

    if (direction === "left") {
      scrollRef.current.scrollBy({ left: -scrollAmount, behavior: "smooth" });
      setCurrentIndex((prev) => Math.max(0, prev - 1));
    } else {
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
      setCurrentIndex((prev) => Math.min(maxIndex, prev + 1));
    }
  };

  const iconMap: Record<string, React.ReactNode> = {
    Scissors: <Scissors className="w-5 h-5" />,
    Sparkles: <Sparkles className="w-5 h-5" />,
    Flower2: <Flower2 className="w-5 h-5" />,
    Crown: <Crown className="w-5 h-5" />,
    UserRound: <Users className="w-5 h-5" />,
    Palette: <Sparkles className="w-5 h-5" />,
    Hand: <Heart className="w-5 h-5" />,
    Leaf: <Flower2 className="w-5 h-5" />,
  };

  return (
    <section className="section-spacing bg-white">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
          <SectionTitle eyebrow="What We Offer" title="Our Services" />
          <div className="flex items-center gap-3">
            <button
              onClick={() => scroll("left")}
              className="w-11 h-11 rounded-full border-2 border-gold/30 flex items-center justify-center text-gold hover:bg-gold hover:text-white transition-all duration-300"
              aria-label="Previous service"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => scroll("right")}
              className="w-11 h-11 rounded-full border-2 border-gold/30 flex items-center justify-center text-gold hover:bg-gold hover:text-white transition-all duration-300"
              aria-label="Next service"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        <AnimatedSection>
          <div
            ref={scrollRef}
            className="flex gap-6 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-4"
          >
            {serviceCategories.map((category) => (
              <Link
                key={category.id}
                href={`/services#${category.slug}`}
                className="group flex-shrink-0 w-[280px] sm:w-[320px] snap-start"
              >
                {/* Image */}
                <div className="relative h-[340px] rounded-2xl overflow-hidden mb-5">
                  <Image
                    src={category.image}
                    alt={category.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>

                {/* Info */}
                <div className="flex items-start gap-3">
                  <span className="w-10 h-10 rounded-xl bg-gold/10 flex items-center justify-center text-gold flex-shrink-0 group-hover:bg-gold group-hover:text-white transition-all duration-300">
                    {iconMap[category.icon] || <Scissors className="w-5 h-5" />}
                  </span>
                  <div className="flex-1">
                    <h3
                      className="text-lg font-semibold text-salon-black group-hover:text-gold transition-colors duration-300"
                      style={{ fontFamily: "var(--font-cormorant)" }}
                    >
                      {category.name}
                    </h3>
                    <p
                      className="text-sm text-gray-400 mt-1 line-clamp-2"
                      style={{ fontFamily: "var(--font-jost)" }}
                    >
                      {category.description}
                    </p>
                  </div>
                  <span className="w-8 h-8 rounded-full border border-gold/30 flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-white group-hover:rotate-0 -rotate-45 transition-all duration-500 flex-shrink-0 mt-1">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </AnimatedSection>

        {/* Progress dots */}
        <div className="flex items-center justify-center gap-2 mt-8">
          {serviceCategories.map((_, i) => (
            <span
              key={i}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === currentIndex ? "w-8 bg-gold" : "w-1.5 bg-gold/20"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ──────── EXCLUSIVE OFFERS ──────── */
function OffersSection() {
  const offers = [
    {
      title: "New Client Offer:",
      text: "20% off your first haircut and style",
    },
    {
      title: "Essencea Package:",
      text: "Discounted bundle for haircut, facial, and spa",
    },
    {
      title: "Referral Program:",
      text: "Earn rewards when you refer a friend",
    },
  ];

  return (
    <section className="relative py-20 md:py-28 overflow-hidden">
      {/* Background */}
      <Image
        src="https://cdn.prod.website-files.com/673b32698a2959171dee6dfc/67443cd86e3ecdde753d61cb_offer-bg.avif"
        alt=""
        fill
        className="object-cover"
      />
      <div className="absolute inset-0 bg-salon-black/85" />

      <div className="relative z-10 max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <AnimatedSection direction="left">
            <div className="relative rounded-3xl overflow-hidden aspect-[4/5] max-w-md mx-auto lg:mx-0">
              <Image
                src="https://cdn.prod.website-files.com/673b32698a2959171dee6dfc/67443f9621308b3071280f95_offer-image.avif"
                alt="Exclusive offers"
                fill
                className="object-cover"
              />
              <div className="absolute top-4 left-4 leaf-shape rotate-45" />
              <div className="absolute bottom-4 right-4 leaf-shape -rotate-12" />
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.15} direction="right">
            <SectionTitle
              eyebrow="Special Deals"
              title="Exclusive Offers"
              description="Our exclusive offers allow you to experience Essencea's luxurious services at an exceptional value."
              light
            />

            <div className="mt-8 space-y-5">
              {offers.map((offer, i) => (
                <div
                  key={i}
                  className="flex items-start gap-4 border-l-2 border-gold/40 pl-5"
                >
                  <div>
                    <h3
                      className="text-lg font-semibold text-gold"
                      style={{ fontFamily: "var(--font-cormorant)" }}
                    >
                      {offer.title}
                    </h3>
                    <p
                      className="text-sm text-gray-300"
                      style={{ fontFamily: "var(--font-jost)" }}
                    >
                      {offer.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <Button href="/services" variant="white">
                See Our Offers
              </Button>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}

/* ──────── HOW IT WORKS ──────── */
function HowItWorksSection() {
  const steps = [
    {
      icon: Calendar,
      title: "Book Your Appointment",
      description:
        "Choose your preferred service using our online booking or call us directly.",
    },
    {
      icon: Users,
      title: "Personalized Consultation",
      description:
        "We tailor each treatment to suit your individual needs and preferences.",
    },
    {
      icon: Heart,
      title: "Enjoy the Essencea Experience",
      description:
        "Relax in our luxurious salon environment while our team works their magic.",
    },
  ];

  return (
    <section className="section-spacing bg-cream">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow="Simple Process"
          title="How It Works"
          align="center"
        />
        <LeafDivider className="my-8" />

        <AnimatedSection>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-8">
            {steps.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.5 }}
                className="relative text-center p-8 rounded-2xl bg-white border border-gray-200/60 hover:border-gold/30 hover:shadow-xl hover:shadow-gold/5 transition-all duration-500 group"
              >
                <span className="inline-flex w-16 h-16 rounded-2xl bg-gold/10 items-center justify-center mb-5 group-hover:bg-gold-gradient group-hover:text-white transition-all duration-500">
                  <step.icon className="w-7 h-7 text-gold group-hover:text-white transition-colors duration-500" />
                </span>
                <h3
                  className="text-xl font-semibold text-salon-black mb-3"
                  style={{ fontFamily: "var(--font-cormorant)" }}
                >
                  {step.title}
                </h3>
                <p
                  className="text-sm text-gray-400 leading-relaxed"
                  style={{ fontFamily: "var(--font-jost)" }}
                >
                  {step.description}
                </p>

                {/* Step number */}
                <span
                  className="absolute top-4 right-4 text-6xl font-bold text-gold/5 group-hover:text-gold/10 transition-colors"
                  style={{ fontFamily: "var(--font-cormorant)" }}
                >
                  {i + 1}
                </span>

                {/* Leaf shapes */}
                <div className="absolute top-3 left-3 leaf-shape rotate-45 !opacity-10" />
                <div className="absolute bottom-3 right-3 leaf-shape -rotate-12 !opacity-10" />
              </motion.div>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}

/* ──────── ABOUT (STYLE MEETS ELEGANCE) ──────── */
function AboutStyleSection() {
  return (
    <section className="section-spacing bg-white">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <AnimatedSection direction="left">
            <div className="relative">
              <div className="rounded-3xl overflow-hidden aspect-[3/4] max-w-md">
                <Image
                  src="https://cdn.prod.website-files.com/673b32698a2959171dee6dfc/67446700ebeae69dceaf5ed4_about-image-01.avif"
                  alt="Essencea stylist at work"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="absolute top-3 left-3 leaf-shape rotate-45" />
              <div className="absolute bottom-3 right-3 leaf-shape -rotate-12" />
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.15} direction="right">
            <SectionTitle
              eyebrow="About Us"
              title="Where Style Meets Elegance"
              description="At Essencea, every client deserves to feel confident, stylish, and pampered. Our salon combines luxury with expertise."
            />

            <div className="flex flex-wrap gap-4 mt-8 mb-8">
              {[
                { icon: Sparkles, text: "Beautiful Styling" },
                { icon: Award, text: "Premium Products" },
              ].map((item, i) => (
                <div
                  key={i}
                  className="flex items-center gap-3 px-5 py-3 rounded-full bg-gold/5 border border-gold/15"
                >
                  <span className="w-8 h-8 rounded-full bg-gold/10 flex items-center justify-center">
                    <item.icon className="w-4 h-4 text-gold" />
                  </span>
                  <span
                    className="text-sm font-medium text-salon-black"
                    style={{ fontFamily: "var(--font-jost)" }}
                  >
                    {item.text}
                  </span>
                </div>
              ))}
            </div>

            <Button href="/about">
              Visit Us
              <ArrowRight className="w-4 h-4" />
            </Button>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}

/* ──────── GALLERY GRID ──────── */
function GallerySection() {
  const previewImages = galleryImages.slice(0, 4);

  return (
    <section className="section-spacing bg-cream">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-5">
          {/* Row 1 */}
          <AnimatedSection>
            <div className="grid grid-cols-2 gap-5 h-full">
              {previewImages.slice(0, 2).map((img) => (
                <div
                  key={img.id}
                  className="relative rounded-2xl overflow-hidden aspect-square group cursor-pointer"
                >
                  <Image
                    src={img.url}
                    alt={img.caption}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-500" />
                </div>
              ))}
            </div>
          </AnimatedSection>

          {/* Text panel */}
          <AnimatedSection delay={0.15}>
            <div className="flex flex-col justify-center h-full p-8 md:p-10 rounded-2xl bg-salon-black">
              <h2
                className="text-2xl md:text-3xl font-semibold text-white leading-tight mb-5"
                style={{ fontFamily: "var(--font-cormorant)" }}
              >
                Where creativity meets luxury, and every style is a masterpiece.
              </h2>
              <Button href="/gallery" variant="white">
                View Gallery
                <ArrowRight className="w-4 h-4" />
              </Button>
              <div className="mt-6">
                <div className="leaf-shape rotate-45 !opacity-20" />
              </div>
            </div>
          </AnimatedSection>
        </div>

        {/* Row 2 */}
        <AnimatedSection delay={0.2} className="mt-5">
          <div className="grid grid-cols-2 gap-5">
            {previewImages.slice(2, 4).map((img) => (
              <div
                key={img.id}
                className="relative rounded-2xl overflow-hidden aspect-[2/1] group cursor-pointer"
              >
                <Image
                  src={img.url}
                  alt={img.caption}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-500" />
              </div>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}

/* ──────── TESTIMONIALS ──────── */
function TestimonialsSection() {
  const [current, setCurrent] = useState(0);
  const t = testimonials[current];

  return (
    <section className="section-spacing bg-white">
      <div className="max-w-[900px] mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow="Testimonials"
          title="What Our Clients Are Saying"
          align="center"
        />
        <LeafDivider className="my-8" />

        <AnimatedSection>
          <div className="relative mt-6 p-8 md:p-12 rounded-3xl border border-gold/15 bg-cream/50">
            <div className="flex flex-col md:flex-row gap-8 items-center">
              {/* Client image */}
              <div className="relative w-28 h-28 md:w-36 md:h-36 rounded-2xl overflow-hidden flex-shrink-0">
                <Image
                  src={t.image}
                  alt={t.name}
                  fill
                  className="object-cover"
                />
                <div className="absolute top-2 left-2 leaf-shape rotate-45 !w-3 !h-3" />
                <div className="absolute bottom-2 right-2 leaf-shape -rotate-12 !w-3 !h-3" />
              </div>

              {/* Content */}
              <div className="flex-1 text-center md:text-left">
                {/* Stars */}
                <div className="flex items-center gap-1 justify-center md:justify-start mb-4">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 text-gold fill-gold"
                    />
                  ))}
                </div>

                <p
                  className="text-base md:text-lg text-ink/80 leading-relaxed italic mb-5"
                  style={{ fontFamily: "var(--font-jost)" }}
                >
                  &ldquo;{t.text}&rdquo;
                </p>

                <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-5">
                  <div className="flex items-center gap-2">
                    <span
                      className="text-xs text-gray-400 uppercase tracking-wider"
                      style={{ fontFamily: "var(--font-jost)" }}
                    >
                      Name:
                    </span>
                    <span
                      className="text-sm font-medium text-salon-black"
                      style={{ fontFamily: "var(--font-jost)" }}
                    >
                      {t.name}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span
                      className="text-xs text-gray-400 uppercase tracking-wider"
                      style={{ fontFamily: "var(--font-jost)" }}
                    >
                      Service:
                    </span>
                    <span
                      className="text-sm font-medium text-gold"
                      style={{ fontFamily: "var(--font-jost)" }}
                    >
                      {t.service}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-center gap-3 mt-8">
              <button
                onClick={() =>
                  setCurrent((prev) =>
                    prev === 0 ? testimonials.length - 1 : prev - 1
                  )
                }
                className="w-10 h-10 rounded-full border border-gold/30 flex items-center justify-center text-gold hover:bg-gold hover:text-white transition-all duration-300"
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span
                className="text-sm text-gray-400 min-w-[3rem] text-center"
                style={{ fontFamily: "var(--font-jost)" }}
              >
                {current + 1} / {testimonials.length}
              </span>
              <button
                onClick={() =>
                  setCurrent((prev) =>
                    prev === testimonials.length - 1 ? 0 : prev + 1
                  )
                }
                className="w-10 h-10 rounded-full border border-gold/30 flex items-center justify-center text-gold hover:bg-gold hover:text-white transition-all duration-300"
                aria-label="Next testimonial"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}

/* ──────── TEAM MARQUEE ──────── */
function TeamSection() {
  return (
    <section className="section-spacing bg-gray-100 overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 mb-10">
        <SectionTitle eyebrow="Experts" title="Our Team" align="center" />
        <LeafDivider className="my-6" />
      </div>

      <AnimatedSection>
        <div className="overflow-hidden">
          <div className="flex animate-marquee hover:[animation-play-state:paused]">
            {[...team, ...team, ...team, ...team].map((member, i) => (
              <div
                key={`${member.id}-${i}`}
                className="flex-shrink-0 w-[220px] mx-4 group"
              >
                <div className="relative h-[280px] rounded-2xl overflow-hidden mb-4">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute top-3 left-3 leaf-shape rotate-45 !w-3 !h-3 !opacity-40" />
                  <div className="absolute bottom-3 right-3 leaf-shape -rotate-12 !w-3 !h-3 !opacity-40" />
                </div>
                <h3
                  className="text-lg font-semibold text-salon-black text-center"
                  style={{ fontFamily: "var(--font-cormorant)" }}
                >
                  {member.name}
                </h3>
                <p
                  className="text-sm text-gray-400 text-center"
                  style={{ fontFamily: "var(--font-jost)" }}
                >
                  {member.role}
                </p>
              </div>
            ))}
          </div>
        </div>
      </AnimatedSection>
    </section>
  );
}

/* ──────── BLOG TEASERS ──────── */
function BlogSection() {
  return (
    <section className="section-spacing bg-cream">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
          <SectionTitle eyebrow="Latest Posts" title="Our Blog" />
          <Button href="/blog" variant="outline">
            View All Posts
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {blogPosts.map((post, i) => (
            <AnimatedSection key={post.id} delay={i * 0.1}>
              <Link href={`/blog/${post.slug}`} className="group block">
                <div className="relative h-[220px] rounded-2xl overflow-hidden mb-5">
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
                <h3
                  className="text-xl font-semibold text-salon-black group-hover:text-gold transition-colors duration-300 mb-2"
                  style={{ fontFamily: "var(--font-cormorant)" }}
                >
                  {post.title}
                </h3>
                <p
                  className="text-sm text-gray-400 line-clamp-2"
                  style={{ fontFamily: "var(--font-jost)" }}
                >
                  {post.excerpt}
                </p>
              </Link>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ──────── CTA BANNER ──────── */
function CTABanner() {
  return (
    <section className="relative py-20 md:py-28 overflow-hidden">
      <Image
        src="https://cdn.prod.website-files.com/673b32698a2959171dee6dfc/67484939dce8dc12e3e9dd7f_about-image-04.avif"
        alt=""
        fill
        className="object-cover"
      />
      <div className="absolute inset-0 bg-salon-black/80" />

      <div className="relative z-10 max-w-[800px] mx-auto px-4 text-center">
        <AnimatedSection>
          <span className="eyebrow inline-block mb-4">Ready?</span>
          <h2
            className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-5"
            style={{ fontFamily: "var(--font-cormorant)" }}
          >
            Transform Your Look Today
          </h2>
          <p
            className="text-base text-gray-300 mb-8 max-w-md mx-auto"
            style={{ fontFamily: "var(--font-jost)" }}
          >
            At Essencea, we&apos;re more than just a salon — we&apos;re a place
            where beauty meets luxury.
          </p>
          <Button href="/booking">
            <Calendar className="w-4 h-4" />
            Book Now
          </Button>
        </AnimatedSection>
      </div>

      {/* Decorative */}
      <div className="absolute top-8 left-[10%] leaf-shape rotate-45 !opacity-20" />
      <div className="absolute bottom-8 right-[10%] leaf-shape -rotate-12 !opacity-20" />
    </section>
  );
}

/* ──────── STATS BAR ──────── */
function StatsBar() {
  const stats = [
    { value: "5+", label: "Years Experience" },
    { value: "10K+", label: "Happy Clients" },
    { value: "30+", label: "Services" },
    { value: "4.9", label: "Rating" },
  ];

  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <div ref={ref} className="bg-salon-black py-10 md:py-14">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="text-center"
            >
              <div
                className="text-3xl md:text-4xl font-bold text-gold-gradient mb-1"
                style={{ fontFamily: "var(--font-cormorant)" }}
              >
                {stat.value}
              </div>
              <div
                className="text-sm text-gray-400 tracking-wide"
                style={{ fontFamily: "var(--font-jost)" }}
              >
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ──────── PAGE ──────── */
export default function HomePage() {
  return (
    <>
      <HeroSection />
      <StatsBar />
      <AboutSplitSection />
      <ServicesSection />
      <OffersSection />
      <HowItWorksSection />
      <AboutStyleSection />
      <GallerySection />
      <TestimonialsSection />
      <TeamSection />
      <BlogSection />
      <CTABanner />
    </>
  );
}
