"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Star, MapPin, Clock, Heart, Share2, ChevronLeft, ChevronRight, Wifi, Accessibility, Camera, Coffee, ArrowLeft, Search, Filter } from "lucide-react";

interface Review {
  name: string;
  city: string;
  rating: number;
  text: string;
  avatar: string;
  bg: string;
}

interface Attraction {
  id: string;
  name: string;
  rating: number;
  reviewsCount: number;
  location: string;
  price: string;
  priceVal: number;
  type: string;
  description: string;
  description2?: string;
  hours: string;
  photography: string;
  facilities: string;
  services: { icon: any; label: string }[];
  images: string[];
  reviews: Review[];
}

const attractionsData: Attraction[] = [
  {
    id: "petronas-towers",
    name: "برج بتروناس المزدوج",
    rating: 4.9,
    reviewsCount: 48320,
    location: "KLCC، كوالالمبور",
    price: "52 RM",
    priceVal: 52,
    type: "معلم سياحي",
    description: "برج بتروناس هو ناطحة سحاب مزدوجة تقع في كوالالمبور، ماليزيا. كان أطول مبنى في العالم من عام 1998 حتى 2004. يتكون من 88 طابقاً ويبلغ ارتفاعه 452 متراً. يُعدّ رمزاً لكوالالمبور ومن أبرز معالم القرن العشرين.",
    description2: "يمكن للزوار دخول الجسر المعلق في الطابق 41 والمنصة الزجاجية في الطابق 86. كما تضم المنطقة المحيطة سوراء تسوق باويليون وحديقة KLCC الجميلة. الدخول مجاني للحديقة وللبرج خارجياً.",
    hours: "9ص - 9م (إثنين مغلق)",
    photography: "مسموح بالصور",
    facilities: "كافيه + متجر تذكارات",
    services: [
      { icon: Wifi, label: "واي فاي مجاني" },
      { icon: Accessibility, label: "إمكانية الوصول" },
      { icon: Camera, label: "توجيه سياحي" },
      { icon: Coffee, label: "مطاعم قريبة" }
    ],
    images: [
      "https://images.unsplash.com/photo-1506320775314-84c60bff00ff?w=900&h=600&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1748504801753-a93a087110fa?w=900&h=600&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1629925526243-9062fb828146?w=900&h=600&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1597148543182-830ef7bbb904?w=900&h=600&fit=crop&auto=format",
    ],
    reviews: [
      { name: "أحمد السعيد", city: "دبي", rating: 5, text: "تجربة لا تُنسى! المنظر من الجسر المعلق بين البرجين رائع جداً. يُنصح بالحجز مسبقاً.", avatar: "أ", bg: "bg-[#0F766E]" },
      { name: "فاطمة المطيري", city: "الكويت", rating: 5, text: "أجمل من الصور! الإضاءة الليلية ساحرة. الدخول المجاني إلى الحديقة الجميلة.", avatar: "ف", bg: "bg-[#8B5CF6]" },
      { name: "عمر الرشيدي", city: "عُمان", rating: 4, text: "مكان رائع لكن الطوابير طويلة. أنصح بزيارة الجسر المعلق في الصباح الباكر.", avatar: "ع", bg: "bg-[#F59E0B]" },
    ]
  },
  {
    id: "kl-tower",
    name: "برج كوالالمبور",
    rating: 4.7,
    reviewsCount: 15420,
    location: "وسط المدينة، كوالالمبور",
    price: "48 RM",
    priceVal: 48,
    type: "معلم سياحي",
    description: "برج كوالالمبور هو برج اتصالات يقع في كوالالمبور، ويبلغ ارتفاعه 421 متراً، مما يجعله سابع أطول برج اتصالات في العالم. يتميز بإطلالته البانورامية الخلابة بزاوية 360 درجة ومطعمه الدوار في الأعلى.",
    description2: "يضم البرج العديد من الأنشطة الترفيهية مثل سكاي دك المفتوح وسكاي بوكس الزجاجي المعلق في الهواء، بالإضافة إلى حديقة حيوانات مصغرة ومحمية طبيعية غابات بوكيت ناناس المحيطة به.",
    hours: "9ص - 10م يومياً",
    photography: "مسموح بالصور",
    facilities: "مطعم دور + مرصد فلكي",
    services: [
      { icon: Wifi, label: "واي فاي مجاني" },
      { icon: Accessibility, label: "إمكانية الوصول" },
      { icon: Camera, label: "منصة زجاجية" },
      { icon: Coffee, label: "مطعم دوار" }
    ],
    images: [
      "https://images.unsplash.com/photo-1597148543182-830ef7bbb904?w=900&h=600&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1506320775314-84c60bff00ff?w=900&h=600&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1629925526243-9062fb828146?w=900&h=600&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1748504801753-a93a087110fa?w=900&h=600&fit=crop&auto=format"
    ],
    reviews: [
      { name: "فراس العتيبي", city: "الرياض", rating: 5, text: "المنظر من الأعلى لا يصدق! منصة المشاهدة المفتوحة تستحق التجربة وسكاي بوكس مرعب وممتع.", avatar: "ف", bg: "bg-[#0F766E]" },
      { name: "لمياء الحربي", city: "جدة", rating: 4, text: "المطعم الدوار ممتاز وتجربة رائعة لتناول العشاء والمدينة تحتك تضيء بالكامل. الأسعار مرتفعة قليلاً.", avatar: "ل", bg: "bg-[#8B5CF6]" }
    ]
  },
  {
    id: "klcc-park",
    name: "حديقة KLCC العامة",
    rating: 4.8,
    reviewsCount: 22890,
    location: "KLCC، كوالالمبور",
    price: "مجاني",
    priceVal: 0,
    type: "طبيعة وهدوء",
    description: "حديقة KLCC هي ملاذ أخضر واسع يمتد على مساحة 50 فداناً ويقع عند قاعدة برجي بتروناس التوأم. صممها المعماري البرازيلي الشهير روبرتو بورلي ماركس لتوفير مساحة استرخاء حضرية ومساحات خضراء طبيعية مذهلة.",
    description2: "تتميز الحديقة بوجود بحيرة سيمفونيا الاصطناعية التي تقدم عروض نوافير مائية راقصة ومضيئة بالليزر يومياً، بالإضافة إلى مسار مخصص للجري، ألعاب مائية للأطفال، وجسر للمشاهدة.",
    hours: "7ص - 10م يومياً",
    photography: "مسموح بالصور",
    facilities: "ألعاب أطفال + مسار جري + نوافير",
    services: [
      { icon: Accessibility, label: "إمكانية الوصول" },
      { icon: Camera, label: "أماكن تصوير مذهلة" },
      { icon: Coffee, label: "عروض ليلية مجانية" },
      { icon: Wifi, label: "مقاعد استراحة" }
    ],
    images: [
      "https://images.unsplash.com/photo-1629925526243-9062fb828146?w=900&h=600&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1748504801753-a93a087110fa?w=900&h=600&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1506320775314-84c60bff00ff?w=900&h=600&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1597148543182-830ef7bbb904?w=900&h=600&fit=crop&auto=format"
    ],
    reviews: [
      { name: "عبدالرحمن البقمي", city: "الدمام", rating: 5, text: "عرض النوافير الراقصة بالليل في غاية الجمال. الحديقة نظيفة ومناسبة جداً للعائلات والأطفال.", avatar: "ع", bg: "bg-[#0F766E]" },
      { name: "نورة السديري", city: "المنامة", rating: 5, text: "المكان المفضل لالتقاط صور ممتازة لبرجي بتروناس كاملين. زيارتها بالليل والنهار خيار رائع.", avatar: "ن", bg: "bg-[#8B5CF6]" }
    ]
  }
];

