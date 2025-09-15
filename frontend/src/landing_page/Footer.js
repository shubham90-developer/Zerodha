import React from "react";

function Footer() {
  return (
    <footer
      className="mt-5"
      style={{ backgroundColor: "#FBFBFB", borderTop: "0.2px solid black" }}
    >
      <div className="container-fluid px-4 mt-5">
        <div className="row gy-4">
          {/* Column 1 */}
          <div className="col-12 col-sm-6 col-md-4 col-lg-3">
            <img style={{ width: "80%" }} src="media/logo.svg" alt="logo" />
            <p style={{ fontSize: "12px" }} className="text-muted mt-3">
              © 2010 - 2025, Zerodha Broking Ltd. All rights reserved.
            </p>
            <div>
              <a href="x" style={{ textDecoration: "none", color: "black" }}>
                <i class="fa-brands fa-x-twitter"></i>
              </a>
              <a
                href="x"
                className="ms-3"
                style={{ textDecoration: "none", color: "black" }}
              >
                <i class="fa-brands fa-facebook"></i>
              </a>
              <a
                href="x"
                className="ms-3"
                style={{ textDecoration: "none", color: "black" }}
              >
                <i class="fa-brands fa-instagram"></i>
              </a>
              <a
                href="x"
                className="ms-3"
                style={{ textDecoration: "none", color: "black" }}
              >
                <i class="fa-brands fa-linkedin"></i>
              </a>

              <br />
              <hr />
              <a href="x" style={{ textDecoration: "none", color: "black" }}>
                <i class="fa-brands fa-youtube"></i>
              </a>
              <a
                href="x"
                className="ms-3"
                style={{ textDecoration: "none", color: "black" }}
              >
                <i className="fa-brands fa-whatsapp"></i>
              </a>

              <a
                href="x"
                className="ms-3"
                style={{ textDecoration: "none", color: "black" }}
              >
                <i class="fa-brands fa-telegram"></i>
              </a>
            </div>
          </div>

          {/* Column 2 */}
          <div className="col-6 col-md-4 col-lg-2">
            <h4 style={{ fontSize: "18px", color: "#424242" }}>Account</h4>
            <p
              className="text-muted"
              style={{ fontSize: "14px", color: "#666666" }}
            >
              Open demat account
            </p>
            <p
              className="text-muted"
              style={{ fontSize: "14px", color: "#666666" }}
            >
              Minor demat account
            </p>
            <p
              className="text-muted"
              style={{ fontSize: "14px", color: "#666666" }}
            >
              NRI demat account
            </p>
            <p
              className="text-muted"
              style={{ fontSize: "14px", color: "#666666" }}
            >
              Commodity
            </p>
            <p
              className="text-muted"
              style={{ fontSize: "14px", color: "#666666" }}
            >
              Dematerialisation
            </p>
            <p
              className="text-muted"
              style={{ fontSize: "14px", color: "#666666" }}
            >
              Fund transfer
            </p>
            <p
              className="text-muted"
              style={{ fontSize: "14px", color: "#666666" }}
            >
              MTFMTF
            </p>
            <p
              className="text-muted"
              style={{ fontSize: "14px", color: "#666666" }}
            >
              Referral program
            </p>
          </div>

          {/* Column 3 */}
          <div className="col-6 col-md-4 col-lg-2">
            <h4 style={{ fontSize: "18px", color: "#424242" }}>Support</h4>
            <p
              className="text-muted"
              style={{ fontSize: "14px", color: "#666666" }}
            >
              Contact us
            </p>
            <p
              className="text-muted"
              style={{ fontSize: "14px", color: "#666666" }}
            >
              Support portal
            </p>
            <p
              className="text-muted"
              style={{ fontSize: "14px", color: "#666666" }}
            >
              How to file a complaint?
            </p>
            <p
              className="text-muted"
              style={{ fontSize: "14px", color: "#666666" }}
            >
              Status of your complaints
            </p>
            <p
              className="text-muted"
              style={{ fontSize: "14px", color: "#666666" }}
            >
              Bulletin
            </p>
            <p
              className="text-muted"
              style={{ fontSize: "14px", color: "#666666" }}
            >
              Circular
            </p>
            <p
              className="text-muted"
              style={{ fontSize: "14px", color: "#666666" }}
            >
              Z-Connect blog
            </p>
            <p
              className="text-muted"
              style={{ fontSize: "14px", color: "#666666" }}
            >
              Downloads
            </p>
          </div>

          {/* Column 4 */}
          <div className="col-6 col-md-4 col-lg-2">
            <h4 style={{ fontSize: "18px", color: "#424242" }}>Company</h4>
            <p
              className="text-muted"
              style={{ fontSize: "14px", color: "#666666" }}
            >
              About
            </p>
            <p
              className="text-muted"
              style={{ fontSize: "14px", color: "#666666" }}
            >
              Philosophy
            </p>
            <p
              className="text-muted"
              style={{ fontSize: "14px", color: "#666666" }}
            >
              Press & media
            </p>
            <p
              className="text-muted"
              style={{ fontSize: "14px", color: "#666666" }}
            >
              Careers
            </p>
            <p
              className="text-muted"
              style={{ fontSize: "14px", color: "#666666" }}
            >
              Zerodha Cares (CSR)
            </p>
            <p
              className="text-muted"
              style={{ fontSize: "14px", color: "#666666" }}
            >
              Zerodha.tech
            </p>
            <p
              className="text-muted"
              style={{ fontSize: "14px", color: "#666666" }}
            >
              Open source
            </p>
          </div>

          {/* Column 5 */}
          <div className="col-6 col-md-4 col-lg-3">
            <h4 style={{ fontSize: "18px", color: "#424242" }}>Quick links</h4>
            <p
              className="text-muted"
              style={{ fontSize: "14px", color: "#666666" }}
            >
              Upcoming IPOs
            </p>
            <p
              className="text-muted"
              style={{ fontSize: "14px", color: "#666666" }}
            >
              Brokerage charges
            </p>
            <p
              className="text-muted"
              style={{ fontSize: "14px", color: "#666666" }}
            >
              Market holidays
            </p>
            <p
              className="text-muted"
              style={{ fontSize: "14px", color: "#666666" }}
            >
              Economic calendar
            </p>
            <p
              className="text-muted"
              style={{ fontSize: "14px", color: "#666666" }}
            >
              Calculators
            </p>
            <p
              className="text-muted"
              style={{ fontSize: "14px", color: "#666666" }}
            >
              Markets
            </p>
            <p
              className="text-muted"
              style={{ fontSize: "14px", color: "#666666" }}
            >
              Sectors
            </p>
          </div>
        </div>
      </div>

      <div className="container-fluid px-4 mt-4">
        <p style={{ fontSize: "10px", color: "#9B9B9B" }}>
          Zerodha Broking Ltd.: Member of NSE, BSE​ &​ MCX – SEBI Registration
          no.: INZ000031633 CDSL/NSDL: Depository services through Zerodha
          Broking Ltd. – SEBI Registration no.: IN-DP-431-2019 Commodity Trading
          through Zerodha Commodities Pvt. Ltd. MCX: 46025; NSE-50001 – SEBI
          Registration no.: INZ000038238 Registered Address: Zerodha Broking
          Ltd., #153/154, 4th Cross, Dollars Colony, Opp. Clarence Public
          School, J.P Nagar 4th Phase, Bengaluru - 560078, Karnataka, India. For
          any complaints pertaining to securities broking please write to
          complaints@zerodha.com, for DP related to dp@zerodha.com. Please
          ensure you carefully read the Risk Disclosure Document as prescribed
          by SEBI | ICF
        </p>
        <p style={{ fontSize: "10px", color: "#9B9B9B" }}>
          Procedure to file a complaint on SEBI SCORES: Register on SCORES
          portal. Mandatory details for filing complaints on SCORES: Name, PAN,
          Address, Mobile Number, E-mail ID. Benefits: Effective Communication,
          Speedy redressal of the grievances
        </p>
        <p style={{ fontSize: "10px", color: "#9B9B9B" }}>
          Investments in securities market are subject to market risks; read all
          the related documents carefully before investing.
        </p>
        <p style={{ fontSize: "10px", color: "#9B9B9B" }}>
          Attention investors: 1) Stock brokers can accept securities as margins
          from clients only by way of pledge in the depository system w.e.f
          September 01, 2020. 2) Update your e-mail and phone number with your
          stock broker / depository participant and receive OTP directly from
          depository on your e-mail and/or mobile number to create pledge. 3)
          Check your securities / MF / bonds in the consolidated account
          statement issued by NSDL/CDSL every month.
        </p>
        <p style={{ fontSize: "10px", color: "#9B9B9B" }}>
          "Prevent unauthorised transactions in your account. Update your mobile
          numbers/email IDs with your stock brokers. Receive information of your
          transactions directly from Exchange on your mobile/email at the end of
          the day. Issued in the interest of investors. KYC is one time exercise
          while dealing in securities markets - once KYC is done through a SEBI
          registered intermediary (broker, DP, Mutual Fund etc.), you need not
          undergo the same process again when you approach another
          intermediary." Dear Investor, if you are subscribing to an IPO, there
          is no need to issue a cheque. Please write the Bank account number and
          sign the IPO application form to authorize your bank to make payment
          in case of allotment. In case of non allotment the funds will remain
          in your bank account. As a business we don't give stock tips, and have
          not authorized anyone to trade on behalf of others. If you find anyone
          claiming to be part of Zerodha and offering such services.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
