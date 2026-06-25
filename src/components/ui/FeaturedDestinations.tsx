"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { MapPin, ArrowLeft } from "lucide-react";

const destinations = [
  {
    name: "كوالالمبور",
    nameEn: "Kuala Lumpur",
    desc: "العاصمة النابضة بالحياة وبرج بتروناس الشامخ",
    places: "1,240 وجهة",
    image:
      "https://images.unsplash.com/photo-1629925526243-9062fb828146?w=800&h=600&fit=crop&auto=format",
  },
  {
    name: "لانكاوي",
    nameEn: "Langkawi",
    desc: "جزيرة الشعاب المرجانية والشواطئ الفيروزية",
    places: "320 وجهة",
    image:
      "https://images.unsplash.com/photo-1710584455203-6524da94b857?w=800&h=600&fit=crop&auto=format",
  },
  {
    name: "بينانغ",
    nameEn: "Penang",
    desc: "مدينة التراث والفن الشهيرة عالمياً",
    places: "580 وجهة",
    image:
      "https://images.unsplash.com/photo-1596051723702-b56e223bfa66?w=800&h=600&fit=crop&auto=format",
  },
  {
    name: "جوهور باهرو",
    nameEn: "Johor Bahru",
    desc: "بوابة ماليزيا الجنوبية وملاهي العائلات",
    places: "410 وجهة",
    image:
      "https://images.unsplash.com/photo-1472017053394-b29fded587cd?w=800&h=600&fit=crop&auto=format",
  },
  {
    name: "ملقا",
    nameEn: "Malacca",
    desc: "مدينة التاريخ والتراث العالمي لليونسكو",
    places: "290 وجهة",
    image:
      "https://images.unsplash.com/photo-1579962738895-c26093956e8b?w=800&h=600&fit=crop&auto=format",
  },
  {
    name: "صباح",
    nameEn: "Sabah",
    desc: "قلب غابات بورنيو وجبل كينابالو",
    places: "350 وجهة",
    image:
      "https://images.unsplash.com/photo-1665988945099-9cd7b622bbc6?w=800&h=600&fit=crop&auto=format",
  },
];

export default function FeaturedDestinations() {
  return (
    <section className="py-24 bg-[#F8FAFC]">
      <div className="max-w-[1200px] mx-auto px-6">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="flex items-end justify-between mb-16"
        >
          <div>
            <span className="inline-block px-4 py-1.5 rounded-full bg-[#0F766E]/10 text-[#0F766E] text-sm font-semibold mb-4">
              الوجهات المميزة
            </span>

            <h2 className="text-[#0F172A] text-4xl font-black mb-3">
              أشهر الوجهات السياحية
            </h2>

            <p className="text-[#64748B] text-lg max-w-lg">
              اختر وجهتك المثالية من أجمل المدن الماليزية
            </p>
          </div>

          <Link
            href="/states"
            className="hidden md:flex items-center gap-2 px-5 py-2.5 rounded-xl border border-[#0F766E] text-[#0F766E] font-semibold hover:bg-[#0F766E] hover:text-white transition-all text-sm"
          >
            <span>عرض الكل</span>
            <ArrowLeft className="w-4 h-4" />
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {destinations.map((dest, i) => (
            <Link
              key={i}
              href={dest.name === "كوالالمبور" ? "/states" : "#"}
              className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl hover:shadow-[#0F766E]/15 transition-all duration-400 text-right block"
              style={{ minHeight: i === 0 ? "380px" : "280px" }}
            >
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                whileHover={{ y: -6 }}
                className="w-full h-full absolute inset-0"
              >
                <img
                  src={dest.image}
                  alt={dest.name}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/90 via-[#0F172A]/30 to-transparent" />

                <div className="absolute bottom-0 inset-x-0 p-6">
                  <div className="flex items-center gap-2 mb-2">
                    <MapPin className="w-4 h-4 text-[#14B8A6]" />

                    <span className="text-[#14B8A6] text-xs font-semibold uppercase tracking-wide">
                      {dest.nameEn}
                    </span>
                  </div>

                  <h3 className="text-white font-black text-2xl mb-1">
                    {dest.name}
                  </h3>

                  <p className="text-white/70 text-sm mb-3 leading-relaxed">
                    {dest.desc}
                  </p>

                  <div className="flex items-center justify-between">
                    <span className="text-white/50 text-xs">
                      {dest.places}
                    </span>

                    <span className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white/10 backdrop-blur-sm border border-white/20 text-white text-xs font-semibold group-hover:bg-[#0F766E] transition-colors">
                      استكشف
                      <ArrowLeft className="w-3 h-3" />
                    </span>
                  </div>
                </div>
              </motion.div>
            </Link>
          ))}
        </div>

      </div>
    </section>
  );
}

