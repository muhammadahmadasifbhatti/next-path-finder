import { ExternalLink } from "@/components/portfolio/ExternalLink";
import { sections, selectedWork } from "@/constants/site";

export default function SelectedWork() {
  return (
    <section
      className="section"
      id={sections.work.id}
      aria-labelledby="work-heading"
      tabIndex={-1}
    >
      <div className="wrap">
        <header className="section-head">
          <p className="kicker">{sections.work.kicker}</p>
          <h2 id="work-heading">{sections.work.title}</h2>
        </header>
        <ol className="work-list">
          {selectedWork.map((item) => (
            <li className="work-item" key={item.id}>
              <div className="work-index" aria-hidden="true" />
              <div className="work-main">
                <h3>
                  {item.link ? (
                    <ExternalLink href={item.link.href}>
                      {item.title}
                    </ExternalLink>
                  ) : (
                    item.title
                  )}
                </h3>
                <p className="meta">{item.meta}</p>
                <p className="summary">{item.summary}</p>
                {item.points.length > 0 ? (
                  <ul className="points">
                    {item.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                ) : null}
                {item.stack.length > 0 ? (
                  <ul className="stack">
                    {item.stack.map((tech) => (
                      <li key={tech}>{tech}</li>
                    ))}
                  </ul>
                ) : null}
              </div>
              <dl className="outcomes">
                {item.outcomes.map((outcome) => (
                  <div className="outcome" key={outcome.label}>
                    <dt>{outcome.value}</dt>
                    <dd>{outcome.label}</dd>
                  </div>
                ))}
              </dl>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
