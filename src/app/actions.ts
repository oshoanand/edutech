
"use server";

import { tagImageWithLLM } from "@/ai/flows/tag-image-with-llm";
import type { PicsumImage } from "@/types";

export async function generateTags(photoDataUri: string) {
  try {
    const result = await tagImageWithLLM({ photoDataUri });
    return result.tags;
  } catch (error) {
    console.error("Error in generateTags server action:", error);
    // Re-throw the error to be caught by the client
    throw new Error("Failed to generate tags with AI.");
  }
}

export async function getImages(): Promise<PicsumImage[]> {
  try {
    const response = await fetch(
      "https://picsum.photos/v2/list?page=1&limit=24",
      // Add a revalidation period to cache the result for 1 hour
      { next: { revalidate: 3600 } }
    );

    if (!response.ok) {
      throw new Error(`Failed to fetch images: ${response.statusText}`);
    }

    const data: PicsumImage[] = await response.json();
    // Initialize tags array for each image
    return data.map((img) => ({ ...img, tags: [] }));
  } catch (error) {
    console.error("Error in getImages server action:", error);
    // Return an empty array or re-throw to let the component handle it
    return [];
  }
}
