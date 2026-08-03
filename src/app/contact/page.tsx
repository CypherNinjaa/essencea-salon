"use client";

import { useState } from "react";
import Image from "next/image";
import { Phone, Mail, MapPin, Clock, Send } from "lucide-react";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { Button } from "@/components/ui/Button";
import { LeafDivider } from "@/components/ui/LeafDivider";
import { siteConfig } from "@/data/siteConfig";
import { serviceCategories } from "@/data/services";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Build WhatsApp message
    const msg = `Hi! I'm ${formData.name}.\n\nI'm interested in: ${formData.service || "your services"}\n\nMessage: ${formData.message}\n\nPhone: ${formData.phone}\nEmail: ${formData.email}`;
    window.open(
      `${siteConfig.whatsappUrl}?text=${encodeURIComponent(msg)}`,
      "_blank"
    );
    setSubmitted(true);
  };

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
          <span className="eyebrow inline-block mb-3">Get in Touch</span>
          <h1
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-white"
            style={{ fontFamily: "var(--font-cormorant)" }}
          >
            Contact Us
          </h1>
        </div>
      </section>

      {/* Contact Section */}
      <section className="section-spacing bg-cream">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-10 lg:gap-16">
            {/* Contact Form */}
            <AnimatedSection direction="left">
              <div className="bg-white rounded-3xl p-8 md:p-10 shadow-sm border border-gray-200/60">
                <h2
                  className="text-2xl font-semibold text-salon-black mb-2"
                  style={{ fontFamily: "var(--font-cormorant)" }}
                >
                  Send Us a Message
                </h2>
                <p
                  className="text-sm text-gray-400 mb-8"
                  style={{ fontFamily: "var(--font-jost)" }}
                >
                  Fill out the form below and we&apos;ll get back to you via
                  WhatsApp.
                </p>

                {submitted ? (
                  <div className="text-center py-12">
                    <span className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                      <Send className="w-7 h-7 text-green-600" />
                    </span>
                    <h3
                      className="text-xl font-semibold text-salon-black mb-2"
                      style={{ fontFamily: "var(--font-cormorant)" }}
                    >
                      Message Sent!
                    </h3>
                    <p
                      className="text-sm text-gray-400"
                      style={{ fontFamily: "var(--font-jost)" }}
                    >
                      We&apos;ll respond on WhatsApp shortly.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          className="block text-xs font-medium text-gray-400 mb-1.5 uppercase tracking-wider"
                          style={{ fontFamily: "var(--font-jost)" }}
                        >
                          Your Name
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) =>
                            setFormData({ ...formData, name: e.target.value })
                          }
                          className="w-full px-4 py-3 rounded-xl bg-cream border border-gray-200 text-sm text-salon-black focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold/30 transition-colors"
                          style={{ fontFamily: "var(--font-jost)" }}
                          placeholder="John Doe"
                        />
                      </div>
                      <div>
                        <label
                          className="block text-xs font-medium text-gray-400 mb-1.5 uppercase tracking-wider"
                          style={{ fontFamily: "var(--font-jost)" }}
                        >
                          Email
                        </label>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) =>
                            setFormData({ ...formData, email: e.target.value })
                          }
                          className="w-full px-4 py-3 rounded-xl bg-cream border border-gray-200 text-sm text-salon-black focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold/30 transition-colors"
                          style={{ fontFamily: "var(--font-jost)" }}
                          placeholder="john@email.com"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          className="block text-xs font-medium text-gray-400 mb-1.5 uppercase tracking-wider"
                          style={{ fontFamily: "var(--font-jost)" }}
                        >
                          Phone
                        </label>
                        <input
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={(e) =>
                            setFormData({ ...formData, phone: e.target.value })
                          }
                          className="w-full px-4 py-3 rounded-xl bg-cream border border-gray-200 text-sm text-salon-black focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold/30 transition-colors"
                          style={{ fontFamily: "var(--font-jost)" }}
                          placeholder="+91 98765 43210"
                        />
                      </div>
                      <div>
                        <label
                          className="block text-xs font-medium text-gray-400 mb-1.5 uppercase tracking-wider"
                          style={{ fontFamily: "var(--font-jost)" }}
                        >
                          Service Interest
                        </label>
                        <select
                          value={formData.service}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              service: e.target.value,
                            })
                          }
                          className="w-full px-4 py-3 rounded-xl bg-cream border border-gray-200 text-sm text-salon-black focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold/30 transition-colors"
                          style={{ fontFamily: "var(--font-jost)" }}
                        >
                          <option value="">Select a service</option>
                          {serviceCategories.map((cat) => (
                            <option key={cat.id} value={cat.name}>
                              {cat.name}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        className="block text-xs font-medium text-gray-400 mb-1.5 uppercase tracking-wider"
                        style={{ fontFamily: "var(--font-jost)" }}
                      >
                        Message
                      </label>
                      <textarea
                        rows={4}
                        value={formData.message}
                        onChange={(e) =>
                          setFormData({ ...formData, message: e.target.value })
                        }
                        className="w-full px-4 py-3 rounded-xl bg-cream border border-gray-200 text-sm text-salon-black focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold/30 transition-colors resize-none"
                        style={{ fontFamily: "var(--font-jost)" }}
                        placeholder="Tell us what you're looking for..."
                      />
                    </div>

                    <Button type="submit" variant="primary">
                      <Send className="w-4 h-4" />
                      Send via WhatsApp
                    </Button>
                  </form>
                )}
              </div>
            </AnimatedSection>

            {/* Info Panel */}
            <AnimatedSection delay={0.15} direction="right">
              <div className="space-y-6">
                {[
                  {
                    icon: MapPin,
                    label: "Address",
                    value: siteConfig.address,
                  },
                  {
                    icon: Phone,
                    label: "Phone",
                    value: siteConfig.phoneFormatted,
                    href: `tel:+${siteConfig.whatsapp}`,
                  },
                  {
                    icon: Mail,
                    label: "Email",
                    value: siteConfig.email,
                    href: `mailto:${siteConfig.email}`,
                  },
                  {
                    icon: Clock,
                    label: "Hours",
                    value: `${siteConfig.hours.label}: ${siteConfig.hours.weekdays}`,
                  },
                ].map((item, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-4 p-5 rounded-2xl bg-white border border-gray-200/60 hover:border-gold/20 hover:shadow-md transition-all duration-300"
                  >
                    <span className="w-11 h-11 rounded-xl bg-gold/10 flex items-center justify-center flex-shrink-0">
                      <item.icon className="w-5 h-5 text-gold" />
                    </span>
                    <div>
                      <span
                        className="text-xs text-gray-400 uppercase tracking-wider block mb-1"
                        style={{ fontFamily: "var(--font-jost)" }}
                      >
                        {item.label}
                      </span>
                      {item.href ? (
                        <a
                          href={item.href}
                          className="text-sm text-salon-black hover:text-gold transition-colors"
                          style={{ fontFamily: "var(--font-jost)" }}
                        >
                          {item.value}
                        </a>
                      ) : (
                        <span
                          className="text-sm text-salon-black"
                          style={{ fontFamily: "var(--font-jost)" }}
                        >
                          {item.value}
                        </span>
                      )}
                    </div>
                  </div>
                ))}

                <LeafDivider className="py-4" />

                {/* Google Map */}
                <div className="rounded-2xl overflow-hidden h-[300px] border border-gray-200/60">
                  <iframe
                    src={siteConfig.mapEmbedUrl}
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Essencea Salon Location"
                  />
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>
    </>
  );
}
