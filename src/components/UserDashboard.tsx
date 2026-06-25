"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Star, Heart, CreditCard, MessageSquare, Settings, LogOut, Calendar, CheckCircle, Clock, TrendingUp, Plane } from "lucide-react";

const sidebarItems = [
  { icon: TrendingUp, label: "لوحة التحكم", tab: "overview" },
  { icon: Plane, label: "رحلاتي", tab: "trips" },
  { icon: Calendar, label: "الحجوزات", tab: "bookings" },
  { icon: Heart, label: "المفضلة", tab: "favorites" },
  { icon: CreditCard, label: "المدفوعات", tab: "payments" },
  { icon: MessageSquare, label: "مراجعاتي", tab: "reviews" },
  { icon: Settings, label: "الإعدادات", tab: "settings" },
];

const bookings = [
  { name: "ماندارين أورينتال", type: "فندق", date: "15-18 يوليو 2025", status: "مؤكد", price: "2,850 RM", statusColor: "text-[#22C55E] bg-[#22C55E]/10", image: "https://images.unsplash.com/photo-1768913573689-fa59c3c061cc?w=200&h=120&fit=crop&auto=format" },
  { name: "برج بتروناس - الجسر المعلق", type: "معلم سياحي", date: "16 يوليو 2025", status: "مؤكد", price: "104 RM", statusColor: "text-[#22C55E] bg-[#22C55E]/10", image: "https://images.unsplash.com/photo-1506320775314-84c60bff00ff?w=200&h=120&fit=crop&auto=format" },
  { name: "مطعم ماماك هاوس", type: "مطعم", date: "17 يوليو 2025", status: "معلق", price: "120 RM", statusColor: "text-[#F59E0B] bg-[#F59E0B]/10", image: "https://images.unsplash.com/photo-1740707590682-183197bbad93?w=200&h=120&fit=crop&auto=format" },
];

const favorites = [
  { name: "جزر ريدانج", type: "وجهة", rating: 4.8, image: "https://images.unsplash.com/photo-1578928154540-a5bd2707133e?w=200&h=120&fit=crop&auto=format" },
  { name: "لانكاوي", type: "وجهة", rating: 4.9, image: "https://images.unsplash.com/photo-1710584455203-6524da94b857?w=200&h=120&fit=crop&auto=format" },
  { name: "غابة بورنيو", type: "نشاط", rating: 4.9, image: "https://images.unsplash.com/photo-1665988945099-9cd7b622bbc6?w=200&h=120&fit=crop&auto=format" },
];

