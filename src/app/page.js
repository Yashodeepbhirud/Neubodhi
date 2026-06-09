import HomeSections from "@/components/home/HomeSections";
import GrowthSection from "@/components/home/GrowthSection";
import ISACASection from "@/components/home/ISACASection";
import ConnectSection from "@/components/home/ConnectSection";
import { HomePageJsonLd } from "@/components/seo/HomePageJsonLd";
import { createMetadata } from "@/lib/seo/create-metadata";
import { siteConfig } from "@/lib/seo/site";

export const metadata = createMetadata({
  title: "NeuBodhi | Artificial Intelligence & Robotics",
  description: siteConfig.defaultDescription,
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <HomePageJsonLd />
      <div className="overflow-x-hidden">
        <HomeSections />
        <div className="h-20" />
        <GrowthSection />
        <div className="h-20" />
        <ISACASection />
        <div className="h-20" />
        <ConnectSection />
      </div>
    </>
  );
}
