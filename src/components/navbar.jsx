import React from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

const Navbar = () => {

  const { openCart, cartItems } = useCart();

  return (
    <nav className="navbar navbar-expand-lg bg-body-tertiary">

      <div className="container-fluid">

        {/* LOGO */}
        <Link className="navbar-brand fs-1" to="/">
          FASCO
        </Link>

        {/* MOBILE BUTTON */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* NAV LINKS */}
        <div className="collapse navbar-collapse" id="navbarNav">

          <ul className="navbar-nav mx-auto">

            <li className="nav-item">
              <Link className="nav-link active" to="/">
                Home
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link active" to="/Deals">
                Deals
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link active" to="/Arrivals">
                New Arrivals
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link active" to="/Shop">
                Packages
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link active" to="/LoginPage">
                Sign in
              </Link>
            </li>

            <li className="nav-item">
              <Link to="/SignUpPage">
                <button className="btn btn-dark">
                  Sign Up
                </button>
              </Link>
            </li>

          </ul>

          {/* CART BUTTON */}
          <button
            className="btn btn-outline-dark"
            onClick={openCart}
          >
            🛒 {cartItems.length}
          </button>

        </div>

      </div>

    </nav>
  );
};

export default Navbar;