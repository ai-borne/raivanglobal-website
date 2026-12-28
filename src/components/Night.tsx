import { useEffect, useRef, useState } from "react";
import { images } from "../content";
import { night as c } from "../extended";

// Position is counted in scenes: four moments, the failure, then RAIVAN's turn.
const FAILED = c.steps.length;
const TURN = FAILED + 1;
// How far into a moment its reason appears.
const REASON = 0.4;

/**
 * One night, minute by minute. Scrolling moves the clock: each moment shows what
 * happened, then the gap that caused it. The equipment works, the security does
 * not. Then RAIVAN runs the same night, the four gaps close and the grounds
 * light up. Without motion or JavaScript it reads as a plain list.
 */
export default function Night() {
  const outer = useRef<HTMLDivElement>(null);
  const [live, setLive] = useState(false);
  const [step, setStep] = useState(0);
  const [reached, setReached] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setLive(true);
    let frame = 0;
    const update = () => {
      frame = 0;
      if (!outer.current) return;
      const box = outer.current.getBoundingClientRect();
      const p = -box.top / Math.max(1, box.height - window.innerHeight);
      const at = Math.min(1, Math.max(0, p)) * (TURN + 1);
      setStep(Math.min(TURN, Math.floor(at)));
      // How many gaps have been explained so far.
      setReached(Math.min(FAILED, Math.floor(at + 1 - REASON)));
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

  const scene = !live || step === FAILED - 1 || step === FAILED ? "is-lit" : step === TURN ? "is-lit is-ready" : "";
  return (
    <section id="night" className={`night ${live ? "is-live" : ""} ${live && step >= FAILED ? "is-told" : ""}`} aria-labelledby="night-heading">
      <div ref={outer} className="night-scroll">
        <div className="night-stage">
          <div className={`night-image ${scene}`} aria-hidden="true">
            {([images.nightDark, images.nightLit, images.nightReady] as const).map((img, i) => (
              <img
                key={img.src}
                className={["", "night-lit", "night-ready"][i]}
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
                    <p className={`night-why ${reached > i ? "is-on" : ""}`}>{s.why}</p>
                  </li>
                ))}
              </ol>
              <div className={`night-end ${step === FAILED ? "is-on" : ""}`}>
                <p className="night-end-line">{c.end}</p>
                <p className="night-close">{c.endNote}</p>
              </div>
              <div className={`night-end ${step === TURN ? "is-on" : ""}`}>
                <p className="night-end-line">{c.turn}</p>
                <p className="night-close">{c.turnNote}</p>
              </div>
            </div>
            <ul className={`night-rail ${step === TURN ? "is-closed" : ""}`} aria-hidden="true">
              {c.steps.map((s, i) => (
                <li key={s.part} className={reached > i ? "is-reached" : ""} style={{ ["--i" as string]: i }}>
                  <span>{s.part}</span>
                  <b className="rail-gap">{s.gap}</b>
                  <b className="rail-after">{s.after}</b>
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
