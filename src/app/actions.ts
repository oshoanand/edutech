"use server";

import { tagImageWithLLM } from "@/ai/flows/tag-image-with-llm";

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
