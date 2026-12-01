import { ChevronRight, Code2, Database, Layers3 } from "lucide-react";
import Link from "next/link";
import { HeroSection } from "@/components/heroSection/HeroSection";
import { ProjectCard } from "@/components/projects/FeaturedProjectsSection";
import { LegacySectionLinks } from "@/components/common/LegacySectionLinks";
import { MagneticLink } from "@/components/common/MagneticLink";
import { Reveal } from "@/components/common/Reveal";
import { featuredProjects } from "@/config/projects.config";
import { pageMetadata } from "@/config/site.config";

export const metadata = pageMetadata("/", "Full-Stack Software Engineer in Chiang Mai", "Lin Htet Aung builds full-stack web applications, ERP workflows, and scalable software with Next.js, TypeScript, .NET, and Spring Boot.");

const strengths = [
  { icon: Code2, title: "Frontend engineering", stack: "Next.js, Nuxt.js, TypeScript" },
  { icon: Database, title: "Backend development", stack: "Express.js, Nest.js, .NET, Spring Boot" },
  { icon: Layers3, title: "Business workflows", stack: "ERP integrations, inventory, real-time features" },
];

export default function Home() {
  return (
    <main id="main-content" className="page-shell">
      <LegacySectionLinks />
      <HeroSection />
      <section className="home-section" aria-labelledby="featured-title">
        <Reveal className="section-top">
          <h2 id="featured-title">Selected work</h2>
          <Link className="text-link" href="/projects">All projects <ChevronRight size={18} aria-hidden="true" /></Link>
        </Reveal>
        <div className="project-grid home-projects">
          {featuredProjects.slice(0, 3).map((project, index) => (
            <Reveal key={project.slug} delay={index * 0.06}><ProjectCard project={project} /></Reveal>
          ))}
        </div>
      </section>
      <section className="home-section" aria-labelledby="skills-title">
        <Reveal className="section-top">
          <h2 id="skills-title">What I build</h2>
          <Link className="text-link" href="/about#stack">Full tech stack <ChevronRight size={18} aria-hidden="true" /></Link>
        </Reveal>
        <div className="strength-grid">
          {strengths.map(({ icon: Icon, title, stack }, index) => (
            <Reveal key={title} delay={index * 0.06}>
              <article className="surface strength">
                <Icon size={22} aria-hidden="true" />
                <div><h3>{title}</h3><p>{stack}</p></div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
      <section className="home-cta surface">
        <div><h2>Have a project in mind?</h2><p>Tell me what you’re building and where you need help.</p></div>
        <MagneticLink href="/contact">Get in touch</MagneticLink>
      </section>
    </main>
  );
}
