import React from "react";
import { artistImages } from "../Data/image";

function Artists() {
  return (
    <section className="section" id="artists">
      <h1>Artists</h1>

      <div className="grid-4">
        {artistImages.map((artist) => (
          <div className="artist-card" key={artist.id}>
            <img src={artist.url} alt={artist.name} />
            <h3>{artist.name}</h3>
            <p>{artist.role}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Artists;