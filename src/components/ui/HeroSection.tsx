
"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Search,
  MapPin,
  Building2,
  Utensils,
  Hotel,
  Star,
  Users,
  Map,
  Award,
} from "lucide-react";

const stats = [
  { icon: MapPin, value: "+10,000", label: "مكان سياحي" },
  { icon: Users, value: "+500,000", label: "زائر سعيد" },
  { icon: Map, value: "+100", label: "مدينة" },
  { icon: Star, value: "+50,000", label: "تقييم موثق" },
];

const searchCategories = [
  { icon: MapPin, label: "المعالم", placeholder: "ابحث عن معلم سياحي..." },
  { icon: Building2, label: "الولاية", placeholder: "اختر الولاية..." },
  { icon: Utensils, label: "المطاعم", placeholder: "ابحث عن مطعم..." },
  { icon: Hotel, label: "الفنادق", placeholder: "ابحث عن فندق..." },
];

export default function HeroSection() {
  const [activeCategory, setActiveCategory] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1748504801753-a93a087110fa?w=1920&h=1080&fit=crop&auto=format"
          alt="برج بتروناس - كوالالمبور"
          className="w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-b from-[#0F172A]/70 via-[#0F172A]/50 to-[#0F172A]/80" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0F766E]/20 to-transparent" />
      </div>

      {/* Animated Background Orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#0F766E]/20 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-1/3 right-1/4 w-64 h-64 bg-[#14B8A6]/15 rounded-full blur-3xl animate-pulse delay-1000" />

      <div className="relative z-10 max-w-[1200px] mx-auto px-6 text-center pt-28 pb-16">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-sm font-medium mb-8"
        >
          <Award className="w-4 h-4 text-[#F59E0B]" />

          <span>
            المنصة السياحية العربية الأولى لماليزيا
          </span>

          <span className="w-2 h-2 bg-[#22C55E] rounded-full animate-pulse" />
        </motion.div>

        {/* Main Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-white mb-6 leading-tight"
          style={{
            fontSize: "clamp(2.5rem, 6vw, 5rem)",
            fontWeight: 800,
          }}
        >
          اكتشف ماليزيا{" "}

          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#14B8A6] to-[#F59E0B]">
            بطريقة جديدة
          </span>
        </motion.h1>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-white/80 text-xl max-w-2xl mx-auto mb-12 leading-relaxed"
        >
          أفضل المعالم السياحية والفنادق والمطاعم والأنشطة
          في منصة واحدة متكاملة
        </motion.p>

        {/* Search Box */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="bg-white/10 backdrop-blur-2xl border border-white/20 rounded-2xl p-3 max-w-4xl mx-auto shadow-2xl"
        >
          {/* Category Tabs */}
          <div className="flex gap-1 mb-3 overflow-x-auto">
            {searchCategories.map((cat, i) => (
              <button
                key={i}
                onClick={() => setActiveCategory(i)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold whitespace-nowrap transition-all ${
                  activeCategory === i
                    ? "bg-[#0F766E] text-white shadow-lg"
                    : "text-white/70 hover:text-white hover:bg-white/10"
                }`}
              >
                <cat.icon className="w-4 h-4" />
                {cat.label}
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div className="flex gap-3">
            <div className="flex-1 relative">
              <Search className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/50" />

              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={searchCategories[activeCategory].placeholder}
                className="w-full bg-white/10 border border-white/20 rounded-xl py-4 pr-12 pl-4 text-white placeholder-white/40 outline-none focus:border-[#14B8A6] focus:ring-2 focus:ring-[#14B8A6]/20 transition-all text-right"
                dir="rtl"
              />
            </div>

            <button
              className="px-8 py-4 bg-gradient-to-r from-[#0F766E] to-[#14B8A6] text-white font-bold rounded-xl hover:shadow-lg hover:shadow-[#0F766E]/40 transition-all hover:scale-105 active:scale-95 whitespace-nowrap"
            >
              ابدأ الاستكشاف
            </button>
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12 max-w-3xl mx-auto"
        >
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                duration: 0.5,
                delay: 0.6 + i * 0.1,
              }}
              className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-4 text-center hover:bg-white/15 transition-all hover:scale-105 cursor-default"
            >
              <div className="w-10 h-10 mx-auto mb-2 rounded-xl bg-gradient-to-br from-[#0F766E] to-[#14B8A6] flex items-center justify-center">
                <stat.icon className="w-5 h-5 text-white" />
              </div>

              <div className="text-white font-black text-xl leading-none mb-1">
                {stat.value}
              </div>

              <div className="text-white/60 text-xs font-medium">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-white/40 text-xs">
          اكتشف المزيد
        </span>

        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
          }}
          className="w-6 h-10 border-2 border-white/20 rounded-full flex items-start justify-center p-1"
        >
          <div className="w-1.5 h-3 bg-white/40 rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  );
}
