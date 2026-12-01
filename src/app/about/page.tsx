import { Download } from "lucide-react";
import { JsonLd } from "@/components/common/JsonLd";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Reveal } from "@/components/common/Reveal";
import { SkillsSection } from "@/components/skills/SkillsSection";
import { pageMetadata, personId, site } from "@/config/site.config";

export const metadata = pageMetadata("/about", "About · Full-Stack Web Development & ERP", "Learn about Lin Htet Aung’s career from frontend engineering to full-stack development, including ERP, insurance, real estate, and open-source work.");

const milestones = [
  { year: "2023", title: "Frontend developer at BIGSOFT", text: "Worked on BAYON App v2, improving the real estate search experience and integrating interactive maps." },
  { year: "2024", title: "Freelance full-stack engineering", text: "Built POS and stock workflows for HP Tower ERP and worked on registration, progress tracking, and real-time chat for an education platform." },
  { year: "2024 onward", title: "Software engineering at Ace Data Systems", text: "Contributed to real estate and insurance platforms, including Tokio Marine Singapore’s digital products." },
];

export default function AboutPage() {
  return (
    <main id="main-content" className="page-shell">
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "ProfilePage",
        url: new URL("/about", site.url).href,
        mainEntity: { "@id": personId, "@type": "Person", name: site.name },
      }} />
      <SectionHeading title="About me">
        I’m Lin Htet Aung, a full-stack software engineer based in Chiang Mai, Thailand.
      </SectionHeading>
      <div className="about-grid">
        <section className="surface content-panel">
          <h2>Background</h2>
          <p>My work spans real estate, education, insurance, and business operations. I’ve built customer-facing interfaces, API services, and tools for workflows such as inventory, invoices, and approvals.</p>
          <p>I also maintain Cache Brain libraries for JavaScript developers working with caching and state synchronization.</p>
          <a className="action action-primary" href="/LinHtetAung_Resume.pdf" download><Download size={17} aria-hidden="true" /> Download résumé</a>
        </section>
        <section className="surface content-panel">
          <h2>How I work</h2>
          <p>I start by mapping what people need to accomplish and the information each step depends on. That helps me design the interface and the backend around the same workflow.</p>
          <p>I prefer concrete examples, clear data models, and early feedback from the people who will use the software.</p>
        </section>
      </div>
      <section className="content-section" aria-labelledby="career-title">
        <Reveal><h2 id="career-title">Career timeline</h2></Reveal>
        <ol className="surface career-list">
          {milestones.map(({ year, title, text }) => (
            <li key={title}><p className="eyebrow">{year}</p><div><h3>{title}</h3><p>{text}</p></div></li>
          ))}
        </ol>
      </section>
      <SkillsSection />
    </main>
  );
}
