
import React from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { getColorName } from "../utils/colors";

const MiniCart = () => {
  const {
    cartItems,
    increaseQty,
    decreaseQty,
    subtotal,
    isCartOpen,
    setIsCartOpen,
  } = useCart();

  const FREE_SHIPPING_LIMIT = 200;
  const remaining = FREE_SHIPPING_LIMIT - subtotal;

  const progress =
    subtotal >= FREE_SHIPPING_LIMIT
      ? 100
      : (subtotal / FREE_SHIPPING_LIMIT) * 100;

  return (
    <>
      {/* Overlay */}
      {isCartOpen && (
        <div
          className="position-fixed top-0 start-0 w-100 h-100 bg-dark bg-opacity-50"
          style={{ zIndex: 1040 }}
          onClick={() => setIsCartOpen(false)}
        />
      )}

      {/* Drawer */}
      <div
        className="position-fixed top-0 end-0 bg-white h-100 p-4 shadow"
        style={{
          width: "380px",
          zIndex: 1050,
          transform: isCartOpen ? "translateX(0)" : "translateX(100%)",
          transition: "transform 0.3s ease",
          overflowY: "auto",
        }}
      >
        {/* Header */}
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h5>Shopping Cart</h5>
          <button
            className="btn-close"
            onClick={() => setIsCartOpen(false)}
          />
        </div>

        {/* Free Shipping Message */}
        <p className="small">
          {remaining > 0 ? (
            <>
              Buy <strong>${remaining.toFixed(2)}</strong> More And Get{" "}
              <strong>Free Shipping</strong>
            </>
          ) : (
            <span className="text-success fw-bold">
              🎉 You qualify for Free Shipping!
            </span>
          )}
        </p>

        {/* Progress Bar */}
        <div className="progress mb-3">
          <div
            className="progress-bar bg-dark"
            role="progressbar"
            style={{ width: `${progress}%` }}
          />
        </div>

        <hr />

        {/* Cart Items */}
        {cartItems.length === 0 ? (
          <p className="text-muted">Your cart is empty</p>
        ) : (
          cartItems.map((item, index) => (
            <div key={index} className="d-flex gap-3 mb-4">
              {/* Product Image */}
              <img
                src={item.images?.[0]}
                alt={item.name}
                style={{
                  width: "70px",
                  height: "80px",
                  objectFit: "cover",
                }}
              />

              {/* Product Info */}
              <div className="flex-grow-1">
                <h6 className="mb-1">{item.name}</h6>

                {/* Product Color */}
                <small className="text-muted d-flex align-items-center mt-1">
                  Color: 
                  <span 
                    className="d-inline-block rounded-circle mx-2" 
                    style={{ width: '12px', height: '12px', backgroundColor: item.selectedColor, border: '1px solid #ccc' }}
                  ></span>
                  {getColorName(item.selectedColor)}
                </small>

                {/* Quantity Controls */}
                <div className="d-flex align-items-center gap-2 mt-2">
                  <button
                    className="btn btn-outline-secondary btn-sm"
                    onClick={() => decreaseQty(index)}
                  >
                    −
                  </button>

                  <span>{item.quantity}</span>

                  <button
                    className="btn btn-outline-secondary btn-sm"
                    onClick={() => increaseQty(index)}
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Price */}
              <strong>${item.price}</strong>
            </div>
          ))
        )}

        <hr />

        {/* Gift Wrap */}
        <div className="form-check mb-3">
          <input className="form-check-input" type="checkbox" />
          <label className="form-check-label small">
            For $10.00 Please Wrap The Product
          </label>
        </div>

        {/* Subtotal */}
        <div className="d-flex justify-content-between mb-3">
          <strong>Subtotal</strong>
          <strong>${subtotal.toFixed(2)}</strong>
        </div>

        {/* Checkout */}
        <Link to="/checkout" style={{ textDecoration: 'none' }} onClick={() => setIsCartOpen(false)}>
          <button className="btn btn-dark w-100 mb-2">
            Checkout
          </button>
        </Link>

        {/* View Cart */}
        <Link
          to="/CartPage"
          className="text-center d-block text-decoration-underline"
          onClick={() => setIsCartOpen(false)}
        >
          View Cart
        </Link>
      </div>
    </>
  );
};

export default MiniCart;