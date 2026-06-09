import { createMetadata } from "@/lib/seo/create-metadata";

export const metadata = createMetadata({
  title: "Careers | NeuBodhi",
  description:
    "Join NeuBodhi and help build intelligent AI and robotics systems that solve real-world engineering challenges.",
  path: "/careers",
});

export default function CareersLayout({ children }) {
  return children;
}
