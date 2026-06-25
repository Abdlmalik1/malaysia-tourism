"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  Landmark,
  Utensils,
  Hotel,
  Bike,
  Car,
  ShoppingBag,
  ArrowLeft,
} from "lucide-react";

const categories = [
  {
    icon: Landmark,
    label: "المعالم السياحية",
    count: "2,340 مكان",
    bg: "bg-[#0F766E]/5 hover:bg-[#0F766E]/10",
    iconBg: "from-[#0F766E] to-[#14B8A6]",
  },
  {
    icon: Utensils,
    label: "المطاعم",
    count: "3,890 مطعم",
    bg: "bg-[#F59E0B]/5 hover:bg-[#F59E0B]/10",
    iconBg: "from-[#F59E0B] to-[#F97316]",
  },
  {
    icon: Hotel,
    label: "الفنادق",
    count: "1,250 فندق",
    bg: "bg-[#8B5CF6]/5 hover:bg-[#8B5CF6]/10",
    iconBg: "from-[#8B5CF6] to-[#6366F1]",
  },
  {
    icon: Bike,
    label: "الأنشطة",
    count: "890 نشاط",
    bg: "bg-[#22C55E]/5 hover:bg-[#22C55E]/10",
    iconBg: "from-[#22C55E] to-[#16A34A]",
  },
  {
    icon: Car,
    label: "المواصلات",
    count: "450 خدمة",
    bg: "bg-[#0EA5E9]/5 hover:bg-[#0EA5E9]/10",
    iconBg: "from-[#0EA5E9] to-[#0284C7]",
  },
  {
    icon: ShoppingBag,
    label: "التسوق",
    count: "680 مركز",
    bg: "bg-[#EC4899]/5 hover:bg-[#EC4899]/10",
    iconBg: "from-[#EC4899] to-[#DB2777]",
  },
];

export default function CategoriesSection() {
  const getCategoryRoute = (label: string) => {
    switch (label) {
      case "المعالم السياحية":
        return "/attractions";
      case "المطاعم":
        return "/restaurants";
      case "الفنادق":
        return "/hotels";
      case "الأنشطة":
        return "/activities";
      case "المواصلات":
        return "/explore";
      case "التسوق":
        return "/attractions";
      default:
        return "/explore";
    }
  };

  return (
    <section className="py-24 bg-white">
      <div className="max-w-[1200px] mx-auto px-6">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#0F766E]/10 text-[#0F766E] text-sm font-semibold mb-4">
            استكشف ماليزيا
          </span>

          <h2 className="text-[#0F172A] text-4xl font-black mb-4">
            تصفح حسب الفئة
          </h2>

          <p className="text-[#64748B] text-lg max-w-xl mx-auto">
            اكتشف كل ما تحتاجه في رحلتك إلى ماليزيا من مكان واحد
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map((cat, i) => (
            <Link
              key={i}
              href={getCategoryRoute(cat.label)}
              className="block"
            >
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ y: -8, scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                className={`group relative flex flex-col items-center gap-4 p-6 rounded-2xl border border-[#0F766E]/10 ${cat.bg} transition-all duration-300 shadow-sm hover:shadow-xl hover:shadow-[#0F766E]/10 text-center cursor-pointer`}
              >
                <div
                  className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${cat.iconBg} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}
                >
                  <cat.icon className="w-8 h-8 text-white" />
                </div>

                <div>
                  <div className="text-[#0F172A] font-bold text-sm leading-tight mb-1">
                    {cat.label}
                  </div>

                  <div className="text-[#64748B] text-xs">
                    {cat.count}
                  </div>
                </div>

                <motion.div
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  className="absolute bottom-3 left-1/2 -translate-x-1/2"
                >
                  <ArrowLeft className="w-4 h-4 text-[#0F766E]" />
                </motion.div>
              </motion.div>
            </Link>
          ))}
        </div>

      </div>
    </section>
  );
}
