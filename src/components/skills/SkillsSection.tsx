import Image from "next/image";
import { Reveal } from "@/components/common/Reveal";
import { skills } from "@/config/skills.config";

export function SkillsSection() {
  return (
    <section id="stack" className="content-section" aria-labelledby="stack-title">
      <Reveal><h2 id="stack-title">Tech stack & tools</h2></Reveal>
      <ul className="skill-grid">
        {skills.map((skill, index) => (
          <li key={skill.name}>
            <Reveal delay={(index % 4) * 0.045}>
              <div className="surface skill-item">
                <Image src={skill.icon} alt="" width={26} height={26} className="skill-icon" />
                <div>
                  <h3>{skill.name}</h3>
                  <p className="meta">Using since {skill.since}</p>
                </div>
              </div>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
