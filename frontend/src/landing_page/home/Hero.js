import React from "react";

function Hero() {
  return (
    <div className="container mt-5">
      <div className="row d-flex justify-content-center">
        <img src="media\homeHero.png" alt="heroimg"></img>
        <h2 className="text-center mt-5">Invest in everything</h2>
        <p className="text-center">
          Online platform to invest in stocks, derivatives, mutual funds and
          many more
        </p>
        <button className="btn btn-primary w-25">Signup Now</button>
      </div>
    </div>
  );
}

export default Hero;
