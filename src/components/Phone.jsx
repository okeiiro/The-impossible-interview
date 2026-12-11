import { useEffect, useRef, useState } from "react";

/* CHRIS'S PHONE POPUP
   A phone-shaped window. Chris answers immediately (first bubble at once, the
   others follow every `pace` ms). Clicking anywhere on the screen closes it,
   except the in-phone buttons that have their own action (see data/phone.js).
     phone   : one entry of PHONE (data/phone.js): { messages, pace, hint } or { stages: [...] }
     onClose : closes the popup
     onGo    : leaves the scene (used by buttons with action "go") */
export default function Phone({ phone, onClose, onGo }) {
  const stages = phone.stages || [phone];     // a simple entry counts as a single stage
  const [step, setStep] = useState(0);        // which stage is showing
  const stage = stages[step];
  // every message becomes an object, even when it was written as a plain string
  const messages = stage.messages.map((m) => (typeof m === "string" ? { text: m } : m));
  const [shown, setShown] = useState(1);      // how many bubbles are visible
  const bodyRef = useRef(null);               // the scrolling area of the phone

  // reveal the bubbles one by one (restarts on every new stage)
  useEffect(() => {
    setShown(1);                                // the first bubble is shown at once
    const pace = stage.pace || 900;             // delay between bubbles
    const timers = messages.slice(1).map((_, i) => setTimeout(() => setShown(i + 2), (i + 1) * pace));
    return () => timers.forEach(clearTimeout);  // cancel pending bubbles if the stage changes
  }, [step]); // eslint-disable-line react-hooks/exhaustive-deps

  // keep the newest bubble in view
  useEffect(() => {
    const el = bodyRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [shown]);

  const allShown = shown >= messages.length;   // buttons only appear once every bubble is shown
  const buttons = stage.buttons || [];

  // what an in-phone button does
  const press = (e, b) => {
    e.stopPropagation();                                  // don't let the "click anywhere" close it
    if (b.action === "again") setStep((s) => Math.min(s + 1, stages.length - 1));   // next stage
    else if (b.action === "go") onGo({ next: b.next, reset: b.reset });            // leave the scene
    else onClose();                                                                // "close"
  };

  return (
    // the dark backdrop covers the whole screen: clicking it closes the phone
    <div className="phone-backdrop" onClick={onClose}>
      <div className="phone" role="dialog" aria-label="Chris, the chatbot">
        <div className="phone-notch" />
        {/* header: avatar + chatbot name */}
        <div className="phone-header">
          <div className="phone-avatar">C</div>
          <div>
            <div className="phone-name">Chris</div>
          </div>
        </div>

        {/* the conversation: only the bubbles revealed so far */}
        <div className="phone-body" ref={bodyRef}>
          {messages.slice(0, shown).map((m, i) => (
            <div key={`${step}-${i}`} className={`bubble${m.system ? " system" : ""}${m.small ? " small" : ""}`}>
              {m.text}
            </div>
          ))}
        </div>

        {/* footer: the stage's buttons, or a hint to tap anywhere */}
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
