import { generateStaticParamsForCategory } from "@/lib/slugs";

export function generateStaticParams() {
  return generateStaticParamsForCategory("careers");
}

export default function CareerSlugLayout({ children }) {
  return children;
}
