import { Suspense } from "react";
import Header from "@/components/ui/Header";
import AttractionDetail from "@/components/AttractionDetail";
import Footer from "@/components/Footer";

export default function ActivitiesPage() {
  return (
    <>
      <Header />
      <Suspense fallback={
        <div className="min-h-screen bg-[#F8FAFC] pt-28 flex flex-col items-center justify-center">
          <div className="w-12 h-12 rounded-full border-4 border-[#0F766E]/20 border-t-[#0F766E] animate-spin mb-4"></div>
          <span className="text-[#64748B] font-bold text-sm">جاري تحميل الأنشطة...</span>
        </div>
      }>
        <AttractionDetail />
      </Suspense>
      <Footer />
    </>
  );
}
