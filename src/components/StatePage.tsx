"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { MapPin, Star, ArrowLeft, Users, Thermometer } from "lucide-react";

const areas = ["بوكيت بينتانغ", "KLCC", "بانغسار", "تشاينا تاون", "مونت كيارا", "بيتالينغ جايا"];

const tabs = ["المعالم", "المطاعم", "الفنادق", "الفعاليات", "التسوق"];

const places = {
  "المعالم": [
    { id: "petronas-towers", name: "برج بتروناس", rating: 4.9, image: "https://images.unsplash.com/photo-1506320775314-84c60bff00ff?w=400&h=280&fit=crop&auto=format", price: "52 RM", type: "معلم" },
    { id: "kl-tower", name: "برج كوالالمبور", rating: 4.7, image: "https://images.unsplash.com/photo-1597148543182-830ef7bbb904?w=400&h=280&fit=crop&auto=format", price: "48 RM", type: "معلم" },
    { id: "klcc-park", name: "حديقة KLCC", rating: 4.8, image: "https://images.unsplash.com/photo-1629925526243-9062fb828146?w=400&h=280&fit=crop&auto=format", price: "مجاني", type: "طبيعة" },
  ],
  "المطاعم": [
    { id: "mamak-house", name: "مطعم ماماك هاوس", rating: 4.8, image: "https://images.unsplash.com/photo-1740707590682-183197bbad93?w=400&h=280&fit=crop&auto=format", price: "20-60 RM", type: "ماليزي شعبي" },
    { id: "al-tarboush", name: "مطعم الطربوش العربي", rating: 4.9, image: "https://images.unsplash.com/photo-1541518763669-27fef04b14ea?w=400&h=280&fit=crop&auto=format", price: "40-90 RM", type: "لبناني فاخر" },
    { id: "italia-villa", name: "مطعم إيتاليا فيلا الإيطالي", rating: 4.9, image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&h=280&fit=crop&auto=format", price: "50-130 RM", type: "إيطالي أصيل" },
  ],
  "الفنادق": [
    { name: "ماندارين أورينتال", rating: 4.9, image: "https://images.unsplash.com/photo-1768913573689-fa59c3c061cc?w=400&h=280&fit=crop&auto=format", price: "من 900 RM", type: "فاخر 5★" },
    { name: "باتو كيف كورت يارد", rating: 4.6, image: "https://images.unsplash.com/photo-1769953719769-0adbaaea50f6?w=400&h=280&fit=crop&auto=format", price: "من 450 RM", type: "4★" },
    { name: "سيتيزن هوتيل", rating: 4.4, image: "https://images.unsplash.com/photo-1578928154540-a5bd2707133e?w=400&h=280&fit=crop&auto=format", price: "من 250 RM", type: "3★" },
  ],
  "الفعاليات": [
    { name: "مهرجان فرهان KL", rating: 4.7, image: "https://images.unsplash.com/photo-1629925526243-9062fb828146?w=400&h=280&fit=crop&auto=format", price: "مجاني", type: "ثقافي" },
    { name: "ماراثون كوالالمبور", rating: 4.5, image: "https://images.unsplash.com/photo-1506320775314-84c60bff00ff?w=400&h=280&fit=crop&auto=format", price: "150 RM", type: "رياضي" },
    { name: "مهرجان الأفلام الدولي", rating: 4.8, image: "https://images.unsplash.com/photo-1597148543182-830ef7bbb904?w=400&h=280&fit=crop&auto=format", price: "من 40 RM", type: "فني" },
  ],
  "التسوق": [
    { name: "باويليون كوالالمبور", rating: 4.8, image: "https://images.unsplash.com/photo-1629925526243-9062fb828146?w=400&h=280&fit=crop&auto=format", price: "مجاني", type: "مول فاخر" },
    { name: "بيترالنج جايا ستي موليا", rating: 4.5, image: "https://images.unsplash.com/photo-1596051723702-b56e223bfa66?w=400&h=280&fit=crop&auto=format", price: "مجاني", type: "مول متوسط" },
    { name: "بوكيت بينتانغ ووك", rating: 4.6, image: "https://images.unsplash.com/photo-1665988945099-9cd7b622bbc6?w=400&h=280&fit=crop&auto=format", price: "مجاني", type: "سوق شعبي" },
  ],
};

export default function StatePage() {
  const [activeTab, setActiveTab] = useState("المعالم");

  const getRouteForTab = (tab: string) => {
    switch (tab) {
      case "المطاعم":
        return "/restaurants";
      case "الفنادق":
        return "/hotels";
      case "الفعاليات":
        return "/activities";
      case "التسوق":
        return "/shopping";
      case "المعالم":
      default:
        return "/attractions";
    }
  };

  return (
    <div className="pt-20 min-h-screen bg-[#F8FAFC]">
      {/* Hero */}
      <div className="relative h-[55vh] overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1748504801753-a93a087110fa?w=1600&h=900&fit=crop&auto=format"
          alt="كوالالمبور"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0F172A]/50 via-transparent to-[#0F172A]/90" />

        <div className="absolute bottom-0 inset-x-0 px-6 pb-8 max-w-[1200px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <Link
              href="/"
              className="flex items-center gap-1 text-white/60 text-sm mb-3 hover:text-white transition-colors w-fit"
            >
              ماليزيا <span className="mx-1">/</span> الولايات
              <ArrowLeft className="w-4 h-4 mr-1" />
            </Link>
            <div className="flex items-start justify-between">
              <div>
                <h1 className="text-white font-black mb-2" style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)" }}>
                  كوالالمبور
                </h1>
                <p className="text-white/70 text-lg">العاصمة النابضة بالحياة | Kuala Lumpur</p>
              </div>
              <div className="flex gap-4 text-center hidden md:flex">
                {[
                  { icon: Thermometer, val: "32°م", label: "الطقس" },
                  { icon: Users, val: "8.5M", label: "سكان" },
                  { icon: Star, val: "4.8", label: "التقييم" },
                ].map((s) => (
                  <div key={s.label} className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl px-5 py-3">
                    <s.icon className="w-5 h-5 text-[#14B8A6] mx-auto mb-1" />
                    <div className="text-white font-black">{s.val}</div>
                    <div className="text-white/50 text-xs">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="max-w-[1200px] mx-auto px-6 py-12">
        {/* About */}
        <div className="bg-white rounded-2xl border border-[#0F766E]/10 p-6 mb-10">
          <h3 className="text-[#0F172A] font-bold text-lg mb-3">عن كوالالمبور</h3>
          <p className="text-[#64748B] leading-relaxed">
            كوالالمبور العاصمة الكوزموبوليتانية لماليزيا، مدينة تجمع بين الحداثة والتراث. يرمز إليها برجا بتروناس الشهيران اللذان ظلّا أطول مبنيين في العالم لعقود. تتميز المدينة بتنوعها الثقافي حيث يعيش الملايو والصينيون والهنود والعرب جنباً إلى جنب في انسجام تام.
          </p>
        </div>

        {/* Popular Areas */}
        <div className="mb-12">
          <h3 className="text-[#0F172A] font-black text-xl mb-5">أشهر المناطق</h3>
          <div className="flex gap-3 flex-wrap">
            {areas.map((area) => (
              <button
                key={area}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl border border-[#0F766E]/20 bg-white text-[#0F172A] text-sm font-semibold hover:bg-[#0F766E] hover:text-white hover:border-[#0F766E] transition-all"
              >
                <MapPin className="w-3.5 h-3.5" />
                {area}
              </button>
            ))}
          </div>
        </div>

        {/* Tabs */}
        <div className="mb-8">
          <div className="flex gap-2 overflow-x-auto pb-1">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-5 py-2.5 rounded-xl text-sm font-bold whitespace-nowrap transition-all ${
                  activeTab === tab
                    ? "bg-[#0F766E] text-white shadow-lg shadow-[#0F766E]/30"
                    : "bg-white text-[#64748B] border border-[#0F766E]/10 hover:text-[#0F766E]"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {(places[activeTab as keyof typeof places] || []).map((place, i) => (
            <Link
              key={i}
              href={
                activeTab === "المطاعم" && "id" in place
                  ? `/restaurants?id=${place.id}`
                  : activeTab === "المعالم" && "id" in place
                  ? `/attractions?id=${place.id}`
                  : getRouteForTab(activeTab)
              }
              className="group block"
            >
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -5 }}
                className="bg-white rounded-2xl overflow-hidden border border-[#0F766E]/10 shadow-sm hover:shadow-xl hover:shadow-[#0F766E]/10 transition-all text-right h-full cursor-pointer"
              >
                <div className="relative h-44 overflow-hidden">
                  <img src={place.image} alt={place.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  <span className="absolute top-3 right-3 px-2.5 py-1 rounded-lg bg-[#0F766E] text-white text-xs font-bold">{place.type}</span>
                </div>
                <div className="p-4">
                  <h4 className="text-[#0F172A] font-bold mb-2">{place.name}</h4>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 text-[#F59E0B] fill-[#F59E0B]" />
                      <span className="text-[#0F172A] font-bold text-sm">{place.rating}</span>
                    </div>
                    <span className="text-[#0F766E] font-black text-sm">{place.price}</span>
                  </div>
                </div>
              </motion.div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
