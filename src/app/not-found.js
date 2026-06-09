import NotFoundContent from "@/components/NotFoundContent";
import { createMetadata } from "@/lib/seo/create-metadata";

export const metadata = createMetadata({
  title: "404 - Page Not Found | NeuBodhi",
  description: "The page you requested does not exist on NeuBodhi.",
  path: "/404",
  noIndex: true,
});

export default function NotFound() {
  return <NotFoundContent />;
}
