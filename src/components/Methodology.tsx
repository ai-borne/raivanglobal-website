import { copy } from "../content";
import { depth } from "../extended";
import type { OpenDialog } from "../content";
import { Reveal, TextLink, useReveal } from "./UI";

// 113 × 37 = 4,181: one mark for every check in the framework.
const COLS = 113;
const ROWS = 37;

export default function Methodology({ openDialog }: { openDialog: OpenDialog }) {
  const [ref, visible] = useReveal<HTMLDivElement>(0.35);
  return (
    <section id="methodology" className="methodology" aria-labelledby="methodology-heading">
      <div className="shell">
        <h2 id="methodology-heading" className="sr-only">
          Our methodology
        </h2>
        <Reveal className="method-top">
          <p className="audit-number">{copy.methodology.number}</p>
          <div className="method-side">
            <p className="audit-caption">{copy.methodology.caption}</p>
            <p className="method-body">{copy.methodology.body}</p>
            <TextLink onClick={() => openDialog("methodology")}>{copy.methodology.action}</TextLink>
          </div>
        </Reveal>

        <div ref={ref} className={`field ${visible ? "is-live" : ""}`}>
          <div className="field-marks" aria-hidden="true">
            <svg viewBox={`0 0 ${COLS} ${ROWS}`}>
              <defs>
                <pattern id="mark" width="1" height="1" patternUnits="userSpaceOnUse">
                  <circle cx="0.5" cy="0.5" r="0.17" />
                </pattern>
              </defs>
              <rect width={COLS} height={ROWS} fill="url(#mark)" />
            </svg>
            <span className="field-weak" />
          </div>
          <p className="field-line">{depth.weakness}</p>
        </div>

        <div className="method-foot">
          <ul>
            {depth.facts.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
          <p className="method-note">{copy.methodology.note}</p>
        </div>
      </div>
    </section>
  );
}
