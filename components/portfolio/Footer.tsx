import { ExternalLink } from "@/components/portfolio/ExternalLink";
import { site } from "@/constants/site";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div>
          <p className="footer-name">{site.name}</p>
          <p className="meta">
            {site.role}
            <span aria-hidden="true"> · </span>
            {site.location}
          </p>
        </div>
        <div className="footer-links">
          <a href={site.emailHref}>{site.email}</a>
          <a href={site.phoneHref}>{site.phone}</a>
          <ExternalLink href={site.github}>GitHub</ExternalLink>
          <ExternalLink href={site.linkedin}>LinkedIn</ExternalLink>
          <a href={site.cvHref} download={site.cvFilename}>
            Download CV
          </a>
        </div>
      </div>
    </footer>
  );
}
