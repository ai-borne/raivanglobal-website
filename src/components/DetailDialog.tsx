import { useEffect, useRef } from "react";
import { XIcon } from "@phosphor-icons/react";
import { legalName, stages } from "../content";
import { depth } from "../extended";
import type { DialogKind } from "../content";
import { Wordmark } from "./UI";
const titles: Record<DialogKind, string> = {
  methodology: "Our methodology",
  privacy: "Privacy and discretion",
};

export default function DetailDialog({
  kind,
  onClose,
}: {
  kind: DialogKind | null;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const isOpen = kind !== null;
  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (kind && !dialog.open) dialog.showModal();
    if (kind) {
      dialog.scrollTop = 0;
      dialog
        .querySelector<HTMLButtonElement>(".dialog-close")
        ?.focus({ preventScroll: true });
    }
    if (!kind && dialog.open) dialog.close();
  }, [kind]);
  useEffect(() => {
    if (!isOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [isOpen]);
  return (
    <dialog
      ref={ref}
      className="detail-dialog"
      aria-labelledby="detail-title"
      onClose={onClose}
      onKeyDown={(event) => {
        if (event.key !== "Tab") return;
        const controls = event.currentTarget.querySelectorAll<HTMLElement>(
          'button:not([disabled]), a[href], input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex="0"]',
        );
        const first = controls[0];
        const last = controls[controls.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first?.focus();
        }
      }}
      onClick={(event) => {
        if (event.target === ref.current) {
          const bounds = ref.current.getBoundingClientRect();
          if (
            event.clientX < bounds.left ||
            event.clientX > bounds.right ||
            event.clientY < bounds.top ||
            event.clientY > bounds.bottom
          )
            onClose();
        }
      }}
    >
      {kind && (
        <div className="dialog-content">
          <header className="dialog-header flex items-center justify-between gap-6">
            <Wordmark className="dialog-brand" />
            <button
              type="button"
              className="dialog-close flex items-center justify-center"
              onClick={onClose}
              aria-label="Close dialog"
              autoFocus
            >
              <XIcon size={25} weight="light" aria-hidden="true" />
            </button>
          </header>
          <h2 id="detail-title">{titles[kind]}</h2>
          <div className="dialog-body mt-8">
            {kind === "methodology" && (
              <>
                <p>
                  Six stages of security assurance, selected to suit the risks,
                  environment and agreed scope of each engagement.
                </p>
                <ol className="dialog-stages my-9">
                  {stages.map((stage) => (
                    <li key={stage.name}>
                      <h3>{stage.name}</h3>
                      <p>{stage.description}</p>
                    </li>
                  ))}
                </ol>
                <p className="fine-print">
                  4,181 checks, including cross-filed checks, across 16
                  categories and 184 subcategories. {depth.coverage}{" "}
                  Controlled exercises are conducted only within an authorised,
                  agreed scope. They do not guarantee performance in actual
                  threats.
                </p>
              </>
            )}
            {kind === "privacy" && (
              <>
                <p>This website is operated by {legalName}.</p>
                <p>
                  We do not publish client identities or details of their
                  security arrangements.
                </p>
                <p>
                  When you request a consultation, we ask only for your name, one
                  way to reach you and whether the enquiry is personal or for a
                  business. It is sent to us by email, through our hosting and
                  email providers, and used only to reply to you.
                </p>
                <p>
                  This website sets no cookies and uses no advertising or
                  analytics trackers. To have your details deleted, tell us when
                  we contact you.
                </p>
              </>
            )}
          </div>
          <div className="dialog-foot mt-16 border-t border-line pt-6">
            Independent Security Advisory &amp; Assurance
          </div>
        </div>
      )}
    </dialog>
  );
}
