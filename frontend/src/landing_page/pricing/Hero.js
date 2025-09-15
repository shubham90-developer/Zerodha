import React from "react";

function Hero() {
  return (
    <div className="container">
      <div
        style={{ padding: "100px 20px", textAlign: "center" }}
        className="container mt-5 mb-5"
      >
        <h1 style={{ color: "#424242", fontSize: "44px" }}>Charges</h1>
        <p style={{ color: "#9B9B9B", fontSize: "16px" }}>
          List of all charges and taxes
        </p>
      </div>
      <div style={{ textAlign: "center" }} className="row">
        <div className="col">
          <img src="media/pricing0.svg"></img>
          <h2 style={{ color: "#424242", fontSize: "28px" }}>
            Free equity delivery
          </h2>
          <p style={{ color: "#666666", fontSize: "16px" }} className="mt-5">
            All equity delivery investments (NSE, BSE), are absolutely free — ₹
            0 brokerage.
          </p>
        </div>
        <div className="col">
          <img src="media/intradayTrades.svg"></img>
          <h2 style={{ color: "#424242", fontSize: "28px" }}>
            Intraday and F&O trades
          </h2>
          <p style={{ color: "#666666", fontSize: "16px" }} className="mt-5">
            Flat ₹ 20 or 0.03% (whichever is lower) per executed order on
            intraday trades across equity, currency, and commodity trades. Flat
            ₹20 on all option trades.
          </p>
        </div>
        <div className="col">
          <img src="media/pricing0.svg"></img>
          <h2 style={{ color: "#424242", fontSize: "28px" }}>Free direct MF</h2>
          <p style={{ color: "#666666", fontSize: "16px" }} className="mt-5">
            All direct mutual fund investments are absolutely free — ₹ 0
            commissions & DP charges.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Hero;
