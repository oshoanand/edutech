"use client";

import type { FC } from "react";
import { motion } from "framer-motion";
import type { PicsumImage } from "@/types";
import ImageCard from "./image-card";

interface ImageGridProps {
  images: PicsumImage[];
  onImageClick: (image: PicsumImage) => void;
}

const gridVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const ImageGrid: FC<ImageGridProps> = ({ images, onImageClick }) => {
  return (
    <motion.div
      id="gallery"
      className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
      variants={gridVariants}
      initial="hidden"
      animate="show"
    >
      {images.map((image) => (
        <ImageCard key={image.id} image={image} onClick={onImageClick} />
      ))}
    </motion.div>
  );
};

export default ImageGrid;
