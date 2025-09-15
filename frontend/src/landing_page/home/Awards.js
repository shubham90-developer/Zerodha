import React from "react";

function Award() {
  return (
    <div className="container mt-5 pt-5">
      <div className="row align-items-center">
        {/* Image column */}
        <div className="col-12 col-md-6 text-center mb-4 mb-md-0">
          <img
            src="media/largestBroker.svg"
            alt="Largest Broker"
            className="img-fluid"
          />
        </div>

        {/* Text content column */}
        <div className="col-12 col-md-6">
          <h1 className="mb-3">Largest stock broker in India</h1>
          <p>
            2+ million Zerodha clients contribute to over 15% of all retail
            order volumes in India daily by trading and investing in:
          </p>

          <div className="row">
            <div className="col-6">
              <ul>
                <li>Futures and Options</li>
                <li>Commodity Derivatives</li>
                <li>Currency Derivatives</li>
              </ul>
            </div>
            <div className="col-6">
              <ul>
                <li>Stocks and IPOs</li>
                <li>Direct Mutual Funds</li>
                <li>Bonds and Govt. Securities</li>
              </ul>
            </div>
          </div>

          <div className="text-center text-md-start mt-4">
            <img
              src="media/pressLogos.png"
              alt="Press Logos"
              className="img-fluid"
              style={{ maxWidth: "500px", width: "100%" }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Award;
