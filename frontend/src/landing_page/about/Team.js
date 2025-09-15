import React from "react";

function Team() {
  return (
    <div className="container">
      <h2
        style={{
          color: "#424242",
          fontSize: "32px",
          textAlign: "center",
          marginBottom: "2rem",
        }}
      >
        People
      </h2>

      <section className="row" style={{ alignItems: "center" }}>
        <div
          className="col mt-5 mb-5"
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <img
            src="media/shubham.jpg"
            alt="Portrait of Shubham Yadav"
            style={{
              width: "250px",
              height: "250px",
              borderRadius: "50%",
              objectFit: "cover",
              maxWidth: "100%",
              marginBottom: "1rem",
            }}
          />
          <h3
            style={{ color: "#424242", textAlign: "center", fontSize: "32px" }}
          >
            Shubham Yadav
          </h3>
        </div>

        <div className="col mt-5 mb-5" style={{ padding: "1rem" }}>
          <p style={{ color: "#424242", fontSize: "16px" }}>
            Hi, I'm Shubham Yadav with hands-on experience in building
            full-stack web applications using MongoDB, Express.js, React.js, and
            Node.js. I enjoy turning complex problems into simple, scalable
            solutions.
          </p>
          <p style={{ color: "#424242", fontSize: "16px" }}>
            I specialize in creating responsive frontends with React and robust
            backends with Node and Express. I'm comfortable working with RESTful
            APIs, JWT-based authentication, and deploying apps on platforms like
            Vercel, Render, or Heroku. I'm passionate about clean code,
            performance optimization, and continuous learning.
          </p>
        </div>
      </section>
    </div>
  );
}

export default Team;
