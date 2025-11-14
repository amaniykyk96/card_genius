import React from "react";
import "./CategoryTile.css";

const icons = {
  Travel: "✈️",
  Shopping: "🛍️",
  Fuel: "⛽",
  Food: "🍽️",
};

const CategoryTile = ({ name, selected, onClick }) => {
  return (
    <div
      className={`category-tile ${selected ? "selected" : ""}`}
      onClick={onClick}
    >
      <div className="category-icon">{icons[name]}</div>
      <div className="category-title">{name}</div>
    </div>
  );
};

export default CategoryTile;
