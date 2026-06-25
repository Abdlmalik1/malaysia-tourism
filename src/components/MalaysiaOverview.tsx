"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Sun, DollarSign, Globe, Shield, Calendar, MapPin, Plane, Train, ArrowRight } from "lucide-react";

const infoCards = [
  { icon: Sun, label: "الطقس", value: "26-35°م", sub: "استوائي على مدار السنة", color: "text-[#F59E0B]", bg: "bg-[#F59E0B]/10" },
  { icon: DollarSign, label: "العملة", value: "الرينغيت (RM)", sub: "1 USD ≈ 4.7 RM", color: "text-[#22C55E]", bg: "bg-[#22C55E]/10" },
  { icon: Globe, label: "اللغة", value: "الملايوية", sub: "الإنجليزية شائعة جداً", color: "text-[#0F766E]", bg: "bg-[#0F766E]/10" },
  { icon: Shield, label: "الأمان", value: "آمن جداً", sub: "مؤشر جودة حياة مرتفع", color: "text-[#8B5CF6]", bg: "bg-[#8B5CF6]/10" },
  { icon: Calendar, label: "أفضل وقت", value: "مارس - أكتوبر", sub: "الجانب الغربي للزيارة", color: "text-[#EC4899]", bg: "bg-[#EC4899]/10" },
  { icon: Plane, label: "التأشيرة", value: "مجانية 90 يوم", sub: "للجوازات العربية الكثير", color: "text-[#0EA5E9]", bg: "bg-[#0EA5E9]/10" },
];

const states = [
  { name: "كوالالمبور", places: 1240, image: "https://images.unsplash.com/photo-1629925526243-9062fb828146?w=400&h=280&fit=crop&auto=format" },
  { name: "لانكاوي", places: 320, image: "https://images.unsplash.com/photo-1710584455203-6524da94b857?w=400&h=280&fit=crop&auto=format" },
  { name: "بينانغ", places: 580, image: "https://images.unsplash.com/photo-1596051723702-b56e223bfa66?w=400&h=280&fit=crop&auto=format" },
  { name: "جوهور", places: 410, image: "https://images.unsplash.com/photo-1506320775314-84c60bff00ff?w=400&h=280&fit=crop&auto=format" },
  { name: "صباح", places: 350, image: "https://images.unsplash.com/photo-1665988945099-9cd7b622bbc6?w=400&h=280&fit=crop&auto=format" },
  { name: "ساراواك", places: 280, image: "https://images.unsplash.com/photo-1570533459920-076b827c7b69?w=400&h=280&fit=crop&auto=format" },
];

