import React from "react";
import { galleryImages } from "../data/image";

function GallerySection() {
  return (
    <section className="section gallery-container">
      <div className="gallery-container">
        <div className="gallery-left">
          <div className="grid-3">
            {galleryImages.map((img) => (
              <div className="gallery-card" key={img.id}>
                <img src={img.url} alt={`Gallery ${img.id}`} />
              </div>
            ))}
          </div>
        </div>

        <div className="gallery-right">
          <div className="gallery-info">
            <h1>Creativity</h1>
            <p>
              Explore bold visions that redefine artistic possibilities. Each creation challenges conventions and sparks new ways of seeing the world. Our forward-thinking designs fuse modern innovation with timeless beauty, delivering works that provoke thought and stir the soul.
            </p>
          </div>
          
          <div className="gallery-info">
            <h1>Mastery</h1>
            <p>
              Precision-crafted works showcase meticulous skill and artistic devotion. Every detail—from delicate brushwork to rich textures—reveals the artisan's unwavering commitment. This collection honors the transformative power of expert hands, breathing life into raw materials.
            </p>
          </div>
          
          <div className="gallery-info">
            <h1>Expression</h1>
            <p>
              A vibrant showcase of unique voices, styles, and emotions. These artworks transcend language, inviting viewers into intimate stories of joy, struggle, and wonder. Each piece becomes a mirror for personal reflection and a catalyst for creative awakening.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default GallerySection;
