import { copy, images } from "../content";
import { firmPartners } from "../extended";
import { Reveal } from "./UI";

export default function Firm() {
  return (
    <section id="firm" className="firm" aria-labelledby="firm-heading">
      <div className="shell firm-grid">
        <Reveal as="figure" className="firm-image">
          <img
            src={images.heritage.src}
            srcSet={`${images.heritage.small} 800w, ${images.heritage.src} ${images.heritage.width}w`}
            sizes="(max-width: 1023px) 100vw, 46vw"
            alt="A folded shirt with a Special Forces shoulder title, resting on an architectural floor plan beside a pencil"
            width={images.heritage.width}
            height={images.heritage.height}
            loading="lazy"
            decoding="async"
          />
        </Reveal>
        <Reveal className="firm-text">
          <h2 id="firm-heading">
            Special Forces experience.
            <br />A culture of discretion.
          </h2>
          <div className="firm-body">
            {copy.firm.paragraphs.map((text) => (
              <p key={text}>{text}</p>
            ))}
            <p className="firm-partners">{firmPartners}</p>
          </div>
          <div className="confidentiality">
            <h3>{copy.firm.confidentiality}</h3>
            <p>{copy.firm.note}</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
