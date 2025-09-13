import React from "react";
import { Link } from "react-router-dom";

export default function DishCard({ dish, selected, onToggle, onCLick }) {
  return (
    <div className={`dish-card ${selected ? "selected" : ""}`} onClick={onCLick}>
        <div>
      <div className="dish-img">
        {dish.image ? <img src={dish.image} alt={dish.name} /> : <div className="placeholder">IMG</div>}
      </div>
          <button className={`btn positionBtn ${selected ? "remove" : "add"}`} onClick={(e) => {
            e.stopPropagation()
            onToggle()
            }}>
            {selected ? "Remove" : "Add"}
          </button>     
          </div> 
      <div className="dish-body">
        <div className="dish-top">
          <h3>{dish.name}</h3>
          <span className="type">{dish.type === "VEG" ? "🌱" : "🍗"}</span>
        </div>
        <p className="desc">{dish.description}
        {/* <span className="desc" style={{color:'blue'}}>read more</span> */}
        </p>
        <div className="card-actions">

          <Link to={`/ingredient/${dish.id}`} onClick={(e) => e.stopPropagation()} className="link-btn">Ingredient</Link>
        </div>
      </div>
    </div>
  );
}
