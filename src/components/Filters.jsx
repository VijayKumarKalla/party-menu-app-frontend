import React from "react";

export default function Filters({ filterType, setFilterType }) {
  const toggleVeg = () => {
    setFilterType(prev => (prev === "VEG" ? "" : "VEG"));
  };

  const toggleNonVeg = () => {
    setFilterType(prev => (prev === "NON-VEG" ? "" : "NON-VEG"));
  };

  return (
    <div className="filters">
      <label className={`pill ${filterType === "VEG" ? "on" : ""}`}>
        <input
          type="checkbox"
          checked={filterType === "VEG"}
          onChange={toggleVeg}
        />
        Veg Only
      </label>

      <label className={`pill ${filterType === "NON-VEG" ? "on" : ""}`}>
        <input
          type="checkbox"
          checked={filterType === "NON-VEG"}
          onChange={toggleNonVeg}
        />
        Non-Veg Only
      </label>
    </div>
  );
}
