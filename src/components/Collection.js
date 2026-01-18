import React from "react";
import { collectionImages } from "../data/image";

function Collection() {
  return (
    <section className="section" id="collections">
      <h1>Collections</h1>
      <p className="collection-description">
        Explore our curated collections from various artists. Each piece captures unique emotions, styles, and stories that resonate with art lovers around the world. Dive into a visual journey that celebrates creativity and imagination.
      </p>

      <div className="grid-4 collection-grid">
        {collectionImages.map((img) => (
          <div className="collection-card" key={img.id}>
            <img src={img.url} alt="Collection" />
          </div>
        ))}
      </div>
    </section>
  );
}

export default Collection;