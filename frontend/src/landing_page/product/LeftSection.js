import React from "react";

function LeftSection({
  imageUrl,
  productName,
  productDescription,
  tryDemo,
  learnMore,
  googlePlay,
  appStore,
}) {
  return (
    <div className="container mt-5 mb-5 border-top">
      <div className="row align-items-center justify-content-center gy-4">
        {/* Image Section */}
        <div className="col-12 col-md-6 text-center text-md-start">
          <img src={imageUrl} className="img-fluid" alt={productName} />
        </div>

        {/* Text Section */}
        <div className="col-12 col-md-6" style={{ color: "#424242" }}>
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

          <div className="mt-4 d-flex flex-wrap align-items-center">
            <a href={googlePlay} className="me-3 mb-2">
              <img
                src="media/googlePlayBadge.svg"
                className="img-fluid"
                alt="Google Play"
              />
            </a>
            <a href={appStore} className="mb-2">
              <img
                src="media/appstoreBadge.svg"
                className="img-fluid"
                alt="App Store"
              />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LeftSection;
