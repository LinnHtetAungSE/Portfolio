import { WorkHistories } from "@/components/experience/WorkHistories";
import Link from "next/link";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Reveal } from "@/components/common/Reveal";
import { MagneticLink } from "@/components/common/MagneticLink";
import { pageMetadata } from "@/config/site.config";

export const metadata = pageMetadata("/experience", "Software Engineering Experience with Myanmar Teams", "Explore Lin Htet Aung’s experience building software for teams in Myanmar, including ERP and learning platforms, real estate, insurance, and full-stack web development.");

const services = [
  { title: "Full-stack web development", text: "Build or extend a web application, from responsive interfaces to APIs and data workflows." },
  { title: "ERP and operations tools", text: "Connect order, inventory, and accounting workflows so teams can work with the same operational records." },
  { title: "Existing application improvements", text: "Improve validation, integrations, performance, and usability in an application already in production." },
];

const questions = [
  { question: "Can you work with an existing codebase?", answer: "Yes. I’ve maintained production applications and added features to existing systems. I start by reviewing the current workflow, architecture, and release constraints." },
  { question: "Can you build custom ERP workflows?", answer: "Yes. My ERP work includes invoicing, stock movements, goods receipts, and accounting integration. We can start with one workflow and define how it connects to the rest of the business." },
  { question: "What should I include in a project inquiry?", answer: "Share the workflow you want to improve, who uses it, any existing software involved, and your target timeline." },
];

export default function ExperiencePage() {
  return (
    <main id="main-content" className="page-shell">
      <SectionHeading title="Software engineering experience">
        I’ve worked on software projects for teams in Myanmar, including ERP and learning platforms. My experience also includes <Link className="inline-link" href="/projects/brick-ledger" prefetch={false}>Brick Ledger’s real estate platform</Link> and digital products for Tokio Marine Singapore, as well as freelance ERP and education applications.
      </SectionHeading>
      <section aria-labelledby="services-title">
        <Reveal className="section-top"><h2 id="services-title">Services</h2></Reveal>
        <div className="strength-grid">
          {services.map(({ title, text }) => <article key={title} className="surface content-panel"><h3>{title}</h3><p>{text}</p></article>)}
        </div>
      </section>
      <WorkHistories />
      <section className="content-section" aria-labelledby="faq-title">
        <Reveal><h2 id="faq-title">Frequently asked questions</h2></Reveal>
        <div className="surface faq">
          {questions.map(({ question, answer }) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}
        </div>
      </section>
      <section className="home-cta surface">
        <div><h2>Let’s discuss your project</h2><p>Share your goals, scope, and timeline.</p></div>
        <MagneticLink href="/contact">Get in touch</MagneticLink>
      </section>
    </main>
  );
}
