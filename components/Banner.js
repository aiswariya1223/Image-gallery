import React from "react";

function Banner() {
  return (
    <section className="banner">
      <div className="banner-overlay">
        <div className="banner-content">
          <h1>We Believe</h1>
          <p>Art can make a better place</p>
          <input type="text" placeholder="Search for art..." />
        </div>
      </div>
    </section>
  );
}

export default Banner;