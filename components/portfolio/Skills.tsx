import { sections, skills } from "@/constants/site";

export default function Skills() {
  return (
    <section
      className="section"
      id={sections.skills.id}
      aria-labelledby="skills-heading"
      tabIndex={-1}
    >
      <div className="wrap">
        <header className="section-head">
          <p className="kicker">{sections.skills.kicker}</p>
          <h2 id="skills-heading">{sections.skills.title}</h2>
        </header>
        <div className="skill-grid">
          {skills.map((group) => (
            <div className="skill-group" key={group.label}>
              <h3>{group.label}</h3>
              <p>{group.items.join(" · ")}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
