/* eslint-disable @next/next/no-img-element -- pixel art must stay unoptimised (image-rendering: pixelated) */
import { SectionHeader } from "./section-header";
import { aboutLines, aboutMeta, personalInfo } from "@/lib/data";

function Line({ text }: { text: string }) {
  if (text.startsWith("#")) {
    const level = text.match(/^#+/)?.[0] ?? "#";
    return (
      <>
        <span className="g">{level}</span>
        <span className="file__h">{text.slice(level.length)}</span>
      </>
    );
  }
  return <>{text}</>;
}

export function About() {
  return (
    <section className="section" id="about" aria-labelledby="about-title">
      <SectionHeader index="01" cmd="cat ~/about.md" id="about-title" />

      <div className="about">
        <div className="about__main">
          <div className="file reveal">
            <div className="file__bar">
              <span>about.md</span>
              <span className="faint">{aboutLines.length} lines</span>
            </div>
            <ol className="file__body">
              {aboutLines.map((text, i) => (
                <li key={i}>
                  <span className="file__ln" aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="file__txt">
                    <Line text={text} />
                  </span>
                </li>
              ))}
            </ol>
          </div>

          <dl className="meta reveal">
            <div>
              <dt>Name</dt>
              <dd>{aboutMeta.name}</dd>
            </div>
            <div>
              <dt>Role</dt>
              <dd>{aboutMeta.role}</dd>
            </div>
            <div>
              <dt>School</dt>
              <dd>
                <a href={personalInfo.schoolUrl} target="_blank" rel="noopener noreferrer">
                  {personalInfo.school} <span aria-hidden="true">↗</span>
                </a>
              </dd>
            </div>
            <div>
              <dt>Stack</dt>
              <dd>{aboutMeta.stack.join(" · ")}</dd>
            </div>
            <div>
              <dt>Interests</dt>
              <dd>{aboutMeta.interests.join(" · ")}</dd>
            </div>
          </dl>
        </div>

        <figure className="pfp reveal">
          <div className="pfp__bar">
            <span className="pfp__dots" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            <span className="faint">tomer.webp</span>
          </div>
          <div className="pfp__img">
            <img
              src={personalInfo.portrait}
              alt="Pixel-art portrait of Tomer on a starry background"
              width={512}
              height={512}
              loading="lazy"
              decoding="async"
            />
            <span className="pfp__scan" aria-hidden="true" />
          </div>
          <figcaption>portrait · rendered 1:1</figcaption>
        </figure>
      </div>
    </section>
  );
}
