import dynamic from "next/dynamic";
import HomeSections from "@/components/home/HomeSections";
import SplineResourceHints from "@/components/home/SplineResourceHints";
import { HomePageJsonLd } from "@/components/seo/HomePageJsonLd";
import { createMetadata } from "@/lib/seo/create-metadata";
const sectionFallback = (minHeight) =>
  function SectionFallback() {
    return <div className={minHeight} aria-hidden />;
  };

const GrowthSection = dynamic(() => import("@/components/home/GrowthSection"), {
  loading: sectionFallback("min-h-[640px] bg-[#1B1B1B]"),
});
const ISACASection = dynamic(() => import("@/components/home/ISACASection"), {
  loading: sectionFallback("min-h-[520px] bg-[#F7F8FB]"),
});
const ConnectSection = dynamic(() => import("@/components/home/ConnectSection"), {
  loading: sectionFallback("min-h-[480px] bg-[#1B1B1B]"),
});
export const metadata = createMetadata({
  title: "NeuBodhi — AI & Robotics Engineering Company",
  description:
    "NeuBodhi builds custom AI and robotics systems for industrial and engineering applications. Explore products, services, and engineering insights.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <SplineResourceHints />
      <HomePageJsonLd />
      <main className="overflow-x-hidden">
        <HomeSections />
        <div className="h-20" />
        <GrowthSection />
        <div className="h-20" />
        <ISACASection />
        <div className="h-20" />
        <ConnectSection />
      </main>
    </>
  );
}
