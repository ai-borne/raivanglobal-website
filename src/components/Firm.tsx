import { copy, images } from "../content";
import { firmPartners } from "../extended";
import { Reveal } from "./UI";

export default function Firm() {
  return (
    <section id="firm" className="firm" aria-labelledby="firm-heading">
      <div className="shell firm-grid">
        <Reveal className="firm-images">
          <img
            className="firm-main"
            src={images.planning.src}
            srcSet={`${images.planning.small} 800w, ${images.planning.src} 1254w`}
            sizes="(max-width: 1023px) 100vw, 44vw"
            alt="A hand resting on an architectural floor plan"
            width={1254}
            height={1254}
            loading="lazy"
            decoding="async"
          />
          <img
            className="firm-detail"
            src={images.shoulder.small}
            alt="A Special Forces shoulder title"
            width={images.shoulder.width}
            height={images.shoulder.height}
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
