import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { getColorName } from "../utils/colors";

const Checkout = () => {
  const { cartItems, subtotal } = useCart();
  const shipping = 40.00;
  const total = subtotal + shipping;

  return (
    <div className="container py-5" style={{ backgroundColor: "#f9f9f9", minHeight: "100vh" }}>
      {/* Top Header */}
      <h2 className="text-center mb-5 pb-3 border-bottom font-serif fw-bold" style={{ fontFamily: "Georgia, serif", fontSize: "2rem" }}>
        FASCO Demo Checkout
      </h2>

      <div className="row g-5">
        {/* Left Form Section */}
        <div className="col-lg-7">
          {/* Contact Section */}
          <div className="mb-5">
            <div className="d-flex justify-content-between align-items-baseline mb-3">
              <h3 className="fw-bold mb-0 text-muted" style={{ fontFamily: "Georgia, serif" }}>Contact</h3>
              <small className="text-muted">
                Have an account? <Link to="/LoginPage" className="text-primary text-decoration-none">Create Account</Link>
              </small>
            </div>
            <input 
              type="email" 
              className="form-control p-3 shadow-none border" 
              placeholder="Email Address" 
              style={{ borderRadius: "0" }}
            />
          </div>

          {/* Delivery Section */}
          <div className="mb-5">
            <h3 className="fw-bold mb-3 text-muted" style={{ fontFamily: "Georgia, serif" }}>Delivery</h3>
            
            <div className="row g-3">
              <div className="col-12">
                <select className="form-select p-3 shadow-none border text-muted" style={{ borderRadius: "0" }}>
                  <option>Country / Region</option>
                  <option value="US">United States</option>
                  <option value="UK">United Kingdom</option>
                  <option value="CA">Canada</option>
                </select>
              </div>
              <div className="col-md-6">
                <input type="text" className="form-control p-3 shadow-none border" placeholder="First Name" style={{ borderRadius: "0" }} />
              </div>
              <div className="col-md-6">
                <input type="text" className="form-control p-3 shadow-none border" placeholder="Last Name" style={{ borderRadius: "0" }} />
              </div>
              <div className="col-12">
                <input type="text" className="form-control p-3 shadow-none border" placeholder="Address" style={{ borderRadius: "0" }} />
              </div>
              <div className="col-md-6">
                <input type="text" className="form-control p-3 shadow-none border" placeholder="City" style={{ borderRadius: "0" }} />
              </div>
              <div className="col-md-6">
                <input type="text" className="form-control p-3 shadow-none border" placeholder="Postal Code" style={{ borderRadius: "0" }} />
              </div>
            </div>

            <div className="form-check mt-3 d-flex align-items-center">
              <input type="checkbox" className="form-check-input mt-0 shadow-none me-2" id="saveDeliveryInfo" style={{ width: "22px", height: "22px", borderRadius: "0", border: '2px solid #555' }} />
              <label className="form-check-label text-muted small" htmlFor="saveDeliveryInfo">
                Save This Info For Future
              </label>
            </div>
          </div>

          {/* Payment Section */}
          <div className="mb-5 p-4 rounded" style={{ backgroundColor: "#f2f2f2" }}>
            <h3 className="fw-bold mb-3 text-muted" style={{ fontFamily: "Georgia, serif" }}>Payment</h3>
            
            <div className="row g-3">
              <div className="col-12">
                <div className="input-group">
                  <select className="form-select p-3 shadow-none border text-muted" style={{ borderRadius: "0" }}>
                    <option>Credit Card</option>
                    <option>PayPal</option>
                  </select>
                  <span className="input-group-text bg-white border" style={{ borderRadius: "0" }}>
                    {/* Dummy icon for illustration */}
                    <div style={{ width: "30px", height: "20px", background: "linear-gradient(to right, #003366 50%, #ff9900 50%)", borderRadius: "2px" }}></div>
                  </span>
                </div>
              </div>
              <div className="col-12">
                <div className="position-relative">
                  <input type="text" className="form-control p-3 shadow-none border pe-5" placeholder="Card Number" style={{ borderRadius: "0" }} />
                  <span className="position-absolute top-50 end-0 translate-middle-y pe-3 text-muted">
                    <i className="bi bi-lock-fill"></i> {/* Fallback if bootstrap icons used, otherwise just placeholder icon */}
                    🔒
                  </span>
                </div>
              </div>
              <div className="col-md-6">
                <input type="text" className="form-control p-3 shadow-none border" placeholder="Expiration Date" style={{ borderRadius: "0" }} />
              </div>
              <div className="col-md-6">
                <input type="text" className="form-control p-3 shadow-none border" placeholder="Security Code" style={{ borderRadius: "0" }} />
              </div>
              <div className="col-12">
                <input type="text" className="form-control p-3 shadow-none border" placeholder="Card Holder Name" style={{ borderRadius: "0" }} />
              </div>
            </div>

            <div className="form-check mt-3 d-flex align-items-center">
              <input type="checkbox" className="form-check-input mt-0 shadow-none me-2" id="savePaymentInfo" style={{ width: "22px", height: "22px", borderRadius: "0", border: '2px solid #555' }} />
              <label className="form-check-label text-muted small" htmlFor="savePaymentInfo">
                Save This Info For Future
              </label>
            </div>
          </div>

          {/* Pay Button */}
          <button className="btn btn-dark w-100 py-3 fw-bold mb-4" style={{ borderRadius: "4px" }}>
            Pay Now
          </button>
          
          <div className="text-center text-muted" style={{ fontSize: "0.75rem" }}>
            Copyright © 2022 FASCO . All Rights Reserved.
          </div>
        </div>

        {/* Right Order Summary Section */}
        <div className="col-lg-5">
          <div className="p-4" style={{ backgroundColor: "#f2f2f2", minHeight: "100%" }}>
            
            {/* Cart Items List */}
            <div className="mb-4">
              {cartItems.length === 0 ? (
                <p className="text-muted text-center pt-3">Your cart is empty.</p>
              ) : (
                cartItems.map((item, idx) => (
                  <div key={idx} className="d-flex align-items-center mb-4">
                    <div className="position-relative me-3">
                      <img 
                        src={item.images?.[0] || 'https://via.placeholder.com/70x90?text=Product'} 
                        alt={item.name} 
                        style={{ width: "70px", height: "90px", objectFit: "cover", backgroundColor: "#eaeaea" }}
                      />
                      <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger" style={{ transform: 'translate(-50%, -50%)' }}>
                        {item.quantity}
                      </span>
                    </div>
                    <div className="flex-grow-1">
                      <h6 className="fw-bold mb-1" style={{ fontSize: "0.95rem" }}>{item.name}</h6>
                      <small className="text-muted d-flex align-items-center mt-1" style={{ fontSize: "0.85rem" }}>
                        Color: 
                        <span 
                          className="d-inline-block rounded-circle mx-2" 
                          style={{ width: '12px', height: '12px', backgroundColor: item.selectedColor || item.color, border: '1px solid #ccc' }}
                        ></span>
                        {getColorName(item.selectedColor || item.color) || "Default"}
                      </small>
                    </div>
                    <div className="fw-bold text-muted" style={{ fontSize: "0.95rem" }}>
                      ${Number(item.price).toFixed(2)}
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Discount Code */}
            <div className="d-flex mb-4 gap-2">
              <input 
                type="text" 
                className="form-control p-3 shadow-none border-0" 
                placeholder="Discount code" 
                style={{ borderRadius: "0" }}
              />
              <button className="btn btn-dark px-4 fw-bold shadow-none" style={{ borderRadius: "4px" }}>
                Apply
              </button>
            </div>

            {/* Totals */}
            <div className="pt-3 border-top" style={{ borderColor: "#dfdfdf" }}>
              <div className="d-flex justify-content-between mb-2">
                <span className="text-muted small">Subtotal</span>
                <span className="fw-bold text-muted small">${subtotal.toFixed(2)}</span>
              </div>
              <div className="d-flex justify-content-between mb-3 border-bottom pb-3" style={{ borderColor: "#dfdfdf" }}>
                <span className="text-muted small">Shipping</span>
                <span className="fw-bold text-muted small">${shipping.toFixed(2)}</span>
              </div>
              <div className="d-flex justify-content-between align-items-center pt-1">
                <span className="text-muted small">Total</span>
                <span className="fw-bold fs-5 text-dark">${total.toFixed(2)}</span>
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};

export default Checkout;