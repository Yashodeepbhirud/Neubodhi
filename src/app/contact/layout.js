import { createMetadata } from "@/lib/seo/create-metadata";
import { PageSeoExtras } from "@/components/seo/PageSeoExtras";

export const metadata = createMetadata({
  title: "Contact NeuBodhi — AI & Robotics Company",
  description:
    "Get in touch with NeuBodhi's team in Pune for AI development, robotics engineering, or autonomous systems projects.",
  path: "/contact",
});

export default function ContactLayout({ children }) {
  return (
    <>
      <PageSeoExtras
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ]}
      />
      {children}
    </>
  );
}
