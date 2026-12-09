import { useEffect, useRef, useState } from "react";

/* CHRIS'S PHONE POPUP
   A phone-shaped window. Chris answers immediately (first bubble at once, the
   others follow every `pace` ms). Clicking anywhere on the screen closes it,
   except the in-phone buttons that have their own action (see data/phone.js). */
export default function Phone({ phone, onClose, onGo }) {
  const stages = phone.stages || [phone];
  const [step, setStep] = useState(0);
  const stage = stages[step];
  const messages = stage.messages.map((m) => (typeof m === "string" ? { text: m } : m));
  const [shown, setShown] = useState(1);   // how many bubbles are visible
  const bodyRef = useRef(null);

  // reveal the bubbles one by one (restarts on every new stage)
  useEffect(() => {
    setShown(1);
    const pace = stage.pace || 900;
    const timers = messages.slice(1).map((_, i) => setTimeout(() => setShown(i + 2), (i + 1) * pace));
    return () => timers.forEach(clearTimeout);
  }, [step]); // eslint-disable-line react-hooks/exhaustive-deps

  // keep the newest bubble in view
  useEffect(() => {
    const el = bodyRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [shown]);

  const allShown = shown >= messages.length;
  const buttons = stage.buttons || [];

  const press = (e, b) => {
    e.stopPropagation();                                  // don't let the "click anywhere" close it
    if (b.action === "again") setStep((s) => Math.min(s + 1, stages.length - 1));
    else if (b.action === "go") onGo({ next: b.next, reset: b.reset });
    else onClose();
  };

  return (
    <div className="phone-backdrop" onClick={onClose}>
      <div className="phone" role="dialog" aria-label="Chris, the chatbot">
        <div className="phone-notch" />
        <div className="phone-header">
          <div className="phone-avatar">C</div>
          <div>
            <div className="phone-name">CHRIS</div>
            <div className="phone-status">● online</div>
          </div>
        </div>

        <div className="phone-body" ref={bodyRef}>
          {messages.slice(0, shown).map((m, i) => (
            <div key={`${step}-${i}`} className={`bubble${m.system ? " system" : ""}${m.small ? " small" : ""}`}>
              {m.text}
            </div>
          ))}
        </div>

        <div className="phone-footer">
          {buttons.length > 0 ? (
            allShown && (
              <div className="phone-buttons">
                {buttons.map((b, i) => (
                  <button key={i} onClick={(e) => press(e, b)}>{b.text}</button>
                ))}
              </div>
            )
          ) : (
            <div className="phone-hint">{stage.hint || "tap anywhere to close"}</div>
          )}
        </div>
      </div>
    </div>
  );
}
