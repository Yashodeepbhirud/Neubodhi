import { notFound } from "next/navigation";
import { getItemBySlug, generateStaticParamsForCategory } from "@/lib/slugs";

import ProjectHeroSection from "@/components/projects/ProjectHeroSection";
import ProjectShowcase from "@/components/projects/ProjectShowcase";
import ProjectFeatures from "@/components/projects/ProjectFeatures";
import ProjectCapabilities from "@/components/projects/ProjectCapabilities";
import ProjectCTA from "@/components/projects/ProjectCTA";

export async function generateStaticParams() {
  return generateStaticParamsForCategory("projects");
}

export default async function ProjectPage({ params }) {
  const { slug } = await params;

  const project = getItemBySlug(slug, "projects");

  if (!project) {
    notFound();
  }

  return (
    <main>
      <ProjectHeroSection project={project} />
      <ProjectShowcase data={project.showcaseSection} />
      <ProjectFeatures data={project.featuresSection} />
      <ProjectCapabilities data={project.capabilitiesSection} />
      <ProjectCTA data={project.ctaSection} />
    </main>
  );
}
