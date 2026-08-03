"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  Calendar,
  Clock,
  User,
  ArrowRight,
  ArrowLeft,
  Check,
  Phone,
  Mail,
  MessageSquare,
} from "lucide-react";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { Button } from "@/components/ui/Button";
import { LeafDivider } from "@/components/ui/LeafDivider";
import { serviceCategories } from "@/data/services";
import { siteConfig } from "@/data/siteConfig";

const steps = [
  { id: 1, label: "Service", icon: Calendar },
  { id: 2, label: "Date & Time", icon: Clock },
  { id: 3, label: "Details", icon: User },
  { id: 4, label: "Confirm", icon: Check },
];

const timeSlots = [
  "10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM",
  "12:00 PM", "12:30 PM", "1:00 PM", "1:30 PM",
  "2:00 PM", "2:30 PM", "3:00 PM", "3:30 PM",
  "4:00 PM", "4:30 PM", "5:00 PM", "5:30 PM",
  "6:00 PM", "6:30 PM", "7:00 PM", "7:30 PM",
];

export default function BookingPage() {
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedService, setSelectedService] = useState("");
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [details, setDetails] = useState({
    name: "",
    phone: "",
    email: "",
    notes: "",
  });

  const category = serviceCategories.find((c) => c.id === selectedCategory);
  const service = category?.services.find((s) => s.id === selectedService);

  const canGoNext = () => {
    switch (currentStep) {
      case 1:
        return selectedService !== "";
      case 2:
        return selectedDate !== "" && selectedTime !== "";
      case 3:
        return details.name !== "" && details.phone !== "";
      default:
        return true;
    }
  };

  const handleConfirm = () => {
    const msg = `📋 *New Booking Request*\n\n👤 *Name:* ${details.name}\n📞 *Phone:* ${details.phone}\n📧 *Email:* ${details.email}\n\n💇 *Service:* ${service?.name} (${category?.name})\n📅 *Date:* ${selectedDate}\n🕐 *Time:* ${selectedTime}\n💰 *Price:* ${service?.price}\n⏱ *Duration:* ${service?.duration}\n\n📝 *Notes:* ${details.notes || "None"}`;

    window.open(
      `${siteConfig.whatsappUrl}?text=${encodeURIComponent(msg)}`,
      "_blank"
    );
  };

  // Generate next 14 days
  const dates = Array.from({ length: 14 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() + i);
    return {
      value: date.toISOString().split("T")[0],
      day: date.toLocaleDateString("en-IN", { weekday: "short" }),
      date: date.getDate(),
      month: date.toLocaleDateString("en-IN", { month: "short" }),
    };
  });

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
          <span className="eyebrow inline-block mb-3">Appointment</span>
          <h1
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-white"
            style={{ fontFamily: "var(--font-cormorant)" }}
          >
            Book Your Visit
          </h1>
        </div>
      </section>

      <section className="section-spacing bg-cream">
        <div className="max-w-[900px] mx-auto px-4 sm:px-6">
          {/* Step Indicator */}
          <AnimatedSection className="mb-12">
            <div className="flex items-center justify-between">
              {steps.map((step, i) => (
                <div key={step.id} className="flex items-center flex-1">
                  <div className="flex flex-col items-center">
                    <span
                      className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium transition-all duration-500 ${
                        currentStep >= step.id
                          ? "bg-gold-gradient text-white shadow-md shadow-gold/20"
                          : "bg-gray-200 text-gray-400"
                      }`}
                      style={{ fontFamily: "var(--font-jost)" }}
                    >
                      {currentStep > step.id ? (
                        <Check className="w-4 h-4" />
                      ) : (
                        step.id
                      )}
                    </span>
                    <span
                      className={`text-xs mt-2 hidden sm:block transition-colors ${
                        currentStep >= step.id ? "text-gold" : "text-gray-400"
                      }`}
                      style={{ fontFamily: "var(--font-jost)" }}
                    >
                      {step.label}
                    </span>
                  </div>
                  {i < steps.length - 1 && (
                    <div
                      className={`flex-1 h-px mx-3 transition-colors duration-500 ${
                        currentStep > step.id ? "bg-gold" : "bg-gray-200"
                      }`}
                    />
                  )}
                </div>
              ))}
            </div>
          </AnimatedSection>

          {/* Step Content */}
          <div className="bg-white rounded-3xl p-6 md:p-10 shadow-sm border border-gray-200/60 min-h-[400px]">
            <AnimatePresence mode="wait">
              {/* Step 1: Select Service */}
              {currentStep === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <h2
                    className="text-2xl font-semibold text-salon-black mb-2"
                    style={{ fontFamily: "var(--font-cormorant)" }}
                  >
                    Select a Service
                  </h2>
                  <p
                    className="text-sm text-gray-400 mb-6"
                    style={{ fontFamily: "var(--font-jost)" }}
                  >
                    Choose a category first, then pick your service.
                  </p>

                  {/* Category tabs */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {serviceCategories.map((cat) => (
                      <button
                        key={cat.id}
                        onClick={() => {
                          setSelectedCategory(cat.id);
                          setSelectedService("");
                        }}
                        className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                          selectedCategory === cat.id
                            ? "bg-gold-gradient text-white"
                            : "bg-cream text-gray-400 border border-gray-200 hover:border-gold/30"
                        }`}
                        style={{ fontFamily: "var(--font-jost)" }}
                      >
                        {cat.name}
                      </button>
                    ))}
                  </div>

                  {/* Services list */}
                  {category && (
                    <div className="space-y-3">
                      {category.services.map((svc) => (
                        <button
                          key={svc.id}
                          onClick={() => setSelectedService(svc.id)}
                          className={`w-full flex items-center justify-between p-4 rounded-xl border transition-all duration-300 text-left ${
                            selectedService === svc.id
                              ? "border-gold bg-gold/5"
                              : "border-gray-200 hover:border-gold/30"
                          }`}
                        >
                          <div>
                            <h4
                              className="text-sm font-medium text-salon-black"
                              style={{ fontFamily: "var(--font-jost)" }}
                            >
                              {svc.name}
                            </h4>
                            <p
                              className="text-xs text-gray-400 mt-0.5"
                              style={{ fontFamily: "var(--font-jost)" }}
                            >
                              {svc.description}
                            </p>
                          </div>
                          <div className="text-right flex-shrink-0 ml-4">
                            <span
                              className="text-lg font-bold text-gold"
                              style={{ fontFamily: "var(--font-cormorant)" }}
                            >
                              {svc.price}
                            </span>
                            <span
                              className="block text-xs text-gray-400"
                              style={{ fontFamily: "var(--font-jost)" }}
                            >
                              {svc.duration}
                            </span>
                          </div>
                        </button>
                      ))}
                    </div>
                  )}
                </motion.div>
              )}

              {/* Step 2: Date & Time */}
              {currentStep === 2 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <h2
                    className="text-2xl font-semibold text-salon-black mb-2"
                    style={{ fontFamily: "var(--font-cormorant)" }}
                  >
                    Pick a Date & Time
                  </h2>
                  <p
                    className="text-sm text-gray-400 mb-6"
                    style={{ fontFamily: "var(--font-jost)" }}
                  >
                    Select your preferred appointment slot.
                  </p>

                  {/* Date picker */}
                  <div className="flex gap-3 overflow-x-auto no-scrollbar pb-4 mb-6">
                    {dates.map((d) => (
                      <button
                        key={d.value}
                        onClick={() => setSelectedDate(d.value)}
                        className={`flex-shrink-0 w-[72px] py-3 rounded-xl border text-center transition-all duration-300 ${
                          selectedDate === d.value
                            ? "border-gold bg-gold-gradient text-white"
                            : "border-gray-200 hover:border-gold/30"
                        }`}
                      >
                        <span
                          className="block text-xs font-medium"
                          style={{ fontFamily: "var(--font-jost)" }}
                        >
                          {d.day}
                        </span>
                        <span
                          className="block text-xl font-bold mt-0.5"
                          style={{ fontFamily: "var(--font-cormorant)" }}
                        >
                          {d.date}
                        </span>
                        <span
                          className="block text-[10px]"
                          style={{ fontFamily: "var(--font-jost)" }}
                        >
                          {d.month}
                        </span>
                      </button>
                    ))}
                  </div>

                  {/* Time slots */}
                  <div className="grid grid-cols-4 sm:grid-cols-5 gap-2">
                    {timeSlots.map((time) => (
                      <button
                        key={time}
                        onClick={() => setSelectedTime(time)}
                        className={`py-2.5 rounded-lg border text-xs font-medium transition-all duration-300 ${
                          selectedTime === time
                            ? "border-gold bg-gold-gradient text-white"
                            : "border-gray-200 text-gray-400 hover:border-gold/30 hover:text-gold"
                        }`}
                        style={{ fontFamily: "var(--font-jost)" }}
                      >
                        {time}
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* Step 3: Your Details */}
              {currentStep === 3 && (
                <motion.div
                  key="step3"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <h2
                    className="text-2xl font-semibold text-salon-black mb-2"
                    style={{ fontFamily: "var(--font-cormorant)" }}
                  >
                    Your Details
                  </h2>
                  <p
                    className="text-sm text-gray-400 mb-6"
                    style={{ fontFamily: "var(--font-jost)" }}
                  >
                    Enter your contact information.
                  </p>

                  <div className="space-y-5">
                    <div>
                      <label
                        className="flex items-center gap-2 text-xs font-medium text-gray-400 mb-1.5 uppercase tracking-wider"
                        style={{ fontFamily: "var(--font-jost)" }}
                      >
                        <User className="w-3 h-3" /> Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={details.name}
                        onChange={(e) =>
                          setDetails({ ...details, name: e.target.value })
                        }
                        className="w-full px-4 py-3 rounded-xl bg-cream border border-gray-200 text-sm text-salon-black focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold/30 transition-colors"
                        style={{ fontFamily: "var(--font-jost)" }}
                        placeholder="Your full name"
                      />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          className="flex items-center gap-2 text-xs font-medium text-gray-400 mb-1.5 uppercase tracking-wider"
                          style={{ fontFamily: "var(--font-jost)" }}
                        >
                          <Phone className="w-3 h-3" /> Phone *
                        </label>
                        <input
                          type="tel"
                          required
                          value={details.phone}
                          onChange={(e) =>
                            setDetails({ ...details, phone: e.target.value })
                          }
                          className="w-full px-4 py-3 rounded-xl bg-cream border border-gray-200 text-sm text-salon-black focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold/30 transition-colors"
                          style={{ fontFamily: "var(--font-jost)" }}
                          placeholder="+91 98765 43210"
                        />
                      </div>
                      <div>
                        <label
                          className="flex items-center gap-2 text-xs font-medium text-gray-400 mb-1.5 uppercase tracking-wider"
                          style={{ fontFamily: "var(--font-jost)" }}
                        >
                          <Mail className="w-3 h-3" /> Email
                        </label>
                        <input
                          type="email"
                          value={details.email}
                          onChange={(e) =>
                            setDetails({ ...details, email: e.target.value })
                          }
                          className="w-full px-4 py-3 rounded-xl bg-cream border border-gray-200 text-sm text-salon-black focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold/30 transition-colors"
                          style={{ fontFamily: "var(--font-jost)" }}
                          placeholder="email@example.com"
                        />
                      </div>
                    </div>
                    <div>
                      <label
                        className="flex items-center gap-2 text-xs font-medium text-gray-400 mb-1.5 uppercase tracking-wider"
                        style={{ fontFamily: "var(--font-jost)" }}
                      >
                        <MessageSquare className="w-3 h-3" /> Notes
                      </label>
                      <textarea
                        rows={3}
                        value={details.notes}
                        onChange={(e) =>
                          setDetails({ ...details, notes: e.target.value })
                        }
                        className="w-full px-4 py-3 rounded-xl bg-cream border border-gray-200 text-sm text-salon-black focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold/30 transition-colors resize-none"
                        style={{ fontFamily: "var(--font-jost)" }}
                        placeholder="Any special requests..."
                      />
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Step 4: Confirmation */}
              {currentStep === 4 && (
                <motion.div
                  key="step4"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <h2
                    className="text-2xl font-semibold text-salon-black mb-2"
                    style={{ fontFamily: "var(--font-cormorant)" }}
                  >
                    Confirm Your Booking
                  </h2>
                  <p
                    className="text-sm text-gray-400 mb-6"
                    style={{ fontFamily: "var(--font-jost)" }}
                  >
                    Review your details and confirm via WhatsApp.
                  </p>

                  <div className="space-y-4 mb-8">
                    {[
                      { label: "Service", value: `${service?.name} (${category?.name})` },
                      { label: "Price", value: service?.price || "" },
                      { label: "Duration", value: service?.duration || "" },
                      {
                        label: "Date",
                        value: selectedDate
                          ? new Date(selectedDate).toLocaleDateString("en-IN", {
                              weekday: "long",
                              year: "numeric",
                              month: "long",
                              day: "numeric",
                            })
                          : "",
                      },
                      { label: "Time", value: selectedTime },
                      { label: "Name", value: details.name },
                      { label: "Phone", value: details.phone },
                      { label: "Email", value: details.email || "—" },
                      { label: "Notes", value: details.notes || "None" },
                    ].map((item, i) => (
                      <div
                        key={i}
                        className="flex items-center justify-between py-3 border-b border-gray-100 last:border-0"
                      >
                        <span
                          className="text-sm text-gray-400"
                          style={{ fontFamily: "var(--font-jost)" }}
                        >
                          {item.label}
                        </span>
                        <span
                          className="text-sm font-medium text-salon-black text-right max-w-[60%]"
                          style={{ fontFamily: "var(--font-jost)" }}
                        >
                          {item.value}
                        </span>
                      </div>
                    ))}
                  </div>

                  <Button onClick={handleConfirm}>
                    <Check className="w-4 h-4" />
                    Confirm via WhatsApp
                  </Button>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Navigation */}
            <div className="flex items-center justify-between mt-8 pt-6 border-t border-gray-100">
              {currentStep > 1 ? (
                <button
                  onClick={() => setCurrentStep((prev) => prev - 1)}
                  className="flex items-center gap-2 text-sm text-gray-400 hover:text-gold transition-colors"
                  style={{ fontFamily: "var(--font-jost)" }}
                >
                  <ArrowLeft className="w-4 h-4" />
                  Back
                </button>
              ) : (
                <div />
              )}

              {currentStep < 4 && (
                <button
                  onClick={() =>
                    canGoNext() && setCurrentStep((prev) => prev + 1)
                  }
                  disabled={!canGoNext()}
                  className={`flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                    canGoNext()
                      ? "bg-gold-gradient text-white hover:shadow-lg hover:shadow-gold/25"
                      : "bg-gray-200 text-gray-400 cursor-not-allowed"
                  }`}
                  style={{ fontFamily: "var(--font-jost)" }}
                >
                  Next
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
