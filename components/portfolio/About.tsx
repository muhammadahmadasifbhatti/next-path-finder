import { about, sections } from "@/constants/site";

export default function About() {
  return (
    <section
      className="section"
      id={sections.about.id}
      aria-labelledby="about-heading"
      tabIndex={-1}
    >
      <div className="wrap">
        <header className="section-head">
          <p className="kicker">{sections.about.kicker}</p>
          <h2 id="about-heading">{sections.about.title}</h2>
        </header>
        <div className="about-grid">
          <div className="about-copy">
            {about.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <aside className="facts" aria-label="Education and awards">
            <div className="fact">
              <h3>{about.education.label}</h3>
              <p className="fact-title">{about.education.school}</p>
              <p>{about.education.credential}</p>
              <p className="meta">
                {about.education.period}
                <span aria-hidden="true"> · </span>
                {about.education.detail}
              </p>
            </div>
            <div className="fact">
              <h3>{about.awards.label}</h3>
              <ul className="award-list">
                {about.awards.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
