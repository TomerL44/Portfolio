import { SectionHeader } from "./section-header";
import { connectLinks } from "@/lib/data";

export function Connect() {
  return (
    <section className="section" id="connect" aria-labelledby="connect-title">
      <SectionHeader index="03" cmd="./connect.sh" id="connect-title" />

      <ul className="links">
        {connectLinks.map((l, i) => (
          <li key={l.platform} className="reveal">
            <a
              className="link"
              href={l.href}
              {...(l.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            >
              <span className="link__idx">{String(i).padStart(2, "0")}</span>
              <span className="link__name">{l.platform}</span>
              <span className="link__handle">{l.handle}</span>
              <span className="link__arrow" aria-hidden="true">
                →
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
