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
      <div className="row align-items-center justify-content-center gy-4">
        {/* Text Section on the left */}
        <div
          className="col-12 col-md-6 order-2 order-md-1"
          style={{ color: "#424242" }}
        >
          <h2 className="mb-3" style={{ fontSize: "32px" }}>
            {productName}
          </h2>
          <p style={{ fontSize: "16px" }}>{productDescription}</p>

          <div className="mt-4 d-flex flex-wrap align-items-center">
            <a href={tryDemo} className="me-4 mb-2 text-decoration-none">
              Try demo <i className="fa-solid fa-arrow-right"></i>
            </a>
            <a href={learnMore} className="mb-2 text-decoration-none">
              Learn more <i className="fa-solid fa-arrow-right"></i>
            </a>
          </div>
        </div>

        {/* Image Section on the right */}
        <div className="col-12 col-md-6 text-center order-1 order-md-2">
          <img src={imageUrl} alt={productName} className="img-fluid rounded" />
        </div>
      </div>
    </div>
  );
}

export default RightSection;
