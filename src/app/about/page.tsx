"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { Award, Heart, Users, Star, Scissors, Sparkles } from "lucide-react";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { Button } from "@/components/ui/Button";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { LeafDivider } from "@/components/ui/LeafDivider";
import { team } from "@/data/team";

export default function AboutPage() {
  const statsRef = useRef(null);
  const statsInView = useInView(statsRef, { once: true });

  const stats = [
    { value: "5+", label: "Years Experience" },
    { value: "10K+", label: "Happy Clients" },
    { value: "30+", label: "Services" },
    { value: "4.9", label: "Average Rating" },
  ];

  const values = [
    {
      icon: Heart,
      title: "Client-First Approach",
      description:
        "Every decision we make starts with our clients' needs. Your comfort and satisfaction are our top priorities.",
    },
    {
      icon: Award,
      title: "Excellence in Every Detail",
      description:
        "From the products we use to the techniques we master, we never compromise on quality.",
    },
    {
      icon: Sparkles,
      title: "Continuous Innovation",
      description:
        "We stay ahead of trends, continuously training our team in the latest techniques and styles.",
    },
    {
      icon: Users,
      title: "Inclusive Environment",
      description:
        "Essencea is for everyone. Our unisex salon welcomes all with warmth and professionalism.",
    },
  ];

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
          <span className="eyebrow inline-block mb-3">Who We Are</span>
          <h1
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-white"
            style={{ fontFamily: "var(--font-cormorant)" }}
          >
            About Essencea
          </h1>
        </div>
      </section>

      {/* Story Section */}
      <section className="section-spacing bg-cream">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <AnimatedSection direction="left">
              <div className="relative rounded-3xl overflow-hidden aspect-[4/5] max-w-md mx-auto lg:mx-0">
                <Image
                  src="https://cdn.prod.website-files.com/673b32698a2959171dee6dfc/67446700ebeae69dceaf5ed4_about-image-01.avif"
                  alt="Essencea Salon"
                  fill
                  className="object-cover"
                />
                <div className="absolute top-4 left-4 leaf-shape rotate-45" />
                <div className="absolute bottom-4 right-4 leaf-shape -rotate-12" />
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.15} direction="right">
              <SectionTitle
                eyebrow="Our Story"
                title="Where Beauty Meets Luxury"
                description="Founded with a passion for making every person look and feel their absolute best, Essencea Unisex Salon has grown into Patna's trusted destination for premium hair, skin, and beauty services."
              />
              <p
                className="mt-4 text-sm text-gray-400 leading-relaxed"
                style={{ fontFamily: "var(--font-jost)" }}
              >
                Located in the heart of the city at Grand Apartment, Dak
                Bungalow Road, our salon combines a luxurious atmosphere with
                expert craftsmanship. Every visit is designed to be an
                experience — from the moment you walk in to the moment you leave
                feeling transformed.
              </p>
              <p
                className="mt-4 text-sm text-gray-400 leading-relaxed"
                style={{ fontFamily: "var(--font-jost)" }}
              >
                Our team of trained professionals uses premium products and
                cutting-edge techniques to deliver results that exceed
                expectations. Whether it&apos;s a quick trim, a complete bridal
                makeover, or a relaxing spa session, Essencea has you covered.
              </p>
              <div className="mt-8">
                <Button href="/services">Explore Our Services</Button>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <div ref={statsRef} className="bg-salon-black py-12 md:py-16">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={statsInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.12, duration: 0.5 }}
                className="text-center"
              >
                <div
                  className="text-3xl md:text-4xl font-bold text-gold-gradient mb-1"
                  style={{ fontFamily: "var(--font-cormorant)" }}
                >
                  {stat.value}
                </div>
                <div
                  className="text-sm text-gray-400"
                  style={{ fontFamily: "var(--font-jost)" }}
                >
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Values */}
      <section className="section-spacing bg-white">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            eyebrow="Our Values"
            title="What Drives Us"
            align="center"
          />
          <LeafDivider className="my-8" />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
            {values.map((value, i) => (
              <AnimatedSection key={i} delay={i * 0.1}>
                <div className="flex items-start gap-5 p-6 rounded-2xl bg-cream border border-gray-200/60 hover:border-gold/20 hover:shadow-lg transition-all duration-500 group">
                  <span className="w-12 h-12 rounded-2xl bg-gold/10 flex items-center justify-center flex-shrink-0 group-hover:bg-gold-gradient transition-all duration-500">
                    <value.icon className="w-5 h-5 text-gold group-hover:text-white transition-colors duration-500" />
                  </span>
                  <div>
                    <h3
                      className="text-lg font-semibold text-salon-black mb-2"
                      style={{ fontFamily: "var(--font-cormorant)" }}
                    >
                      {value.title}
                    </h3>
                    <p
                      className="text-sm text-gray-400 leading-relaxed"
                      style={{ fontFamily: "var(--font-jost)" }}
                    >
                      {value.description}
                    </p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section-spacing bg-cream">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            eyebrow="Experts"
            title="Meet Our Team"
            align="center"
          />
          <LeafDivider className="my-8" />

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-8">
            {team.map((member, i) => (
              <AnimatedSection key={member.id} delay={i * 0.1}>
                <div className="group text-center">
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
                    className="text-lg font-semibold text-salon-black"
                    style={{ fontFamily: "var(--font-cormorant)" }}
                  >
                    {member.name}
                  </h3>
                  <p
                    className="text-sm text-gray-400"
                    style={{ fontFamily: "var(--font-jost)" }}
                  >
                    {member.role}
                  </p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-20 overflow-hidden">
        <Image
          src="https://cdn.prod.website-files.com/673b32698a2959171dee6dfc/67484939dce8dc12e3e9dd7f_about-image-04.avif"
          alt=""
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-salon-black/80" />
        <div className="relative z-10 max-w-[800px] mx-auto px-4 text-center">
          <AnimatedSection>
            <h2
              className="text-3xl md:text-4xl font-bold text-white mb-5"
              style={{ fontFamily: "var(--font-cormorant)" }}
            >
              Ready to Experience Essencea?
            </h2>
            <p
              className="text-base text-gray-300 mb-8"
              style={{ fontFamily: "var(--font-jost)" }}
            >
              Visit us at Grand Apartment, Dak Bungalow Road, Patna
            </p>
            <Button href="/booking">Book Your Appointment</Button>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}
