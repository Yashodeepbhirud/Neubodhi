import { createMetadata } from "@/lib/seo/create-metadata";
import { PageSeoExtras } from "@/components/seo/PageSeoExtras";

export const metadata = createMetadata({
  title: "About | NeuBodhi",
  description:
    "Learn about NeuBodhi — our mission, culture, and leadership in AI and robotics engineering since 2023.",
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
