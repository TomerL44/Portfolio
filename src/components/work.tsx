import { SectionHeader } from "./section-header";
import { displayUrl, projects } from "@/lib/data";

export function Work() {
  return (
    <section className="section" id="work" aria-labelledby="work-title">
      <SectionHeader index="02" cmd="ls -la ~/work" id="work-title" />

      <ul className="projects">
        {projects.map((p, i) => {
          const url = p.liveUrl ?? p.githubUrl;
          return (
            <li key={p.title} className="reveal">
              <a className="proj" href={url} target="_blank" rel="noopener noreferrer">
                <span className="proj__idx">{String(i).padStart(2, "0")}</span>
                <span className="proj__name">{p.title}</span>
                <span className="proj__tag">{p.tag}</span>
                <span className="proj__arrow" aria-hidden="true">
                  ↗
                </span>
                <span className="proj__more">
                  <span className="proj__inner">
                    <span className="proj__desc">{p.description}</span>
                    <span className="proj__chips">
                      {p.techBadges.map((t) => (
                        <span key={t} className="chip">
                          {t}
                        </span>
                      ))}
                    </span>
                    <span className="proj__url">
                      <span className="proj__hook" aria-hidden="true">
                        ↳
                      </span>{" "}
                      {displayUrl(url)}
                      {p.liveUrl && (
                        <>
                          <span className="faint"> · src: </span>
                          {displayUrl(p.githubUrl)}
                        </>
                      )}
                    </span>
                  </span>
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
