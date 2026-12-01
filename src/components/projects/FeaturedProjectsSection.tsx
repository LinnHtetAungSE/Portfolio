import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { digitCloverProject } from "@/config/projects.config";
import type { FeaturedProject } from "@/type";
import { ProjectImage } from "./ProjectImage";
import { ProjectTilt } from "./ProjectTilt";

export function ProjectCard({ project, heading = "h3", aboveFold = false }: {
  project: FeaturedProject;
  heading?: "h2" | "h3";
  aboveFold?: boolean;
}) {
  const Heading = heading;
  const featured = project.slug === digitCloverProject.slug;
  return (
    <ProjectTilt>
      <article className={featured ? "project-card project-card-featured surface" : "project-card surface"} id={project.slug}>
        <ProjectImage project={project} aboveFold={aboveFold} />
        <div className="project-content">
          <p className="eyebrow">{featured ? "Featured project" : project.sector}</p>
          <Heading><Link prefetch={false} href={`/projects/${project.slug}`}>{project.name}</Link></Heading>
          <p>{project.peekDescription}</p>
          <Link className="text-link" prefetch={false} href={`/projects/${project.slug}`} aria-label={`Explore ${project.name}`}>
            View project <ChevronRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </article>
    </ProjectTilt>
  );
}