export default function UserDashboard() {
  const [activeTab, setActiveTab] = useState("overview");

  return (
    <div className="pt-20 min-h-screen bg-[#F8FAFC]">
      <div className="max-w-[1400px] mx-auto px-6 py-8">
        <div className="flex gap-6">
          {/* Sidebar */}
          <div className="w-72 flex-shrink-0 hidden lg:block">
            {/* User Card */}
            <div className="bg-gradient-to-br from-[#0F766E] to-[#0F172A] rounded-2xl p-6 mb-4 text-white">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-14 h-14 rounded-2xl bg-white/20 flex items-center justify-center text-2xl font-black">
                  م
                </div>
                <div>
                  <div className="font-black text-lg">محمد العتيبي</div>
                  <div className="text-white/60 text-sm">عضو مميز ⭐</div>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {[{ v: "3", l: "رحلات" }, { v: "12", l: "حجز" }, { v: "8", l: "مراجعة" }].map((s) => (
                  <div key={s.l} className="text-center bg-white/10 rounded-xl py-2">
                    <div className="font-black text-lg">{s.v}</div>
                    <div className="text-white/50 text-xs">{s.l}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Nav */}
            <div className="bg-white rounded-2xl border border-[#0F766E]/10 overflow-hidden">
              {sidebarItems.map((item) => (
                <button
                  key={item.tab}
                  onClick={() => setActiveTab(item.tab)}
                  className={`w-full flex items-center gap-3 px-5 py-3.5 text-sm font-semibold transition-all text-right ${
                    activeTab === item.tab
                      ? "bg-[#0F766E] text-white"
                      : "text-[#64748B] hover:bg-[#0F766E]/5 hover:text-[#0F766E]"
                  }`}
                >
                  <item.icon className="w-4 h-4" />
                  {item.label}
                </button>
              ))}
              <Link
                href="/"
                className="w-full flex items-center gap-3 px-5 py-3.5 text-sm font-semibold text-red-400 hover:bg-red-50 transition-all border-t border-[#0F766E]/10 text-right"
              >
                <LogOut className="w-4 h-4" />
                تسجيل الخروج
              </Link>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1 min-w-0">
            {/* Overview */}
            {activeTab === "overview" && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                <h1 className="text-[#0F172A] font-black text-2xl mb-6">مرحباً، محمد! 👋</h1>

                {/* Stats */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                  {[
                    { icon: Plane, label: "رحلاتي", value: "3", color: "from-[#0F766E] to-[#14B8A6]" },
                    { icon: Calendar, label: "الحجوزات", value: "12", color: "from-[#8B5CF6] to-[#6366F1]" },
                    { icon: Heart, label: "المفضلة", value: "24", color: "from-[#EC4899] to-[#DB2777]" },
                    { icon: Star, label: "مراجعاتي", value: "8", color: "from-[#F59E0B] to-[#F97316]" },
                  ].map((s, i) => (
                    <div key={i} className="bg-white rounded-2xl border border-[#0F766E]/10 p-5 shadow-sm">
                      <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${s.color} flex items-center justify-center mb-3`}>
                        <s.icon className="w-5 h-5 text-white" />
                      </div>
                      <div className="text-[#0F172A] font-black text-2xl mb-0.5">{s.value}</div>
                      <div className="text-[#64748B] text-sm">{s.label}</div>
                    </div>
                  ))}
                </div>

                {/* Upcoming Trip */}
                <div className="bg-gradient-to-br from-[#0F766E] to-[#0F172A] rounded-2xl p-6 mb-8 text-white">
                  <div className="flex items-center gap-2 mb-3">
                    <Plane className="w-5 h-5 text-[#14B8A6]" />
                    <span className="text-[#14B8A6] font-semibold text-sm">رحلتك القادمة</span>
                  </div>
                  <h3 className="text-white font-black text-xl mb-1">كوالالمبور & لانكاوي</h3>
                  <p className="text-white/60 text-sm mb-4">15-25 يوليو 2025 • 10 أيام</p>
                  <div className="flex gap-3">
                    <div className="bg-white/10 rounded-xl px-4 py-2 text-center">
                      <CheckCircle className="w-4 h-4 text-[#22C55E] mx-auto mb-1" />
                      <span className="text-white text-xs">الفندق محجوز</span>
                    </div>
                    <div className="bg-white/10 rounded-xl px-4 py-2 text-center">
                      <CheckCircle className="w-4 h-4 text-[#22C55E] mx-auto mb-1" />
                      <span className="text-white text-xs">المعالم محجوزة</span>
                    </div>
                    <div className="bg-white/10 rounded-xl px-4 py-2 text-center">
                      <Clock className="w-4 h-4 text-[#F59E0B] mx-auto mb-1" />
                      <span className="text-white text-xs">المطعم معلق</span>
                    </div>
                  </div>
                </div>

                {/* Recent Bookings */}
                <div className="bg-white rounded-2xl border border-[#0F766E]/10 p-6">
                  <h3 className="text-[#0F172A] font-black text-lg mb-4">آخر الحجوزات</h3>
                  <div className="flex flex-col gap-3">
                    {bookings.map((b, i) => (
                      <div key={i} className="flex items-center gap-4 p-3 rounded-xl hover:bg-[#0F766E]/5 transition-all">
                        <img src={b.image} alt={b.name} className="w-14 h-14 rounded-xl object-cover" />
                        <div className="flex-1 min-w-0">
                          <div className="text-[#0F172A] font-bold text-sm truncate">{b.name}</div>
                          <div className="text-[#64748B] text-xs">{b.type} • {b.date}</div>
                        </div>
                        <div className="text-left">
                          <div className="text-[#0F172A] font-bold text-sm">{b.price}</div>
                          <span className={`text-xs font-semibold px-2 py-0.5 rounded-lg ${b.statusColor}`}>{b.status}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {/* Bookings Tab */}
            {activeTab === "bookings" && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                <h1 className="text-[#0F172A] font-black text-2xl mb-6">حجوزاتي</h1>
                <div className="flex flex-col gap-4">
                  {bookings.map((b, i) => (
                    <div key={i} className="bg-white rounded-2xl border border-[#0F766E]/10 overflow-hidden shadow-sm">
                      <div className="flex flex-col md:flex-row">
                        <img src={b.image} alt={b.name} className="w-full md:w-48 h-36 object-cover" />
                        <div className="p-5 flex-1 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                          <div>
                            <span className="text-xs text-[#0F766E] font-bold">{b.type}</span>
                            <h3 className="text-[#0F172A] font-black text-lg">{b.name}</h3>
                            <div className="flex items-center gap-2 text-[#64748B] text-sm mt-1">
                              <Calendar className="w-3.5 h-3.5" />
                              <span>{b.date}</span>
                            </div>
                          </div>
                          <div className="text-left md:text-right">
                            <div className="text-[#0F172A] font-black text-xl mb-2">{b.price}</div>
                            <span className={`text-sm font-bold px-3 py-1 rounded-xl ${b.statusColor}`}>{b.status}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Favorites Tab */}
            {activeTab === "favorites" && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                <h1 className="text-[#0F172A] font-black text-2xl mb-6">المفضلة</h1>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {favorites.map((f, i) => (
                    <div key={i} className="bg-white rounded-2xl border border-[#0F766E]/10 overflow-hidden shadow-sm hover:shadow-lg transition-all">
                      <div className="relative">
                        <img src={f.image} alt={f.name} className="w-full h-44 object-cover" />
                        <button className="absolute top-3 left-3 w-9 h-9 rounded-xl bg-red-500 flex items-center justify-center">
                          <Heart className="w-4 h-4 text-white fill-white" />
                        </button>
                      </div>
                      <div className="p-4">
                        <span className="text-xs text-[#0F766E] font-bold">{f.type}</span>
                        <h3 className="text-[#0F172A] font-bold text-base">{f.name}</h3>
                        <div className="flex items-center gap-1 mt-1">
                          <Star className="w-4 h-4 text-[#F59E0B] fill-[#F59E0B]" />
                          <span className="text-[#0F172A] font-bold text-sm">{f.rating}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Other tabs placeholder */}
            {!["overview", "bookings", "favorites"].includes(activeTab) && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-2xl border border-[#0F766E]/10 p-16 text-center"
              >
                <div className="text-6xl mb-4">🚧</div>
                <h2 className="text-[#0F172A] font-black text-xl mb-2">قريباً!</h2>
                <p className="text-[#64748B]">هذه الصفحة قيد التطوير. ستكون متاحة قريباً.</p>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
