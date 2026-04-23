
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { products } from "../data/products";

export default function Filter() {
  // ================= FILTER STATES =================
  const [selectedColor, setSelectedColor] = useState(null);
  const [selectedBrand, setSelectedBrand] = useState(null);
  const [selectedPrice, setSelectedPrice] = useState(null);
  const [selectedCollection, setSelectedCollection] = useState(null);
  const [selectedTag, setSelectedTag] = useState(null);
  const [selectedSize, setSelectedSize] = useState(null);

  // ================= FILTER LOGIC =================
  const filteredProducts = products.filter((p) => {
    if (selectedColor && !p.colors.includes(selectedColor)) return false;
    if (selectedBrand && p.brand !== selectedBrand) return false;

    if (selectedPrice) {
      if (selectedPrice === "low" && p.price > 50) return false;
      if (selectedPrice === "mid" && (p.price < 50 || p.price > 100)) return false;
      if (selectedPrice === "high" && p.price < 100) return false;
    }

    if (
      selectedCollection &&
      selectedCollection !== "All products" &&
      p.collection !== selectedCollection
    )
      return false;

    if (selectedTag && !p.tags.includes(selectedTag)) return false;
    if (selectedSize && !p.sizes.includes(selectedSize)) return false;

    return true;
  });

  // ================= SIDEBAR OPTIONS =================
  const allColors = ["#000","#c0392b","#fff","#6c5ce7","#2c3e50","#95a5a6","#f1c40f","#bdc3c7","#8e44ad","#e84393"];
  const allBrands = ["Minimog", "Retrolie Brook", "Learts", "Abby", "Vagabond", "Al Karam"];
  const allSizes = ["S", "M", "L", "XL"];
  const collections = [
    "All products",
    "Best sellers",
    "New arrivals",
    "Accessories",
    "Women's Fashion",
    "Men's Fashion",
    "Women Accessories",
    "Men Accessories",
    "Discount Deals",
  ];
  const tags = ["Fashion","Hats","Sandal","Belt","Bags","Snickers","Denim","Minimog","Vagabond","Sunglasses","Beachwear"];

  return (
    <div className="container my-5">

      {/* PAGE TITLE */}
      <div className="text-center mb-4">
        <h2>Fashion</h2>
        <small className="text-muted">Home / Fashion</small>
      </div>

      {/* MAIN FLEX ROW */}
      <div className="row">

        {/* ================= FILTER SIDEBAR ================= */}
        <div className="col-lg-3 mb-4">
          <h5 className="mb-4">Filters</h5>

          {/* SIZE */}
          <div className="mb-4">
            <h6>Size</h6>
            <div className="d-flex gap-2 flex-wrap">
              {allSizes.map(size => (
                <button
                  key={size}
                  className={`btn btn-outline-secondary btn-sm ${selectedSize === size ? "active" : ""}`}
                  onClick={() => setSelectedSize(selectedSize === size ? null : size)}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* COLORS */}
          <div className="mb-4">
            <h6>Colors</h6>
            <div className="d-flex gap-2 flex-wrap">
              {allColors.map(color => (
                <span
                  key={color}
                  className="filter-dot"
                  style={{
                    backgroundColor: color,
                    border: selectedColor === color ? "2px solid black" : "1px solid #ccc"
                  }}
                  onClick={() => setSelectedColor(selectedColor === color ? null : color)}
                />
              ))}
            </div>
          </div>

          {/* PRICE */}
          <div className="mb-4">
            <h6>Price</h6>
            <ul className="list-unstyled text-muted">
              <li onClick={() => setSelectedPrice("low")} style={{cursor:"pointer"}}>$0 – $50</li>
              <li onClick={() => setSelectedPrice("mid")} style={{cursor:"pointer"}}>$50 – $100</li>
              <li onClick={() => setSelectedPrice("high")} style={{cursor:"pointer"}}>$100+</li>
            </ul>
          </div>

          {/* BRANDS */}
          <div className="mb-4">
            <h6>Brands</h6>
            <ul className="list-unstyled text-muted">
              {allBrands.map(b => (
                <li
                  key={b}
                  style={{cursor:"pointer", fontWeight:selectedBrand===b?"bold":"normal"}}
                  onClick={() => setSelectedBrand(selectedBrand === b ? null : b)}
                >
                  {b}
                </li>
              ))}
            </ul>
          </div>

          {/* COLLECTIONS */}
          <div className="mb-4">
            <h6>Collections</h6>
            <ul className="list-unstyled text-muted">
              {collections.map(c => (
                <li
                  key={c}
                  style={{cursor:"pointer", fontWeight:selectedCollection===c?"bold":"normal"}}
                  onClick={() => setSelectedCollection(selectedCollection === c ? null : c)}
                >
                  {c}
                </li>
              ))}
            </ul>
          </div>

          {/* TAGS */}
          <div>
            <h6>Tags</h6>
            <div className="d-flex flex-wrap gap-2">
              {tags.map(t => (
                <span
                  key={t}
                  className="tag"
                  style={{cursor:"pointer", fontWeight:selectedTag===t?"bold":"normal"}}
                  onClick={() => setSelectedTag(selectedTag === t ? null : t)}
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* CLEAR */}
          <button
            className="btn btn-sm btn-outline-dark mt-3"
            onClick={() => {
              setSelectedColor(null);
              setSelectedPrice(null);
              setSelectedBrand(null);
              setSelectedCollection(null);
              setSelectedTag(null);
              setSelectedSize(null);
            }}
          >
            Clear filters
          </button>
        </div>

        {/* ================= PRODUCTS GRID ================= */}
        <div className="col-lg-9">
          <div className="row g-4">
            {filteredProducts.map(p => (
              <div key={p.id} className="col-6 col-md-4">
                {/* <Link to={`/product/${p.id}`} className="text-decoration-none text-dark"> */}
                <Link to={`/product/${p.id}-${p.name.toLowerCase().replaceAll(" ", "-")}`}>
                  <div className="product-card">
                    <img src={p.images[0]} alt={p.name} className="img-fluid" />
                    <h6 className="mt-2">{p.name}</h6>
                    <p>${p.price}</p>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
