import React from "react";
import "./ProductCard.css";

const ProductCard = () => {
  return (
    <div className="card">
      <img
        src="https://via.placeholder.com/200"
        alt="product"
        className="card-img"
      />
      <h3>Stylish Shoes</h3>
      <p className="price">₹1999</p>
      <button>Add to Cart</button>
    </div>
  );
};

export default ProductCard;