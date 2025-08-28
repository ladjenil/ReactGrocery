import React, { useState } from "react";
import { PRODUCTS } from "./components/products";
import "./App.css";

const groupByCategory = (products) => {
  return products.reduce((acc, product) => {
    acc[product.category] = acc[product.category] || [];
    acc[product.category].push(product);
    return acc;
  }, {});
};

function App() {
  const [search, setSearch] = useState("");
  const [hideOutOfStock, setHideOutOfStock] = useState(false);
  const productsByCategory = groupByCategory(PRODUCTS);

  // Filter products by search and out of stock
  const filteredByCategory = {};
  Object.entries(productsByCategory).forEach(([category, items]) => {
    const filtered = items.filter((product) => {
      const matchesSearch = product.name.toLowerCase().includes(search.toLowerCase());
      const inStock = hideOutOfStock ? product.stocked : true;
      return matchesSearch && inStock;
    });
    if (filtered.length > 0) filteredByCategory[category] = filtered;
  });

  // Check if any item is out of stock
  const anyOutOfStock = PRODUCTS.some((product) => !product.stocked);

  return (
    <div className="container">
      <h1>Online Grocery Shop</h1>
      <div className="search-bar">
        <input
          className="search-input"
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <label className="stock-label">
          <input
            type="checkbox"
            checked={hideOutOfStock}
            onChange={() => setHideOutOfStock((prev) => !prev)}
            style={{ marginRight: 6 }}
          />
          Hide Out of Stock
        </label>
      </div>
      {anyOutOfStock && !hideOutOfStock && (
        <div style={{ color: "#ef4444", fontWeight: 600, marginLeft: 24, marginBottom: 10 }}>
          Some items are out of stock!
        </div>
      )}
      {Object.entries(filteredByCategory).map(([category, items]) => (
        <div className="category-section" key={category}>
          <div className="category-title">{category}</div>
          <div className="product-row">
            {items.map((product) => (
              <div className="product-card" key={product.name}>
                <img
                  src={product.imageUrl}
                  alt={product.name}
                  className="product-image"
                />
                <div className="product-name">{product.name}</div>
                <div className="product-price">{product.price}</div>
                {!product.stocked && (
                  <div className="out-of-stock">Out of Stock</div>
                )}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export default App;