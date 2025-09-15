import React from "react";

function Ticket() {
  const linkStyle = {
    color: "#387ED1",
    fontSize: "14px",
    textDecoration: "none",
    display: "block", // puts each link on its own line
    marginBottom: "10px", // spacing between links
  };

  const sectionHeaderStyle = {
    color: "#222222",
    fontSize: "18px",
    textDecoration: "none",
    display: "block",
    marginBottom: "12px",
  };

  return (
    <div className="container">
      <h2 className="mt-5 mb-5" style={{ fontSize: "20px", color: "#666666" }}>
        To create a ticket, select a relevant topic
      </h2>
      <div className="row">
        <div className="col">
          <a style={sectionHeaderStyle}>
            <i className="fa-solid fa-circle-plus"></i> Account Opening
          </a>
          <a href="x" style={linkStyle}>
            Resident individual
          </a>
          <a href="x" style={linkStyle}>
            Minor
          </a>
          <a href="x" style={linkStyle}>
            Non Resident Indian (NRI)
          </a>
          <a href="x" style={linkStyle}>
            Company, Partnership, HUF and LLP
          </a>
          <a href="x" style={linkStyle}>
            Glossary
          </a>
        </div>
        <div className="col">
          <a style={sectionHeaderStyle}>
            <i className="fa-solid fa-user"></i> Your Zerodha Account
          </a>
          <a href="x" style={linkStyle}>
            Your Profile
          </a>
          <a href="x" style={linkStyle}>
            Account modification
          </a>
          <a href="x" style={linkStyle}>
            Client Master Report (CMR) and Depository Participant (DP)
          </a>
          <a href="x" style={linkStyle}>
            Nomination
          </a>
          <a href="x" style={linkStyle}>
            Transfer and conversion of securities
          </a>
        </div>
        <div className="col">
          <a style={sectionHeaderStyle}>
            <i className="fa-solid fa-chart-simple"></i> Kite
          </a>
          <a href="x" style={linkStyle}>
            IPO
          </a>
          <a href="x" style={linkStyle}>
            Trading FAQs
          </a>
          <a href="x" style={linkStyle}>
            Margin Trading Facility (MTF) and Margins
          </a>
          <a href="x" style={linkStyle}>
            Charts and orders
          </a>
          <a href="x" style={linkStyle}>
            Alerts and Nudges
          </a>
          <a href="x" style={linkStyle}>
            General
          </a>
        </div>
      </div>
      <div className="row mt-5">
        <div className="col">
          <a style={sectionHeaderStyle}>
            <i class="fa-solid fa-money-check-dollar"></i>Funds
          </a>
          <a href="x" style={linkStyle}>
            Add money
          </a>
          <a href="x" style={linkStyle}>
            Withdraw money
          </a>
          <a href="x" style={linkStyle}>
            Add bank accounts
          </a>
          <a href="x" style={linkStyle}>
            eMandates
          </a>
        </div>
        <div className="col">
          <a style={sectionHeaderStyle}>
            <i class="fa-solid fa-circle-notch"></i> Console
          </a>
          <a href="x" style={linkStyle}>
            Portfolio
          </a>
          <a href="x" style={linkStyle}>
            Corporate actions
          </a>
          <a href="x" style={linkStyle}>
            Funds statement
          </a>
          <a href="x" style={linkStyle}>
            Reports
          </a>
          <a href="x" style={linkStyle}>
            Profile
          </a>
          <a href="x" style={linkStyle}>
            Segments
          </a>
        </div>
        <div className="col">
          <a style={sectionHeaderStyle}>
            <i class="fa-solid fa-coins"></i> Coin
          </a>
          <a href="x" style={linkStyle}>
            Mutual funds
          </a>
          <a href="x" style={linkStyle}>
            National Pension Scheme (NPS)
          </a>
          <a href="x" style={linkStyle}>
            Fixed Deposit (FD)
          </a>
          <a href="x" style={linkStyle}>
            Features on Coin
          </a>
          <a href="x" style={linkStyle}>
            Payments and Orders
          </a>
          <a href="x" style={linkStyle}>
            General
          </a>
        </div>
      </div>
    </div>
  );
}

export default Ticket;
