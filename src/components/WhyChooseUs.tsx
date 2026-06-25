"use client";

import { motion } from "framer-motion";
import {
  BadgeDollarSign,
  Zap,
  Shield,
  HeadphonesIcon,
} from "lucide-react";

const features = [
  {
    icon: BadgeDollarSign,
    title: "أفضل الأسعار",
    desc: "نضمن لك أفضل الأسعار المتاحة في السوق مع إمكانية الحصول على عروض حصرية وخصومات مميزة للمسافرين العرب.",
    color: "from-[#F59E0B] to-[#EF4444]",
    bgColor: "bg-[#F59E0B]/10",
    stat: "وفّر حتى 40%",
  },
  {
    icon: Zap,
    title: "حجوزات فورية",
    desc: "احصل على تأكيد فوري لجميع الحجوزات خلال ثوانٍ مع إشعارات مباشرة وتفاصيل الرحلة كاملة.",
    color: "from-[#0F766E] to-[#14B8A6]",
    bgColor: "bg-[#0F766E]/10",
    stat: "3 ثوانٍ فقط",
  },
  {
    icon: Shield,
    title: "تقييمات موثوقة",
    desc: "جميع التقييمات من زوار حقيقيين تم التحقق منهم لضمان المصداقية والشفافية الكاملة.",
    color: "from-[#8B5CF6] to-[#6366F1]",
    bgColor: "bg-[#8B5CF6]/10",
    stat: "+50,000 تقييم",
  },
  {
    icon: HeadphonesIcon,
    title: "دعم باللغة العربية",
    desc: "فريق دعم عربي متواجد على مدار الساعة لمساعدتك قبل الرحلة وأثناء إقامتك في ماليزيا.",
    color: "from-[#22C55E] to-[#16A34A]",
    bgColor: "bg-[#22C55E]/10",
    stat: "24 / 7",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-28 bg-[#F8FAFC]">
      <div className="max-w-[1200px] mx-auto px-6">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-20"
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-[#0F766E]/10 px-5 py-2 text-sm font-bold text-[#0F766E] mb-5">
            لماذا تختار منصتنا؟
          </span>

          <h2 className="text-4xl md:text-5xl font-black text-[#0F172A] mb-5">
            المنصة الأولى للسياح العرب في ماليزيا
          </h2>

          <p className="max-w-3xl mx-auto text-lg text-[#64748B] leading-relaxed">
            نوفر لك تجربة سياحية متكاملة تشمل التخطيط والحجوزات واكتشاف
            الوجهات السياحية والمطاعم والفنادق والأنشطة في مكان واحد.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: index * 0.15,
              }}
              whileHover={{
                y: -10,
              }}
              className="group relative overflow-hidden rounded-3xl border border-[#0F766E]/10 bg-white p-7 shadow-sm transition-all duration-500 hover:shadow-2xl hover:shadow-[#0F766E]/10"
            >
              {/* Top Glow */}
              <div
                className={`absolute top-0 left-0 h-1 w-full bg-gradient-to-r ${feature.color}`}
              />

              {/* Icon */}
              <div
                className={`mb-6 flex h-16 w-16 items-center justify-center rounded-2xl ${feature.bgColor}`}
              >
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${feature.color} shadow-lg`}
                >
                  <feature.icon className="h-6 w-6 text-white" />
                </div>
              </div>

              {/* Stat */}
              <span
                className={`inline-block rounded-full bg-gradient-to-r ${feature.color} px-3 py-1 text-xs font-bold text-white mb-4`}
              >
                {feature.stat}
              </span>

              {/* Title */}
              <h3 className="mb-3 text-xl font-black text-[#0F172A]">
                {feature.title}
              </h3>

              {/* Description */}
              <p className="text-sm leading-7 text-[#64748B]">
                {feature.desc}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Bottom Stats */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          <div className="rounded-2xl bg-white p-6 text-center shadow-sm border border-[#0F766E]/10">
            <div className="text-3xl font-black text-[#0F766E]">
              +500K
            </div>
            <div className="text-sm text-[#64748B] mt-2">
              زائر سعيد
            </div>
          </div>

          <div className="rounded-2xl bg-white p-6 text-center shadow-sm border border-[#0F766E]/10">
            <div className="text-3xl font-black text-[#14B8A6]">
              +10K
            </div>
            <div className="text-sm text-[#64748B] mt-2">
              وجهة سياحية
            </div>
          </div>

          <div className="rounded-2xl bg-white p-6 text-center shadow-sm border border-[#0F766E]/10">
            <div className="text-3xl font-black text-[#F59E0B]">
              +100
            </div>
            <div className="text-sm text-[#64748B] mt-2">
              مدينة ومنطقة
            </div>
          </div>

          <div className="rounded-2xl bg-white p-6 text-center shadow-sm border border-[#0F766E]/10">
            <div className="text-3xl font-black text-[#8B5CF6]">
              4.9★
            </div>
            <div className="text-sm text-[#64748B] mt-2">
              متوسط التقييم
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}