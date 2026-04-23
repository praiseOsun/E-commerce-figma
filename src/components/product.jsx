import React, { useState, useEffect } from "react";
import { useCart } from "../context/CartContext";

// Initial countdown duration in seconds (6 hours)
const INITIAL_COUNTDOWN = 6 * 60 * 60;

export default function Product({product}) {
  
  const { addToCart } = useCart();

  
  const [activeImage, setActiveImage] = useState(product.images[0]);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const [quantity, setQuantity] = useState(1);
  const [countdown, setCountdown] = useState(INITIAL_COUNTDOWN);

  // Live countdown timer
  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown(prev => (prev <= 1 ? INITIAL_COUNTDOWN : prev - 1));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Format seconds into DD : HH : MM : SS
  const formatCountdown = (totalSeconds) => {
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    const pad = (n) => String(n).padStart(2, "0");
    return `${pad(days)} : ${pad(hours)} : ${pad(minutes)} : ${pad(seconds)}`;
  };

  return (
    <div className="container my-5">
      <div className="row g-5">

        {/* BREADCRUMBS */}
       <nav aria-label="breadcrumb" className="mb-4">
          <ol className="breadcrumb">
           <li className="breadcrumb-item">
              <a href="/">Home</a>
           </li>
           <li className="breadcrumb-item">
              <a href="/shop">Shop</a>
           </li>
           <li className="breadcrumb-item active" aria-current="page">
             {product.name}
            </li>
         </ol>
       </nav>



        {/* IMAGE GALLERY */}
        <div className="col-lg-6 d-flex gap-3">
          <div className="d-flex flex-column gap-2">
            {product.images.map((img, i) => (
              <img
                key={i}
                src={img}
                alt=""
                className={`border p-1 ${activeImage === img ? "border-dark" : ""}`}
                style={{ width: 45, cursor: "pointer" }}
                onClick={() => setActiveImage(img)}
              />
            ))}
          </div>

          
          <div className="product-main-img border">
             <img
               src={activeImage}
               alt={product.name}
               className="img-fluid w-100"
             />
          </div>
          {/* <img src={activeImage} alt={product.name} className="img-fluid border" /> */}
        </div>

        {/* PRODUCT INFO */}
        <div className="col-lg-6">
          <small className="text-muted">{product.brand}</small>
          <h3>{product.name}</h3>

          {/* RATING */}
          <div className="mb-2">
            <span className="text-warning">{"★".repeat(product.rating)}</span>
            <small className="text-muted ms-2">({product.reviews} reviews)</small>
          </div>

          {/* PRICE */}
          <div className="mb-3">
            <span className="fw-bold fs-4">${product.price}</span>
            <span className="text-muted text-decoration-line-through ms-2">
              ${product.oldPrice}
            </span>
          </div>


          <button
            className="btn btn-outline-secondary mb-3"
            onClick={() => window.history.back()}
          >
            ← Back
          </button>

          {/* VIEWERS */}
          <p className="text-muted">👀 24 people are viewing this right now</p>

          {/* SALE TIMER */}
          <div className="bg-light p-2 text-danger mb-3">
            Hurry up! Sale ends in: <strong>{formatCountdown(countdown)}</strong>
          </div>

          {/* STOCK */}
          <small className="text-muted">
            Only {product.stock} items left in stock!
          </small>

          <hr />

          {/* SIZE */}
          <div className="mb-3">
            <strong>Size: {selectedSize}</strong>
            <div className="d-flex gap-2 mt-2">
              {product.sizes.map(size => (
                <button
                  key={size}
                  className={`btn btn-sm ${
                    selectedSize === size ? "btn-dark" : "btn-outline-secondary"
                  }`}
                  onClick={() => setSelectedSize(size)}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* COLOR */}
          <div className="mb-4">
            <strong>Color</strong>
            <div className="d-flex gap-2 mt-2">
              {product.colors.map(color => (
                <span
                  key={color}
                  onClick={() => setSelectedColor(color)}
                  style={{
                    width: 22,
                    height: 22,
                    borderRadius: "50%",
                    backgroundColor: color,
                    border:
                      selectedColor === color
                        ? "2px solid black"
                        : "1px solid #ccc",
                    cursor: "pointer",
                  }}
                />
              ))}
            </div>
          </div>

          {/* QUANTITY + CART */}
          <div className="d-flex gap-3">
            <button
              className="btn btn-dark flex-grow-1"
              onClick={() =>
                addToCart({ ...product, selectedSize, selectedColor, quantity })
              }
            >
              Add to cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
