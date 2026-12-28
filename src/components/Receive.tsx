import { useEffect, useRef, useState } from "react";
import { receive as c, sheet } from "../extended";
import { Reveal, Wordmark } from "./UI";

/**
 * The deliverable, shown rather than described: one finding that fills in as
 * the reader moves from the report, to the plan, to the retest.
 */
export default function Receive() {
  const steps = useRef<HTMLOListElement>(null);
  // Complete by default, so the sheet reads in full without JavaScript.
  const [stage, setStage] = useState(2);

  useEffect(() => {
    const list = steps.current;
    if (!list || !window.matchMedia("(min-width: 1024px)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setStage(0);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries)
          if (e.isIntersecting) setStage(Array.from(list.children).indexOf(e.target));
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    Array.from(list.children).forEach((li) => observer.observe(li));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="receive" className="receive" aria-labelledby="receive-heading">
      <Reveal className="shell">
        <h2 id="receive-heading">{c.title}</h2>
      </Reveal>
      <div className="shell receive-grid">
        <ol ref={steps} className="receive-steps">
          {c.steps.map((s, i) => (
            <li key={s.name} className={stage === i ? "is-on" : ""}>
              <h3>{s.name}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
        <figure className="sheet-wrap">
          <div className="sheet" data-stage={stage}>
            <div className="sheet-head">
              <Wordmark />
              <span>{sheet.mark}</span>
            </div>
            <p className="sheet-title">{sheet.title}</p>
            <div className="sheet-marks">
              <span className="sheet-rating">{sheet.rating}</span>
              <ol aria-label="Status">
                {sheet.status.map((s, i) => (
                  <li key={s} className={stage === i ? "is-now" : ""}>
                    {s}
                  </li>
                ))}
              </ol>
            </div>
            <dl>
              {sheet.rows.map((r) => (
                <div key={r.label} className={stage >= r.from ? "is-filled" : ""}>
                  <dt>{r.label}</dt>
                  <dd>{r.value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <figcaption>{sheet.note}</figcaption>
        </figure>
      </div>
      <div className="shell">
        <p className="receive-note">{c.note}</p>
      </div>
    </section>
  );
}
