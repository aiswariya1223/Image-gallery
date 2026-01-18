import React from "react";
import { featuresImages } from "../data/image"; // make sure this path is correct

function Features() {
  return (
    <section className="section" id="features">
      <h1>Featured Art Works</h1>
      <p className="features-description">
        Discover our curated collection of featured art works. Every photo in our gallery is more than just an image—it’s a story frozen in time. A single frame can capture emotions, beauty, and moments that words cannot describe. Through these photographs, we celebrate creativity, inspire imagination, and invite viewers to experience the world from unique perspectives. Each picture is a silent storyteller, holding memories and feelings that linger long after the moment has passed.
      </p>
      <div className="grid-4">
        {featuresImages.map((img) => (
          <div className="card" key={img.id}>
            <img src={img.url} alt={`Feature ${img.id}`} />
          </div>
        ))}
      </div>
    </section>
  );
}

export default Features;