"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Star,
  ChevronRight,
  ChevronLeft,
  Quote,
} from "lucide-react";

const reviews = [
  {
    name: "محمد العتيبي",
    city: "الرياض، المملكة العربية السعودية",
    avatar: "م",
    avatarBg: "bg-[#0F766E]",
    rating: 5,
    date: "مارس 2025",
    text: "تجربة لا تُنسى! ماليزيا أجمل مما توقعت. المنصة ساعدتني في تنظيم كل شيء بسهولة من الفنادق للمطاعم والأنشطة. فريق الدعم كان متجاوباً جداً باللغة العربية.",
    trip: "عائلية | 10 أيام | كوالالمبور & لانكاوي",
  },
  {
    name: "نورا الزهراني",
    city: "جدة، المملكة العربية السعودية",
    avatar: "ن",
    avatarBg: "bg-[#8B5CF6]",
    rating: 5,
    date: "فبراير 2025",
    text: "أفضل منصة سياحية عربية لماليزيا! حجزت الفندق والمطاعم والجولات السياحية في مكان واحد. الأسعار ممتازة والتوصيات دقيقة جداً.",
    trip: "أصدقاء | 7 أيام | بينانغ & كوالالمبور",
  },
  {
    name: "خالد المنصوري",
    city: "أبوظبي، الإمارات",
    avatar: "خ",
    avatarBg: "bg-[#F59E0B]",
    rating: 5,
    date: "يناير 2025",
    text: "زيارة ماليزيا كانت حلم قديم تحقق بشكل أفضل مما تخيلت. المنصة وفّرت لي خطة رحلة متكاملة مع مراعاة الميزانية.",
    trip: "زوجان | 12 يوم | صباح & ساراواك",
  },
  {
    name: "ريم الكندي",
    city: "مسقط، عُمان",
    avatar: "ر",
    avatarBg: "bg-[#EC4899]",
    rating: 4,
    date: "ديسمبر 2024",
    text: "رحلة رائعة مع العائلة! الأطفال أحبوا الحدائق الترفيهية في جوهور وبرج بتروناس. سنعود للزيارة مرة أخرى بإذن الله.",
    trip: "عائلية | 8 أيام | جوهور & كوالالمبور",
  },
];

export default function Reviews() {
  const [current, setCurrent] = useState(0);

  const previousReview = () => {
    setCurrent((prev) =>
      prev === 0 ? reviews.length - 1 : prev - 1
    );
  };

  const nextReview = () => {
    setCurrent((prev) =>
      prev === reviews.length - 1 ? 0 : prev + 1
    );
  };

  const review = reviews[current];

  return (
    <section className="py-28 bg-white overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-6">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-20"
        >
          <span className="inline-flex items-center rounded-full bg-[#F59E0B]/10 px-5 py-2 text-sm font-bold text-[#F59E0B] mb-5">
            آراء الزوار
          </span>

          <h2 className="text-4xl md:text-5xl font-black text-[#0F172A] mb-5">
            ماذا يقول مسافرونا؟
          </h2>

          <p className="max-w-2xl mx-auto text-lg text-[#64748B]">
            تجارب حقيقية من مسافرين عرب استخدموا المنصة لاستكشاف ماليزيا.
          </p>
        </motion.div>

        {/* Main Review Card */}
        <div className="relative max-w-5xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -60 }}
              transition={{ duration: 0.4 }}
              className="rounded-[32px] border border-[#0F766E]/10 bg-gradient-to-br from-[#0F766E]/5 to-[#14B8A6]/5 p-8 md:p-12"
            >
              <Quote className="w-14 h-14 text-[#0F766E]/20 mb-6" />

              <div className="flex items-center gap-1 mb-6">
                {[...Array(5)].map((_, index) => (
                  <Star
                    key={index}
                    className={`w-5 h-5 ${
                      index < review.rating
                        ? "text-[#F59E0B] fill-[#F59E0B]"
                        : "text-gray-300"
                    }`}
                  />
                ))}
              </div>

              <p className="text-[#0F172A] text-xl md:text-2xl leading-relaxed font-medium mb-10">
                "{review.text}"
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <div
                  className={`w-16 h-16 rounded-2xl ${review.avatarBg} flex items-center justify-center text-white text-2xl font-black shadow-lg`}
                >
                  {review.avatar}
                </div>

                <div>
                  <h3 className="font-black text-[#0F172A] text-lg">
                    {review.name}
                  </h3>

                  <p className="text-sm text-[#64748B]">
                    {review.city}
                  </p>

                  <p className="text-xs font-semibold text-[#0F766E] mt-1">
                    {review.trip}
                  </p>
                </div>

                <div className="mr-auto text-sm text-[#94A3B8]">
                  {review.date}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex justify-center items-center gap-4 mt-8">
            <button
              onClick={previousReview}
              className="w-12 h-12 rounded-xl border border-[#0F766E]/20 flex items-center justify-center text-[#0F766E] hover:bg-[#0F766E] hover:text-white transition-all"
            >
              <ChevronRight className="w-5 h-5" />
            </button>

            <div className="flex gap-2">
              {reviews.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrent(index)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    index === current
                      ? "w-10 bg-[#0F766E]"
                      : "w-2 bg-[#0F766E]/20"
                  }`}
                />
              ))}
            </div>

            <button
              onClick={nextReview}
              className="w-12 h-12 rounded-xl border border-[#0F766E]/20 flex items-center justify-center text-[#0F766E] hover:bg-[#0F766E] hover:text-white transition-all"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Review Preview Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-14">
          {reviews.map((item, index) => (
            <motion.button
              key={index}
              whileHover={{ y: -4 }}
              onClick={() => setCurrent(index)}
              className={`rounded-2xl border p-4 text-right transition-all ${
                index === current
                  ? "border-[#0F766E] bg-[#0F766E]/5"
                  : "border-[#0F766E]/10 hover:border-[#0F766E]/30"
              }`}
            >
              <div className="flex items-center gap-2 mb-3">
                <div
                  className={`w-8 h-8 rounded-lg ${item.avatarBg} flex items-center justify-center text-white text-sm font-bold`}
                >
                  {item.avatar}
                </div>

                <span className="text-xs font-bold text-[#0F172A] truncate">
                  {item.name}
                </span>
              </div>

              <div className="flex gap-1">
                {[...Array(item.rating)].map((_, starIndex) => (
                  <Star
                    key={starIndex}
                    className="w-3 h-3 text-[#F59E0B] fill-[#F59E0B]"
                  />
                ))}
              </div>
            </motion.button>
          ))}
        </div>

      </div>
    </section>
  );
}