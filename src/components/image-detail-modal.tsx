"use client";

import type { FC } from "react";
import { useState } from "react";
import Image from "next/image";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Loader2, Tags } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { generateTags } from "@/app/actions";
import { blobToDataURL } from "@/lib/utils";
import type { PicsumImage } from "@/types";

interface ImageDetailModalProps {
  image: PicsumImage;
  onClose: () => void;
  onUpdateTags: (imageId: string, tags: string[]) => void;
}

const ImageDetailModal: FC<ImageDetailModalProps> = ({
  image,
  onClose,
  onUpdateTags,
}) => {
  const [isTagging, setIsTagging] = useState(false);
  const { toast } = useToast();

  const handleGenerateTags = async () => {
    setIsTagging(true);
    try {
      const response = await fetch(image.download_url);
      if (!response.ok) {
        throw new Error("Failed to download image for tagging.");
      }
      const blob = await response.blob();
      const dataUri = await blobToDataURL(blob);

      const newTags = await generateTags(dataUri);
      onUpdateTags(image.id, newTags);
      toast({
        variant: "success",
        title: "Success!",
        description: "AI-powered tags have been generated.",
      });
    } catch (error) {
      console.error("Tag generation failed:", error);
      toast({
        variant: "destructive",
        title: "Uh oh! Something went wrong.",
        description:
          "There was a problem generating tags. Please try again later.",
      });
    } finally {
      setIsTagging(false);
    }
  };

  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl">
        <DialogHeader>
          <DialogTitle>Image Details</DialogTitle>
          <DialogDescription>
            View image details and generate AI tags.
          </DialogDescription>
        </DialogHeader>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="relative aspect-video rounded-md overflow-hidden">
            <Image
              src={image.download_url}
              alt={`Photo by ${image.author}`}
              fill
              className="object-contain"
              sizes="(max-width: 768px) 100vw, 50vw"
              data-ai-hint="photography landscape"
            />
          </div>
          <div className="flex flex-col space-y-4">
            <div>
              <h3 className="font-semibold text-lg">Author</h3>
              <p className="text-muted-foreground">{image.author}</p>
            </div>
            <div>
              <h3 className="font-semibold text-lg mb-2">Tags</h3>
              <div className="flex flex-wrap gap-2">
                {image.tags && image.tags.length > 0 ? (
                  image.tags.map((tag, index) => (
                    <Badge key={index} variant="secondary">
                      {tag}
                    </Badge>
                  ))
                ) : (
                  <p className="text-sm text-muted-foreground">
                    No tags yet. Generate them with AI!
                  </p>
                )}
              </div>
            </div>
            <div className="flex-grow"></div>
            <Button
              onClick={handleGenerateTags}
              disabled={isTagging}
              className="bg-accent text-accent-foreground hover:bg-accent/90 w-full"
            >
              {isTagging ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Tags className="mr-2 h-4 w-4" />
              )}
              {isTagging ? "Generating..." : "Generate AI Tags"}
            </Button>
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            Close
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default ImageDetailModal;
