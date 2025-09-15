import React from "react";

function Education() {
  return (
    <div className="container mt-5">
      <div className="row align-items-center">
        {/* Left Column (Image) */}
        <div className="col-12 col-md-5 text-center mb-4 mb-md-0">
          <img
            src="media/education.svg"
            alt="Education"
            className="img-fluid"
          />
        </div>

        {/* Right Column (Content) */}
        <div className="col-12 col-md-7">
          <h1 className="fs-2 mb-4">Free and open market education</h1>

          <p className="text-muted">
            Varsity, the largest online stock market education book in the
            world, covering everything from basics to advanced trading.
          </p>
          <a href="#" className="text-decoration-none fw-semibold">
            Varsity <i className="fa-solid fa-arrow-right"></i>
          </a>

          <p className="text-muted mt-4">
            Trading Q&A, the most active trading and investment community, where
            market-related queries are discussed.
          </p>
          <a href="#" className="text-decoration-none fw-semibold">
            TradingQ&A <i className="fa-solid fa-arrow-right"></i>
          </a>
        </div>
      </div>
    </div>
  );
}

export default Education;
