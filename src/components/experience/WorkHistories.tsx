import { Reveal } from "@/components/common/Reveal";
import { experiences } from "@/config/experience.config";
import type { Experience } from "@/type";

export function ExperienceCard({ date, position, title, company, description, skills }: Experience) {
  return (
    <article className="experience-card">
      <p className="meta">{date}</p>
      <div className="experience-content">
        <h3>{title}</h3>
        <p className="experience-role">{position}</p>
        <p className="experience-company">{company}</p>
        <p>{description}</p>
        <ul className="tags" aria-label="Technologies">
          {skills.map((skill) => <li key={skill}>{skill}</li>)}
        </ul>
      </div>
    </article>
  );
}

export function WorkHistories() {
  return (
    <section className="content-section" aria-labelledby="work-history-title">
      <Reveal><h2 id="work-history-title">Work history</h2></Reveal>
      <ol className="surface timeline">
        {experiences.map((experience) => (
          <li key={experience.title}><ExperienceCard {...experience} /></li>
        ))}
      </ol>
    </section>
  );
}
