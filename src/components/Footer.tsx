"use client";

import { motion } from "framer-motion";
import {
  MapPin,
  Mail,
  Phone,
  ArrowLeft,
  Globe,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#0F172A] text-white">

      {/* CTA */}
      <div className="border-b border-white/10">
        <div className="max-w-[1200px] mx-auto px-6 py-12">

          <div className="flex flex-col md:flex-row items-center justify-between gap-6">

            <div>
              <h3 className="text-2xl font-black mb-2">
                هل أنت مستعد لاكتشاف ماليزيا؟
              </h3>

              <p className="text-white/60">
                ابدأ رحلتك الآن واحصل على أفضل العروض السياحية
              </p>
            </div>

            <button
              className="
                flex items-center gap-2
                rounded-2xl
                bg-gradient-to-r
                from-[#0F766E]
                to-[#14B8A6]
                px-8 py-4
                font-bold
                hover:scale-105
                transition-all
              "
            >
              <span>ابدأ الاستكشاف</span>
              <ArrowLeft className="w-4 h-4" />
            </button>

          </div>

        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-[1200px] mx-auto px-6 py-16">

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">

          {/* Brand */}
          <div className="lg:col-span-2">

            <div className="flex items-center gap-3 mb-5">

              <div
                className=" w-12 h-12 rounded-xl  bg-gradient-to-br from-[#0F766E] to-[#14B8A6]flex items-center justify-center"
              >
                <MapPin className="w-6 h-6 text-white" />
              </div>

              <div>
                <h4 className="font-black text-xl">
                  ماليزيا
                </h4>

                <p className="text-[#14B8A6] text-xs tracking-widest uppercase">
                  MALAYSIA
                </p>
              </div>

            </div>

            <p className="text-white/60 leading-8 text-sm mb-6">
              المنصة السياحية العربية الأولى المتخصصة في ماليزيا،
              نوفر لك كل ما تحتاجه من معالم سياحية وفنادق ومطاعم
              وأنشطة ومخطط رحلات في مكان واحد.
            </p>

            <div className="space-y-3">

              <a
                href="mailto:info@malaysia-tourism.com"
                className="flex items-center gap-2 text-white/60 hover:text-[#14B8A6] transition-colors"
              >
                <Mail className="w-4 h-4" />
                info@malaysia-tourism.com
              </a>

              <a
                href="tel:+60312345678"
                className="flex items-center gap-2 text-white/60 hover:text-[#14B8A6] transition-colors"
              >
                <Phone className="w-4 h-4" />
                +60 3 1234 5678
              </a>

            </div>

          </div>

          {/* استكشف */}
          <div>

            <h4 className="font-bold mb-4">
              استكشف
            </h4>

            <ul className="space-y-3 text-white/60">

              <li>كوالالمبور</li>
              <li>لانكاوي</li>
              <li>بينانغ</li>
              <li>ملقا</li>
              <li>صباح</li>

            </ul>

          </div>

          {/* الخدمات */}
          <div>

            <h4 className="font-bold mb-4">
              الخدمات
            </h4>

            <ul className="space-y-3 text-white/60">

              <li>المعالم السياحية</li>
              <li>الفنادق</li>
              <li>المطاعم</li>
              <li>الأنشطة</li>
              <li>مخطط الرحلات</li>

            </ul>

          </div>

          {/* الشركة */}
          <div>

            <h4 className="font-bold mb-4">
              الشركة
            </h4>

            <ul className="space-y-3 text-white/60">

              <li>من نحن</li>
              <li>اتصل بنا</li>
              <li>سياسة الخصوصية</li>
              <li>الشروط والأحكام</li>
              <li>المدونة</li>

            </ul>

          </div>

        </div>

      </div>

      {/* Bottom */}
      <div className="border-t border-white/10">

        <div
          className="
            max-w-[1200px]
            mx-auto
            px-6 py-6
            flex flex-col md:flex-row
            items-center
            justify-between
            gap-4
          "
        >

          <p className="text-white/40 text-sm">
            © 2025 Malaysia Tourism. جميع الحقوق محفوظة.
          </p>

          <div className="flex items-center gap-3">

            {[Globe, Mail, Phone].map((Icon, index) => (
              <motion.button
                key={index}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="
                  w-10 h-10
                  rounded-xl
                  bg-white/5
                  border border-white/10
                  flex items-center justify-center
                  hover:border-[#14B8A6]
                  hover:text-[#14B8A6]
                  transition-all
                "
              >
                <Icon className="w-4 h-4" />
              </motion.button>
            ))}

          </div>

        </div>

      </div>

    </footer>
  );
}