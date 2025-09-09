"use client";

import type { FC } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Card, CardContent, CardFooter, CardTitle } from "@/components/ui/card";

interface ImageCardProps {
  image: string;
}

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

const ImageCard: FC<ImageCardProps> = ({ image }) => {
  const gridImageUrl = `${image}`;

  return (
    <motion.div variants={cardVariants}>
      <Card className="overflow-hidden cursor-pointer group transition-all duration-300 ease-in-out hover:shadow-xl hover:-translate-y-1">
        <CardContent className="p-0">
          <div className="aspect-[4/3] relative overflow-hidden">
            <Image
              src={gridImageUrl}
              alt={`Photo by ${image}`}
              fill
              className="object-fit transition-transform duration-300 ease-in-out group-hover:scale-105"
              sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
              data-ai-hint="photography abstract"
            />
          </div>
        </CardContent>
        {/* <CardFooter className="p-4">
          <CardTitle className="text-base font-medium truncate">
            By {image.author}
          </CardTitle>
        </CardFooter> */}
      </Card>
    </motion.div>
  );
};

export default ImageCard;
