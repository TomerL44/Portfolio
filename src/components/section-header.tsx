import { Fragment } from "react";
import { site } from "@/lib/data";

/** Highlights "~/" and "./" path segments in the accent color, like a shell prompt. */
function Command({ cmd }: { cmd: string }) {
  const parts = cmd.split(/(~\/|\.\/)/);
  return (
    <>
      {parts.map((p, i) =>
        p === "~/" || p === "./" ? (
          <span key={i} className="g">
            {p}
          </span>
        ) : (
          <Fragment key={i}>{p}</Fragment>
        ),
      )}
    </>
  );
}

export function SectionHeader({ index, cmd, id }: { index: string; cmd: string; id: string }) {
  return (
    <div className="sec-head reveal">
      <span className="sec-head__idx">{index}</span>
      <h2 className="sec-head__cmd" id={id}>
        <span className="sec-head__prompt">
          {site.user}@{site.host}:~$
        </span>{" "}
        <Command cmd={cmd} />
      </h2>
      <span className="sec-head__rule" aria-hidden="true" />
    </div>
  );
}
