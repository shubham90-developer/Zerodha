import React from "react";

const HeroSection = () => {
  return (
    <section
      className="text-center py-5"
      style={{ backgroundColor: "#387ed1" }}
    >
      <div className="container">
        <h1 className="fw-bold mb-3" style={{ color: "#1f2937" }}>
          How can we help you?
        </h1>
        <p className="mb-4" style={{ color: "#4b5563" }}>
          Search for articles, FAQs, or get in touch with our support team
        </p>

        <div className="row justify-content-center">
          <div className="col-12 col-sm-10 col-md-8 col-lg-6">
            <div className="input-group">
              <input
                type="text"
                className="form-control py-3"
                placeholder="Search support articles..."
              />
              <button
                className="btn"
                style={{ backgroundColor: "#ffffff", color: "#4b5563" }}
              >
                Search
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
