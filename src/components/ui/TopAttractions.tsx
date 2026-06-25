"use client";

import { useState, MouseEvent } from "react";
import { motion } from "framer-motion";
import {
  Star,
  MapPin,
  ArrowLeft,
  Heart,
  Clock,
} from "lucide-react";

const attractions = [
  {
    name: "برج بتروناس",
    location: "كوالالمبور",
    rating: 4.9,
    reviews: 48320,
    price: "مجاني",
    duration: "2-3 ساعات",
    image:
      "https://images.unsplash.com/photo-1506320775314-84c60bff00ff?w=600&h=450&fit=crop&auto=format",
    tag: "الأكثر زيارة",
    tagColor: "bg-[#0F766E]",
  },
  {
    name: "بحيرة باتو كيف",
    location: "سيلانغور",
    rating: 4.7,
    reviews: 32150,
    price: "مجاني",
    duration: "3-4 ساعات",
    image:
      "https://images.unsplash.com/photo-1570533459920-076b827c7b69?w=600&h=450&fit=crop&auto=format",
    tag: "مميز",
    tagColor: "bg-[#F59E0B]",
  },
  {
    name: "مدينة جورج تاون التاريخية",
    location: "بينانغ",
    rating: 4.8,
    reviews: 28900,
    price: "مجاني",
    duration: "نصف يوم",
    image:
      "https://images.unsplash.com/photo-1596051723702-b56e223bfa66?w=600&h=450&fit=crop&auto=format",
    tag: "يونسكو",
    tagColor: "bg-[#8B5CF6]",
  },
  {
    name: "غابة بورنيو الاستوائية",
    location: "صباح",
    rating: 4.9,
    reviews: 19400,
    price: "من 180 RM",
    duration: "يوم كامل",
    image:
      "https://images.unsplash.com/photo-1665988945099-9cd7b622bbc6?w=600&h=450&fit=crop&auto=format",
    tag: "مغامرة",
    tagColor: "bg-[#22C55E]",
  },
  {
    name: "جزر ريدانج",
    location: "تيرنغانو",
    rating: 4.8,
    reviews: 15200,
    price: "من 250 RM",
    duration: "يومان",
    image:
      "https://images.unsplash.com/photo-1578928154540-a5bd2707133e?w=600&h=450&fit=crop&auto=format",
    tag: "غوص",
    tagColor: "bg-[#0EA5E9]",
  },
  {
    name: "برج كوالالمبور",
    location: "كوالالمبور",
    rating: 4.6,
    reviews: 22800,
    price: "من 52 RM",
    duration: "ساعة",
    image:
      "https://images.unsplash.com/photo-1597148543182-830ef7bbb904?w=600&h=450&fit=crop&auto=format",
    tag: "منظر بانورامي",
    tagColor: "bg-[#EC4899]",
  },
];

export default function TopAttractions() {
  const [favorites, setFavorites] = useState<number[]>([]);

  const toggleFavorite = (
    index: number,
    e: MouseEvent<HTMLButtonElement>
  ) => {
    e.stopPropagation();

    setFavorites((prev) =>
      prev.includes(index)
        ? prev.filter((item) => item !== index)
        : [...prev, index]
    );
  };

  return (
    <section className="py-24 bg-white">
      <div className="max-w-[1200px] mx-auto px-6">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="flex items-end justify-between mb-16"
        >
          <div>
            <span className="inline-block px-4 py-1.5 rounded-full bg-[#F59E0B]/10 text-[#F59E0B] text-sm font-semibold mb-4">
              الأعلى تقييماً
            </span>

            <h2 className="text-[#0F172A] text-4xl font-black mb-3">
              أشهر المعالم السياحية
            </h2>

            <p className="text-[#64748B] text-lg max-w-lg">
              اكتشف أبرز الأماكن السياحية الموصى بها من الزوار العرب
            </p>
          </div>

          <button
            onClick={() => console.log("All Attractions")}
            className="hidden md:flex items-center gap-2 px-5 py-2.5 rounded-xl border border-[#0F766E] text-[#0F766E] font-semibold hover:bg-[#0F766E] hover:text-white transition-all text-sm"
          >
            <span>عرض الكل</span>
            <ArrowLeft className="w-4 h-4" />
          </button>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {attractions.map((attr, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: i * 0.1,
              }}
              whileHover={{ y: -6 }}
              className="group bg-white rounded-2xl overflow-hidden border border-[#0F766E]/10 shadow-sm hover:shadow-xl hover:shadow-[#0F766E]/10 transition-all duration-400 cursor-pointer"
              onClick={() => console.log(attr.name)}
            >
              {/* Image */}
              <div className="relative h-52 overflow-hidden">
                <img
                  src={attr.image}
                  alt={attr.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />

                {/* Tag */}
                <span
                  className={`absolute top-3 right-3 px-3 py-1 rounded-lg ${attr.tagColor} text-white text-xs font-bold shadow-lg`}
                >
                  {attr.tag}
                </span>

                {/* Favorite */}
                <button
                  onClick={(e) => toggleFavorite(i, e)}
                  className={`absolute top-3 left-3 w-9 h-9 rounded-xl flex items-center justify-center backdrop-blur-md border transition-all ${
                    favorites.includes(i)
                      ? "bg-red-500 border-red-500 text-white"
                      : "bg-white/20 border-white/30 text-white hover:bg-white/30"
                  }`}
                >
                  <Heart
                    className={`w-4 h-4 ${
                      favorites.includes(i)
                        ? "fill-white"
                        : ""
                    }`}
                  />
                </button>
              </div>

              {/* Content */}
              <div className="p-5">
                <div className="flex items-center gap-1.5 mb-2">
                  <MapPin className="w-3.5 h-3.5 text-[#14B8A6]" />

                  <span className="text-[#14B8A6] text-xs font-semibold">
                    {attr.location}
                  </span>
                </div>

                <h3 className="text-[#0F172A] font-bold text-lg mb-3 leading-tight">
                  {attr.name}
                </h3>

                <div className="flex items-center gap-3 mb-4">
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 text-[#F59E0B] fill-[#F59E0B]" />

                    <span className="text-[#0F172A] font-bold text-sm">
                      {attr.rating}
                    </span>

                    <span className="text-[#94A3B8] text-xs">
                      ({attr.reviews.toLocaleString("ar-EG")})
                    </span>
                  </div>

                  <div className="flex items-center gap-1 text-[#64748B] text-xs">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{attr.duration}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-[#0F766E]/10">
                  <span className="text-[#0F172A] font-black text-base">
                    {attr.price}
                  </span>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      console.log("details");
                    }}
                    className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-[#0F766E] to-[#14B8A6] text-white text-sm font-semibold hover:shadow-lg hover:shadow-[#0F766E]/30 transition-all hover:scale-105 active:scale-95"
                  >
                    <span>التفاصيل</span>
                    <ArrowLeft className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
