import React from "react";

function LeftSection({
  imageUrl,
  productName,
  productDescription,
  tryDemo,
  learnMore,
  googlePlay,
  appStore,
}) {
  return (
    <div className="container mt-5 mb-5 border-top">
      <div className="row justify-content-center">
        <div className="col me-5 ms-5">
          <img src={imageUrl}></img>
        </div>

        <div style={{ color: "#424242" }} className="col mt-5 ms-5 me-5">
          <h2 style={{ fontSize: "32px" }}>{productName}</h2>
          <p style={{ fontSize: "16px" }}>{productDescription}</p>
          <a style={{ textDecoration: "none" }} className="mt-5" href={tryDemo}>
            Try demo <i class="fa-solid fa-arrow-right"></i>
          </a>
          <a
            style={{ textDecoration: "none" }}
            className="ms-5"
            href={learnMore}
          >
            Learn more <i class="fa-solid fa-arrow-right"></i>
          </a>
          <div className="mt-4">
            <a style={{ textDecoration: "none" }} href={googlePlay}>
              <img src="media/googlePlayBadge.svg"></img>
            </a>
            <a
              className="ms-5"
              style={{ textDecoration: "none" }}
              href={appStore}
            >
              <img src="media/appstoreBadge.svg"></img>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LeftSection;
