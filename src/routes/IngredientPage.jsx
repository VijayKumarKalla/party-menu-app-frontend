import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import dishes from "../data/dishes.json";
import ingredients from "../data/ingredients.json";

export default function IngredientPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dishId = Number(id);
  const dish = dishes.find(d => d.id === dishId);
  const ing = ingredients[id] || [];

  if (!dish) {
    return (
      <div className="ingredient-page container">
        <button onClick={() => navigate(-1)} className="back">Back</button>
        <h2>Dish not found</h2>
      </div>
    );
  }

  return (
    <div className="ingredient-page container">
      <button onClick={() => navigate(-1)} className="back">Back</button>

      <div className="ingredient-card">
        <h2>{dish.name}</h2>
        <p className="desc">{dish.description}</p>

        <h3>Ingredients</h3>
        <ul className="ingredient-list">
          {ing.map((it, idx) => (
            <li key={idx}>
              <span className="iname">{it.name}</span>
              <span className="iqty">{it.qty}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
