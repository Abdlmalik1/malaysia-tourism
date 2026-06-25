"use client";

import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import {Star,MapPin,Wifi,Car,Utensils,Waves,Heart,Share2,ArrowLeft,Check,
} from "lucide-react";

const rooms = [
  {
    name: "غرفة ديلوكس",
    size: "38م²",
    guests: 2,
    bed: "سرير كبير",
    price: 650,
    image:
      "https://images.unsplash.com/photo-1578928154540-a5bd2707133e?w=600&h=400&fit=crop&auto=format",
  },
  {
    name: "جناح كورنر",
    size: "65م²",
    guests: 3,
    bed: "سرير ملكي",
    price: 950,
    image:
      "https://images.unsplash.com/photo-1769953719769-0adbaaea50f6?w=600&h=400&fit=crop&auto=format",
  },
  {
    name: "جناح رئاسي",
    size: "120م²",
    guests: 4,
    bed: "سريران ملكيان",
    price: 1800,
    image:
      "https://images.unsplash.com/photo-1768913573689-fa59c3c061cc?w=600&h=400&fit=crop&auto=format",
  },
];

const amenities = [
  { icon: Wifi, label: "واي فاي مجاني" },
  { icon: Waves, label: "حمام سباحة" },
  { icon: Utensils, label: "مطعم" },
  { icon: Car, label: "موقف سيارات" },
];

