import React from "react";

function Hero() {
  return (
    <div
      style={{ color: "#424242", textAlign: "center" }}
      className="container mt-5 mb-5"
    >
      <h1 style={{ fontSize: "44px" }}>Zerodha Products</h1>
      <p style={{ fontSize: "20px" }}>
        Sleek, modern, and intuitive trading platforms
      </p>
      <p style={{ fontSize: "16px" }}>
        Check out our{" "}
        <a>
          investment offerings<i class="fa-solid fa-arrow-right"></i>
        </a>
      </p>
    </div>
  );
}

export default Hero;
