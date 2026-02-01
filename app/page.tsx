import Hero from "@/components/Hero";
import AboutSection from "@/components/AboutSection";
import FeaturesSection from "@/components/FeaturesSection";
import FeatureSection from "@/components/FeatureSection";
import Navber from "@/components/Navbar/page";
import IndicatorsSection from "@/components/indicator/page";
export default function Home() {
  return (
    <main className="relative">
      
      <Navber />
           <Hero />
      <AboutSection />
      <FeaturesSection />
      <FeatureSection />
      <IndicatorsSection/>
    </main>
  );
}
