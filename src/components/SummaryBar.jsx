// src/components/SummaryBar.jsx
import React from "react";

export default function SummaryBar({ total }) {
  return (
    <div className="summary-bar">
      {/* reuse the page .container for exact horizontal alignment,
          but margin will be reset by CSS below */}
      <div className="container summary-inner">
        <div className="summary-left">
          <strong>{total}</strong> selected
        </div>

        <div className="summary-right">
          <button className="continue-btn" disabled={total === 0}>
            Continue
          </button>
        </div>
      </div>
    </div>
  );
}
