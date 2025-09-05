"use client";

import type { FC } from "react";
import type { PicsumImage } from "@/types";
import ImageCard from "./image-card";

interface ImageGridProps {
  images: PicsumImage[];
  onImageClick: (image: PicsumImage) => void;
}

const ImageGrid: FC<ImageGridProps> = ({ images, onImageClick }) => {
  return (
    <div
      id="gallery"
      className="grid animate-in fade-in grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
    >
      {images.map((image) => (
        <ImageCard key={image.id} image={image} onClick={onImageClick} />
      ))}
    </div>
  );
};

export default ImageGrid;
