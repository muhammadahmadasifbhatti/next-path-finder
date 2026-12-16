import { experience, sections } from "@/constants/site";

export default function Experience() {
  return (
    <section
      className="section"
      id={sections.experience.id}
      aria-labelledby="experience-heading"
      tabIndex={-1}
    >
      <div className="wrap">
        <header className="section-head">
          <p className="kicker">{sections.experience.kicker}</p>
          <h2 id="experience-heading">{sections.experience.title}</h2>
        </header>
        <div className="orgs">
          {experience.map((job) => (
            <article className="org" key={job.organization}>
              <h3>{job.organization}</h3>
              {job.roles.map((role) => (
                <div className="role" key={role.title}>
                  <div className="role-line">
                    <p className="role-title">{role.title}</p>
                    <p className="role-when">
                      {role.period}
                      <span aria-hidden="true"> · </span>
                      <span className="sr-only">, </span>
                      {role.location}
                    </p>
                  </div>
                  <ul className="points">
                    {role.highlights.map((highlight) => (
                      <li key={highlight}>{highlight}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
