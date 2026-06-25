"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Calendar,
  DollarSign,
  Users,
  Sparkles,
  Mountain,
  ShoppingBag,
  Utensils,
  Waves,
  Compass,
} from "lucide-react";

const tripTypes = [
  { label: "عائلية", icon: "👨‍👩‍👧‍👦" },
  { label: "فردي", icon: "🧑" },
  { label: "أصدقاء", icon: "👥" },
  { label: "زوجان", icon: "💑" },
];

const interests = [
  { label: "طبيعة", icon: Mountain },
  { label: "تسوق", icon: ShoppingBag },
  { label: "مطاعم", icon: Utensils },
  { label: "شواطئ", icon: Waves },
  { label: "مغامرات", icon: Compass },
];

const budgets = [
  "اقتصادية (أقل من 1000 USD)",
  "متوسطة (1000 - 3000 USD)",
  "فاخرة (أكثر من 3000 USD)",
];

export default function TripPlanner() {
  const [days, setDays] = useState(5);
  const [budget, setBudget] = useState(1);
  const [tripType, setTripType] = useState(0);
  const [selectedInterests, setSelectedInterests] = useState<number[]>([
    0, 3,
  ]);
  const [planned, setPlanned] = useState(false);

  const toggleInterest = (index: number) => {
    setSelectedInterests((prev) =>
      prev.includes(index)
        ? prev.filter((item) => item !== index)
        : [...prev, index]
    );
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#0F172A] via-[#0B2F38] to-[#0F172A] py-28">
      {/* Background Effects */}
      <div className="absolute top-0 left-0 h-96 w-96 rounded-full bg-[#14B8A6]/10 blur-[140px]" />
      <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-[#0F766E]/10 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-[1200px] px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-16 text-center"
        >
          <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#F59E0B]/20 bg-[#F59E0B]/10 px-5 py-2 text-sm font-bold text-[#F59E0B]">
            <Sparkles className="h-4 w-4" />
            مخطط الرحلات الذكي
          </span>

          <h2 className="mb-5 text-4xl font-black text-white md:text-6xl">
            خطط رحلتك إلى ماليزيا
          </h2>

          <p className="mx-auto max-w-2xl text-lg text-white/60">
            أخبرنا بتفضيلاتك وسنقوم ببناء خطة سياحية متكاملة تناسب ميزانيتك
            واهتماماتك.
          </p>
        </motion.div>

        {/* Main Card */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="rounded-[32px] border border-white/10 bg-white/5 p-6 backdrop-blur-2xl md:p-12"
        >
          {!planned ? (
            <div className="space-y-12">
              {/* Days */}
              <div>
                <div className="mb-5 flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#14B8A6]/15">
                    <Calendar className="h-5 w-5 text-[#14B8A6]" />
                  </div>

                  <h3 className="text-2xl font-bold text-white">
                    عدد أيام الرحلة
                  </h3>
                </div>

                <div className="flex items-center gap-5">
                  <button
                    onClick={() => setDays(Math.max(1, days - 1))}
                    className="h-14 w-14 rounded-2xl border border-white/20 bg-white/10 text-2xl text-white transition hover:bg-white/20"
                  >
                    −
                  </button>

                  <div className="flex-1 text-center">
                    <span
                      className="font-black text-[#14B8A6]"
                      style={{ fontSize: "4rem" }}
                    >
                      {days}
                    </span>

                    <span className="mr-2 text-lg text-white/50">
                      أيام
                    </span>
                  </div>

                  <button
                    onClick={() => setDays(Math.min(30, days + 1))}
                    className="h-14 w-14 rounded-2xl border border-white/20 bg-white/10 text-2xl text-white transition hover:bg-white/20"
                  >
                    +
                  </button>
                </div>

                <div className="mt-5 h-3 overflow-hidden rounded-full bg-white/10">
                  <motion.div
                    animate={{
                      width: `${(days / 30) * 100}%`,
                    }}
                    className="h-full rounded-full bg-gradient-to-r from-[#0F766E] to-[#14B8A6]"
                  />
                </div>
              </div>

              {/* Budget */}
              <div>
                <div className="mb-5 flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F59E0B]/15">
                    <DollarSign className="h-5 w-5 text-[#F59E0B]" />
                  </div>

                  <h3 className="text-2xl font-bold text-white">
                    الميزانية
                  </h3>
                </div>

                <div className="grid gap-4 md:grid-cols-3">
                  {budgets.map((item, index) => (
                    <button
                      key={index}
                      onClick={() => setBudget(index)}
                      className={`rounded-2xl border p-5 text-right transition-all ${
                        budget === index
                          ? "border-[#14B8A6] bg-[#14B8A6]/10 text-[#14B8A6]"
                          : "border-white/10 text-white/60 hover:border-white/30 hover:text-white"
                      }`}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>

              {/* Trip Type */}
              <div>
                <div className="mb-5 flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-500/15">
                    <Users className="h-5 w-5 text-violet-400" />
                  </div>

                  <h3 className="text-2xl font-bold text-white">
                    نوع الرحلة
                  </h3>
                </div>

                <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
                  {tripTypes.map((type, index) => (
                    <button
                      key={index}
                      onClick={() => setTripType(index)}
                      className={`rounded-2xl border p-5 transition-all ${
                        tripType === index
                          ? "border-[#14B8A6] bg-[#14B8A6]/10 text-[#14B8A6]"
                          : "border-white/10 text-white/60 hover:border-white/30"
                      }`}
                    >
                      <div className="mb-2 text-3xl">{type.icon}</div>
                      <div className="font-semibold">{type.label}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Interests */}
              <div>
                <div className="mb-5 flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-green-500/15">
                    <Sparkles className="h-5 w-5 text-green-400" />
                  </div>

                  <h3 className="text-2xl font-bold text-white">
                    الاهتمامات
                  </h3>
                </div>

                <div className="flex flex-wrap gap-3">
                  {interests.map((interest, index) => (
                    <button
                      key={index}
                      onClick={() => toggleInterest(index)}
                      className={`flex items-center gap-2 rounded-xl border px-5 py-3 transition-all ${
                        selectedInterests.includes(index)
                          ? "border-[#14B8A6] bg-[#14B8A6]/10 text-[#14B8A6]"
                          : "border-white/10 text-white/60 hover:border-white/30"
                      }`}
                    >
                      <interest.icon className="h-4 w-4" />
                      {interest.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Generate Button */}
              <motion.button
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setPlanned(true)}
                className="flex w-full items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-[#0F766E] to-[#14B8A6] py-5 text-lg font-black text-white shadow-xl"
              >
                <Sparkles className="h-5 w-5" />
                أنشئ رحلتي الآن
              </motion.button>
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center"
            >
              <div className="mb-6 text-7xl">🎉</div>

              <h3 className="mb-4 text-4xl font-black text-white">
                تم إنشاء رحلتك
              </h3>

              <p className="mb-2 text-white/70">
                {days} أيام • {tripTypes[tripType].label}
              </p>

              <p className="mb-8 text-[#14B8A6]">
                {selectedInterests
                  .map((i) => interests[i].label)
                  .join(" • ")}
              </p>

              <div className="mb-10 grid gap-4 md:grid-cols-3">
                <div className="rounded-2xl border border-white/10 bg-white/5 p-5 text-right">
                  <div className="mb-2 text-sm text-[#14B8A6]">
                    اليوم 1 - 2
                  </div>
                  <div className="text-white">
                    كوالالمبور وبرج بتروناس
                  </div>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/5 p-5 text-right">
                  <div className="mb-2 text-sm text-[#14B8A6]">
                    اليوم 3 - {Math.max(days - 1, 3)}
                  </div>
                  <div className="text-white">
                    لانكاوي والشواطئ
                  </div>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/5 p-5 text-right">
                  <div className="mb-2 text-sm text-[#14B8A6]">
                    اليوم {days}
                  </div>
                  <div className="text-white">
                    التسوق والعودة
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap justify-center gap-4">
                <button
                  onClick={() => setPlanned(false)}
                  className="rounded-xl border border-white/20 px-8 py-3 text-white transition hover:bg-white/10"
                >
                  إعادة التخطيط
                </button>

                <button className="rounded-xl bg-gradient-to-r from-[#0F766E] to-[#14B8A6] px-8 py-3 font-bold text-white">
                  حفظ الرحلة
                </button>
              </div>
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  );
}