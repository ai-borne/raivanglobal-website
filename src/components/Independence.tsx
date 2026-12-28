import { independence as c } from "../extended";
import { Reveal } from "./UI";

/** Daylight after the night: everyone answers for a part, no one for the whole. */
export default function Independence() {
  return (
    <section id="independence" className="independence" aria-labelledby="independence-heading">
      <div className="shell">
        <Reveal>
          <ul className="answers">
            {c.providers.map((p) => (
              <li key={p.name}>
                {p.name} <span>{p.role}</span>
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal className="answers-turn">
          <h2 id="independence-heading">{c.title}</h2>
          <p className="lede">{c.body}</p>
        </Reveal>
        <Reveal className="commitments">
          <ul>
            {c.commitments.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
          <div className="commitments-close">
            <p>{c.close}</p>
            <p>{c.note}</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
