import { engage as c } from "../extended";
import { Reveal } from "./UI";

// Each model drawn over one year. Positions are months from the start.
const at = (month: number) => ({ left: `${(month / 12) * 100}%` });

function Assessment() {
  return (
    <span className="yr-block" style={{ left: 0, width: `${(1.1 / 12) * 100}%` }}>
      <em>Assessment</em>
    </span>
  );
}

const lines = [
  <>
    <Assessment />
    <span className="yr-point" style={at(4.1)}><em>Follow-up review</em></span>
  </>,
  <>
    <Assessment />
    <span className="yr-thread" style={at(1.1)} />
    <span className="yr-point" style={at(6)}><em>Re-audit</em></span>
    <span className="yr-point is-end" style={at(12)}><em>Re-audit</em></span>
  </>,
  <>
    <Assessment />
    <span className="yr-solid" style={at(1.1)}><em>Day-to-day oversight</em></span>
  </>,
];

export default function Engage() {
  return (
    <section id="engage" className="engage" aria-labelledby="engage-heading">
      <Reveal className="shell section-head">
        <h2 id="engage-heading">{c.title}</h2>
        <p className="lede">{c.body}</p>
      </Reveal>
      <div className="shell">
        <ol className="models">
          {c.models.map((m, i) => (
            <Reveal as="li" key={m.name}>
              <h3>{m.name}</h3>
              <div className="model-text">
                <p>{m.text}</p>
                <p>{m.detail}</p>
              </div>
              <div className="year" aria-hidden="true">
                {lines[i]}
              </div>
            </Reveal>
          ))}
        </ol>
        <div className="year-scale" aria-hidden="true">
          <span>Start</span>
          <span>6 months</span>
          <span>12 months</span>
        </div>
        <p className="section-note">{c.note}</p>
      </div>
    </section>
  );
}
