import { useState } from "react";
import type { FormEvent } from "react";
import { copy } from "../content";
import type { OpenDialog } from "../content";
import { enquiry as c } from "../extended";
import { ConsultationButton, Reveal } from "./UI";

type State = "idle" | "sending" | "sent" | "failed";

export default function Contact({ openDialog }: { openDialog: OpenDialog }) {
  const [state, setState] = useState<State>("idle");

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (state === "sending") return;
    const data = Object.fromEntries(new FormData(event.currentTarget));
    setState("sending");
    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      setState(response.ok ? "sent" : "failed");
    } catch {
      setState("failed");
    }
  };

  return (
    <section id="contact" className="contact" aria-labelledby="contact-heading">
      <Reveal className="shell contact-grid">
        <div>
          <h2 id="contact-heading">
            It begins with
            <br />a conversation.
          </h2>
          <p className="contact-body">{copy.contact.body}</p>
        </div>
        <div aria-live="polite">
          {state === "sent" ? (
            <div className="enquiry-sent">
              <h3>{c.sentTitle}</h3>
              <p>{c.sent}</p>
            </div>
          ) : (
            <form className="enquiry" method="post" action="/api/enquiry" onSubmit={submit}>
              <label>
                <span>{c.name}</span>
                <input name="name" type="text" autoComplete="name" required maxLength={120} />
              </label>
              <label>
                <span>{c.contact}</span>
                <input name="contact" type="text" autoComplete="email" required minLength={5} maxLength={160} />
              </label>
              <fieldset>
                <legend>{c.kind}</legend>
                {c.kinds.map((k, i) => (
                  <label key={k}>
                    <input type="radio" name="kind" value={i ? "business" : "private"} defaultChecked={i === 0} />
                    <span>{k}</span>
                  </label>
                ))}
              </fieldset>
              {/* Left empty by people, filled by bots. */}
              <div className="enquiry-trap" aria-hidden="true">
                <label>
                  Website
                  <input name="website" type="text" tabIndex={-1} autoComplete="off" />
                </label>
              </div>
              <ConsultationButton
                busy={state === "sending"}
                label={state === "sending" ? c.sending : copy.contact.action}
              />
              {state === "failed" && <p className="enquiry-failed">{c.failed}</p>}
              <p className="enquiry-note">
                {c.caution}{" "}
                <button type="button" onClick={() => openDialog("privacy")}>
                  Privacy
                </button>
              </p>
            </form>
          )}
        </div>
      </Reveal>
    </section>
  );
}
