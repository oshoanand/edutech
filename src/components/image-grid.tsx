"use client";

import type { FC } from "react";
import { motion } from "framer-motion";
import ImageCard from "./image-card";

interface ImageGridProps {
  images: string[];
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

const ImageGrid: FC<ImageGridProps> = ({ images }) => {
  return (
    <motion.div
      id="gallery"
      className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2"
      variants={gridVariants}
      initial="hidden"
      animate="show"
    >
      {images.map((image, idx) => (
        <ImageCard key={idx} image={image} />
      ))}
    </motion.div>
  );
};

export default ImageGrid;
