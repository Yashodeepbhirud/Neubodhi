import { notFound } from "next/navigation";
import CareerJobDetail from "@/components/careers/CareerJobDetail";
import { PageSeoExtras } from "@/components/seo/PageSeoExtras";
import { getItemBySlug } from "@/lib/slugs";
import { createMetadata } from "@/lib/seo/create-metadata";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const job = getItemBySlug(slug, "careers");

  if (!job) {
    return createMetadata({
      title: "Careers | NeuBodhi",
      description:
        "Join NeuBodhi and help build intelligent AI and robotics systems.",
      path: "/careers",
    });
  }

  return createMetadata({
    title: `${job.title} | Careers | NeuBodhi`,
    description: job.description,
    path: `/careers/${slug}`,
  });
}

export default async function CareerJobPage({ params }) {
  const { slug } = await params;
  const job = getItemBySlug(slug, "careers");

  if (!job) {
    notFound();
  }

  return (
    <>
      <PageSeoExtras
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Careers", path: "/careers" },
          { name: job.title, path: `/careers/${slug}` },
        ]}
        job={job}
        jobSlug={slug}
      />
      <CareerJobDetail job={job} />
    </>
  );
}
