import Header from "@/components/ui/Header";
import TripPlanner from "@/components/TripPlanner";
import Footer from "@/components/Footer";

export default function TripPlannerPage() {
  return (
    <>
      <Header />
      <div className="pt-20">
        <TripPlanner />
      </div>
      <Footer />
    </>
  );
}
