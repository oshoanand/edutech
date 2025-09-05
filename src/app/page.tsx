"use client";

import type { FC } from "react";
import { useState, useEffect, useMemo } from "react";
import type { PicsumImage } from "@/types";
import AppHeader from "@/components/app-header";
import HeroSection from "@/components/hero-section";
import ImageGrid from "@/components/image-grid";
import ImageDetailModal from "@/components/image-detail-modal";
import { Skeleton } from "@/components/ui/skeleton";
import SubscriptionModal from "@/components/subscription-modal";

export default function Home() {
  const [images, setImages] = useState<PicsumImage[]>([]);
  const [filter, setFilter] = useState("");
  const [selectedImage, setSelectedImage] = useState<PicsumImage | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubscriptionModalOpen, setIsSubscriptionModalOpen] = useState(false);

  useEffect(() => {
    async function fetchImages() {
      try {
        setIsLoading(true);
        const response = await fetch(
          "https://picsum.photos/v2/list?page=1&limit=24"
        );
        if (!response.ok) {
          throw new Error("Failed to fetch images");
        }
        const data: PicsumImage[] = await response.json();
        setImages(data.map((img) => ({ ...img, tags: [] })));
      } catch (error) {
        console.error(error);
      } finally {
        setIsLoading(false);
      }
    }
    fetchImages();

    const timer = setTimeout(() => {
      setIsSubscriptionModalOpen(true);
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  const handleUpdateTags = (imageId: string, tags: string[]) => {
    setImages((prevImages) =>
      prevImages.map((img) => (img.id === imageId ? { ...img, tags } : img))
    );
    setSelectedImage((prev) => (prev ? { ...prev, tags } : null));
  };

  const filteredImages = useMemo(() => {
    if (!filter) return images;
    return images.filter((image) =>
      image.tags?.some((tag) =>
        tag.toLowerCase().includes(filter.toLowerCase())
      ) || image.author.toLowerCase().includes(filter.toLowerCase())
    );
  }, [images, filter]);
  
  const GridSkeleton: FC = () => (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {Array.from({ length: 12 }).map((_, i) => (
        <div key={i} className="flex flex-col space-y-3">
          <Skeleton className="h-[225px] w-full rounded-lg" />
          <div className="space-y-2">
            <Skeleton className="h-4 w-[200px]" />
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <div className="min-h-screen bg-background">
      <AppHeader filter={filter} setFilter={setFilter} />
      <HeroSection />
      <main className="p-4 sm:p-6 lg:p-8">
        {isLoading ? (
          <GridSkeleton />
        ) : (
          <ImageGrid images={filteredImages} onImageClick={setSelectedImage} />
        )}
      </main>
      {selectedImage && (
        <ImageDetailModal
          image={selectedImage}
          onClose={() => setSelectedImage(null)}
          onUpdateTags={handleUpdateTags}
        />
      )}
      <SubscriptionModal 
        isOpen={isSubscriptionModalOpen}
        onClose={() => setIsSubscriptionModalOpen(false)}
      />
    </div>
  );
}
