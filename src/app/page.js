import HomeSections from "@/components/home/HomeSections";
import GrowthSection from "@/components/home/GrowthSection";
import ISACASection from "@/components/home/ISACASection";
import ConnectSection from "@/components/home/ConnectSection";

export default function HomePage() {
  return (
    <div className="overflow-x-hidden">
      <HomeSections />
      <div className="h-20" />
      <GrowthSection />
      <div className="h-20" />
      <ISACASection />
      <div className="h-20" />
      <ConnectSection />
    </div>
  );
}
