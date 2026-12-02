import { personalInfo, site } from "@/lib/data";

export function Footer() {
  return (
    <footer className="footer">
      <div className="cta reveal">
        <p className="cta__cmd">
          <span className="g">$</span> open resume.pdf
        </p>
        <a className="resume" href={personalInfo.resumeUrl} target="_blank" rel="noopener noreferrer">
          <span>Resume</span>
          <span className="resume__arrow" aria-hidden="true">
            ↗
          </span>
        </a>
      </div>
      <div className="footer__row">
        <span className="faint">{"// EOF"}</span>
        <a className="footer__top" href="#top">
          ^ back to top
        </a>
        <span className="faint">
          build {site.build} · {site.year}
        </span>
      </div>
    </footer>
  );
}
