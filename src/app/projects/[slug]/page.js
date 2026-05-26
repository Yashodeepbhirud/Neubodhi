import { notFound } from "next/navigation";
import { getItemBySlug, generateStaticParamsForCategory } from "@/lib/slugs";

import ProjectHeroSection from "@/components/projects/ProjectHeroSection";
import ProjectAutonomous from "@/components/projects/ProjectAutonomous";
import ProjectFeatures from "@/components/projects/ProjectFeatures";
import ProjectCapabilities from "@/components/projects/ProjectCapabilities";
import ProjectNavy from "@/components/projects/ProjectNavy";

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
      <ProjectAutonomous data={project.autonomousSection} />
      <ProjectFeatures data={project.featuresSection} />
      <ProjectCapabilities data={project.capabilitiesSection} />
      <ProjectNavy data={project.navySection} />
    </main>
  );
}