export default function AttractionDetail() {
  const searchParams = useSearchParams();
  const [selectedAttraction, setSelectedAttraction] = useState<Attraction | null>(null);
  const [currentImg, setCurrentImg] = useState<number>(0);
  const [liked, setLiked] = useState<boolean>(false);
  const [selectedDate, setSelectedDate] = useState<string>("");
  const [guests, setGuests] = useState<number>(2);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [activeCategory, setActiveCategory] = useState<string>("الكل");

  useEffect(() => {
    const id = searchParams.get("id");
    if (id) {
      const attr = attractionsData.find((a) => a.id === id);
      if (attr) {
        setSelectedAttraction(attr);
        setCurrentImg(0);
        setLiked(false);
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    }
  }, [searchParams]);

  const handleSelectAttraction = (attr: Attraction) => {
    setSelectedAttraction(attr);
    setCurrentImg(0);
    setLiked(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleBackToList = () => {
    setSelectedAttraction(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const categories = ["الكل", "معلم سياحي", "طبيعة وهدوء"];

  const filteredAttractions = attractionsData.filter((attr) => {
    const matchesCategory = activeCategory === "الكل" || attr.type === activeCategory;
    const matchesSearch = attr.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          attr.location.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="pt-20 min-h-screen bg-[#F8FAFC]">
      <AnimatePresence mode="wait">
        {!selectedAttraction ? (
          /* ========================================================================= */
          /* 1. ATTRACTIONS LISTING VIEW                                               */
          /* ========================================================================= */
          <motion.div
            key="list"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.4 }}
            className="max-w-[1200px] mx-auto px-6 py-10"
          >
            {/* Header */}
            <div className="mb-8">
              <Link
                href="/states"
                className="flex items-center gap-1 text-[#64748B] text-sm mb-4 hover:text-[#0F766E] transition-colors w-fit"
              >
                <ArrowLeft className="w-4 h-4 mr-1" />
                كوالالمبور / الولايات
              </Link>
              <h1 className="text-[#0F172A] font-black text-3xl md:text-4xl mb-3">أشهر المعالم السياحية</h1>
              <p className="text-[#64748B] text-base md:text-lg">استكشف الوجهات والأنشطة الأكثر شعبية في العاصمة كوالالمبور</p>
            </div>

            {/* Search Bar */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8 bg-white p-4 rounded-2xl border border-[#0F766E]/10 shadow-sm">
              <div className="relative md:col-span-3">
                <Search className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#94A3B8]" />
                <input
                  type="text"
                  placeholder="ابحث عن معلم أو وجهة سياحية..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-4 pr-12 py-3.5 bg-[#F8FAFC] border border-[#0F766E]/10 focus:border-[#0F766E] rounded-xl text-[#0F172A] text-sm focus:outline-none text-right"
                />
              </div>
              <div className="flex gap-2">
                <button className="flex-1 flex items-center justify-center gap-2 border border-[#0F766E]/20 hover:border-[#0F766E]/50 text-[#0F766E] font-semibold text-sm rounded-xl py-3.5 bg-white transition-all">
                  <Filter className="w-4 h-4" />
                  <span>تصفية المعالم</span>
                </button>
              </div>
            </div>

            {/* Category Tabs */}
            <div className="mb-8 flex gap-2 overflow-x-auto pb-1">
              {categories.map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveCategory(tab)}
                  className={`px-6 py-3 rounded-xl text-sm font-bold whitespace-nowrap transition-all ${
                    activeCategory === tab
                      ? "bg-[#0F766E] text-white shadow-lg shadow-[#0F766E]/20"
                      : "bg-white text-[#64748B] border border-[#0F766E]/10 hover:text-[#0F766E] hover:border-[#0F766E]/30"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* Grid */}
            {filteredAttractions.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredAttractions.map((attr, i) => (
                  <motion.div
                    key={attr.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    whileHover={{ y: -5 }}
                    onClick={() => handleSelectAttraction(attr)}
                    className="group bg-white rounded-2xl overflow-hidden border border-[#0F766E]/10 shadow-sm hover:shadow-xl hover:shadow-[#0F766E]/10 transition-all text-right cursor-pointer flex flex-col h-full"
                  >
                    <div className="relative h-48 overflow-hidden flex-shrink-0">
                      <img
                        src={attr.images[0]}
                        alt={attr.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/55 to-transparent" />
                      <span className="absolute top-3 right-3 px-2.5 py-1 rounded-lg bg-[#0F766E] text-white text-xs font-bold shadow-md">
                        {attr.type}
                      </span>
                      <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-sm rounded-lg px-2 py-1 flex items-center gap-1 shadow-md">
                        <Star className="w-3.5 h-3.5 text-[#F59E0B] fill-[#F59E0B]" />
                        <span className="text-[#0F172A] font-bold text-xs">{attr.rating}</span>
                      </div>
                    </div>

                    <div className="p-5 flex-grow flex flex-col justify-between">
                      <div>
                        <h3 className="text-[#0F172A] font-black text-lg mb-2 group-hover:text-[#0F766E] transition-colors">{attr.name}</h3>
                        <p className="text-[#64748B] text-xs leading-relaxed mb-4 line-clamp-2">{attr.description}</p>
                      </div>

                      <div className="border-t border-[#0F766E]/5 pt-4 mt-auto">
                        <div className="flex items-center gap-1 text-[#64748B] text-xs mb-2">
                          <MapPin className="w-3.5 h-3.5 text-[#0F766E] flex-shrink-0" />
                          <span className="truncate">{attr.location}</span>
                        </div>
                        <div className="flex items-center justify-between mt-3">
                          <span className="text-[#0F766E] font-black text-sm">{attr.price}</span>
                          <span className="text-xs font-bold text-[#0F766E] group-hover:underline flex items-center gap-0.5">
                            عرض التفاصيل
                            <ArrowLeft className="w-3.5 h-3.5 -rotate-180" />
                          </span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-2xl border border-[#0F766E]/10 p-12 text-center">
                <MapPin className="w-12 h-12 text-[#94A3B8] mx-auto mb-4" />
                <h3 className="text-[#0F172A] font-bold text-lg mb-2">لم نجد أي معالم مطابقة</h3>
                <p className="text-[#64748B]">جرب البحث بكلمة مختلفة أو استكشف تصنيف آخر.</p>
              </div>
            )}
          </motion.div>
        ) : (
          /* ========================================================================= */
          /* 2. ATTRACTION DETAIL VIEW                                                 */
          /* ========================================================================= */
          <motion.div
            key="detail"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.4 }}
            className="max-w-[1200px] mx-auto px-6 py-10"
          >
            {/* Breadcrumb */}
            <button
              onClick={handleBackToList}
              className="flex items-center gap-1 text-[#64748B] text-sm mb-6 hover:text-[#0F766E] transition-colors w-fit"
            >
              <ArrowLeft className="w-4 h-4" />
              كوالالمبور / المعالم / العودة للقائمة
            </button>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Main Content */}
              <div className="lg:col-span-2">
                {/* Gallery */}
                <div className="relative rounded-3xl overflow-hidden mb-8 shadow-xl">
                  <img
                    src={selectedAttraction.images[currentImg]}
                    alt={selectedAttraction.name}
                    className="w-full h-96 object-cover"
                  />
                  {/* Controls */}
                  <button
                    onClick={() => setCurrentImg((c) => (c - 1 + selectedAttraction.images.length) % selectedAttraction.images.length)}
                    className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-lg hover:bg-white transition-all"
                  >
                    <ChevronLeft className="w-5 h-5 text-[#0F172A]" />
                  </button>
                  <button
                    onClick={() => setCurrentImg((c) => (c + 1) % selectedAttraction.images.length)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-lg hover:bg-white transition-all"
                  >
                    <ChevronRight className="w-5 h-5 text-[#0F172A]" />
                  </button>
                  {/* Thumbnails indicator dots */}
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                    {selectedAttraction.images.map((_, i) => (
                      <button
                        key={i}
                        onClick={() => setCurrentImg(i)}
                        className={`w-2 h-2 rounded-full transition-all ${i === currentImg ? "w-6 bg-white" : "bg-white/50"}`}
                      />
                    ))}
                  </div>
                </div>

                {/* Thumbnails Row */}
                <div className="grid grid-cols-4 gap-3 mb-8">
                  {selectedAttraction.images.map((img, i) => (
                    <button
                      key={i}
                      onClick={() => setCurrentImg(i)}
                      className={`rounded-xl overflow-hidden border-2 transition-all h-20 relative ${
                        i === currentImg ? "border-[#0F766E]" : "border-transparent"
                      }`}
                    >
                      <img src={img} alt="" className="w-full h-full object-cover absolute inset-0" />
                    </button>
                  ))}
                </div>

                {/* Title & Meta */}
                <div className="flex items-start justify-between mb-5">
                  <div>
                    <h1 className="text-[#0F172A] font-black mb-2" style={{ fontSize: "1.8rem" }}>
                      {selectedAttraction.name}
                    </h1>
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-1">
                        <MapPin className="w-4 h-4 text-[#0F766E]" />
                        <span className="text-[#64748B] text-sm">{selectedAttraction.location}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 text-[#F59E0B] fill-[#F59E0B]" />
                        <span className="text-[#0F172A] font-bold text-sm">{selectedAttraction.rating}</span>
                        <span className="text-[#94A3B8] text-sm">({selectedAttraction.reviewsCount.toLocaleString()} تقييم)</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setLiked(!liked)}
                      className={`w-10 h-10 rounded-xl border flex items-center justify-center transition-all ${
                        liked ? "bg-red-500 border-red-500 text-white" : "border-[#0F766E]/20 text-[#64748B] hover:border-[#0F766E]"
                      }`}
                    >
                      <Heart className={`w-5 h-5 ${liked ? "fill-white" : ""}`} />
                    </button>
                    <button className="w-10 h-10 rounded-xl border border-[#0F766E]/20 flex items-center justify-center text-[#64748B] hover:border-[#0F766E] transition-all">
                      <Share2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>

                {/* Quick Info Grid */}
                <div className="grid grid-cols-3 gap-4 mb-8">
                  {[
                    { icon: Clock, label: "ساعات العمل", value: selectedAttraction.hours },
                    { icon: Camera, label: "التصوير", value: selectedAttraction.photography },
                    { icon: Coffee, label: "مرافق متاحة", value: selectedAttraction.facilities },
                  ].map((info, i) => (
                    <div key={i} className="bg-white rounded-2xl p-4 border border-[#0F766E]/10 text-center flex flex-col justify-between">
                      <info.icon className="w-5 h-5 text-[#0F766E] mx-auto mb-2 flex-shrink-0" />
                      <div>
                        <div className="text-[#64748B] text-[10px] md:text-xs mb-1">{info.label}</div>
                        <div className="text-[#0F172A] font-bold text-[10px] md:text-xs">{info.value}</div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Description */}
                <div className="bg-white rounded-2xl border border-[#0F766E]/10 p-6 mb-8">
                  <h3 className="text-[#0F172A] font-black text-lg mb-4">الوصف</h3>
                  <p className="text-[#64748B] leading-relaxed text-sm md:text-base mb-4">
                    {selectedAttraction.description}
                  </p>
                  {selectedAttraction.description2 && (
                    <p className="text-[#64748B] leading-relaxed text-sm md:text-base">
                      {selectedAttraction.description2}
                    </p>
                  )}
                </div>

                {/* Services */}
                <div className="bg-white rounded-2xl border border-[#0F766E]/10 p-6 mb-8">
                  <h3 className="text-[#0F172A] font-black text-lg mb-4">الخدمات المتاحة</h3>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {selectedAttraction.services.map((s, i) => (
                      <div key={i} className="flex items-center gap-2 p-3 rounded-xl bg-[#0F766E]/5 text-[#0F172A] text-xs md:text-sm">
                        <s.icon className="w-4 h-4 text-[#0F766E]" />
                        {s.label}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Reviews */}
                <div>
                  <h3 className="text-[#0F172A] font-black text-xl mb-5">تقييمات الزوار</h3>
                  <div className="flex flex-col gap-4">
                    {selectedAttraction.reviews.map((r, i) => (
                      <div key={i} className="bg-white rounded-2xl border border-[#0F766E]/10 p-5">
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex items-center gap-3">
                            <div className={`w-10 h-10 rounded-xl ${r.bg} flex items-center justify-center text-white font-bold`}>
                              {r.avatar}
                            </div>
                            <div>
                              <div className="text-[#0F172A] font-bold">{r.name}</div>
                              <div className="text-[#94A3B8] text-xs">{r.city}</div>
                            </div>
                          </div>
                          <div className="flex gap-0.5">
                            {[...Array(r.rating)].map((_, j) => (
                              <Star key={j} className="w-4 h-4 text-[#F59E0B] fill-[#F59E0B]" />
                            ))}
                          </div>
                        </div>
                        <p className="text-[#64748B] text-sm leading-relaxed">{r.text}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Booking Widget Column */}
              <div className="lg:col-span-1">
                <div className="sticky top-24">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    className="bg-white rounded-3xl border border-[#0F766E]/15 shadow-xl shadow-[#0F766E]/10 p-6"
                  >
                    {/* Price Info */}
                    <div className="mb-6">
                      <span className="text-[#64748B] text-sm">التذاكر والدخول</span>
                      {selectedAttraction.priceVal > 0 ? (
                        <div className="flex items-baseline gap-2 mt-1">
                          <span className="text-[#0F172A] font-black" style={{ fontSize: "1.8rem" }}>{selectedAttraction.price}</span>
                          <span className="text-[#64748B] text-sm">/ شخص للتذكرة</span>
                        </div>
                      ) : (
                        <div className="flex items-baseline gap-2 mt-1">
                          <span className="text-[#22C55E] font-black" style={{ fontSize: "1.8rem" }}>مجاني بالكامل</span>
                        </div>
                      )}
                      {selectedAttraction.id === "petronas-towers" && (
                        <span className="text-[#22C55E] text-xs font-semibold block mt-1">الحديقة والمشاهدة الخارجية: مجاني</span>
                      )}
                    </div>

                    {/* Date Selector */}
                    <div className="mb-4">
                      <label className="block text-[#0F172A] font-semibold text-sm mb-2">تاريخ الزيارة</label>
                      <input
                        type="date"
                        value={selectedDate}
                        onChange={(e) => setSelectedDate(e.target.value)}
                        className="w-full border border-[#0F766E]/20 rounded-xl px-4 py-3 text-[#0F172A] focus:outline-none focus:border-[#0F766E] focus:ring-2 focus:ring-[#0F766E]/10 transition-all bg-[#F8FAFC] text-right"
                      />
                    </div>

                    {/* Guests Selector */}
                    <div className="mb-6">
                      <label className="block text-[#0F172A] font-semibold text-sm mb-2">عدد الزوار</label>
                      <div className="flex items-center gap-3 border border-[#0F766E]/20 rounded-xl px-4 py-3 bg-[#F8FAFC]">
                        <button
                          onClick={() => setGuests(Math.max(1, guests - 1))}
                          className="w-8 h-8 rounded-lg bg-white border border-[#0F766E]/20 text-[#0F766E] font-bold hover:bg-[#0F766E] hover:text-white transition-all"
                        >
                          −
                        </button>
                        <span className="flex-1 text-center text-[#0F172A] font-bold">
                          {guests} {guests === 1 ? "زائر" : "زوار"}
                        </span>
                        <button
                          onClick={() => setGuests(Math.min(15, guests + 1))}
                          className="w-8 h-8 rounded-lg bg-white border border-[#0F766E]/20 text-[#0F766E] font-bold hover:bg-[#0F766E] hover:text-white transition-all"
                        >
                          +
                        </button>
                      </div>
                    </div>

                    {/* Total Calculator */}
                    {selectedAttraction.priceVal > 0 ? (
                      <div className="bg-[#0F766E]/5 rounded-xl p-4 mb-5 border border-[#0F766E]/10">
                        <div className="flex justify-between text-sm mb-2">
                          <span className="text-[#64748B]">{selectedAttraction.priceVal} RM × {guests} زوار</span>
                          <span className="text-[#0F172A] font-semibold">{selectedAttraction.priceVal * guests} RM</span>
                        </div>
                        <div className="flex justify-between font-black border-t border-[#0F766E]/10 pt-2">
                          <span className="text-[#0F172A]">المجموع</span>
                          <span className="text-[#0F766E] text-lg">{selectedAttraction.priceVal * guests} RM</span>
                        </div>
                      </div>
                    ) : (
                      <div className="bg-[#22C55E]/5 rounded-xl p-4 mb-5 border border-[#22C55E]/10 text-center">
                        <span className="text-[#22C55E] text-xs font-bold">دخول مجاني للعامة ولا يتطلب دفع مسبق</span>
                      </div>
                    )}

                    <button className="w-full py-4 rounded-2xl bg-gradient-to-r from-[#0F766E] to-[#14B8A6] text-white font-black text-base hover:shadow-xl hover:shadow-[#0F766E]/30 transition-all hover:scale-[1.02] active:scale-[0.98] mb-3">
                      {selectedAttraction.priceVal > 0 ? "احجز تذاكر الدخول الآن" : "احجز موعد الزيارة"}
                    </button>
                    <button className="w-full py-3 rounded-xl border border-[#0F766E]/20 text-[#0F766E] font-semibold text-sm hover:bg-[#0F766E]/5 transition-all">
                      أضف إلى المفضلة
                    </button>

                    <div className="flex items-center gap-2 mt-4 text-center justify-center">
                      <span className="text-[#94A3B8] text-xs">لن يتم تحصيل أي رسوم الآن</span>
                    </div>
                  </motion.div>

                  {/* Map Mockup */}
                  <div className="mt-4 bg-white rounded-2xl border border-[#0F766E]/10 overflow-hidden h-44">
                    <div className="w-full h-full bg-gradient-to-br from-[#0F766E]/10 to-[#14B8A6]/10 flex items-center justify-center">
                      <div className="text-center">
                        <MapPin className="w-8 h-8 text-[#0F766E] mx-auto mb-2" />
                        <span className="text-[#64748B] text-sm">{selectedAttraction.location}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
