import React, { useEffect } from "react";

import "../styles/Modal.css"; // add styles

export default function Modal({ dish, selectedMap, onToggleSelect, closeModal }) {
  // Close on ESC
  useEffect(() => {
    const handleEsc = (e) => e.key === "Escape" && closeModal();
    document.addEventListener("keydown", handleEsc);
    return () => document.removeEventListener("keydown", handleEsc);
  }, [closeModal]);

  return (
<div className="modal-overlay" onClick={closeModal}>
  <div
    className="modal-sheet"
    onClick={(e) => e.stopPropagation()}
  >
    <div className="container modal-inner">
      <div className="modal-header">
        <span className="close" onClick={closeModal}>✕</span>
      </div>

      <div className="modal-content">
        <div className="modal-info">
          <h2>{dish.name}</h2>
          <span className="type">{dish.type === "VEG" ? "🌱 Veg" : "🍗 Non-Veg"}</span>
          <p className="desc">{dish.description}</p>

          <button
            className={`btn ${selectedMap[dish.id] ? "remove" : "add"}`}
            onClick={() => onToggleSelect(dish.id)}
          >
            {selectedMap[dish.id] ? "Remove" : "Add"}
          </button>
        </div>

        <div className="modal-img">
          {dish.image ? (
            <img src={dish.image} alt={dish.name} />
          ) : (
            <div className="placeholder">IMG</div>
          )}
        </div>
      </div>
    </div>
  </div>
</div>

  );
}
