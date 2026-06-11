import { createMetadata } from "@/lib/seo/create-metadata";

export const metadata = createMetadata({
  title: "Blog — AI, Robotics & Engineering Insights | NeuBodhi",
  description:
    "Articles on autonomous systems, industrial AI, robotics engineering, and intelligent automation from the NeuBodhi team.",
  path: "/blog",
});

export default function BlogLayout({ children }) {
  return children;
}
