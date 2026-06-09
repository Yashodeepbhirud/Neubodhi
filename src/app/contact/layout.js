import { createMetadata } from "@/lib/seo/create-metadata";
import { PageSeoExtras } from "@/components/seo/PageSeoExtras";

export const metadata = createMetadata({
  title: "Contact | NeuBodhi",
  description:
    "Contact NeuBodhi to discuss AI, robotics, and intelligent engineering systems for your organization.",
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
