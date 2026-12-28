// import CategorySection from "@/components/CategorySection";
import HolidaysSection from "@/components/HolidaysSection";
import DestinationsSection from "@/components/DestinationsSection ";
import HeroSection from "@/components/HeroSection";
// import RouteSection from "@/components/RouteSection";
import TravelReviews from "@/components/TravelReviews";
import PopularVisasSection from "@/components/PopularVisasSection";

export default function Home() {
  return (
    <main>
      <HeroSection />
      <HolidaysSection />
      {/* <CategorySection/> */}
      <PopularVisasSection />
      <DestinationsSection />
      {/* <RouteSection/> */}
      <TravelReviews />
    </main>
  );
}