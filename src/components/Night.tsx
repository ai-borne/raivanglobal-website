import { useEffect, useRef, useState } from "react";
import { images } from "../content";
import { night as c } from "../extended";

const LAST = c.steps.length;

/**
 * One night, minute by minute. Scrolling moves the clock; the equipment works,
 * the response does not, and a light comes on in the house. Without motion or
 * JavaScript it reads as a plain list.
 */
export default function Night() {
  const outer = useRef<HTMLDivElement>(null);
  const [live, setLive] = useState(false);
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setLive(true);
    let frame = 0;
    const update = () => {
      frame = 0;
      if (!outer.current) return;
      const box = outer.current.getBoundingClientRect();
      const p = -box.top / Math.max(1, box.height - window.innerHeight);
      setStep(Math.min(LAST, Math.max(0, Math.floor(p * (LAST + 1)))));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  const lit = !live || step >= LAST - 1;
  return (
    <section id="night" className={`night ${live ? "is-live" : ""}`} aria-labelledby="night-heading">
      <div ref={outer} className="night-scroll">
        <div className="night-stage">
          <div className={`night-image ${lit ? "is-lit" : ""}`} aria-hidden="true">
            {([images.nightDark, images.nightLit] as const).map((img, i) => (
              <img
                key={img.src}
                className={i ? "night-lit" : ""}
                src={img.src}
                srcSet={`${img.small} 760w, ${img.src} 1254w`}
                sizes="(max-width: 1023px) 100vw, 64vw"
                alt=""
                width={1254}
                height={1254}
                loading="lazy"
                decoding="async"
              />
            ))}
          </div>
          <div className="shell night-copy">
            <h2 id="night-heading">{c.title}</h2>
            <div className="night-scene">
              <ol className="night-steps">
                {c.steps.map((s, i) => (
                  <li key={s.time} className={step === i ? "is-on" : ""}>
                    <time className="night-time">{s.time}</time>
                    <p className="night-event">{s.event}</p>
                    <p className="night-verdict sr-live">
                      {s.part}: {s.verdict.toLowerCase()}
                    </p>
                  </li>
                ))}
              </ol>
              <div className={`night-end ${step === LAST ? "is-on" : ""}`}>
                <p className="night-end-line">{c.end}</p>
                <p className="night-close">{c.close}</p>
              </div>
            </div>
            <ul className="night-rail" aria-hidden="true">
              {c.steps.map((s, i) => (
                <li key={s.part} className={`${step >= i ? "is-reached" : ""} ${s.held ? "" : "is-failed"}`}>
                  <span>{s.part}</span>
                  <b>{s.verdict}</b>
                </li>
              ))}
            </ul>
            <p className="night-note">{c.note}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
