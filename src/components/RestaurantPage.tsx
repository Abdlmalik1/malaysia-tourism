"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Star, MapPin, Clock, Phone, Heart, Share2, ArrowLeft, Utensils, DollarSign, Search, Filter } from "lucide-react";

interface MenuItem {
  name: string;
  price: string;
  desc: string;
}

interface MenuCategory {
  category: string;
  items: MenuItem[];
}

interface Review {
  name: string;
  rating: number;
  text: string;
}

interface Restaurant {
  id: string;
  category: "عربية" | "آسيوية" | "غربية";
  name: string;
  rating: number;
  reviewsCount: number;
  priceRange: string;
  location: string;
  cuisine: string;
  phone: string;
  hours: string;
  images: string[];
  tags: string[];
  menu: MenuCategory[];
  reviews: Review[];
  description: string;
}

const restaurantsData: Restaurant[] = [
  {
    id: "mamak-house",
    category: "آسيوية",
    name: "مطعم ماماك هاوس",
    rating: 4.8,
    reviewsCount: 3240,
    priceRange: "20-60 RM للشخص",
    location: "بوكيت بينتانغ، كوالالمبور",
    cuisine: "ماليزي، هندي، صيني",
    phone: "+60 3-2142 8765",
    hours: "يومياً 10ص - 12م",
    images: [
      "https://images.unsplash.com/photo-1740707590682-183197bbad93?w=700&h=500&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1770966485209-e20d97337f1a?w=400&h=240&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1740707590671-e806a702acc1?w=400&h=240&fit=crop&auto=format"
    ],
    tags: ["حلال 100%", "ماليزي أصيل"],
    description: "مطعم ماليزي أصيل يقع في قلب العاصمة كوالالمبور، يقدم تشكيلة واسعة من الأكلات الشعبية الماليزية بنكهاتها الأصلية مثل الناسي ليماك والساتاي وتيه تاريك.",
    menu: [
      { category: "المقبلات", items: [
        { name: "ساتاي الدجاج", price: "18 RM", desc: "أسياخ دجاج مشوية بالصلصة الفول السوداني الماليزية الأصيلة" },
        { name: "رولز الربيع", price: "12 RM", desc: "لفائف مقلية محشوة بالخضروات والروبيان الطازج" },
      ]},
      { category: "الأطباق الرئيسية", items: [
        { name: "ناسي ليماك", price: "22 RM", desc: "الطبق الوطني الماليزي: رز جوز الهند مع سمك أنشوجة وفول سوداني وصلصة سمبال" },
        { name: "دجاج هاينانيز", price: "28 RM", desc: "دجاج مسلوق مع رز الدجاج وصلصة الزنجبيل الخاصة" },
        { name: "لاكسا بينانغ", price: "20 RM", desc: "شوربة نودلز حارة بالأسماك وصلصة التمرهندي" },
      ]},
      { category: "المشروبات", items: [
        { name: "تيه تاريك", price: "5 RM", desc: "الشاي الأحمر المحلوب الشهير بالحليب المكثف" },
        { name: "سوجي مانيس", price: "8 RM", desc: "عصير قصب السكر الطازج بالليمون والزنجبيل" },
      ]},
    ],
    reviews: [
      { name: "سارة الأحمدي", rating: 5, text: "أفضل ناسي ليماك جربته في ماليزيا! الطعم أصيل والجو رائع." },
      { name: "بدر الزيادي", rating: 4, text: "مطعم ممتاز للعائلات، الطعام حلال، الأسعار معقولة." },
    ]
  },
  {
    id: "al-tarboush",
    category: "عربية",
    name: "مطعم الطربوش العربي",
    rating: 4.9,
    reviewsCount: 1850,
    priceRange: "40-90 RM للشخص",
    location: "شارع العرب، بوكيت بينتانغ، كوالالمبور",
    cuisine: "لبناني، مشويات، شاورما",
    phone: "+60 3-2144 2345",
    hours: "يومياً 12م - 2ص",
    images: [
      "https://images.unsplash.com/photo-1541518763669-27fef04b14ea?w=700&h=500&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400&h=240&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1585934580916-52a16d7841f6?w=400&h=240&fit=crop&auto=format"
    ],
    tags: ["حلال 100%", "جلسات عائلية"],
    description: "يقدم مطعم الطربوش أفخر المأكولات العربية واللبنانية على أيدي أمهر الطهاة، ويتميز بموقعه الاستراتيجي في شارع العرب وأجوائه الشامية الدافئة.",
    menu: [
      { category: "المقبلات", items: [
        { name: "حمص بالصنوبر", price: "14 RM", desc: "حمص لبناني أصيل مغطى بالصنوبر المحمص وزيت الزيتون البكر" },
        { name: "فتوش بالرمان", price: "12 RM", desc: "سلطة الخضار الطازجة المقرمشة مع دبس الرمان وقطع الخبز المحمص" },
      ]},
      { category: "الأطباق الرئيسية", items: [
        { name: "مشويات مشكلة طربوش", price: "55 RM", desc: "تشكيلة من أسياخ الكباب والشيش طاووق واللحم المشوي على الفحم" },
        { name: "كتف خروف محشي", price: "75 RM", desc: "كتف خروف مطهو ببطء يقدم مع أرز بالخلطة والمكسرات" },
      ]},
      { category: "المشروبات", items: [
        { name: "ليمون بالنعناع", price: "9 RM", desc: "عصير الليمون الطازج البارد مع النعناع والثلج المجروش" },
        { name: "قهوة عربية بالهيل", price: "15 RM", desc: "دلة قهوة عربية تقليدية تقدم مع التمر الفاخر" },
      ]},
    ],
    reviews: [
      { name: "فيصل الشمري", rating: 5, text: "المشويات ممتازة ولحم الغنم طري جداً، الخدمة سريعة ولطيفة." },
      { name: "أمل العتيبي", rating: 5, text: "أجواء المطعم جميلة جداً تذكرك بالوطن، والتبولة والحمص رائعين." },
    ]
  },
  {
    id: "hadramout",
    category: "عربية",
    name: "مطعم حضرموت التقليدي",
    rating: 4.7,
    reviewsCount: 2120,
    priceRange: "30-70 RM للشخص",
    location: "KLCC، كوالالمبور",
    cuisine: "يمني، مندي، كبسة",
    phone: "+60 3-2148 9012",
    hours: "يومياً 11ص - 11م",
    images: [
      "https://images.unsplash.com/photo-1601050690597-df056fb49785?w=700&h=500&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1534080391025-a7f0e6765b8c?w=400&h=240&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=400&h=240&fit=crop&auto=format"
    ],
    tags: ["حلال 100%", "أطباق شعبية"],
    description: "مطعم حضرموت رائد المطبخ اليمني والخليجي التقليدي في كوالالمبور، يشتهر بإعداد وجبات المندي والمظبي والمضغوط بالطريقة التقليدية الأصيلة داخل الأفران الخاصة.",
    menu: [
      { category: "المقبلات", items: [
        { name: "شفوت يمني", price: "10 RM", desc: "خبز اللحوح اليمني التقليدي منقوع في اللبن مع الأعشاب والثوم" },
        { name: "سمبوسة لحم", price: "8 RM", desc: "رقائق مقرمشة محشوة باللحم المفروم المتبل والبهارات اليمنية" },
      ]},
      { category: "الأطباق الرئيسية", items: [
        { name: "مندي دجاج", price: "24 RM", desc: "نصف حبة دجاج متبلة ومطهية بالفرن الحراري تقدم مع أرز المندي الطويل" },
        { name: "مندي لحم حنيذ", price: "45 RM", desc: "لحم ضأن طري مطهو ببطء بأوراق الموز ويذوب في الفم مع أرز بسمتي" },
      ]},
      { category: "المشروبات", items: [
        { name: "شاي عدني ملبن", price: "6 RM", desc: "الشاي العدني الشهير المطهو ببطء مع الهيل وجوزة الطيب والحليب" },
        { name: "عصير كوكتيل حضرموت", price: "12 RM", desc: "طبقات من عصير المانجو والموز والحليب مع قطع الفواكه الطازجة" },
      ]},
    ],
    reviews: [
      { name: "خالد الدوسري", rating: 5, text: "لحم الحنيذ لديهم لا يعلى عليه! أنصح بزيارته بشدة لعشاق المندي الحقيقي." },
      { name: "سعد الهاجري", rating: 4, text: "طعم يمني أصيل، الجلسات مريحة وتتوفر غرف خاصة للعائلات." },
    ]
  },
  {
    id: "golden-dragon",
    category: "آسيوية",
    name: "مطعم التنين الذهبي الصيني",
    rating: 4.6,
    reviewsCount: 1420,
    priceRange: "25-70 RM للشخص",
    location: "تشاينا تاون، كوالالمبور",
    cuisine: "صيني، ديم سوم، نودلز",
    phone: "+60 3-2289 3345",
    hours: "يومياً 10ص - 10م",
    images: [
      "https://images.unsplash.com/photo-1563245372-f21724e3856d?w=700&h=500&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1525755662778-989d0524087e?w=400&h=240&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1552566626-52f8b828add9?w=400&h=240&fit=crop&auto=format"
    ],
    tags: ["حلال متوفر", "ديم سوم طازج"],
    description: "يقدم مطعم التنين الذهبي تشكيلة واسعة من المأكولات الصينية التقليدية مع توفر خيارات حلال معتمدة، ويشتهر بوصفات النودلز المحضرة يدوياً وأطباق الديم سوم الشهية.",
    menu: [
      { category: "المقبلات", items: [
        { name: "ديم سوم بالروبيان", price: "14 RM", desc: "سلال صغيرة مطهوة على البخار محشوة بالروبيان والزنجبيل" },
        { name: "شوربة وان تون", price: "12 RM", desc: "شوربة صينية دافئة مع زلابية اللحم المفروم والخضروات" },
      ]},
      { category: "الأطباق الرئيسية", items: [
        { name: "نودلز ووك مقلية", price: "22 RM", desc: "نودلز محضرة يدوياً ومقلية على نار عالية مع شرائح الدجاج والخضار" },
        { name: "بط بكين المشوي", price: "65 RM", desc: "بط مقرمش يقدم مع فطائر رقيقة وصلصة الهويسين والبصل الأخضر" },
      ]},
      { category: "المشروبات", items: [
        { name: "شاي الياسمين الأخضر", price: "5 RM", desc: "شاي أخضر صيني تقليدي بنكهة زهور الياسمين المنعشة" },
        { name: "عصير ليتشي بارد", price: "8 RM", desc: "عصير فاكهة الليتشي الآسيوية الحلوة مع قطع الثلج" },
      ]},
    ],
    reviews: [
      { name: "ريان نجيب", rating: 4, text: "الديم سوم لذيذ جداً وخفيف، ولديهم خيارات حلال واضحة في القائمة." },
      { name: "صالح الفهد", rating: 5, text: "أجواء المطعم كلاسيكية جميلة ونظيفة، النودلز الطازجة رائعة." },
    ]
  },
  {
    id: "sakura-zen",
    category: "آسيوية",
    name: "مطعم ساكورا زين الياباني",
    rating: 4.8,
    reviewsCount: 980,
    priceRange: "60-150 RM للشخص",
    location: "باويليون، كوالالمبور",
    cuisine: "ياباني، سوشي، رامين",
    phone: "+60 3-2146 1122",
    hours: "يومياً 11ص - 10م",
    images: [
      "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=700&h=500&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400&h=240&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1611143669185-af224c5e3252?w=400&h=240&fit=crop&auto=format"
    ],
    tags: ["مأكولات بحرية", "سوشي بار"],
    description: "مطعم ياباني راقٍ يقدم تجربة طعام استثنائية من خلال تحضير السوشي والساشيمي الطازج أمام الزوار، بالإضافة إلى أطباق الرامين الساخنة واللذيذة المطهوة لساعات طويلة.",
    menu: [
      { category: "المقبلات", items: [
        { name: "إدامامي بالملح البحر", price: "9 RM", desc: "فول الصويا الأخضر المطهو على البخار مع رشة ملح بحري خشن" },
        { name: "روبيان تمبورا", price: "24 RM", desc: "روبيان مقلي بخلطة التمبورا المقرمشة والهشة يقدم مع صلصة دافئة" },
      ]},
      { category: "الأطباق الرئيسية", items: [
        { name: "طبق سوشي مشكل", price: "48 RM", desc: "ثمان قطع متنوعة من رولز السوشي ونيجيري الروبيان والسلمون" },
        { name: "رامين اللحم الحار", price: "32 RM", desc: "شوربة نودلز الرامين الغنية مع شرائح اللحم والبيض المسلوق والجرجير" },
      ]},
      { category: "المشروبات", items: [
        { name: "شاي ماتشا الياباني", price: "7 RM", desc: "الشاي الأخضر الياباني التقليدي المحضر بطريقة الخفق اليدوي" },
        { name: "موهيتو الزنجبيل والليمون", price: "12 RM", desc: "مشروب غازي منعش مع الزنجبيل الطازج والليمون وأوراق النعناع" },
      ]},
    ],
    reviews: [
      { name: "فهد العبدالله", rating: 5, text: "السوشي طازج ولذيذ جداً والخدمة تفوق الخيال، من أرقى المطاعم اليابانية." },
      { name: "أروى علي", rating: 4, text: "تجربة رائعة وطعام شهي، الرامين حار ولذيذ جداً ومناسب للأجواء الممطرة." },
    ]
  },
  {
    id: "the-carver",
    category: "غربية",
    name: "ستيك هاوس ذا كارفر",
    rating: 4.8,
    reviewsCount: 1670,
    priceRange: "90-250 RM للشخص",
    location: "بانغسار، كوالالمبور",
    cuisine: "أمريكي، ستيك، مشويات غربية",
    phone: "+60 3-2284 5678",
    hours: "يومياً 5م - 11م",
    images: [
      "https://images.unsplash.com/photo-1544025162-d76694265947?w=700&h=500&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1432139548711-13f9f1807730?w=400&h=240&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1600891964599-f61ba0e24092?w=400&h=240&fit=crop&auto=format"
    ],
    tags: ["لحم أنغوس حلال", "جلسات كلاسيكية"],
    description: "مطعم وستيك هاوس ذا كارفر يقدم أفضل قطع لحوم البقر الأسترالية ولحوم الأنجوس الفاخرة المشوية ببراعة متناهية على درجات حرارة مثالية، مع خيارات واسعة من الصلصات والأطباق الجانبية.",
    menu: [
      { category: "المقبلات", items: [
        { name: "أجنحة دجاج باربكيو", price: "18 RM", desc: "أجنحة دجاج مقرمشة مغطاة بصلصة الباربكيو المدخنة الحلوة" },
        { name: "سلطة السيزر بالدجاج", price: "22 RM", desc: "خس روماني طازج مع صلصة السيزر الكريمية، دجاج مشوي وخبز محمص" },
      ]},
      { category: "الأطباق الرئيسية", items: [
        { name: "ستيك ريب آي أنغوس", price: "120 RM", desc: "قطعة ستيك ريب آي غنية بالعصارة مشوية حسب رغبتك تقدم مع البطاطس" },
        { name: "صدر دجاج مشوي بالروزماري", price: "45 RM", desc: "صدر دجاج طري متبل بأعشاب الروزماري يقدم مع الخضار المشوية" },
      ]},
      { category: "المشروبات", items: [
        { name: "شاي مثلج بالخوخ", price: "8 RM", desc: "شاي أحمر بارد منعش بنكهة الخوخ الطبيعية وشرائح الليمون" },
        { name: "عصير الأناناس الطازج", price: "10 RM", desc: "عصير أناناس طازج ومعصور في نفس اللحظة" },
      ]},
    ],
    reviews: [
      { name: "طارق اليوسف", rating: 5, text: "أفضل ستيك ريب آي في كوالالمبور بلا منازع! اللحم يذوب في الفم والخدمة ممتازة." },
      { name: "رانية خليل", rating: 4, text: "مطعم فاخر وأنيق، مناسب للمناسبات الخاصة والاحتفالات، الأكل حلال ولذيذ." },
    ]
  },
  {
    id: "italia-villa",
    category: "غربية",
    name: "مطعم إيتاليا فيلا الإيطالي",
    rating: 4.9,
    reviewsCount: 1250,
    priceRange: "50-130 RM للشخص",
    location: "KLCC، كوالالمبور",
    cuisine: "إيطالي، بيتزا نابوليتان، باستا",
    phone: "+60 3-2161 8899",
    hours: "يومياً 12م - 10:30م",
    images: [
      "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=700&h=500&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=400&h=240&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1546549032-9571cd6b27df?w=400&h=240&fit=crop&auto=format"
    ],
    tags: ["فرن حطب", "باستا طازجة"],
    description: "ينقلك مطعم إيتاليا فيلا إلى إيطاليا من خلال أطباقه التقليدية المحضرة بمكونات مستوردة طازجة، ويتميز بفرن الحطب التقليدي لإعداد البيتزا النابولية والباستا المصنوعة يدوياً.",
    menu: [
      { category: "المقبلات", items: [
        { name: "بروسكيتا طماطم", price: "12 RM", desc: "خبز إيطالي محمص بالثوم وزيت الزيتون مغطى بالطماطم المتبلة والريحان" },
        { name: "شوربة الطماطم الكريمية", price: "14 RM", desc: "شوربة طماطم غنية ومخملية تقدم مع كريمة طازجة وقطع خبز الثوم" },
      ]},
      { category: "الأطباق الرئيسية", items: [
        { name: "بيتزا مارغريتا نابوليتانا", price: "32 RM", desc: "بيتزا بفرن الحطب مع صلصة طماطم إيطالية، جبنة موزاريلا طازجة وريحان" },
        { name: "فيتوتشيني ألفريدو بالدجاج", price: "38 RM", desc: "باستا فيتوتشيني طازجة مطهوة بصلصة الكريمة والبارميجان وشرائح الدجاج" },
      ]},
      { category: "المشروبات", items: [
        { name: "ليمونادة ريحان", price: "9 RM", desc: "عصير الليمون المنعش مع أوراق الريحان الطازجة والمياه الفوارة" },
        { name: "إسبريسو إيطالي مزدوج", price: "8 RM", desc: "قهوة إسبريسو كلاسيكية غنية ومحضرة بحبوب بن إيطالية فاخرة" },
      ]},
    ],
    reviews: [
      { name: "نواف الحربي", rating: 5, text: "البيتزا خفيفة جداً ومقرمشة والباستا غنية بالكريمة. تجربة رائعة ولذيذة." },
      { name: "جود العلي", rating: 5, text: "مكان هادئ وجميل بإطلالة قريبة من البرجين، الخدمة ودودة للغاية والباستا ممتازة." },
    ]
  }
];

