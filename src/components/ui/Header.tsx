"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  X,
  Globe,
  ChevronDown,
  MapPin,
} from "lucide-react";

const navItems = [
  { label: "الرئيسية", href: "/" },
  { label: "استكشف ماليزيا", href: "/explore" },
  { label: "المعالم السياحية", href: "/attractions" },
  { label: "المطاعم", href: "/restaurants" },
  { label: "الفنادق", href: "/hotels" },
  { label: "الأنشطة", href: "/activities" },
  { label: "مخطط الرحلات", href: "/trip-planner" },
  { label: "حول ماليزيا", href: "/about" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{
        duration: 0.6,
        ease: "easeOut",
      }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-white/95 backdrop-blur-xl shadow-lg shadow-[#0F766E]/10 border-b border-[#0F766E]/10"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-6 h-20 flex items-center justify-between">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-3 group"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#0F766E] to-[#14B8A6] flex items-center justify-center shadow-lg shadow-[#0F766E]/30 group-hover:scale-105 transition-transform">
            <MapPin className="w-5 h-5 text-white" />
          </div>

          <div className="flex flex-col">
            <span
              className={`text-xl font-black tracking-tight leading-none transition-colors ${
                scrolled
                  ? "text-[#0F172A]"
                  : "text-white"
              }`}
            >
              ماليزيا
            </span>

            <span
              className={`text-[10px] font-medium tracking-widest uppercase transition-colors ${
                scrolled
                  ? "text-[#0F766E]"
                  : "text-[#14B8A6]"
              }`}
            >
              Malaysia
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-1">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 hover:bg-[#0F766E]/10 hover:text-[#0F766E] ${
                scrolled
                  ? "text-[#0F172A]"
                  : "text-white/90 hover:text-white"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden lg:flex items-center gap-3">
          <button
            className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
              scrolled
                ? "text-[#0F172A] hover:bg-gray-100"
                : "text-white hover:bg-white/10"
            }`}
          >
            <Globe className="w-4 h-4" />

            <span>العربية</span>

            <ChevronDown className="w-3 h-3" />
          </button>

          <Link
            href="/dashboard"
            className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all border ${
              scrolled
                ? "border-[#0F766E] text-[#0F766E] hover:bg-[#0F766E]/5"
                : "border-white/50 text-white hover:bg-white/10"
            }`}
          >
            تسجيل الدخول
          </Link>

          <Link
            href="/dashboard"
            className="px-5 py-2.5 rounded-xl text-sm font-semibold bg-gradient-to-r from-[#0F766E] to-[#14B8A6] text-white hover:shadow-lg hover:shadow-[#0F766E]/30 transition-all hover:scale-105 active:scale-95"
          >
            لوحة التحكم
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className={`lg:hidden p-2 rounded-lg ${
            scrolled
              ? "text-[#0F172A]"
              : "text-white"
          }`}
        >
          {mobileOpen ? (
            <X className="w-6 h-6" />
          ) : (
            <Menu className="w-6 h-6" />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{
              opacity: 0,
              height: 0,
            }}
            animate={{
              opacity: 1,
              height: "auto",
            }}
            exit={{
              opacity: 0,
              height: 0,
            }}
            className="lg:hidden bg-white/98 backdrop-blur-xl border-t border-[#0F766E]/10"
          >
            <div className="px-6 py-4 flex flex-col gap-1">
              {navItems.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-right px-4 py-3 rounded-xl text-[#0F172A] font-medium hover:bg-[#0F766E]/10 hover:text-[#0F766E] transition-all"
                >
                  {item.label}
                </Link>
              ))}

              <div className="flex gap-3 mt-3 pt-3 border-t border-[#0F766E]/10">
                <Link
                  href="/dashboard"
                  className="flex-1 text-center py-2.5 rounded-xl border border-[#0F766E] text-[#0F766E] text-sm font-semibold"
                >
                  تسجيل الدخول
                </Link>

                <Link
                  href="/dashboard"
                  className="flex-1 text-center py-2.5 rounded-xl bg-gradient-to-r from-[#0F766E] to-[#14B8A6] text-white text-sm font-semibold"
                >
                  لوحة التحكم
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}