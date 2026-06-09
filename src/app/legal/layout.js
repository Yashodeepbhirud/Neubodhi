import { createMetadata } from "@/lib/seo/create-metadata";

export const metadata = createMetadata({
  title: "Legal | NeuBodhi",
  description:
    "NeuBodhi legal policies including privacy, terms, and compliance information.",
  path: "/legal",
});

export default function LegalLayout({ children }) {
  return children;
}