export default function RestaurantPage() {
  const searchParams = useSearchParams();
  const [selectedRestaurant, setSelectedRestaurant] = useState<Restaurant | null>(null);
  const [activeTab, setActiveTab] = useState<string>("الكل");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [liked, setLiked] = useState<boolean>(false);
  const [guests, setGuests] = useState<number>(2);
  const [time, setTime] = useState<string>("19:00");
  const [bookingDate, setBookingDate] = useState<string>("");

  useEffect(() => {
    const id = searchParams.get("id");
    if (id) {
      const rest = restaurantsData.find((r) => r.id === id);
      if (rest) {
        setSelectedRestaurant(rest);
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    }
  }, [searchParams]);

  // Categories list
  const categories = ["الكل", "عربية", "آسيوية", "غربية"];

  // Filter restaurants
  const filteredRestaurants = restaurantsData.filter((r) => {
    const matchesCategory = activeTab === "الكل" || r.category === activeTab;
    const matchesSearch = r.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          r.cuisine.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          r.location.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleSelectRestaurant = (rest: Restaurant) => {
    setSelectedRestaurant(rest);
    setLiked(false); // Reset liked state for the new restaurant
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleBackToList = () => {
    setSelectedRestaurant(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="pt-20 min-h-screen bg-[#F8FAFC]">
      <AnimatePresence mode="wait">
        {!selectedRestaurant ? (
          /* ========================================================================= */
          /* 1. RESTAURANTS LISTING VIEW                                               */
          /* ========================================================================= */
          <motion.div
            key="list"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.4 }}
            className="max-w-[1200px] mx-auto px-6 py-10"
          >
            {/* Header / Breadcrumb */}
            <div className="mb-8">
              <Link
                href="/states"
                className="flex items-center gap-1 text-[#64748B] text-sm mb-4 hover:text-[#0F766E] transition-colors w-fit"
              >
                <ArrowLeft className="w-4 h-4 mr-1" />
                كوالالمبور / الولايات
              </Link>
              <h1 className="text-[#0F172A] font-black text-3xl md:text-4xl mb-3">مطاعم كوالالمبور</h1>
              <p className="text-[#64748B] text-base md:text-lg">استكشف خيارات المطبخ المتنوعة من مأكولات شعبية ومطاعم عربية وغربية فاخرة</p>
            </div>

            {/* Search and Filter Bar */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8 bg-white p-4 rounded-2xl border border-[#0F766E]/10 shadow-sm">
              <div className="relative md:col-span-3">
                <Search className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#94A3B8]" />
                <input
                  type="text"
                  placeholder="ابحث عن مطعم، نوع المطبخ أو المنطقة..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-4 pr-12 py-3.5 bg-[#F8FAFC] border border-[#0F766E]/10 focus:border-[#0F766E] rounded-xl text-[#0F172A] text-sm focus:outline-none text-right"
                />
              </div>
              <div className="flex gap-2">
                <button className="flex-1 flex items-center justify-center gap-2 border border-[#0F766E]/20 hover:border-[#0F766E]/50 text-[#0F766E] font-semibold text-sm rounded-xl py-3.5 bg-white transition-all">
                  <Filter className="w-4 h-4" />
                  <span>تصفية متقدمة</span>
                </button>
              </div>
            </div>

            {/* Category Tabs */}
            <div className="mb-8 flex gap-2 overflow-x-auto pb-1">
              {categories.map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-6 py-3 rounded-xl text-sm font-bold whitespace-nowrap transition-all ${
                    activeTab === tab
                      ? "bg-[#0F766E] text-white shadow-lg shadow-[#0F766E]/20"
                      : "bg-white text-[#64748B] border border-[#0F766E]/10 hover:text-[#0F766E] hover:border-[#0F766E]/30"
                  }`}
                >
                  {tab === "الكل" ? "جميع المطاعم" : `مطاعم ${tab}`}
                </button>
              ))}
            </div>

            {/* Listing Grid */}
            {filteredRestaurants.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredRestaurants.map((rest, i) => (
                  <motion.div
                    key={rest.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    whileHover={{ y: -5 }}
                    onClick={() => handleSelectRestaurant(rest)}
                    className="group bg-white rounded-2xl overflow-hidden border border-[#0F766E]/10 shadow-sm hover:shadow-xl hover:shadow-[#0F766E]/10 transition-all text-right cursor-pointer flex flex-col h-full"
                  >
                    {/* Image and badges */}
                    <div className="relative h-48 overflow-hidden flex-shrink-0">
                      <img
                        src={rest.images[0]}
                        alt={rest.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/55 to-transparent" />
                      <div className="absolute top-3 right-3 flex flex-col gap-1.5 items-end">
                        <span className="px-2.5 py-1 rounded-lg bg-[#0F766E] text-white text-xs font-bold shadow-md">
                          {rest.cuisine.split("،")[0]}
                        </span>
                        {rest.tags.map((t, idx) => (
                          <span key={idx} className="px-2 py-0.5 rounded-md bg-[#22C55E] text-white text-[10px] font-bold shadow-md">
                            {t}
                          </span>
                        ))}
                      </div>
                      <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-sm rounded-lg px-2 py-1 flex items-center gap-1 shadow-md">
                        <Star className="w-3.5 h-3.5 text-[#F59E0B] fill-[#F59E0B]" />
                        <span className="text-[#0F172A] font-bold text-xs">{rest.rating}</span>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-5 flex-grow flex flex-col justify-between">
                      <div>
                        <h3 className="text-[#0F172A] font-black text-lg mb-2 group-hover:text-[#0F766E] transition-colors">{rest.name}</h3>
                        <p className="text-[#64748B] text-xs leading-relaxed mb-4 line-clamp-2">{rest.description}</p>
                      </div>

                      <div className="border-t border-[#0F766E]/5 pt-4 mt-auto">
                        <div className="flex items-center gap-1 text-[#64748B] text-xs mb-2">
                          <MapPin className="w-3.5 h-3.5 text-[#0F766E] flex-shrink-0" />
                          <span className="truncate">{rest.location}</span>
                        </div>
                        <div className="flex items-center justify-between mt-3">
                          <div className="flex items-center gap-1 text-[#0F766E] font-bold text-xs">
                            <DollarSign className="w-3.5 h-3.5" />
                            <span>{rest.priceRange.split(" ")[0]} RM</span>
                            <span className="text-[#64748B] font-normal">/ شخص</span>
                          </div>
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
                <Utensils className="w-12 h-12 text-[#94A3B8] mx-auto mb-4" />
                <h3 className="text-[#0F172A] font-bold text-lg mb-2">لم نجد أي مطاعم مطابقة</h3>
                <p className="text-[#64748B]">جرب البحث بكلمة مختلفة أو استكشف تصنيف آخر.</p>
              </div>
            )}
          </motion.div>
        ) : (
          /* ========================================================================= */
          /* 2. RESTAURANT DETAIL VIEW                                                 */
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
              كوالالمبور / مطاعم {selectedRestaurant.category} / العودة للقائمة
            </button>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Main Column */}
              <div className="lg:col-span-2">
                {/* Gallery */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-8">
                  <div className="md:col-span-2 rounded-2xl overflow-hidden h-64 md:h-80">
                    <img
                      src={selectedRestaurant.images[0]}
                      alt={selectedRestaurant.name}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="flex md:flex-col gap-3 h-32 md:h-80">
                    <div className="rounded-2xl overflow-hidden flex-1 relative">
                      <img
                        src={selectedRestaurant.images[1]}
                        alt=""
                        className="w-full h-full absolute inset-0 object-cover hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="rounded-2xl overflow-hidden flex-1 relative">
                      <img
                        src={selectedRestaurant.images[2]}
                        alt=""
                        className="w-full h-full absolute inset-0 object-cover hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                  </div>
                </div>

                {/* Title and Badges */}
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      {selectedRestaurant.tags.map((tag, idx) => (
                        <span
                          key={idx}
                          className={`px-3 py-1 rounded-lg text-xs font-bold ${
                            tag.includes("حلال") 
                              ? "bg-[#22C55E]/10 text-[#22C55E]" 
                              : "bg-[#0F766E]/10 text-[#0F766E]"
                          }`}
                        >
                          {tag}
                        </span>
                      ))}
                      <span className="px-3 py-1 rounded-lg bg-[#F59E0B]/10 text-[#F59E0B] text-xs font-bold">
                        {selectedRestaurant.cuisine.split("،")[0]}
                      </span>
                    </div>
                    <h1 className="text-[#0F172A] font-black mb-2" style={{ fontSize: "1.8rem" }}>
                      {selectedRestaurant.name}
                    </h1>
                    <div className="flex items-center gap-4 flex-wrap mt-2">
                      <div className="flex items-center gap-1">
                        <MapPin className="w-4 h-4 text-[#0F766E] flex-shrink-0" />
                        <span className="text-[#64748B] text-sm">{selectedRestaurant.location}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 text-[#F59E0B] fill-[#F59E0B]" />
                        <span className="text-[#0F172A] font-bold text-sm">{selectedRestaurant.rating}</span>
                        <span className="text-[#94A3B8] text-sm">({selectedRestaurant.reviewsCount.toLocaleString()} تقييم)</span>
                      </div>
                      <div className="flex items-center gap-1 text-[#64748B] text-sm">
                        <DollarSign className="w-4 h-4" />
                        <span>{selectedRestaurant.priceRange}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setLiked(!liked)}
                      className={`w-10 h-10 rounded-xl border flex items-center justify-center transition-all ${
                        liked ? "bg-red-500 border-red-500 text-white" : "border-[#0F766E]/20 text-[#64748B]"
                      }`}
                    >
                      <Heart className={`w-5 h-5 ${liked ? "fill-white" : ""}`} />
                    </button>
                    <button className="w-10 h-10 rounded-xl border border-[#0F766E]/20 flex items-center justify-center text-[#64748B] hover:bg-gray-50">
                      <Share2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>

                {/* About Section */}
                <div className="bg-white rounded-2xl border border-[#0F766E]/10 p-6 mb-8">
                  <h3 className="text-[#0F172A] font-black text-lg mb-3">عن المطعم</h3>
                  <p className="text-[#64748B] leading-relaxed text-sm md:text-base">
                    {selectedRestaurant.description}
                  </p>
                </div>

                {/* Info Strip */}
                <div className="flex gap-4 flex-wrap bg-white rounded-2xl p-4 border border-[#0F766E]/10 mb-8">
                  {[
                    { icon: Clock, label: selectedRestaurant.hours },
                    { icon: Phone, label: selectedRestaurant.phone },
                    { icon: Utensils, label: selectedRestaurant.cuisine },
                  ].map((info, i) => (
                    <div key={i} className="flex items-center gap-2 text-[#64748B] text-sm">
                      <info.icon className="w-4 h-4 text-[#0F766E]" />
                      <span>{info.label}</span>
                    </div>
                  ))}
                </div>

                {/* Menu */}
                <div className="mb-8">
                  <h3 className="text-[#0F172A] font-black text-xl mb-5">قائمة الطعام</h3>
                  {selectedRestaurant.menu.map((cat) => (
                    <div key={cat.category} className="mb-6">
                      <h4 className="text-[#0F766E] font-bold text-sm uppercase tracking-widest mb-3 flex items-center gap-2">
                        <div className="w-4 h-0.5 bg-[#0F766E]" />
                        {cat.category}
                      </h4>
                      <div className="flex flex-col gap-3">
                        {cat.items.map((item) => (
                          <div key={item.name} className="bg-white rounded-xl border border-[#0F766E]/10 p-4 flex items-center justify-between gap-4">
                            <div className="flex-1">
                              <div className="text-[#0F172A] font-bold mb-1">{item.name}</div>
                              <div className="text-[#64748B] text-sm leading-relaxed">{item.desc}</div>
                            </div>
                            <div className="text-[#0F766E] font-black text-base whitespace-nowrap">{item.price}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Reviews */}
                <div>
                  <h3 className="text-[#0F172A] font-black text-xl mb-5">تقييمات العملاء</h3>
                  <div className="flex flex-col gap-4">
                    {selectedRestaurant.reviews.map((r, i) => (
                      <div key={i} className="bg-white rounded-2xl border border-[#0F766E]/10 p-5">
                        <div className="flex items-center justify-between mb-3">
                          <span className="text-[#0F172A] font-bold">{r.name}</span>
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
                    transition={{ delay: 0.3 }}
                    className="bg-white rounded-3xl border border-[#0F766E]/15 shadow-xl shadow-[#0F766E]/10 p-6"
                  >
                    <h3 className="text-[#0F172A] font-black text-lg mb-5">احجز طاولة</h3>

                    <div className="mb-4">
                      <label className="block text-[#0F172A] font-semibold text-sm mb-2">التاريخ</label>
                      <input
                        type="date"
                        value={bookingDate}
                        onChange={(e) => setBookingDate(e.target.value)}
                        className="w-full border border-[#0F766E]/20 rounded-xl px-4 py-3 text-[#0F172A] bg-[#F8FAFC] focus:outline-none focus:border-[#0F766E] text-right"
                      />
                    </div>

                    <div className="mb-4">
                      <label className="block text-[#0F172A] font-semibold text-sm mb-2">الوقت</label>
                      <select
                        value={time}
                        onChange={(e) => setTime(e.target.value)}
                        className="w-full border border-[#0F766E]/20 rounded-xl px-4 py-3 text-[#0F172A] bg-[#F8FAFC] focus:outline-none focus:border-[#0F766E] text-right"
                      >
                        {["12:00", "13:00", "14:00", "18:00", "19:00", "20:00", "21:00"].map((t) => (
                          <option key={t} value={t}>{t}</option>
                        ))}
                      </select>
                    </div>

                    <div className="mb-6">
                      <label className="block text-[#0F172A] font-semibold text-sm mb-2">عدد الأشخاص</label>
                      <div className="flex items-center gap-3 border border-[#0F766E]/20 rounded-xl px-4 py-3 bg-[#F8FAFC]">
                        <button
                          onClick={() => setGuests(Math.max(1, guests - 1))}
                          className="w-8 h-8 rounded-lg bg-white border border-[#0F766E]/20 text-[#0F766E] font-bold hover:bg-[#0F766E] hover:text-white transition-all"
                        >
                          −
                        </button>
                        <span className="flex-1 text-center text-[#0F172A] font-bold">
                          {guests} {guests === 1 ? "شخص" : "أشخاص"}
                        </span>
                        <button
                          onClick={() => setGuests(Math.min(20, guests + 1))}
                          className="w-8 h-8 rounded-lg bg-white border border-[#0F766E]/20 text-[#0F766E] font-bold hover:bg-[#0F766E] hover:text-white transition-all"
                        >
                          +
                        </button>
                      </div>
                    </div>

                    <button className="w-full py-4 rounded-2xl bg-gradient-to-r from-[#0F766E] to-[#14B8A6] text-white font-black hover:shadow-xl hover:shadow-[#0F766E]/30 transition-all hover:scale-[1.02] mb-3">
                      احجز الطاولة الآن
                    </button>
                    <a
                      href={`tel:${selectedRestaurant.phone.replace(/\s+/g, "")}`}
                      className="w-full py-3 rounded-xl border border-[#0F766E]/20 text-[#0F766E] font-semibold text-sm hover:bg-[#0F766E]/5 transition-all flex items-center justify-center gap-2"
                    >
                      <Phone className="w-4 h-4" />
                      اتصل بالمطعم
                    </a>
                  </motion.div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
