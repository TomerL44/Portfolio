import { AsciiName } from "./ascii-name";
import { personalInfo, site } from "@/lib/data";

const NAME_LINES = [personalInfo.firstName, personalInfo.lastName];

export function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <AsciiName lines={NAME_LINES} label={personalInfo.name} />

      <div className="hero__top" data-hero-top>
        <span className="tag tag--solid">Portfolio</span>
        <span className="tag tag--solid">
          v{site.version} / {site.year}
        </span>
      </div>

      <div className="hero__stage" data-hero-stage aria-hidden="true" />

      <div className="hero__bottom" data-hero-bottom>
        <div className="hero__grid">
          <div className="hero__intro">
            <p className="hero__cmd">
              <span className="g">$</span> ./whoami
            </p>
            <h1 className="hero__role" id="hero-title">
              <span className="sr-only">{personalInfo.name}, </span>
              {personalInfo.title}
            </h1>
            <p className="hero__desc">{personalInfo.oneLiner}</p>
          </div>

          <dl className="kv">
            <div className="kv__row">
              <dt>Status</dt>
              <dd className="is-on">online</dd>
            </div>
            <div className="kv__row">
              <dt>Role</dt>
              <dd>{personalInfo.role}</dd>
            </div>
            <div className="kv__row">
              <dt>School</dt>
              <dd>
                <a href={personalInfo.schoolUrl} target="_blank" rel="noopener noreferrer">
                  {personalInfo.school} <span aria-hidden="true">↗</span>
                </a>
              </dd>
            </div>
            <div className="kv__row">
              <dt>Open to</dt>
              <dd>{personalInfo.openTo}</dd>
            </div>
            <div className="kv__row">
              <dt>{personalInfo.funKey}</dt>
              <dd>{personalInfo.funValue}</dd>
            </div>
          </dl>
        </div>

        <a className="hero__scroll" href="#about">
          Scroll to explore <span className="hero__arrow" aria-hidden="true">↓</span>
        </a>
      </div>
    </section>
  );
}
