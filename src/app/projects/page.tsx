import { SectionHeading } from "@/components/common/SectionHeading";
import { Reveal } from "@/components/common/Reveal";
import { ProjectCard } from "@/components/projects/FeaturedProjectsSection";
import { ProjectFilters } from "@/components/projects/ProjectFilters";
import { digitCloverProject, featuredProjects } from "@/config/projects.config";
import { pageMetadata } from "@/config/site.config";

export const metadata = pageMetadata("/projects", "Web Development Projects & Case Studies", "Explore Lin Htet Aung’s portfolio of ERP, real estate, and education products, including DigitClover ERP and HP Tower ERP.", digitCloverProject.imgUrl, digitCloverProject.imageAlt);

export default function ProjectsPage() {
  return (
    <main id="main-content" className="page-shell">
      <SectionHeading title="Projects">
        ERP systems, real estate platforms, and education tools. Explore the problems each project tackles and the work behind it.
      </SectionHeading>
      <ProjectFilters items={featuredProjects.map((project, index) => ({
        slug: project.slug,
        categories: project.categories,
        card: <Reveal delay={(index % 3) * 0.045}><ProjectCard project={project} heading="h2" aboveFold={index === 0} /></Reveal>,
      }))} />
    </main>
  );
}
