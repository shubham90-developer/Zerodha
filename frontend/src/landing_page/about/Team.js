import React from "react";

function Team() {
  return (
    <div className="container my-5">
      <h2
        className="text-center mb-5"
        style={{ color: "#424242", fontSize: "32px" }}
      >
        People
      </h2>

      <div className="row align-items-center gy-4">
        {/* Image */}
        <div className="col-12 col-md-4 d-flex flex-column align-items-center">
          <img
            src="media/shubham.jpg"
            alt="Portrait of Shubham Yadav"
            className="rounded-circle img-fluid mb-3"
            style={{ width: "250px", height: "250px", objectFit: "cover" }}
          />
          <h3
            className="text-center"
            style={{ color: "#424242", fontSize: "32px" }}
          >
            Shubham Yadav
          </h3>
        </div>

        {/* Description */}
        <div className="col-12 col-md-8">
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
      </div>
    </div>
  );
}

export default Team;
