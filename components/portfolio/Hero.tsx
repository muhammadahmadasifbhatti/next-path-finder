import { ExternalLink } from "@/components/portfolio/ExternalLink";
import { hero, profileLinks, site } from "@/constants/site";

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="intro-heading">
      <div className="wrap">
        <p className="kicker rise">
          {hero.kicker}
          <span className="kicker-sep" aria-hidden="true">
            ·
          </span>
          {site.location}
        </p>
        <h1 id="intro-heading" className="rise rise-2">
          {site.givenName} <em>{site.familyName}</em>
        </h1>
        <p className="lede rise rise-3">{hero.lede}</p>
        <div className="actions rise rise-4">
          <a className="button button-primary" href={hero.primaryCta.href}>
            {hero.primaryCta.label}
          </a>
          <a
            className="button button-secondary"
            href={hero.secondaryCta.href}
            download={site.cvFilename}
          >
            {hero.secondaryCta.label}
          </a>
        </div>
        <div className="quick-links rise rise-4">
          {profileLinks.map((link) =>
            link.external ? (
              <ExternalLink key={link.href} href={link.href}>
                {link.label}
              </ExternalLink>
            ) : (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            )
          )}
        </div>
        <dl className="metrics">
          {hero.metrics.map((metric) => (
            <div className="metric" key={metric.label}>
              <dt>{metric.value}</dt>
              <dd>
                <span className="metric-label">{metric.label}</span>
                <span className="metric-detail">{metric.detail}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
