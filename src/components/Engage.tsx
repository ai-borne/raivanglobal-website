import { images } from "../content";
import { engage as c } from "../extended";
import { Reveal } from "./UI";

/** One shared start, told as the client will live it, then one choice. */
export default function Engage() {
  return (
    <section id="engage" className="engage" aria-labelledby="engage-heading">
      <Reveal className="shell section-head">
        <h2 id="engage-heading">{c.title}</h2>
        <p className="lede">{c.body}</p>
      </Reveal>
      <div className="shell">
        <Reveal className="engage-start">
          <div className="engage-photo">
            <img
              src={images.site.src}
              srcSet={`${images.site.small} 800w, ${images.site.src} 2000w`}
              sizes="(max-width: 1023px) 100vw, 60vw"
              alt="A hand tracing a route across a building plan in a shaft of light"
              width={2000}
              height={1333}
              loading="lazy"
              decoding="async"
            />
          </div>
          <div className="engage-steps">
            <h3>{c.start.title}</h3>
            <ol>
              {c.start.steps.map((s) => (
                <li key={s.name}>
                  <span className="engage-when">{s.when}</span>
                  <span className="engage-name">{s.name}</span>
                  <p>{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </Reveal>

        <h3 className="engage-choice">{c.choice}</h3>
        <ul className="models">
          {c.models.map((m) => (
            <li key={m.name}>
              <h4 className="model-plain">{m.plain}</h4>
              <p className="model-name">{m.name}</p>
              <p className="model-text">{m.text}</p>
              <p className="model-suits">
                <span>{c.suitsLabel}</span>
                {m.suits}
              </p>
            </li>
          ))}
        </ul>
        <p className="section-note">{c.note}</p>
      </div>
    </section>
  );
}
