import React from "react";

function Footer() {
  return (
    <footer className="mt-5 bg-light border-top">
      <div className="container py-5">
        <div className="row gy-4">
          {/* Column 1: Logo + Social Media */}
          <div className="col-12 col-sm-6 col-md-4 col-lg-3">
            <img className="img-fluid mb-3" src="media/logo.svg" alt="logo" />
            <p className="text-muted small">
              © 2010 - 2025, Zerodha Broking Ltd. All rights reserved.
            </p>
            <div className="d-flex flex-wrap align-items-center mt-2">
              <a href="x" className="text-dark me-3">
                <i className="fa-brands fa-x-twitter"></i>
              </a>
              <a href="x" className="text-dark me-3">
                <i className="fa-brands fa-facebook"></i>
              </a>
              <a href="x" className="text-dark me-3">
                <i className="fa-brands fa-instagram"></i>
              </a>
              <a href="x" className="text-dark me-3">
                <i className="fa-brands fa-linkedin"></i>
              </a>
              <a href="x" className="text-dark me-3 mt-2">
                <i className="fa-brands fa-youtube"></i>
              </a>
              <a href="x" className="text-dark me-3 mt-2">
                <i className="fa-brands fa-whatsapp"></i>
              </a>
              <a href="x" className="text-dark me-3 mt-2">
                <i className="fa-brands fa-telegram"></i>
              </a>
            </div>
          </div>

          {/* Column 2: Account */}
          <div className="col-6 col-md-4 col-lg-2">
            <h5>Account</h5>
            <ul className="list-unstyled small text-muted">
              <li>Open demat account</li>
              <li>Minor demat account</li>
              <li>NRI demat account</li>
              <li>Commodity</li>
              <li>Dematerialisation</li>
              <li>Fund transfer</li>
              <li>MTFMTF</li>
              <li>Referral program</li>
            </ul>
          </div>

          {/* Column 3: Support */}
          <div className="col-6 col-md-4 col-lg-2">
            <h5>Support</h5>
            <ul className="list-unstyled small text-muted">
              <li>Contact us</li>
              <li>Support portal</li>
              <li>How to file a complaint?</li>
              <li>Status of your complaints</li>
              <li>Bulletin</li>
              <li>Circular</li>
              <li>Z-Connect blog</li>
              <li>Downloads</li>
            </ul>
          </div>

          {/* Column 4: Company */}
          <div className="col-6 col-md-4 col-lg-2">
            <h5>Company</h5>
            <ul className="list-unstyled small text-muted">
              <li>About</li>
              <li>Philosophy</li>
              <li>Press & media</li>
              <li>Careers</li>
              <li>Zerodha Cares (CSR)</li>
              <li>Zerodha.tech</li>
              <li>Open source</li>
            </ul>
          </div>

          {/* Column 5: Quick links */}
          <div className="col-6 col-md-4 col-lg-3">
            <h5>Quick links</h5>
            <ul className="list-unstyled small text-muted">
              <li>Upcoming IPOs</li>
              <li>Brokerage charges</li>
              <li>Market holidays</li>
              <li>Economic calendar</li>
              <li>Calculators</li>
              <li>Markets</li>
              <li>Sectors</li>
            </ul>
          </div>
        </div>

        {/* Footer Bottom Text */}
        <div className="mt-4">
          <p className="small text-muted">
            Zerodha Broking Ltd.: Member of NSE, BSE & MCX – SEBI Registration
            no.: INZ000031633 ...
          </p>
          <p className="small text-muted">
            Procedure to file a complaint on SEBI SCORES: Register on SCORES
            portal...
          </p>
          <p className="small text-muted">
            Investments in securities market are subject to market risks; read
            all related documents carefully before investing.
          </p>
          <p className="small text-muted">
            Attention investors: 1) Stock brokers can accept securities as
            margins from clients only by way of pledge...
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
