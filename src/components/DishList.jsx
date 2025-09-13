import React from "react";
import DishCard from "./DishCard";

export default function DishList({ dishes, selectedMap, onToggleSelect,modalOpen }) {
  if (dishes.length === 0) return <p className="no-results">No dishes match your filters.</p>;
  return (
    <div className="dish-list">
      {dishes.map(d => (
        <DishCard
          key={d.id}
          dish={d}
          selected={!!selectedMap[d.id]}
          onToggle={() => onToggleSelect(d.id)}
          onCLick={() =>  modalOpen(d.id)}
        />
      ))}
    </div>
  );
}
