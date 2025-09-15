import React from "react";

function RightSection({
  imageUrl,
  productName,
  productDescription,
  tryDemo,
  learnMore,
}) {
  return (
    <div className="container mt-5 mb-5 border-top">
      <div className="row justify-content-center">
        {/* Text on the left */}
        <div style={{ color: "#424242" }} className="col mt-5 ms-5 me-5">
          <h2 style={{ fontSize: "32px" }}>{productName}</h2>
          <p style={{ fontSize: "16px" }}>{productDescription}</p>
          <a style={{ textDecoration: "none" }} className="mt-5" href={tryDemo}>
            Try demo <i className="fa-solid fa-arrow-right"></i>
          </a>
          <a
            style={{ textDecoration: "none" }}
            className="ms-5"
            href={learnMore}
          >
            Learn more <i className="fa-solid fa-arrow-right"></i>
          </a>
        </div>

        {/* Image on the right */}
        <div className="col me-5 ms-5">
          <img
            src={imageUrl}
            alt={productName}
            style={{ maxWidth: "100%", height: "auto", borderRadius: "8px" }}
          />
        </div>
      </div>
    </div>
  );
}

export default RightSection;
