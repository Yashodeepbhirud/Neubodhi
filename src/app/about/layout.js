import { createMetadata } from "@/lib/seo/create-metadata";
import { PageSeoExtras } from "@/components/seo/PageSeoExtras";

export const metadata = createMetadata({
  title: "About NeuBodhi — AI & Robotics Startup | Est. 2023",
  description:
    "Meet the NeuBodhi leadership team — Kiran Jadhav, Dharmesh Gala, and Sarvesh Devi — building real-world AI and robotics systems since 2023.",
  path: "/about",
});

export default function AboutLayout({ children }) {
  return (
    <>
      <PageSeoExtras
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ]}
      />
      {children}
    </>
  );
}
