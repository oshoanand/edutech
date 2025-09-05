"use client";

import type { FC } from "react";
import { useState, useEffect } from "react";
import type { PicsumImage } from "@/types";
import ImageCard from "./image-card";

interface ImageGridProps {
  images: PicsumImage[];
  onImageClick: (image: PicsumImage) => void;
}

const ImageGrid: FC<ImageGridProps> = ({ images, onImageClick }) => {
  const [offsetY, setOffsetY] = useState(0);
  const handleScroll = () => setOffsetY(window.pageYOffset);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      id="gallery"
      className="grid animate-in fade-in grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
    >
      {images.map((image, index) => (
        <div
          key={image.id}
          style={{
            transform: `translateY(${offsetY * (0.05 + (index % 4) * 0.01)}px)`,
            transition: 'transform 0.5s cubic-bezier(0.25, 0.1, 0.25, 1.0)',
          }}
        >
          <ImageCard image={image} onClick={onImageClick} />
        </div>
      ))}
    </div>
  );
};

export default ImageGrid;
