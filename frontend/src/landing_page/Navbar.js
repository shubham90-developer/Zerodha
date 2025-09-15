import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav class="border-bottom navbar navbar-expand-lg bg-body-tertiary">
      <div class="container-fluid bg-light">
        <Link to="/">
          <img style={{ width: "17%" }} src="media/logo.svg"></img>
        </Link>
        <button
          class="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span class="navbar-toggler-icon"></span>
        </button>
        <form className="nav-link">
          <div class="collapse navbar-collapse" id="navbarSupportedContent">
            <ul class="navbar-nav me-auto mb-2 mb-lg-0">
              <li class="nav-item">
                <Link
                  to="signup"
                  class="nav-link ms-3 active"
                  aria-current="page"
                >
                  Signup
                </Link>
              </li>
              <li class="nav-item ms-3">
                <Link to="about" class="nav-link active">
                  About
                </Link>
              </li>
              <li class="nav-item ms-3">
                <Link to="product" class="nav-link active">
                  Product
                </Link>
              </li>
              <li class="nav-item ms-3">
                <Link to="pricing" class="nav-link active">
                  Pricing
                </Link>
              </li>

              <li class="nav-item ms-3">
                <Link to="support" class="nav-link active">
                  Support
                </Link>
              </li>

              <li className="nav-item ms-3 me-5 d-flex align-items-center">
                <Link to="*" style={{ textDecoration: "none", color: "black" }}>
                  <i className="fa-solid fa-bars"></i>
                </Link>
              </li>
            </ul>
          </div>
        </form>
      </div>
    </nav>
  );
}

export default Navbar;
