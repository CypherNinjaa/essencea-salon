"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Scissors, CalendarDays, Camera, MessageCircle } from "lucide-react";
import { motion } from "framer-motion";

const tabs = [
  { href: "/", label: "Home", icon: Home },
  { href: "/services", label: "Services", icon: Scissors },
  { href: "/booking", label: "Book", icon: CalendarDays, isCenter: true },
  { href: "/gallery", label: "Gallery", icon: Camera },
  { href: "/contact", label: "Contact", icon: MessageCircle },
];

export function MobileBottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 md:hidden pb-safe">
      <div className="glass-dark border-t border-white/10">
        <div className="flex items-end justify-around px-2 pt-2 pb-2">
          {tabs.map((tab) => {
            const isActive = pathname === tab.href;
            const Icon = tab.icon;

            if (tab.isCenter) {
              return (
                <Link
                  key={tab.href}
                  href={tab.href}
                  className="relative -mt-5 flex flex-col items-center"
                >
                  <motion.div
                    whileTap={{ scale: 0.9 }}
                    className="w-14 h-14 rounded-full bg-gold-gradient flex items-center justify-center shadow-lg shadow-gold/30"
                  >
                    <Icon className="w-6 h-6 text-white" />
                  </motion.div>
                  <span
                    className="text-[10px] font-medium mt-1 text-gold-light"
                    style={{ fontFamily: "var(--font-jost)" }}
                  >
                    {tab.label}
                  </span>
                </Link>
              );
            }

            return (
              <Link
                key={tab.href}
                href={tab.href}
                className="flex flex-col items-center py-1 min-w-[3.5rem]"
              >
                <motion.div
                  whileTap={{ scale: 0.85 }}
                  className="relative"
                >
                  <Icon
                    className={`w-5 h-5 transition-colors duration-300 ${
                      isActive ? "text-gold" : "text-gray-400"
                    }`}
                  />
                  {isActive && (
                    <motion.span
                      layoutId="bottomNavActive"
                      className="absolute -top-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-gold"
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    />
                  )}
                </motion.div>
                <span
                  className={`text-[10px] font-medium mt-0.5 transition-colors duration-300 ${
                    isActive ? "text-gold" : "text-gray-500"
                  }`}
                  style={{ fontFamily: "var(--font-jost)" }}
                >
                  {tab.label}
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
