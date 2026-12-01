import { ExternalLink } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/common/JsonLd";
import { ProjectImage } from "@/components/projects/ProjectImage";
import { SectionHeading } from "@/components/common/SectionHeading";
import { featuredProjects } from "@/config/projects.config";
import { pageMetadata, site } from "@/config/site.config";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return featuredProjects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const project = featuredProjects.find((item) => item.slug === slug);
  if (!project) notFound();

  return pageMetadata(`/projects/${slug}`, `${project.name} · ${project.sector} Project`, project.peekDescription, project.imgUrl, project.imageAlt);
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = featuredProjects.find((item) => item.slug === slug);
  if (!project) notFound();

  const trail = [
    { name: "Projects", path: "/projects" },
    { name: project.name, path: `/projects/${project.slug}` },
  ];

  return (
    <main id="main-content" className="page-shell project-detail">
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: trail.map(({ name, path }, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name,
          item: new URL(path, site.url).href,
        })),
      }} />
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <ol>
          <li><Link className="text-link" href={trail[0].path}>{trail[0].name}</Link></li>
          <li aria-current="page">{project.name}</li>
        </ol>
      </nav>
      <article>
        <SectionHeading title={project.name}>{project.peekDescription}</SectionHeading>
        <div className="detail-layout">
          <ProjectImage project={project} detail />
          <aside className="detail-facts surface" aria-label="Project facts">
            <p className="eyebrow">{project.sector}</p>
            {project.year && <p className="meta">{project.year}</p>}
            <h2>Technology</h2>
            {project.techs.length ? (
              <ul className="tags">{project.techs.map((technology) => <li key={technology}>{technology}</li>)}</ul>
            ) : <p>The implementation stack is unpublished.</p>}
            {project.websiteLink && <a className="action action-primary" href={project.websiteLink} target="_blank" rel="noopener noreferrer">Visit live site <ExternalLink size={16} aria-hidden="true" /></a>}
          </aside>
        </div>
        <div className="detail-story">
          <section><h2>Problem</h2><p>{project.problem}</p></section>
          <section><h2>Solution</h2><p>{project.solution}</p></section>
          <section><h2>Results</h2><p>{project.results}</p></section>
        </div>
      </article>
    </main>
  );
}