export default function HotelPage() {
  const [liked, setLiked] = useState(false);
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState(2);
  const [selectedRoom, setSelectedRoom] = useState(0);

  const nights =
    checkIn && checkOut
      ? Math.max(
          1,
          Math.round(
            (new Date(checkOut).getTime() -
              new Date(checkIn).getTime()) /
              86400000
          )
        )
      : 3;

  const total = rooms[selectedRoom].price * nights;

  return (
    <div className="pt-20 min-h-screen bg-[#F8FAFC]">
      <div className="max-w-[1200px] mx-auto px-6 py-10">

        <Link
          href="/states"
          className="flex items-center gap-1 text-[#64748B] text-sm mb-6 hover:text-[#0F766E] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          كوالالمبور / الفنادق
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* Main */}
          <div className="lg:col-span-2">

            {/* Gallery */}
            <div className="grid grid-cols-2 gap-3 mb-8">

              <div className="rounded-2xl overflow-hidden row-span-2">
                <img
                  src="https://images.unsplash.com/photo-1768913573689-fa59c3c061cc?w=700&h=600&fit=crop&auto=format"
                  alt="الفندق"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>

              <div className="rounded-2xl overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1769953719769-0adbaaea50f6?w=400&h=280&fit=crop&auto=format"
                  alt="غرفة فندق"
                  className="w-full h-44 object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>

              <div className="rounded-2xl overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1578928154540-a5bd2707133e?w=400&h=280&fit=crop&auto=format"
                  alt="جناح فندقي"
                  className="w-full h-44 object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>

            </div>

        
            {/* Title */}
            <div className="flex items-start justify-between mb-6">
              <div>
                <div className="flex items-center gap-1 mb-2">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 text-[#F59E0B] fill-[#F59E0B]" />)}
                  <span className="text-[#64748B] text-xs mr-1">فندق 5 نجوم</span>
                </div>
                <h1 className="text-[#0F172A] font-black mb-2" style={{ fontSize: "1.8rem" }}>ماندارين أورينتال</h1>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1">
                    <MapPin className="w-4 h-4 text-[#0F766E]" />
                    <span className="text-[#64748B] text-sm">KLCC، كوالالمبور</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 text-[#F59E0B] fill-[#F59E0B]" />
                    <span className="text-[#0F172A] font-bold text-sm">4.9</span>
                    <span className="text-[#94A3B8] text-sm">(8,420 تقييم)</span>
                  </div>
                </div>
              </div>
              <div className="flex gap-2">
                <button onClick={() => setLiked(!liked)} className={`w-10 h-10 rounded-xl border flex items-center justify-center transition-all ${liked ? "bg-red-500 border-red-500 text-white" : "border-[#0F766E]/20 text-[#64748B]"}`}>
                  <Heart className={`w-5 h-5 ${liked ? "fill-white" : ""}`} />
                </button>
                <button className="w-10 h-10 rounded-xl border border-[#0F766E]/20 flex items-center justify-center text-[#64748B]">
                  <Share2 className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Amenities */}
            <div className="flex flex-wrap gap-3 mb-8">
              {amenities.map((a, i) => (
                <div key={i} className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0F766E]/5 border border-[#0F766E]/10 text-[#0F172A] text-sm font-medium">
                  <a.icon className="w-4 h-4 text-[#0F766E]" />
                  {a.label}
                </div>
              ))}
            </div>

            {/* About */}
            <div className="bg-white rounded-2xl border border-[#0F766E]/10 p-6 mb-8">
              <h3 className="text-[#0F172A] font-black text-lg mb-3">عن الفندق</h3>
              <p className="text-[#64748B] leading-relaxed">
                ماندارين أورينتال كوالالمبور أحد أرقى فنادق العالم يقع في قلب منطقة KLCC بمواجهة برجي بتروناس الشامخين. يتميز الفندق بغرفه الفاخرة ومرافقه الاستثنائية والخدمة الشخصية الراقية التي تضعه في مصاف أفضل الفنادق العالمية.
              </p>
            </div>

            {/* Rooms */}
            <div className="mb-8">
              <h3 className="text-[#0F172A] font-black text-xl mb-5">الغرف المتاحة</h3>
              <div className="flex flex-col gap-4">
                {rooms.map((room, i) => (
                  <motion.div
                    key={i}
                    whileHover={{ scale: 1.01 }}
                    onClick={() => setSelectedRoom(i)}
                    className={`bg-white rounded-2xl border-2 overflow-hidden cursor-pointer transition-all ${
                      selectedRoom === i ? "border-[#0F766E] shadow-lg shadow-[#0F766E]/10" : "border-[#0F766E]/10 hover:border-[#0F766E]/30"
                    }`}
                  >
                    <div className="flex flex-col md:flex-row">
                      <div className="w-full md:w-48 h-36 overflow-hidden flex-shrink-0">
                        <img src={room.image} alt={room.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="p-5 flex-1 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <h4 className="text-[#0F172A] font-black text-base">{room.name}</h4>
                            {selectedRoom === i && (
                              <span className="px-2 py-0.5 rounded-lg bg-[#0F766E] text-white text-xs font-bold">محدد</span>
                            )}
                          </div>
                          <div className="flex gap-4 text-sm text-[#64748B]">
                            <span>{room.size}</span>
                            <span>{room.bed}</span>
                            <span>حتى {room.guests} أشخاص</span>
                          </div>
                          <div className="flex gap-2 mt-2 flex-wrap">
                            {["واي فاي", "إفطار", "تلفزيون", "ميني بار"].map((f) => (
                              <span key={f} className="flex items-center gap-1 text-xs text-[#0F766E]">
                                <Check className="w-3 h-3" />{f}
                              </span>
                            ))}
                          </div>
                        </div>
                        <div className="text-left md:text-right">
                          <div className="text-[#0F172A] font-black text-xl">{room.price} <span className="text-sm font-normal text-[#64748B]">RM / ليلة</span></div>
                          <div className="text-[#0F766E] text-sm font-semibold">الدفع لاحقاً</div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Reviews */}
            <div>
              <h3 className="text-[#0F172A] font-black text-xl mb-5">تقييمات النزلاء</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  { name: "طارق العمري", city: "الرياض", rating: 5, text: "فندق استثنائي بكل المقاييس. المنظر على برجي بتروناس لا يُنسى." },
                  { name: "مريم البلوشي", city: "مسقط", rating: 5, text: "خدمة 5 نجوم حقيقية. الإفطار رائع والحمام الساخن في الجاكوزي..." },
                ].map((r, i) => (
                  <div key={i} className="bg-white rounded-2xl border border-[#0F766E]/10 p-5">
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <div className="text-[#0F172A] font-bold">{r.name}</div>
                        <div className="text-[#94A3B8] text-xs">{r.city}</div>
                      </div>
                      <div className="flex gap-0.5">
                        {[...Array(r.rating)].map((_, j) => <Star key={j} className="w-3.5 h-3.5 text-[#F59E0B] fill-[#F59E0B]" />)}
                      </div>
                    </div>
                    <p className="text-[#64748B] text-sm">{r.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Booking Widget */}
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="bg-white rounded-3xl border border-[#0F766E]/15 shadow-xl shadow-[#0F766E]/10 p-6"
              >
                <div className="mb-5">
                  <span className="text-[#64748B] text-sm">تبدأ من</span>
                  <div className="flex items-baseline gap-2">
                    <span className="text-[#0F172A] font-black" style={{ fontSize: "1.8rem" }}>650 RM</span>
                    <span className="text-[#64748B] text-sm">/ ليلة</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 mb-4">
                  <div>
                    <label className="block text-[#0F172A] font-semibold text-xs mb-1.5">تاريخ الوصول</label>
                    <input type="date" value={checkIn} onChange={(e) => setCheckIn(e.target.value)} className="w-full border border-[#0F766E]/20 rounded-xl px-3 py-2.5 text-[#0F172A] text-sm bg-[#F8FAFC] focus:outline-none focus:border-[#0F766E] text-right" />
                  </div>
                  <div>
                    <label className="block text-[#0F172A] font-semibold text-xs mb-1.5">تاريخ المغادرة</label>
                    <input type="date" value={checkOut} onChange={(e) => setCheckOut(e.target.value)} className="w-full border border-[#0F766E]/20 rounded-xl px-3 py-2.5 text-[#0F172A] text-sm bg-[#F8FAFC] focus:outline-none focus:border-[#0F766E] text-right" />
                  </div>
                </div>

                <div className="mb-5">
                  <label className="block text-[#0F172A] font-semibold text-sm mb-2">النزلاء</label>
                  <div className="flex items-center gap-3 border border-[#0F766E]/20 rounded-xl px-4 py-3 bg-[#F8FAFC]">
                    <button onClick={() => setGuests(Math.max(1, guests - 1))} className="w-8 h-8 rounded-lg bg-white border border-[#0F766E]/20 text-[#0F766E] font-bold hover:bg-[#0F766E] hover:text-white transition-all">−</button>
                    <span className="flex-1 text-center text-[#0F172A] font-bold">{guests}</span>
                    <button onClick={() => setGuests(Math.min(rooms[selectedRoom].guests, guests + 1))} className="w-8 h-8 rounded-lg bg-white border border-[#0F766E]/20 text-[#0F766E] font-bold hover:bg-[#0F766E] hover:text-white transition-all">+</button>
                  </div>
                </div>

                <div className="bg-[#0F766E]/5 rounded-xl p-4 mb-5 border border-[#0F766E]/10">
                  <div className="flex justify-between text-sm mb-1.5">
                    <span className="text-[#64748B]">{rooms[selectedRoom].price} RM × {nights} ليالي</span>
                    <span className="text-[#0F172A] font-semibold">{total} RM</span>
                  </div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-[#64748B]">رسوم الخدمة</span>
                    <span className="text-[#0F172A] font-semibold">{Math.round(total * 0.1)} RM</span>
                  </div>
                  <div className="flex justify-between font-black border-t border-[#0F766E]/10 pt-2 mt-2">
                    <span className="text-[#0F172A]">الإجمالي</span>
                    <span className="text-[#0F766E] text-lg">{Math.round(total * 1.1)} RM</span>
                  </div>
                </div>

                <button className="w-full py-4 rounded-2xl bg-gradient-to-r from-[#0F766E] to-[#14B8A6] text-white font-black text-base hover:shadow-xl hover:shadow-[#0F766E]/30 transition-all hover:scale-[1.02] mb-3">
                  احجز الآن
                </button>
                <button className="w-full py-3 rounded-xl border border-[#0F766E]/20 text-[#0F766E] font-semibold text-sm hover:bg-[#0F766E]/5 transition-all">
                  احجز مع الدفع لاحقاً
                </button>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
