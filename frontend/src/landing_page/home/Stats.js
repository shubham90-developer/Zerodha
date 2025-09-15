import React from "react";

function Stats() {
  return (
    <div className="container mt-5">
      <div className="row align-items-center">
        {/* Left Column */}
        <div className="col-12 col-md-6 p-4">
          <h1 className="fs-2 mb-4">Trust with confidence</h1>

          <h3 className="fs-5">Customer first always</h3>
          <p className="text-muted">
            That's why 1.3+ crore customers trust Zerodha with ₹3.5 lakh crores
            worth of equity investments.
          </p>

          <h3 className="fs-5">No spam or gimmicks</h3>
          <p className="text-muted">
            No gimmicks, spam, "gamification", or annoying push notifications.
            High quality apps that you use at your pace, the way you like.
          </p>

          <h3 className="fs-5">The Zerodha universe</h3>
          <p className="text-muted">
            Not just an app, but a whole ecosystem. Our investments in 30+
            fintech startups offer you tailored services specific to your needs.
          </p>

          <h3 className="fs-5">Do better with money</h3>
          <p className="text-muted">
            With initiatives like Nudges and Kill Switch, we don't just
            facilitate transactions, but actively help you do better with your
            money.
          </p>
        </div>

        {/* Right Column */}
        <div className="col-12 col-md-6 p-4 text-center">
          <img
            src="media/ecosystem.png"
            alt="ecosystem"
            className="img-fluid mb-3"
          />
          <div className="d-flex justify-content-center gap-3 flex-wrap">
            <a href="#" className="text-decoration-none fw-semibold">
              Explore our products <i className="fa-solid fa-arrow-right"></i>
            </a>
            <a href="#" className="text-decoration-none fw-semibold">
              Try Kite
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Stats;
