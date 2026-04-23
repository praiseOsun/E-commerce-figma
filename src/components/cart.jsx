import React from "react";
import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";
import { getColorName } from "../utils/colors";

const Cart = () => {
  const { cartItems, increaseQty, decreaseQty, removeItem, subtotal } = useCart();

  return (
    <div className="container py-5">
      {/* Header */}
      <div className="text-center mb-5">
        <h2 className="mb-2" style={{ fontFamily: "Georgia, serif", fontWeight: 700 }}>
          Shopping Cart
        </h2>
        <div className="small">
          <Link to="/" className="text-dark text-decoration-none">Home</Link>
          <span className="text-muted mx-3">&gt;</span>
          <span className="text-muted">Your Shopping Cart</span>
        </div>
      </div>

      {cartItems.length === 0 ? (
        <div className="text-center mt-5">
          <h5 className="text-muted">Your cart is empty</h5>
          <Link to="/shop" className="btn btn-dark mt-3 px-4 py-2">
            Continue Shopping
          </Link>
        </div>
      ) : (
        <div className="cart-container mt-2 mx-auto" style={{ maxWidth: '1000px' }}>
          {/* Table Header */}
          <div 
            className="row fw-bold text-dark pb-3 mb-4 mx-0" 
            style={{ borderBottom: '1px solid #e0e0e0', fontSize: '0.95rem' }}
          >
            <div className="col-12 col-md-6">Product</div>
            <div className="col-4 col-md-2 d-none d-md-block text-center">Price</div>
            <div className="col-4 col-md-2 d-none d-md-block text-center">Quantity</div>
            <div className="col-4 col-md-2 d-none d-md-block text-center">Total</div>
          </div>

          {/* Cart Items */}
          {cartItems.map((item, index) => (
            <div 
              key={index} 
              className="row align-items-center mb-4 mx-0 pb-4" 
              style={{ borderBottom: '1px solid #e0e0e0' }}
            >
              {/* Product Info */}
              <div className="col-12 col-md-6 d-flex mb-4 mb-md-0">
                <img
                  src={item.images?.[0] || 'https://via.placeholder.com/100x120?text=Product'}
                  alt={item.name}
                  style={{ width: '100px', height: '120px', objectFit: 'cover', background: '#f5f5f5' }}
                  className="me-4"
                />
                <div className="d-flex flex-column justify-content-center">
                  <h6 className="fw-bold mb-2 pe-md-4" style={{ fontSize: '1rem', lineHeight: '1.4' }}>
                    {item.name}
                  </h6>
                  {item.selectedColor && (
                    <small className="text-muted d-flex align-items-center mb-3" style={{ fontSize: '0.9rem' }}>
                      Color: 
                      <span 
                        className="d-inline-block rounded-circle mx-2" 
                        style={{ width: '12px', height: '12px', backgroundColor: item.selectedColor, border: '1px solid #ccc' }}
                      ></span>
                      <span className="text-dark">{getColorName(item.selectedColor)}</span>
                    </small>
                  )}
                  {item.selectedSize && !item.selectedColor && (
                    <small className="text-muted mb-3" style={{ fontSize: '0.9rem' }}>
                      Size : <span className="text-dark">{item.selectedSize}</span>
                    </small>
                  )}
                  <button 
                    onClick={() => removeItem(index)}
                    className="btn btn-link text-muted p-0 text-start text-decoration-underline"
                    style={{ fontSize: '0.85rem' }}
                  >
                    Remove
                  </button>
                </div>
              </div>

              {/* Price */}
              <div className="col-4 col-md-2 d-flex flex-column align-items-center justify-content-center">
                <span className="d-md-none text-muted small mb-2 fw-bold">Price</span>
                <span className="fw-bold" style={{ fontSize: '1rem' }}>
                  ${Number(item.price).toFixed(2)}
                </span>
              </div>

              {/* Quantity */}
              <div className="col-4 col-md-2 d-flex flex-column align-items-center justify-content-center">
                <span className="d-md-none text-muted small mb-2 fw-bold">Quantity</span>
                <div 
                  className="d-flex align-items-center border px-2 py-1 bg-white" 
                  style={{ borderRadius: '4px', borderColor: '#dcdcdc' }}
                >
                  <button
                    className="btn btn-sm btn-link text-muted text-decoration-none px-2 py-0"
                    onClick={() => decreaseQty(index)}
                    style={{ fontSize: '1.1rem' }}
                  >
                    -
                  </button>
                  <span 
                    className="mx-2 text-dark" 
                    style={{ minWidth: '24px', textAlign: 'center', fontSize: '0.95rem' }}
                  >
                    {item.quantity.toString().padStart(2, '0')}
                  </span>
                  <button
                    className="btn btn-sm btn-link text-muted text-decoration-none px-2 py-0"
                    onClick={() => increaseQty(index)}
                    style={{ fontSize: '1.1rem' }}
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Total */}
              <div className="col-4 col-md-2 d-flex flex-column align-items-center justify-content-center">
                <span className="d-md-none text-muted small mb-2 fw-bold">Total</span>
                <span className="fw-bold" style={{ fontSize: '1rem' }}>
                  ${(item.price * item.quantity).toFixed(2)}
                </span>
              </div>
            </div>
          ))}

          {/* Footer Section - Right Aligned block */}
          <div className="row mt-4 mx-0 pb-5 justify-content-end">
            <div className="col-12 col-md-7 col-lg-5">
              
              {/* Gift Wrap Toggle */}
              <div className="d-flex align-items-center pb-3" style={{ borderBottom: '1px solid #e0e0e0' }}>
                <input 
                  type="checkbox" 
                  id="giftWrap" 
                  className="form-check-input me-3 mt-0 shadow-none" 
                  style={{ width: '20px', height: '20px', borderRadius: '2px', border: '2px solid #555' }}
                />
                <label htmlFor="giftWrap" className="text-muted mb-0" style={{ fontSize: '0.95rem', userSelect: 'none', cursor: 'pointer' }}>
                  For <strong className="text-dark">$10.00</strong> Please Wrap The Product
                </label>
              </div>

              {/* Subtotal & Action buttons */}
              <div className="d-flex justify-content-between align-items-center mt-4 mb-4">
                <h6 className="fw-bold mb-0 text-dark" style={{ fontSize: '1.05rem' }}>Subtotal</h6>
                <h6 className="fw-bold mb-0 text-dark" style={{ fontSize: '1.05rem' }}>${subtotal.toFixed(2)}</h6>
              </div>

              <Link to="/checkout" style={{ textDecoration: 'none' }}>
                <button 
                  className="btn btn-dark w-100 py-3 mb-3 fw-bold shadow-none" 
                  style={{ borderRadius: '6px', fontSize: '0.95rem' }}
                >
                  Checkout
                </button>
              </Link>

              <div className="text-center mt-2">
                <Link to="/cart" className="text-dark fw-bold text-decoration-underline" style={{ fontSize: '0.9rem' }}>
                  View Cart
                </Link>
              </div>

            </div>
          </div>
          
        </div>
      )}
    </div>
  );
};

export default Cart;