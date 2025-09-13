import React from "react";

export default function Tabs({ tabs, active, onChange, counts = {} }) {
  return (
    <div className="tabs">
      {tabs.map(t => (
        <button
          key={t.id}
          className={`tab ${active === t.id ? "active" : ""}`}
          onClick={() => onChange(t.id)}
        >
          <span>{t.label}</span>
          <span className="count">{counts[t.id] || 0}</span>
        </button>
      ))}
    </div>
  );
}
