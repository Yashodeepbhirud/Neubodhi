import { notFound } from "next/navigation";
import CareerJobDetail from "@/components/careers/CareerJobDetail";
import { getItemBySlug } from "@/lib/slugs";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const job = getItemBySlug(slug, "careers");

  if (!job) {
    return { title: "Careers | NeuBodhi" };
  }

  return {
    title: `${job.title} | Careers | NeuBodhi`,
    description: job.description,
  };
}

export default async function CareerJobPage({ params }) {
  const { slug } = await params;
  const job = getItemBySlug(slug, "careers");

  if (!job) {
    notFound();
  }

  return <CareerJobDetail job={job} />;
}
