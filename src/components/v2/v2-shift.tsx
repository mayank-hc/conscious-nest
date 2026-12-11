import { useState } from "react";

const views = {
  today: {
    label: "The cycle today",
    items: ["You react, then regret it", "A strong-willed child", "Not on the same team", "You carry the invisible load"],
  },
  shift: {
    label: "The conscious shift",
    items: ["Recognise your triggers before they take over", "Pause, regulate yourself and respond rather than react", "Hold boundaries with warmth, clarity and consistency", "Repair after difficult moments without getting stuck in guilt"],
  },
};

type View = keyof typeof views;
const order: View[] = ["today", "shift"];

export function V2Shift() {
  const [view, setView] = useState<View>("today");
  return (
    <div className="wrap v2-shift">
      <p className="v2-shift-kicker">Where are you today?</p>
      <div className="v2-shift-tabs" role="tablist" aria-label="Before and after coaching">
        {order.map((key) => (
          <button key={key} type="button" role="tab" aria-selected={view === key} className={view === key ? "on" : ""} onClick={() => setView(key)}>
            {views[key].label}
          </button>
        ))}
      </div>
      <ul key={view} className={`v2-shift-list ${view}`} role="tabpanel">
        {views[view].items.map((item) => <li key={item}>{item}</li>)}
      </ul>
    </div>
  );
}