export default function MalaysiaOverview() {
  return (
    <div className="pt-20 min-h-screen bg-[#F8FAFC]">
      {/* Hero */}
      <div className="relative h-[50vh] overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1597148543182-830ef7bbb904?w=1600&h=800&fit=crop&auto=format"
          alt="ماليزيا"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0F172A]/60 via-[#0F172A]/40 to-[#0F172A]/80" />
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-white/10 text-white text-sm font-semibold mb-4">
              دليل السائح العربي
            </span>
            <h1 className="text-white font-black mb-3" style={{ fontSize: "clamp(2rem, 5vw, 4rem)" }}>
              كل ما تحتاج معرفته عن ماليزيا
            </h1>
            <p className="text-white/70 text-lg">دليل شامل للسياح العرب قبل السفر إلى ماليزيا</p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-[1200px] mx-auto px-6 py-16">
        {/* Info Cards */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-20"
        >
          {infoCards.map((card, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              className="bg-white rounded-2xl p-5 border border-[#0F766E]/10 shadow-sm hover:shadow-lg transition-all text-center"
            >
              <div className={`w-12 h-12 mx-auto rounded-xl ${card.bg} flex items-center justify-center mb-3`}>
                <card.icon className={`w-6 h-6 ${card.color}`} />
              </div>
              <div className="text-[#64748B] text-xs mb-1">{card.label}</div>
              <div className="text-[#0F172A] font-black text-sm mb-1">{card.value}</div>
              <div className="text-[#94A3B8] text-xs leading-tight">{card.sub}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* About */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-[#0F766E]/10 text-[#0F766E] text-sm font-semibold mb-5">
              نبذة عن ماليزيا
            </span>
            <h2 className="text-[#0F172A] mb-5 text-3xl font-black">جوهرة جنوب شرق آسيا</h2>
            <p className="text-[#64748B] text-base leading-relaxed mb-5">
              ماليزيا دولة متعددة الثقافات تجمع بين الحداثة والتراث العريق. تتميز بتنوعها الاستثنائي من الغابات الاستوائية المطيرة إلى الشواطئ الساحرة وأبراج العاصمة الشاهقة.
            </p>
            <p className="text-[#64748B] text-base leading-relaxed mb-8">
              تُعدّ ماليزيا من أفضل الوجهات السياحية العربية لأسبابٍ عديدة: توافر المطاعم الحلال، وتسامح المجتمع، وسهولة التنقل، وأسعار معقولة مقارنةً بمستوى الخدمات.
            </p>
            <div className="flex flex-wrap gap-3">
              {["حلال فريندلي", "مسلمون 60%", "بدون تأشيرة لكثيرين", "توقيت قريب من الخليج"].map((t) => (
                <span key={t} className="px-4 py-2 rounded-xl bg-[#0F766E]/10 text-[#0F766E] text-sm font-semibold">
                  {t}
                </span>
              ))}
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rounded-2xl overflow-hidden shadow-2xl"
          >
            <img
              src="https://images.unsplash.com/photo-1770966485209-e20d97337f1a?w=700&h=500&fit=crop&auto=format"
              alt="الطعام الماليزي"
              className="w-full h-80 object-cover"
            />
          </motion.div>
        </div>

        {/* Transportation */}
        <div className="bg-white rounded-3xl border border-[#0F766E]/10 p-8 mb-20">
          <h3 className="text-[#0F172A] font-black text-xl mb-6 flex items-center gap-2">
            <Train className="w-6 h-6 text-[#0F766E]" />
            المواصلات في ماليزيا
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { type: "قطار MRT/LRT", desc: "أسرع وسيلة للتنقل في كوالالمبور، شبكة واسعة تغطي معظم مناطق المدينة", price: "من 1.2 RM" },
              { type: "Grab (أوبر محلي)", desc: "التطبيق الأشهر في جنوب شرق آسيا، متاح بجميع المدن، موثوق وآمن", price: "من 8 RM" },
              { type: "الحافلات السياحية", desc: "خيار اقتصادي ممتاز للتنقل بين المدن، رحلات مريحة ومنظمة", price: "من 20 RM" },
            ].map((t, i) => (
              <div key={i} className="bg-[#F8FAFC] rounded-2xl p-5 border border-[#0F766E]/10">
                <h4 className="text-[#0F172A] font-bold mb-2">{t.type}</h4>
                <p className="text-[#64748B] text-sm leading-relaxed mb-3">{t.desc}</p>
                <span className="text-[#0F766E] font-black text-sm">{t.price}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Explore by State */}
        <div>
          <div className="flex items-end justify-between mb-8">
            <div>
              <span className="inline-block px-4 py-1.5 rounded-full bg-[#0F766E]/10 text-[#0F766E] text-sm font-semibold mb-3">
                استكشف حسب الولاية
              </span>
              <h2 className="text-[#0F172A] text-2xl font-black">الولايات الماليزية</h2>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-5">
            {states.map((s, i) => (
              <Link
                key={i}
                href={s.name === "كوالالمبور" ? "/states" : "#"}
                className="group block"
              >
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ y: -6 }}
                  className="group relative overflow-hidden rounded-2xl shadow-md hover:shadow-xl transition-all h-[200px] cursor-pointer"
                >
                  <img src={s.image} alt={s.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/80 to-transparent" />
                  <div className="absolute bottom-0 inset-x-0 p-4 text-right">
                    <h3 className="text-white font-black text-lg">{s.name}</h3>
                    <div className="flex items-center justify-between mt-1">
                      <span className="flex items-center gap-1 text-white/80 text-xs font-semibold group-hover:bg-[#0F766E] px-2 py-1 rounded-lg transition-colors bg-white/10">
                        استكشف <ArrowRight className="w-3 h-3 rotate-180" />
                      </span>
                      <span className="text-white/60 text-xs">{s.places} وجهة</span>
                    </div>
                  </div>
                </motion.div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
